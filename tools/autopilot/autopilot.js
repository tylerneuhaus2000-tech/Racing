/* Autopilot fuer das Auto im GT3 Web Racer: Rennlinie (minimale Kruemmung innerhalb der Fahrbahn), Geschwindigkeitsprofil
   aus den Grenzen des Autos (Reibkreis, Abtrieb, Luftwiderstand, Leistung, Bremskraft) und ein Regler, der die Linie fährt.
   Physik-unabhaengig: er sieht nur Position, Heading und Tempo des Autos und gibt Eingaben in Spiel-Einheiten zurueck
   (steer + = links, wie Input im Spiel). Laeuft im Spiel, im Harness (tools/lc-harness.mjs) und in Node.
   Aufruf: const ap = Autopilot.create(track, carLimits); const inp = ap.control(car, dt); */
(function(root){
  'use strict';
  const G = 9.81, TAU = Math.PI * 2;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  /* Grenzen eines GT3 (Mercedes-AMG GT3 Evo, AmgGt3Sim.ts AMG_GT3_PROFILE_CAR), Einheiten SI */
  const GT3 = { massKg: 1365, downforce: 1.17, drag: 0.567, muLat: 1.52, muLong: 1.42, maxBrakeN: 24000, powerW: 354000, vMax: 90, wheelbase: 2.7 };

  function create(track, limits, opts){
    const L = Object.assign({}, GT3, limits || {});
    const O = Object.assign({ margin: 2.3, spacing: 2.0, pace: 1.0, iters: 400, steerLock: v => 0.38 / (1 + 0.035 * v), powerFactor: 0.85, crossTrack: 0.9, brakeLead: 0.5, brakeGain: 0.6, muLongScale: 0.92, counterSteer: 0.9, smoothIters: 6, smoothWin: 5, maxCurv: 0.12, minRadiusCurv: 1 / 14 }, opts || {});
    /* exactLine: die vorgegebene Linie selbst ist die Referenz (kein Randabstand, kein Umweg ueber die Mittellinie); Hoehe von der naechsten Streckenstelle */
    if(O.exactLine && O.customLine){
      const T = track.samples, c = O.customLine, pts = [];
      for(let i = 0; i < c.x.length; i++){ let by = 0, bd = 1e18; for(let j = 0; j < track.N; j++){ const p = T[j].pos, d = (p.x - c.x[i]) ** 2 + (p.z - c.z[i]) ** 2; if(d < bd){ bd = d; by = p.y; } } pts.push({ pos: { x: c.x[i], y: by, z: c.z[i] } }); }
      track = { samples: pts, N: pts.length, halfW: track.halfW };
    }
    const S = track.samples, N0 = track.N;
    /* 1. Mittellinie gleichmaessig neu abtasten */
    const cl = [];
    let total = 0; const seg = [];
    for(let i = 0; i < N0; i++){ const a = S[i].pos, b = S[(i+1) % N0].pos; const d = Math.hypot(b.x - a.x, b.z - a.z); seg.push(d); total += d; }
    const n = Math.max(200, Math.round(total / O.spacing)), ds = total / n;
    let k = 0, acc = 0;
    for(let i = 0; i < n; i++){
      const target = i * ds;
      while(acc + seg[k] < target){ acc += seg[k]; k = (k + 1) % N0; }
      const t = (target - acc) / seg[k], a = S[k].pos, b = S[(k+1) % N0].pos;
      cl.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, y: a.y + (b.y - a.y) * t });
    }
    /* Normalen (links) */
    const nx = new Float64Array(n), nz = new Float64Array(n);
    for(let i = 0; i < n; i++){ const p = cl[(i-1+n)%n], q = cl[(i+1)%n]; let tx = q.x - p.x, tz = q.z - p.z; const l = Math.hypot(tx, tz); tx /= l; tz /= l; nx[i] = tz; nz[i] = -tx; }
    const maxOff = track.halfW - O.margin;
    /* 2. Rennlinie: Punkte entlang der Normalen verschieben, bis die Kruemmung minimal ist (Elastic Band) */
    const off = new Float64Array(n);
    const P = (i, o) => [cl[i].x + nx[i] * o, cl[i].z + nz[i] * o];
    if(O.exactLine && O.customLine){ /* off bleibt 0: exakt auf der Linie */ }
    else if(O.customLine){
      /* eigene Linie (Linien-Editor): Querversatz zur Mittellinie aus der naechsten Stelle der vorgegebenen Punktfolge */
      const cx = O.customLine.x, cz = O.customLine.z, m = cx.length;
      for(let i = 0; i < n; i++){ let bj = 0, bd = 1e18; for(let j = 0; j < m; j++){ const d = (cx[j] - cl[i].x) ** 2 + (cz[j] - cl[i].z) ** 2; if(d < bd){ bd = d; bj = j; } }
        off[i] = clamp((cx[bj] - cl[i].x) * nx[i] + (cz[bj] - cl[i].z) * nz[i], -maxOff, maxOff); }
    } else {
    for(let it = 0; it < O.iters; it++){
      for(let i = 0; i < n; i++){
        const a = P((i - 3 + n) % n, off[(i - 3 + n) % n]), b = P((i + 3) % n, off[(i + 3) % n]);
        const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
        const o = (mx - cl[i].x) * nx[i] + (mz - cl[i].z) * nz[i];
        off[i] = clamp(off[i] + 0.5 * (o - off[i]), -maxOff, maxOff);
      }
    }
    /* Spitzen glaetten: Offsets mit breitem Fenster mitteln (kein Knick im Haarnadel-Scheitel), danach wieder in die Fahrbahn klemmen */
    for(let it = 0; it < O.smoothIters; it++){
      const nxt = new Float64Array(n);
      for(let i = 0; i < n; i++){ let s = 0, w = 0; for(let d = -O.smoothWin; d <= O.smoothWin; d++){ const wt = O.smoothWin + 1 - Math.abs(d); s += off[(i + d + n) % n] * wt; w += wt; } nxt[i] = clamp(s / w, -maxOff, maxOff); }
      off.set(nxt);
    }
    /* Mindestradius: wo die Linie enger ist als das Auto fahren kann, die Offsets weiter glaetten (Linie weg vom Apex-Knick) */
    const curvAt = (i) => { const a = (i-3+n)%n, b = (i+3)%n; const A0 = P(a, off[a]), B0 = P(i, off[i]), C0 = P(b, off[b]); const ax = B0[0]-A0[0], az = B0[1]-A0[1], bx = C0[0]-B0[0], bz = C0[1]-B0[1]; const cr = ax*bz - az*bx, la = Math.hypot(ax, az), lb = Math.hypot(bx, bz), lc = Math.hypot(C0[0]-A0[0], C0[1]-A0[1]); return (la*lb*lc) > 1e-9 ? Math.abs(2*cr/(la*lb*lc)) : 0; };
    for(let it = 0; it < 300; it++){
      let bad = 0; const nxt = Float64Array.from(off);
      for(let i = 0; i < n; i++){ if(curvAt(i) > O.minRadiusCurv){ bad++; for(let d = -4; d <= 4; d++){ const j = (i + d + n) % n; nxt[j] = off[j] * 0.88 + 0.12 * 0.5 * (off[(j-2+n)%n] + off[(j+2)%n]); } } }
      if(!bad) break;
      for(let i = 0; i < n; i++) nxt[i] = clamp(nxt[i] * 0.97, -maxOff, maxOff);   /* leicht zur Mittellinie ziehen: groesserer Radius im Haarnadel-Scheitel */
      off.set(nxt);
    }
    }
    const px = new Float64Array(n), pz = new Float64Array(n), py = new Float64Array(n);
    for(let i = 0; i < n; i++){ const p = P(i, off[i]); px[i] = p[0]; pz[i] = p[1]; py[i] = cl[i].y; }
    /* 3. Kruemmung der Linie (+ = links), ueber 3 Punkte, leicht geglaettet */
    const segL = new Float64Array(n); for(let i = 0; i < n; i++){ const j = (i+1)%n; segL[i] = Math.hypot(px[j]-px[i], pz[j]-pz[i]); }
    let kap = new Float64Array(n);
    for(let i = 0; i < n; i++){
      const a = (i-2+n)%n, b = (i+2)%n;
      const ax = px[i]-px[a], az = pz[i]-pz[a], bx = px[b]-px[i], bz = pz[b]-pz[i];
      const cross = ax*bz - az*bx, la = Math.hypot(ax, az), lb = Math.hypot(bx, bz), lc = Math.hypot(px[b]-px[a], pz[b]-pz[a]);
      kap[i] = (la*lb*lc) > 1e-9 ? -2 * cross / (la*lb*lc) : 0;   /* + = links: im Spiel waechst heading nach links, Vorwaerts = (sin h, cos h) */
    }
    { const sm = new Float64Array(n); for(let i = 0; i < n; i++){ let s = 0; for(let d = -2; d <= 2; d++) s += kap[(i+d+n)%n]; sm[i] = s / 5; } kap = sm; }
    /* 4. Geschwindigkeitsprofil: Querlimit, dann Rueckwaerts (Bremsen) und Vorwaerts (Beschleunigen) mit Reibkreis */
    const m = L.massKg, cL = L.downforce, cD = L.drag, muL = L.muLat * O.pace, muX = L.muLong * O.pace * O.muLongScale;
    const aLatMax = v => muL * (G + cL * v * v / m);
    const vLat = new Float64Array(n);
    for(let i = 0; i < n; i++){
      const ak = Math.min(O.maxCurv, Math.abs(kap[i])); let v = L.vMax;
      for(let it = 0; it < 12 && ak > 1e-5; it++){ const vv = Math.sqrt(aLatMax(v) / ak); v = Math.min(L.vMax, 0.5 * (v + vv)); }
      vLat[i] = ak > 1e-5 ? v : L.vMax;
    }
    /* Steigung entlang der Linie (+ = bergauf), leicht geglaettet: Bergauf beschleunigt das Auto weniger und bremst besser, bergab umgekehrt */
    const slope = new Float64Array(n);
    { const raw = new Float64Array(n); for(let i = 0; i < n; i++){ const j = (i + 1) % n; raw[i] = clamp((py[j] - py[i]) / segL[i], -0.2, 0.2); }
      for(let i = 0; i < n; i++){ let s2 = 0; for(let d = -3; d <= 3; d++) s2 += raw[(i + d + n) % n]; slope[i] = s2 / 7; } }
    const v = Float64Array.from(vLat);
    const brakeA = (vv, aLat) => { const aMax = Math.min(muX * (G + cL * vv * vv / m), L.maxBrakeN / m); const f = Math.sqrt(Math.max(0, 1 - (aLat / aLatMax(vv)) ** 2)); return aMax * f + cD * vv * vv / m; };
    const accA = (vv, aLat) => { const f = Math.sqrt(Math.max(0, 1 - (aLat / aLatMax(vv)) ** 2)); const trac = muX * 0.55 * (G + cL * vv * vv / m) * f; const pw = O.powerFactor * L.powerW / (m * Math.max(vv, 8)); return Math.min(trac, pw) - cD * vv * vv / m; };
    for(let pass = 0; pass < 3; pass++){
      for(let i = n * 2 - 1; i >= 0; i--){ const a = i % n, b = (i + 1) % n; const aLat = v[b] * v[b] * Math.abs(kap[b]); const dec = brakeA(v[b], aLat) + G * slope[a]; v[a] = Math.min(v[a], Math.sqrt(v[b] * v[b] + 2 * dec * segL[a])); }
      for(let i = 0; i < n * 2; i++){ const a = i % n, b = (i + 1) % n; const aLat = v[a] * v[a] * Math.abs(kap[a]); const acc2 = Math.max(0, accA(v[a], aLat) - G * slope[a]); v[b] = Math.min(v[b], Math.sqrt(v[a] * v[a] + 2 * acc2 * segL[a])); }
    }
    const lapTimeEst = (() => { let t = 0; for(let i = 0; i < n; i++) t += segL[i] / Math.max(3, 0.5 * (v[i] + v[(i+1)%n])); return t; })();

    /* 5. Regler */
    const st = { idx: 0, intg: 0, prevErr: 0, started: false };
    function nearest(x, z){
      let best = st.idx, bd = 1e18;
      const win = st.started ? 40 : n;
      for(let d = -win; d <= win; d++){ const i = ((st.idx + d) % n + n) % n; const dd = (x - px[i]) ** 2 + (z - pz[i]) ** 2; if(dd < bd){ bd = dd; best = i; } }
      st.idx = best; st.started = true; return best;
    }
    function control(car, dt){
      const x = car.pos.x, z = car.pos.z, speed = Math.abs(car.vx);
      const i0 = nearest(x, z);
      /* Vorausschau: Strecke nach Tempo, aber nie weiter als noetig */
      const La = clamp(6 + speed * 0.32, 7, 38);
      let idx = i0, dist = 0; while(dist < La){ dist += segL[idx]; idx = (idx + 1) % n; }
      const tx = px[idx], tz = pz[idx];
      /* Zielwinkel relativ zum Auto (heading: Vorwaerts = (sin h, cos h), + = links) */
      let err = Math.atan2(tx - x, tz - z) - car.heading; err = Math.atan2(Math.sin(err), Math.cos(err));
      const Lw = L.wheelbase;
      const ppCurv = 2 * Math.sin(err) / Math.max(1, Math.hypot(tx - x, tz - z));
      /* Steuerwinkel: Pure Pursuit + Vorsteuerung aus der Linienkruemmung + Daempfung der Gierrate */
      const kLine = kap[(i0 + Math.round(speed * 0.15 / O.spacing)) % n];
      let delta = Math.atan(Lw * (ppCurv * 0.7 + kLine * 0.5));
      /* Querabweichung zur Linie (+ = Auto links der Linie): zusaetzlich zur Linie zurueck lenken, gleicht das Untersteuern aus */
      { const a = (i0 + 1) % n, b = (i0 - 1 + n) % n; let tx = px[a] - px[b], tz = pz[a] - pz[b]; const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
        const eLeft = (x - px[i0]) * tz - (z - pz[i0]) * tx;
        delta += -Math.atan(O.crossTrack * eLeft / (speed + 3)); }
      delta -= (car.yawRate - speed * kLine) * 0.012;
      /* Gegenlenken: steht das Heck quer (Schwimmwinkel beta, + = Geschwindigkeit zeigt nach links vom Bug), zum Rutschen hin lenken */
      const beta = speed > 3 ? Math.atan2(car.vy, Math.abs(car.vx)) : 0;
      delta += O.counterSteer * clamp(beta, -0.5, 0.5);
      /* Spiel-Einheiten: input.steer = delta / (0.38 / (1 + 0.035 v)) */
      const steer = clamp(delta / O.steerLock(speed), -1, 1);
      /* Tempo: Ziel aus dem Profil, etwas vorausgeschaut (Reaktionszeit der Bremse) */
      /* Bremsdruck braucht Zeit: das Tempo-Ziel ist das kleinste der naechsten brakeLead Sekunden (das Profil faellt mit voller Verzoegerung) */
      let ia = i0, dd = 0, vt = v[i0]; const look = clamp(speed * O.brakeLead, 3, 40);
      while(dd < look){ dd += segL[ia]; ia = (ia + 1) % n; if(v[ia] < vt) vt = v[ia]; }
      const e = vt - speed;
      let throttle = 0, brake = 0;
      if(e > 0.0){ throttle = clamp(0.35 + e * 0.35, 0, 1); }
      else { const bAvail = 1; brake = clamp(-e * O.brakeGain, 0, bAvail); if(e > -1.2){ brake = 0; throttle = clamp(0.12 + e * 0.1, 0, 1); } }
      const slipR = Math.abs(car.slipRear || 0); if(slipR > 0.07) throttle *= clamp(1 - (slipR - 0.07) / 0.10, 0.1, 1);
      /* Wenn die Linie weit weg ist (Strecke verlassen), langsam zurueck */
      const dl = Math.hypot(x - px[i0], z - pz[i0]);
      if(dl > track.halfW){ throttle = Math.min(throttle, 0.3); }
      /* Reibkreis: wer in der Kurve viel Querkraft braucht, kann nicht auch voll bremsen */
      if(brake > 0){ const aReq = speed * speed * Math.abs(kLine); brake *= Math.sqrt(Math.max(0.25, 1 - Math.pow(aReq / aLatMax(speed), 2))); }
      return { steer, throttle, brake, _vt: vt, _off: dl };
    }
    return { control, line: { px, pz, py, kap, v, n, slope }, lapTimeEst, reset(){ st.started = false; st.idx = 0; } };
  }
  const api = { create, GT3 };
  if(typeof module !== 'undefined') module.exports = api; root.Autopilot = api;
})(typeof window !== 'undefined' ? window : globalThis);
