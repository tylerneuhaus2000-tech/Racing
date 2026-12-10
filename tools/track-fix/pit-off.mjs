import fs from 'node:fs';
const def = JSON.parse(fs.readFileSync('silverstone-def.js','utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]); const P = def.pts, N = P.length;
const tris = JSON.parse(fs.readFileSync('pit-tris.json'));
const out = [];
for (const t of tris) { const c = [0,1,2].map(k => (t[0][k]+t[1][k]+t[2][k])/3); let bd = 1e18, bi = 0; for (let i = 0; i < N; i++) { const d = (P[i][0]-c[0])**2 + (P[i][1]-c[2])**2; if (d < bd) { bd = d; bi = i; } }
  const a = P[bi], b = P[(bi+1)%N], tx = b[0]-a[0], tz = b[1]-a[1], tl = Math.hypot(tx, tz), sx = -tz/tl, sz = tx/tl; // side = links? (Spiel: side vektor)
  const lat = (c[0]-a[0])*sx + (c[2]-a[1])*sz; if (Math.sqrt(bd) < 80) out.push({ i: bi, lat: +lat.toFixed(1), y: +c[1].toFixed(2) }); }
out.sort((p, q) => p.i - q.i); const seg = (a, b) => out.filter(r => (a <= b ? r.i >= a && r.i <= b : r.i >= a || r.i <= b));
for (const [n, a, b] of [['A', 330, 25], ['B', 145, 170]]) { const r = seg(a, b); console.log(n, r.map(x => x.i + ':' + x.lat).join(' ')); }
