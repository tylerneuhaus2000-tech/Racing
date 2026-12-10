#!/usr/bin/env node
/* Wandzellen auf befahrbarem Untergrund (Asphalt 1 / Kerb 2) entfernen (unsichtbare Mauern); Boxengassen-Naehe bleibt unberuehrt (Garagenfronten).
   Aufruf: node clean-walls.mjs <ground-prefix> [pits.json] */
import fs from 'node:fs';
const [P, pitsJ] = process.argv.slice(2); const m = JSON.parse(fs.readFileSync(P + '.json')), w = JSON.parse(fs.readFileSync(P + '_walls.json')); const s = fs.readFileSync(P + '_surf.bin'), b = Buffer.from(fs.readFileSync(P + '_walls.bin'));
const pit = pitsJ ? JSON.parse(fs.readFileSync(pitsJ)).lanes.flatMap(l => l.path) : [];
const near = (x, z) => { for (const p of pit) if ((p[0]-x)**2 + (p[1]-z)**2 < 9**2) return true; return false; };
// Boxengassen-Pfade (3,5 m) und Ideallinie (2,2 m) muessen frei von Wandzellen sein (Ein-/Ausfahrten, Luecken in der Bande)
const lineJs = process.argv[4]; let IL = null; if (lineJs && fs.existsSync(lineJs)) IL = JSON.parse(fs.readFileSync(lineJs, 'utf8').match(/idealLine = (\{.*\}); \}\)/)[1]);
const clear = []; for (const p of pit) clear.push([p[0], p[1], 3.5]); if (IL) for (let i = 0; i < IL.x.length; i += 1) clear.push([IL.x[i], IL.z[i], 2.2]);
let cleared = 0; for (const [cx, cz, rad] of clear) for (let j = Math.floor((cz-rad-w.minZ)/w.cell); j <= Math.ceil((cz+rad-w.minZ)/w.cell); j++) for (let i = Math.floor((cx-rad-w.minX)/w.cell); i <= Math.ceil((cx+rad-w.minX)/w.cell); i++) { if (i < 0 || j < 0 || i >= w.w || j >= w.h) continue; if (Math.hypot(w.minX+i*w.cell-cx, w.minZ+j*w.cell-cz) > rad) continue; const k = j*w.w+i; if ((b[k>>3] >> (k&7)) & 1) { b[k>>3] &= ~(1 << (k&7)); cleared++; } }
console.log('freigeraeumt (Pit-Pfade/Ideallinie):', cleared);
let r = 0, kept = 0;
for (let j = 0; j < w.h; j++) for (let i = 0; i < w.w; i++) { const k = j*w.w+i; if (!((b[k>>3] >> (k&7)) & 1)) continue; const c = s[Math.floor(j*w.cell/m.cell)*m.w + Math.floor(i*w.cell/m.cell)]; if (c !== 1 && c !== 2) continue; if (pit.length && near(w.minX+i*w.cell, w.minZ+j*w.cell)) { kept++; continue; } b[k>>3] &= ~(1 << (k&7)); r++; }
fs.writeFileSync(P + '_walls.bin', b); console.log('Wandzellen auf Asphalt/Kerb entfernt:', r, '| in Boxengasse behalten:', kept);
