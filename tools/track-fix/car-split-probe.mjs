import fs from 'node:fs'; import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer';
await MeshoptDecoder.ready; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(process.argv[2]); const node = doc.getRoot().listNodes()[0]; const m = node.getWorldMatrix();
console.log('Node scale/trans', node.getScale(), node.getTranslation(), 'rot', node.getRotation());
const mesh = node.getMesh(); const rows = [];
for (const p of mesh.listPrimitives()) { const a = p.getAttribute('POSITION'), arr = a.getArray(); const n = a.getCount(); let mn = [1e9,1e9,1e9], mx = [-1e9,-1e9,-1e9];
  for (let v = 0; v < n; v++) { const x = a.getElement(v, [0,0,0]); const w = [m[0]*x[0]+m[4]*x[1]+m[8]*x[2]+m[12], m[1]*x[0]+m[5]*x[1]+m[9]*x[2]+m[13], m[2]*x[0]+m[6]*x[1]+m[10]*x[2]+m[14]]; for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], w[k]); mx[k] = Math.max(mx[k], w[k]); } }
  rows.push({ mat: p.getMaterial()?.getName(), tris: Math.round((p.getIndices()?.getCount() ?? n) / 3), mn, mx }); }
let gmn = [1e9,1e9,1e9], gmx = [-1e9,-1e9,-1e9]; for (const r of rows) for (let k = 0; k < 3; k++) { gmn[k] = Math.min(gmn[k], r.mn[k]); gmx[k] = Math.max(gmx[k], r.mx[k]); }
console.log('Weltbox x,y,z (m):', [0,1,2].map(k => (gmx[k]-gmn[k]).toFixed(3)).join(' x '), 'min', gmn.map(v => v.toFixed(2)), 'max', gmx.map(v => v.toFixed(2)));
for (const r of rows.sort((a, b) => b.tris - a.tris)) console.log(String(r.tris).padStart(7), (r.mat || '').padEnd(34), [0,1,2].map(k => (r.mx[k]-r.mn[k]).toFixed(2)).join('x'), 'ctr', [0,1,2].map(k => ((r.mn[k]+r.mx[k])/2).toFixed(2)).join(','));
