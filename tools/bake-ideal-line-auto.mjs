#!/usr/bin/env node
/* Ideallinie aus dem Autopiloten (Mindestkruemmung + Grip-/Leistungsprofil) fuer eine Strecke ohne handgezeichnete Linie.
   Aufruf: node tools/bake-ideal-line-auto.mjs <track-def.js> <track-id> <out.js> [pace] [powerFactor] [brakeLead] */
import fs from 'node:fs'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url); const A = require('./autopilot/autopilot.js');
const [defJs, id, outJs, pace, pf, bl] = process.argv.slice(2);
const def = JSON.parse(fs.readFileSync(defJs, 'utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]); let R = def.pts.map(p => p.slice()), S = [];
for (let it = 0; it < (+process.env.SMOOTH || 0); it++) { const n = R.length; R = R.map((p, i) => { const a = R[(i-1+n)%n], b = R[(i+1)%n]; return [(a[0]+2*p[0]+b[0])/4, (a[1]+2*p[1]+b[1])/4, p[2]]; }); }
for (let i = 0; i < R.length; i++) { const a = R[i], b = R[(i+1)%R.length], n = Math.max(1, Math.round(Math.hypot(b[0]-a[0], b[1]-a[1]) / 3)); for (let k = 0; k < n; k++) { const t = k/n; S.push({ pos: { x: a[0]+(b[0]-a[0])*t, y: a[2]+(b[2]-a[2])*t, z: a[1]+(b[1]-a[1])*t } }); } }
const params = { pace: +pace || 1.3, powerFactor: +pf || 1.1, brakeLead: +bl || 0.65 };
const ap = A.create({ samples: S, N: S.length, halfW: def.halfWidth }, {}, params); const L = ap.line; const r1 = v => Math.round(v * 10) / 10;
if (process.env.GROUND) { // Punkte, die auf der Karte nicht Asphalt/Kerb sind, zur Original-Mittellinie ziehen
  const meta = JSON.parse(fs.readFileSync(process.env.GROUND + '.json')), surf = fs.readFileSync(process.env.GROUND + '_surf.bin'), P0 = def.pts;
  const okAt = (x, z) => { const i = Math.floor(x - meta.minX), j = Math.floor(z - meta.minZ); const c = surf[j * meta.w + i]; return c === 1 || c === 2; };
  const near = (x, z) => { let bd = 1e18, b = P0[0]; for (let i = 0; i < P0.length; i++) { const a = P0[i], c = P0[(i+1)%P0.length]; const abx = c[0]-a[0], abz = c[1]-a[1], den = abx*abx+abz*abz, t = Math.max(0, Math.min(1, ((x-a[0])*abx+(z-a[1])*abz)/den)); const px = a[0]+abx*t, pz = a[1]+abz*t, d = (x-px)**2+(z-pz)**2; if (d < bd) { bd = d; b = [px, pz]; } } return b; };
  let fixed = 0; for (let i = 0; i < L.px.length; i++) { if (okAt(L.px[i], L.pz[i])) continue; const c = near(L.px[i], L.pz[i]); for (let k = 1; k <= 20; k++) { const t = k / 20, x = L.px[i] + (c[0]-L.px[i])*t, z = L.pz[i] + (c[1]-L.pz[i])*t; if (okAt(x, z)) { L.px[i] = x + (c[0]-x)*0.12; L.pz[i] = z + (c[1]-z)*0.12; break; } } fixed++; }
  console.log('auf Fahrbahn gezogen:', fixed);
}
const out = { x: Array.from(L.px, r1), z: Array.from(L.pz, r1), v: Array.from(L.v, r1), lapTimeEst: +ap.lapTimeEst.toFixed(2), params };
fs.writeFileSync(outJs, "/* Erzeugt von tools/bake-ideal-line-auto.mjs (Autopilot-Linie). */\n(function(){ const t = (typeof TRACKS !== 'undefined' ? TRACKS : []).find(x => x.id === '" + id + "'); if (t) t.idealLine = " + JSON.stringify(out) + "; })();\n");
console.log('Punkte', out.x.length, '| Plan', out.lapTimeEst, 's | v', Math.min(...out.v).toFixed(0) + '-' + Math.max(...out.v).toFixed(0), 'm/s');
