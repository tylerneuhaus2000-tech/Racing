#!/usr/bin/env node
/* Erzeugt gt3-lc-test.html: eine Kopie des Spiels mit der LibreCorsa-Physik (assets/lc-physics.js + lc-adapter.js).
   Das echte Spiel (gt3-web-racer.html) bleibt unveraendert. Aufruf: node tools/make-lc-test-page.mjs */
import fs from 'node:fs';
let h = fs.readFileSync('gt3-web-racer.html', 'utf8');
const rep = (a, b) => { if (h.split(a).length !== 2) throw Error('Marker fehlt: ' + a.slice(0, 60)); h = h.replace(a, b); };
rep("    /* --- Untergrund & Aero --- */\n    const setup = this.setup || setupDefaults();",
    "    const _lcDone = (typeof LCDrive !== 'undefined' && window.LCPhys && !/[?&]lc=0\\b/.test(location.search)) ? LCDrive.step(this, dt, input, q, track) : false;\n    if(!_lcDone){\n    /* --- Untergrund & Aero --- */\n    const setup = this.setup || setupDefaults();");
rep("    /* --- Weltkoordinaten --- */\n    const sin = Math.sin(this.heading), cos = Math.cos(this.heading);\n    this.pos.x += (sin*this.vx + cos*this.vy) * dt;\n    this.pos.z += (cos*this.vx - sin*this.vy) * dt;\n    this.heading += this.yawRate * dt;",
    "    }\n    const sin = Math.sin(this.heading), cos = Math.cos(this.heading);\n    if(!_lcDone){\n      this.pos.x += (sin*this.vx + cos*this.vy) * dt;\n      this.pos.z += (cos*this.vx - sin*this.vy) * dt;\n      this.heading += this.yawRate * dt;\n    }");
rep('<script src="assets/tracks.js?v=20260911d" defer></script>',
    '<script src="assets/tracks.js?v=20260911d" defer></script>\n<script src="assets/lc-physics.js?v=t1" defer></script>\n<script src="assets/lc-adapter.js?v=t7" defer></script>\n<script defer>addEventListener("DOMContentLoaded",()=>{const t=(window.TRACKS||[]).find(x=>x.id==="redbullring-custom");if(t)t.groundGrid="assets/tracks/redbull_ring_2025_ground";});</script>');
/* Streckenlimit: alle vier Raeder mit der ganzen Lauffläche auf einer Flaeche, die nicht zur Strecke zaehlt (aus der Untergrund-Karte) */
rep("    const latExcess = Math.max(0, Math.abs(q.lat) - edge);\n    const speed = this.car.speedKmh;\n    if(q.surf === SURF.GRASS && latExcess > 0.8 && speed > 35){",
    "    const lcOff = this.car._lcOff;\n    const latExcess = lcOff ? lcOff.excess : Math.max(0, Math.abs(q.lat) - edge);\n    const speed = this.car.speedKmh;\n    if(lcOff ? (lcOff.all && speed > 35) : (q.surf === SURF.GRASS && latExcess > 0.8 && speed > 35)){");
/* Karosserie in der echten 3D-Lage der Physik zeichnen (Position + Quaternion des Fahrzeugkoerpers), kein Spiel-Nicken/-Wanken darauf */
rep("    const pitchTgt = clamp(-this.accLong*0.0045, -0.06, 0.06);", "    const pitchTgt = this._lc ? 0 : clamp(-this.accLong*0.0045, -0.06, 0.06);");
rep("    const rollTgt = clamp(ay*0.005, -0.08, 0.08);", "    const rollTgt = this._lc ? 0 : clamp(ay*0.005, -0.08, 0.08);");
rep("    this.group.position.y = this.pos.y + serviceLift + (this._track?.def?.visualCarYOffset || 0);",
    "    this.group.position.y = this.pos.y + serviceLift + (this._track?.def?.visualCarYOffset || 0);\n    if(this._lc && this._lc.vp && this.pitStopState !== 'active'){ const _vp = this._lc.vp; this.group.quaternion.copy(_vp.quaternion); this.group.position.copy(_vp.modelPosition); this.group.position.y += serviceLift; }");
fs.writeFileSync('gt3-lc-test.html', h);
console.log('gt3-lc-test.html geschrieben');
