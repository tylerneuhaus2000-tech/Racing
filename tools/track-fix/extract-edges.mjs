#!/usr/bin/env node
/* Streckenraender zentimetergenau aus dem GLB: Begrenzungskanten (Kanten, die nur an einem Dreieck haengen) der Asphalt- und Kerb-Meshes.
   Aufruf: node extract-edges.mjs <track-def.js> <glb> <roadIdx,..> <kerbIdx,..> <out.json> [max_abstand_m] */
import fs from 'node:fs'; import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer'; await MeshoptDecoder.ready;
const [defJs, glb, roadS, kerbS, outJ, maxD] = process.argv.slice(2); const def = JSON.parse(fs.readFileSync(defJs, 'utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]); const off = def.mesh.offset, P = def.pts, MAXD = +maxD || 14;
const road = new Set(roadS.split(',').map(Number)), kerb = new Set(kerbS.split(',').filter(Boolean).map(Number));
const fine = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i+1)%P.length], n = Math.max(1, Math.ceil(Math.hypot(b[0]-a[0], b[1]-a[1]) / 2)); for (let k = 0; k < n; k++) fine.push([a[0]+(b[0]-a[0])*k/n, a[1]+(b[1]-a[1])*k/n]); }
const BIN = 20, bins = new Map(); for (const f of fine) { const key = Math.floor(f[0]/BIN)+','+Math.floor(f[1]/BIN); (bins.get(key) || bins.set(key, []).get(key)).push(f); }
const nearCL = (x, z) => { const bx = Math.floor(x/BIN), bz = Math.floor(z/BIN); let bd = 1e18; for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) { const l = bins.get((bx+dx)+','+(bz+dz)); if (l) for (const f of l) { const d = (f[0]-x)**2 + (f[1]-z)**2; if (d < bd) bd = d; } } return Math.sqrt(bd); };
const doc = await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }).read(glb);
const out = { road: [], kerb: [] }; let idx = 0;
for (const node of doc.getRoot().listNodes()) { const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix();
  for (const prim of mesh.listPrimitives()) { const i = idx++; const isR = road.has(i), isK = kerb.has(i); if (!isR && !isK) continue;
    const pa = prim.getAttribute('POSITION').getArray(), ix = prim.getIndices().getArray(), nv = pa.length / 3, V = new Array(nv);
    for (let v = 0; v < nv; v++) V[v] = [m[0]*pa[v*3]+m[4]*pa[v*3+1]+m[8]*pa[v*3+2]+m[12]+off[0], m[2]*pa[v*3]+m[6]*pa[v*3+1]+m[10]*pa[v*3+2]+m[14]+off[2]];
    const key = v => Math.round(V[v][0]*1000)+','+Math.round(V[v][1]*1000); const cnt = new Map();
    for (let t = 0; t < ix.length; t += 3) for (let k = 0; k < 3; k++) { const a = key(ix[t+k]), b = key(ix[t+(k+1)%3]); const e = a < b ? a+'|'+b : b+'|'+a; const c = cnt.get(e); if (c) c.n++; else cnt.set(e, { n: 1, a: ix[t+k], b: ix[t+(k+1)%3] }); }
    for (const c of cnt.values()) { if (c.n !== 1) continue; const p = V[c.a], q = V[c.b]; if (nearCL((p[0]+q[0])/2, (p[1]+q[1])/2) > MAXD) continue; (isK ? out.kerb : out.road).push([+p[0].toFixed(3), +p[1].toFixed(3), +q[0].toFixed(3), +q[1].toFixed(3)]); } } }
fs.writeFileSync(outJ, JSON.stringify(out)); console.log('Randkanten: Asphalt', out.road.length, '| Kerb', out.kerb.length, '|', (fs.statSync(outJ).size/1e6).toFixed(1), 'MB');
