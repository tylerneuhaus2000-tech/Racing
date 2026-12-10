/* Worker fuer tools/sweep/run.cjs: baut aus 96 Querversaetzen eine Linie und faehrt eine Runde (engine.cjs). */
const { parentPort, workerData } = require('node:worker_threads'); const E = require('./engine.cjs');
const eng = E.create(); const tr = eng.ctx.__track; const S = tr.samples, n = S.length, K = workerData.K;
const cx = new Float64Array(n), cz = new Float64Array(n), nx = new Float64Array(n), nz = new Float64Array(n);
for (let i = 0; i < n; i++) { cx[i] = S[i].pos.x; cz[i] = S[i].pos.z; nx[i] = S[i].side.x; nz[i] = S[i].side.z; }
function lineFor(u) { const xs = new Array(n), zs = new Array(n); for (let i = 0; i < n; i++) { const f = i / n * K, k = Math.floor(f), t = f - k, t2 = t * t, t3 = t2 * t; const a = u[(k - 1 + K) % K], b = u[k % K], c = u[(k + 1) % K], d = u[(k + 2) % K];
    const o = 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); xs[i] = cx[i] + nx[i] * o; zs[i] = cz[i] + nz[i] * o; } return { x: xs, z: zs }; }
function uFromLine(L) { const u = new Array(K).fill(0), m = L.x.length; for (let k = 0; k < K; k++) { const i = Math.floor(k * n / K); let bj = 0, bd = 1e18; for (let j = 0; j < m; j++) { const d = (L.x[j] - cx[i]) ** 2 + (L.z[j] - cz[i]) ** 2; if (d < bd) { bd = d; bj = j; } } u[k] = Math.max(-6.8, Math.min(6.8, (L.x[bj] - cx[i]) * nx[i] + (L.z[bj] - cz[i]) * nz[i])); } return u; }
parentPort.on('message', job => {
  if (job.seed) { let L; if (job.seed === 'default') { const ap = eng.ctx.Autopilot.create(tr, {}, { pace: 0.9 }); L = { x: Array.from(ap.line.px), z: Array.from(ap.line.pz) }; } else if (job.seed === 'center') L = { x: Array.from(cx), z: Array.from(cz) }; else L = job.seed; parentPort.postMessage({ seedResult: true, u: uFromLine(L) }); return; }
  const r = eng.run(Object.assign({ line: lineFor(job.u), apOpts: Object.assign({ margin: 1.4 }, job.apOpts || {}), carId: job.carId, maxSec: job.maxSec || 140 }, job.cfg || {}));
  const rep = r.rep; delete r.rep; const q = new Int16Array(Math.floor(rep.length / 4) * 4), m = eng.meta;
  for (let i = 0; i + 3 < rep.length; i += 4) { q[i] = Math.round((rep[i] - m.minX) * 10); q[i + 1] = Math.round((rep[i + 1] - m.minZ) * 10); q[i + 2] = Math.round(rep[i + 2] * 1000); q[i + 3] = Math.round(rep[i + 3] * 10); }
  parentPort.postMessage({ id: job.id, r, rep: q.buffer }, [q.buffer]);
});
parentPort.postMessage({ ready: true, n, L: (() => { let L = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n; L += Math.hypot(cx[j] - cx[i], cz[j] - cz[i]); } return L; })() });
