#!/usr/bin/env node
/* Auto-GLB verkleinern: je Material eine eigene Zielgroesse (Karosserie/Raeder behalten Detail, Innenraum wird stark reduziert).
   Aufruf: node decimate-car.mjs <in.glb> <out.glb> */
import fs from 'node:fs'; import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { prune, dedup } from '@gltf-transform/functions'; import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
await MeshoptDecoder.ready; await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const [inp, outp] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(inp);
const ratioFor = n => { n = n || '';
  if (/tyre|tire/i.test(n)) return 0.55; if (/rim|disc|caliper|mechanic/i.test(n)) return 0.5;
  if (/carpaint|EXT_Details|EXT_Windows|EXT_Glass|Lamp|Light|EXT_Grid|EXT_Banner/i.test(n)) return 0.38;
  if (/steer/i.test(n)) return 0.25;
  if (/^INT_|SEAT|BELT|SEATBELT|METAL_CHASSIS|BORRACHA|Realistic_Carbon|Light_grey|AUX_|Steel|WorldGrid/i.test(n)) return 0.1;
  return 0.3; };
let before = 0, after = 0;
for (const mesh of doc.getRoot().listMeshes()) for (const prim of mesh.listPrimitives()) {
  const pos = prim.getAttribute('POSITION'), idxAcc = prim.getIndices(); if (!idxAcc) continue; const n = pos.getCount();
  const f = new Float32Array(n * 3); const e = [0, 0, 0]; for (let v = 0; v < n; v++) { pos.getElement(v, e); f[v*3] = e[0]; f[v*3+1] = e[1]; f[v*3+2] = e[2]; }
  const idx = Uint32Array.from(idxAcc.getArray()); before += idx.length / 3; const r = ratioFor(prim.getMaterial()?.getName());
  if (idx.length <= 300) { after += idx.length / 3; continue; }
  const target = Math.min(idx.length, Math.max(150, Math.floor(idx.length * r / 3) * 3));
  const [out] = MeshoptSimplifier.simplify(idx, f, 3, target, 0.02, ['LockBorder']);
  after += out.length / 3; const T = idxAcc.getComponentType() === 5125 ? Uint32Array : Uint16Array; idxAcc.setArray(T.from(out));
}
await doc.transform(prune(), dedup());
await io.write(outp, doc);
console.log('Dreiecke', Math.round(before), '->', Math.round(after), '|', (fs.statSync(inp).size/1e6).toFixed(1), 'MB ->', (fs.statSync(outp).size/1e6).toFixed(1), 'MB');
