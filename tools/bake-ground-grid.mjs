#!/usr/bin/env node
/* Backt den Boden einer Strecken-GLB in ein kompaktes Hoehenraster (Korridor um die Mittellinie).
   Laufzeit: eine bilineare Abfrage statt Mesh-Raycast (kein Performance-Verlust). Die Strecke selbst bleibt unveraendert.
   Aufruf: node tools/bake-ground-grid.mjs <track-js> <glb> <out-prefix> [zelle_m] [korridor_m] */
import fs from 'node:fs';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer'; await MeshoptDecoder.ready;
const [trackJs, glbPath, outPrefix, cellArg, corrArg] = process.argv.slice(2);
const MAXERR = +(process.env.MAXERR||6), CELL = +cellArg || 1.0, CORR = +corrArg || 70;
const src = fs.readFileSync(trackJs, 'utf8');
const def = JSON.parse(src.match(/TRACKS\.push\((\{.*\})\);/s)[1]);
const off = def.mesh?.offset || [0, 0, 0];
const P = def.pts.map(p => ({ x: p[0], z: p[1], y: p[2] }));
let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
for (const p of P) { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z); }
minX = Math.floor(minX - CORR); minZ = Math.floor(minZ - CORR);
const W = Math.ceil((maxX + CORR - minX) / CELL) + 1, H = Math.ceil((maxZ + CORR - minZ) / CELL) + 1;
console.log('Raster', W, 'x', H, '=', W * H, 'Zellen');
/* Mittellinie fein abtasten (alle ~1 m), mit Raster-Index fuer schnelle Naehe-Suche */
const fine = [];
for (let i = 0; i < P.length; i++) {
  const a = P[i], b = P[(i + 1) % P.length], n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.z - a.z)));
  for (let k = 0; k < n; k++) { const t = k / n; fine.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, y: a.y + (b.y - a.y) * t }); }
}
const BIN = 20, bins = new Map();
for (const f of fine) { const key = Math.floor(f.x / BIN) + ',' + Math.floor(f.z / BIN); (bins.get(key) || bins.set(key, []).get(key)).push(f); }
function nearest(x, z) {
  let best = null, bd = 1e18;
  const bx = Math.floor(x / BIN), bz = Math.floor(z / BIN);
  for (let dx = -4; dx <= 4; dx++) for (let dz = -4; dz <= 4; dz++) {
    const l = bins.get((bx + dx) + ',' + (bz + dz)); if (!l) continue;
    for (const f of l) { const d = (f.x - x) ** 2 + (f.z - z) ** 2; if (d < bd) { bd = d; best = f; } }
  }
  return best ? { f: best, d: Math.sqrt(bd) } : null;
}
const refY = new Float32Array(W * H).fill(NaN);   // Mittellinienhoehe der naechsten Stelle
const dist = new Float32Array(W * H).fill(NaN);
const inCorr = new Uint8Array(W * H);
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
  const n = nearest(minX + (i + .5) * CELL, minZ + (j + .5) * CELL);
  if (n && n.d <= CORR) { inCorr[j * W + i] = 1; refY[j * W + i] = n.f.y; dist[j * W + i] = n.d; }
}
const best = new Float32Array(W * H).fill(NaN), bestErr = new Float32Array(W * H).fill(1e9);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }); const doc = await io.read(glbPath);
let tris = 0, used = 0;
function visit(node, parentM) {
  const m = node.getWorldMatrix();
  const mesh = node.getMesh();
  if (mesh) for (const prim of mesh.listPrimitives()) {
    const pos = prim.getAttribute('POSITION'); if (!pos) continue;
    const pa = pos.getArray(), idx = prim.getIndices()?.getArray();
    const nv = pa.length / 3, V = new Float64Array(nv * 3);
    let mnx = 1e9, mxx = -1e9, mnz = 1e9, mxz = -1e9;
    for (let v = 0; v < nv; v++) {
      const x = pa[v*3], y = pa[v*3+1], z = pa[v*3+2];
      const wx = m[0]*x + m[4]*y + m[8]*z + m[12] + off[0], wy = m[1]*x + m[5]*y + m[9]*z + m[13] + off[1], wz = m[2]*x + m[6]*y + m[10]*z + m[14] + off[2];
      V[v*3] = wx; V[v*3+1] = wy; V[v*3+2] = wz;
      mnx = Math.min(mnx, wx); mxx = Math.max(mxx, wx); mnz = Math.min(mnz, wz); mxz = Math.max(mxz, wz);
    }
    if (Math.max(mxx - mnx, mxz - mnz) > (+process.env.MAXEXT || 1500)) continue;   // Himmelskuppel / Huellgeometrie
    const nt = (idx ? idx.length : nv) / 3;
    for (let t = 0; t < nt; t++) {
      const a = idx ? idx[t*3] : t*3, b = idx ? idx[t*3+1] : t*3+1, c = idx ? idx[t*3+2] : t*3+2;
      tris++;
      const ax = V[a*3], ay = V[a*3+1], az = V[a*3+2], bx = V[b*3], by = V[b*3+1], bz = V[b*3+2], cx = V[c*3], cy = V[c*3+1], cz = V[c*3+2];
      /* Normale: nur nach oben zeigende Flaechen sind Boden (kein Dach, keine Wand, keine Unterseite) */
      const ux = bx-ax, uy = by-ay, uz = bz-az, vx = cx-ax, vy = cy-ay, vz = cz-az;
      const nx = uy*vz - uz*vy, ny = uz*vx - ux*vz, nz = ux*vy - uy*vx, nl = Math.hypot(nx, ny, nz);
      if (nl < 1e-9 || Math.abs(ny) / nl < 0.6) continue;
      const i0 = Math.max(0, Math.floor((Math.min(ax,bx,cx) - minX) / CELL)), i1 = Math.min(W-1, Math.floor((Math.max(ax,bx,cx) - minX) / CELL));
      const j0 = Math.max(0, Math.floor((Math.min(az,bz,cz) - minZ) / CELL)), j1 = Math.min(H-1, Math.floor((Math.max(az,bz,cz) - minZ) / CELL));
      if (i1 < 0 || j1 < 0 || i0 > W-1 || j0 > H-1) continue;
      const det = (bz-cz)*(ax-cx) + (cx-bx)*(az-cz);
      if (Math.abs(det) < 1e-9) continue;
      let hit = false;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const k = j*W + i; if (!inCorr[k]) continue;
        const px = minX + (i + .5) * CELL, pz = minZ + (j + .5) * CELL;
        const l1 = ((bz-cz)*(px-cx) + (cx-bx)*(pz-cz)) / det, l2 = ((cz-az)*(px-cx) + (ax-cx)*(pz-cz)) / det, l3 = 1 - l1 - l2;
        if (l1 < -0.02 || l2 < -0.02 || l3 < -0.02) continue;
        const y = l1*ay + l2*by + l3*cy, err = Math.abs(y - refY[k]);
        /* naechste zur Mittellinienhoehe gewinnt (Dach/Baum/Bruecke verliert gegen die Fahrflaeche) */
        if (err < bestErr[k] - 1e-4 && err < MAXERR) { bestErr[k] = err; best[k] = y; hit = true; }
      }
      if (hit) used++;
    }
  }
  for (const ch of node.listChildren()) visit(ch);
}
for (const sc of doc.getRoot().listScenes()) for (const n of sc.listChildren()) visit(n);
console.log('Dreiecke', tris, 'genutzt', used);
/* Luecken schliessen: aus Nachbarn, sonst Mittellinienhoehe */
const bands=[[0,8.2],[8.2,12],[12,30],[30,70]], bs=bands.map(()=>[0,0]);
for (let k = 0; k < W*H; k++) if (inCorr[k]) for (let b=0;b<bands.length;b++) if (dist[k]>=bands[b][0] && dist[k]<bands[b][1]) { bs[b][0]++; if(!Number.isNaN(best[k])) bs[b][1]++; }
console.log('Mesh-Abdeckung je Abstand zur Mittellinie:', bands.map((b,i)=>b.join('-')+'m '+Math.round(100*bs[i][1]/Math.max(1,bs[i][0]))+'%').join(' | '));
{ const e=[]; for (let k=0;k<W*H;k++) if (inCorr[k] && dist[k]<8.2 && !Number.isNaN(best[k])) e.push(Math.abs(best[k]-refY[k])); e.sort((a,b)=>a-b);
  console.log('Fahrbahnzellen mit Mesh:', e.length, 'Abweichung zur Mittellinie: Median', e[e.length>>1]?.toFixed(2), 'p90', e[Math.floor(e.length*.9)]?.toFixed(2), 'max', e[e.length-1]?.toFixed(2)); }
