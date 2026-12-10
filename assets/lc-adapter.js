/* Adapter: LibreCorsa-Fahrphysik (assets/lc-physics.js, AGPL-3.0-or-later) im GT3 Web Racer.
   Die Physik laeuft mit 500 Hz in LCPhys.VehiclePhysics; hier werden Eingaben uebersetzt,
   der Boden aus den Strecken-Samples gebaut und der Zustand zurueck in die Car-Klasse geschrieben.
   Wandkontakt, Boxenlogik, Schaden und Strafen bleiben beim Spiel. */
(function(){
  'use strict';
  const HZ = 500, DT = 1 / HZ, G = 9.81;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  /* Gebackenes Hoehenraster der Strecken-GLB laden (tools/bake-ground-grid.mjs); bis es da ist, gilt die Mittellinie */
  function loadGrid(track){
    const url = track.def && track.def.groundGrid;
    if(!url || track._groundGrid) return;
    const g = track._groundGrid = { ready: false };
    Promise.all([fetch(url + '.json?v=3').then(r => r.json()), fetch(url + '.bin?v=3').then(r => r.arrayBuffer()), fetch(url + '_surf.bin?v=4').then(r => r.ok ? r.arrayBuffer() : null).catch(() => null)]).then(([m, buf, sbuf]) => {
      Object.assign(g, m, { data: new Uint16Array(buf), surf: sbuf ? new Uint8Array(sbuf) : null, ready: true });
    }).catch(e => console.warn('[LC] Bodenraster nicht geladen:', url, e));
  }

  /* Maximaler Lenkwinkel (rad) bei Tempo v (m/s): das mechanische Lenkmaximum, aber nie mehr, als die Reifen bei dem Tempo
     halten (Querbeschleunigung aus Grip + Abtrieb): voller Ausschlag ist so bei jedem Tempo "am Limit" und nicht darueber. */
  const LOCK_MAX = 0.374;
  function steerLock(v, mu, cL, mass, wb){
    v = Math.max(1, Math.abs(v)); mu = mu || 1.6; cL = cL == null ? 1.17 : cL; mass = mass || 1365; wb = wb || 2.7;
    const aLat = mu * (G + cL * v * v / mass);
    /* kinematisch fuer die Kurve + Schlupfwinkel der Vorderreifen (~8 Grad = 0.14 rad): mehr Lenkung schiebt nur ueber die Vorderachse */
    return Math.min(LOCK_MAX, wb * aLat / (v * v) + 0.14);
  }

  /* Welche LC-Konfiguration zu welchem Spielauto gehoert */
  function configKey(def){
    const t = def.classType;
    if(t === 'kart') return 'kart';
    if(t === 'formula') return def.classBadge === 'F1' ? 'lc26' : 'lc25';
    if(t === 'hypercar' || t === 'lmp2') return 'lmdh';
    if(t === 'gt3') return def.id === 'bmw' ? 'bmwGt3' : 'amgGt3';
    return null;
  }

  /* Boden aus den Strecken-Samples: Hoehe, Neigung, Untergrund (Asphalt/Kerb/Gras) wie Track.query,
     aber ohne Allokation und mit Index-Hinweis pro Rad. */
  class TrackGround {
    constructor(track){
      this.track = track; this.smooth = true; this.stateless = false;
      this.hint = 0;
      const P = LCPhys.DEFAULT_SURFACE_TABLE;
      this.props = { road: P.road, kerb: P.kerb, grass: P.grass, runoff: P.runoff, gravel: P.gravel };
      this.grid = null;
      loadGrid(track);
    }
    /* Untergrund-Art an einem Weltpunkt aus der Klassenkarte (1 road, 2 kerb, 3 runoff, 4 grass, 5 gravel); null ohne Karte */
    surfaceAt(x, z){
      const g = this.track._groundGrid; if(!g || !g.ready || !g.surf) return null;
      const i = Math.floor((x - g.minX) / g.cell), j = Math.floor((z - g.minZ) / g.cell);
      if(i < 0 || j < 0 || i >= g.w || j >= g.h) return null;
      const c = g.surf[j * g.w + i];
      return c === 1 ? 'road' : c === 2 ? 'kerb' : c === 3 ? 'runoff' : c === 5 ? 'gravel' : c === 0 ? null : 'grass';
    }
    /* Hoehe aus dem gebackenen Mesh-Raster (bilinear); null ausserhalb/ohne Daten */
    gridHeight(x, z){
      const g = this.track._groundGrid; if(!g || !g.ready) return null;
      const fx = (x - g.minX) / g.cell - 0.5, fz = (z - g.minZ) / g.cell - 0.5;
      const i = Math.floor(fx), j = Math.floor(fz);
      if(i < 0 || j < 0 || i >= g.w - 1 || j >= g.h - 1) return null;
      const d = g.data, k = j * g.w + i, a = d[k], b = d[k + 1], c = d[k + g.w], e = d[k + g.w + 1];
      if(a === 65535 || b === 65535 || c === 65535 || e === 65535) return null;
      const tx = fx - i, tz = fz - j;
      return g.base + g.scale * ((a * (1 - tx) + b * tx) * (1 - tz) + (c * (1 - tx) + e * tx) * tz);
    }
    query(x, z, probeY, out){
      const T = this.track, S = T.samples, N = T.N;
      let best = this.hint, bd = Infinity;
      for(let k = -6; k <= 6; k++){
        const i = ((this.hint + k) % N + N) % N, p = S[i].pos;
        const dx = x - p.x, dz = z - p.z, d = dx*dx + dz*dz;
        if(d < bd){ bd = d; best = i; }
      }
      /* weit weg (Reset/Teleport): ganze Strecke durchsuchen */
      if(bd > 900){
        for(let i = 0; i < N; i++){
          const p = S[i].pos, dx = x - p.x, dz = z - p.z, d = dx*dx + dz*dz;
          if(d < bd){ bd = d; best = i; }
        }
      }
      this.hint = best;
      const s = S[best], s2 = S[(best + 1) % N];
      const dx = x - s.pos.x, dz = z - s.pos.z;
      const lat = dx * s.side.x + dz * s.side.z, lon = dx * s.tan.x + dz * s.tan.z;
      const slope = (s2.pos.y - s.pos.y) / T.segLen;
      let h0 = this.gridHeight(x, z);
      /* Ausserhalb des Rasters: letzte gueltige Hoehe halten (stetig) statt auf die Mittellinie zu springen - Hoehenstufen lassen die Physik explodieren */
      if(h0 !== null) this.lastH = h0; else if(this.lastH !== undefined && this.track._groundGrid && this.track._groundGrid.ready) h0 = this.lastH;
      if(h0 !== null){
        const e = 0.5, hx = this.gridHeight(x + e, z), hz = this.gridHeight(x, z + e), hx2 = this.gridHeight(x - e, z), hz2 = this.gridHeight(x, z - e);
        const gx = (hx !== null && hx2 !== null) ? (hx - hx2) / (2 * e) : 0, gz = (hz !== null && hz2 !== null) ? (hz - hz2) / (2 * e) : 0;
        const inv = 1 / Math.sqrt(1 + gx * gx + gz * gz);
        out.height = h0; out.nx = -gx * inv; out.ny = inv; out.nz = -gz * inv;
      } else {
        out.height = s.pos.y + slope * lon;
        const inv = 1 / Math.sqrt(1 + slope * slope);
        out.nx = -slope * s.tan.x * inv; out.ny = inv; out.nz = -slope * s.tan.z * inv;
      }
      if(out.height > probeY) return false;
      const al = Math.abs(lat);
      const kind = this.surfaceAt(x, z) || (al <= T.halfW ? 'road' : al <= T.halfW + T.kerbW ? 'kerb' : 'grass');
      const props = this.props[kind];
      out.surface = kind; out.props = props; out.grip = props.friction; out.source = 'game';
      return true;
    }
  }

  /* Seitenabstand eines Weltpunkts zur Streckenmitte (m, + = links) */
  TrackGround.prototype.lat = function(x, z){
    this.query(x, z, 1e4, this._h || (this._h = LCPhys.createGroundHit()));
    const s = this.track.samples[this.hint];
    return (x - s.pos.x) * s.side.x + (z - s.pos.z) * s.side.z;
  };

  /* Streckenlimit wie LibreCorsa: ein Rad ist draussen, wenn seine ganze Lauffläche jenseits der Kante liegt;
     das Auto ist draussen, wenn alle vier Raeder draussen sind. excess = kleinster Abstand der vier Raeder zur Kante. */
  const _edges = new Float64Array(4);
  function judgeLimits(car, lc){
    const T = lc.track, limit = T.halfW + T.kerbW, G = lc.ground;
    let off = 0, minEx = Infinity;
    for(let i = 0; i < 4; i++){
      lc.vp.treadEdgesXZ(i, _edges);
      const s1 = G.surfaceAt(_edges[0], _edges[1]), s2 = G.surfaceAt(_edges[2], _edges[3]);
      let wheelOff, ex;
      if(s1 !== null && s2 !== null){
        /* LibreCorsa-Regel: ein Rad ist draussen, wenn seine GANZE Lauffläche auf einer Flaeche liegt, die nicht zur Strecke zaehlt (Asphalt und Kerb zaehlen) */
        const on = k => k === 'road' || k === 'kerb';
        wheelOff = !on(s1) && !on(s2); ex = wheelOff ? 1 : 0;
      } else {
        const a = Math.abs(G.lat(_edges[0], _edges[1])), b = Math.abs(G.lat(_edges[2], _edges[3]));
        ex = Math.min(a, b) - limit; wheelOff = ex > 0;
      }
      if(wheelOff) off++;
      if(ex < minEx) minEx = ex;
    }
    { const gy = G.gridHeight(car.pos.x, car.pos.z);
      if(gy === null) car._lcGroundY = null; else { lc.fGY = (lc.fGY === undefined || Math.abs(lc.fGY - gy) > 2) ? gy : lc.fGY + (gy - lc.fGY) * 0.35; car._lcGroundY = lc.fGY; } }
    car._lcOff = { all: off === 4, count: off, excess: Math.max(0, minEx) };
  }

  function yawOf(q){
    /* Vorwaerts (0,0,1) mit q gedreht; Spiel-Heading: forward = (sin h, cos h) */
    const fx = 2 * (q.x * q.z + q.w * q.y), fz = 1 - 2 * (q.x * q.x + q.y * q.y);
    return Math.atan2(fx, fz);
  }

  function slotFor(cfg, car){
    const wet = (typeof Game !== 'undefined' && Game.weather && Game.weather.rain) || 0;
    const key = wet > 0.6 ? 'wet' : wet > 0.25 ? 'intermediate' : ((car.setup && car.setup.compound) || 'medium');
    const s = cfg.compoundSlots;
    return s[key] || s.medium || s.soft;
  }

  function init(car, track){
    const key = configKey(car.def);
    if(!key || !window.LCPhys) return null;
    const cfg = LCPhys.CONFIGS[key];
    const ground = new TrackGround(track);
    const compound = slotFor(cfg, car);
    const vp = new LCPhys.VehiclePhysics({ ground, config: cfg, compound });
    const lc = { vp, cfg, ground, compound, track, acc: 0, steerCmd: 0, outX: NaN, outZ: NaN, outH: 0, outVx: 0, outVy: 0, outYaw: 0, pit: car.pitStopState };
    placeFromCar(car, lc, true);
    if(car.fuelKg != null) vp.setFuelMass(car.fuelKg);
    return lc;
  }

  const fin = (v, d) => Number.isFinite(v) ? v : (d || 0);
  function placeFromCar(car, lc, fresh){
    lc.ground.hint = car.sampleIdx || 0;
    if(!Number.isFinite(car.pos.x) || !Number.isFinite(car.pos.z) || !Number.isFinite(car.heading)){
      const g = lc.good || { x: 0, z: 0, h: 0 };
      car.pos.x = g.x; car.pos.z = g.z; car.heading = g.h; car.vx = 0; car.vy = 0; car.yawRate = 0;
    }
    lc.vp.reset(car.pos.x, car.pos.z, car.heading, Math.max(0, fin(car.vx)), !fresh);
    lc.steerCmd = 0;
    record(car, lc);
  }

  function record(car, lc){
    if(Number.isFinite(car.pos.x + car.pos.z + car.heading)) lc.good = { x: car.pos.x, z: car.pos.z, h: car.heading };
    lc.outX = car.pos.x; lc.outZ = car.pos.z; lc.outH = car.heading;
    lc.outVx = car.vx; lc.outVy = car.vy; lc.outYaw = car.yawRate;
  }

  /* Hat das Spiel (Wand, Boxenstopp, Limiter, Teleport) den Zustand seit dem letzten Schritt veraendert? */
  function pullGameChanges(car, lc){
    const vp = lc.vp;
    const jump = Math.hypot(car.pos.x - lc.outX, car.pos.z - lc.outZ);
    const dh = Math.atan2(Math.sin(car.heading - lc.outH), Math.cos(car.heading - lc.outH));
    const dv = Math.hypot(car.vx - lc.outVx, car.vy - lc.outVy);
    if(jump > 2 || Math.abs(dh) > 0.6 || dv > 12){ placeFromCar(car, lc, false); return; }
    if(jump > 1e-6){ vp.position.x = car.pos.x; vp.position.z = car.pos.z; }
    if(Math.abs(dh) > 1e-6){
      const q = new LCPhys.Quaternion().setFromAxisAngle(new LCPhys.Vector3(0, 1, 0), dh);
      vp.quaternion.premultiply(q);
    }
    if(dv > 1e-5 || Math.abs(dh) > 1e-6){
      const s = Math.sin(car.heading), c = Math.cos(car.heading);
      vp.velocity.x = s * car.vx + c * car.vy;
      vp.velocity.z = c * car.vx - s * car.vy;
    }
    if(Math.abs(car.yawRate - lc.outYaw) > 1e-5) vp.angularVelocity.y = car.yawRate;
  }

  /* Traktionskontrolle + ABS nach den GT3-Elektronik-Daten von LibreCorsa (AmgGt3Config: TC-Schlupf 10 %, ABS 9 %,
     TC zieht bei Querbeschleunigung und grossem Hecksschlupfwinkel enger). Ohne sie dreht ein Tastatur-Fahrer das Heck sofort weg.
     TC/ABS lassen sich mit Game.lcAids = false abschalten. */
  const TC_TARGET = 0.10, ABS_TARGET = 0.09;
  function driverAids(lc, inp, speedMs){
    const vp = lc.vp, W = vp.wheels, tel = vp.telemetry;
    const awd = !!lc.cfg.awd;
    /* TC: Antriebsraeder, Schlupf ueber dem erlaubten Wert nimmt Moment weg */
    let ds = awd ? Math.max(W[0].slipRatio, W[1].slipRatio, W[2].slipRatio, W[3].slipRatio) : Math.max(W[2].slipRatio, W[3].slipRatio);
    const g = Math.abs(tel.latG);
    let allowed = TC_TARGET * Math.max(0.5, 1 - 0.055 * Math.pow(g, 1.3));
    const aR = Math.max(Math.abs(W[2].slipAngleRad), Math.abs(W[3].slipAngleRad));
    allowed *= 1 - 0.6 * clamp((aR - 0.07) / 0.12, 0, 1);
    let cut = 1;
    if(speedMs > 1 && inp.throttle > 0.02){
      cut = clamp(1 - (ds - allowed) * 14, 0.08, 1);
      /* Schlupfwinkel-TC (tcSlipAngleDial): steht das Heck quer (> ~7 Grad), nimmt die TC Moment weg, auch ohne Radschlupf */
      cut = Math.min(cut, clamp(1 - (aR - 0.12) / 0.12, 0.1, 1));
    }
    lc.tcCut = (lc.tcCut === undefined ? 1 : lc.tcCut) + (cut - (lc.tcCut === undefined ? 1 : lc.tcCut)) * (cut < lc.tcCut ? 0.5 : 0.08);
    inp.ignitionCut = lc.tcCut;
    /* ABS: pro Rad, blockierende Raeder bekommen weniger Bremsdruck */
    if(inp.brake > 0.05 && speedMs > 2){
      const sc = lc.absScale || (lc.absScale = [1, 1, 1, 1]);
      for(let k = 0; k < 4; k++){
        const lock = -W[k].slipRatio - ABS_TARGET;
        const t = clamp(1 - lock * 12, 0.15, 1);
        sc[k] += (t - sc[k]) * (t < sc[k] ? 0.6 : 0.15);
      }
      inp.brakeWheelScale = sc;
    } else inp.brakeWheelScale = undefined;
  }

  /* Rueckgabe true = Physik uebernommen */
  function step(car, dt, input, q, track){
    let lc = car._lc;
    if(lc === undefined){
      lc = car._lc = (car.isPlayer || (typeof Game !== 'undefined' && Game.lcAll)) ? init(car, track) : null;
    }
    if(!lc) return false;
    if(lc.track !== track){ car._lc = null; return step(car, dt, input, q, track); }
    const vp = lc.vp, tel = vp.telemetry;

    /* Boxenstopp fertig / neue Reifen: LC-Reifen frisch aufsetzen */
    if(lc.pit !== car.pitStopState){
      if(lc.pit === 'active' && car.pitStopState === 'done'){
        const c = slotFor(lc.cfg, car); if(c !== lc.compound){ lc.compound = c; vp.setCompound(c); }
        placeFromCar(car, lc, true);
        if(car.fuelKg != null) vp.setFuelMass(car.fuelKg);
      }
      lc.pit = car.pitStopState;
    }
    pullGameChanges(car, lc);

    /* Reifenwahl / Regen */
    const want = slotFor(lc.cfg, car);
    if(want !== lc.compound && Math.abs(car.vx) < 3){ lc.compound = want; vp.setCompound(want); }

    /* Eingaben: Spiel-Lenkung + = links, LC + = rechts; Lenkwinkel nimmt mit Tempo ab wie im Spiel */
    const speed = Math.abs(car.vx);
    const steerTgt = clamp(-fin(input.steer) * steerLock(speed) / LOCK_MAX, -1, 1);
    const maxRate = (car.def.classType === 'kart' ? 14 : 9.5);
    lc.acc += dt;
    let n = Math.min(Math.floor(lc.acc / DT), 16);
    lc.acc -= n * DT; if(lc.acc > DT * 16) lc.acc = 0;
    if(n < 1){ /* weniger als ein Physikschritt: letzten Zustand weiterverwenden */ }
    const fuelOut = (car.fuelKg != null && car.fuelKg <= 0);
    const inp = { throttle: fuelOut ? 0 : clamp(fin(input.throttle), 0, 1), brake: clamp(fin(input.brake), 0, 1), steer: lc.steerCmd,
                  handbrake: input.handbrake ? 1 : 0 };
    /* Rueckwaerts: steht das Auto und es wird nur gebremst, legt LC den Rueckwaertsgang ein */
    if(speed < 0.6 && input.brake > 0.1 && input.throttle < 0.05 && tel.gear >= 0){ inp.selectGear = -1; inp.brake = 0; inp.throttle = input.brake; }
    const aids = !(typeof Game !== 'undefined' && Game.lcAids === false);
    for(let i = 0; i < n; i++){
      if(aids) driverAids(lc, inp, speed);
      const d = steerTgt - lc.steerCmd, m = maxRate * DT;
      lc.steerCmd += d > m ? m : d < -m ? -m : d;
      inp.steer = lc.steerCmd;
      if(i > 0){ inp.selectGear = undefined; }
      vp.step(DT, inp);
      if(typeof LC_DEBUG !== 'undefined' && Math.abs(vp.velocity.y) > 15 && !lc._dbg){
        lc._dbg = 1;
        console.warn('[LC-DEBUG] vy', vp.velocity.y.toFixed(1), JSON.stringify({ pos: [vp.position.x, vp.position.y, vp.position.z].map(v => +v.toFixed(2)), speed: car.speedKmh, wheels: vp.wheels.map(w => ({ g: w.grounded, hub: +w.hubY.toFixed(2), gh: +w.ground.height.toFixed(2), n: [w.ground.nx, w.ground.ny, w.ground.nz].map(v => +v.toFixed(2)), comp: +w.compression.toFixed(3), F: +w.suspensionForce.toFixed(0), surf: w.ground.surface })) }));
      }
    }
    /* Ueberschlag: Auto liegt auf Dach/Seite (Aufrechtkomponente < 0.25) laenger als 0.8 s -> zurueck auf die Fahrbahn */
    { const q = vp.quaternion, upY = 1 - 2 * (q.x * q.x + q.z * q.z); lc.flipT = upY < 0.25 ? (lc.flipT || 0) + dt : 0;
      if(lc.flipT > 0.8 && lc.goodRoad){ const g = lc.goodRoad; car.pos.x = g.x; car.pos.z = g.z; car.heading = g.h; car.vx = 0; car.vy = 0; car.yawRate = 0; lc.flipT = 0; placeFromCar(car, lc, true); lc.flips = (lc.flips || 0) + 1; return true; } }
    /* Zustand kaputt (NaN, Explosion)? Vom letzten guten Punkt neu aufsetzen statt das Spiel zu vergiften */
    if(!vp.stateIsSane() || !Number.isFinite(vp.position.x + vp.position.z + vp.velocity.x + vp.velocity.z) || vp.velocity.lengthSq() > 120 * 120 || vp.angularVelocity.lengthSq() > 45 * 45){
      const g = lc.goodRoad || lc.good || { x: car.pos.x, z: car.pos.z, h: car.heading };
      car.pos.x = g.x; car.pos.z = g.z; car.heading = g.h; car.vx = 0; car.vy = 0; car.yawRate = 0;
      if(typeof console !== 'undefined' && (lc.recoveries || 0) < 3) console.warn('[LC] Physik zurueckgesetzt', JSON.stringify({ pos: [vp.position.x, vp.position.y, vp.position.z], vel: [vp.velocity.x, vp.velocity.y, vp.velocity.z], ang: [vp.angularVelocity.x, vp.angularVelocity.y, vp.angularVelocity.z], good: lc.good, input: inp }));
      placeFromCar(car, lc, true); lc.recoveries = (lc.recoveries || 0) + 1;
      return true;
    }
    if(n > 0 || car._lcFirst === undefined) writeBack(car, lc, dt, input);
    car._lcFirst = false;
    return true;
  }

  function writeBack(car, lc, dt, input){
    const vp = lc.vp, tel = vp.telemetry, W = vp.wheels;
    const h = yawOf(vp.quaternion), s = Math.sin(h), c = Math.cos(h);
    car.pos.x = vp.position.x; car.pos.z = vp.position.z;
    car.heading = h;
    car.vx = vp.velocity.x * s + vp.velocity.z * c;
    car.vy = vp.velocity.x * c - vp.velocity.z * s;
    car.yawRate = vp.angularVelocity.y;
    /* Rohwerte der 500-Hz-Physik springen von Frame zu Frame; das Spiel zeichnet Karosserieneigung und Raeder daraus.
       Darum Tiefpass (~0.09 s) auf Beschleunigungen und Schlupf, und Haltezeit beim Durchdreh-Flag (sonst wechselt die Raddrehzahl 1x <-> 2.4x). */
    const k = 1 - Math.exp(-dt / 0.09), f = (cur, tgt) => cur + (tgt - cur) * k;
    lc.fAcc = f(lc.fAcc === undefined ? tel.lonG * G : lc.fAcc, tel.lonG * G);
    lc.fAy = f(lc.fAy === undefined ? tel.latG * G : lc.fAy, tel.latG * G);
    car.accLong = lc.fAcc;
    car.lastAy = lc.fAy;
    car.steer = -lc.steerCmd * 0.38;
    const redline = (lc.cfg.gearbox && lc.cfg.gearbox.gears && lc.cfg.gearbox.gears.redline_rpm) || 8000;
    car.rpmRatio = clamp(tel.rpm / redline, 0.05, 1.02);
    car.gear = Math.max(0, tel.gear - 1);
    car.brakeLight = input.brake > 0.05;
    const aF = Math.max(Math.abs(W[0].slipAngleRad), Math.abs(W[1].slipAngleRad));
    const aR = Math.max(Math.abs(W[2].slipAngleRad), Math.abs(W[3].slipAngleRad));
    lc.fSF = f(lc.fSF === undefined ? aF : lc.fSF, aF); lc.fSR = f(lc.fSR === undefined ? aR : lc.fSR, aR);
    car.slipFront = lc.fSF; car.slipRear = lc.fSR; car.alphaFs = lc.fSF; car.alphaRs = lc.fSR;
    const sr = Math.max(W[2].slipRatio, W[3].slipRatio);
    lc.fSlip = f(lc.fSlip === undefined ? sr : lc.fSlip, sr);
    lc.spinHold = Math.max(0, (lc.spinHold || 0) - dt);
    if(lc.fSlip > 0.3 && input.throttle > 0.5) lc.spinHold = 0.25;
    car.wheelSpin = lc.spinHold > 0 ? 1 : 0;
    /* Reifentemperatur + Verschleiss fuers HUD */
    if(car.tireTemp){
      car.tireTemp.FL = W[0].surfaceTempC; car.tireTemp.FR = W[1].surfaceTempC;
      car.tireTemp.RL = W[2].surfaceTempC; car.tireTemp.RR = W[3].surfaceTempC;
    }
    if(car.tireWear){
      const tw = car.tireWear;
      tw.FL = clamp(1 - W[0].wear, 0.05, 1); tw.FR = clamp(1 - W[1].wear, 0.05, 1);
      tw.RL = clamp(1 - W[2].wear, 0.05, 1); tw.RR = clamp(1 - W[3].wear, 0.05, 1);
      tw.front = (tw.FL + tw.FR) / 2; tw.rear = (tw.RL + tw.RR) / 2;
    }
    /* Spritverbrauch wie bisher: ~0.0042 kg/s bei Vollgas */
    if(car.fuelKg > 0){
      car.fuelKg = Math.max(0, car.fuelKg - 0.0042 * Math.max(0.04, input.throttle) * dt);
      if(Math.abs(vp.fuelMassKg - car.fuelKg) > 0.5) vp.setFuelMass(car.fuelKg);
    }
    judgeLimits(car, lc);
    /* letzte sichere Stelle: Fahrbahn/Kerb, Auto aufrecht - dahin kehrt das Auto nach Ueberschlag oder Physik-Fehler zurueck */
    { const q = vp.quaternion, upY = 1 - 2 * (q.x * q.x + q.z * q.z); const sf = lc.ground.surfaceAt(car.pos.x, car.pos.z);
      if(upY > 0.85 && (sf === 'road' || sf === 'kerb')) lc.goodRoad = { x: car.pos.x, z: car.pos.z, h: car.heading }; }
    record(car, lc);
  }

  window.LCDrive = { step, configKey, TrackGround, steerLock };
})();
