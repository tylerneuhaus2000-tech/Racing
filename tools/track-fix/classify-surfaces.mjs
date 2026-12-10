#!/usr/bin/env node
/* P1/P2: Untergrund-Klassen je Rasterzelle aus der Textur-Farbe am Dreieck (nicht aus dem Mesh-Namen).
   Klassen: 1 road, 2 kerb, 3 runoff(Asphalt/Beton daneben), 4 grass, 5 gravel/sand, 6 sonstiges (Dach, Gebaeude, Boden unbestimmt)
   Ausgabe: <prefix>_surf.bin (Uint8, gleiche Zellen wie das Hoehenraster), <prefix>_surf.png (Ansicht), Statistik. */
import fs from 'node:fs'; import sharp from 'sharp'; import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer'; await MeshoptDecoder.ready;
const prefix = process.argv[2] || '../../assets/tracks/redbull_ring_2025_ground'; const meta = JSON.parse(fs.readFileSync(prefix + '.json'));
const def = JSON.parse(fs.readFileSync(process.env.TRACKJS || '../../assets/tracks/redbull-ring.js', 'utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]); const off = def.mesh.offset;
const { minX, minZ, cell: CELL, w: W, h: H } = meta;
const fine = []; const P = def.pts; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i+1)%P.length], n = Math.max(1, Math.ceil(Math.hypot(b[0]-a[0], b[1]-a[1]))); for (let k = 0; k < n; k++) { const t = k/n; fine.push({ x: a[0]+(b[0]-a[0])*t, z: a[1]+(b[1]-a[1])*t, y: a[2]+(b[2]-a[2])*t, i: fine.length }); } }
const BIN = 20, bins = new Map(); for (const f of fine) { const key = Math.floor(f.x/BIN)+','+Math.floor(f.z/BIN); (bins.get(key) || bins.set(key, []).get(key)).push(f); }
const nearIdx = (x, z) => { let bd = 1e18, bi = -1; const bx = Math.floor(x/BIN), bz = Math.floor(z/BIN); for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) { const l = bins.get((bx+dx)+','+(bz+dz)); if (!l) continue; for (const f of l) { const d = (f.x-x)**2+(f.z-z)**2; if (d < bd) { bd = d; bi = f.i; } } } if (bi < 0) return null; const a = fine[(bi+1)%fine.length], b = fine[(bi-1+fine.length)%fine.length]; const tx = a.x-b.x, tz = a.z-b.z; const side = ((x-fine[bi].x)*tz - (z-fine[bi].z)*tx) >= 0 ? 0 : 1; return { i: bi, side }; };
const near = (x, z) => { let bd = 1e18, b = null; const bx = Math.floor(x/BIN), bz = Math.floor(z/BIN); for (let r = 1; r <= 5; r++) { for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) { const l = bins.get((bx+dx)+','+(bz+dz)); if (!l) continue; for (const f of l) { const d = (f.x-x)**2+(f.z-z)**2; if (d < bd) { bd = d; b = f; } } } if (b && Math.sqrt(bd) < r*BIN*0.7) break; } return b ? { d: Math.sqrt(bd), y: b.y } : null; };
const doc = await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }).read(process.env.GLB || '../../assets/tracks/redbull_ring_2025_layout.glb');
const imgCache = new Map();
async function img(tex) { if (!tex) return null; if (imgCache.has(tex)) return imgCache.get(tex); let r = null; try { const { data, info } = await sharp(Buffer.from(tex.getImage())).resize(512, 512, { fit: 'inside' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); r = { data, w: info.width, h: info.height }; } catch (e) { r = null; } imgCache.set(tex, r); return r; }
function classify(r, g, b, a) {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), v = mx, sat = mx ? (mx - mn) / mx : 0;
  if (a < 40) return 0;                                              // durchsichtig (Zaun, Blatt): kein Boden
  if (g > r + 10 && g > b + 10) return 4;                            // gruen = Gras
  if ((r > 140 && g < 100 && b < 100) || (b > 120 && r < 90 && g < 110)) return 2;   // rot/blau = Kerb-Farbe
  if (r > g && g > b && r - b > 28 && v > 95) return 5;              // beige/braun = Kies/Sand
  if (sat < 0.22 && v < 105) return 1;                               // dunkel, unbunt = Asphalt
  if (sat < 0.22 && v >= 105) return 3;                              // hellgrau = Beton/Auslauf (weisse Linie: auch hell, siehe Nachbearbeitung)
  return 6;
}
const ROAD = new Set(process.env.ROADIDX ? process.env.ROADIDX.split(',').map(Number) : [30, 4, 5, 3, 38]); const NC = W * H; const roadCell = new Uint8Array(NC), kerbCell = new Uint8Array(NC); const KERB = new Set(process.env.KERBIDX !== undefined ? process.env.KERBIDX.split(',').filter(Boolean).map(Number) : [11, 84]); const cls = new Uint8Array(NC), refY = new Float32Array(NC).fill(NaN), best = new Float32Array(NC).fill(1e9), inCorr = new Uint8Array(NC);
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const n = near(minX + (i + .5) * CELL, minZ + (j + .5) * CELL); if (n && n.d <= (meta.corr || 70)) { inCorr[j*W+i] = 1; refY[j*W+i] = n.y; } }
let idx = 0; const counts = new Float64Array(8);
for (const node of doc.getRoot().listNodes()) { const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix();
  for (const prim of mesh.listPrimitives()) { idx++; const pa = prim.getAttribute('POSITION').getArray(), uv = prim.getAttribute('TEXCOORD_0'), ix = prim.getIndices().getArray(); if (!uv) continue;
    const mat = prim.getMaterial(), tex = mat?.getBaseColorTexture(), im = await img(tex); const fac = mat?.getBaseColorFactor() || [1, 1, 1, 1];
    const ti = mat?.getBaseColorTextureInfo?.(); const tt = ti?.getExtension?.('KHR_texture_transform'); const so = tt ? tt.getOffset() : [0, 0], ss = tt ? tt.getScale() : [1, 1];
    const W3 = v => [m[0]*pa[v*3]+m[4]*pa[v*3+1]+m[8]*pa[v*3+2]+m[12]+off[0], m[1]*pa[v*3]+m[5]*pa[v*3+1]+m[9]*pa[v*3+2]+m[13]+off[1], m[2]*pa[v*3]+m[6]*pa[v*3+1]+m[10]*pa[v*3+2]+m[14]+off[2]];
    const uvA = uv.getArray(); const sample = (u, vv) => { if (!im) return [Math.round(fac[0]*255), Math.round(fac[1]*255), Math.round(fac[2]*255), Math.round(fac[3]*255)]; u = u*ss[0]+so[0]; vv = vv*ss[1]+so[1]; u -= Math.floor(u); vv -= Math.floor(vv); const x = Math.min(im.w-1, Math.floor(u*im.w)), y = Math.min(im.h-1, Math.floor(vv*im.h)); const k = (y*im.w+x)*4; return [im.data[k]*fac[0], im.data[k+1]*fac[1], im.data[k+2]*fac[2], im.data[k+3]*fac[3]]; };
    for (let t = 0; t < ix.length; t += 3) { const a = ix[t], b = ix[t+1], c = ix[t+2], A = W3(a), B = W3(b), C = W3(c);
      const ux = B[0]-A[0], uy = B[1]-A[1], uz = B[2]-A[2], vx = C[0]-A[0], vy = C[1]-A[1], vz = C[2]-A[2]; const nx = uy*vz-uz*vy, ny = uz*vx-ux*vz, nz = ux*vy-uy*vx, nl = Math.hypot(nx, ny, nz); if (nl < 1e-9 || Math.abs(ny)/nl < 0.6) continue;
      const i0 = Math.max(0, Math.floor((Math.min(A[0],B[0],C[0])-minX)/CELL)), i1 = Math.min(W-1, Math.floor((Math.max(A[0],B[0],C[0])-minX)/CELL)), j0 = Math.max(0, Math.floor((Math.min(A[2],B[2],C[2])-minZ)/CELL)), j1 = Math.min(H-1, Math.floor((Math.max(A[2],B[2],C[2])-minZ)/CELL)); if (i1 < 0 || j1 < 0 || i0 > W-1 || j0 > H-1) continue;
      const det = (B[2]-C[2])*(A[0]-C[0]) + (C[0]-B[0])*(A[2]-C[2]); if (Math.abs(det) < 1e-9) continue;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const k = j*W+i; if (!inCorr[k]) continue; const px = minX+(i+.5)*CELL, pz = minZ+(j+.5)*CELL;
        const l1 = ((B[2]-C[2])*(px-C[0])+(C[0]-B[0])*(pz-C[2]))/det, l2 = ((C[2]-A[2])*(px-C[0])+(A[0]-C[0])*(pz-C[2]))/det, l3 = 1-l1-l2; if (l1 < -0.02 || l2 < -0.02 || l3 < -0.02) continue;
        const y = l1*A[1]+l2*B[1]+l3*C[1], err = Math.abs(y - refY[k]); if (ROAD.has(idx - 1) && err < 1.5) roadCell[k] = 1; if (KERB.has(idx - 1) && err < 2) kerbCell[k] = 1; if (err < best[k] - 1e-4 && err < 6) { const u = l1*uvA[a*2]+l2*uvA[b*2]+l3*uvA[c*2], vv = l1*uvA[a*2+1]+l2*uvA[b*2+1]+l3*uvA[c*2+1]; const px4 = sample(u, vv); const c2 = classify(px4[0], px4[1], px4[2], px4[3]); if (c2 === 0) continue; best[k] = err; cls[k] = c2; } } } } }
