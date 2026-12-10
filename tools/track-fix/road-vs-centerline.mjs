#!/usr/bin/env node
/* Wo liegt die Mittellinie (= Auto-Hoehe im Spiel) ueber/unter dem sichtbaren Asphalt? Misst entlang der Strecke alle 10 m
   die Asphalt-Hoehe der Road-Meshes (30, 4, 5) in einem Streifen +-2 m um die Mittellinie. */
import fs from 'node:fs'; import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const ROAD = new Set((process.argv[2] || '30,4,5').split(',').map(Number));
const def = JSON.parse(fs.readFileSync('../../assets/tracks/redbull-ring.js', 'utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]); const off = def.mesh.offset;
const fine = []; const P = def.pts; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i+1)%P.length], n = Math.max(1, Math.round(Math.hypot(b[0]-a[0], b[1]-a[1]) / 10)); for (let k = 0; k < n; k++) { const t = k/n; fine.push({ x: a[0]+(b[0]-a[0])*t, z: a[1]+(b[1]-a[1])*t, y: a[2]+(b[2]-a[2])*t, s: 0, hs: [] }); } }
let s = 0; for (let i = 0; i < fine.length; i++) { fine[i].s = s; const j = (i+1)%fine.length; s += Math.hypot(fine[j].x-fine[i].x, fine[j].z-fine[i].z); }
const doc = await new NodeIO().registerExtensions(ALL_EXTENSIONS).read('../../assets/tracks/redbull_ring_2025_layout.glb'); let idx = 0;
const BIN = 20, bins = new Map(); for (const f of fine) { const k = Math.floor(f.x/BIN)+','+Math.floor(f.z/BIN); (bins.get(k) || bins.set(k, []).get(k)).push(f); }
for (const node of doc.getRoot().listNodes()) { const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix();
  for (const prim of mesh.listPrimitives()) { const my = idx++; if (!ROAD.has(my)) continue; const pa = prim.getAttribute('POSITION').getArray(), ix = prim.getIndices().getArray();
    const W = v => [m[0]*pa[v*3]+m[4]*pa[v*3+1]+m[8]*pa[v*3+2]+m[12]+off[0], m[1]*pa[v*3]+m[5]*pa[v*3+1]+m[9]*pa[v*3+2]+m[13]+off[1], m[2]*pa[v*3]+m[6]*pa[v*3+1]+m[10]*pa[v*3+2]+m[14]+off[2]];
    for (let t = 0; t < ix.length; t += 3) { const a = W(ix[t]), b = W(ix[t+1]), c = W(ix[t+2]); const cx = (a[0]+b[0]+c[0])/3, cz = (a[2]+b[2]+c[2])/3, cy = (a[1]+b[1]+c[1])/3;
      const bx = Math.floor(cx/BIN), bz = Math.floor(cz/BIN); let bd = 4, bf = null; for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) { const l = bins.get((bx+dx)+','+(bz+dz)); if (!l) continue; for (const f of l) { const d = Math.hypot(f.x-cx, f.z-cz); if (d < bd) { bd = d; bf = f; } } }
      if (bf && Math.abs(cy - bf.y) < 8) bf.hs.push(cy); } } }
const bad = []; let n = 0, sum = 0, mx = 0, none = 0;
for (const f of fine) { if (!f.hs.length) { none++; continue; } f.hs.sort((a, b) => a - b); const h = f.hs[f.hs.length >> 1], d = h - f.y; n++; sum += Math.abs(d); mx = Math.max(mx, Math.abs(d)); f.d = d; if (Math.abs(d) > 0.25) bad.push({ s: Math.round(f.s), d: +d.toFixed(2) }); }
console.log('Punkte', fine.length, '| mit Asphalt-Mesh', n, '| ohne', none, '| mittlere |Abweichung|', (sum/n).toFixed(3), 'm | max', mx.toFixed(2), 'm | Punkte > 0,25 m:', bad.length);
console.log('Stellen >0,25 m (Streckenmeter: Abweichung Asphalt minus Mittellinie; + = Asphalt hoeher = Auto steckt im Asphalt):'); console.log(bad.slice(0, 60).map(b => b.s + 'm:' + b.d).join('  '));
