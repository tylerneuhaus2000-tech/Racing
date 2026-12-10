import fs from 'node:fs'; import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer'; await MeshoptDecoder.ready;
const def = JSON.parse(fs.readFileSync('silverstone-def.js','utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]); const off = def.mesh.offset; const P = def.pts, N = P.length;
const doc = await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }).read('../../assets/tracks/silverstone_gp.glb');
let idx = 0; const tri = [];
for (const node of doc.getRoot().listNodes()) { const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix();
  for (const prim of mesh.listPrimitives()) { const i = idx++; if (i !== 49) continue; const pa = prim.getAttribute('POSITION').getArray(), ix = prim.getIndices().getArray();
    const W = v => [m[0]*pa[v*3]+m[4]*pa[v*3+1]+m[8]*pa[v*3+2]+m[12]+off[0], m[1]*pa[v*3]+m[5]*pa[v*3+1]+m[9]*pa[v*3+2]+m[13]+off[1], m[2]*pa[v*3]+m[6]*pa[v*3+1]+m[10]*pa[v*3+2]+m[14]+off[2]];
    for (let t = 0; t < ix.length; t += 3) { const a = W(ix[t]), b = W(ix[t+1]), c = W(ix[t+2]); tri.push({ v: [a, b, c], c: [(a[0]+b[0]+c[0])/3, (a[1]+b[1]+c[1])/3, (a[2]+b[2]+c[2])/3] }); } } }
fs.writeFileSync('pit-tris.json', JSON.stringify(tri.map(t => t.v.map(p => p.map(q => +q.toFixed(2))))));
// Centroid -> nearest CL point
function near(x, z) { let bd = 1e18, bi = 0; for (let i = 0; i < N; i++) { const d = (P[i][0]-x)**2 + (P[i][1]-z)**2; if (d < bd) { bd = d; bi = i; } } return { i: bi, d: Math.sqrt(bd) }; }
const rows = tri.map(t => ({ ...near(t.c[0], t.c[2]), x: t.c[0], z: t.c[2], y: t.c[1] })).filter(r => r.d < 80);
rows.sort((a, b) => a.i - b.i); 
const groups = []; for (const r of rows) { const g = groups[groups.length-1]; if (g && r.i - g.i1 <= 6) { g.i1 = r.i; g.rows.push(r); } else groups.push({ i0: r.i, i1: r.i, rows: [r] }); }
for (const g of groups) console.log('idx', g.i0, '-', g.i1, 'tris', g.rows.length, 'dist', Math.min(...g.rows.map(r => r.d)).toFixed(1), '-', Math.max(...g.rows.map(r => r.d)).toFixed(1));
console.log('N', N, 'tris', tri.length);