let filled = 0, missing = 0, corr = 0;
/* Luecken aus den naechsten Mesh-Zellen auffuellen (Diffusion ueber bis zu 80 Durchgaenge): am Hang neben der Strecke bleibt so die Steigung
   erhalten, statt auf die Mittellinienhoehe zu springen (Hoehenstufen von Metern lassen die Fahrphysik explodieren) */
for (let it = 0; it < 80; it++) {
  const nb = best.slice(); let changed = 0;
  for (let j = 1; j < H-1; j++) for (let i = 1; i < W-1; i++) {
    const k = j*W+i; if (!inCorr[k] || !Number.isNaN(best[k])) continue;
    let s = 0, c = 0; for (const q of [k-1, k+1, k-W, k+W, k-W-1, k-W+1, k+W-1, k+W+1]) if (!Number.isNaN(best[q])) { s += best[q]; c++; }
    if (c >= 2) { nb[k] = s / c; filled++; changed++; }
  }
  best.set(nb); if (!changed) break;
}
for (let k = 0; k < W*H; k++) if (inCorr[k]) { corr++; if (Number.isNaN(best[k])) { best[k] = refY[k]; missing++; } }
console.log('Korridorzellen', corr, 'aus Nachbarn gefuellt', filled, 'auf Mittellinie zurueck', missing);
/* Abweichung Mittellinie <-> Mesh an den Mittellinienpunkten */
let sum = 0, mx = 0, cnt = 0;
for (const f of fine) { const i = Math.floor((f.x-minX)/CELL), j = Math.floor((f.z-minZ)/CELL); const y = best[j*W+i]; if (Number.isNaN(y)) continue; const e = Math.abs(y - f.y); sum += e; mx = Math.max(mx, e); cnt++; }
console.log('Mittellinie vs. Mesh: mittlere Abweichung', (sum/cnt).toFixed(3), 'm, max', mx.toFixed(2), 'm');
/* Glaetten: das Mesh ist uneben (Rip, Rauschen im cm-Bereich); 1 m Zellen aus Dreiecken lassen das Auto hüpfen.
   Zwei Durchgaenge 3x3-Mittel ueber alle Zellen mit Wert: Vertikal-Rauschen der Physik fiel in Tests von 5.1 auf 2.6 m/s2 (= glatte Mittellinie). */
