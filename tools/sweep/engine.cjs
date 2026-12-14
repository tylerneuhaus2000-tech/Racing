/* Test-Motor: eine fliegende Runde mit der echten Spielphysik (Car/Track aus gt3-web-racer.html, 1/120 s) auf dem Red Bull Ring,
   mit Hoehenraster, Untergrund-Karte und Wand-Karte (wie im Spiel). Fahrer: tools/autopilot/autopilot.js auf einer vorgegebenen Linie.
   Liefert Rundenzeit, Fehler (neben der Strecke, Wandkontakte mit Ort, Dreher, Stillstand) und eine 10-Hz-Aufzeichnung.
   Aufruf aus einem Worker: const E = require('./engine.cjs'); const eng = E.create(); const res = eng.run({ line:{x,z}, carId, pace, ... }); */
const fs = require('node:fs'); const path = require('node:path'); const vm = require('node:vm');
const root = path.resolve(__dirname, '../..');
function create(opts = {}) {
  const SIL = (opts.track || process.env.TRACK) === 'silverstone', PFX = SIL ? 'silverstone_gp_ground' : 'redbull_ring_2025_ground', TID = SIL ? 'silverstone-gp' : 'redbullring-custom';
  const THREE = require(path.join(root, 'tools/lc-physics/node_modules/three/build/three.cjs'));
  const html = fs.readFileSync(path.join(root, 'gt3-web-racer.html'), 'utf8');
  const slice = (a, b) => { const s = html.indexOf(a), e = html.indexOf(b, s); if (s < 0 || e < 0) throw Error('Marker fehlt: ' + a); return html.slice(s, e); };
  let seed = 12345; const math = Object.create(Math); math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  let now = 0; const ctx = vm.createContext({ THREE, console: { ...console, warn() {} }, Math: math, performance: { now: () => now * 1000 }, fetch: () => Promise.reject(new Error('offline')) });
  vm.runInContext([slice('const CARS = [', 'const SHOP_ITEMS'), slice('const G = 9.81;', 'class Input {'), slice('class Track {', 'class Particles {'), slice('let AI_GRIP_CALIBRATION', 'class DetachedPart {'),
    `const Game = {pitStopsEnabled:false, weather:{...WEATHER_PRESETS.dry,lineDry:1}, _raceTimeS:0};
     Car.prototype.buildMesh = function(){this.group=new THREE.Group();this.parts={};};
     Car.prototype.updateMesh = function(){};`].join('\n'), ctx);
  vm.runInContext(fs.readFileSync(path.join(root, SIL ? 'tools/track-fix/silverstone-def.js' : 'assets/tracks/redbull-ring.js'), 'utf8').replace(/^[\s\S]*?(?=TRACKS\.push)/, ''), vm.runInContext('(()=>{ globalThis.TRACKS = globalThis.TRACKS || []; return 0; })()', ctx) === 0 ? ctx : ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'tools/autopilot/autopilot.js'), 'utf8'), ctx);
  const rd = f => { const b = fs.readFileSync(path.join(root, 'assets/tracks', f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
  const meta = JSON.parse(fs.readFileSync(path.join(root, 'assets/tracks/' + PFX + '.json'), 'utf8')), wmeta = JSON.parse(fs.readFileSync(path.join(root, 'assets/tracks/' + PFX + '_walls.json'), 'utf8'));
  ctx.__grid = Object.assign({ ready: true, data: new Uint16Array(rd('' + PFX + '.bin')), surf: new Uint8Array(rd('' + PFX + '_surf.bin')), walls: Object.assign({ bits: new Uint8Array(rd('' + PFX + '_walls.bin')) }, wmeta) }, meta);
  vm.runInContext(`
  (() => {
    const def = TRACKS.find(t => t.id === '${TID}'); if(${SIL}){ def.groundGrid='x'; def.noWalls=true; } const track = Object.create(Track.prototype);
    Object.assign(track, { def, halfW: def.halfWidth, kerbW: def.kerbW || 1.4, wallDist: def.wallDist || (def.halfWidth + 13) }); track.buildSpline(); track._gg = __grid; globalThis.__track = track; Game.track = track;
    globalThis.__runLap = function(cfg) {
      const t = __track, N = t.N, dt = 1 / 120; const cd = Object.assign({}, CARS.find(c => c.id === (cfg.carId || 'ferrari296gt3')));
      const ap = Autopilot.create(t, {}, Object.assign({ pace: 0.9, powerFactor: 1.0, brakeLead: 0.65 }, cfg.apOpts || {}, cfg.line ? { customLine: cfg.line } : {}));
      const car = new Car(cd, new THREE.Scene(), null); car.rd = { lap: 1 }; const startIdx = cfg.startIdx || 0; car.placeAtGrid(t, startIdx, 0);
      car.vx = Math.min(cfg.flyMs || ap.line.v[0] * 0.9, 70); car.tireTemp = { FL: 88, FR: 88, RL: 88, RR: 88 }; car.engineState.throttleFiltered = 1; if (cfg.fuelKg != null) car.fuelKg = cfg.fuelKg;
      const out = { lapTime: null, offS: 0, offAt: [], progress: 0, wall: [], maxSlipDeg: 0, spinS: 0, stuckS: 0, abort: null, maxKmh: 0, frames: 0 }; const rep = []; let prog = 0, prevIdx = car.sampleIdx || startIdx, lastWall = 0, offRun = 0, offMax = 0, spinRun = 0, stuck = 0;
      const maxSec = cfg.maxSec || 140, hz = cfg.replayHz || 10, every = Math.round(120 / hz);
      for (let i = 0; i < maxSec * 120; i++) {
        Game._raceTimeS = i * dt; const inp = ap.control(car, dt); car.step(dt, inp, t, null);
        const idx = car.sampleIdx, d = ((idx - prevIdx + N * 1.5) % N) - N * 0.5; prog += d; prevIdx = idx; const speed = car.speedKmh;
        out.maxKmh = Math.max(out.maxKmh, speed);
        if (car._offAll) { if (offRun === 0 && out.offAt.length < 8) out.offAt.push([+car.pos.x.toFixed(1), +car.pos.z.toFixed(1), speed | 0]); out.offS += dt; offRun += dt; offMax = Math.max(offMax, offRun); } else offRun = 0;
        const sl = Math.max(car.slipRear || 0, car.slipFront || 0) * 57.3; out.maxSlipDeg = Math.max(out.maxSlipDeg, sl);
        if (sl > 45 && speed > 25) { spinRun += dt; out.spinS += dt; } else spinRun = 0;
        if (car.wallContacts > lastWall) { out.wall.push([+car.pos.x.toFixed(1), +car.pos.z.toFixed(1), speed | 0, +(i * dt).toFixed(1)]); lastWall = car.wallContacts; }
        stuck = (speed < 3 && i > 240) ? stuck + dt : 0; out.stuckS = Math.max(out.stuckS, stuck);
        if (i % every === 0) rep.push(car.pos.x, car.pos.z, car.heading, speed);
        if (!Number.isFinite(car.pos.x + car.pos.z + car.vx)) { out.abort = 'nan'; break; }
        if (prog >= N) { out.lapTime = +(i * dt).toFixed(3); break; }
        if (cfg.early !== false) { if (offMax > 3) { out.abort = 'off'; break; } if (spinRun > 0.5) { out.abort = 'spin'; break; } if (stuck > 3) { out.abort = 'stuck'; break; } if (out.wall.length >= 4) { out.abort = 'wall'; break; } }
        out.frames = i;
      }
      out.progress = +Math.min(1, prog / N).toFixed(3); out.offMaxS = +offMax.toFixed(2); out.offS = +out.offS.toFixed(2); out.spinS = +out.spinS.toFixed(2); out.maxSlipDeg = +out.maxSlipDeg.toFixed(1); out.maxKmh = +out.maxKmh.toFixed(0); out.rep = rep; out.planned = +ap.lapTimeEst.toFixed(2);
      return out; };
  })();`, ctx);
  return { ctx, run(cfg) { ctx.__cfg = cfg; return vm.runInContext('__runLap(__cfg)', ctx); }, grid: ctx.__grid, meta };
}
module.exports = { create };
