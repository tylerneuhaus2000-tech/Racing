#!/usr/bin/env node
/* Fahrgefuehl-Messung (deterministisch, 1/120 s) mit der Physik des Spiels. Szenarien auf der ebenen Startgeraden:
   step  : Lenkeinschlag 0.4 bei 120 km/h -> Zeit bis 90 % der Gierrate, Ueberschwingen, Schlupf
   lift  : stationaere Kurve bei 160 km/h, dann Gas weg -> zusaetzlicher Heckschlupf/Gierrate (Lastwechsel-Eindrehen)
   power : enge Kurve bei 90 km/h, dann Vollgas -> Heckschlupf (Power-Oversteer)
   hands : Kurve, Lenkung loslassen -> Zeit bis das Auto wieder geradeaus ist
   brake : Vollbremsung aus 200 km/h in der Kurve -> Schlupf/Kursabweichung
   Aufruf: node tools/feel-test.mjs [auto-id] '{"gripR":1.5}' ... (Varianten der Auto-Werte) */
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawnSync } from 'node:child_process';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const audit = fs.readFileSync(path.join(root, 'tools/ai-drive-audit.cjs'), 'utf8'); const cut = audit.indexOf("if(process.env.AI_GRIP)");
const carId = process.argv[2] || 'ferrari296gt3'; const variants = process.argv.slice(3).map(v => JSON.parse(v)); if (!variants.length) variants.push({});
const code = (v) => `(() => {
const def = TRACKS.find(t => t.id === 'redbullring-custom'); const track = Object.create(Track.prototype);
Object.assign(track, { def, halfW: 40, kerbW: 1.4, wallDist: 90 }); track.buildSpline(); Game.track = track; Game._raceTimeS = 0;
${process.env.WET ? "Game.weather = { ...WEATHER_PRESETS.wet, lineDry: 0 };" : ""}
const cd = Object.assign({}, CARS.find(c => c.id === ${JSON.stringify(carId)}), ${JSON.stringify(v)});
function run(v0, prog, T){ const car = new Car(cd, new THREE.Scene(), null); car.rd = { lap: 1 }; car.placeAtGrid(track, 0, 0); car.vx = v0 / 3.6; car.tireTemp = { FL: 85, FR: 85, RL: 85, RR: 85 }; car.engineState.throttleFiltered = 0.5;
  const dt = 1 / 120, log = []; let S = 0, TH = 0.35, BR = 0; const ramp = (cur, tgt, up, down) => tgt > cur ? Math.min(tgt, cur + up * dt) : Math.max(tgt, cur - down * dt);
  for (let i = 0; i < T * 120; i++) { const t = i * dt; const u = prog(t); S = ramp(S, u.st, 2.3, 4.8); TH = ramp(TH, u.thr, 3, 5.2); BR = ramp(BR, u.brk || 0, 4, 7.2); car.step(dt, { steer: S, throttle: TH, brake: BR }, track, null); log.push({ t, yaw: car.yawRate, slipR: car.slipRear || 0, slipF: car.slipFront || 0, h: car.heading, vx: car.vx, ay: car.lastAy || 0 }); }
  return log; }
const R = {}; globalThis.__dbg = ${process.env.DBG ? 'true' : 'false'};
{ const L = run(120, t => ({ st: t < 0.5 ? 0 : 0.4, thr: 0.35 }), 4); const f = L.find(x => x.t >= 2.5).yaw, i90 = L.findIndex(x => x.t > 0.5 && Math.abs(x.yaw) >= 0.9 * Math.abs(f)); if (globalThis.__dbg) R.dbgStep = L.filter((x, i) => i % 12 === 0 && x.t < 3.6).map(x => [x.t.toFixed(1), (x.vx * 3.6) | 0, x.yaw.toFixed(3), (x.slipR * 57.3).toFixed(1), (x.slipF * 57.3).toFixed(1), x.ay.toFixed(1)].join(' ')); R.stepT90 = +(L[i90].t - 0.5).toFixed(2); R.stepOver = +(Math.max(...L.filter(x => x.t < 2.5).map(x => Math.abs(x.yaw))) / Math.abs(f)).toFixed(2); R.stepSlip = +(Math.max(...L.map(x => x.slipR)) * 57.3).toFixed(1); }
{ const L = run(160, t => ({ st: t < 0.5 ? 0 : 0.3, thr: t < 2.5 ? 0.5 : 0 }), 5); const a = L.filter(x => x.t > 2.2 && x.t < 2.5), b = L.filter(x => x.t > 2.6); R.liftSlip = +(Math.max(...b.map(x => x.slipR)) * 57.3).toFixed(1); R.liftYawGain = +(Math.max(...b.map(x => Math.abs(x.yaw))) - Math.max(...a.map(x => Math.abs(x.yaw)))).toFixed(2); R.liftHeading = +(Math.abs(L[L.length - 1].h - L[0].h) * 57.3).toFixed(0); }
{ const L = run(90, t => ({ st: t < 0.5 ? 0 : 0.5, thr: t < 2 ? 0.3 : 1 }), 5); R.powerSlip = +(Math.max(...L.filter(x => x.t > 2).map(x => x.slipR)) * 57.3).toFixed(1); R.powerYaw = +Math.max(...L.filter(x => x.t > 2).map(x => Math.abs(x.yaw))).toFixed(2); }
{ const L = run(130, t => ({ st: t < 0.5 ? 0 : t < 2.5 ? 0.35 : 0, thr: 0.4 }), 7); const j = L.findIndex(x => x.t > 2.6 && Math.abs(x.yaw) < 0.06); R.handsT = j < 0 ? 'nie' : +(L[j].t - 2.5).toFixed(2); R.handsSlip = +(Math.max(...L.filter(x => x.t > 2.5).map(x => x.slipR)) * 57.3).toFixed(1); }
{ const L = run(200, t => ({ st: t < 0.5 ? 0 : 0.2, thr: t < 2 ? 0.6 : 0, brk: t < 2 ? 0 : 1 }), 6); if (globalThis.__dbg) R.dbg = L.filter((x, i) => i % 12 === 0 && x.t > 1.8 && x.t < 4).map(x => [x.t.toFixed(1), (x.vx * 3.6) | 0, (x.yaw).toFixed(2), (x.slipR * 57.3).toFixed(0), (x.slipF * 57.3).toFixed(0), x.ay.toFixed(1)].join(' ')); R.brakeSlip = +(Math.max(...L.filter(x => x.t > 2).map(x => Math.max(x.slipR, x.slipF))) * 57.3).toFixed(1); R.brakeDecelG = +(Math.max(...L.filter(x => x.t > 2.2).map(x => (L[Math.max(0, L.indexOf(x) - 12)].vx - x.vx) / (12 / 120) / 9.81))).toFixed(2); }
return R; })()`;
const body = "\nctx.fetch = () => Promise.reject(new Error('offline')); ctx.console = { ...console, warn(){} };\n" + variants.map(v => "console.log(" + JSON.stringify(JSON.stringify(v)) + ", JSON.stringify(vm.runInContext(" + JSON.stringify(code(v)) + ", ctx)));").join("\n") + "\nprocess.exit(0);\n";
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'feel-')); const f = path.join(tmp, 'f.cjs'); fs.writeFileSync(f, audit.slice(0, cut) + body);
process.exit(spawnSync('node', ['--no-deprecation', f, path.join(root, 'tools/lc-physics/node_modules/three/build/three.cjs')], { cwd: root, stdio: 'inherit' }).status ?? 1);
