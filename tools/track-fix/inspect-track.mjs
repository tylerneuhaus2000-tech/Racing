#!/usr/bin/env node
/* P1: Jedes Mesh des Strecken-GLB vermessen: Weltlage (mit Spiel-Offset), Dreiecke, Flaeche, Anteil nach oben zeigender Flaechen,
   Abstand zur Mittellinie, mittlere Texturfarbe. Ausgabe: layers-raw.json + Tabelle. */
import fs from 'node:fs'; import { NodeIO } from '@gltf-transform/core'; import { KHRMaterialsSpecular, KHRTextureTransform, KHRMeshQuantization, EXTMeshoptCompression, EXTTextureWebP } from '@gltf-transform/extensions'; import sharp from 'sharp'; import { MeshoptDecoder } from 'meshoptimizer'; await MeshoptDecoder.ready;
const glb = process.argv[2] || '../../assets/tracks/redbull_ring_2025_layout.glb';
const src = fs.readFileSync(process.env.TRACKJS || '../../assets/tracks/redbull-ring.js', 'utf8'); const def = JSON.parse(src.match(/TRACKS\.push\((\{.*\})\);/s)[1]);
const off = def.mesh.offset, P = def.pts.map(p => ({ x: p[0], z: p[1], y: p[2] }));
const io = new NodeIO().registerExtensions([KHRMaterialsSpecular, KHRTextureTransform, KHRMeshQuantization, EXTMeshoptCompression, EXTTextureWebP]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }); const doc = await io.read(glb);
function nearest(x, z) { let bd = 1e18, b = null; for (const p of P) { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; b = p; } } return { d: Math.sqrt(bd), y: b.y }; }
const fine = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i+1) % P.length], n = Math.max(1, Math.ceil(Math.hypot(b.x-a.x, b.z-a.z))); for (let k = 0; k < n; k++) { const t = k / n; fine.push({ x: a.x+(b.x-a.x)*t, z: a.z+(b.z-a.z)*t, y: a.y+(b.y-a.y)*t }); } }
const BIN = 20, bins = new Map(); for (const f of fine) { const key = Math.floor(f.x/BIN)+','+Math.floor(f.z/BIN); (bins.get(key) || bins.set(key, []).get(key)).push(f); }
function near(x, z) { let bd = 1e18, b = null; const bx = Math.floor(x/BIN), bz = Math.floor(z/BIN); for (let r = 1; r <= 6; r++) { for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) { const l = bins.get((bx+dx)+','+(bz+dz)); if (!l) continue; for (const f of l) { const d = (f.x-x)**2 + (f.z-z)**2; if (d < bd) { bd = d; b = f; } } } if (b && Math.sqrt(bd) < r*BIN*0.7) break; } return b ? { d: Math.sqrt(bd), y: b.y } : { d: 999, y: 0 }; }
const out = []; let idx = 0;
const texColor = new Map();
async function colorOf(mat) {
  if (!mat) return null; const t = mat.getBaseColorTexture(); const bc = mat.getBaseColorFactor();
  if (!t) return { rgb: bc.slice(0, 3).map(v => Math.round(v * 255)), tex: false };
  if (texColor.has(t)) return texColor.get(t);
  try { const buf = Buffer.from(t.getImage()); const { data } = await sharp(buf).resize(16, 16, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    let r = 0, g = 0, b = 0; for (let i = 0; i < data.length; i += 3) { r += data[i]; g += data[i+1]; b += data[i+2]; } const n = data.length / 3;
    const c = { rgb: [Math.round(r / n), Math.round(g / n), Math.round(b / n)], tex: true }; texColor.set(t, c); return c; } catch (e) { return { rgb: null, tex: true, err: String(e.message).slice(0, 40) }; }
}
for (const node of doc.getRoot().listNodes()) {
  const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix();
  for (const prim of mesh.listPrimitives()) {
    const pa = prim.getAttribute('POSITION').getArray(), ix = prim.getIndices()?.getArray(); const nv = pa.length / 3;
    const V = new Float64Array(nv * 3); let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    for (let v = 0; v < nv; v++) { const x = pa[v*3], y = pa[v*3+1], z = pa[v*3+2];
      const w = [m[0]*x + m[4]*y + m[8]*z + m[12] + off[0], m[1]*x + m[5]*y + m[9]*z + m[13] + off[1], m[2]*x + m[6]*y + m[10]*z + m[14] + off[2]];
      V.set(w, v*3); for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], w[k]); mx[k] = Math.max(mx[k], w[k]); } }
    const nt = (ix ? ix.length : nv) / 3; let area = 0, upArea = 0, sideArea = 0; const band = { road: 0, kerb: 0, near: 0, far: 0 }, bandUp = { road: 0, kerb: 0, near: 0, far: 0 }, hz = [];  let cx = 0, cz = 0, cy = 0, aw = 0;
    for (let t = 0; t < nt; t++) { const a = ix ? ix[t*3] : t*3, b = ix ? ix[t*3+1] : t*3+1, c = ix ? ix[t*3+2] : t*3+2;
      const ux = V[b*3]-V[a*3], uy = V[b*3+1]-V[a*3+1], uz = V[b*3+2]-V[a*3+2], vx = V[c*3]-V[a*3], vy = V[c*3+1]-V[a*3+1], vz = V[c*3+2]-V[a*3+2];
      const nx = uy*vz-uz*vy, ny = uz*vx-ux*vz, nz = ux*vy-uy*vx, nl = Math.hypot(nx, ny, nz), ar = nl / 2; area += ar;
      { const mx2 = (V[a*3]+V[b*3]+V[c*3])/3, mz2 = (V[a*3+2]+V[b*3+2]+V[c*3+2])/3, my2 = (V[a*3+1]+V[b*3+1]+V[c*3+1])/3; const q = near(mx2, mz2); const k2 = q.d < 8.2 ? 'road' : q.d < 11 ? 'kerb' : q.d < 30 ? 'near' : 'far'; band[k2] += ar; if (nl > 0 && Math.abs(ny)/nl > 0.8) bandUp[k2] += ar; if (q.d < 8.2 && nl > 0 && Math.abs(ny)/nl > 0.8) hz.push(my2 - q.y); }
      if (nl > 0) { if (Math.abs(ny) / nl > 0.8) upArea += ar; else if (Math.abs(ny) / nl < 0.3) sideArea += ar; }
      cx += (V[a*3]+V[b*3]+V[c*3])/3 * ar; cy += (V[a*3+1]+V[b*3+1]+V[c*3+1])/3 * ar; cz += (V[a*3+2]+V[b*3+2]+V[c*3+2])/3 * ar; aw += ar; }
    cx /= aw || 1; cy /= aw || 1; cz /= aw || 1; const nr = nearest(cx, cz); const col = await colorOf(prim.getMaterial());
    out.push({ i: idx++, node: node.getName(), mat: prim.getMaterial()?.getName(), tris: nt, area: +area.toFixed(0), up: +(upArea/(area||1)).toFixed(2), side: +(sideArea/(area||1)).toFixed(2),
      bbox: [mn.map(v => +v.toFixed(1)), mx.map(v => +v.toFixed(1))], size: [0,1,2].map(k => +(mx[k]-mn[k]).toFixed(1)), distCL: +nr.d.toFixed(1), dyCL: +(cy - nr.y).toFixed(1), color: col?.rgb, tex: col?.tex, band: Object.fromEntries(Object.entries(band).map(([k, v]) => [k, Math.round(v)])), bandUp: Object.fromEntries(Object.entries(bandUp).map(([k, v]) => [k, Math.round(v)])), roadDy: hz.length ? +(hz.sort((p, q) => p - q)[hz.length >> 1]).toFixed(2) : null });
  }
}
fs.writeFileSync(process.env.OUTJSON || 'layers-raw.json', JSON.stringify(out, null, 1));
console.log('i  tris  area  up  | Flaeche road<8.2 kerb<11 near<30 far | roadDy | rgb');
for (const r of out) console.log(String(r.i).padStart(3), String(r.tris).padStart(6), String(r.area).padStart(8), r.up, '|', [r.band.road, r.band.kerb, r.band.near, r.band.far].map(v => String(v).padStart(8)).join(''), '|', r.roadDy, '|', JSON.stringify(r.color));