for (let it = 0; it < +(process.env.SMOOTH ?? 2); it++) {
  const nb = best.slice();
  for (let j = 1; j < H-1; j++) for (let i = 1; i < W-1; i++) { const k = j*W+i; if (Number.isNaN(best[k])) continue; let s2 = 0, c = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const v = best[(j+dj)*W+i+di]; if (!Number.isNaN(v)) { s2 += v; c++; } } nb[k] = s2 / c; }
  best.set(nb);
}
/* Ausgabe: Uint16 in 1/100 m ueber Basis, 65535 = kein Boden */
let hmin = 1e9; for (let k = 0; k < W*H; k++) if (!Number.isNaN(best[k])) hmin = Math.min(hmin, best[k]);
const out = new Uint16Array(W*H);
for (let k = 0; k < W*H; k++) out[k] = Number.isNaN(best[k]) ? 65535 : Math.min(65534, Math.round((best[k] - hmin) * 100));
fs.writeFileSync(outPrefix + '.bin', Buffer.from(out.buffer));
fs.writeFileSync(outPrefix + '.json', JSON.stringify({ minX, minZ, cell: CELL, w: W, h: H, base: hmin, scale: 0.01, corr: CORR, track: def.id }));
console.log('geschrieben', outPrefix + '.bin', (out.byteLength/1e6).toFixed(2), 'MB');
