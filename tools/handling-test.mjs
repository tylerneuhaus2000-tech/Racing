#!/usr/bin/env node
/* Deterministischer Fahrverhalten-Test (feste Schrittweite 1/120 s) mit der Physik des Spiels, ohne Browser.
   Manoever: einlenken, Gas weg (Lastwechsel), wieder Gas, Gegenlenken. Misst Heckschlupf, Gierrate, Kurswinkel, Reifentemperatur.
   Aufruf: [WET=1] node tools/handling-test.mjs <auto-id> '{"gripR":1.6}' '{...}'   (je Argument eine Variante der Auto-Werte) */
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawnSync } from 'node:child_process';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const audit = fs.readFileSync(path.join(root, 'tools/ai-drive-audit.cjs'), 'utf8');
const cut = audit.indexOf("if(process.env.AI_GRIP)"); if (cut < 0) throw Error('Marker fehlt');
const carId = process.argv[2] || 'ferrari296gt3'; const variants = process.argv.slice(3).map(v => JSON.parse(v)); if (!variants.length) variants.push({});
const vmCode = (v) => [
  "(() => {",
  "const def = TRACKS.find(t => t.id === 'redbullring-custom'); const track = Object.create(Track.prototype);",
  "Object.assign(track, { def, halfW: def.halfWidth, kerbW: def.kerbW || 1.4, wallDist: def.wallDist || (def.halfWidth + 13) }); track.buildSpline(); Game.track = track; Game._raceTimeS = 0;",
  process.env.WET ? "Game.weather = { ...WEATHER_PRESETS.wet, lineDry: 0 };" : "",
  "const cd = Object.assign({}, CARS.find(c => c.id === " + JSON.stringify(carId) + "), " + JSON.stringify(v) + ");",
  "const car = new Car(cd, new THREE.Scene(), null); car.rd = { lap: 1 }; car.placeAtGrid(track, 0, 0);",
  "car.vx = 45; car.tireTemp = { FL: 80, FR: 80, RL: 80, RR: 80 };",
  "let m = { slipR: 0, yaw: 0, hMax: 0, temp: 0, h0: car.heading }; const dt = 1 / 120;",
  "for (let i = 0; i < 120 * 5.5; i++) { const t = i * dt; let st = 0, th = 0.7;",
  "  if (t < 1.4) { st = 0.55; th = 0.7; } else if (t < 1.9) { st = 0.55; th = 0; } else if (t < 2.6) { st = 0.55; th = 1; } else if (t < 3.4) { st = -0.5; th = 1; } else { st = 0; th = 0.4; }",
  "  car.step(dt, { steer: st, throttle: th, brake: 0 }, track, null);",
  "  m.slipR = Math.max(m.slipR, car.slipRear || 0); m.yaw = Math.max(m.yaw, Math.abs(car.yawRate)); m.hMax = Math.max(m.hMax, Math.abs(car.heading - m.h0)); m.temp = Math.max(m.temp, ...Object.values(car.tireTemp)); }",
  "return { slipRearDeg: +(m.slipR * 57.3).toFixed(1), maxYaw: +m.yaw.toFixed(2), headingChangeDeg: +(m.hMax * 57.3).toFixed(0), maxTemp: +m.temp.toFixed(0), endKmh: car.speedKmh | 0 };",
  "})()"].join("\n");
const body = "\nctx.fetch = () => Promise.reject(new Error('offline')); ctx.console = { ...console, warn(){} };\n" +
  variants.map(v => "console.log(" + JSON.stringify(JSON.stringify(v)) + ", JSON.stringify(vm.runInContext(" + JSON.stringify(vmCode(v)) + ", ctx)));").join("\n") + "\nprocess.exit(0);\n";
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'handling-')); const f = path.join(tmp, 'h.cjs'); fs.writeFileSync(f, audit.slice(0, cut) + body);
const three = path.join(root, 'tools/lc-physics/node_modules/three/build/three.cjs');
process.exit(spawnSync('node', ['--no-deprecation', f, three], { cwd: root, stdio: 'inherit' }).status ?? 1);
