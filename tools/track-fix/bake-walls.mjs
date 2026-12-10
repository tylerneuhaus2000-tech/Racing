#!/usr/bin/env node
/* Wand-Karte aus den senkrechten Flaechen des Strecken-GLB: Leitplanken, Betonmauern, Boxenmauer, Gebaeude (nicht Baeume/Zaeune mit
   durchsichtiger Textur). Ausgabe: <prefix>_walls.bin = Bitset, 0.5 m Zellen, gleicher Ursprung wie das Hoehenraster (minX/minZ). */
import fs from 'node:fs'; import sharp from 'sharp'; import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer'; await MeshoptDecoder.ready;
const prefix = process.argv[2] || '../../assets/tracks/redbull_ring_2025_ground'; const meta = JSON.parse(fs.readFileSync(prefix + '.json'));
const def = JSON.parse(fs.readFileSync(process.env.TRACKJS || '../../assets/tracks/redbull-ring.js', 'utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]); const off = def.mesh.offset;
const gb = fs.readFileSync(prefix + '.bin'); const gd = new Uint16Array(gb.buffer.slice(gb.byteOffset, gb.byteOffset + gb.byteLength));
const ground = (x, z) => { const i = Math.floor((x-meta.minX)/meta.cell), j = Math.floor((z-meta.minZ)/meta.cell); if (i<0||j<0||i>=meta.w||j>=meta.h) return null; const v = gd[j*meta.w+i]; return v === 65535 ? null : meta.base + meta.scale*v; };
const WC = 0.5, WW = Math.round(meta.w * meta.cell / WC), WH = Math.round(meta.h * meta.cell / WC); const bits = new Uint8Array(Math.ceil(WW * WH / 8));
const setBit = (i, j) => { if (i < 0 || j < 0 || i >= WW || j >= WH) return; const k = j*WW+i; bits[k >> 3] |= 1 << (k & 7); };
const fine = []; const P = def.pts; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i+1)%P.length], n = Math.max(1, Math.ceil(Math.hypot(b[0]-a[0], b[1]-a[1]))); for (let k = 0; k < n; k++) { const t = k/n; fine.push({ x: a[0]+(b[0]-a[0])*t, z: a[1]+(b[1]-a[1])*t }); } }
const BIN = 20, bins = new Map(); for (const f of fine) { const key = Math.floor(f.x/BIN)+','+Math.floor(f.z/BIN); (bins.get(key) || bins.set(key, []).get(key)).push(f); }
const dist = (x, z) => { let bd = 1e18; const bx = Math.floor(x/BIN), bz = Math.floor(z/BIN); for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) { const l = bins.get((bx+dx)+','+(bz+dz)); if (!l) continue; for (const f of l) { const d = (f.x-x)**2+(f.z-z)**2; if (d < bd) bd = d; } } return Math.sqrt(bd); };
const doc = await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }).read(process.env.GLB || '../../assets/tracks/redbull_ring_2025_layout.glb');
/* Nur voll undurchsichtige Materialien zaehlen als Wand: Baeume, Zaeune, Netze und Glas sind Karten mit durchsichtiger Textur (alphaMode BLEND/MASK) und fuer das Auge keine Mauer */
async function opaque(mat) { return !mat || mat.getAlphaMode() === 'OPAQUE'; }
const KERB_MESH = new Set(process.env.KERBIDX !== undefined ? process.env.KERBIDX.split(',').filter(Boolean).map(Number) : [11, 84, 12, 9, 2]);
let idx = 0, used = 0, kept = 0; const perMesh = {};
for (const node of doc.getRoot().listNodes()) { const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix();
  for (const prim of mesh.listPrimitives()) { const my = idx++; const mat = prim.getMaterial(); if (!(await opaque(mat))) continue; const pa = prim.getAttribute('POSITION').getArray(), ix = prim.getIndices().getArray();
    const W3 = v => [m[0]*pa[v*3]+m[4]*pa[v*3+1]+m[8]*pa[v*3+2]+m[12]+off[0], m[1]*pa[v*3]+m[5]*pa[v*3+1]+m[9]*pa[v*3+2]+m[13]+off[1], m[2]*pa[v*3]+m[6]*pa[v*3+1]+m[10]*pa[v*3+2]+m[14]+off[2]];
    for (let t = 0; t < ix.length; t += 3) { const a = W3(ix[t]), b = W3(ix[t+1]), c = W3(ix[t+2]); const ux = b[0]-a[0], uy = b[1]-a[1], uz = b[2]-a[2], vx = c[0]-a[0], vy = c[1]-a[1], vz = c[2]-a[2];
      const nx = uy*vz-uz*vy, ny = uz*vx-ux*vz, nz = ux*vy-uy*vx, nl = Math.hypot(nx, ny, nz); if (nl < 1e-9 || Math.abs(ny)/nl > 0.35) continue;
      const cx = (a[0]+b[0]+c[0])/3, cz = (a[2]+b[2]+c[2])/3; const d = dist(cx, cz); if (d < 4.5 || d > 45) continue;
      const g = ground(cx, cz); if (g === null) continue; const minY = Math.min(a[1], b[1], c[1]), maxY = Math.max(a[1], b[1], c[1]);
      /* Mauer erst ab 0.75 m Hoehe (Leitplanke/Betonmauer/Reifenstapel); Kerb-Bloecke, Randsteine und Boeschungskanten sind keine Wand, das Auto darf sie ueberfahren */
      if (KERB_MESH.has(my) || minY - g > 1.2 || maxY - g < 0.75 || maxY - g > 6) continue;
      if (process.env.WALLNEAR) { const [wx, wz, wr] = process.env.WALLNEAR.split(',').map(Number); if (Math.hypot(cx - wx, cz - wz) < wr) { const e = (globalThis.nearP ||= {}); const r = (e[my] ||= { n: 0, h0: 1e9, h1: -1e9, rgb: null }); r.n++; r.h0 = Math.min(r.h0, minY - g); r.h1 = Math.max(r.h1, maxY - g); } }
      used++; perMesh[my] = (perMesh[my] || 0) + 1; if (process.env.WALLDBG && d < 9) { const e = (globalThis.nearDbg ||= {}); const r = (e[my] ||= { n: 0, hMin: 1e9, hMax: -1e9, pts: [] }); r.n++; r.hMin = Math.min(r.hMin, minY - g); r.hMax = Math.max(r.hMax, maxY - g); if (r.pts.length < 6) r.pts.push([Math.round(cx), Math.round(cz), +d.toFixed(1)]); }
      /* Footprint: die senkrechte Flaeche als Strecke in der Draufsicht, 0.5 m dick */
      const pts = [[a[0], a[2]], [b[0], b[2]], [c[0], c[2]]]; let best = null, bl = -1; for (let i = 0; i < 3; i++) for (let j = i+1; j < 3; j++) { const l = Math.hypot(pts[i][0]-pts[j][0], pts[i][1]-pts[j][1]); if (l > bl) { bl = l; best = [pts[i], pts[j]]; } }
      const n2 = Math.max(1, Math.ceil(bl / (WC * 0.5))); for (let k = 0; k <= n2; k++) { const tt = k/n2, x = best[0][0]+(best[1][0]-best[0][0])*tt, z = best[0][1]+(best[1][1]-best[0][1])*tt; setBit(Math.floor((x-meta.minX)/WC), Math.floor((z-meta.minZ)/WC)); } } } }