/* Nachbearbeitung: Fahrbahn aus den Asphalt-Meshes, Umfeld per Mehrheitsfilter, Kerb nur nahe am Fahrbahnrand */
const raw = cls.slice(); const dist = new Float32Array(NC).fill(99); const q = [];
for (let k = 0; k < NC; k++) if (roadCell[k]) { dist[k] = 0; q.push(k); }
for (let h = 0; h < q.length; h++) { const k = q[h], d = dist[k]; if (d >= 8) continue; const i = k % W, j = (k / W) | 0; for (const [di, dj] of [[1,0],[-1,0],[0,1],[0,-1]]) { const ni = i+di, nj = j+dj; if (ni < 0 || nj < 0 || ni >= W || nj >= H) continue; const nk = nj*W+ni; if (dist[nk] > d + 1) { dist[nk] = d + 1; q.push(nk); } } }
const maj = new Uint8Array(NC);
for (let j = 2; j < H-2; j++) for (let i = 2; i < W-2; i++) { const k = j*W+i; if (!inCorr[k]) continue; if (kerbCell[k]) { maj[k] = 2; continue; } if (roadCell[k]) { maj[k] = 1; continue; }
  const c = new Int16Array(8); for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) { const v = raw[(j+dj)*W+i+di]; if (v !== 1 && !roadCell[(j+dj)*W+i+di]) c[v]++; }
  let bi = 0, bv = -1; for (let v = 0; v < 8; v++) { if (v === 2) continue; if (c[v] > bv) { bv = c[v]; bi = v; } }
  if (bi === 1) bi = 3;
  /* Kerb ohne rot/weisse Textur: schmaler brauner/grauer Streifen direkt am Fahrbahnrand (Kerb-Textur mittelt zu braungrau) */
  if (dist[k] <= 2.5 && (raw[k] === 5 || raw[k] === 6 || (raw[k] === 3 && c[3] < 14 && c[4] < 8))) bi = 2;                                    /* dunkler Asphalt ausserhalb der Fahrbahn = Auslauf */
  if (bi === 6 && dist[k] > 3) bi = 4;                        /* verrauschte dunkle Wiesentextur */
  maj[k] = bi; }
