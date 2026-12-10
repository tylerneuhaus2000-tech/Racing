#!/usr/bin/env node
/* Headless-Test der LibreCorsa-Physik im echten Car/AIDriver des Spiels (nichts im Spiel wird veraendert):
   patcht gt3-web-racer.html NUR im Speicher (Hook in Car.step), laedt Bundle + Adapter und startet tools/ai-drive-audit.cjs.
   Aufruf: node tools/lc-harness.mjs [track-id] [sekunden] [autos]      (Umgebung: LC=0 schaltet die Physik ab = Baseline) */
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawnSync } from 'node:child_process';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let html = fs.readFileSync(process.env.GAME_HTML || path.join(root, 'gt3-web-racer.html'), 'utf8');
const A = "    /* --- Untergrund & Aero --- */\n    const setup = this.setup || setupDefaults();";
const B = "    /* --- Weltkoordinaten --- */\n    const sin = Math.sin(this.heading), cos = Math.cos(this.heading);\n    this.pos.x += (sin*this.vx + cos*this.vy) * dt;\n    this.pos.z += (cos*this.vx - sin*this.vy) * dt;\n    this.heading += this.yawRate * dt;";
if (html.split(A).length !== 2 || html.split(B).length !== 2) throw Error('Hook-Marker im Spiel nicht gefunden');
html = html.replace(A, "    const _lcDone = (typeof LCDrive !== 'undefined' && LCDrive.step(this, dt, input, q, track));\n    if(!_lcDone){\n" + A)
  .replace(B, "    }\n    const sin = Math.sin(this.heading), cos = Math.cos(this.heading);\n    if(!_lcDone){\n      this.pos.x += (sin*this.vx + cos*this.vy) * dt;\n      this.pos.z += (cos*this.vx - sin*this.vy) * dt;\n      this.heading += this.yawRate * dt;\n    }");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lc-harness-'));
