#!/usr/bin/env node
/* Linien-Suche mit der echten Spielphysik: bis zu N Tests (Standard 100000), je eine volle Runde mit einer anderen Linie.
   Linie = 96 Querversaetze (m) entlang der Strecke. Evolution: die schnellsten Linien werden mutiert/gekreuzt, dazu Zufall.
   Ausgabe in tools/sweep/out/: results.jsonl (je Test eine Zeile), replays.bin (Int16 x,z,Kurs,Tempo @10 Hz), best.json, hotspots.json, status.json.
   Fortsetzen: einfach erneut starten (state.json).  Aufruf: node tools/sweep/run.cjs [tests] [auto-id] [worker] */
const fs = require('node:fs'); const path = require('node:path'); const { Worker } = require('node:worker_threads');
const TOTAL = +process.argv[2] || 100000, CAR = process.argv[3] || 'ferrari296gt3', NW = +process.argv[4] || 5, K = 96, POP = 240, ELITE = 14;
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
const P = f => path.join(OUT, f); const rfd = fs.openSync(P('replays.bin'), 'a'), jfd = fs.openSync(P('results.jsonl'), 'a');
let rOff = fs.fstatSync(rfd).size;
const state = fs.existsSync(P('state.json')) ? JSON.parse(fs.readFileSync(P('state.json'), 'utf8')) : { done: 0, gen: 0, elite: [], sigma: 1.4, seeds: null, rng: 1234567 };
let rng = state.rng; const rnd = () => ((rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0) / 4294967296), gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(6.283185 * rnd());
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, W = 6.8;
const workers = [], idle = []; let waiting = [], pending = new Map(), nextId = state.done;
function start() { return new Promise(res => { let ready = 0; for (let w = 0; w < NW; w++) { const wk = new Worker(path.join(__dirname, 'worker.cjs'), { workerData: { K } }); wk.on('message', m => { if (m.ready) { workers.push(wk); idle.push(wk); if (++ready === NW) res(); } else onMsg(wk, m); }); wk.on('error', e => { console.error('Worker-Fehler', e); process.exit(1); }); } }); }
function dispatch() { while (idle.length && waiting.length) { const wk = idle.pop(), job = waiting.shift(); pending.set(job.id, job); wk.postMessage(job); } }
let onResult = null; function onMsg(wk, m) { idle.push(wk); if (m.seedResult) { seedCb && seedCb(m.u); } else { const job = pending.get(m.id); pending.delete(m.id); onResult(job, m); } dispatch(); }
let seedCb = null; const askSeed = (which) => new Promise(res => { const wk = idle.pop(); seedCb = u => { seedCb = null; res(u); }; wk.postMessage({ seed: which }); });
function smoothNoise(sig) { const a = Array.from({ length: K }, gauss); const b = a.map((v, i) => (a[(i - 1 + K) % K] + 2 * v + a[(i + 1) % K]) / 4); return b.map(v => v * sig * 1.6); }
const fitness = r => { if (r.lapTime == null) return 200 + (1 - r.progress) * 100 + (r.abort === 'wall' ? 20 : 0); let f = r.lapTime; if (r.offMaxS > 0.75) f += 30; f += r.offS * 1.5 + r.wall.length * 8 + r.spinS * 20; return f; };
const bins = new Map(); const bin = (x, z) => Math.round(x / 15) + ',' + Math.round(z / 15);
function hot(kind, x, z, extra) { const k = kind + '|' + bin(x, z); const e = bins.get(k) || { kind, x: 0, z: 0, n: 0, v: 0 }; e.x += x; e.z += z; e.n++; e.v += extra || 0; bins.set(k, e); }
(async () => {
  await start(); console.log(`Start: ${NW} Worker, Ziel ${TOTAL} Tests, bereits ${state.done}`);
  if (!state.seeds) { const def = await askSeed('default'); const center = await askSeed('center'); let usr = null; try { const J = JSON.parse(fs.readFileSync(path.join(__dirname, '../../assets/tracks/redbull_ring_line.json'), 'utf8')); const nodes = J.nodes, nn = nodes.length, xs = [], zs = []; for (let i = 0; i < nn; i++) { const p0 = nodes[(i - 1 + nn) % nn], p1 = nodes[i], p2 = nodes[(i + 1) % nn], p3 = nodes[(i + 2) % nn], len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), st = Math.max(2, Math.ceil(len / 3)); for (let k = 0; k < st; k++) { const t = k / st, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); xs.push(f(p0[0], p1[0], p2[0], p3[0])); zs.push(f(p0[1], p1[1], p2[1], p3[1])); } } usr = await askSeed({ x: xs, z: zs }); } catch (e) {} state.seeds = [def, center].concat(usr ? [usr] : []); }
  let t0 = Date.now(), best = state.elite[0] ? state.elite[0].f : 1e9, doneAtStart = state.done;
  while (state.done < TOTAL) {
    const gen = state.gen, cands = [];
    for (let i = 0; i < POP && state.done + cands.length < TOTAL; i++) {
      let u; const r = rnd();
      if (gen === 0 || state.elite.length === 0) { const base = state.seeds[i % state.seeds.length]; u = base.map((v, k) => v); const nz = smoothNoise(i < 3 ? 0.001 : 0.5 + 2 * rnd()); u = u.map((v, k) => clamp(v + nz[k], -W, W)); }
      else if (r < 0.08) { u = smoothNoise(3.2).map(v => clamp(v, -W, W)); }
      else if (r < 0.28 && state.elite.length > 1) { const a = state.elite[Math.floor(rnd() * state.elite.length)].u, b = state.elite[Math.floor(rnd() * state.elite.length)].u, c1 = Math.floor(rnd() * K), c2 = (c1 + 8 + Math.floor(rnd() * 60)) % K; u = a.map((v, k) => (c1 <= c2 ? (k >= c1 && k < c2) : (k >= c1 || k < c2)) ? b[k] : v); const nz = smoothNoise(state.sigma * 0.5); u = u.map((v, k) => clamp(v + nz[k], -W, W)); }
      else { const p = state.elite[Math.floor(Math.pow(rnd(), 1.6) * state.elite.length)].u; const nz = smoothNoise(state.sigma * (0.4 + 1.2 * rnd())); const loc = rnd() < 0.5; const c = Math.floor(rnd() * K); u = p.map((v, k) => clamp(v + nz[k] * (loc ? Math.exp(-(Math.min(Math.abs(k - c), K - Math.abs(k - c)) ** 2) / 50) : 1), -W, W)); }
      cands.push({ id: nextId++, gen, u: u.map(v => Math.round(v * 20) / 20), carId: CAR });
    }
    const results = []; await new Promise(res => { let left = cands.length; onResult = (job, m) => {
      const r = m.r, f = fitness(r), rep = Buffer.from(m.rep); const row = { id: job.id, gen, f: +f.toFixed(3), lap: r.lapTime, plan: r.planned, off: r.offS, offMax: r.offMaxS, wall: r.wall.length, slip: r.maxSlipDeg, spin: r.spinS, abort: r.abort, prog: r.progress, kmh: r.maxKmh, ro: rOff, rn: rep.length / 8, u: job.u };
      fs.writeSync(rfd, rep); rOff += rep.length; fs.writeSync(jfd, JSON.stringify(row) + '\n');
      for (const w of r.wall) hot('wall', w[0], w[1], w[2]); for (const o of r.offAt) hot('off', o[0], o[1], o[2]);
      results.push({ f, u: job.u, r, id: job.id }); state.done++;
      if (--left === 0) res(); }; waiting = cands.slice(); dispatch(); });
    const valid = results.filter(x => x.r.lapTime != null && x.r.offMaxS <= 0.75 && x.r.wall.length === 0), all = state.elite.concat(results.map(x => ({ f: x.f, u: x.u, id: x.id, lap: x.r.lapTime })));
    all.sort((a, b) => a.f - b.f); const seen = new Set(); state.elite = all.filter(e => { const k = e.u.join(','); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, ELITE);
    const b0 = state.elite[0].f; state.sigma = b0 < best - 0.02 ? Math.min(1.8, state.sigma * 1.05) : Math.max(0.25, state.sigma * 0.97); best = Math.min(best, b0);
    state.gen++; state.rng = rng; fs.writeFileSync(P('state.json'), JSON.stringify(state));
    fs.writeFileSync(P('best.json'), JSON.stringify(state.elite.slice(0, 5).map(e => ({ f: e.f, lap: e.lap, id: e.id, u: e.u }))));
    const hs = [...bins.values()].map(e => ({ kind: e.kind, x: +(e.x / e.n).toFixed(1), z: +(e.z / e.n).toFixed(1), n: e.n, avgKmh: +(e.v / e.n).toFixed(0) })).sort((a, b) => b.n - a.n).slice(0, 80); fs.writeFileSync(P('hotspots.json'), JSON.stringify(hs));
    const el = (Date.now() - t0) / 1000, rate = (state.done - doneAtStart) / el, eta = (TOTAL - state.done) / Math.max(rate, 1e-9);
    const st = { done: state.done, total: TOTAL, gen: state.gen, bestFitness: +b0.toFixed(3), bestLap: state.elite[0].lap, validInGen: valid.length, sigma: +state.sigma.toFixed(2), testsPerSec: +rate.toFixed(2), etaMin: Math.round(eta / 60), replayMB: +(rOff / 1e6).toFixed(0), updated: new Date().toISOString() }; fs.writeFileSync(P('status.json'), JSON.stringify(st));
    console.log(JSON.stringify(st));
  }
  console.log('FERTIG'); process.exit(0);
})();