/* Eine Zelle dicker (3x3): bei 80 m/s legt das Auto pro Physik-Schritt 0.7 m zurueck, eine 0.5 m Wand wuerde sonst durchtunnelt */
{ const src = bits.slice(); const get = (i, j) => (i < 0 || j < 0 || i >= WW || j >= WH) ? 0 : (src[(j*WW+i) >> 3] >> ((j*WW+i) & 7)) & 1;
  for (let j = 0; j < WH; j++) for (let i = 0; i < WW; i++) { if (get(i, j)) continue; let hit = 0; for (let dj = -1; dj <= 1 && !hit; dj++) for (let di = -1; di <= 1; di++) if (get(i+di, j+dj)) { hit = 1; break; } if (hit) setBit(i, j); } }
if (process.env.WALLDBG) console.log('Dreiecke <9 m neben der Mittellinie je Mesh:', JSON.stringify(Object.entries(globalThis.nearDbg || {}).sort((a, b) => b[1].n - a[1].n).slice(0, 12)));
if (process.env.WALLNEAR) console.log('Wand-Dreiecke um', process.env.WALLNEAR, ':', JSON.stringify(globalThis.nearP));
let on = 0; for (const byte of bits) { let v = byte; while (v) { on += v & 1; v >>= 1; } }
fs.writeFileSync(prefix + '_walls.bin', Buffer.from(bits)); fs.writeFileSync(prefix + '_walls.json', JSON.stringify({ cell: WC, w: WW, h: WH, minX: meta.minX, minZ: meta.minZ }));
console.log('Wand-Dreiecke', used, '| Zellen gesetzt', on, '| Datei', (bits.length/1e3).toFixed(0), 'kB | wichtigste Meshes', Object.entries(perMesh).sort((p, q) => q[1]-p[1]).slice(0, 8).map(([k, v]) => k+':'+v).join(' '));
// Vorschau: Wand-Zellen rot ueber der Klassenkarte
const surf = fs.readFileSync(prefix + '_surf.bin'); const pal = [[20,20,20],[60,60,70],[230,150,40],[170,170,175],[70,160,60],[220,190,120],[200,80,200]]; const rgb = Buffer.alloc(WW*WH*3);
for (let j = 0; j < WH; j++) for (let i = 0; i < WW; i++) { const sx = Math.floor(i*WC/meta.cell), sz = Math.floor(j*WC/meta.cell); const cl = surf[sz*meta.w+sx], k = (j*WW+i)*3, bk = j*WW+i; const wall = (bits[bk >> 3] >> (bk & 7)) & 1; const c = wall ? [255, 30, 30] : (pal[cl] || pal[0]); rgb[k] = c[0]; rgb[k+1] = c[1]; rgb[k+2] = c[2]; }
await sharp(rgb, { raw: { width: WW, height: WH, channels: 3 } }).png().toFile(prefix + '_walls.png');