fs.writeFileSync(path.join(tmp, 'game.html'), html);
let audit = fs.readFileSync(path.join(root, 'tools/ai-drive-audit.cjs'), 'utf8');
const tuneCode = !process.env.CAR_TUNE ? '' : "(() => { const t = " + process.env.CAR_TUNE + "; const c = LCPhys.CONFIGS.amgGt3; if (t.power) { for (const cv of [c.engine.powerCurve, c.engine.outputPowerCap && c.engine.outputPowerCap.curve]) if (cv) for (const pt of cv) pt[1] *= t.power; } if (t.mass) c.chassis.totalMassKg = t.mass; })();";
const inject = process.env.LC === '0' ? '' : `
ctx.window = ctx; if (process.env.LC_DEBUG) ctx.LC_DEBUG = 1; ctx.fetch = undefined; Object.assign(ctx, { URLSearchParams, URL, TextDecoder, TextEncoder, location: { search: '', href: '', hash: '' }, navigator: { userAgent: 'node' } });
vm.runInContext(fs.readFileSync('assets/lc-physics.js','utf8'), ctx);
vm.runInContext(fs.readFileSync('assets/lc-adapter.js','utf8'), ctx);
vm.runInContext('Game.lcAll = true;' + (process.env.AIDS === '0' ? 'Game.lcAids = false;' : ''), ctx);
vm.runInContext(${JSON.stringify(tuneCode)}, ctx);
if (process.env.GRID !== '0') {
  /* Bodenraster aus der Strecken-GLB (tools/bake-ground-grid.mjs) synchron an die Strecke haengen */
  ctx.__gridMeta = JSON.parse(fs.readFileSync('assets/tracks/redbull_ring_2025_ground.json', 'utf8'));
  const b = fs.readFileSync('assets/tracks/redbull_ring_2025_ground.bin');
  ctx.__gridBin = new Uint16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
  vm.runInContext('(() => { const o = LCDrive.step; LCDrive.step = function(car, dt, input, q, track){ if(!track._groundGrid && track.def && track.def.id === "redbullring-custom") track._groundGrid = Object.assign({ ready: true, data: __gridBin }, __gridMeta); return o.call(this, car, dt, input, q, track); }; })();', ctx);
}
`;
const metricsVm = `
globalThis.__m = {};
(() => {
  const origStep = Car.prototype.step;
  Car.prototype.step = function(dt, input, track, s){
    const r = origStep.call(this, dt, input, track, s);
    const m = __m[this._uid] || (__m[this._uid] = { n:0, dYaw2:0, prevYaw:0, spinT:0, spins:0, maxSlip:0, dSteer2:0, prevSteer:0, dLat2:0, prevLat:0, t:0 });
    m.n++; m.t += dt;
    const yaw = this.yawRate, sl = Math.max(this.slipRear||0, this.slipFront||0);
    m.dYaw2 += (yaw - m.prevYaw) ** 2; m.prevYaw = yaw;
    m.dSteer2 += (this.steer - m.prevSteer) ** 2; m.prevSteer = this.steer;
    const ay = this.lastAy || 0; m.dLat2 += (ay - m.prevLat) ** 2; m.prevLat = ay;
    m.maxSlip = Math.max(m.maxSlip, sl);
    const spinning = (this.speedKmh > 25 && sl > 0.5);
    if (spinning) { m.spinT += dt; if (m.spinT > 0.4 && !m.counted) { m.spins++; m.counted = true; } } else { m.spinT = 0; m.counted = false; }
    return r;
  };
})();
`;
const keysVm = process.env.KEYS !== '1' ? '' : `
globalThis.__kb = {};
globalThis.keyboardize = (id, raw, dt) => {
  const k = __kb[id] || (__kb[id] = { steer: 0, thr: 0, brk: 0 });
  const clamp = (v,a,b) => Math.min(b, Math.max(a, v));
  const tgt = raw.steer;
  let dir = 0; if (Math.abs(tgt - k.steer) > 0.06 && Math.abs(tgt) > 0.04) dir = Math.sign(tgt - k.steer);
  if (dir !== 0) { const toward = Math.sign(dir) !== Math.sign(k.steer) && k.steer !== 0; k.steer = clamp(k.steer + dir*dt*(toward?5.1:2.3), -1, 1); }
  else { const rs = dt*4.8; k.steer = Math.abs(k.steer) <= Math.max(0.02, rs) ? 0 : k.steer - Math.sign(k.steer)*rs; }
  const tHeld = raw.throttle > k.thr + 0.05, bHeld = raw.brake > k.brk + 0.05;
  k.thr = clamp(k.thr + (tHeld ? dt*3.0 : -dt*5.2), 0, 1); k.brk = clamp(k.brk + (bHeld ? dt*4.0 : -dt*7.2), 0, 1);
  return { ...raw, steer: k.steer, throttle: k.thr, brake: k.brk };
};
`;
const apVm = process.env.AP !== '1' ? '' : `
globalThis.process_env_AP_LOG = ${process.env.AP_LOG ? 'true' : 'false'}; globalThis.process_env_AP_FINE = ${process.env.AP_FINE ? JSON.stringify(process.env.AP_FINE.split(',').map(Number)) : 'null'};
${fs.readFileSync(path.join(root, 'tools/autopilot/autopilot.js'), 'utf8')}
globalThis.__ap = {};
globalThis.apControl = (id, car, track, dt, pace) => {
  const a = __ap[id] || (__ap[id] = Autopilot.create(track, ${process.env.AP_LIMITS || '{}'}, Object.assign((typeof LCDrive !== 'undefined' ? { pace: pace, steerLock: v => LCDrive.steerLock(v) } : { pace: pace }), ${process.env.AP_OPTS || '{}'})));
  if(!a._logged){ a._logged = 1; console.log(JSON.stringify({ autopilotPlannedLap: +a.lapTimeEst.toFixed(1), points: a.line.n })); }
  const r = a.control(car, dt);
  if(process_env_AP_LOG && Math.floor(Game._raceTimeS*(process_env_AP_FINE?10:2)) !== a._lt){ a._lt = Math.floor(Game._raceTimeS*2); if(process_env_AP_FINE ? (Game._raceTimeS > process_env_AP_FINE[0] && Game._raceTimeS < process_env_AP_FINE[1]) : (a._lt % 4 === 0)) console.log(['t',(Game._raceTimeS).toFixed(0),'v',(Math.abs(car.vx)*3.6)|0,'plan',(r._vt*3.6)|0,'dev',r._off.toFixed(1),'lat',(car.query?car.query.lat:0).toFixed(1),'thr',r.throttle.toFixed(2),'brk',r.brake.toFixed(2),'st',r.steer.toFixed(2),'sF',((car.slipFront||0)*57.3).toFixed(0),'sR',((car.slipRear||0)*57.3).toFixed(0),'yaw',car.yawRate.toFixed(2),'h',car.heading.toFixed(2)].join(' ')); }
  return r;
};
`;
const exitHook = `process.on('exit', () => { const M = ctx.__m || {}; for (const k in M) { const m = M[k]; console.log(JSON.stringify({ metric: k, seconds: +m.t.toFixed(1), spins: m.spins, maxSlipDeg: +(m.maxSlip*57.3).toFixed(1), yawJitter: +Math.sqrt(m.dYaw2/m.n).toFixed(4), steerJitter: +Math.sqrt(m.dSteer2/m.n).toFixed(4), latJitter: +Math.sqrt(m.dLat2/m.n).toFixed(3) })); } });`;
const vmBlock = 'vm.runInContext(' + JSON.stringify(metricsVm + keysVm + apVm) + ', ctx);\n';
audit = audit.replace("if(process.env.AI_GRIP)", "ctx.fetch = ctx.fetch || (() => Promise.reject(new Error('offline')));\nctx.console = { ...console, warn(){} };\n" + inject + vmBlock + exitHook + "\nif(process.env.AI_GRIP)");
if (process.env.AP === '1') audit = audit.replace("state.drivers[i].control(c,state.track,PHYS_DT,true,state.cars,c.rd)", "apControl(c._uid,c,state.track,PHYS_DT," + Number(process.env.PACE || 1) + ")");
if (process.env.KEYS === '1') audit = audit.replace("({...state.drivers[i].control(c,state.track,PHYS_DT,true,state.cars,c.rd)})", "(keyboardize(i,{...state.drivers[i].control(c,state.track,PHYS_DT,true,state.cars,c.rd)},PHYS_DT))");

fs.writeFileSync(path.join(tmp, 'audit.cjs'), audit);
const three = path.join(root, 'tools/lc-physics/node_modules/three/build/three.cjs');
if (process.env.DEBUG_HARNESS) console.error('LC env =', process.env.LC, 'KEYS =', process.env.KEYS, 'inject len', inject.length);
const r = spawnSync('node', ['--no-deprecation', ...(process.env.PROF ? ['--cpu-prof','--cpu-prof-dir=' + process.env.PROF] : []), path.join(tmp, 'audit.cjs'), three, ...process.argv.slice(2)], { cwd: root, stdio: 'inherit', env: { ...process.env, AI_HTML: path.join(tmp, 'game.html') } });
process.exit(r.status ?? 1);
