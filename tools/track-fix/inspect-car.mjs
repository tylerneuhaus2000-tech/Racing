#!/usr/bin/env node
/* Auto-GLB inspizieren: Knotenbaum, Mesh-Groessen, Materialien, Gesamtmasse, Rad-Kandidaten (runde Meshes unten an den Ecken). */
import fs from 'node:fs'; import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer';
const glb = process.argv[2];
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(glb); const root = doc.getRoot();
console.log('Datei', (fs.statSync(glb).size / 1e6).toFixed(1), 'MB | Szenen', root.listScenes().length, 'Knoten', root.listNodes().length, 'Meshes', root.listMeshes().length, 'Materialien', root.listMaterials().length, 'Texturen', root.listTextures().length);
let gmn = [1e9, 1e9, 1e9], gmx = [-1e9, -1e9, -1e9]; const rows = [];
function walk(node, depth) {
  const m = node.getWorldMatrix(), mesh = node.getMesh(); let info = '';
  if (mesh) { let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], tris = 0, mats = new Set();
    for (const p of mesh.listPrimitives()) { const a = p.getAttribute('POSITION'), arr = a.getArray(); tris += (p.getIndices()?.getCount() ?? a.getCount()) / 3; mats.add(p.getMaterial()?.getName());
      for (let v = 0; v < arr.length; v += 3) { const x = arr[v], y = arr[v+1], z = arr[v+2]; const w = [m[0]*x+m[4]*y+m[8]*z+m[12], m[1]*x+m[5]*y+m[9]*z+m[13], m[2]*x+m[6]*y+m[10]*z+m[14]]; for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], w[k]); mx[k] = Math.max(mx[k], w[k]); } } }
    for (let k = 0; k < 3; k++) { gmn[k] = Math.min(gmn[k], mn[k]); gmx[k] = Math.max(gmx[k], mx[k]); }
    info = ` [mesh ${tris|0} tris, size ${[0,1,2].map(k => (mx[k]-mn[k]).toFixed(2)).join('x')}, ctr ${[0,1,2].map(k => ((mn[k]+mx[k])/2).toFixed(2)).join(',')}, mat ${[...mats].join('|')}]`;
    rows.push({ name: node.getName(), size: [0,1,2].map(k => mx[k]-mn[k]), ctr: [0,1,2].map(k => (mn[k]+mx[k])/2), tris }); }
  if (depth <= 4 || mesh) console.log('  '.repeat(depth) + (node.getName() || '(namenlos)') + info);
  for (const c of node.listChildren()) walk(c, depth + 1);
}
for (const sc of root.listScenes()) for (const n of sc.listChildren()) walk(n, 0);
console.log('GESAMT-Box (Meter?):', [0,1,2].map(k => (gmx[k]-gmn[k]).toFixed(3)).join(' x '), '| min', gmn.map(v => v.toFixed(2)).join(','), '| max', gmx.map(v => v.toFixed(2)).join(','));
const wheels = rows.filter(r => /wheel|tyre|tire|rim|felge|reifen|rad/i.test(r.name)); console.log('Rad-Knoten nach Namen:', wheels.length);
