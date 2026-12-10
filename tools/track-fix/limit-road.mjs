#!/usr/bin/env node
/* Asphalt-Klasse nur nahe der Rennlinie lassen (die GLB hat mehrere ueberlagerte Layouts + Asphalt-Auslauf): weiter weg = Auslauf (3).
   Aufruf: node limit-road.mjs <track-def.js> <ground-prefix> [extra_m] */
import fs from 'node:fs';
const [defJs, prefix, extra] = process.argv.slice(2); const def = JSON.parse(fs.readFileSync(defJs, 'utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]);
const meta = JSON.parse(fs.readFileSync(prefix + '.json')); const surf = Buffer.from(fs.readFileSync(prefix + '_surf.bin'));
const LIM = def.halfWidth + (+extra || 1.5), P = def.pts, fine = [];
for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i+1)%P.length], n = Math.max(1, Math.ceil(Math.hypot(b[0]-a[0], b[1]-a[1]) / 1.5)); for (let k = 0; k < n; k++) { const t = k/n; fine.push([a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t]); } }
const BIN = 20, bins = new Map(); for (const f of fine) { const key = Math.floor(f[0]/BIN)+','+Math.floor(f[1]/BIN); (bins.get(key) || bins.set(key, []).get(key)).push(f); }
let changed = 0;
for (let j = 0; j < meta.h; j++) for (let i = 0; i < meta.w; i++) { const k = j*meta.w+i; if (surf[k] !== 1) continue; const x = meta.minX+i+.5, z = meta.minZ+j+.5; const bx = Math.floor(x/BIN), bz = Math.floor(z/BIN); let bd = 1e18;
  for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) { const l = bins.get((bx+dx)+','+(bz+dz)); if (!l) continue; for (const f of l) { const d = (f[0]-x)**2 + (f[1]-z)**2; if (d < bd) bd = d; } }
  if (Math.sqrt(bd) > LIM) { surf[k] = 3; changed++; } }
fs.writeFileSync(prefix + '_surf.bin', surf); console.log('Asphalt -> Auslauf (zu weit von der Rennlinie):', changed, 'Zellen, Grenze', LIM, 'm');
