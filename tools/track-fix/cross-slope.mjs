import fs from 'node:fs';
const def = JSON.parse(fs.readFileSync('../../assets/tracks/redbull-ring.js', 'utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]);
const meta = JSON.parse(fs.readFileSync('../../assets/tracks/redbull_ring_2025_ground.json')); const b = fs.readFileSync('../../assets/tracks/redbull_ring_2025_ground.bin'); const d = new Uint16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
const H = (x, z) => { const fx = (x-meta.minX)/meta.cell-0.5, fz = (z-meta.minZ)/meta.cell-0.5, i = Math.floor(fx), j = Math.floor(fz); if (i<0||j<0||i>=meta.w-1||j>=meta.h-1) return null; const k = j*meta.w+i, a = d[k], bb = d[k+1], c = d[k+meta.w], e = d[k+meta.w+1]; if ([a,bb,c,e].includes(65535)) return null; const tx = fx-i, tz = fz-j; return meta.base + meta.scale*((a*(1-tx)+bb*tx)*(1-tz)+(c*(1-tx)+e*tx)*tz); };
const P = def.pts, N = P.length, rows = [];
for (let i = 0; i < N; i++) { const p = P[i], q = P[(i+1)%N], r = P[(i-1+N)%N]; let tx = q[0]-r[0], tz = q[1]-r[1]; const l = Math.hypot(tx, tz); tx /= l; tz /= l; const nx = tz, nz = -tx; // links
  const h0 = H(p[0], p[1]); if (h0 === null) continue; const row = { i, y: p[2], h0 }; for (const o of [-7, -4, 4, 7]) { const h = H(p[0]+nx*o, p[1]+nz*o); row['o'+o] = h === null ? null : +(h - h0).toFixed(2); } rows.push(row); }
const big = rows.filter(r => [r.o7, r.o4, r['o-4'], r['o-7']].some(v => v !== null && Math.abs(v) > 0.35));
console.log('Punkte', rows.length, '| Punkte mit Querneigung >0,35 m innerhalb +-7 m:', big.length, '(' + Math.round(100*big.length/rows.length) + ' %)');
let mx = 0; for (const r of rows) for (const o of ['o-7','o-4','o4','o7']) if (r[o] !== null) mx = Math.max(mx, Math.abs(r[o])); console.log('groesster Hoehenunterschied zur Mittellinie bei +-7 m:', mx.toFixed(2), 'm');
console.log('Beispiele (Index: links+7 / links+4 / rechts-4 / rechts-7 relativ zur Mitte):'); for (const r of big.filter((_, k) => k % 6 === 0).slice(0, 14)) console.log(' ', r.i, r.o7, r.o4, r['o-4'], r['o-7']);
