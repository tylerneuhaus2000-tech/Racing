/* Eine fertige Ideallinie mit dem Autopiloten + echter Spielphysik abfahren. TRACK=silverstone node drive-line.cjs <line.js> [pace] [power] */
process.env.TRACK = process.env.TRACK || 'silverstone';
const fs = require('node:fs'), E = require('./engine.cjs'), eng = E.create();
const IL = JSON.parse(fs.readFileSync(process.argv[2], 'utf8').match(/idealLine = (\{.*\}); \}\)/)[1]);
const pace = +process.argv[3] || 1.0, pw = +process.argv[4] || 1.0, step = 4; // Linie alle 2 m
const x = [], z = []; for (let i = 0; i < IL.x.length; i += step) { x.push(IL.x[i]); z.push(IL.z[i]); }
const r = eng.run({ line: { x, z }, carId: 'ferrari296gt3', apOpts: { pace, powerFactor: pw, brakeLead: 0.65 }, maxSec: 200, early: false });
console.log(JSON.stringify({ pace, pw, lap: r.lapTime, plan: r.planned, offS: r.offS, offMax: r.offMaxS, walls: r.wall.length, spin: r.spinS, stuck: r.stuckS, abort: r.abort, prog: r.progress, vmax: r.maxKmh, offAt: r.offAt, wall: r.wall.slice(0, 8) }));
