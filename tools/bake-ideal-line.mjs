#!/usr/bin/env node
/* Backt die im Linien-Editor gespeicherte Linie (assets/tracks/redbull_ring_line.json) zu Punkten + Tempo fuer das Spiel:
   assets/tracks/redbull-ring-line.js haengt TRACKS[redbullring-custom].idealLine = { x[], z[], v[] } an (v in m/s). Aufruf: node tools/bake-ideal-line.mjs */
import fs from 'node:fs'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url); const A = require('./autopilot/autopilot.js');
const J = JSON.parse(fs.readFileSync(process.env.LINEJSON || 'assets/tracks/redbull_ring_line.json', 'utf8'));
const def = JSON.parse(fs.readFileSync(process.env.TRACKJS || 'assets/tracks/redbull-ring.js', 'utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]);
const R = def.pts, S = []; for (let i = 0; i < R.length; i++) { const a = R[i], b = R[(i+1)%R.length], n = Math.max(1, Math.round(Math.hypot(b[0]-a[0], b[1]-a[1]) / 3)); for (let k = 0; k < n; k++) { const t = k/n; S.push({ pos: { x: a[0]+(b[0]-a[0])*t, y: a[2]+(b[2]-a[2])*t, z: a[1]+(b[1]-a[1])*t } }); } }
const nodes = J.nodes, n = nodes.length, xs = [], zs = [];
for (let i = 0; i < n; i++) { const p0 = nodes[(i-1+n)%n], p1 = nodes[i], p2 = nodes[(i+1)%n], p3 = nodes[(i+2)%n]; const len = Math.hypot(p2[0]-p1[0], p2[1]-p1[1]), steps = Math.max(2, Math.ceil(len / 3));
  for (let k = 0; k < steps; k++) { const t = k/steps, t2 = t*t, t3 = t2*t; const f = (a, b, c, d) => 0.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3); xs.push(f(p0[0], p1[0], p2[0], p3[0])); zs.push(f(p0[1], p1[1], p2[1], p3[1])); } }
const ap = A.create({ samples: S, N: S.length, halfW: def.halfWidth }, {}, Object.assign({}, J.params, { customLine: { x: xs, z: zs } }));
const L = ap.line; const r1 = v => Math.round(v * 10) / 10;
let out;
if (J.precise) { // zentimetergenau: dichte Spline (0,5 m) direkt aus den Knoten, Tempo vom Autopiloten daneben gelegt
  const dx = [], dz = []; for (let i = 0; i < n; i++) { const p0 = nodes[(i-1+n)%n], p1 = nodes[i], p2 = nodes[(i+1)%n], p3 = nodes[(i+2)%n]; const len = Math.hypot(p2[0]-p1[0], p2[1]-p1[1]), steps = Math.max(4, Math.ceil(len / 0.1));
    for (let k = 0; k < steps; k++) { const t = k/steps, t2 = t*t, t3 = t2*t; const f = (a, b, c, d) => 0.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3); dx.push(f(p0[0], p1[0], p2[0], p3[0])); dz.push(f(p0[1], p1[1], p2[1], p3[1])); } }
  const px = [], pz = []; let acc = 0, nextS = 0; for (let i = 0; i < dx.length; i++) { const j = (i+1) % dx.length, seg = Math.hypot(dx[j]-dx[i], dz[j]-dz[i]); while (nextS <= acc + seg) { const t = seg > 0 ? (nextS - acc) / seg : 0; px.push(dx[i] + (dx[j]-dx[i])*t); pz.push(dz[i] + (dz[j]-dz[i])*t); nextS += 0.5; } acc += seg; }
  // Tempoprofil auf der exakten Linie rechnen (nicht auf der aus der Mittellinie rekonstruierten): Kruemmung kommt so aus der glatten Spline-Geometrie
  const S2 = []; { let accD = 0, nx2 = 0; for (let i = 0; i < dx.length; i++) { const j = (i+1) % dx.length, seg = Math.hypot(dx[j]-dx[i], dz[j]-dz[i]); while (nx2 <= accD + seg) { const t = seg > 0 ? (nx2 - accD) / seg : 0, x = dx[i] + (dx[j]-dx[i])*t, z = dz[i] + (dz[j]-dz[i])*t; let bd = 1e18, by = 0; for (const q of S) { const d = (q.pos.x-x)**2 + (q.pos.z-z)**2; if (d < bd) { bd = d; by = q.pos.y; } } S2.push({ pos: { x, y: by, z } }); nx2 += 2; } accD += seg; } }
  const apE = A.create({ samples: S2, N: S2.length, halfW: def.halfWidth }, {}, Object.assign({}, J.params, { customLine: { x: S2.map(q => q.pos.x), z: S2.map(q => q.pos.z) } }));
  L.px = apE.line.px; L.pz = apE.line.pz; L.v = apE.line.v; ap.lapTimeEst = apE.lapTimeEst;
  const M = L.px.length; const pv = []; let jj = 0, bd = 1e18; for (let k = 0; k < M; k++) { const d = (L.px[k]-px[0])**2 + (L.pz[k]-pz[0])**2; if (d < bd) { bd = d; jj = k; } }
  for (let i = 0; i < px.length; i++) { let bb = 1e18, bj = jj; for (let d = -30; d <= 30; d++) { const k = ((jj + d) % M + M) % M, q = (L.px[k]-px[i])**2 + (L.pz[k]-pz[i])**2; if (q < bb) { bb = q; bj = k; } } jj = bj; pv.push(L.v[bj]); }
  const r3 = v => Math.round(v * 1000) / 1000;
  out = { x: px.map(r3), z: pz.map(r3), v: pv.map(r1), lapTimeEst: +ap.lapTimeEst.toFixed(2), params: J.params, precise: true };
} else out = { x: Array.from(L.px, r1), z: Array.from(L.pz, r1), v: Array.from(L.v, r1), lapTimeEst: +ap.lapTimeEst.toFixed(2), params: J.params };
fs.writeFileSync(process.env.OUTJS || 'assets/tracks/redbull-ring-line.js', "/* Erzeugt von tools/bake-ideal-line.mjs aus assets/tracks/redbull_ring_line.json (Linien-Editor). */\n(function(){ const t = (typeof TRACKS !== 'undefined' ? TRACKS : []).find(x => x.id === '" + (process.env.TRACKID || 'redbullring-custom') + "'); if (t) t.idealLine = " + JSON.stringify(out) + "; })();\n");
console.log('Punkte', out.x.length, '| Plan', out.lapTimeEst, 's | v', Math.min(...out.v).toFixed(0) + '-' + Math.max(...out.v).toFixed(0), 'm/s | Datei', (fs.statSync(process.env.OUTJS || 'assets/tracks/redbull-ring-line.js').size / 1000).toFixed(0), 'kB');
