import fs from 'node:fs'; import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer'; await MeshoptDecoder.ready;
const def = JSON.parse(fs.readFileSync('silverstone-def.js','utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]); const off = def.mesh.offset;
const doc = await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }).read('../../assets/tracks/silverstone_gp.glb');
const want = new Set(process.argv.slice(2).map(Number)); let idx = 0;
for (const node of doc.getRoot().listNodes()) { const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix();
  for (const prim of mesh.listPrimitives()) { const i = idx++; if (!want.has(i)) continue; const pa = prim.getAttribute('POSITION').getArray(), ix = prim.getIndices().getArray(); const nv = pa.length/3;
    const V = []; for (let v = 0; v < nv; v++) V.push([m[0]*pa[v*3]+m[4]*pa[v*3+1]+m[8]*pa[v*3+2]+m[12]+off[0], m[1]*pa[v*3]+m[5]*pa[v*3+1]+m[9]*pa[v*3+2]+m[13]+off[1], m[2]*pa[v*3]+m[6]*pa[v*3+1]+m[10]*pa[v*3+2]+m[14]+off[2]]);
    // union-find over vertices by triangle
    const par = new Int32Array(nv).map((_, k) => k); const f = a => { while (par[a] !== a) a = par[a] = par[par[a]]; return a; };
    for (let t = 0; t < ix.length; t += 3) { par[f(ix[t])] = f(ix[t+1]); par[f(ix[t+1])] = f(ix[t+2]); }
    const comp = new Map(); for (let t = 0; t < ix.length; t += 3) { const r = f(ix[t]); const c = comp.get(r) || { n: 0, x0: 1e9, x1: -1e9, z0: 1e9, z1: -1e9, y: 0 }; comp.set(r, c); for (let k = 0; k < 3; k++) { const p = V[ix[t+k]]; c.x0 = Math.min(c.x0, p[0]); c.x1 = Math.max(c.x1, p[0]); c.z0 = Math.min(c.z0, p[2]); c.z1 = Math.max(c.z1, p[2]); c.y += p[1]/3; } c.n++; }
    console.log('mesh', i, 'komponenten', comp.size); for (const c of [...comp.values()].sort((a, b) => b.n - a.n).slice(0, 15)) console.log(' tris', c.n, 'x', c.x0.toFixed(0), c.x1.toFixed(0), 'z', c.z0.toFixed(0), c.z1.toFixed(0), 'y', (c.y/c.n).toFixed(1)); } }