/* Kerb nur, wo er lang genug am Rand entlang laeuft (>= ~16 m, Anteil > 55 % der Randzellen): kurze Reste sind Rand-Rauschen/Linien */
{ const NF = fine.length, ker = [new Float32Array(NF), new Float32Array(NF)], tot = [new Float32Array(NF), new Float32Array(NF)];
  const cellSide = new Int32Array(NC).fill(-1), cellIdx = new Int32Array(NC).fill(-1);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = j*W+i; if (!inCorr[k] || roadCell[k] || dist[k] > 2.5) continue; const r = nearIdx(minX+(i+.5)*CELL, minZ+(j+.5)*CELL); if (!r) continue; cellSide[k] = r.side; cellIdx[k] = r.i; tot[r.side][r.i]++; if (maj[k] === 2) ker[r.side][r.i]++; }
  const win = (arr, i) => { let s2 = 0; for (let d = -8; d <= 8; d++) s2 += arr[(i + d + NF) % NF]; return s2; };
  let removed = 0; for (let k = 0; k < NC; k++) { if (maj[k] !== 2 || cellIdx[k] < 0) continue; const sd = cellSide[k], i = cellIdx[k]; const f = win(ker[sd], i) / Math.max(1, win(tot[sd], i)); if (f < 0.55) { maj[k] = raw[k] === 5 ? 5 : 3; removed++; } }
  console.log('Kerb-Zellen nach Laengenfilter: entfernt', removed); }
cls.set(maj);
for (let k = 0; k < NC; k++) if (inCorr[k]) counts[cls[k]]++;
console.log('Zellen je Klasse (0 unbekannt,1 Asphalt,2 Kerb,3 Beton/Auslauf,4 Gras,5 Kies,6 sonst):', Array.from(counts).slice(0, 7).map(Math.round).join(' '));
fs.writeFileSync(prefix + '_surf.bin', Buffer.from(cls.buffer));
const pal = [[20,20,20],[60,60,70],[230,40,40],[170,170,175],[70,160,60],[220,190,120],[200,80,200]]; const rgb = Buffer.alloc(NC*3); for (let k = 0; k < NC; k++) { const c = pal[cls[k]] || pal[0]; rgb[k*3] = c[0]; rgb[k*3+1] = c[1]; rgb[k*3+2] = c[2]; }
await sharp(rgb, { raw: { width: W, height: H, channels: 3 } }).png().toFile(prefix + '_surf.png'); console.log('geschrieben', prefix + '_surf.bin');
