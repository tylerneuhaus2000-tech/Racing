#!/usr/bin/env node
/* Silverstone: Boxengassen aus der GLB (Mesh asph_pitlane = Garagenkante) ableiten.
   Schreibt pitSystem-JSON (assets/tracks/silverstone_pits.json) und malt die Boxengasse als Klasse 1 (Asphalt) ins Untergrund-Raster.
   Aufruf: node build-pit-system.mjs [--paint] */
import fs from 'node:fs';
const PAINT = process.argv.includes('--paint');
const T = '../../assets/tracks/', def = JSON.parse(fs.readFileSync('silverstone-def.js', 'utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]); const CL = def.pts, N = CL.length, HW = def.halfWidth;
const meta = JSON.parse(fs.readFileSync(T + 'silverstone_gp_ground.json')); const surf = fs.readFileSync(T + 'silverstone_gp_ground_surf.bin'); const gbin = new Uint16Array(fs.readFileSync(T + 'silverstone_gp_ground.bin').buffer.slice(0));
const cls = (x, z) => { const i = Math.floor((x - meta.minX) / meta.cell), j = Math.floor((z - meta.minZ) / meta.cell); return (i < 0 || j < 0 || i >= meta.w || j >= meta.h) ? 0 : surf[j * meta.w + i]; };
const gy = (x, z, fb) => { const i = Math.floor((x - meta.minX) / meta.cell), j = Math.floor((z - meta.minZ) / meta.cell); if (i < 0 || j < 0 || i >= meta.w || j >= meta.h) return fb; const v = gbin[j * meta.w + i]; return v === 65535 ? fb : meta.base + meta.scale * v; };
const tris = JSON.parse(fs.readFileSync('pit-tris.json'));
const nearCL = (x, z) => { let bd = 1e18, bi = 0; for (let i = 0; i < N; i++) { const d = (CL[i][0] - x) ** 2 + (CL[i][1] - z) ** 2; if (d < bd) { bd = d; bi = i; } } return bi; };
const tanAt = i => { const a = CL[i], b = CL[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
const LANES = [{ id: 'A', name: 'Wing-Boxengasse', box: [-490, -262, 130, 480], a: 6, b: 6, nb: 20, off: 3.4 }, { id: 'B', name: 'Boxengasse Nord', box: [-130, 190, -762, -712], a: 5, b: 5, nb: 8, off: 3.0, ub: [40, 10.5] }];
const out = { speedLimit: 80, lanes: [] }; const paintPts = [];
for (const L of LANES) {
  const cen = tris.filter(t => { const c = [(t[0][0]+t[1][0]+t[2][0])/3, (t[0][2]+t[1][2]+t[2][2])/3]; return c[0] > L.box[0] && c[0] < L.box[1] && c[1] > L.box[2] && c[1] < L.box[3]; }).map(t => [(t[0][0]+t[1][0]+t[2][0])/3, (t[0][2]+t[1][2]+t[2][2])/3]);
  // robuste Gerade: PCA, Ausreisser (Haken an den Enden) iterativ verwerfen
  let pts = cen.slice(); let c0, d;
  for (let it = 0; it < 4; it++) { const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, mz = pts.reduce((s, p) => s + p[1], 0) / pts.length; let sxx = 0, sxz = 0, szz = 0; for (const p of pts) { sxx += (p[0]-mx)**2; sxz += (p[0]-mx)*(p[1]-mz); szz += (p[1]-mz)**2; } const ang = 0.5 * Math.atan2(2*sxz, sxx - szz); d = [Math.cos(ang), Math.sin(ang)]; c0 = [mx, mz]; pts = cen.filter(p => Math.abs((p[0]-mx)*-d[1] + (p[1]-mz)*d[0]) < 2.5); }
  const iA = nearCL(c0[0], c0[1]); const tt = tanAt(iA); if (d[0]*tt[0] + d[1]*tt[1] < 0) d = [-d[0], -d[1]];
  const u = p => (p[0]-c0[0])*d[0] + (p[1]-c0[1])*d[1]; const us = pts.map(u).sort((a, b) => a - b); const u0 = us[Math.floor(us.length * 0.01)], u1 = us[Math.floor(us.length * 0.99)];
  // Normale zur Strecke hin
  let n = [-d[1], d[0]]; const cc = CL[iA]; if ((cc[0]-c0[0])*n[0] + (cc[1]-c0[1])*n[1] < 0) n = [-n[0], -n[1]];
  const strip = uu => [c0[0] + d[0]*uu, c0[1] + d[1]*uu];
  // Fast-Lane-Abstand: bis zum Fahrbahn-Asphalt (Klasse 1 aus der Strecken-Mesh, nicht Boxengasse)
  const raw = surf; // vor dem Malen
  const FINE = []; for (let i = 0; i < N; i++) { const a = CL[i], b = CL[(i+1)%N], m = Math.ceil(Math.hypot(b[0]-a[0], b[1]-a[1])/1.5); for (let k = 0; k < m; k++) FINE.push([a[0]+(b[0]-a[0])*k/m, a[1]+(b[1]-a[1])*k/m]); }
  const dCL = (x, z) => { let bd = 1e18; for (const f of FINE) { const d = (f[0]-x)**2 + (f[1]-z)**2; if (d < bd) bd = d; } return Math.sqrt(bd); };
  const roadD = uu => { const s = strip(uu); for (let r = 3; r < 60; r += 0.5) if (dCL(s[0] + n[0]*r, s[1] + n[1]*r) <= HW) return r; return 60; };
  const roadD_old = uu => { const s = strip(uu); for (let r = 3; r < 60; r += 0.5) if (cls(s[0] + n[0]*r, s[1] + n[1]*r) === 1) return r; return 60; };
  const us2 = []; for (let uu = u0; uu <= u1; uu += 3) us2.push(uu);
  let fo = us2.map(uu => Math.min(6.4, Math.max(4.8, roadD(uu) - 3.2))); for (let k = 0; k < 3; k++) fo = fo.map((_, i) => { let s = 0, c = 0; for (let j = Math.max(0, i-7); j <= Math.min(fo.length-1, i+7); j++) { s += fo[j]; c++; } return s/c; });
  const F = us2.map((uu, i) => { const s = strip(uu); return [s[0] + n[0]*fo[i], s[1] + n[1]*fo[i]]; });
  // Ein-/Ausfahrt: Bezier von/zur Streckenkante
  const iIn = (nearCL(F[0][0], F[0][1]) - L.a + N) % N, iOut = (nearCL(F[F.length-1][0], F[F.length-1][1]) + L.b) % N;
  const sideSign = ((CL[iA][0]-c0[0])*n[0] + (CL[iA][1]-c0[1])*n[1]) > 0 ? 1 : 1; // n zeigt zur Strecke: Boxengasse liegt in -n von der Strecke aus gesehen
  const edge = (i, k) => { const t = tanAt(i); const nl = [-t[1], t[0]]; const toLane = ((c0[0]-CL[i][0])*nl[0] + (c0[1]-CL[i][1])*nl[1]) > 0 ? 1 : -1; return [CL[i][0] + nl[0]*toLane*(HW-2.6), CL[i][1] + nl[1]*toLane*(HW-2.6), t]; };
  const bez = (P0, T0, P3, T3, len) => { const dd = Math.hypot(P3[0]-P0[0], P3[1]-P0[1]), l = Math.min(len, dd*0.45); const P1 = [P0[0]+T0[0]*l, P0[1]+T0[1]*l], P2 = [P3[0]-T3[0]*l, P3[1]-T3[1]*l]; const r = []; const m = Math.max(4, Math.ceil(dd/3)); for (let k = 0; k <= m; k++) { const t = k/m, a = (1-t)**3, b = 3*(1-t)**2*t, c = 3*(1-t)*t*t, e = t**3; r.push([a*P0[0]+b*P1[0]+c*P2[0]+e*P3[0], a*P0[1]+b*P1[1]+c*P2[1]+e*P3[1]]); } return r; };
  const eIn = edge(iIn), eOut = edge(iOut);
  const inC = bez([eIn[0], eIn[1]], eIn[2], F[0], d, 70), outC = bez(F[F.length-1], d, [eOut[0], eOut[1]], eOut[2], 70);
  const path = [...inC.slice(0, -1), ...F, ...outC.slice(1)]; const lane = { id: L.id, name: L.name, path: path.map(p => [+p[0].toFixed(2), +p[1].toFixed(2), +gy(p[0], p[1], CL[iA][2]).toFixed(2)]), entryIdx: iIn, exitIdx: iOut };
  // Kennzahlen entlang des Pfads
  const cum = [0]; for (let k = 1; k < path.length; k++) cum.push(cum[k-1] + Math.hypot(path[k][0]-path[k-1][0], path[k][1]-path[k-1][1]));
  const nIn = inC.length - 1, nF = F.length; lane.gateIn = +cum[Math.min(nIn, 4)].toFixed(1); lane.laneStart = +cum[nIn].toFixed(1); lane.laneEnd = +cum[nIn + nF - 1].toFixed(1); lane.gateOut = +(cum[cum.length - 1] - 8).toFixed(1); lane.len = +cum[cum.length-1].toFixed(1); lane.half = 6.0;
  // 20 Boxen
  const span = (u1 - u0) - 70, step = L.ub ? L.ub[1] : span / (L.nb - 1), ub0 = L.ub ? L.ub[0] : 35; lane.boxes = []; for (let b = 0; b < L.nb; b++) { const uu = u0 + ub0 + b*step, s = strip(uu); const bx = s[0] + n[0]*L.off, bz = s[1] + n[1]*L.off; lane.boxes.push([+bx.toFixed(2), +bz.toFixed(2), +gy(bx, bz, CL[iA][2]).toFixed(2), +Math.atan2(d[0], d[1]).toFixed(4)]); }
  lane.boxRowOffset = L.off; out.lanes.push(lane);
  for (const p of path) paintPts.push([p[0], p[1], inC.includes(p) || outC.includes(p) ? 4.8 : 6.0]);
  console.log(L.id, 'u', u0.toFixed(0), u1.toFixed(0), 'laenge', (u1-u0).toFixed(0), 'dir', d.map(v => v.toFixed(3)), 'entryIdx', iIn, 'exitIdx', iOut, 'fastOff', Math.min(...fo).toFixed(1), Math.max(...fo).toFixed(1), 'pfad', path.length, 'gates', lane.gateIn, lane.laneStart, lane.laneEnd, lane.gateOut, lane.len);
}
fs.writeFileSync(T + 'silverstone_pits.json', JSON.stringify(out));
if (PAINT) { const s2 = Buffer.from(surf); let n = 0; for (const [x, z, r] of paintPts) for (let j = Math.floor((z - r - meta.minZ)); j <= Math.ceil(z + r - meta.minZ); j++) for (let i = Math.floor(x - r - meta.minX); i <= Math.ceil(x + r - meta.minX); i++) { if (i < 0 || j < 0 || i >= meta.w || j >= meta.h) continue; if (Math.hypot(i + meta.minX + .5 - x, j + meta.minZ + .5 - z) > r) continue; const k = j * meta.w + i; if (s2[k] !== 1 && s2[k] !== 2) { s2[k] = 1; n++; } } fs.writeFileSync(T + 'silverstone_gp_ground_surf.bin', s2); console.log('Boxengasse gemalt: Zellen', n); }
