#!/usr/bin/env node
/* Querprofil je Mesh: nach oben zeigende Flaeche (m2) nach seitlichem Abstand zur Mittellinie, plus Senkrecht-Flaeche (Waende) in Baendern. */
import fs from 'node:fs'; import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const def = JSON.parse(fs.readFileSync('../../assets/tracks/redbull-ring.js', 'utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]); const off = def.mesh.offset;
const raw = JSON.parse(fs.readFileSync('layers-raw.json', 'utf8'));
const fine = []; const P = def.pts; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i+1)%P.length], n = Math.max(1, Math.ceil(Math.hypot(b[0]-a[0], b[1]-a[1]))); for (let k = 0; k < n; k++) { const t = k/n; fine.push({ x: a[0]+(b[0]-a[0])*t, z: a[1]+(b[1]-a[1])*t, y: a[2]+(b[2]-a[2])*t }); } }
const BIN = 20, bins = new Map(); for (const f of fine) { const key = Math.floor(f.x/BIN)+','+Math.floor(f.z/BIN); (bins.get(key) || bins.set(key, []).get(key)).push(f); }
const near = (x, z) => { let bd = 1e18, b = null; const bx = Math.floor(x/BIN), bz = Math.floor(z/BIN); for (let r = 1; r <= 4; r++) { for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) { const l = bins.get((bx+dx)+','+(bz+dz)); if (!l) continue; for (const f of l) { const d = (f.x-x)**2+(f.z-z)**2; if (d < bd) { bd = d; b = f; } } } if (b && Math.sqrt(bd) < r*BIN*0.7) break; } return b ? { d: Math.sqrt(bd), y: b.y } : null; };
const EDGES = [0, 6, 8.2, 9.5, 11, 16, 30, 60]; const bin = d => { for (let i = 0; i < EDGES.length - 1; i++) if (d < EDGES[i+1]) return i; return -1; };
const doc = await new NodeIO().registerExtensions(ALL_EXTENSIONS).read('../../assets/tracks/redbull_ring_2025_layout.glb'); let idx = 0; const out = [];
for (const node of doc.getRoot().listNodes()) { const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix();
  for (const prim of mesh.listPrimitives()) { const my = idx++; const pa = prim.getAttribute('POSITION').getArray(), ix = prim.getIndices().getArray();
    const up = new Float64Array(EDGES.length - 1), wall = new Float64Array(EDGES.length - 1), hts = Array.from({ length: EDGES.length - 1 }, () => []);
    const W = v => [m[0]*pa[v*3]+m[4]*pa[v*3+1]+m[8]*pa[v*3+2]+m[12]+off[0], m[1]*pa[v*3]+m[5]*pa[v*3+1]+m[9]*pa[v*3+2]+m[13]+off[1], m[2]*pa[v*3]+m[6]*pa[v*3+1]+m[10]*pa[v*3+2]+m[14]+off[2]];
    if (raw[my].area > 5e6) { out.push({ i: my, skip: true }); continue; }
    for (let t = 0; t < ix.length; t += 3) { const a = W(ix[t]), b = W(ix[t+1]), c = W(ix[t+2]); const ux = b[0]-a[0], uy = b[1]-a[1], uz = b[2]-a[2], vx = c[0]-a[0], vy = c[1]-a[1], vz = c[2]-a[2];
      const nx = uy*vz-uz*vy, ny = uz*vx-ux*vz, nz = ux*vy-uy*vx, nl = Math.hypot(nx, ny, nz); if (nl < 1e-9) continue; const ar = nl / 2;
      const cx = (a[0]+b[0]+c[0])/3, cz = (a[2]+b[2]+c[2])/3, cy = (a[1]+b[1]+c[1])/3; const q = near(cx, cz); if (!q) continue; const bi = bin(q.d); if (bi < 0) continue;
      const v = Math.abs(ny) / nl; if (v > 0.8) { up[bi] += ar; hts[bi].push(cy - q.y); } else if (v < 0.3) wall[bi] += ar; }
    out.push({ i: my, up: Array.from(up).map(Math.round), wall: Array.from(wall).map(Math.round), dy: hts.map(h => h.length ? +(h.sort((p, q) => p - q)[h.length >> 1]).toFixed(2) : null), rgb: raw[my].color }); } }
fs.writeFileSync('profile.json', JSON.stringify(out));
console.log('Bandkanten', EDGES.join('/'), '(m zur Mittellinie)');
for (const r of out) { if (r.skip) continue; const U = r.up.reduce((a, b) => a + b, 0), Wl = r.wall.reduce((a, b) => a + b, 0); if (U < 400 && Wl < 400) continue;
  console.log(String(r.i).padStart(3), 'UP', r.up.map(v => String(v).padStart(6)).join(''), '| WAND', r.wall.map(v => String(v).padStart(5)).join(''), '| dy', JSON.stringify(r.dy.slice(0, 4)), JSON.stringify(r.rgb)); }
