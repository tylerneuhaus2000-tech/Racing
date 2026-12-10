#!/usr/bin/env node
/* Zeichnet die Autopilot-Rennlinie (tools/autopilot/autopilot.js) auf die Untergrund-Karte: Farbe = geplantes Tempo, Pfeile = Fahrtrichtung,
   Marker = Start/Ziel und die langsamsten Punkte. Ausgabe: PNG. */
import fs from 'node:fs'; import { createRequire } from 'node:module'; import sharp from 'sharp';
const require = createRequire(import.meta.url); const A = require('../autopilot/autopilot.js');
const out = process.argv[2] || '../../docs/ideal-line-redbullring.png';
const prefix = '../../assets/tracks/redbull_ring_2025_ground'; const meta = JSON.parse(fs.readFileSync(prefix + '.json'));
const def = JSON.parse(fs.readFileSync('../../assets/tracks/redbull-ring.js', 'utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]);
const R = def.pts, S = []; for (let i = 0; i < R.length; i++) { const a = R[i], b = R[(i+1)%R.length], n = Math.max(1, Math.round(Math.hypot(b[0]-a[0], b[1]-a[1]) / 3)); for (let k = 0; k < n; k++) { const t = k/n; S.push({ pos: { x: a[0]+(b[0]-a[0])*t, y: a[2]+(b[2]-a[2])*t, z: a[1]+(b[1]-a[1])*t } }); } }
const ap = A.create({ samples: S, N: S.length, halfW: def.halfWidth }, {}, { pace: 1.0, powerFactor: 0.73, brakeLead: 0.65 });
const L = ap.line;
let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9; for (let i = 0; i < L.n; i++) { minX = Math.min(minX, L.px[i]); maxX = Math.max(maxX, L.px[i]); minZ = Math.min(minZ, L.pz[i]); maxZ = Math.max(maxZ, L.pz[i]); }
const pad = 70, SC = 1.3; const x0 = Math.floor(minX - pad), z0 = Math.floor(minZ - pad), x1 = Math.ceil(maxX + pad), z1 = Math.ceil(maxZ + pad);
const W = Math.round((x1 - x0) * SC), H = Math.round((z1 - z0) * SC);
const base = await sharp(prefix + '_surf.png').extract({ left: Math.round(x0 - meta.minX), top: Math.round(z0 - meta.minZ), width: x1 - x0, height: z1 - z0 }).resize(W, H, { kernel: 'nearest' }).png().toBuffer();
const P = (x, z) => [(x - x0) * SC, (z - z0) * SC];
const vmin = Math.min(...L.v), vmax = Math.max(...L.v); const col = v => { const t = (v - vmin) / (vmax - vmin); const r = Math.round(255 * Math.min(1, 2 * (1 - t))), g = Math.round(255 * Math.min(1, 2 * t)); return `rgb(${r},${g},40)`; };
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">`;
for (let i = 0; i < L.n; i++) { const j = (i + 1) % L.n; const [a, b] = P(L.px[i], L.pz[i]), [c, d] = P(L.px[j], L.pz[j]); svg += `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${d.toFixed(1)}" stroke="${col(L.v[i])}" stroke-width="3.2" stroke-linecap="round"/>`; }
for (let i = 0; i < L.n; i += Math.round(L.n / 24)) { const j = (i + 3) % L.n; const [a, b] = P(L.px[i], L.pz[i]), [c, d] = P(L.px[j], L.pz[j]); const ang = Math.atan2(d - b, c - a) * 180 / Math.PI; svg += `<polygon points="0,-6 12,0 0,6" transform="translate(${a.toFixed(1)},${b.toFixed(1)}) rotate(${ang.toFixed(0)})" fill="white" stroke="black" stroke-width="1"/>`; }
/* langsamste Punkte (lokale Minima) */
const mins = []; for (let i = 0; i < L.n; i++) { let isMin = true; for (let d = -40; d <= 40; d++) if (L.v[(i + d + L.n) % L.n] < L.v[i]) { isMin = false; break; } if (isMin && L.v[i] < vmax * 0.62) mins.push(i); }
mins.forEach((i, k) => { const [a, b] = P(L.px[i], L.pz[i]); svg += `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="9" fill="none" stroke="white" stroke-width="2.5"/><text x="${(a+12).toFixed(1)}" y="${(b-10).toFixed(1)}" font-family="Helvetica" font-size="15" font-weight="bold" fill="white" stroke="black" stroke-width="3" paint-order="stroke">${(L.v[i]*3.6).toFixed(0)} km/h</text>`; });
const [sx, sz] = P(L.px[0], L.pz[0]); svg += `<rect x="${(sx-8).toFixed(1)}" y="${(sz-8).toFixed(1)}" width="16" height="16" fill="white" stroke="black" stroke-width="2"/><text x="${(sx+14).toFixed(1)}" y="${(sz+5).toFixed(1)}" font-family="Helvetica" font-size="16" font-weight="bold" fill="white" stroke="black" stroke-width="3" paint-order="stroke">START/ZIEL</text>`;
svg += `<rect x="14" y="14" width="330" height="106" rx="8" fill="rgba(0,0,0,0.65)"/><text x="26" y="40" font-family="Helvetica" font-size="17" font-weight="bold" fill="white">Ideale Linie – Red Bull Ring</text><text x="26" y="62" font-family="Helvetica" font-size="13" fill="#ddd">Plan: ${ap.lapTimeEst.toFixed(1)} s (fliegende Runde), ${(S.length*3/1000).toFixed(2)} km</text><defs><linearGradient id="g"><stop offset="0" stop-color="rgb(255,0,40)"/><stop offset="0.5" stop-color="rgb(255,255,40)"/><stop offset="1" stop-color="rgb(0,255,40)"/></linearGradient></defs><rect x="26" y="74" width="200" height="12" fill="url(#g)"/><text x="26" y="104" font-family="Helvetica" font-size="12" fill="#ddd">${(vmin*3.6).toFixed(0)} km/h</text><text x="196" y="104" font-family="Helvetica" font-size="12" fill="#ddd">${(vmax*3.6).toFixed(0)} km/h</text></svg>`;
await sharp(base).composite([{ input: Buffer.from(svg), top: 0, left: 0 }]).png().toFile(out);
console.log('geschrieben', out, W + 'x' + H, '| Plan', ap.lapTimeEst.toFixed(1), 's | langsame Punkte', mins.map(i => (L.v[i]*3.6).toFixed(0)).join(', '));
