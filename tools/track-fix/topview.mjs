#!/usr/bin/env node
/* Draufsicht-Karte eines Strecken-Ausschnitts: jedes Mesh bekommt eine Farbe (oberste Flaeche gewinnt), Mittellinie weiss.
   Aufruf: node topview.mjs <glb> <track-js> <index-der-mittellinie> <halbe-kantenlaenge-m> <out.png> [nur-mesh-indizes,komma] */
import fs from 'node:fs'; import { NodeIO } from '@gltf-transform/core'; import { KHRMaterialsSpecular, KHRTextureTransform } from '@gltf-transform/extensions'; import sharp from 'sharp';
const [glb, trackJs, cIdx, half, outPng, only] = process.argv.slice(2);
const def = JSON.parse(fs.readFileSync(trackJs, 'utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]); const off = def.mesh.offset;
const c = def.pts[+cIdx], H = +half, S = 0.4, W = Math.round(2 * H / S), minX = c[0] - H, minZ = c[1] - H;
const doc = await new NodeIO().registerExtensions([KHRMaterialsSpecular, KHRTextureTransform]).read(glb);
const rgb = new Uint8Array(W * W * 3).fill(20), zb = new Float32Array(W * W).fill(-1e9); const keep = only ? new Set(only.split(',').map(Number)) : null;
const pal = i => { const h = (i * 137.508) % 360, s = 0.75, v = 0.95; const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return [f(5) * 255, f(3) * 255, f(1) * 255]; };
const LC = process.env.TEXCOLOR ? JSON.parse(fs.readFileSync('layers-raw.json', 'utf8')) : null;
let idx = 0;
for (const node of doc.getRoot().listNodes()) { const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix();
  for (const prim of mesh.listPrimitives()) { const my = idx++; if (keep && !keep.has(my)) continue;
    const pa = prim.getAttribute('POSITION').getArray(), ix = prim.getIndices()?.getArray(), nv = pa.length / 3, V = new Float64Array(nv * 3);
    for (let v = 0; v < nv; v++) { const x = pa[v*3], y = pa[v*3+1], z = pa[v*3+2]; V[v*3] = m[0]*x+m[4]*y+m[8]*z+m[12]+off[0]; V[v*3+1] = m[1]*x+m[5]*y+m[9]*z+m[13]+off[1]; V[v*3+2] = m[2]*x+m[6]*y+m[10]*z+m[14]+off[2]; }
    const col = (process.env.TEXCOLOR && LC[my] && LC[my].color) ? LC[my].color : pal(my), nt = (ix ? ix.length : nv) / 3;
    for (let t = 0; t < nt; t++) { const a = ix ? ix[t*3] : t*3, b = ix ? ix[t*3+1] : t*3+1, cc = ix ? ix[t*3+2] : t*3+2;
      const ax = (V[a*3]-minX)/S, az = (V[a*3+2]-minZ)/S, bx = (V[b*3]-minX)/S, bz = (V[b*3+2]-minZ)/S, cx = (V[cc*3]-minX)/S, cz = (V[cc*3+2]-minZ)/S;
      const i0 = Math.max(0, Math.floor(Math.min(ax, bx, cx))), i1 = Math.min(W-1, Math.ceil(Math.max(ax, bx, cx))), j0 = Math.max(0, Math.floor(Math.min(az, bz, cz))), j1 = Math.min(W-1, Math.ceil(Math.max(az, bz, cz)));
      if (i1 < 0 || j1 < 0 || i0 > W-1 || j0 > W-1 || (i1-i0) > 400 || (j1-j0) > 400) continue;
      const det = (bz-cz)*(ax-cx) + (cx-bx)*(az-cz); if (Math.abs(det) < 1e-9) continue;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const l1 = ((bz-cz)*(i-cx)+(cx-bx)*(j-cz))/det, l2 = ((cz-az)*(i-cx)+(ax-cx)*(j-cz))/det, l3 = 1-l1-l2; if (l1 < 0 || l2 < 0 || l3 < 0) continue;
        const y = l1*V[a*3+1]+l2*V[b*3+1]+l3*V[cc*3+1], k = j*W+i; if (y > zb[k]) { zb[k] = y; rgb[k*3] = col[0]; rgb[k*3+1] = col[1]; rgb[k*3+2] = col[2]; } } } } }
for (let i = 0; i < def.pts.length; i++) { const p = def.pts[i]; const x = Math.round((p[0]-minX)/S), z = Math.round((p[1]-minZ)/S); if (x>=0&&z>=0&&x<W&&z<W) for (let d = -1; d <= 1; d++) { const k = ((z)*W + Math.min(W-1, x+d))*3; rgb[k] = rgb[k+1] = rgb[k+2] = 255; } }
await sharp(Buffer.from(rgb), { raw: { width: W, height: W, channels: 3 } }).png().toFile(outPng); console.log('ok', outPng, W + 'x' + W);
