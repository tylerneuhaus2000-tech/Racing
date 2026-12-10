"use strict";
/* ============ GRIDLINE Team Manager ============
   Teamchef-Modus auf Basis der bestehenden Race-Control-Simulation.
   Strecken (TRACKS/TRACK_DATA aus tracks.js + a.js), Fahrzeug- und Fahrerdaten (TEAMS, BASE_PACE, BASE_ROSTER, DB aus m.js/driver-pool-v4.js),
   Physik (b.js grip/wearRate/carStep), Sessions/Strategie/Strafen (d.js) und Funk (f.js/r.js) werden direkt verwendet.
   Dieses Modul ersetzt nichts davon, sondern hängt sich über schmale Wrapper an:
   raceStrategy, wearRate, grip, otCtl, cornerErr, startSession, nextSession, finishRace, snapshotSave, liveSave, radio, ttItems.
   Spielstände liegen nur lokal im Browser (localStorage, Schlüssel gridline_tm_v1). */

const TM_KEY = "gridline_tm_v1", TM_SCHEMA = 1;
const TM_AREAS = {
  aero: { n: "Aerodynamik", d: "Abtrieb in schnellen Kurven – senkt das Teamtempo (TEAMS.pace)", f: 1.15 },
  chassis: { n: "Fahrwerk & Mechanik", d: "Mechanischer Grip – senkt das Teamtempo (TEAMS.pace)", f: 1.0 },
  power: { n: "Antrieb & Energie", d: "Leistung und Energierückgewinnung – senkt das Teamtempo (TEAMS.pace)", f: 1.1 },
  rel: { n: "Zuverlässigkeit", d: "Senkt die Ausfallwahrscheinlichkeit pro Rennen", f: 0.8 },
  tyre: { n: "Reifennutzung", d: "Senkt den Reifenverschleiß (wearRate) deiner Autos", f: 0.85 },
  pit: { n: "Boxenequipment", d: "Schnellere Standzeit beim Boxenstopp (CREW)", f: 0.6 }
};
const TM_CAP = 120, TM_CAP_CATS = ["Entwicklung", "Personal", "Reparaturen"];
function tmCapUsed() { return -TM.ledger.filter(l => l.y === TM.year && TM_CAP_CATS.includes(l.cat) && l.amt < 0).reduce((s, l) => s + l.amt, 0); }
const TM_PACE_AREAS = ["aero", "chassis", "power"], TM_LVL_PACE = 0.07;
const TM_STAFF = {
  td: { n: "Technischer Direktor", d: "Entwicklungsdauer, Erfolgsquote, parallele Projekte" },
  strat: { n: "Chefstratege", d: "Qualität der Boxenstopp-Empfehlungen und Rennstrategie" },
  pit: { n: "Boxencrew-Chef", d: "Standzeit beim Boxenstopp" },
  coach: { n: "Fahrerförderung", d: "Entwicklung junger Fahrer und Akademie" }
};
const TM_ROLE = { race: "Stammfahrer", reserve: "Ersatzfahrer", third: "Dritter Fahrer", academy: "Akademie" };
const TM_FN = ["Jonas", "Mara", "Elif", "Tomás", "Hanna", "Noah", "Ines", "Kenji", "Lucía", "Piet", "Sana", "Malte", "Aiko", "Ruben", "Leonie", "Dario", "Freya", "Mats", "Yara", "Ole"];
const TM_LN = ["Vandermeer", "Okafor", "Lindqvist", "Brandt", "Moreau", "Kessler", "Sato", "Haddad", "Novak", "Ferreira", "Albrecht", "Quinn", "Rossetti", "Dahl", "Kowalczyk", "Ibarra", "Weiss", "Tanaka", "Holm", "Marchetti"];
const TM_SP_A = ["Nordwerk", "Vantix", "Helion", "Kestrel", "Orbis", "Lumera", "Stratos", "Corvane", "Brightline", "Ferrox", "Aurion", "Tessaro", "Quanta", "Polaris", "Meridia", "Zephyr"];
const TM_SP_B = ["Energie", "Data", "Logistik", "Uhren", "Versicherung", "Telekom", "Getränke", "Mobility", "Cloud", "Bank", "Reifenservice", "Optik"];

let TM = null;
const TMRT = { on: false, k: null, ord: {}, team: { order: "free" }, feed: [], stmt: {}, rcT: 0, closing: false, lineup: [], fpSwap: null, fails: {}, ff: false, holdLog: {}, startPos: {}, weekendCost: 0, base: null };

/* ---------- Grundwerte der bestehenden Simulation sichern (für Rückkehr in Race Control) ---------- */
function tmCaptureBase() {
  if (TMRT.base) return;
  TMRT.base = { drivers: DRIVERS.slice(), pace: Object.fromEntries(TEAM_KEYS.map(t => [t, TEAMS[t].pace])), crew: Object.assign({}, CREW), agg: Object.assign({}, AGG) };
}
function tmRestoreBase() {
  const b = TMRT.base; if (!b) return;
  DRIVERS.length = 0; b.drivers.forEach(d => DRIVERS.push(d));
  TEAM_KEYS.forEach(t => TEAMS[t].pace = b.pace[t]);
  for (const k in CREW) delete CREW[k]; Object.assign(CREW, b.crew);
  for (const k in AGG) delete AGG[k]; Object.assign(AGG, b.agg);
}

/* ---------- kleine Helfer ---------- */
const tmM = v => (v < 0 ? "−" : "") + Math.abs(v).toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 2 }) + " Mio. $";
const tmName = () => pick(TM_FN) + " " + pick(TM_LN);
const tmId = () => Math.random().toString(36).slice(2, 9);
const tmTeamName = t => t === (TM && TM.team) ? TM.teamName : TEAMS[t].name;
function tmLog(text, kind) { if (!TM) return; TM.inbox.unshift({ y: TM.year, r: TM.round, text, kind: kind || "" }); TM.inbox.length = Math.min(TM.inbox.length, 120); }
function tmBook(cat, label, amt) { TM.money = Math.round((TM.money + amt) * 1000) / 1000; TM.ledger.push({ y: TM.year, r: TM.round, cat, label, amt: Math.round(amt * 1000) / 1000 }); if (TM.ledger.length > 600) TM.ledger.splice(0, TM.ledger.length - 600); }

/* ---------- Fahrer ---------- */
function tmDbRating(code) { const d = DB[code]; if (!d) return 50; const r = Number(d.skillRatingHundredths) / 100; return Number.isFinite(r) && r > 0 ? r : Number(d.initialSkillRating) || clamp(Math.round(100 - (d.skill || 0.5) * 100), 20, 99); }
function tmDrv(code) {
  if (TM.drv[code]) return TM.drv[code];
  const d = DB[code] || {}, rating = tmDbRating(code), pot = Math.max(rating, (Number(d.potentialHundredths) || 0) / 100 || rating);
  return TM.drv[code] = { code, name: d.name || code, num: d.num || 99, age: Number(d.ageGame) || 25, rating: Math.round(rating * 10) / 10, init: rating, pot: Math.round(pot * 10) / 10,
    morale: 65, style: d.style == null ? 0.5 : d.style, tier: d.sourceRecord && d.sourceRecord.development_tier_game || d.role || "", inj: 0, starts: 0, wins: 0, podiums: 0, pts: 0 };
}
/* Fähigkeit → Physikwert: Kalibrierung der Simulation bleibt erhalten (DB.skill), nur die Differenz zur Ausgangsbewertung wirkt */
function tmSkill(code, own) {
  const d = DB[code], r = tmDrv(code), base = d && Number.isFinite(d.skill) ? d.skill : clamp((100 - r.init) * 0.01, 0.02, 0.72);
  const eff = r.rating + (own ? (r.morale - 60) / 20 : 0);
  return clamp(base - (eff - r.init) * 0.01, -0.3, 0.9);
}
function tmAsk(code) {
  const r = tmDrv(code), d = DB[code] || {}, db = (Number(d.salary) || 0) / 1e6;
  const curve = r.rating < 55 ? 0.1 : r.rating < 65 ? 0.4 : 0.6 * Math.pow(1.085, r.rating - 65);
  const repF = 1 + (60 - TM.rep) / 160;
  return Math.round(Math.max(db * 0.9, curve) * repF * 100) / 100;
}
function tmOwnCodes() { const o = TM.org; return [...o.race, o.reserve, o.third, ...o.academy].filter(Boolean); }
function tmRoleOf(code) { const o = TM.org; if (o.race.includes(code)) return "race"; if (o.reserve === code) return "reserve"; if (o.third === code) return "third"; if (o.academy.includes(code)) return "academy"; return null; }
function tmAiTeamOf(code) { for (const t of TEAM_KEYS) if (t !== TM.team && (TM.ai[t] || []).includes(code)) return t; return null; }

/* ---------- Teamtempo aus Entwicklung ---------- */
function tmCarBonus() { return TM_PACE_AREAS.reduce((s, a) => s + TM.car[a] * TM_LVL_PACE, 0); }
function tmTeamPace(t) { return t === TM.team ? BASE_PACE[t] + 0.6 - tmCarBonus() : BASE_PACE[t] + (TM.drift[t] || 0); }
function tmPaceRank() { return TEAM_KEYS.slice().sort((a, b) => tmTeamPace(a) - tmTeamPace(b)).indexOf(TM.team) + 1; }
function tmApplyWorld() {
  tmCaptureBase();
  TEAM_KEYS.forEach(t => TEAMS[t].pace = tmTeamPace(t));
  const s = TM.staff.pit ? TM.staff.pit.rating : 60;
  CREW[TM.team] = clamp(TMRT.base.crew[TM.team] - 0.05 * (TM.car.pit - 3) - (s - 65) * 0.004, 1.9, 3.4);
}
function tmBuildGrid() {
  const list = [], used = new Set();
  TEAM_KEYS.forEach((t, ti) => {
    const codes = t === TM.team ? TMRT.lineup : TM.ai[t];
    codes.forEach((code, slot) => { const d = tmDrv(code); list.push({ code: tmAbbr(code, used), tmReal: code, name: d.name, num: d.num, team: t, ti, slot, color: TEAMS[t].color, perf: TEAMS[t].pace + tmSkill(code, t === TM.team), style: d.style }); });
  });
  DRIVERS.length = 0; list.forEach(x => DRIVERS.push(x));
}

/* Generierte Pool-Fahrer haben lange IDs (DRV0200): für Zeitnahme/Funk ein eindeutiges Kürzel aus dem Nachnamen */
function tmAbbr(code, used) {
  if (/^[A-Z]{3}$/.test(code) && !used.has(code)) { used.add(code); return code; }
  const parts = tmDrv(code).name.normalize("NFD").replace(/[^A-Za-z ]/g, "").toUpperCase().split(" ").filter(Boolean), last = parts[parts.length - 1] || "XXX";
  const cands = [last.slice(0, 3), last[0] + last.slice(2, 4), (parts[0] || "X")[0] + last.slice(0, 2), last.slice(0, 2) + (parts[0] || "X")[0]];
  for (let i = 0; ; i++) { const a = (cands[i] || last.slice(0, 2) + String.fromCharCode(65 + (i % 26))).padEnd(3, "X").slice(0, 3); if (!used.has(a)) { used.add(a); return a; } }
}
function tmLicSync() { if (!S) return; for (const c of S.cars) { const r = c.drv.tmReal; if (r && r !== c.drv.code && TM.lic[c.drv.code] != null) { TM.lic[r] = (TM.lic[r] || 0) + TM.lic[c.drv.code]; delete TM.lic[c.drv.code]; } } }

/* ---------- Neuer Spielstand ---------- */
function tmDefaultCal() { return CALENDAR.filter((_, i) => i % 2 === 0).slice(0, 10).map(track => ({ track, format: "quali", laps: "12", wx: "rand", mode: "short" })); }
function tmNewStaff(role, lvl) { const rating = clamp(Math.round(lvl + rand(-6, 6)), 35, 95); return { id: tmId(), role, name: tmName(), rating, salary: Math.round((0.4 + Math.pow(rating / 60, 3) * 1.1) * 100) / 100 }; }
function tmNewSponsor(tier) {
  const rank = TM ? tmPaceRank() : 6, rep = TM ? TM.rep : 50, annual = Math.round(rand(6, 18) * (0.55 + rep / 110) * (tier === "title" ? 2.2 : 1) * 10) / 10;
  const n = TM ? TM.cal.length : 10, expPts = Math.max(2, Math.round((12 - rank) * 2.6 * n / 10)), others = TEAM_KEYS.filter(t => t !== (TM && TM.team));
  const close = others.slice().sort((a, b) => Math.abs(BASE_PACE[a] - BASE_PACE[TM ? TM.team : "WIL"]) - Math.abs(BASE_PACE[b] - BASE_PACE[TM ? TM.team : "WIL"]))[0];
  const goals = [
    { type: "pts", target: Math.round(expPts * rand(0.8, 1.25)), text: "" },
    { type: "top", pos: rank <= 3 ? 3 : rank <= 6 ? 6 : 10, count: Math.max(1, Math.round(n * (rank <= 3 ? 0.4 : 0.3))) },
    { type: "beat", team: close },
    { type: "finish", count: Math.max(2, Math.round(n * 1.4)) }];
  return { id: tmId(), name: pick(TM_SP_A) + " " + pick(TM_SP_B), tier, annual, sign: Math.round(annual * 0.1 * 10) / 10, years: irand(1, 3), goal: pick(goals), bonus: Math.round(annual * 0.3 * 10) / 10 };
}
function tmGoalText(g) {
  if (g.type === "pts") return `${g.target} Teampunkte in der Saison`;
  if (g.type === "top") return `${g.count}× ein Fahrer in den Top ${g.pos}`;
  if (g.type === "beat") return `vor ${TEAMS[g.team].name} in der Konstrukteurswertung`;
  if (g.type === "finish") return `${g.count} Zielankünfte (beide Autos zusammen)`;
  return "–";
}
function tmGoalProgress(g) {
  const res = TM.history.filter(h => h.y === TM.year);
  if (g.type === "pts") { const v = TM.pts.t[TM.team] || 0; return { v, ok: v >= g.target, txt: `${v}/${g.target}` }; }
  if (g.type === "top") { const v = res.reduce((n, h) => n + h.own.filter(o => o.pos && o.pos <= g.pos).length, 0); return { v, ok: v >= g.count, txt: `${v}/${g.count}` }; }
  if (g.type === "finish") { const v = res.reduce((n, h) => n + h.own.filter(o => o.pos).length, 0); return { v, ok: v >= g.count, txt: `${v}/${g.count}` }; }
  if (g.type === "beat") { const a = TM.pts.t[TM.team] || 0, b = TM.pts.t[g.team] || 0; return { v: a - b, ok: a > b, txt: `${a} : ${b}` }; }
  return { v: 0, ok: false, txt: "–" };
}
function tmCreate(team, name, cal, diff) {
  const year = 2026, pace = BASE_PACE[team], startLvl = { aero: 3, chassis: 3, power: 3, rel: Math.round(6 - pace), tyre: 4, pit: Math.round(5 - pace) };
  TM = { schema: TM_SCHEMA, id: tmId(), created: Date.now(), saved: 0, year, season: 1, round: 0, team, teamName: name || TEAMS[team].name, diff: diff || "normal",
    money: Math.round((diff === "hard" ? 55 : diff === "easy" ? 150 : 95) + (2 - pace) * 25), rep: clamp(Math.round(75 - pace * 14), 30, 90),
    cal: cal || tmDefaultCal(), drv: {}, org: { race: BASE_ROSTER[team].slice(), reserve: null, third: null, academy: [] }, contracts: {}, ai: {},
    car: startLvl, drift: {}, aiRel: {}, dev: [], staff: {}, staffMarket: [], sponsors: [], offers: [], ledger: [], inbox: [], history: [], seasons: [],
    pts: { d: {}, t: {} }, lic: {}, riv: {}, neg: {}, scout: [], strat: {} };
  TEAM_KEYS.forEach(t => { if (t !== team) TM.ai[t] = BASE_ROSTER[t].slice(); TM.drift[t] = 0; TM.aiRel[t] = clamp(Math.round(7 - BASE_PACE[t] * 1.5), 3, 8); });
  /* Verträge der Stammfahrer aus dem Fahrerpool übernehmen */
  for (const code of TM.org.race) { const d = DB[code] || {}; TM.contracts[code] = { role: "race", salary: Math.round((Number(d.salary) || 2e6) / 1e5) / 10, end: Math.max(year, Math.min(year + 3, Number(d.contractEnd) || year + 1)), winB: 0, ptsB: 0 }; tmDrv(code); }
  /* Ersatz- und Nachwuchsfahrer aus dem Pool, bevorzugt mit Bezug zum Team */
  const used = new Set(TEAM_KEYS.flatMap(t => BASE_ROSTER[t]));
  const pool = Object.keys(DB).filter(c => !used.has(c) && DB[c].home === team);
  const reserve = pool.filter(c => /F1_reserve|F1_former|F2/.test(tmDrv(c).tier)).sort((a, b) => tmDrv(b).rating - tmDrv(a).rating)[0] || Object.keys(DB).filter(c => !used.has(c) && /F1_reserve/.test(tmDrv(c).tier))[0];
  if (reserve) { used.add(reserve); TM.org.reserve = reserve; TM.contracts[reserve] = { role: "reserve", salary: 0.6, end: year + 1, winB: 0, ptsB: 0 }; }
  const young = Object.keys(DB).filter(c => !used.has(c) && tmDrv(c).age <= 19 && /F3|F4|F2/.test(tmDrv(c).tier)).sort((a, b) => (DB[b].home === team) - (DB[a].home === team) || tmDrv(b).pot - tmDrv(a).pot).slice(0, 2);
  young.forEach(c => { TM.org.academy.push(c); TM.contracts[c] = { role: "academy", salary: 0.08, end: year + 2, winB: 0, ptsB: 0 }; });
  /* Eigentümer-/Herstellerzuschuss: deckt die Start-Gehaltsliste weitgehend ab, damit Topteams nicht strukturell pleite sind */
  TM.owner = Math.round((8 + TM.org.race.reduce((s, c) => s + TM.contracts[c].salary, 0) * 0.9) * 10) / 10;
  const sl = Math.round(78 - pace * 10);
  for (const r of Object.keys(TM_STAFF)) TM.staff[r] = tmNewStaff(r, sl);
  tmRefreshMarkets();
  TM.sponsors.push(Object.assign(tmNewSponsor("main"), { since: year, until: year + 1, paid: 0 }));
  TM.sponsors.forEach(s => { s.until = year + s.years - 1; tmBook("Sponsoren", `Unterschriftsbonus ${s.name}`, s.sign); });
  tmLog(`Willkommen als Teamchef von ${TM.teamName}. Saison ${year} mit ${TM.cal.length} Rennwochenenden.`, "good");
  tmSave();
}
function tmRefreshMarkets() {
  TM.offers = [tmNewSponsor(TM.sponsors.some(s => s.tier === "title") ? "partner" : "title"), tmNewSponsor("main"), tmNewSponsor("partner"), tmNewSponsor("partner")];
  TM.staffMarket = []; for (const r of Object.keys(TM_STAFF)) for (let i = 0; i < 2; i++) TM.staffMarket.push(tmNewStaff(r, rand(55, 90)));
}

/* ---------- Speichern / Laden (versioniert) ---------- */
function tmStore() { try { return JSON.parse(localStorage.getItem(TM_KEY)) || { schema: TM_SCHEMA, slots: {} }; } catch (e) { return { schema: TM_SCHEMA, slots: {} }; } }
function tmMigrate(st) {
  if (!st || typeof st !== "object") return null;
  if (!st.schema) st.schema = 1;
  if (st.schema > TM_SCHEMA) return null; /* neuerer Spielstand als dieser Client */
  st.strat = st.strat || {}; st.neg = st.neg || {}; st.lic = st.lic || {}; st.riv = st.riv || {}; st.seasons = st.seasons || []; st.scout = st.scout || [];
  if (st.owner == null && st.org && st.contracts) st.owner = Math.round((8 + st.org.race.reduce((s, c) => s + (st.contracts[c] ? st.contracts[c].salary : 0), 0) * 0.9) * 10) / 10;
  st.schema = TM_SCHEMA; return st;
}
function tmSave(slot) {
  if (!TM) return false; TM.saved = Date.now();
  const st = tmStore(); st.schema = TM_SCHEMA; st.slots = st.slots || {};
  st.slots[slot || "auto"] = { name: `${TM.teamName} · ${TM.year} · Lauf ${Math.min(TM.round + 1, TM.cal.length)}/${TM.cal.length}`, date: new Date().toLocaleString("de-DE"), data: TM };
  try { localStorage.setItem(TM_KEY, JSON.stringify(st)); return true; } catch (e) { return false; }
}
function tmLoad(slot) { const s = tmStore().slots[slot]; if (!s) return false; const d = tmMigrate(JSON.parse(JSON.stringify(s.data))); if (!d) return false; TM = d; return true; }

/* ---------- Finanzen pro Rennwochenende ---------- */
function tmWeekendCosts(ev) {
  const n = TM.cal.length, lines = [];
  lines.push(["Logistik", `Logistik & Reise ${TRACKS[ev.track] ? TRACKS[ev.track].name : ev.track}`, -(ev.format === "race" ? 0.8 : ev.format === "quali" ? 1.0 : 1.3)]);
  const drvSal = tmOwnCodes().reduce((s, c) => s + (TM.contracts[c] ? TM.contracts[c].salary : 0), 0);
  lines.push(["Gehälter Fahrer", "Fahrergehälter (anteilig)", -drvSal / n]);
  const stSal = Object.values(TM.staff).reduce((s, x) => s + (x ? x.salary : 0), 0) + 6;
  lines.push(["Personal", "Personal inkl. 6 Mio. $ Grundbetrieb (anteilig)", -stSal / n]);
  lines.push(["Preisgeld", "Start- und TV-Geld", 2.2]);
  if (TM.owner) lines.push(["Eigentümer", "Zuschuss der Eigentümer (anteilig)", TM.owner / n]);
  for (const s of TM.sponsors) lines.push(["Sponsoren", `Rate ${s.name}`, s.annual / n]);
  return lines;
}

/* ============ Rennwochenende ============ */
function tmWeekendEligible(code) {
  return !!code && tmOwnCodes().includes(code) && tmDrv(code).inj <= 0 && (TM.lic[code] || 0) < 12;
}
function tmWeekendLineup() {
  const lu = (TM.strat.lineup || TM.org.race).slice(0, 2), out = [];
  if (lu.length !== 2 || lu[0] === lu[1] || !lu.every(tmWeekendEligible)) return null;
  return lu;
}
function tmStartWeekend(resume) {
  if (!TM || TM.round >= TM.cal.length) return;
  const ev = TM.cal[TM.round], wk = resume && TM.wk && TM.wk.round === TM.round && TM.wk.y === TM.year ? TM.wk : null;
  if (!wk) TM.wk = null;
  if (!TRACKS[ev.track]) { tmLog(`Strecke ${ev.track} ist nicht verfügbar – Wochenende übersprungen.`, "bad"); TM.round++; tmSave(); tmHub(); return; }
  /* 12 Strafpunkte → Sperre für dieses Rennen, Punktekonto danach auf 0 */
  TMRT.banned = wk ? wk.banned.slice() : [];
  if (!wk) {
    for (const c of TM.org.race) if ((TM.lic[c] || 0) >= 12) { TMRT.banned.push(c); tmLog(`${tmDrv(c).name} ist nach 12 Strafpunkten für dieses Rennen gesperrt.`, "bad"); }
    const lineup = tmWeekendLineup();
    if (!lineup) { tmFlash("Wähle zwei verschiedene, einsatzfähige Fahrer. Es wird kein Ersatz automatisch eingesetzt.", "bad"); return tmHub("weekend"); }
    TMRT.lineup = lineup; TMRT.banned.forEach(c => TM.lic[c] = 0);
  }
  else TMRT.lineup = wk.lineup.slice();
  tmApplyWorld(); setTrack(ev.track); tmBuildGrid();
  Object.assign(TMRT, { on: true, ord: {}, team: { order: "free" }, feed: [], stmt: {}, rcT: 0, closing: false, fails: {}, ff: false, holdLog: {}, sprintPts: null, fpRan: {}, qual: null, preStrat: null, abortSure: 0, swapped: null, dishonest: 0, scrut: [], sets: {}, runPrefs: {}, fuel: {} });
  TMRT.lineup.forEach(c => TMRT.sets[c] = { S: 8, M: 3, H: 2, I: 4, W: 3 });
  TMRT.lineup.forEach(c => TMRT.ord[c] = { pace: "norm", risk: "norm", power: "norm", box: false, boxTyre: null, nextTyre: null, stayOut: 0 });
  TMRT.k = { type: "tm", score: 0, dec: { ok: 0, total: 0 }, rep: 60, lic: TM.lic, riv: TM.riv, history: [], points: {} };
  const fpd = TM.strat.fpDriver || (TM.strat.fpThird ? TM.org.third : null);
  TMRT.fpDriver = fpd && tmOwnCodes().includes(fpd) && !TMRT.lineup.includes(fpd) && ev.format !== "race" && ev.format !== "quali" ? fpd : null;
  TMRT.lineup.forEach(c => TMRT.runPrefs[c] = { tyre: "M", laps: 1 });
  if (TMRT.fpDriver) TMRT.runPrefs[TMRT.fpDriver] = { tyre: "M", laps: 1 };
  if (wk) Object.assign(TMRT, { fpDriver: wk.fpDriver, preStrat: wk.preStrat, fpRan: wk.fpRan || {}, sprintPts: wk.sprintPts, sets: wk.sets || TMRT.sets, runPrefs: wk.runPrefs || TMRT.runPrefs });
  UI.logs = []; UI.radios = []; try { $("radio").innerHTML = ""; $("log").innerHTML = ""; } catch (e) { }
  const o = { fb: false, wx: ev.wx, mode: ev.mode, format: ev.format, lapsSel: ev.laps, laps: ev.laps === "full" ? TRACK.laps : +ev.laps, banned: [] };
  tmHubHide(); document.body.classList.add("tm-race"); $("overlay").classList.remove("show");
  mkWeekend(wk ? wk.opts : o, TMRT.k);
  if (wk) { const by = code => DRIVERS.find(d => (d.tmReal || d.code) === code), map = a => (a || []).map(by).filter(Boolean);
    W.grid = map(wk.grid); W.sgrid = map(wk.sgrid); W.q = wk.q && wk.q.length ? map(wk.q) : W.q; W.gridTail = map(wk.gridTail); W.drop = Object.assign({}, wk.drop); W.qOut = wk.qOut || []; W.idx = wk.idx - 1;
    tmFeed(`Wochenende fortgesetzt ab ${W.defs[wk.idx] ? W.defs[wk.idx].name : "Session"}.`, "flag"); }
  nextSession(); try { score(0); setSpeed(1); } catch (e) { }
  tmPanel(); tmLoopStart();
}
function tmCode(c) { return c && c.drv ? c.drv.tmReal || c.drv.code : null; }
function tmMine(c) { return !!(TMRT.on && c && c.drv && c.drv.team === TM.team); }
function tmCarOf(code) { return S && S.cars.find(c => tmCode(c) === code); }
function tmFeed(t, kind) { TMRT.feed.unshift({ t: S ? S.t : 0, text: t, kind: kind || "" }); TMRT.feed.length = Math.min(TMRT.feed.length, 40); }
function tmTeamRadio(c, text) { try { radio(c, text, true, true); } catch (e) { } tmFeed(`📻 Box → ${tmCode(c)}: ${text}`, "team"); }

/* Grundstrategie vom Chefstrategen: Reifenlebensdauer aus derselben Formel wie wearRate (b.js) */
function tmRecommend(laps, startTyre, stops) {
  const q = TM.staff.strat ? TM.staff.strat.rating : 60, noise = () => Math.round(rand(-1, 1) * (100 - q) / 25);
  const life = { S: 0.42, M: 0.68, H: 1.0 };
  if (stops <= 0) return [];
  if (stops === 1) { const f = startTyre === "S" ? 0.36 : startTyre === "M" ? 0.5 : 0.6; return [{ lap: clamp(Math.round(laps * f) + noise(), 2, laps - 2), comp: startTyre === "H" ? "M" : "H" }]; }
  const a = clamp(Math.round(laps * life[startTyre] * 0.55) + noise(), 2, laps - 4);
  return [{ lap: a, comp: "M" }, { lap: clamp(Math.round(a + (laps - a) * 0.5) + noise(), a + 2, laps - 2), comp: startTyre === "S" ? "H" : "S" }];
}
function tmStrategyModal(go) {
  const m = $("modal"), laps = W.opts.laps, wxTxt = { rand: "wechselhaft möglich", dry: "trocken erwartet", wet: "Regen erwartet" }[W.opts.wx] || "–";
  const grid = W.grid.map((d, i) => ({ d, i })).filter(x => x.d.team === TM.team);
  const st = TMRT.preStrat || {};
  m.className = "modal wide";
  m.innerHTML = `<h2>🧠 Rennstrategie · ${esc(TRACK.name)}</h2><p class="hint">${laps} Runden · Wetter: ${wxTxt} · Chefstratege ${esc(TM.staff.strat.name)} (${TM.staff.strat.rating}). Reifenverschleiß und Grip kommen aus der Race-Control-Physik; dein Plan ersetzt nur den KI-Plan deiner zwei Autos.</p>
  <div class="tm-grid2">${grid.map(({ d, i }) => { const s = st[(d.tmReal || d.code)] || { tyre: i < 10 ? "M" : "H", stops: 1 }; return `<div class="tm-card"><h3>P${i + 1} · ${esc(d.name)}</h3>
    <label class="field"><span>Startreifen</span><select data-st="${(d.tmReal || d.code)}" data-k="tyre">${["S", "M", "H", "I", "W"].map(t => `<option value="${t}"${s.tyre === t ? " selected" : ""}>${TYN[t]}</option>`).join("")}</select></label>
    <label class="field"><span>Geplante Stopps</span><select data-st="${(d.tmReal || d.code)}" data-k="stops">${[0, 1, 2].map(n => `<option value="${n}"${s.stops === n ? " selected" : ""}>${n}</option>`).join("")}</select></label>
    <label class="field"><span>Startbenzin</span><select data-st="${d.tmReal || d.code}" data-k="fuelPlan">${[["light","Leicht · 5 % weniger, Sparphasen nötig"],["normal","Standard · für normales Renntempo"],["reserve","Reserve · 6 % mehr für Angriffsphasen"]].map(([v,label]) => `<option value="${v}"${(s.fuelPlan || "normal") === v ? " selected" : ""}>${label}</option>`).join("")}</select></label>
    <label class="field"><span>Tempo zum Start</span><select data-st="${(d.tmReal || d.code)}" data-k="pace"><option value="norm">Normal</option><option value="push">Angriff</option><option value="save">Reifen schonen</option></select></label>
    <label class="field"><span>Risiko im Zweikampf</span><select data-st="${(d.tmReal || d.code)}" data-k="risk"><option value="norm">Normal</option><option value="high">Aggressiv</option><option value="low">Sicher</option></select></label>
    <div class="hint" id="tmRec_${(d.tmReal || d.code)}"></div></div>`; }).join("")}</div>
  <button class="big go" id="tmStratGo">Strategie bestätigen – Startaufstellung</button>`;
  $("overlay").classList.add("show");
  const read = () => { const o = {}; m.querySelectorAll("[data-st]").forEach(el => { const c = el.dataset.st; o[c] = o[c] || {}; o[c][el.dataset.k] = el.dataset.k === "stops" ? +el.value : el.value; }); return o; };
  const upd = () => { const o = read(); for (const c in o) { const p = tmRecommend(laps, o[c].tyre, o[c].stops); o[c].plan = p; const el = $("tmRec_" + c); if (el) el.textContent = p.length ? "Empfehlung: " + p.map(x => `Rd. ${x.lap} → ${TYN[x.comp]}`).join(", ") : "Ohne Stopp – Pflichtwechsel entfällt nur im Regen/Sprint."; } TMRT.preStrat = o; };
  m.querySelectorAll("[data-st]").forEach(el => el.onchange = upd); upd();
  TMRT.pendingStrat = () => { TMRT.pendingStrat = null; upd(); $("overlay").classList.remove("show"); go(); };
  $("tmStratGo").onclick = () => TMRT.pendingStrat && TMRT.pendingStrat();
}

/* ---------- Wrapper an der bestehenden Simulation ---------- */
const _tmStartSession = startSession;
const _tmOnGarage = onGarage;
const _tmOnLine = onLine;
const _tmReleaseFromGarage = releaseFromGarage;
function tmUseSet(code, t) { const st = TMRT.sets[code]; if (st && st[t] > 0) st[t]--; }
function tmFreeSet(code, want) { const st = TMRT.sets[code]; if (!st || st[want] > 0) return want; const alt = tyreClass(want) === "dry" ? ["M", "H", "S"] : ["I", "W"]; return alt.find(t => st[t] > 0) || want; }
releaseFromGarage = function (c) {
  _tmReleaseFromGarage(c);
  if (!TMRT.on || !S || S.type === "race" || !tmMine(c)) return;
  const code = tmCode(c), pref = TMRT.runPrefs && TMRT.runPrefs[code] || { tyre: S.type === "q" ? "S" : "M", laps: 1 }, tyre = tmFreeSet(code, pref.tyre);
  c.tyre = tyre; c.wear = 0; c.used = c.used || new Set(); c.used.add(tyre);
  if (TMRT.sets[code] && TMRT.sets[code][tyre] > 0) tmUseSet(code, tyre);
  TMRT.runPrefs[code] = Object.assign({}, pref, { tyre });
  const limit = Math.max(1, Math.floor(S.clock / LAPT - 1.4));
  c.pushLeft = clamp(+pref.laps || 1, 1, Math.min(S.type === "q" ? 2 : 6, limit));
  c.longRun = S.type === "fp" && c.pushLeft >= 4;
  c.noise = c.longRun ? -rand(0.011, 0.019) : rand(-0.003, 0.002);
  if (TM.wk) { TM.wk.sets = JSON.parse(JSON.stringify(TMRT.sets)); TM.wk.runPrefs = JSON.parse(JSON.stringify(TMRT.runPrefs)); tmSave(); }
};
onGarage = function (c) {
  if (TMRT.on && S && S.type !== "race" && tmMine(c)) {
    c.nextOut = Infinity; c.safe = false;
    tmFeed(`${tmCode(c)} ist zurück in der Box. Der nächste Einsatz wartet auf deine Freigabe.`, "team");
    return;
  }
  return _tmOnGarage(c);
};
onLine = function (c) {
  const lapsBefore = c && Array.isArray(c.laps) ? c.laps.length : 0;
  _tmOnLine(c);
  if (TMRT.on && S && S.type === "fp" && tmMine(c) && Array.isArray(c.laps) && c.laps.length > lapsBefore) TMRT.fpRan[tmCode(c)] = true;
};
startSession = function (d) {
  TMRT.closing = false; TMRT.rcT = 0;
  if (TMRT.on && TMRT.fpDriver && d.type === "fp") { const i = DRIVERS.findIndex(x => (x.tmReal || x.code) === TMRT.lineup[1]); if (i >= 0) { const sw = Object.assign({}, DRIVERS[i], { code: tmAbbr(TMRT.fpDriver, new Set(DRIVERS.map(x => x.code))), tmReal: TMRT.fpDriver, name: tmDrv(TMRT.fpDriver).name, num: tmDrv(TMRT.fpDriver).num, perf: TEAMS[TM.team].pace + tmSkill(TMRT.fpDriver, true) }); TMRT.fpSwap = { i, orig: DRIVERS[i] }; DRIVERS[i] = sw; } }
  _tmStartSession(d);
  if (TMRT.fpSwap) { DRIVERS[TMRT.fpSwap.i] = TMRT.fpSwap.orig; TMRT.fpSwap = null; }
  if (!TMRT.on) return;
  if (d.type !== "race") for (const c of S.cars) if (tmMine(c) && !c.retired && !c.noStart) { c.nextOut = Infinity; c.safe = false; }
  { const codes = a => (a || []).map(x => x.tmReal || x.code);
    TM.wk = { y: TM.year, round: TM.round, idx: W.idx, name: d.name, lineup: TMRT.lineup.slice(), banned: (TMRT.banned || []).slice(), fpDriver: TMRT.fpDriver, opts: W.opts, grid: codes(W.grid), sgrid: codes(W.sgrid), q: codes(W.q), gridTail: codes(W.gridTail),
      drop: Object.assign({}, W.drop), qOut: W.qOut || [], preStrat: TMRT.preStrat, fpRan: Object.assign({}, TMRT.fpRan), sprintPts: TMRT.sprintPts, sets: JSON.parse(JSON.stringify(TMRT.sets || {})), runPrefs: JSON.parse(JSON.stringify(TMRT.runPrefs || {})) };
    tmSave(); }
  if (d.type === "race") {
    TMRT.fuel = {};
    for (const c of S.cars) if (tmMine(c)) {
      const plan = !S.sprint && TMRT.preStrat?.[tmCode(c)]?.fuelPlan;
      const factor = plan === "light" ? 0.95 : plan === "reserve" ? 1.06 : 1;
      const load = Math.max(1, S.laps) * 2.25 * factor;
      TMRT.fuel[tmCode(c)] = { load, remaining: load, warned: false };
    }
    const rel = TM.car.rel; TMRT.fails = {};
    for (const c of S.cars) { const lvl = c.drv.team === TM.team ? rel : TM.aiRel[c.drv.team] || 5, p = clamp(0.085 - lvl * 0.0075, 0.008, 0.1) * (S.sprint ? 0.4 : 1);
      if (Math.random() < p) TMRT.fails[tmCode(c)] = irand(1, Math.max(1, S.laps - 1)); }
    TMRT.startPos = {}; S.cars.forEach((c, i) => TMRT.startPos[tmCode(c)] = i + 1);
    if (!S.sprint && TMRT.preStrat) for (const c of S.cars) { const p = tmMine(c) && TMRT.preStrat[tmCode(c)]; if (!p) continue;
      c.tyre = tmFreeSet(tmCode(c), p.tyre); c.used = new Set([c.tyre]); tmUseSet(tmCode(c), c.tyre); c.plan = (p.plan || []).map(x => Object.assign({}, x));
      const o = TMRT.ord[tmCode(c)]; if (o) { o.pace = p.pace || "norm"; o.risk = p.risk || "norm"; }
      if (TMRT.fpRan[tmCode(c)]) c.tmSetup = true; }
    tmApplyRisk();
    tmFeed(`Rennstart vorbereitet: ${S.laps} Runden.`, "flag");
  }
};
const _tmNextSession = nextSession;
nextSession = function () {
  if (TMRT.on) { const d = W.defs[W.idx + 1]; if (d && d.type === "race" && !d.sprint) { tmStrategyModal(() => _tmNextSession()); return; } }
  _tmNextSession();
};
const _tmRaceStrategy = raceStrategy;
raceStrategy = function (c) {
  if (!tmMine(c)) return _tmRaceStrategy(c);
  const o = TMRT.ord[tmCode(c)], lapNo = Math.floor(c.s / L) + 1;
  if (o && o.box && !c.wantPit && !c.pit && !c.finished && S.flag.mode !== "red" && !S.pitClosed && !S.chequered && S.laps - lapNo >= 1) {
    o.box = false; c.nextTyre = tmFreeSet(tmCode(c), o.boxTyre || c.nextTyre || "M"); tmUseSet(tmCode(c), c.nextTyre); c.wantPit = true; c.pitGoal = "service"; c.lastStop = lapNo;
    if (c.plan[0] && c.plan[0].lap <= lapNo + 3) c.plan.shift();
    tmTeamRadio(c, `Box, box diese Runde. ${TYN[c.nextTyre]} liegen bereit.`); return;
  }
  if (o && o.stayOut > lapNo && !c.dtPending && !c.sgPending && !c.punct && c.plan[0] && c.plan[0].lap <= lapNo) c.plan[0].lap = o.stayOut;
  const was = c.wantPit; _tmRaceStrategy(c);
  if (!was && c.wantPit && c.pitGoal === "service") {
    if (o && o.nextTyre && tyreClass(o.nextTyre) === tyreClass(c.nextTyre)) c.nextTyre = o.nextTyre;
    c.nextTyre = tmFreeSet(tmCode(c), c.nextTyre); tmUseSet(tmCode(c), c.nextTyre);
    tmFeed(`${tmCode(c)}: Boxenstopp ausgelöst → ${TYN[c.nextTyre] || c.nextTyre}`, "team");
  }
};
const _tmWearRate = wearRate;
wearRate = function (c) {
  const r = _tmWearRate(c); if (!tmMine(c) || S.type !== "race") return r;
  const o = TMRT.ord[tmCode(c)], m = o ? (o.pace === "push" ? 1.32 : o.pace === "save" ? 0.72 : 1) : 1;
  return r * m * (1 - 0.03 * (TM.car.tyre - 4));
};
const _tmGrip = grip;
grip = function (c, idx) {
  const g = _tmGrip(c, idx); if (!tmMine(c) || S.type === "fp") return g;
  const code = tmCode(c), o = TMRT.ord[code], su = c.tmSetup ? 1.0012 : 1;
  const power = o && o.power === "push" ? 1.012 : o && o.power === "save" ? 0.993 : 1;
  const fuel = S.type === "race" && TMRT.fuel?.[code];
  const massFactor = fuel ? 1 - Math.min(0.035, fuel.remaining * 0.00035) : 1;
  return g * su * (o && o.pace === "push" ? 1.0035 : o && o.pace === "save" ? 0.9955 : 1) * (fuel ? power : 1) * massFactor * (fuel && fuel.remaining <= 0 ? 0.55 : 1);
};
function tmFuelRate(mode) {
  return 2.25 * (mode === "push" ? 1.12 : mode === "save" ? 0.86 : 1);
}
function tmFuelForecast(car, fuel, mode) {
  const remainingLaps = Math.max(0, S.laps - Math.max(0, car.s) / L);
  const margin = fuel.remaining - remainingLaps * tmFuelRate(mode);
  return Math.abs(margin).toFixed(1) + (margin < 0 ? " l fehlen bis Ziel" : " l Zielreserve");
}
const _tmCarStep = carStep;
carStep = function (c, dt) {
  const before = c.s;
  _tmCarStep(c, dt);
  if (!TMRT.on || !S || S.type !== "race" || S.phase !== "racing" || !tmMine(c) || c.finished || c.pit || c.removed) return;
  const fuel = TMRT.fuel && TMRT.fuel[tmCode(c)];
  if (!fuel || !(L > 0)) return;
  const distance = Math.max(0, c.s - before);
  if (!distance) return;
  const mode = (TMRT.ord[tmCode(c)] || {}).power || "norm";
  const rate = tmFuelRate(mode);
  fuel.remaining = Math.max(0, fuel.remaining - distance / L * rate);
  if (fuel.remaining <= 0 && !fuel.warned) {
    fuel.warned = true;
    tmFeed(`${tmCode(c)}: Tank leer – Motorleistung wird reduziert.`, "bad");
    tmTeamRadio(c, "Benzin ist auf Reserve. Wir müssen den Verbrauch senken.");
  }
};
const _tmOtCtl = otCtl;
otCtl = function (c, ahead, ad, vFree, tl, dt) {
  if (tmMine(c) && TMRT.team.order === "hold" && ahead && ahead.drv && ahead.drv.team === TM.team && S.type === "race") {
    c.otCool = Math.max(c.otCool || 0, 0.5); c.fight = 0; if (c.atk && c.atk.o === ahead) c.atk = null;
    const k = tmCode(c); TMRT.holdLog[k] = (TMRT.holdLog[k] || 0) + dt;
  }
  return _tmOtCtl(c, ahead, ad, vFree, tl, dt);
};
const _tmCornerErr = cornerErr;
cornerErr = function (c, co, ci) {
  if (tmMine(c) && S.type !== "fp" && c.errCo !== ci) { const o = TMRT.ord[tmCode(c)];
    if (o && o.risk === "low" && Math.random() < 0.4) { c.errCo = ci; return false; }
    if (o && o.pace === "push" && Math.random() < 0.12) { const r1 = _tmCornerErr(c, co, ci); if (r1) return r1; c.errCo = null; } }
  return _tmCornerErr(c, co, ci);
};
const _tmRadio = radio;
radio = function (c, t, eng, force) { if (tmMine(c) && S && S.type === "fp" && c.mode === "garage" && typeof t === "string" && t.startsWith("Long Run,")) return; const r = _tmRadio(c, t, eng, force); if (tmMine(c) && !eng) tmFeed(`🎙 ${tmCode(c)}: ${t}`, "drv"); return r; };
const _tmSnapshotSave = snapshotSave; snapshotSave = function () { if (TMRT.on) return; return _tmSnapshotSave(); };
const _tmLiveSave = liveSave; liveSave = function () { if (TMRT.on) return; return _tmLiveSave(); };
const _tmFinishRace = finishRace;
finishRace = function () {
  if (!TMRT.on) return _tmFinishRace();
  W.results = classification();
  if (S.sprint) { tmSprintDone(); return; }
  tmScrutiny(); tmRaceDone();
};
function tmScrutiny() {
  const pool = W.results.filter(c => c.finished && !c.dsq); TMRT.scrut = [];
  if (pool.length < 3) return;
  const sel = [...new Set(pool.slice(0, 3).concat(shuffle(pool.slice(3)).slice(0, 2)))];
  for (const c of sel) { const r = Math.random(), bad = r < 0.09 ? "Bodenplatte unter 9,0 mm" : r < 0.15 ? "unter dem Mindestgewicht von 768 kg" : r < 0.19 ? "Benzinprobe unter 1,0 l" : null;
    TMRT.scrut.push({ code: tmCode(c), mine: tmMine(c), bad });
    if (bad) { c.dsq = true; addLog(`TECHNICAL DELEGATE: CAR ${c.drv.num} (${c.drv.code}) DISQUALIFIED – ${bad}`, "bad"); } }
  W.results = classification();
}
function tmApplyRisk() {
  for (const code of TMRT.lineup) { const o = TMRT.ord[code]; if (!o) continue; const dv = DRIVERS.find(x => (x.tmReal || x.code) === code), al = dv ? dv.code : code, b = TMRT.base.agg[al] == null ? 0.55 : TMRT.base.agg[al];
    AGG[al] = clamp(b + (o.risk === "high" ? 0.25 : o.risk === "low" ? -0.25 : 0), 0.05, 1); }
}

/* ---------- KI-Rennleitung: der Spieler ist Teamchef, nicht Rennleiter ---------- */
function tmVerdict(inc) {
  if (inc.kind === "inc") { const t = inc.truth || {}; if (t.swap && t.who) { const B = inc.cars.find(x => x !== t.who); if (B && swapOk(t.who, B)) return { who: t.who, pen: "swap" }; }
    return t.pen > 0 && t.who ? { who: t.who, pen: t.pen } : { pen: 0 }; }
  if (inc.kind === "yellow") return 20;
  return inc.truth === "pen" ? "pen" : "ok";
}
function tmWrong(inc, v) {
  if (inc.kind === "inc") return v.pen === 0 ? { who: inc.cars[0], pen: 5 } : { pen: 0 };
  if (inc.kind === "yellow") return 0;
  return v === "pen" ? "ok" : "pen";
}
function tmGuiltyMine(inc) {
  if (inc.kind === "inc") { const t = inc.truth || {}; return !!(t.who && tmMine(t.who) && t.pen > 0); }
  if (inc.kind === "yellow") return tmMine(inc.cars[0]);
  return inc.truth === "pen" && tmMine(inc.cars[0]);
}
function tmJudge(inc) {
  /* eindeutige Messwerte (Speed, Energie) fast immer richtig, Zweikämpfe am strittigsten */
  const base = { speed: 0.98, ers: 0.97, delta: 0.95, gridpos: 0.95, tl: 0.93, pitline: 0.93, jump: 0.9, serve: 0.9, yellow: 0.88, unsafe: 0.85, impede: 0.85, inc: inc.sub === "rear" ? 0.9 : 0.8 }[inc.kind] || 0.86;
  let acc = inc.protest ? Math.min(0.97, base + 0.1) : base; const st = TMRT.stmt[inc.id];
  if (st && !inc.protest) { const honest = st === "accept" ? tmGuiltyMine(inc) : !tmGuiltyMine(inc); acc = honest ? Math.min(0.97, acc + 0.08) : acc - 0.12; if (!honest) TMRT.dishonest = (TMRT.dishonest || 0) + 1; }
  const right = tmVerdict(inc), val = Math.random() < acc ? right : tmWrong(inc, right);
  try { decide(inc, val); } catch (e) { inc.status = "done"; }
  if (inc.status === "open") inc.status = "done";
  if (inc.cars.some(tmMine)) { const a = inc.applied; tmFeed(`⚖ Rennleitung: ${inc.title} → ${a ? (a.dsq ? "Disqualifikation" : a.dt ? "Durchfahrt" : a.sec ? a.sec + " s für " + tmCode(a.car) : a.strike ? "Track-Limits-Verwarnung " + tmCode(a.car) : "Strafe für " + tmCode(a.car)) : "keine weitere Maßnahme"}`, a && tmMine(a.car) ? "bad" : "good"); }
}
function tmAutoRC(dt) {
  if (!S || !W) return;
  if (S.type === "race") {
    if (S.phase === "pre") { TMRT.rcT += dt; if (TMRT.rcT > 3) { TMRT.rcT = 0; startFormation(); } }
    else if (S.phase === "gridwait") { TMRT.rcT += dt; if (TMRT.rcT > 1.5) { TMRT.rcT = 0; if (S.stall) abortStart(); else startLights(); } }
    else if (S.phase === "lights" && S.holdReady) lightsOut();
  } else if (!S.started) { TMRT.rcT += dt; if (TMRT.rcT > 2) { TMRT.rcT = 0; openPitExit(); } }
  const h = S.hazard;
  if (h && !h.nuke) {
    if (!h.handled) { h.tmT = (h.tmT || 0) + dt; if (h.tmT > 2.5 && respLevel(h) < h.sev) { h.tmT = 0;
        if (h.sev === 1) { if (h.sector >= 0 && S.sec[h.sector] === 0) cycleSector(h.sector); else if (h.sector < 0) setNeutral("vsc"); }
        else if (h.sev === 2) setNeutral("vsc");
        else if (h.sev === 3 && S.type === "race" && S.phase === "racing") setNeutral("sc");
        else setNeutral("red"); } }
    else if (h.cleared) { h.tmC = (h.tmC || 0) + dt; if (h.tmC > 2) { h.tmC = -6; const m = S.flag.mode;
        if (m === "red") setNeutral("restart"); else if (m === "sc") { if (!(S.sc && S.sc.inLap) && !S.restart) setNeutral("scIn"); } else if (m === "vsc") setNeutral("vscEnd"); else allGreen(); } }
  } else if (!h && S.flag.mode === "green" && S.sec.some(x => x > 0)) allGreen();
  for (const inc of S.incidents) {
    if (inc.status === "hidden") { if (inc.tmSpot == null) inc.tmSpot = Math.random() < 0.45; if (inc.tmSpot || inc.tmReported) inc.status = "open"; }
    if (inc.status !== "open") continue;
    inc.tmWait = (inc.tmWait || 0) + dt; if (inc.tmWait < (inc.protest ? 5 : 8)) continue; tmJudge(inc);
  }
  /* Technische Defekte nach Zuverlässigkeitsstufe (Teams des Spielers und KI) */
  if (S.type === "race" && S.phase === "racing") for (const c of S.cars) { const fl = TMRT.fails[tmCode(c)];
    if (!fl || c.removed || c.retired || c.finished || c.pit || c.mode !== "race" || Math.floor(c.s / L) + 1 < fl) continue;
    delete TMRT.fails[tmCode(c)]; c.retired = true; c.crash = { dir: 1, rest: 20, h0: T.ang[sidx(c.pos)], v0: Math.max(30, c.v), sv0: 0, grav: 60, done: false, mech: true }; c.tmMech = true;
    spawnHazard(2, c.pos, `Technischer Defekt bei ${tmCode(c)} – Auto rollt am Streckenrand aus`, [c], { dur: rand(22, 36) });
    try { _tmRadio(c, pick(["Ich verliere Leistung … Auto ist aus.", "Motor ist weg, ich stelle es ab.", "Hydraulik! Ich habe kein Getriebe mehr."]), false, true); } catch (e) { }
    if (tmMine(c)) tmFeed(`🔧 Defekt: ${tmCode(c)} fällt aus (Zuverlässigkeit Stufe ${TM.car.rel}).`, "bad"); }
  if (S.ended && !TMRT.closing) { TMRT.closing = true;
    finalizeIncs(true); for (const inc of S.incidents) { if (inc.status === "hidden") inc.status = "done"; if (inc.status === "open" || inc.status === "deferred") { inc.status = "open"; tmJudge(inc); } }
    setTimeout(() => { if (TMRT.on && S && S.ended) closeSession(); }, 600); }
}
function tmTick(dt) {
  if (!TMRT.on || !S) return;
  tmAutoRC(dt);
  if (!TMRT.on || !S) return;
  if (S.type === "race" && TMRT.team.order === "swap") { const [a, b] = TMRT.lineup.map(tmCarOf); TMRT.team.order = "free";
    if (a && b) { const front = a.s > b.s ? a : b, back = front === a ? b : a;
      if (swapOk(front, back)) { front.giveBack = { to: back, t: 0 }; tmTeamRadio(front, `Lass ${tmCode(back)} vorbei, wir tauschen die Positionen.`); TMRT.swapped = tmCode(front); }
      else tmFeed("Tausch nicht möglich – Abstand zu groß.", "bad"); } }
}
function tmLoopStart() {
  if (TMRT.loop) return; let last = performance.now();
  const loop = now => { TMRT.loop = requestAnimationFrame(loop); const dt = Math.min(0.1, (now - last) / 1000); last = now; if (!TMRT.on) return;
    try { if (TMRT.ff && S && !S.ended && !R.inc) for (let i = 0; i < 300; i++) { simStep(DT); tmAutoRC(DT); if (S.ended) break; }
      tmTick(dt * Math.max(UI.speed, 1)); TMRT.pt = (TMRT.pt || 0) + dt; if (TMRT.pt > 0.4) { TMRT.pt = 0; tmPanel(); } } catch (e) { console.error(e); } };
  TMRT.loop = requestAnimationFrame(loop);
}

/* ---------- Kommandostand während der Session ---------- */
function tmPanel(force = false) {
  if (!TMRT.on || !S) return; let el = $("tmPanel");
  if (!el || !el.isConnected) { el = document.createElement("div"); el.id = "tmPanel"; tmRaceMount(); const host = $("tmRaceSide") || document.querySelector(".layout .col:nth-child(2)"); (host || document.body).appendChild(el); el.onclick = tmPanelClick; el.onchange = tmPanelChange; }
  tmRaceUpdate();
  const active = el.contains(document.activeElement) ? document.activeElement : null;
  if (!force && active && active.tagName === "SELECT") return;
  const focused = active && active.dataset ? { a: active.dataset.a, c: active.dataset.c, v: active.dataset.v, i: active.dataset.i } : null;
  if ($("tmRaceSide")) {
    tmRaceCompact(el);
    if (focused && focused.a) { const next = Array.from(el.querySelectorAll("button,select")).find(x => x.dataset.a === focused.a && x.dataset.c === focused.c && x.dataset.v === focused.v && x.dataset.i === focused.i); if (next) next.focus({ preventScroll: true }); }
    return;
  }
  const race = S.type === "race", mine = S.cars.filter(tmMine).sort((a, b) => b.s - a.s);
  const order = race ? S.cars.filter(c => !c.removed).slice().sort((a, b) => (b.finished - a.finished) || b.s - a.s) : timedOrder();
  const posOf = c => order.indexOf(c) + 1;
  const cards = mine.map(c => { const o = TMRT.ord[tmCode(c)] || (TMRT.ord[tmCode(c)] = { pace: "norm", risk: "norm", power: "norm" }), ahead = race ? order[posOf(c) - 2] : null, gap = ahead && !c.finished ? Math.max(0, (ahead.s - c.s) / Math.max(20, c.v)) : null;
    const best = !race ? bestLap(c) : null, lap = race ? Math.min(S.laps, Math.floor(c.s / L) + 1) : null;
    const pref = TMRT.runPrefs && TMRT.runPrefs[tmCode(c)] || (TMRT.runPrefs[tmCode(c)] = { tyre: S.type === "q" ? "S" : "M", laps: 1 });
    const runTyres = ["S", "M", "H", "I", "W"].filter(t => (TMRT.sets[tmCode(c)] || {})[t] > 0);
    if (runTyres.length && !runTyres.includes(pref.tyre)) pref.tyre = tmFreeSet(tmCode(c), pref.tyre);
    const pitTyres = ["S", "M", "H", "I", "W"].filter(t => (TMRT.sets[tmCode(c)] || {})[t] > 0);
    const pitTyre = pitTyres.includes(o.boxTyre) ? o.boxTyre : tmFreeSet(tmCode(c), c.tyre === "M" ? "H" : "M");
    const hasTyres = Object.values(TMRT.sets[tmCode(c)] || {}).some(n => n > 0);
    const canRelease = !race && !S.chequered && !S.ended && S.flag.mode !== "red" && !c.retired && !c.dsq && !c.noStart && hasTyres && S.clock >= LAPT * 1.35;
    const inGarage = c.mode === "garage" && !c.pit, onCircuit = c.mode === "push" && !c.pit && !c.wantPit;
    const releaseQueued = inGarage && Number.isFinite(c.nextOut) && !S.chequered && !S.ended && S.flag.mode !== "red";
    const sessionState = c.retired ? "Ausgefallen" : c.dsq ? "Disqualifiziert" : c.noStart ? "Nicht startberechtigt" : releaseQueued ? "Freigabe wartet" : c.mode === "garage" ? "In der Garage" : c.mode === "out" ? "Boxenausfahrt" : c.mode === "in" || c.wantPit ? "Boxeneinfahrt" : c.pit ? "In der Box" : race ? c.finished ? "Im Ziel" : "Auf der Strecke" : onCircuit ? "Auf der Strecke" : "Wird vorbereitet";
    const stateClass = c.retired || c.dsq || c.noStart ? "is-danger" : c.finished ? "is-done" : releaseQueued || c.mode === "garage" ? "is-waiting" : c.mode === "out" || c.mode === "in" || c.pit ? "is-moving" : "is-active";
    const btn = (k, v, t) => `<button type="button" data-a="${k}" data-c="${tmCode(c)}" data-v="${v}" class="tm-btn tm-option${o[k] === v ? " is-selected" : ""}" aria-pressed="${o[k] === v}">${t}</button>`;
    const select = (k, value, choices, disabled = false, label = "") => `<select class="tm-select" data-a="${k}" data-c="${tmCode(c)}" aria-label="${esc(label)}"${disabled ? " disabled" : ""}>${choices.map(([v, t]) => `<option value="${v}"${String(value) === String(v) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
    const summary = race ? `Runde ${lap}/${S.laps}${gap != null ? ` · ${gap.toFixed(1)} s hinter ${tmCode(ahead)}` : ""}` : `Beste Runde ${best ? fmtLap(best * TSCALE) : "–"}`;
    const carInfo = `${TYN[c.tyre]} · Verschleiß ${Math.round(c.wear * 100)}%${c.dmg ? " · Schaden" : ""}${c.penTot ? " · Strafe " + c.penTot + " s" : ""}`;
    const lapPlan = race && c.plan && c.plan.length ? `Boxenplan: ${c.plan.map(p => "Rd. " + p.lap + " · " + TYN[p.comp]).join(", ")}` : "";
    const runLength = S.type === "fp" && pref.laps >= 4 ? `${pref.laps} Runden · Long Run` : `${pref.laps} schnelle Runde${pref.laps === 1 ? "" : "n"}`;
    const fuel = race && TMRT.fuel && TMRT.fuel[tmCode(c)];
    const fuelText = fuel ? `Benzin ${fuel.remaining.toFixed(1)} / ${fuel.load.toFixed(1)} l` : "";
    const launch = inGarage ? `<button type="button" data-a="dispatch" data-c="${tmCode(c)}" class="tm-btn tm-primary" ${canRelease && !releaseQueued ? "" : "disabled"}>${releaseQueued ? "Freigabe wartet …" : "Jetzt rausschicken"}</button>` : onCircuit ? `<button type="button" data-a="garage" data-c="${tmCode(c)}" class="tm-btn tm-primary">Zurück an die Box</button>` : "";
    const blockReason = inGarage && !canRelease && !c.retired && !c.dsq && !c.noStart ? (S.chequered || S.ended ? "Die Session ist beendet." : S.flag.mode === "red" ? "Bei roter Flagge bleibt die Boxenausfahrt geschlossen." : !hasTyres ? "Keine Reifensätze mehr verfügbar." : "Für eine weitere Runde ist zu wenig Zeit.") : "";
    return `<article class="tm-car">
      <header class="tm-car-head"><div class="tm-driver-ident"><span class="tm-position" style="--driver-color:${c.drv.color}">P${posOf(c)}</span><div class="tm-driver-copy"><strong>${esc(c.drv.name)}</strong><span>${esc(carInfo)}</span></div></div><span class="tm-state ${stateClass}"><i></i>${esc(sessionState)}</span></header>
      <div class="tm-car-summary"><span>${esc(summary)}</span>${lapPlan ? `<span>${esc(lapPlan)}</span>` : ""}</div>
      ${!race ? `<section class="tm-control-block"><div class="tm-control-label">Nächster Einsatz</div><div class="tm-action-row"><label class="tm-field">Reifen${select("runTyre", runTyres.includes(pref.tyre) ? pref.tyre : runTyres[0], runTyres.length ? runTyres.map(t => [t, `${TYN[t]} · ${TMRT.sets[tmCode(c)][t]} Sätze`]) : [["", "Keine Sätze verfügbar"]], !inGarage || releaseQueued || !hasTyres, "Reifen für nächsten Einsatz")}</label><label class="tm-field">Laufumfang${select("runLaps", pref.laps, (S.type === "q" ? [1, 2] : [1, 2, 4, 6]).map(n => [n, S.type === "fp" && n >= 4 ? `${n} Runden · Long Run` : `${n} schnelle Runde${n === 1 ? "" : "n"}`]), !inGarage || releaseQueued, "Geplanter Laufumfang")}</label>${launch}</div>${blockReason ? `<div class="tm-help">${esc(blockReason)}</div>` : ""}</section>` : ""}
      ${S.type === "q" ? `<section class="tm-control-block"><div class="tm-control-label">Qualifying-Vorgabe</div>${select("pace", o.pace || "norm", [["push", "Angriff · schnelle Runde"], ["norm", "Saubere Runde"], ["save", "Sicher durchkommen"]], false, "Qualifying-Vorgabe")}</section>` : ""}
      ${race ? `<div class="tm-race-controls"><section class="tm-control-block"><div class="tm-control-label">Fahrtempo · Reifenwirkung</div>${select("pace", o.pace || "norm", [["push", "Angriff · höherer Verschleiß"], ["norm", "Ausgewogen"], ["save", "Reifen schonen"]], false, "Fahrtempo")}</section>
        <section class="tm-control-block"><div class="tm-control-label">Aggressivität im Zweikampf</div>${select("risk", o.risk || "norm", [["high", "Aggressiv"], ["norm", "Normal"], ["low", "Vorsichtig"]], false, "Aggressivität im Zweikampf")}</section>
        <section class="tm-control-block"><div class="tm-control-label">Leistung und Verbrauch</div>${select("power", o.power || "norm", [["push", "Mehr Leistung · hoher Verbrauch"], ["norm", "Ausgewogen"], ["save", "Sparen · weniger Verbrauch"]], false, "Motorleistung und Verbrauch")}</section></div>
        <section class="tm-control-block tm-pit-block"><div class="tm-control-label">Boxenstopp</div><div class="tm-pit-row"><label class="tm-field">Reifen für den nächsten Stopp${select("tyre", pitTyre, pitTyres.length ? pitTyres.map(t => [t, `${TYN[t]} · ${(TMRT.sets[tmCode(c)] || {})[t]} Sätze`]) : [["", "Keine Sätze verfügbar"]], !pitTyres.length, "Reifen für Boxenstopp")}</label><div class="tm-pit-actions"><button type="button" data-a="box" data-c="${tmCode(c)}" class="tm-btn tm-primary">${o.box ? "Boxenstopp zurücknehmen" : `Box diese Runde${o.boxTyre ? ` · ${TYN[o.boxTyre]}` : ` · ${TYN[pitTyre] || "Reifen wählen"}`}`}</button><button type="button" data-a="stay" data-c="${tmCode(c)}" class="tm-btn tm-secondary">Stint um 3 Runden verlängern</button></div></div></section>` : ""}
      ${fuelText ? `<div class="tm-fuel-status" aria-live="polite">${esc(fuelText)}${fuel.remaining / fuel.load < 0.15 ? " · Reserve" : ""}</div>` : ""}
    </article>`; }).join("");
  const teamOrder = race ? `<section class="tm-team-order"><div><strong>Teamorder</strong><span>Ansage für beide Fahrer</span></div><div class="tm-segment"><button type="button" data-a="order" data-v="free" class="tm-btn tm-option${TMRT.team.order === "free" ? " is-selected" : ""}" aria-pressed="${TMRT.team.order === "free"}">Freie Fahrt</button><button type="button" data-a="order" data-v="hold" class="tm-btn tm-option${TMRT.team.order === "hold" ? " is-selected" : ""}" aria-pressed="${TMRT.team.order === "hold"}">Position halten</button></div><button type="button" data-a="order" data-v="swap" class="tm-btn tm-secondary">Plätze tauschen</button></section>` : "";
  const ownIncidents = S.incidents.filter(i => i.cars && i.cars.some(tmMine) && i.kind !== "info");
  const incs = ownIncidents.slice(-6).reverse().map(i => {
    const st = TMRT.stmt[i.id], a = i.applied, mineAgainst = i.status === "done" && a && tmMine(a.car) && !i.tmProt;
    const victimHidden = i.status === "hidden" && !i.tmReported && i.kind === "inc" && i.cars.some(tmMine);
    const incidentState = { rec: "Wird aufgezeichnet", open: "Prüfung läuft", hidden: "Nicht gemeldet", done: a ? "Strafe" : "Erledigt", deferred: "Nach dem Rennen" }[i.status] || i.status;
    return `<article class="tm-incident"><div class="tm-incident-head"><strong>${esc(i.title)}</strong><span class="tm-state ${i.status === "open" ? "is-review" : i.status === "done" ? "is-done" : ""}">${esc(incidentState)}</span></div>
      ${i.status === "open" && !st ? `<div class="tm-incident-actions"><button type="button" class="tm-btn tm-secondary" data-a="stmt" data-i="${i.id}" data-v="blame">Kein Verschulden melden</button><button type="button" class="tm-btn tm-secondary" data-a="stmt" data-i="${i.id}" data-v="accept">Entscheidung akzeptieren</button></div>` : st ? `<div class="tm-help">Stellungnahme abgegeben</div>` : ""}
      ${victimHidden ? `<button type="button" class="tm-btn tm-secondary" data-a="report" data-i="${i.id}">Vorfall melden</button>` : ""}
      ${mineAgainst ? `<button type="button" class="tm-btn tm-secondary" data-a="protest" data-i="${i.id}">Protest einlegen · 0,05 Mio. $</button>` : ""}</article>`; }).join("") || `<div class="tm-empty">Keine offenen Vorfälle mit deinen Autos.</div>`;
  const ev = TM.cal[TM.round];
  const ffText = !race || S.ended ? (TMRT.ff ? "Vorspulen läuft …" : "Bis zum Sessionende") : (TMRT.ff ? "Vorspulen stoppen" : "Vorspulen");
  const abortText = Date.now() - TMRT.abortSure < 4000 ? "Erneut klicken zum Bestätigen" : "Rennwochenende abbrechen";
  el.innerHTML = `<header class="tm-ph"><div class="tm-heading"><span>Teamsteuerung</span><strong>${esc(TM.teamName)} · Kommandostand</strong></div><div class="tm-session-meta"><span>${esc(S.name)}</span><i>·</i><span>${esc(TRACK.name)}</span><i>·</i><span>${esc(SEASON_WEEKEND_FORMATS[ev.format] || ev.format)}</span></div><div class="tm-header-actions"><button type="button" data-a="ff" class="tm-btn tm-secondary" aria-pressed="${TMRT.ff}">${esc(ffText)}</button><button type="button" data-a="abort" class="tm-btn ${Date.now() - TMRT.abortSure < 4000 ? "tm-danger" : "tm-secondary"}">${esc(abortText)}</button></div></header>
    <div class="tm-panel-layout"><main class="tm-driver-area"><div class="tm-section-heading"><h3>Deine Fahrer</h3><span>${mine.length} Autos</span></div><div class="tm-driver-grid">${cards}</div>${teamOrder}</main>
      <aside class="tm-aside"><section class="tm-side-block"><div class="tm-section-heading"><h3>Vorfälle</h3><span>${ownIncidents.length}</span></div><div class="tm-incident-list">${incs}</div></section><section class="tm-side-block"><div class="tm-section-heading"><h3>Teamfunk</h3></div><div class="tm-feed">${TMRT.feed.slice(0, 10).map(f => `<div class="${f.kind}">${esc(f.text)}</div>`).join("") || '<div class="tm-empty">Noch kein Funkverkehr.</div>'}</div></section></aside></div>`;
  if (focused && focused.a) { const next = Array.from(el.querySelectorAll("button,select")).find(x => x.dataset.a === focused.a && x.dataset.c === focused.c && x.dataset.v === focused.v && x.dataset.i === focused.i); if (next) next.focus({ preventScroll: true }); }
}
/* Teamchef-Steuerung im Race-Control-Seitenfeld, getrennt pro Fahrer. */
function tmRaceCompact(el) {
  const race = S.type === "race", mine = S.cars.filter(tmMine).sort((a, b) => b.s - a.s);
  const order = race ? S.cars.filter(c => !c.removed).slice().sort((a, b) => (b.finished - a.finished) || b.s - a.s) : timedOrder();
  const posOf = c => order.indexOf(c) + 1;
  const cars = mine.map(c => {
    const code = tmCode(c), o = TMRT.ord[code] || (TMRT.ord[code] = { pace: "norm", risk: "norm", power: "norm" }), sets = TMRT.sets[code] || {};
    const select = (k, value, choices, label, disabled = false) => `<select class="tm-select rc-select" data-a="${k}" data-c="${code}" aria-label="${esc(label)}"${disabled ? " disabled" : ""}>${choices.map(([v, t]) => `<option value="${v}"${String(value) === String(v) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
    const ahead = race ? order[posOf(c) - 2] : null, gap = ahead && !c.finished ? Math.max(0, (ahead.s - c.s) / Math.max(20, c.v)) : null;
    const lap = race ? Math.min(S.laps, Math.floor(c.s / L) + 1) : 0, best = !race ? bestLap(c) : null;
    const inGarage = c.mode === "garage" && !c.pit, onCircuit = c.mode === "push" && !c.pit && !c.wantPit, out = c.retired || c.dsq || c.noStart;
    const queued = inGarage && Number.isFinite(c.nextOut) && !S.chequered && !S.ended;
    const state = c.retired ? "Ausgefallen" : c.dsq ? "DSQ" : c.noStart ? "Kein Start" : c.finished ? "Im Ziel" : c.pit || c.mode === "in" || c.wantPit ? "Box" : inGarage ? (queued ? "Freigabe" : "Garage") : c.mode === "out" ? "Ausfahrt" : "Strecke";
    const fuel = race && TMRT.fuel && TMRT.fuel[code];
    const sub = race ? `Rd. ${lap}/${S.laps}${gap != null ? ` · ${gap.toFixed(1)} s auf ${esc(ahead.drv.code)}` : ""}${c.plan && c.plan[0] ? ` · Stopp Rd. ${c.plan[0].lap}` : ""}${fuel ? ` · ${fuel.remaining.toFixed(1)} l` : ""}` : `Beste ${best ? fmtLap(best * TSCALE) : "–"}`;
    const head = `<div class="rc-h"><b class="rc-pos">${out && race ? "–" : "P" + posOf(c)}</b><div class="rc-n"><b>${esc(c.drv.name)}</b><span>${sub}</span></div><span class="rc-st${out ? " bad" : c.pit || c.mode === "in" ? " pit" : ""}">${state}</span><span class="ty t${c.tyre}">${c.tyre}</span><div class="rc-wear" title="Reifenverschleiß"><i style="width:${Math.round(Math.min(1, c.wear) * 100)}%;background:${c.wear > 0.75 ? "#e10600" : c.wear > 0.5 ? "#ffd400" : "#21c46b"}"></i><small>${Math.round(c.wear * 100)}%</small></div></div>`;
    if (!race) {
      const pref = TMRT.runPrefs && TMRT.runPrefs[code] || (TMRT.runPrefs[code] = { tyre: S.type === "q" ? "S" : "M", laps: 1 });
      const runTyres = ["S", "M", "H", "I", "W"].filter(t => sets[t] > 0);
      if (runTyres.length && !runTyres.includes(pref.tyre)) pref.tyre = tmFreeSet(code, pref.tyre);
      const can = !S.chequered && !S.ended && S.flag.mode !== "red" && !out && runTyres.length > 0 && S.clock >= LAPT * 1.35;
      const runTyreChoices = runTyres.length ? runTyres.map(t => [t, `${TYN[t]} · ${sets[t]} Sätze`]) : [["", "Keine Sätze verfügbar"]];
      const runTyreSelect = select("runTyre", runTyres.includes(pref.tyre) ? pref.tyre : runTyres[0], runTyreChoices, "Reifen für nächsten Einsatz", !inGarage || queued || !runTyres.length);
      const lapChoices = (S.type === "q" ? [1, 2] : [1, 2, 4, 6]).map(n => [n, S.type === "fp" && n >= 4 ? `${n} Runden · Long Run` : `${n} ${n === 1 ? "Runde" : "Runden"}`]);
      return `<div class="rc-car" style="--c:${c.drv.color}">${head}
        <div class="rc-row"><label>Reifen</label>${runTyreSelect}
          ${inGarage ? `<button type="button" data-a="dispatch" data-c="${code}" class="rc-go" ${can && !queued ? "" : "disabled"}>${queued ? "Wartet …" : "Rausschicken"}</button>` : onCircuit ? `<button type="button" data-a="garage" data-c="${code}" class="rc-go">Rein an die Box</button>` : ""}</div>
        <div class="rc-row"><label>Laufumfang</label>${select("runLaps", pref.laps, lapChoices, "Laufumfang", !inGarage || queued)}</div>
        ${S.type === "q" ? `<div class="rc-row"><label>Quali</label>${select("pace", o.pace || "norm", [["push", "Angriff · schnelle Runde"], ["norm", "Saubere Runde"], ["save", "Sicher durchkommen"]], "Qualifying-Vorgabe")}</div>` : ""}</div>`;
    }
    const pitTyres = ["S", "M", "H", "I", "W"].filter(t => sets[t] > 0);
    const pitTyre = pitTyres.includes(o.boxTyre) ? o.boxTyre : tmFreeSet(code, c.tyre === "M" ? "H" : "M");
    const pitChoices = pitTyres.length ? pitTyres.map(t => [t, `${TYN[t]} · ${sets[t]} Sätze`]) : [["", "Keine Sätze verfügbar"]];
    const pitSelect = select("tyre", pitTyre, pitChoices, "Reifen für Boxenstopp", !pitTyres.length);
    const paceChoices = [["push", "Angriff · höherer Reifenverschleiß"], ["norm", "Ausgewogen"], ["save", "Reifen schonen"]];
    const riskChoices = [["high", "Aggressiv"], ["norm", "Normal"], ["low", "Vorsichtig"]];
    const powerChoices = [["push", "Mehr Leistung · hoher Verbrauch"], ["norm", "Ausgewogen"], ["save", "Sparen · weniger Verbrauch"]];
    return `<div class="rc-car" style="--c:${c.drv.color}">${head}
      <div class="rc-row"><label>Tempo</label>${select("pace", o.pace || "norm", paceChoices, "Fahrtempo")}</div>
      <div class="rc-row"><label>Aggression</label>${select("risk", o.risk || "norm", riskChoices, "Aggressivität im Zweikampf")}</div>
      <div class="rc-row"><label>Leistung</label>${select("power", o.power || "norm", powerChoices, "Motorleistung und Verbrauch")}<button type="button" data-a="stay" data-c="${code}" class="rc-pick" title="Geplanten Stopp um 3 Runden nach hinten schieben">Stint +3</button></div>
      <div class="rc-row rc-pit"><label>Boxenreifen</label>${pitSelect}<button type="button" data-a="box" data-c="${code}" title="${o.box ? "Boxenstopp zurücknehmen" : "Diese Runde an die Box, gewählter Reifen"}" class="rc-go${o.box ? " armed" : ""}" ${out || c.finished || !pitTyres.length ? "disabled" : ""}>${o.box ? "Box ✓" : "Box diese Runde"}</button></div></div>`;
  }).join("");
  const ord = race ? `<div class="rc-order"><label>Order</label><div class="rc-seg">${[["free", "Frei", "Beide Fahrer dürfen frei gegeneinander fahren"], ["hold", "Halten", "Positionen halten – kein Angriff auf den Teamkollegen"], ["swap", "Tauschen", "Vorderes Auto lässt den Teamkollegen vorbei"]].map(([v, t, tt]) => `<button type="button" data-a="order" data-v="${v}" title="${tt}" class="${TMRT.team.order === v ? "on" : ""}">${t}</button>`).join("")}</div></div>` : "";
  const incs = S.incidents.filter(i => i.cars && i.cars.some(tmMine) && i.kind !== "info").slice(-4).reverse().map(i => {
    const st = TMRT.stmt[i.id], a = i.applied, against = i.status === "done" && a && tmMine(a.car) && !i.tmProt, hid = i.status === "hidden" && !i.tmReported && i.kind === "inc";
    const act = i.status === "open" && !st ? `<button type="button" data-a="stmt" data-i="${i.id}" data-v="blame">Nicht schuld</button><button type="button" data-a="stmt" data-i="${i.id}" data-v="accept">Akzeptieren</button>` : hid ? `<button type="button" data-a="report" data-i="${i.id}">Melden</button>` : against ? `<button type="button" data-a="protest" data-i="${i.id}">Protest 0,05 Mio.</button>` : "";
    return `<div class="rc-inc${act ? " act" : ""}"><span>⚖ ${esc(i.title)} · ${{ rec: "Aufzeichnung", open: "in Prüfung", hidden: "ungemeldet", done: a ? "Strafe " + (a.sec ? a.sec + " s" : "") : "keine Strafe", deferred: "nach dem Rennen" }[i.status] || i.status}</span>${act}</div>`; }).join("");
  const feed = TMRT.feed.slice(0, 14).map(f => `<div class="${f.kind}">${esc(f.text)}</div>`).join("");
  el.innerHTML = `<div class="rc-wrap"><div class="rc-cars">${cars}</div>${ord}<div class="rc-feed"><div class="rc-fh">Funk · Rennleitung</div>${incs}${feed || '<div class="rc-empty">Noch kein Funkverkehr.</div>'}</div>
    <div class="rc-foot"><button type="button" data-a="abort" class="${Date.now() - TMRT.abortSure < 4000 ? "danger" : ""}">${Date.now() - TMRT.abortSure < 4000 ? "Erneut klicken: Wochenende abbrechen" : "Wochenende abbrechen"}</button></div></div>`;
}
function tmPanelChange(e) {
  const s = e.target.closest("select"); if (!s || !S) return;
  const { a, c: code } = s.dataset, value = s.value, o = code && TMRT.ord[code], c = code && tmCarOf(code);
  if (!TMRT.on || !c) return;
  if (a === "runTyre" || a === "runLaps") {
    if (S.type === "race" || c.mode !== "garage" || c.pit) return;
    const p = TMRT.runPrefs[code] || (TMRT.runPrefs[code] = { tyre: S.type === "q" ? "S" : "M", laps: 1 });
    if (a === "runTyre") {
      if (!TMRT.sets[code] || TMRT.sets[code][value] <= 0) return;
      p.tyre = value; tmFeed(`${code}: nächster Einsatz auf ${TYN[value]}.`, "team");
    } else {
      p.laps = clamp(+value || 1, 1, S.type === "q" ? 2 : 6);
      tmFeed(`${code}: ${p.laps} schnelle Runde(n) geplant${S.type === "fp" && p.laps >= 4 ? " (Long Run)" : ""}.`, "team");
    }
    if (TM.wk) { TM.wk.runPrefs = JSON.parse(JSON.stringify(TMRT.runPrefs)); TM.wk.sets = JSON.parse(JSON.stringify(TMRT.sets)); tmSave(); }
  } else if ((a === "pace" || a === "risk" || a === "power") && o) {
    o[a] = value;
    if (a === "risk") tmApplyRisk();
    const message = a === "pace" ? { push: "Push now, volle Attacke.", norm: "Normales Tempo, Ziel-Delta halten.", save: "Reifen schonen, Lift-and-Coast in die Bremszonen." }[value]
      : a === "risk" ? { high: "Freie Fahrt im Zweikampf, geh rein.", norm: "Sauber kämpfen.", low: "Keine Risiken, wir brauchen die Punkte." }[value]
        : { push: "Wir geben mehr Motorleistung frei. Achtet auf den Benzinverbrauch.", norm: "Motor auf ausgewogene Leistung.", save: "Motor auf Sparmodus. Weniger Verbrauch, Tempo im Blick behalten." }[value];
    tmTeamRadio(c, message);
  } else if (a === "tyre" && o && TMRT.sets[code] && TMRT.sets[code][value] > 0) {
    o.boxTyre = value; o.nextTyre = value;
    tmFeed(`${code}: Boxenreifen auf ${TYN[value]} gesetzt.`, "team");
  } else return;
  tmPanel(true);
}
function tmPanelClick(e) {
  const b = e.target.closest("button"); if (!b || !S) return; const a = b.dataset.a, code = b.dataset.c, o = code && TMRT.ord[code], c = code && tmCarOf(code);
  if (a === "dispatch") {
    const pref = TMRT.runPrefs && TMRT.runPrefs[code] || { tyre: S.type === "q" ? "S" : "M", laps: 1 }, tyre = tmFreeSet(code, pref.tyre);
    if (!TMRT.on || !c || S.type === "race" || S.chequered || S.ended || S.flag.mode === "red" || c.mode !== "garage" || c.pit || c.retired || c.dsq || c.noStart || !Object.values(TMRT.sets[code] || {}).some(n => n > 0) || S.clock < LAPT * 1.35) return;
    c.nextOut = S.dur - S.clock; c.safe = false;
    tmTeamRadio(c, `Freigabe erteilt: ${TYN[tyre]} für ${pref.laps} schnelle Runde${pref.laps === 1 ? "" : "n"}${S.type === "fp" && pref.laps >= 4 ? " (Long Run)" : ""}.`);
    tmFeed(`${code} manuell freigegeben: ${TYN[tyre]}, ${pref.laps} Runde(n).`, "team");
  }
  else if (a === "garage") {
    if (!TMRT.on || !c || S.type === "race" || S.chequered || S.ended || c.mode !== "push" || c.pit || c.wantPit || c.retired || c.dsq) return;
    toIn(c);
    tmTeamRadio(c, "Box, Box. Komm in dieser Runde rein.");
    tmFeed(`${code} wird manuell zurück an die Box beordert.`, "team");
  }
  else if (a === "runTyre" || a === "runLaps") {
    if (!TMRT.on || !c || S.type === "race" || c.mode !== "garage" || c.pit) return;
    const p = TMRT.runPrefs[code] || (TMRT.runPrefs[code] = { tyre: S.type === "q" ? "S" : "M", laps: 1 });
    if (a === "runTyre") {
      const choices = ["S", "M", "H", "I", "W"].filter(t => (TMRT.sets[code] || {})[t] > 0);
      if (!choices.length) return;
      const i = choices.indexOf(p.tyre); p.tyre = choices[(i + 1) % choices.length];
      tmFeed(`${code}: nächster Einsatz auf ${TYN[p.tyre]}.`, "team");
    } else {
      const choices = S.type === "q" ? [1, 2] : [1, 2, 4, 6], i = choices.indexOf(+p.laps);
      p.laps = choices[(i + 1) % choices.length];
      tmFeed(`${code}: ${p.laps} schnelle Runde(n) geplant${S.type === "fp" && p.laps >= 4 ? " (Long Run)" : ""}.`, "team");
    }
    if (TM.wk) { TM.wk.runPrefs = JSON.parse(JSON.stringify(TMRT.runPrefs)); TM.wk.sets = JSON.parse(JSON.stringify(TMRT.sets)); tmSave(); }
  }
  else if (a === "power") { if (!o) return; o.power = b.dataset.v; if (c) tmTeamRadio(c, { push: "Wir geben mehr Motorleistung frei. Achtet auf den Benzinverbrauch.", norm: "Motor auf ausgewogene Leistung.", save: "Motor auf Sparmodus. Weniger Verbrauch, Tempo im Blick behalten." }[o.power]); }
  else if (a === "mt") { const r = $("tmRace"); if (r) r.dataset.mt = b.dataset.v; return; }
  else if (a === "pace" || a === "risk") { if (!o) return; o[a] = b.dataset.v; tmApplyRisk(); if (c) tmTeamRadio(c, a === "pace" ? { push: "Push now, volle Attacke.", norm: "Normales Tempo, Ziel-Delta halten.", save: "Reifen schonen, Lift-and-Coast in die Bremszonen." }[o.pace] : { high: "Freie Fahrt im Zweikampf, geh rein.", norm: "Sauber kämpfen.", low: "Keine Risiken, wir brauchen die Punkte." }[o.risk]); }
  else if (a === "tyre") { o.boxTyre = b.dataset.v; o.nextTyre = b.dataset.v; }
  else if (a === "box") { o.box = !o.box; if (!o.boxTyre) o.boxTyre = tmFreeSet(code, c && c.tyre === "M" ? "H" : "M"); o.nextTyre = o.boxTyre; tmFeed(o.box ? `${code}: Box-Anforderung gesetzt (${TYN[o.boxTyre]})` : `${code}: Box-Anforderung zurückgenommen`, "team"); }
  else if (a === "stay") { const lap = c ? Math.floor(c.s / L) + 1 : 0; o.stayOut = lap + 3; if (c && c.plan[0]) c.plan[0].lap = Math.max(c.plan[0].lap, lap + 3); if (c) tmTeamRadio(c, "Bleib draußen, wir verlängern den Stint."); }
  else if (a === "order") { TMRT.team.order = b.dataset.v; tmFeed(`Teamorder: ${{ free: "frei fahren", hold: "Positionen halten", swap: "Plätze tauschen" }[b.dataset.v]}`, "team"); if (b.dataset.v === "hold") S.cars.filter(tmMine).forEach(x => tmTeamRadio(x, "Positionen halten. Kein Angriff auf den Teamkollegen.")); }
  else if (a === "stmt") { TMRT.stmt[+b.dataset.i] = b.dataset.v; tmFeed(`Stellungnahme an die Rennleitung übermittelt (${b.dataset.v === "accept" ? "keine Einwände" : "kein Verschulden"}).`, "team"); }
  else if (a === "report") { const inc = S.incidents.find(i => i.id === +b.dataset.i); if (inc) { inc.tmReported = true; tmFeed("Vorfall bei der Rennleitung gemeldet.", "team"); } }
  else if (a === "protest") { const inc = S.incidents.find(i => i.id === +b.dataset.i); if (inc && inc.status === "done") { inc.tmProt = true; inc.status = "open"; inc.protest = TM.teamName; inc.tmWait = 0; TMRT.weekendCost += 0.05; tmFeed("Protest eingelegt – Neuprüfung mit Telemetrie.", "team"); } }
  else if (a === "ff") TMRT.ff = !TMRT.ff;
  else if (a === "abort") { if (Date.now() - TMRT.abortSure < 4000) { tmAbortWeekend(); return; } TMRT.abortSure = Date.now(); }
  tmPanel();
}
function tmEndRaceMode() { TMRT.on = false; TMRT.ff = false; document.body.classList.remove("tm-race"); const p = $("tmPanel"); if (p && p.remove) p.remove(); tmRaceUnmount(); tmRestoreBase(); S = null; }

/* ============ Rennansicht des Teamchefs ============
   Eigener Vollbild-Rahmen: die echten Race-Control-Monitore (Weltregie cvFeed, CCTV cvCctv, Streckenkarte cvAll) werden nur umgehängt,
   gezeichnet wird weiter von f.js. Rennleiter-Bedienelemente bleiben unsichtbar. */
function tmRaceMount() {
  if ($("tmRace") && $("tmRace").isConnected) return;
  tmCss(); const r = document.createElement("div"); r.id = "tmRace";
  r.innerHTML = `<div class="tr-top"><div class="tr-brand"><b>Gridline</b><span>Team Manager</span></div><div class="tr-team" id="trTeam"></div><div class="tr-sess" id="trSess"></div>
      <div class="tr-flag" id="trFlag"></div><div class="tr-wx" id="trWx"></div><span class="tr-sp"></span>
      <div class="tr-speed" id="trSpeed">${[0, 1, 2, 4, 8, 16, 50].map(n => `<button data-sp="${n}">${n ? n + "×" : "❚❚"}</button>`).join("")}</div>
      <button class="tr-btn" data-a="ff" id="trFF">⏩</button><button class="tr-btn" id="trMenu">Menü</button></div>
    <div class="tr-main"><aside class="tr-tower"><div class="tr-h">Zeitnahme</div><div id="trTower"></div></aside>
      <section class="tr-stage" id="trStage"><div class="tr-cams" id="trCams"></div></section>
      <aside class="tr-side" id="tmRaceSide"></aside></div>
    <div class="tr-mtabs"><button data-mtab="drv" class="on">Fahrer</button><button data-mtab="tower">Zeitnahme</button><button data-mtab="feed">Funk</button></div>
    <div class="tr-ticker"><b>Race Control</b><span id="trTick">–</span></div>`;
  r.dataset.mt = "drv";
  document.body.appendChild(r);
  const feed = $("cvFeed"), cctv = $("cvCctv"), map = $("cvAll"), st = r.querySelector("#trStage");
  TMRT.moved = [];
  for (const [cv, cls] of [[feed, "tr-feed"], [cctv, "tr-cctv"], [map, "tr-map"]]) { const mon = cv && cv.closest ? cv.closest(".mon") : null; if (!mon) continue;
    TMRT.moved.push({ el: mon, parent: mon.parentNode, next: mon.nextSibling }); mon.classList.add(cls); st.appendChild(mon); }
  r.onclick = e => {
    const sp = e.target.closest("[data-sp]"); if (sp) { setSpeed(+sp.dataset.sp); tmRaceUpdate(); return; }
    const row = e.target.closest("[data-car]"); if (row && S) { const c = S.cars[+row.dataset.car]; if (c) { focusCar(c); tmRaceUpdate(); } return; }
    const cam = e.target.closest("[data-cam]"); if (cam && S) { if (cam.dataset.cam === "auto") { UI.feedAuto = true; const fa = $("feedAuto"); if (fa) fa.classList.add("on"); } else { const c = tmCarOf(cam.dataset.cam); if (c) focusCar(c); } tmRaceUpdate(); return; }
    const mt = e.target.closest("[data-mtab]"); if (mt) { r.dataset.mt = mt.dataset.mtab; r.querySelectorAll("[data-mtab]").forEach(x => x.classList.toggle("on", x === mt)); return; }
    if (e.target.closest("#trMenu")) { menuPause(); return; }
    if (e.target.closest("#trFF")) { TMRT.ff = !TMRT.ff; tmRaceUpdate(); return; }
  };
}
function tmRaceUnmount() {
  for (const m of TMRT.moved || []) { m.el.classList.remove("tr-feed", "tr-cctv", "tr-map"); if (m.parent) m.parent.insertBefore(m.el, m.next && m.next.parentNode === m.parent ? m.next : null); }
  TMRT.moved = []; const r = $("tmRace"); if (r && r.remove) r.remove();
}
function tmRaceUpdate() {
  const r = $("tmRace"); if (!r || !S || !TMRT.on) return;
  const race = S.type === "race", ev = TM.cal[TM.round], tc = TEAMS[TM.team].color; r.style.setProperty("--tc", tc);
  const order = race ? S.cars.filter(c => !c.removed || c.retired).slice().sort((a, b) => (b.finished - a.finished) || ((a.retired || a.dsq) - (b.retired || b.dsq)) || b.s - a.s) : timedOrder();
  const lead = order[0], lapLen = L / Math.max(1, LAPT);
  const lapNow = race ? Math.min(S.laps, Math.max(1, Math.floor((lead ? lead.s : 0) / L) + 1)) : 0;
  $("trTeam").innerHTML = `<i></i>${esc(TM.teamName)}`;
  $("trSess").innerHTML = `<small>${esc(S.name)} · ${esc(TRACK.name)}</small><b>${race ? (S.phase === "racing" || S.chequered ? `Runde ${lapNow}<em>/${S.laps}</em>` : { pre: "Startaufstellung", form: "Formationsrunde", gridwait: "Startaufstellung", lights: "Start" }[S.phase] || "Start") : (($("clock") && $("clock").textContent) || fmtClock(S.clock))}</b>`;
  const fm = S.chequered ? ["chq", "Zielflagge"] : S.flag.mode === "red" ? ["red", "Rote Flagge"] : S.flag.mode === "sc" ? ["sc", "Safety Car"] : S.flag.mode === "vsc" ? ["sc", "VSC"] : S.sec.some(x => x > 0) ? ["yel", "Gelb Sektor " + (S.sec.findIndex(x => x > 0) + 1)] : ["grn", "Grün"];
  $("trFlag").className = "tr-flag " + fm[0]; $("trFlag").textContent = fm[1];
  const wet = S.wx ? S.wx.wet || 0 : 0, rain = S.wx ? S.wx.rain || 0 : 0;
  $("trWx").innerHTML = `${rain > 0.05 ? "🌧" : wet > 0.1 ? "💧" : "☀"} <span>${rain > 0.05 ? "Regen" : wet > 0.1 ? "nass" : "trocken"}${S.wx && S.wx.eta < 600 && rain < 0.05 ? " · Regen in ~" + Math.ceil(S.wx.eta / 60) + " Min." : ""}</span>`;
  r.querySelectorAll("[data-sp]").forEach(b => b.classList.toggle("on", +b.dataset.sp === UI.speed));
  $("trFF").classList.toggle("on", !!TMRT.ff); $("trFF").textContent = TMRT.ff ? "⏩ läuft" : "⏩ Vorspulen";
  const bestOf = c => bestLap(c), best0 = !race && lead ? bestOf(lead) : null;
  $("trTower").innerHTML = order.map((c, i) => { const mine = tmMine(c), out = c.retired || c.dsq || c.noStart;
    let gap = "";
    if (race) { if (out) gap = c.dsq ? "DSQ" : "DNF"; else if (i === 0) gap = c.finished ? "Ziel" : "Führung"; else { const d = lead.s - c.s; gap = d > L ? "+" + Math.floor(d / L) + " Rd." : "+" + (d / lapLen).toFixed(1); } }
    else { const b = bestOf(c); gap = b == null ? (c.mode === "garage" ? "Box" : "–") : i === 0 ? fmtLap(b * TSCALE) : "+" + ((b - best0) * TSCALE).toFixed(3); }
    const pit = c.pit || c.mode === "garage" && race ? "<em>BOX</em>" : "";
    return `<div class="tr-row${mine ? " mine" : ""}${out ? " out" : ""}${UI.sel === c.i && !UI.feedAuto ? " cam" : ""}" data-car="${c.i}" style="--c:${c.drv.color}"><span class="p">${out && race ? "–" : i + 1}</span><i></i><b>${esc(c.drv.code)}</b>${pit}<span class="g">${gap}</span><span class="ty t${c.tyre}">${c.tyre}</span></div>`; }).join("");
  const mine = S.cars.filter(tmMine);
  $("trCams").innerHTML = `<button data-cam="auto" class="${UI.feedAuto ? "on" : ""}">Weltregie</button>${mine.map(c => `<button data-cam="${tmCode(c)}" class="${!UI.feedAuto && UI.sel === c.i ? "on" : ""}" style="--c:${c.drv.color}">📷 ${esc(c.drv.code)}</button>`).join("")}`;
  const lg = $("log"), fe = lg && lg.firstElementChild, first = fe ? Array.from(fe.childNodes).map(n => n.textContent.trim()).filter(Boolean).join(" · ") : ""; $("trTick").textContent = first || "Keine Meldungen.";
}
function tmAbortWeekend() {
  const ev = TM.cal[TM.round]; tmEndRaceMode(); TM.wk = null;
  tmBook("Logistik", `Abgebrochenes Wochenende ${TRACKS[ev.track].name} (Logistik)`, -0.8);
  tmLog(`Wochenende in ${TRACKS[ev.track].name} abgebrochen – kann neu gestartet werden.`, "bad"); tmSave(); tmHub("home");
}
function tmSprintDone() {
  const cl = W.results; TMRT.sprintPts = {};
  cl.forEach((c, i) => { if (c.finished && !c.dsq && i < SPR_TAB.length) { const p = SPR_TAB[i]; TMRT.sprintPts[tmCode(c)] = p; TM.pts.d[tmCode(c)] = (TM.pts.d[tmCode(c)] || 0) + p; TM.pts.t[c.drv.team] = (TM.pts.t[c.drv.team] || 0) + p; } });
  const own = cl.map((c, i) => ({ c, i })).filter(x => tmMine(x.c)).map(x => `${tmCode(x.c)} P${x.i + 1}`).join(", ");
  tmFeed(`Sprint beendet: ${own}`, "flag");
  const m = $("modal"); m.className = "modal"; m.innerHTML = `<h2>Sprint beendet</h2><p>${esc(own)} · Punkte: ${Object.entries(TMRT.sprintPts).filter(([k]) => TMRT.lineup.includes(k)).map(([k, v]) => k + " " + v).join(", ") || "keine"}</p><button class="big go" id="tmSprNx">Weiter zum Grand-Prix-Teil</button>`;
  $("overlay").classList.add("show"); $("tmSprNx").onclick = () => { $("overlay").classList.remove("show"); nextSession(); };
}

/* ---------- Ergebnis verbuchen ---------- */
function tmRaceDone() {
  const cl = W.results, ev = TM.cal[TM.round], frac = !S.aborted ? 1 : (S.leader ? S.leader.s / L : 0) / S.laps, fac = frac >= 0.75 || !S.aborted ? 1 : frac >= 0.25 ? 0.5 : 0;
  const rows = [], own = [];
  cl.forEach((c, i) => { const ok = c.finished && !c.dsq, pos = ok ? i + 1 : null, p = ok && i < PTS_TAB.length ? PTS_TAB[i] * fac : 0;
    if (p) { TM.pts.d[tmCode(c)] = (TM.pts.d[tmCode(c)] || 0) + p; TM.pts.t[c.drv.team] = (TM.pts.t[c.drv.team] || 0) + p; }
    rows.push({ code: tmCode(c), team: c.drv.team, pos, pts: p, stops: c.stops, pen: c.penTot, dnf: !ok, mech: !!c.tmMech, crash: !!(c.crash && !c.tmMech), dsq: !!c.dsq });
    if (c.drv.team === TM.team) own.push({ code: tmCode(c), pos, pts: p + ((TMRT.sprintPts || {})[tmCode(c)] || 0), grid: TMRT.startPos[tmCode(c)], dnf: !ok, mech: !!c.tmMech, crash: !!(c.crash && !c.tmMech), dmg: c.dmg, pen: c.penTot, stops: c.stops, dsq: !!c.dsq }); });
  /* Finanzen */
  const fin = []; const push = (cat, label, amt) => { tmBook(cat, label, amt); fin.push([cat, label, amt]); };
  tmWeekendCosts(ev).forEach(l => push(l[0], l[1], l[2]));
  const ptsW = own.reduce((s, o) => s + o.pts, 0);
  if (ptsW) push("Preisgeld", `Punkteprämie (${ptsW} Pkt.)`, ptsW * 0.12);
  for (const o of own) { const k = TM.contracts[o.code]; if (!k) continue;
    if (k.ptsB && o.pts) push("Boni", `Punktebonus ${tmDrv(o.code).name}`, -k.ptsB * o.pts);
    if (k.winB && o.pos === 1) push("Boni", `Siegprämie ${tmDrv(o.code).name}`, -k.winB);
    if (o.crash) push("Reparaturen", `Unfallschaden ${o.code}`, -rand(0.6, 1.4));
    else if (o.dmg) push("Reparaturen", `Teileschaden ${o.code}`, -0.3);
    if (o.mech) push("Reparaturen", `Defekt-Analyse ${o.code}`, -0.25);
    if (o.dsq) push("Strafen", `Technischer Verstoß ${o.code}`, -0.1); }
  if (TMRT.weekendCost) push("Strafen", "Protestgebühren", -TMRT.weekendCost);
  TMRT.weekendCost = 0;
  /* Ruf, Moral, Entwicklung der Fahrer */
  const rank = tmPaceRank(), expPos = rank * 2 - 0.5, notes = [];
  const [a, b] = own; for (const o of own) { const d = tmDrv(o.code); d.starts++; if (o.pos === 1) d.wins++; if (o.pos && o.pos <= 3) d.podiums++; d.pts += o.pts;
    let dm = 0; const mate = own.find(x => x !== o);
    if (mate) dm += (o.pos || 99) < (mate.pos || 99) ? 3 : -2; if (o.pts) dm += 2; if (o.mech) dm -= 3; if (o.pos && o.pos <= 3) dm += 4;
    if (TMRT.holdLog[o.code] > 8) { dm -= 6; notes.push(`${d.name} ist unzufrieden mit der Teamorder „Position halten“.`); }
    if (TMRT.swapped === o.code) { dm -= 8; notes.push(`${d.name} musste den Platz an den Teamkollegen abgeben.`); }
    d.morale = clamp(d.morale + dm, 5, 100); }
  for (const code of TM.org.race) if (!TMRT.lineup.includes(code) && !TMRT.banned.includes(code) && tmDrv(code).inj <= 0) { tmDrv(code).morale = clamp(tmDrv(code).morale - 10, 5, 100); notes.push(`${tmDrv(code).name} wurde aus dem Cockpit genommen und ist verärgert.`); }
  const bestPos = Math.min(...own.map(o => o.pos || 30));
  const repD = clamp((expPos - bestPos) / 3, -3, 4) - own.filter(o => o.crash).length * 0.5 - (own.some(o => o.pen >= 10) ? 0.5 : 0);
  TM.rep = clamp(Math.round((TM.rep + repD) * 10) / 10, 0, 100);
  for (const o of own) if (o.crash && Math.random() < 0.12) { const d = tmDrv(o.code); d.inj = irand(1, 2); notes.push(`${d.name} ist nach dem Unfall angeschlagen und fällt ${d.inj} Rennen aus. Der Ersatzfahrer wird gebraucht.`); }
  tmDevelopDrivers(); tmProgressDev(notes); tmAiDevelop();
  TM.drv && Object.values(TM.drv).forEach(d => { if (d.inj > 0 && !own.some(o => o.code === d.code && o.crash)) d.inj--; });
  for (const x of TMRT.scrut || []) if (x.bad) notes.push(`Technische Abnahme: ${tmDrv(x.code).name} disqualifiziert (${x.bad}).`);
  if (TMRT.dishonest) { TM.rep = clamp(TM.rep - TMRT.dishonest * 0.5, 0, 100); notes.push("Die Stewards haben unzutreffende Stellungnahmen deines Teams registriert – Ruf sinkt."); }
  tmLicSync(); tmAiMidseason(notes);
  TM.history.push({ y: TM.year, r: TM.round, track: ev.track, own, top: rows.slice(0, 10), fin, fac, scrut: (TMRT.scrut || []).map(x => x.code + (x.bad ? ":DSQ" : "")) });
  notes.forEach(n => tmLog(n, "flag"));
  tmLog(`${TRACKS[ev.track].name}: ${own.map(o => `${tmDrv(o.code).name} ${o.pos ? "P" + o.pos : "DNF"}`).join(" · ")} · ${ptsW} Punkte`, ptsW ? "good" : "");
  TM.wk = null; TM.round++; for (const k in TM.neg) if (TM.neg[k].lock) TM.neg[k].lock--;
  const resultRound = TM.round - 1;
  tmEndRaceMode(); tmSave(); tmHub("report", resultRound);
}
function tmDevelopDrivers() {
  const coach = TM.staff.coach ? TM.staff.coach.rating : 60;
  for (const code of tmOwnCodes()) { const d = tmDrv(code), role = tmRoleOf(code); if (d.age > 30) continue;
    const g = (d.pot - d.rating) * (role === "academy" ? 0.02 : role === "race" ? 0.012 : 0.009) * (coach / 70) * (d.age <= 21 ? 1.3 : d.age <= 25 ? 1 : 0.5) + (TMRT.fpRan[code] ? (role === "academy" ? 0.25 : 0.08) : 0);
    d.rating = Math.round(Math.min(d.pot, d.rating + Math.max(0, g)) * 10) / 10; }
  for (const code of TM.org.academy) { const d = tmDrv(code); d.jr = d.jr || []; d.jr.push(clamp(Math.round(22 - d.rating / 5 + rand(-5, 5)), 1, 22)); }
}
function tmProgressDev(notes) {
  const td = TM.staff.td ? TM.staff.td.rating : 60;
  for (const p of TM.dev) { p.left--; if (p.left > 0) continue; p.done = true;
    if (Math.random() < 0.72 + td / 400) { TM.car[p.area]++; notes.push(`Entwicklung abgeschlossen: ${TM_AREAS[p.area].n} jetzt Stufe ${TM.car[p.area]}.`); }
    else { tmBook("Entwicklung", `Teilrückerstattung ${TM_AREAS[p.area].n} (Korrelation verfehlt)`, p.cost * 0.3); notes.push(`${TM_AREAS[p.area].n}: Neues Teil korreliert nicht mit dem Windkanal – kein Fortschritt, 30 % der Kosten fließen zurück.`); } }
  TM.dev = TM.dev.filter(p => !p.done);
}
function tmAiMidseason(notes) {
  if (TM.round < 3) return;
  for (const t of TEAM_KEYS) { if (t === TM.team || Math.random() > 0.05) continue; const [a, b] = TM.ai[t], pa = TM.pts.d[a] || 0, pb = TM.pts.d[b] || 0, lo = pa < pb ? a : b, hi = lo === a ? b : a;
    if ((TM.pts.d[hi] || 0) - (TM.pts.d[lo] || 0) < 10 + TM.round || tmDrv(lo).rating >= 88) continue;
    const inn = tmAiReplacement(t); TM.ai[t] = TM.ai[t].map(c => c === lo ? inn : c); notes.push(`${TEAMS[t].name} trennt sich während der Saison von ${tmDrv(lo).name}; ${tmDrv(inn).name} übernimmt.`); }
}
function tmAiDevelop() { for (const t of TEAM_KEYS) if (t !== TM.team) TM.drift[t] = Math.max(-1.2, (TM.drift[t] || 0) - rand(0, 0.032) * (1.25 - BASE_PACE[t] / 5)); }

/* ---------- Saisonende ---------- */
function tmStandings() {
  const t = TEAM_KEYS.map(k => ({ k, p: TM.pts.t[k] || 0 })).sort((a, b) => b.p - a.p);
  const d = Object.entries(TM.pts.d).map(([c, p]) => ({ c, p })).sort((a, b) => b.p - a.p);
  return { t, d };
}
function tmSeasonEnd() {
  const st = tmStandings(), pos = st.t.findIndex(x => x.k === TM.team) + 1, notes = [];
  const over = tmCapUsed() - TM_CAP;
  if (over > 0) { const fine = Math.round(over * 0.5 * 10) / 10; tmBook("Strafen", "Überschreitung der Budgetobergrenze", -fine); TM.rep = clamp(TM.rep - Math.min(10, over), 0, 100); TM.capPen = Math.min(3, Math.ceil(over / 5)); notes.push(`Budgetobergrenze um ${tmM(over)} überschritten: Strafe ${tmM(fine)}, Ruf sinkt, ${TM.capPen} Rennen weniger Windkanalzeit (Entwicklung dauert länger).`); }
  else TM.capPen = 0;
  const prize = Math.round((12 - pos) * 4.5 * 10) / 10; tmBook("Preisgeld", `Konstrukteurs-WM P${pos}`, prize); notes.push(`Konstrukteurs-WM: P${pos} – Preisgeld ${tmM(prize)}.`);
  for (const s of TM.sponsors) { const g = tmGoalProgress(s.goal);
    if (g.ok) { tmBook("Sponsoren", `Erfolgsbonus ${s.name}`, s.bonus); notes.push(`${s.name}: Ziel erreicht (${tmGoalText(s.goal)}) – Bonus ${tmM(s.bonus)}.`); TM.rep = clamp(TM.rep + 1, 0, 100); }
    else { notes.push(`${s.name}: Ziel verfehlt (${tmGoalText(s.goal)}, ${g.txt}).`); TM.rep = clamp(TM.rep - 2, 0, 100); if (s.until > TM.year && Math.random() < 0.5) { s.until = TM.year; notes.push(`${s.name} kündigt den Vertrag vorzeitig.`); } } }
  TM.seasons.push({ y: TM.year, pos, pts: TM.pts.t[TM.team] || 0, champ: st.d[0] ? st.d[0].c : null, champT: st.t[0].k });
  const nextY = TM.year + 1;
  TM.sponsors = TM.sponsors.filter(s => s.until >= nextY);
  /* Verträge laufen aus */
  for (const code of tmOwnCodes()) { const k = TM.contracts[code]; if (k && k.end < nextY) { notes.push(`Vertrag von ${tmDrv(code).name} (${TM_ROLE[k.role]}) ist ausgelaufen.`); tmRelease(code, true); } }
  /* Alterung */
  for (const d of Object.values(TM.drv)) { d.age++; if (d.age >= 33) d.rating = Math.round((d.rating - rand(0.5, 2)) * 10) / 10; d.morale = Math.round((d.morale + 65) / 2); }
  /* KI-Teams: auslaufende Verträge per Zufall erneuern oder ersetzen */
  const taken = new Set([...tmOwnCodes(), ...TEAM_KEYS.flatMap(t => TM.ai[t] || [])]);
  for (const t of TEAM_KEYS) if (t !== TM.team) TM.ai[t] = TM.ai[t].map(code => { const d = tmDrv(code);
    if (d.age >= 38 || (Math.random() < 0.12 && d.rating < 85)) { const inn = Object.keys(DB).filter(c => !taken.has(c) && tmDrv(c).age >= 18 && tmDrv(c).age < 36).sort((a, b) => tmDrv(b).rating - tmDrv(a).rating)[irand(0, 4)];
      if (inn) { taken.add(inn); notes.push(`${TEAMS[t].name}: ${tmDrv(inn).name} ersetzt ${d.name}.`); return inn; } } return code; });
  TM.drift = Object.fromEntries(TEAM_KEYS.map(t => [t, (TM.drift[t] || 0) * 0.5]));
  TM.car.aero = Math.max(0, TM.car.aero - 1); notes.push("Neue Aero-Regeln: Aerodynamik verliert eine Stufe, die KI-Teams die Hälfte ihres Vorsprungs.");
  TM.year = nextY; TM.season++; TM.round = 0; TM.pts = { d: {}, t: {} }; TM.strat.lineup = null;
  tmRefreshMarkets(); notes.forEach(n => tmLog(n, "flag")); tmSave();
  return notes;
}
function tmRelease(code, expired) {
  const o = TM.org; o.race = o.race.filter(c => c !== code); if (o.reserve === code) o.reserve = null; if (o.third === code) o.third = null; o.academy = o.academy.filter(c => c !== code);
  delete TM.contracts[code];
  /* frei gewordenes Stammcockpit sofort sicherstellen: Ersatzfahrer rückt nach */
  while (o.race.length < 2) { const s = o.reserve || o.third; if (!s) break; if (o.reserve === s) o.reserve = null; else o.third = null; o.race.push(s); TM.contracts[s].role = "race"; tmLog(`${tmDrv(s).name} rückt ins Stammcockpit auf.`, "good"); }
}

/* ---------- Verhandlungen ---------- */
function tmPref(code) {
  const d = tmDrv(code), wantsRace = d.rating >= 66 && d.age >= 18, years = d.age <= 24 ? 3 : d.age >= 33 ? 1 : 2;
  return { ask: tmAsk(code), wantsRace, years, fee: tmAiTeamOf(code) ? Math.round(Math.min(40, (Number((DB[code] || {}).releaseFee) || 2e6) / 1e6 * 0.4) * 10) / 10 : 0 };
}
function tmEvaluate(code, offer) {
  const d = tmDrv(code), p = tmPref(code), n = TM.cal.length, expPts = Math.max(1, (12 - tmPaceRank()) * 1.6 * n / 10);
  const perYear = offer.salary + offer.ptsB * expPts + offer.winB * (tmPaceRank() <= 2 ? 1.5 : 0.1) + (offer.sign || 0) / Math.max(1, offer.years);
  let ratio = perYear / Math.max(0.05, p.ask);
  if (p.wantsRace && offer.role !== "race") ratio *= offer.role === "reserve" ? 0.55 : 0.4;
  if (!p.wantsRace && offer.role === "race") ratio *= 1.15;
  ratio *= 1 - Math.abs(offer.years - p.years) * 0.06; ratio *= 0.85 + TM.rep / 330 + (12 - tmPaceRank()) / 110;
  return { ratio, p };
}
function tmNegotiate(code, offer) {
  const neg = TM.neg[code] = TM.neg[code] || { patience: 3, lock: 0, log: [] };
  if (neg.lock > 0) return { st: "locked", text: `${tmDrv(code).name} spricht erst nach dem nächsten Rennen wieder mit dir.` };
  const { ratio, p } = tmEvaluate(code, offer);
  if (ratio >= 1) return { st: "accept", text: `${tmDrv(code).name} akzeptiert das Angebot.` };
  neg.patience--;
  if (neg.patience <= 0 || ratio < 0.55) { neg.lock = 2; neg.patience = 3; return { st: "reject", text: `${tmDrv(code).name} bricht die Gespräche ab${ratio < 0.55 ? " – das Angebot ist weit entfernt von seinen Vorstellungen" : ""}. Neue Gespräche in 2 Rennen.` }; }
  const counter = { salary: Math.round(Math.max(offer.salary, p.ask * (1.02 + (1 - ratio) * 0.25)) * 100) / 100, years: p.years, role: p.wantsRace ? "race" : offer.role, ptsB: offer.ptsB, winB: offer.winB, sign: offer.sign };
  neg.counter = counter;
  return { st: "counter", counter, text: `Gegenangebot: ${tmM(counter.salary)}/Jahr, ${counter.years} Jahr(e), Rolle ${TM_ROLE[counter.role]}. Geduld: ${neg.patience}.` };
}
function tmSign(code, offer, seat) {
  const from = tmAiTeamOf(code), fee = from ? tmPref(code).fee : 0, cost = fee + (offer.sign || 0), was = tmRoleOf(code), o = TM.org;
  if (TM.money - cost < -20) return "Nicht genug Budget (Kreditrahmen 20 Mio. $).";
  const raceOthers = o.race.filter(c => c !== code);
  if (offer.role === "race" && raceOthers.length >= 2 && !(seat && raceOthers.includes(seat))) return "Kein freies Stammcockpit – wähle, wen der Neue ersetzt.";
  if (offer.role === "academy" && o.academy.filter(c => c !== code).length >= 4) return "Die Akademie ist voll (max. 4 Plätze).";
  if (was) { o.race = o.race.filter(c => c !== code); if (o.reserve === code) o.reserve = null; if (o.third === code) o.third = null; o.academy = o.academy.filter(c => c !== code); }
  if (offer.role === "race" && o.race.length >= 2 && seat) { const k = TM.contracts[seat]; o.race = o.race.filter(c => c !== seat);
    if (!o.reserve) { o.reserve = seat; k.role = "reserve"; } else if (!o.third) { o.third = seat; k.role = "third"; } else { tmLog(`${tmDrv(seat).name} wird freigestellt (Abfindung).`, "flag"); tmPayout(seat); delete TM.contracts[seat]; }
    tmDrv(seat).morale = clamp(tmDrv(seat).morale - 20, 5, 100); }
  if (offer.role === "reserve" && o.reserve) tmDemote(o.reserve);
  if (offer.role === "third" && o.third) { tmPayout(o.third); tmRelease(o.third); }
  if (from) { TM.ai[from] = TM.ai[from].map(c => c === code ? tmAiReplacement(from) : c); tmBook("Transfer", `Ablöse an ${TEAMS[from].name} für ${tmDrv(code).name}`, -fee); }
  if (offer.sign) tmBook("Transfer", `Handgeld ${tmDrv(code).name}`, -offer.sign);
  TM.contracts[code] = { role: offer.role, salary: offer.salary, end: TM.year + offer.years - 1 + (TM.round >= TM.cal.length ? 1 : 0), winB: offer.winB || 0, ptsB: offer.ptsB || 0 };
  if (offer.role === "race") o.race.push(code); else if (offer.role === "reserve") o.reserve = code; else if (offer.role === "third") o.third = code; else o.academy.push(code);
  if (was === "race" && offer.role !== "race") tmRelease("__none__");
  TM.strat.lineup = null; tmDrv(code).morale = clamp(tmDrv(code).morale + 10, 5, 100); delete TM.neg[code];
  tmLog(`${tmDrv(code).name} unterschreibt als ${TM_ROLE[offer.role]} bis ${TM.contracts[code].end} (${tmM(offer.salary)}/Jahr).`, "good"); tmSave(); return null;
}
function tmPayout(code) { const k = TM.contracts[code]; if (!k) return; const yrs = Math.max(0, k.end - TM.year) + (1 - TM.round / Math.max(1, TM.cal.length)); tmBook("Transfer", `Abfindung ${tmDrv(code).name}`, -Math.round(k.salary * yrs * 0.5 * 100) / 100); }
function tmDemote(code) { if (TM.org.third) { tmPayout(TM.org.third); tmRelease(TM.org.third); } TM.org.reserve = null; TM.org.third = code; TM.contracts[code].role = "third"; }
function tmAiReplacement(t) { const taken = new Set([...tmOwnCodes(), ...TEAM_KEYS.flatMap(x => TM.ai[x] || [])]); const c = Object.keys(DB).filter(x => !taken.has(x) && tmDrv(x).age >= 18).sort((a, b) => tmDrv(b).rating - tmDrv(a).rating)[irand(0, 3)]; tmLog(`${TEAMS[t].name} verpflichtet ${tmDrv(c).name} als Ersatz.`); return c; }

/* ============ Oberfläche: Teamchef-Büro ============ */
function tmCss() {
  if ($("tmCss") && $("tmCss").isConnected) return; const s = document.createElement("style"); s.id = "tmCss"; s.textContent = `
#tmHub{--tc:#e10600;--tm-bg:#05070a;--tm-surface:rgba(14,18,24,.86);--tm-raised:#18202a;--tm-line:rgba(255,255,255,.08);--tm-muted:#7f8a99;position:fixed;inset:0;z-index:40;background:#05070a;color:#e9eef4;display:none;overflow:hidden;font:14px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
#tmHub.show{display:block}
#tmHub:before{content:"";position:fixed;inset:0;pointer-events:none;background:radial-gradient(1100px 520px at 85% -10%,color-mix(in srgb,var(--tc) 22%,transparent),transparent 65%),repeating-linear-gradient(115deg,rgba(255,255,255,.012) 0 2px,transparent 2px 22px)}
#tmHub .tm-shell{position:relative;display:grid;grid-template-columns:250px 1fr;height:100%}
#tmHub .tm-side{background:linear-gradient(180deg,rgba(8,10,14,.97),rgba(4,6,9,.99));border-right:1px solid var(--tm-line);display:flex;flex-direction:column;overflow:auto;scrollbar-width:none}
#tmHub .tm-brand{padding:24px 22px 18px}#tmHub .tm-brand b{display:block;font-weight:900;font-style:italic;text-transform:uppercase;font-size:26px;line-height:.9;letter-spacing:.01em}#tmHub .tm-brand b span{color:#e10600;display:block}
#tmHub .tm-brand small{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:10px;letter-spacing:.38em;text-transform:uppercase;color:#8a95a5}#tmHub .tm-brand small:before{content:"";width:26px;height:3px;background:#e10600}
#tmHub .tm-teamtag{margin:0 14px 14px;padding:12px 14px;background:linear-gradient(90deg,color-mix(in srgb,var(--tc) 30%,transparent),rgba(255,255,255,.02));border-left:4px solid var(--tc);clip-path:polygon(0 0,100% 0,94% 100%,0 100%)}
#tmHub .tm-teamtag b{display:block;font-weight:900;font-style:italic;text-transform:uppercase;font-size:17px;letter-spacing:.02em}#tmHub .tm-teamtag span{font-size:11px;color:#b5bfcb;letter-spacing:.08em}
#tmHub nav{display:flex;flex-direction:column;gap:1px;padding:4px 0 16px}
#tmHub nav button{all:unset;cursor:pointer;position:relative;display:flex;align-items:center;gap:12px;padding:10px 22px;font-weight:800;font-style:italic;text-transform:uppercase;font-size:13.5px;letter-spacing:.05em;color:#aeb8c5;transition:all .15s}
#tmHub nav button i{font-style:normal;font-size:10px;font-weight:700;color:#4f5967;width:16px;letter-spacing:0}
#tmHub nav button:before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#e10600;transform:scaleY(0);transition:transform .15s}
#tmHub nav button:hover{color:#fff;background:rgba(255,255,255,.035)}
#tmHub nav button.on{color:#fff;background:linear-gradient(90deg,rgba(225,6,0,.3),rgba(225,6,0,.03) 85%,transparent);padding-left:28px}#tmHub nav button.on:before{transform:scaleY(1)}#tmHub nav button.on i{color:#ff6b63}
#tmHub nav button:focus-visible{outline:2px solid #fff;outline-offset:-2px}
#tmHub .tm-side-foot{margin-top:auto;padding:14px 18px 20px;border-top:1px solid var(--tm-line)}
#tmHub .tm-body{overflow:auto;position:relative;scrollbar-color:#3b4552 transparent}
#tmHub .tm-head{position:sticky;top:0;z-index:3;background:linear-gradient(180deg,rgba(5,7,10,.97) 70%,rgba(5,7,10,.86));backdrop-filter:blur(10px);border-bottom:1px solid var(--tm-line);padding:18px clamp(18px,3vw,44px) 14px}
#tmHub .tm-head-row{display:flex;align-items:flex-end;gap:18px;flex-wrap:wrap}
#tmHub .tm-over{font-size:10.5px;letter-spacing:.34em;text-transform:uppercase;color:#8994a3}
#tmHub .tm-title{margin:2px 0 0;font-weight:900;font-style:italic;text-transform:uppercase;font-size:clamp(28px,3.2vw,46px);line-height:.95;letter-spacing:.005em}
#tmHub .tm-title span{color:var(--tc);text-shadow:0 0 30px color-mix(in srgb,var(--tc) 40%,transparent)}
#tmHub .tm-cta{all:unset;cursor:pointer;margin-left:auto;display:flex;flex-direction:column;padding:11px 34px 11px 20px;background:#e10600;color:#fff;font-weight:900;font-style:italic;text-transform:uppercase;letter-spacing:.04em;font-size:15px;clip-path:polygon(0 0,100% 0,92% 100%,0 100%);transition:filter .15s,transform .15s}
#tmHub .tm-cta small{font-size:10px;letter-spacing:.24em;font-weight:700;opacity:.8}#tmHub .tm-cta:hover{filter:brightness(1.15);transform:translateX(2px)}#tmHub .tm-cta:focus-visible{outline:2px solid #fff;outline-offset:3px}
#tmHub .tm-kpi{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin-top:14px}
#tmHub .tm-kpi div{background:var(--tm-surface);border:1px solid var(--tm-line);border-left:3px solid #e10600;padding:8px 12px;font-size:9.5px;letter-spacing:.24em;text-transform:uppercase;color:var(--tm-muted)}
#tmHub .tm-kpi b{display:block;margin-top:2px;color:#fff;font-size:20px;font-weight:900;font-style:italic;letter-spacing:0;text-transform:none;font-variant-numeric:tabular-nums;white-space:nowrap}
#tmHub main{padding:22px clamp(18px,3vw,44px) 56px;max-width:1600px}
#tmHub h2{margin:4px 0 18px;font-weight:900;font-style:italic;text-transform:uppercase;font-size:clamp(22px,2.2vw,30px);letter-spacing:.01em;display:flex;align-items:center;gap:12px}#tmHub h2:before{content:"";width:6px;height:.9em;background:#e10600;transform:skewX(-14deg)}
#tmHub h3{margin:0 0 10px;font-size:10.5px;letter-spacing:.3em;text-transform:uppercase;color:#8d98a8;font-weight:800}
#tmHub h4{margin:12px 0 6px;font-size:10px;letter-spacing:.24em;text-transform:uppercase;color:#7f8a99}
.tm-grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:14px}.tm-grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:14px}
.tm-card{position:relative;background:var(--tm-surface);backdrop-filter:blur(6px);border:1px solid var(--tm-line);border-left:3px solid #39424e;padding:16px 18px;border-radius:3px}
.tm-card.hl{border-left-color:#e10600;background:linear-gradient(100deg,rgba(225,6,0,.13),var(--tm-surface) 55%)}
.tm-card h3+b{font-size:19px;font-weight:900;font-style:italic;text-transform:uppercase;letter-spacing:.01em}
#tmHub table{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}#tmHub td,#tmHub th{padding:8px 10px;border-bottom:1px solid rgba(255,255,255,.05);text-align:left;vertical-align:middle}
#tmHub th{color:var(--tm-muted);font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;font-weight:800;white-space:nowrap}#tmHub tr:hover td{background:rgba(255,255,255,.022)}
#tmHub button.b,.tm-card button{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.14);color:#e9eef4;padding:7px 13px;border-radius:2px;cursor:pointer;margin:2px;font:inherit;font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;transition:all .15s}
#tmHub button.b:hover,.tm-card button:hover{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.3)}
#tmHub button.go{background:#e10600;border-color:#e10600;color:#fff;font-style:italic;clip-path:polygon(0 0,100% 0,94% 100%,0 100%);padding-right:20px}#tmHub button.go:hover{background:#ff1f17;border-color:#ff1f17}
#tmHub button.bad{border-color:rgba(255,90,90,.45);color:#ff9a9a}#tmHub button:disabled{opacity:.35;cursor:default}
#tmHub button:focus-visible,#tmHub input:focus-visible,#tmHub select:focus-visible{outline:2px solid #fff;outline-offset:2px}
#tmHub input,#tmHub select{background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.14);color:#e9eef4;padding:8px 10px;border-radius:2px;font:inherit;font-size:13px}#tmHub input::placeholder{color:#6f7a88}
#tmHub label{color:#c3cbd5;font-size:12.5px}
.tm-pos{color:#2fd27f}.tm-neg{color:#ff6b63}.tm-muted{color:var(--tm-muted);font-size:12px}
.tm-bar{height:4px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:6px;transform:skewX(-20deg)}.tm-bar i{display:block;height:100%;background:linear-gradient(90deg,#e10600,#ff5a3c)}
.tm-teams{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
.tm-team{all:unset;cursor:pointer;position:relative;display:flex;flex-direction:column;gap:2px;padding:14px 16px 16px;background:linear-gradient(135deg,color-mix(in srgb,var(--c) 18%,rgba(14,18,24,.9)),rgba(14,18,24,.9) 70%);border:1px solid var(--tm-line);border-left:4px solid var(--c);overflow:hidden;transition:transform .15s,border-color .15s,box-shadow .15s}
.tm-team img{position:absolute;right:-8px;top:-6px;height:64px;opacity:.18;filter:grayscale(.2)}.tm-team b{font-weight:900;font-style:italic;text-transform:uppercase;font-size:16px;letter-spacing:.02em}.tm-team span{font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:#9aa5b3}
.tm-team i{display:block;height:3px;background:var(--c);margin-top:10px;transform:skewX(-20deg)}.tm-team:hover{transform:translateY(-2px);border-color:rgba(255,255,255,.2)}.tm-team.on{border-color:var(--c);box-shadow:0 0 0 1px var(--c),0 10px 30px color-mix(in srgb,var(--c) 30%,transparent)}.tm-team:focus-visible{outline:2px solid #fff;outline-offset:2px}
#tmRace{--tc:#e10600;position:fixed;inset:0;z-index:9;background:#030508;color:#e9eef4;display:grid;grid-template-rows:auto minmax(0,1fr) auto;font:13px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
body.tm-race{overflow:hidden!important;height:100vh;height:100dvh}body.tm-race .app{display:none!important}body.tm-race #overlay{z-index:20}
#tmRace .tr-top{display:flex;align-items:center;gap:14px;padding:8px 14px;background:linear-gradient(90deg,color-mix(in srgb,var(--tc) 22%,#05070a),#05070a 45%);border-bottom:1px solid rgba(255,255,255,.08);flex-wrap:wrap}
#tmRace .tr-brand b{display:block;font-weight:900;font-style:italic;text-transform:uppercase;font-size:15px;line-height:1}#tmRace .tr-brand span{font-size:9px;letter-spacing:.3em;text-transform:uppercase;color:#e10600;font-weight:800}
#tmRace .tr-team{display:flex;align-items:center;gap:8px;font-weight:900;font-style:italic;text-transform:uppercase;font-size:16px}#tmRace .tr-team i{width:5px;height:22px;background:var(--tc);transform:skewX(-14deg)}
#tmRace .tr-sess small{display:block;font-size:9.5px;letter-spacing:.24em;text-transform:uppercase;color:#8994a3}#tmRace .tr-sess b{font-weight:900;font-style:italic;font-size:22px;line-height:1;text-transform:uppercase;font-variant-numeric:tabular-nums}#tmRace .tr-sess em{font-style:italic;color:#7f8a99;font-size:15px}
#tmRace .tr-flag{padding:5px 12px;font-weight:900;font-style:italic;text-transform:uppercase;letter-spacing:.06em;font-size:12px;clip-path:polygon(6% 0,100% 0,94% 100%,0 100%)}.tr-flag.grn{background:#11a35a}.tr-flag.yel{background:#ffd400;color:#111}.tr-flag.sc{background:#ff8a00;color:#111}.tr-flag.red{background:#e10600}.tr-flag.chq{background:repeating-conic-gradient(#fff 0 25%,#111 0 50%) 0 0/10px 10px;color:#fff;text-shadow:0 0 4px #000}
#tmRace .tr-wx{font-size:12px;color:#b9c3cf}#tmRace .tr-sp{flex:1}
#tmRace .tr-speed{display:flex;border:1px solid rgba(255,255,255,.12)}#tmRace .tr-speed button,#tmRace .tr-btn,#tmRace .tr-cams button{all:unset;cursor:pointer;padding:6px 10px;font-weight:800;font-size:11.5px;color:#c3ccd7;letter-spacing:.03em}#tmRace .tr-speed button+button{border-left:1px solid rgba(255,255,255,.08)}
#tmRace .tr-speed button.on{background:#e10600;color:#fff}#tmRace .tr-btn{border:1px solid rgba(255,255,255,.14);text-transform:uppercase}#tmRace .tr-btn.on{background:#e10600;border-color:#e10600;color:#fff}#tmRace button:focus-visible{outline:2px solid #fff;outline-offset:1px}
#tmRace{height:100vh;height:100dvh;overflow:hidden}
#tmRace .tr-main{display:grid;grid-template-columns:clamp(180px,15vw,230px) minmax(0,1fr);grid-template-rows:minmax(300px,1.25fr) minmax(260px,.75fr);min-height:0;overflow:hidden}
#tmRace .tr-tower{grid-column:1;grid-row:2;display:flex;flex-direction:column;min-height:0;overflow:hidden;border-right:1px solid rgba(255,255,255,.07);background:#05070a}
#tmRace .tr-h{padding:8px 12px 5px;font-size:9.5px;letter-spacing:.3em;text-transform:uppercase;color:#7f8a99;font-weight:800;flex:0 0 auto}
#tmRace #trTower{flex:1;min-height:0;display:flex;flex-direction:column;overflow-y:auto;padding-bottom:4px;scrollbar-width:thin}
#tmRace .tr-row{flex:0 0 23px;min-height:0;max-height:28px;display:grid;grid-template-columns:22px 4px 1fr auto 58px 18px;align-items:center;gap:6px;padding:0 9px;font-size:clamp(10.5px,1.35vh,12.5px);cursor:pointer;border-left:3px solid transparent;font-variant-numeric:tabular-nums;overflow:hidden}
#tmRace .tr-row:hover{background:rgba(255,255,255,.04)}#tmRace .tr-row .p{color:#8994a3;text-align:right;font-weight:700}#tmRace .tr-row i{height:60%;max-height:14px;background:var(--c)}#tmRace .tr-row b{font-weight:800;letter-spacing:.04em}#tmRace .tr-row em{font-style:normal;font-size:9px;font-weight:900;color:#111;background:#ffd400;padding:0 4px}
#tmRace .tr-row .g{text-align:right;color:#aab4c0;font-size:.92em}#tmRace .tr-row.mine{background:linear-gradient(90deg,color-mix(in srgb,var(--tc) 30%,transparent),transparent);border-left-color:var(--tc)}#tmRace .tr-row.mine b{color:#fff}#tmRace .tr-row.out{opacity:.4}#tmRace .tr-row.cam{outline:1px solid rgba(255,255,255,.35);outline-offset:-1px}
#tmRace .ty{width:18px;height:18px;flex:0 0 auto;border-radius:50%;display:grid;place-items:center;font-size:9.5px;font-weight:900;border:2px solid #888;box-sizing:border-box}.ty.tS{border-color:#e10600;color:#ff5b52}.ty.tM{border-color:#ffd400;color:#ffd400}.ty.tH{border-color:#eee;color:#eee}.ty.tI{border-color:#21c46b;color:#21c46b}.ty.tW{border-color:#3b82f6;color:#5e9bff}
#tmRace .tr-stage{position:relative;grid-column:1/3;grid-row:1;min-width:0;min-height:0;background:#000;overflow:hidden;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:minmax(0,1fr);gap:8px;padding:8px}
#tmRace .tr-stage .mon{position:relative;inset:auto;min-width:0;min-height:0;width:auto;height:auto;border:1px solid rgba(255,255,255,.14);border-radius:2px;background:#000;overflow:hidden}#tmRace .tr-stage .mon canvas{position:absolute;inset:0;width:100%;height:100%}
#tmRace .tr-stage .mon.tr-feed{grid-column:1;grid-row:1}
#tmRace .tr-stage .mon.tr-cctv{grid-column:2;grid-row:1}
#tmRace .tr-stage .mon.tr-map{position:absolute;right:14px;bottom:14px;z-index:4;width:clamp(150px,14%,250px);height:auto;aspect-ratio:16/8;border:1px solid rgba(255,255,255,.22);box-shadow:0 10px 40px rgba(0,0,0,.6);background:rgba(3,5,8,.92)}
#tmRace .tr-stage .mon .cc{display:none}#tmRace .tr-stage .mon .ml{font-size:9px;opacity:.55}#tmRace .tr-stage .mon.tr-map .ml,#tmRace .tr-stage .mon.tr-cctv .ml{display:none}
#tmRace .tr-cams{position:absolute;left:12px;top:12px;z-index:5;display:flex;gap:3px;background:rgba(3,5,8,.75);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.1);padding:3px}#tmRace .tr-cams button.on{background:#e10600;color:#fff}
#tmRace .tr-side{grid-column:2;grid-row:2;min-width:0;min-height:0;overflow:auto;background:#070a0e;border-top:1px solid rgba(255,255,255,.07);scrollbar-width:thin}
#tmRace .tr-side #tmPanel{all:unset;display:block;height:100%}
#tmRace .rc-wrap{height:100%;display:flex;flex-direction:column;min-height:0}
#tmRace .rc-cars{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));flex:0 0 auto}
#tmRace .rc-car{padding:9px 12px 10px;border-bottom:1px solid rgba(255,255,255,.07);border-left:3px solid var(--c)}
#tmRace .rc-h{display:flex;align-items:center;gap:9px;margin-bottom:6px}
#tmRace .rc-pos{font-weight:900;font-style:italic;font-size:22px;line-height:1;min-width:40px}
#tmRace .rc-n{flex:1;min-width:0}#tmRace .rc-n b{display:block;font-weight:900;font-style:italic;text-transform:uppercase;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#tmRace .rc-n span{display:block;font-size:11px;color:#8f9aa8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#tmRace .rc-st{font-size:9px;font-weight:900;letter-spacing:.14em;text-transform:uppercase;color:#7be0a5;white-space:nowrap}#tmRace .rc-st.pit{color:#ffd400}#tmRace .rc-st.bad{color:#ff6b63}
#tmRace .rc-wear{width:46px;flex:0 0 auto}#tmRace .rc-wear i{display:block;height:4px;transform:skewX(-20deg)}#tmRace .rc-wear small{display:block;font-size:10px;color:#9aa5b3;text-align:right;font-variant-numeric:tabular-nums}
#tmRace .rc-row{display:flex;align-items:center;gap:6px;margin-top:5px}
#tmRace .rc-row label,#tmRace .rc-order label{flex:0 0 auto;width:76px;font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;color:#7f8a99;font-weight:800}
#tmRace .rc-row label+.rc-seg{flex:1}#tmRace .rc-row .rc-pick{margin-left:6px;padding:5px 10px}
#tmRace .rc-wrap .rc-select{flex:1 1 0;min-width:0;min-height:32px;padding:5px 24px 5px 8px;font-size:10.5px}
#tmRace .rc-seg{display:flex;border:1px solid rgba(255,255,255,.12);min-width:0}#tmRace .rc-seg button{flex:1}
#tmRace .rc-wrap button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;padding:5px 6px;font-size:11px;font-weight:800;color:#c7d0da;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background .12s}
#tmRace .rc-wrap button:hover:not(:disabled){background:rgba(255,255,255,.08)}#tmRace .rc-wrap button:disabled{opacity:.3;cursor:default}#tmRace .rc-wrap button:focus-visible{outline:2px solid #fff;outline-offset:-2px}
#tmRace .rc-seg button+button{border-left:1px solid rgba(255,255,255,.08)}#tmRace .rc-seg button.on{background:#e10600;color:#fff}
#tmRace .rc-pick{border:1px solid rgba(255,255,255,.14)}#tmRace .rc-pick small{opacity:.6;margin-left:3px}
#tmRace .rc-wrap .rc-tyre{--tc2:#aaa;width:30px;height:30px;padding:0;border:2px solid var(--tc2);border-radius:50%;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;font-size:11px;font-weight:900;color:var(--tc2);flex:0 0 auto}
#tmRace .rc-wrap .rc-tyre small{font-size:8px;font-weight:700;opacity:.75;margin-top:1px}
#tmRace .rc-tyre.tS{--tc2:#ff4b42}#tmRace .rc-tyre.tM{--tc2:#ffd400}#tmRace .rc-tyre.tH{--tc2:#e8e8e8}#tmRace .rc-tyre.tI{--tc2:#21c46b}#tmRace .rc-tyre.tW{--tc2:#3b82f6}
#tmRace .rc-wrap .rc-tyre.on{background:var(--tc2);color:#111;box-shadow:0 0 0 2px #070a0e,0 0 0 4px var(--tc2)}#tmRace .rc-wrap .rc-tyre.on.tS,#tmRace .rc-wrap .rc-tyre.on.tW{color:#fff}
#tmRace .rc-pit{gap:5px}
#tmRace .rc-go{flex:1;margin-left:6px;padding:7px 8px!important;background:#e10600!important;color:#fff!important;font-style:italic;text-transform:uppercase;letter-spacing:.04em;clip-path:polygon(0 0,100% 0,95% 100%,0 100%)}#tmRace .rc-go.armed{background:#ffd400!important;color:#111!important}
#tmRace .rc-order{display:flex;align-items:center;gap:6px;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,.07)}#tmRace .rc-order .rc-seg{flex:1}
#tmRace .rc-feed{flex:1 1 auto;min-height:0;overflow:hidden;padding:6px 12px;display:flex;flex-direction:column;gap:3px;font-size:11.5px;mask-image:linear-gradient(#000 80%,transparent)}
#tmRace .rc-fh{font-size:8.5px;letter-spacing:.24em;text-transform:uppercase;color:#7f8a99;font-weight:800;margin-bottom:2px}
#tmRace .rc-feed>div{flex:0 0 auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#b9c3cf}#tmRace .rc-feed .bad{color:#ff8b8b}#tmRace .rc-feed .good{color:#7be0a5}#tmRace .rc-feed .team{color:#ffe680}#tmRace .rc-feed .drv{color:#d6dde6}
#tmRace .rc-inc{display:flex;align-items:center;gap:4px;background:rgba(255,255,255,.035);padding:2px 0 2px 6px;border-left:2px solid #4a5463}#tmRace .rc-inc.act{border-left-color:#ffd400}#tmRace .rc-inc span{flex:1;overflow:hidden;text-overflow:ellipsis}#tmRace .rc-inc button{border:1px solid rgba(255,255,255,.18);padding:2px 6px!important;font-size:10px!important}
#tmRace .rc-empty{color:#6f7a88}
#tmRace .rc-foot{flex:0 0 auto;padding:6px 12px;border-top:1px solid rgba(255,255,255,.06);text-align:right}#tmRace .rc-foot button{font-size:10px!important;color:#7f8a99!important;text-transform:uppercase;letter-spacing:.12em}#tmRace .rc-foot button.danger{color:#fff!important;background:#e10600}
#tmRace .tr-mtabs{display:none}
#tmRace .tr-ticker{display:flex;gap:12px;align-items:center;padding:5px 14px;background:#05070a;border-top:1px solid rgba(255,255,255,.07);font-size:12px;white-space:nowrap;overflow:hidden}#tmRace .tr-ticker b{font-size:9.5px;letter-spacing:.24em;text-transform:uppercase;background:#e10600;padding:2px 8px;font-style:italic}#tmRace .tr-ticker span{overflow:hidden;text-overflow:ellipsis}
@media (max-width:1300px){#tmRace .tr-wx,#tmRace .tr-brand{display:none}}
@media (max-height:760px){#tmRace .rc-car{padding:6px 12px 7px}#tmRace .rc-row{margin-top:3px}#tmRace .rc-wrap button{padding:4px 5px}#tmRace .rc-pos{font-size:18px}}
@media (max-width:860px){
#tmRace{display:flex;flex-direction:column}#tmRace .tr-top{gap:6px 10px;padding:6px 10px}#tmRace .tr-sess b{font-size:17px}#tmRace .tr-team{display:none}#tmRace .tr-speed{order:5;width:100%;justify-content:space-between}#tmRace .tr-speed button{flex:1;text-align:center;padding:5px 0}
#tmRace .tr-main{flex:1;min-height:0;display:flex;flex-direction:column}#tmRace .tr-stage{flex:0 0 30vh}#tmRace .rc-foot{display:none}#tmRace .rc-car{padding:6px 10px 7px}#tmRace .rc-row{margin-top:3px}#tmRace .rc-wrap button{padding:4px 4px}#tmRace .rc-pos{font-size:18px;min-width:32px}#tmRace .rc-row label,#tmRace .rc-order label{width:50px}#tmRace .rc-order{padding:6px 10px}#tmRace .rc-cars{grid-template-columns:1fr}#tmRace .tr-stage .mon.tr-cctv{display:none}#tmRace .tr-stage .mon.tr-map{width:38%}
#tmRace .tr-mtabs{display:flex;order:0;border-top:1px solid rgba(255,255,255,.08);border-bottom:1px solid rgba(255,255,255,.08)}#tmRace .tr-mtabs button{all:unset;flex:1;text-align:center;padding:8px 0;font-weight:900;font-style:italic;text-transform:uppercase;font-size:12px;color:#9aa5b3;cursor:pointer}#tmRace .tr-mtabs button.on{color:#fff;box-shadow:inset 0 -3px #e10600}
#tmRace .tr-tower,#tmRace .tr-side{flex:1;min-height:0;border:0}#tmRace[data-mt="drv"] .tr-tower,#tmRace[data-mt="tower"] .tr-side,#tmRace[data-mt="feed"] .tr-tower{display:none}
#tmRace[data-mt="drv"] .rc-feed{display:none}#tmRace[data-mt="feed"] .rc-cars,#tmRace[data-mt="feed"] .rc-order{display:none}
#tmRace .tr-main{order:1}#tmRace .tr-mtabs{order:2}#tmRace .tr-ticker{order:3}}
#tmNego{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;padding:24px;background:rgba(2,3,5,.72);backdrop-filter:blur(6px)}#tmNego.show{display:flex;animation:tmFade .18s ease-out}
@keyframes tmFade{from{opacity:0}to{opacity:1}}@keyframes tmRise{from{transform:translateY(14px);opacity:0}to{transform:none;opacity:1}}
.tm-ng{width:min(980px,100%);max-height:calc(100vh - 48px);display:flex;flex-direction:column;background:#0b0f14;border:1px solid rgba(255,255,255,.1);border-top:3px solid #e10600;box-shadow:0 30px 80px rgba(0,0,0,.6);animation:tmRise .22s cubic-bezier(.2,.8,.2,1)}
.tm-ng-head{display:flex;align-items:flex-start;gap:16px;padding:20px 24px 16px;background:linear-gradient(100deg,color-mix(in srgb,var(--dc) 22%,transparent),transparent 60%);border-bottom:1px solid rgba(255,255,255,.07)}.tm-ng-head>div{flex:1}
#tmHub .tm-ng-name{margin:2px 0 4px;font-weight:900;font-style:italic;text-transform:uppercase;font-size:clamp(24px,3vw,36px);line-height:1;letter-spacing:.01em;display:block;padding:0;border:0}#tmHub .tm-ng-name:before{display:none}
#tmHub .tm-ng-x{all:unset;cursor:pointer;width:34px;height:34px;display:grid;place-items:center;color:#9aa5b3;font-size:16px;border:1px solid rgba(255,255,255,.12)}#tmHub .tm-ng-x:hover{color:#fff;border-color:rgba(255,255,255,.35)}#tmHub .tm-ng-x:focus-visible{outline:2px solid #fff}
.tm-ng-body{display:grid;grid-template-columns:1fr 1.1fr;gap:0;overflow:auto}.tm-ng-body>section{padding:18px 24px}.tm-ng-offer{background:rgba(255,255,255,.02);border-left:1px solid rgba(255,255,255,.07)}
.tm-ng-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tm-ng-stat{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);padding:9px 11px}.tm-ng-stat span,.tm-ng-wants span{display:block;font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:#7f8a99}.tm-ng-stat b{font-size:20px;font-weight:900;font-style:italic}
.tm-ng-wants{display:grid;grid-template-columns:1fr 1fr;gap:8px}.tm-ng-wants>div{border-left:3px solid #e10600;background:rgba(255,255,255,.03);padding:9px 12px}.tm-ng-wants b{display:block;font-size:15px;font-weight:900;font-style:italic}.tm-ng-wants small{color:#7f8a99;font-size:11px}
.tm-ng-pat{display:flex;align-items:center;gap:6px;margin-top:12px;font-size:12px}.tm-ng-pat span{font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:#7f8a99;margin-right:6px}.tm-ng-pat i{width:22px;height:6px;background:rgba(255,255,255,.1);transform:skewX(-20deg)}.tm-ng-pat i.on{background:#ffd400}.tm-ng-pat small{color:#9aa5b3;margin-left:8px}
.tm-ng-log{display:flex;flex-direction:column;gap:6px;max-height:180px;overflow:auto}.tm-ng-log div{font-size:12.5px;padding:7px 10px;background:rgba(255,255,255,.03);border-left:3px solid #4a5463}.tm-ng-log div b{display:block;font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:#8d98a8}.tm-ng-log .counter{border-left-color:#ffd400}.tm-ng-log .reject,.tm-ng-log .locked{border-left-color:#e10600}.tm-ng-log .accept{border-left-color:#21c46b}.tm-ng-log .me{margin-left:24px;border-left-color:#3b82f6}
.tm-ng-form{display:grid;grid-template-columns:1fr 1fr;gap:12px 14px}.tm-ng-form label{display:flex;flex-direction:column;gap:5px;font-size:9.5px!important;letter-spacing:.2em;text-transform:uppercase;color:#8d98a8!important}.tm-ng-form .wide{grid-column:1/-1}.tm-ng-form select,.tm-ng-form input{width:100%;font-size:14px!important;letter-spacing:0;text-transform:none}
.tm-ng-in{position:relative}.tm-ng-in em{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-style:normal;font-size:11px;color:#7f8a99;letter-spacing:0;text-transform:none;pointer-events:none}.tm-ng-in input{padding-right:52px!important}
.tm-ng-est{margin-top:16px;padding:12px 14px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.07)}.tm-ng-est b{display:block;margin:8px 0 2px;font-style:italic;text-transform:uppercase;font-size:13px;letter-spacing:.03em}.tm-ng-est b.good{color:#2fd27f}.tm-ng-est b.flag{color:#ffd400}.tm-ng-est b.warn{color:#ff9a3c}.tm-ng-est b.bad{color:#ff6b63}
.tm-ng-meter{height:6px;background:rgba(255,255,255,.08);transform:skewX(-20deg);overflow:hidden}.tm-ng-meter i{display:block;height:100%;transition:width .25s}.tm-ng-meter.good i{background:#21c46b}.tm-ng-meter.flag i{background:#ffd400}.tm-ng-meter.warn i{background:#ff8a00}.tm-ng-meter.bad i{background:#e10600}
.tm-ng-counter{margin-top:12px;padding:12px 14px;border:1px solid rgba(255,212,0,.35);background:rgba(255,212,0,.06)}.tm-ng-counter>div{font-weight:800;margin-bottom:6px}
.tm-ng-foot{display:flex;align-items:center;gap:10px;padding:14px 24px;border-top:1px solid rgba(255,255,255,.07);background:rgba(0,0,0,.25)}#tmHub .tm-ng-foot .go{font-size:13px;padding:10px 26px 10px 18px}
@media (max-width:760px){#tmNego{padding:0;align-items:stretch}.tm-ng{max-height:100vh;height:100%;border-top-width:3px}.tm-ng-body{grid-template-columns:1fr}.tm-ng-offer{border-left:0;border-top:1px solid rgba(255,255,255,.07)}.tm-ng-head,.tm-ng-body>section,.tm-ng-foot{padding-left:16px;padding-right:16px}}
.tm-msg{padding:10px 14px;margin:6px 0;background:rgba(14,18,24,.8);border:1px solid var(--tm-line);border-left:3px solid #3a4452;border-radius:2px}.tm-msg.good{border-left-color:#21c46b}.tm-msg.bad{border-left-color:#e10600}.tm-msg.flag{border-left-color:#ffd400}
.tm-driver-summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:var(--tm-surface);border:1px solid var(--tm-line);border-left:3px solid var(--tc);border-radius:3px;margin:14px 0 12px;overflow:hidden}.tm-driver-stat{padding:12px 16px;border-right:1px solid var(--tm-line)}.tm-driver-stat:last-child{border-right:0}.tm-driver-stat span{display:block;color:var(--tm-muted);font-size:10px;letter-spacing:.1em;text-transform:uppercase}.tm-driver-stat b{display:block;margin-top:3px;font-size:20px;font-style:italic;font-variant-numeric:tabular-nums}.tm-driver-tools{display:flex;align-items:center;gap:9px;flex-wrap:wrap;padding:12px 0}.tm-driver-tools input{flex:1 1 240px;min-width:190px}.tm-driver-tools select{flex:0 1 180px}.tm-driver-count{margin-left:auto;color:var(--tm-muted);font-variant-numeric:tabular-nums;font-size:12px}.tm-table-wrap{width:100%;overflow:auto;border:1px solid var(--tm-line);border-radius:3px;background:rgba(18,22,27,.76)}.tm-table-wrap table{min-width:790px}.tm-table-wrap tbody tr{transition:background .12s}.tm-driver-name{font-weight:750;font-size:14px}.tm-driver-rating{font-size:14px;font-weight:850}.tm-driver-code{display:inline-block;color:var(--tm-muted);font-size:10px;letter-spacing:.08em;margin-left:7px}.tm-status{display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border-radius:3px;background:#202731;color:#d5dbe2;font-size:10px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}.tm-status:before{content:"";width:6px;height:6px;border-radius:50%;background:#83909e}.tm-status.own:before{background:var(--tc)}.tm-status.rival:before{background:#ff675e}.tm-status.free:before{background:#37d78b}
body.tm-race .bottom,body.tm-race header .stat,body.tm-race #driverMarketButton{display:none!important}
#tmPanel{--tm-panel-bg:#11161d;--tm-card-bg:#171d25;--tm-border:#2d3743;--tm-text:#edf1f5;--tm-muted:#98a2ae;--tm-accent:#e10600;position:relative;background:var(--tm-panel-bg);border:1px solid var(--tm-border);border-top:2px solid var(--tm-accent);border-radius:8px;padding:14px;margin-top:10px;color:var(--tm-text);font:13px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.18)}
#tmPanel *{box-sizing:border-box}
#tmPanel .tm-ph{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--tm-border)}
#tmPanel .tm-heading{display:flex;flex-direction:column;gap:2px;min-width:180px}.tm-heading span{color:var(--tm-muted);font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.tm-heading strong{font-size:17px;font-weight:750;letter-spacing:-.02em;color:var(--tm-text)}
#tmPanel .tm-session-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;color:#c1c9d2;font-size:12px}.tm-session-meta i{font-style:normal;color:#65717f}
#tmPanel .tm-header-actions{display:flex;align-items:center;gap:7px;margin-left:auto;flex-wrap:wrap}
#tmPanel .tm-panel-layout{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(270px,.75fr);align-items:start;gap:14px}
#tmPanel .tm-section-heading{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 9px}
#tmPanel .tm-section-heading h3{margin:0;color:#c8d0d9;font-size:12px;font-weight:700;letter-spacing:0}
#tmPanel .tm-section-heading>span{color:var(--tm-muted);font-size:11px}
#tmPanel .tm-driver-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#tmPanel .tm-car{min-width:0;padding:12px;background:var(--tm-card-bg);border:1px solid var(--tm-border);border-radius:7px}
#tmPanel .tm-car-head{display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:0}
#tmPanel .tm-driver-ident{display:flex;align-items:center;gap:10px;min-width:0}
#tmPanel .tm-position{display:grid;place-items:center;flex:0 0 36px;height:36px;border-radius:6px;background:color-mix(in srgb,var(--driver-color) 20%,#171d25);border:1px solid color-mix(in srgb,var(--driver-color) 48%,#171d25);color:#fff;font-size:12px;font-weight:800;font-variant-numeric:tabular-nums}
#tmPanel .tm-driver-copy{display:flex;flex-direction:column;min-width:0;gap:2px}.tm-driver-copy strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:720}.tm-driver-copy>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tm-muted);font-size:11px}
#tmPanel .tm-state{display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;padding:4px 8px;border:1px solid #394451;border-radius:999px;background:#202731;color:#d2d9e1;font-size:10px;font-weight:650;white-space:nowrap}
#tmPanel .tm-state i{width:6px;height:6px;border-radius:50%;background:#8994a1}.tm-state.is-active i,.tm-state.is-moving i{background:#41c982}.tm-state.is-waiting i{background:#f0b84b}.tm-state.is-done i{background:#63c995}.tm-state.is-danger i{background:#ef6969}.tm-state.is-review i{background:#e7bd52}
#tmPanel .tm-state.is-active{border-color:rgba(65,201,130,.28)}#tmPanel .tm-state.is-waiting{border-color:rgba(240,184,75,.28)}#tmPanel .tm-state.is-danger{border-color:rgba(239,105,105,.35);color:#ffb5b5}
#tmPanel .tm-car-summary{display:flex;gap:6px 12px;flex-wrap:wrap;margin:10px 0;padding:8px 0;border-top:1px solid rgba(255,255,255,.06);border-bottom:1px solid rgba(255,255,255,.06);color:#ccd3dc;font-size:11px;font-variant-numeric:tabular-nums}
#tmPanel .tm-car-summary>span+span{color:var(--tm-muted)}
#tmPanel .tm-control-block{min-width:0;margin-top:10px}.tm-control-label{margin-bottom:6px;color:var(--tm-muted);font-size:10px;font-weight:700;letter-spacing:.05em}
#tmPanel .tm-action-row,#tmPanel .tm-pit-row,#tmPanel .tm-pit-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
#tmPanel .tm-field{display:flex;flex:1 1 150px;flex-direction:column;gap:5px;min-width:0;color:#aeb8c5;font-size:9px;font-weight:750;letter-spacing:.1em;text-transform:uppercase}
#tmPanel .tm-select{appearance:auto;width:100%;min-width:0;min-height:36px;padding:7px 30px 7px 10px;border:1px solid #3b4653;border-radius:5px;background:#202731;color:#edf1f5;font:600 12px/1.25 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:0;text-transform:none}
#tmPanel .tm-select:hover:not(:disabled){border-color:#596675;background:#252e39}
#tmPanel .tm-select:focus-visible{outline:2px solid #f2f5f8;outline-offset:2px}
#tmPanel .tm-select:disabled{opacity:.5;cursor:not-allowed}
#tmPanel .tm-fuel-status{margin-top:8px;padding:6px 8px;border-left:2px solid #48bd83;background:rgba(72,189,131,.06);color:#a9d8be;font-size:10px;font-variant-numeric:tabular-nums}
#tmPanel .tm-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:32px;padding:6px 10px;margin:0;border:1px solid #3b4653;border-radius:5px;background:#202731;color:#e8edf2;font-family:inherit;font-size:11px;font-weight:600;line-height:1.2;letter-spacing:0;text-transform:none;text-align:center;cursor:pointer;transition:background-color .14s,border-color .14s,color .14s}
#tmPanel .tm-btn:hover:not(:disabled){background:#2a333e;border-color:#596675}
#tmPanel .tm-btn:focus-visible{outline:2px solid #f2f5f8;outline-offset:2px;position:relative;z-index:1}
#tmPanel .tm-btn:disabled{opacity:.45;cursor:not-allowed}
#tmPanel .tm-btn.tm-primary{border-color:var(--tm-accent);background:var(--tm-accent);color:#fff;font-weight:700}
#tmPanel .tm-btn.tm-primary:hover:not(:disabled){background:#f02027;border-color:#f02027}
#tmPanel .tm-btn.tm-danger{border-color:rgba(239,105,105,.45);color:#ffaaaa;background:rgba(239,105,105,.08)}
#tmPanel .tm-segment{display:flex;align-items:center;gap:4px;padding:3px;border:1px solid var(--tm-border);border-radius:6px;background:#11161d}
#tmPanel .tm-segment .tm-btn{flex:1 1 auto;min-height:29px;padding:5px 7px;border-color:transparent;background:transparent;color:#bbc4ce}
#tmPanel .tm-segment .tm-btn:hover:not(:disabled){background:#252e39;color:#fff}
#tmPanel .tm-segment .tm-btn.is-selected{border-color:rgba(225,6,0,.45);background:rgba(225,6,0,.18);color:#fff}
#tmPanel .tm-race-controls{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#tmPanel .tm-pit-block{padding-top:10px;border-top:1px solid rgba(255,255,255,.06)}
#tmPanel .tm-tyres{display:flex;align-items:center;gap:4px}
#tmPanel .tm-tyre{min-width:38px;min-height:34px;flex-direction:column;gap:1px;padding:4px 7px}
#tmPanel .tm-tyre strong{font-size:11px}.tm-tyre small{font-size:9px;color:var(--tm-muted)}#tmPanel .tm-tyre.is-selected{border-color:var(--tm-accent);background:rgba(225,6,0,.17);color:#fff}#tmPanel .tm-tyre.is-selected small{color:#ffd3d3}
#tmPanel .tm-pit-actions{margin-left:auto}
#tmPanel .tm-help{margin-top:6px;color:#d9b76d;font-size:11px}
#tmPanel .tm-team-order{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px;padding:10px 12px;border:1px solid var(--tm-border);border-radius:7px;background:#151b23}
#tmPanel .tm-team-order>div:first-child{display:flex;flex-direction:column;gap:1px;margin-right:auto}.tm-team-order strong{font-size:12px}.tm-team-order>div:first-child span{color:var(--tm-muted);font-size:10px}
#tmPanel .tm-aside{display:grid;gap:10px;min-width:0}
#tmPanel .tm-side-block{min-width:0;padding:11px 12px;border:1px solid var(--tm-border);border-radius:7px;background:#151b23}
#tmPanel .tm-side-block .tm-section-heading{margin-bottom:7px}
#tmPanel .tm-incident-list{display:grid;gap:6px;max-height:230px;overflow:auto;scrollbar-color:#3b4653 transparent}
#tmPanel .tm-incident{padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06)}#tmPanel .tm-incident:last-child{border-bottom:0}
#tmPanel .tm-incident-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}.tm-incident-head strong{min-width:0;font-size:11px;font-weight:650}.tm-incident-head .tm-state{font-size:9px;padding:3px 7px}
#tmPanel .tm-incident-actions{display:flex;gap:5px;flex-wrap:wrap;margin-top:7px}
#tmPanel .tm-empty{padding:9px 0;color:var(--tm-muted);font-size:11px}
#tmPanel .tm-feed{max-height:190px;overflow:auto;scrollbar-color:#3b4653 transparent}
#tmPanel .tm-feed>div{padding:6px 0;border-bottom:1px solid rgba(255,255,255,.05);color:#d1d8e0;font-size:11px;line-height:1.4;overflow-wrap:anywhere}
#tmPanel .tm-feed>div:last-child{border-bottom:0}#tmPanel .tm-feed .bad{color:#ff9696}#tmPanel .tm-feed .good{color:#7be0a5}#tmPanel .tm-feed .team{color:#f2d182}
@media(max-width:1250px){#tmPanel .tm-panel-layout{grid-template-columns:1fr}#tmPanel .tm-aside{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:900px){#tmPanel{position:fixed;left:8px;right:8px;bottom:8px;max-height:52vh;overflow:auto;z-index:30;margin:0;padding:12px;box-shadow:0 -8px 30px rgba(0,0,0,.55)}body.tm-race{padding-bottom:54vh}#tmPanel .tm-panel-layout{grid-template-columns:1fr}#tmPanel .tm-aside{grid-template-columns:repeat(2,minmax(0,1fr))}#tmPanel .tm-driver-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:620px){#tmPanel .tm-ph{align-items:flex-start;gap:9px}#tmPanel .tm-header-actions{width:100%;margin-left:0}#tmPanel .tm-header-actions .tm-btn{flex:1 1 140px}#tmPanel .tm-driver-grid,#tmPanel .tm-aside,#tmRace .tr-side #tmPanel .tm-driver-grid{grid-template-columns:1fr}#tmPanel .tm-race-controls{grid-template-columns:1fr}#tmPanel .tm-team-order{align-items:stretch}#tmPanel .tm-team-order>div:first-child{width:100%}#tmPanel .tm-pit-actions{margin-left:0;width:100%}#tmPanel .tm-pit-actions .tm-btn{flex:1 1 auto}}
@media (max-width:860px){#tmHub{overflow:auto}#tmHub .tm-shell{display:block;height:auto}#tmHub .tm-side{position:sticky;top:0;z-index:5;flex-direction:row;align-items:center;border-right:0;border-bottom:1px solid var(--tm-line);overflow-x:auto}#tmHub .tm-brand{padding:10px 14px;flex:0 0 auto}#tmHub .tm-brand b{font-size:16px}#tmHub .tm-brand small,#tmHub .tm-teamtag,#tmHub .tm-side-foot{display:none}#tmHub nav{flex-direction:row;padding:0}#tmHub nav button{padding:14px 12px;font-size:12px;white-space:nowrap}#tmHub nav button i{display:none}#tmHub nav button.on{padding-left:12px}#tmHub nav button:before{left:0;right:0;top:auto;bottom:0;width:auto;height:3px;transform:scaleX(0)}#tmHub nav button.on:before{transform:scaleX(1)}#tmHub .tm-body{overflow:visible}#tmHub .tm-head{position:static}#tmHub .tm-kpi{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}#tmHub .tm-kpi div{padding:7px 9px;letter-spacing:.12em;font-size:8.5px;overflow:hidden}#tmHub .tm-kpi b{font-size:15px}#tmHub .tm-cta{margin-left:0;width:calc(100% - 54px)}.tm-driver-summary{grid-template-columns:repeat(2,minmax(0,1fr))}.tm-driver-stat:nth-child(2){border-right:0}.tm-driver-stat:nth-child(-n+2){border-bottom:1px solid var(--tm-line)}.tm-driver-count{width:100%;margin-left:0}.tm-grid2,.tm-grid3{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){#tmHub *,#tmHub *:before,#tmHub *:after{scroll-behavior:auto!important;transition:none!important}}`;
  document.head.appendChild(s);
}
function tmHubEl() { tmCss(); let el = $("tmHub"); if (el && el.isConnected) return el; el = document.createElement("div"); el.id = "tmHub"; document.body.appendChild(el); el.onclick = tmHubClick; el.onchange = tmHubChange; el.oninput = tmHubInput; return el; }
function tmHubHide() { const el = $("tmHub"); if (el && el.classList) el.classList.remove("show"); }
const TM_TABS = [["home", "Übersicht"], ["weekend", "Rennwochenende"], ["cal", "Kalender"], ["drivers", "Fahrer & Verträge"], ["market", "Alle Fahrer"], ["academy", "Akademie"], ["dev", "Entwicklung"], ["staff", "Personal"], ["sponsors", "Sponsoren"], ["fin", "Finanzen"], ["stand", "WM-Stand"], ["save", "Spielstand"]];
let TM_TAB = "home", TM_ARG = null, TM_SEL = null, TM_FLASH = null;
function tmHub(tab, arg) {
  if (!TM) return tmStartMenu();
  if (typeof hideTitle === "function") hideTitle();
  $("overlay").classList.remove("show"); TM_TAB = tab || TM_TAB; TM_ARG = arg;
  const el = tmHubEl(), prevTab = el.dataset.tab, prevBody = el.querySelector && el.querySelector(".tm-body"), keep = prevTab === TM_TAB && prevBody ? prevBody.scrollTop : 0; el.classList.add("show"); el.dataset.tab = TM_TAB;
  const ev = TM.cal[TM.round], done = TM.round >= TM.cal.length;
  const st0 = tmStandings(), cpos = st0.t.findIndex(x => x.k === TM.team) + 1, tname = esc(TM.teamName).split(" "), tlast = tname.pop();
  el.style.setProperty("--tc", TEAMS[TM.team].color);
  el.innerHTML = `<div class="tm-shell"><aside class="tm-side"><div class="tm-brand"><b>Gridline<span>Team Manager</span></b><small>Teamchef · ${TM.year}</small></div>
    <div class="tm-teamtag"><b>${esc(TM.teamName)}</b><span>${TEAMS[TM.team].name} · Saison ${TM.season}</span></div>
    <nav aria-label="Team-Manager-Bereiche">${TM_TABS.map(([k, n], i) => `<button data-tab="${k}" class="${k === TM_TAB ? "on" : ""}"${k === TM_TAB ? ' aria-current="page"' : ""}><i>${String(i + 1).padStart(2, "0")}</i>${n}</button>`).join("")}</nav>
    <div class="tm-side-foot"><button class="b" data-h="exit" style="width:100%">Hauptmenü</button></div></aside>
    <div class="tm-body"><div class="tm-head"><div class="tm-head-row"><div><div class="tm-over">Saison ${TM.year} · ${done ? "Saisonende" : "Lauf " + (TM.round + 1) + " von " + TM.cal.length}</div><h1 class="tm-title">${tname.join(" ")} <span>${tlast}</span></h1></div>
      <button class="tm-cta" data-h="${done ? "season" : "goWeekend"}"><small>${done ? "Alle Rennen gefahren" : "Nächstes Wochenende"}</small>${done ? "Saison abschließen" : esc(TRACKS[ev.track] ? TRACKS[ev.track].name : ev.track)} →</button></div>
      <div class="tm-kpi"><div>Budget<b class="${TM.money < 0 ? "tm-neg" : ""}">${tmM(TM.money)}</b></div><div>Konstrukteure<b>${TM.history.some(h => h.y === TM.year) ? "P" + cpos : "–"}</b></div><div>Teampunkte<b>${TM.pts.t[TM.team] || 0}</b></div><div>Ruf<b>${Math.round(TM.rep)}</b></div><div>Tempo-Rang<b>${tmPaceRank()} / 11</b></div><div>Lauf<b>${Math.min(TM.round + 1, TM.cal.length)} / ${TM.cal.length}</b></div></div></div>
    <main>${TM_FLASH ? `<div class="tm-msg ${TM_FLASH.k}">${esc(TM_FLASH.t)}</div>` : ""}${tmTabHtml(TM_TAB, arg)}</main></div></div>`;
  if (TM_TAB === "market") tmApplyDriverFilters(el);
  if (keep) { const nb = el.querySelector(".tm-body"); if (nb) nb.scrollTop = keep; }
  if (arg && arg.nego) tmNegoOpen(arg.nego, arg.role);
  TM_FLASH = null;
}
function tmApplyDriverFilters(root, remember) {
  if (!root) return;
  const q = (root.querySelector("#tmDriverSearch")?.value || "").trim().toLocaleLowerCase("de-DE");
  const status = root.querySelector('[data-driver-filter="status"]')?.value || "all";
  const series = root.querySelector('[data-driver-filter="series"]')?.value || "all";
  const rows = [...root.querySelectorAll("[data-driver-row]")]; let visible = 0;
  rows.forEach(row => {
    const matches = (!q || row.dataset.search.includes(q)) && (status === "all" || row.dataset.status === status) && (series === "all" || row.dataset.series === series);
    row.hidden = !matches; if (matches) visible++;
  });
  const count = root.querySelector("#tmDriverCount"); if (count) count.textContent = `${visible} von ${rows.length} Fahrern`;
  const empty = root.querySelector("#tmDriverEmpty"); if (empty) empty.hidden = visible !== 0;
  if (remember) TM_ARG = Object.assign({}, TM_ARG || {}, { q, status, series });
}
function tmHubInput(e) {
  if (e.target.id === "tmDriverSearch") tmApplyDriverFilters(e.currentTarget, true);
}
function tmFlash(t, k) { TM_FLASH = { t, k: k || "flag" }; }
function tmDrvRow(code, extra) {
  const d = tmDrv(code), k = TM.contracts[code];
  return `<tr><td><b>${esc(d.name)}</b><div class="tm-muted">${esc(d.tier || "")} · ${d.age} J.${d.inj > 0 ? " · verletzt (" + d.inj + ")" : ""}${(TM.lic[code] || 0) ? " · " + TM.lic[code] + " Strafpkt." : ""}</div></td><td>${d.rating.toFixed(1)}<div class="tm-bar"><i style="width:${d.rating}%"></i></div></td><td>${d.pot.toFixed(0)}</td><td>${Math.round(d.morale)}</td>
    <td>${k ? `${TM_ROLE[k.role]}<div class="tm-muted">${tmM(k.salary)}/J. bis ${k.end}${k.ptsB ? " · " + tmM(k.ptsB) + "/Pkt." : ""}${k.winB ? " · Sieg " + tmM(k.winB) : ""}</div>` : "–"}</td><td>${extra || ""}</td></tr>`;
}
function tmTabHtml(tab, arg) {
  const ev = TM.cal[TM.round];
  if (tab === "home") {
    const st = tmStandings(), pos = st.t.findIndex(x => x.k === TM.team) + 1;
    return `<div class="tm-grid3"><div class="tm-card hl"><h3>Nächstes Rennen</h3>${ev ? `<b>${esc(TRACKS[ev.track].name)}</b><div class="tm-muted">${esc(SEASON_WEEKEND_FORMATS[ev.format])} · ${ev.laps === "full" ? TRACKS[ev.track].laps : ev.laps} Runden · Wetter ${{ rand: "Zufall", dry: "trocken", wet: "Regen" }[ev.wx]}</div><button class="b go" data-h="goWeekend">Zur Wochenendplanung</button>` : `<b>Saison beendet</b><button class="b go" data-h="season">Saisonabschluss</button>`}</div>
      <div class="tm-card"><h3>Meisterschaft</h3>Konstrukteure: <b>${TM.history.some(h => h.y === TM.year) ? "P" + pos : "noch kein Rennen"}</b>${TM.history.some(h => h.y === TM.year) ? ` (${TM.pts.t[TM.team] || 0} Pkt.)` : ""}<div class="tm-muted">${st.t.slice(0, 3).map((x, i) => `${i + 1}. ${esc(tmTeamName(x.k))} ${x.p}`).join(" · ")}</div></div>
      <div class="tm-card"><h3>Fahrzeug</h3>${Object.keys(TM_AREAS).map(a => `<div style="display:flex;justify-content:space-between;font-size:12.5px;margin-top:6px"><span>${TM_AREAS[a].n}</span><b>${TM.car[a]}</b></div><div class="tm-bar" style="margin-top:3px"><i style="width:${TM.car[a] * 10}%"></i></div>`).join("")}<div class="tm-muted">${TM.dev.length} Projekt(e) in Arbeit</div></div>
      <div class="tm-card"><h3>Stammfahrer</h3>${TM.org.race.map(c => `${esc(tmDrv(c).name)} · ${tmDrv(c).rating.toFixed(1)} · Moral ${Math.round(tmDrv(c).morale)}`).join("<br>")}<div class="tm-muted">Ersatz: ${TM.org.reserve ? esc(tmDrv(TM.org.reserve).name) : "keiner"} · Dritter: ${TM.org.third ? esc(tmDrv(TM.org.third).name) : "keiner"}</div></div>
      <div class="tm-card"><h3>Sponsoren</h3>${TM.sponsors.map(s => { const g = tmGoalProgress(s.goal); return `${esc(s.name)} <span class="${g.ok ? "tm-pos" : "tm-muted"}">${g.txt}</span>`; }).join("<br>") || "keine – siehe Sponsoren"}</div>
      <div class="tm-card"><h3>Kasse</h3>${tmM(TM.money)}${TM.money < 0 ? '<div class="tm-neg">Negativer Kontostand: keine neuen Projekte, Ruf sinkt.</div>' : ""}</div></div>
      <h3 style="margin-top:16px">Postfach</h3>${TM.inbox.slice(0, 14).map(m => `<div class="tm-msg ${m.kind}"><span class="tm-muted">${m.y} · nach Lauf ${m.r}</span> ${esc(m.text)}</div>`).join("")}`;
  }
  if (tab === "report") { const h = TM.history.find(x => x.r === arg && x.y === TM.year) || TM.history[TM.history.length - 1]; if (!h) return "";
    const sum = h.fin.reduce((s, f) => s + f[2], 0);
    return `<h2>Rennbericht · ${esc(TRACKS[h.track].name)}</h2><div class="tm-grid2"><div class="tm-card"><h3>Deine Fahrer</h3><table><tr><th>Fahrer</th><th>Start</th><th>Ziel</th><th>Stopps</th><th>Strafen</th><th>Pkt.</th></tr>${h.own.map(o => `<tr><td>${esc(tmDrv(o.code).name)}</td><td>${o.grid || "–"}</td><td>${o.pos ? "P" + o.pos : o.mech ? "DNF (Defekt)" : "DNF"}</td><td>${o.stops}</td><td>${o.pen ? o.pen + " s" : ""}</td><td>${o.pts}</td></tr>`).join("")}</table>${h.fac < 1 ? `<div class="tm-muted">Rennen abgebrochen – Punktefaktor ${h.fac}</div>` : ""}</div>
      <div class="tm-card"><h3>Top 10</h3><table>${h.top.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(tmDrv(r.code).name)}</td><td>${esc(tmTeamName(r.team))}</td><td>${r.pts || ""}</td></tr>`).join("")}</table></div>
      <div class="tm-card"><h3>Abrechnung des Wochenendes</h3><table>${h.fin.map(f => `<tr><td>${esc(f[1])}</td><td class="${f[2] < 0 ? "tm-neg" : "tm-pos"}">${tmM(f[2])}</td></tr>`).join("")}<tr><th>Summe</th><th class="${sum < 0 ? "tm-neg" : "tm-pos"}">${tmM(sum)}</th></tr></table></div></div>
      <h3 style="margin-top:14px">Meldungen</h3>${TM.inbox.slice(0, 8).map(m => `<div class="tm-msg ${m.kind}">${esc(m.text)}</div>`).join("")}`; }
  if (tab === "weekend") {
    if (!ev) return `<div class="tm-card">Saison beendet. <button class="b go" data-h="season">Saisonabschluss</button></div>`;
    const avail = [...TM.org.race, TM.org.reserve, TM.org.third].filter(Boolean), lu = (TM.strat.lineup || TM.org.race);
    const lineupValid = !!tmWeekendLineup();
    const costs = tmWeekendCosts(ev), net = costs.reduce((s, l) => s + l[2], 0);
    return `<h2>Rennwochenende · ${esc(TRACKS[ev.track].name)}</h2><div class="tm-grid2"><div class="tm-card hl"><h3>Aufstellung</h3>
      ${[0, 1].map(i => `<label class="field">Auto ${i + 1}: <select data-lu="${i}">${avail.map(c => { const d = tmDrv(c), ok = tmWeekendEligible(c); return `<option value="${esc(c)}"${lu[i] === c ? " selected" : ""}${!ok && lu[i] !== c ? " disabled" : ""}>${esc(d.name)} (${TM_ROLE[tmRoleOf(c)]}, ${d.rating.toFixed(1)}${d.inj > 0 ? ", verletzt" : (TM.lic[c] || 0) >= 12 ? ", gesperrt" : ""})</option>`; }).join("")}</select></label><br>`).join("")}
      ${!lineupValid ? `<div class="tm-msg bad">Wähle zwei verschiedene, einsatzfähige Fahrer aus deinem Team. Verletzte oder gesperrte Fahrer können nicht starten.</div>` : ""}
      <label class="field">Freies Training Auto 2: <select data-fpd="1"><option value="">Stammfahrer</option>${[TM.org.third, TM.org.reserve, ...TM.org.academy].filter(c => c && !lu.includes(c)).map(c => `<option value="${c}"${TM.strat.fpDriver === c ? " selected" : ""}>${esc(tmDrv(c).name)} (${TM_ROLE[tmRoleOf(c)]})</option>`).join("")}</select></label> <span class="tm-muted">(nur Standard-/Sprintformat; Akademiefahrer fahren dabei in der echten Simulation)</span>
      <p class="tm-muted">Wer das Training fährt, sammelt Setup-Daten (kleiner Grip-Vorteil im Rennen) und Erfahrung. Ein Stammfahrer, der nicht eingesetzt wird, verliert Moral.</p>
      ${TM.wk && TM.wk.round === TM.round && TM.wk.y === TM.year ? `<button class="b go" data-h="resume">Fortsetzen ab ${esc(TM.wk.name)}</button><button class="b" data-h="race" ${lineupValid ? "" : "disabled"}>Neu starten</button><p class="tm-muted">Gespeichert wird zu Beginn jeder Session; eine laufende Session beginnt beim Fortsetzen von vorn.</p>` : `<button class="b go" data-h="race" ${lineupValid ? "" : "disabled"}>Wochenende starten</button>`}</div>
      <div class="tm-card"><h3>Format</h3>${esc(SEASON_WEEKEND_FORMATS[ev.format])} · ${ev.laps === "full" ? TRACKS[ev.track].laps : ev.laps} Runden · Sessions ${ev.mode === "real" ? "realistisch" : "kurz"} · Wetter ${{ rand: "Zufall", dry: "trocken", wet: "Regen kommt" }[ev.wx]}
      <h3 style="margin-top:10px">Erwartete Abrechnung</h3><table>${costs.map(l => `<tr><td>${esc(l[1])}</td><td class="${l[2] < 0 ? "tm-neg" : "tm-pos"}">${tmM(l[2])}</td></tr>`).join("")}<tr><th>Saldo vor Punkten/Schäden</th><th>${tmM(net)}</th></tr></table></div>
      <div class="tm-card"><h3>Was du am Wochenende steuerst</h3><ul class="tm-muted"><li>Strategie vor dem Rennen: Startreifen, Stopps, Tempo, Risiko</li><li>Im Rennen: Tempo (Grip/Verschleiß), Zweikampf-Risiko, Box-Call mit Reifenwahl, Stint verlängern, Teamorder (halten/tauschen)</li><li>Rennleitung: Stellungnahmen, Vorfälle melden, Protest gegen Strafen</li><li>Rennleitung, Flaggen und Safety Car führt eine KI – du bist Teamchef</li></ul></div></div>`;
  }
  if (tab === "cal") {
    const keys = Object.keys(TRACKS), editable = TM.round === 0 || TM.round >= TM.cal.length;
    const row = (e, i) => { const locked = !editable && i < TM.round; return `<tr><td>${i + 1}</td><td>${locked ? esc(TRACKS[e.track].name) : `<select data-cal="${i}" data-k="track">${keys.map(k => `<option value="${k}"${k === e.track ? " selected" : ""}>${esc(TRACKS[k].name)}</option>`).join("")}</select>`}</td>
      <td>${locked ? esc(SEASON_WEEKEND_FORMATS[e.format]) : `<select data-cal="${i}" data-k="format">${Object.entries(SEASON_WEEKEND_FORMATS).map(([k, n]) => `<option value="${k}"${k === e.format ? " selected" : ""}>${n}</option>`).join("")}</select>`}</td>
      <td>${locked ? e.laps : `<select data-cal="${i}" data-k="laps">${["8", "12", "18", "30", "full"].map(v => `<option value="${v}"${v === e.laps ? " selected" : ""}>${v === "full" ? "Volle Distanz (" + TRACKS[e.track].laps + ")" : v + " Runden"}</option>`).join("")}</select>`}</td>
      <td>${locked ? e.wx : `<select data-cal="${i}" data-k="wx"><option value="rand"${e.wx === "rand" ? " selected" : ""}>Zufall</option><option value="dry"${e.wx === "dry" ? " selected" : ""}>Trocken</option><option value="wet"${e.wx === "wet" ? " selected" : ""}>Regen</option></select>`}</td>
      <td>${locked ? e.mode : `<select data-cal="${i}" data-k="mode"><option value="short"${e.mode === "short" ? " selected" : ""}>Kurz</option><option value="real"${e.mode === "real" ? " selected" : ""}>Realistisch</option></select>`}</td>
      <td>${locked ? (TM.history.find(h => h.y === TM.year && h.r === i) ? "✓" : "") : `<button class="b" data-h="calUp" data-i="${i}" ${i <= (editable ? 0 : TM.round) ? "disabled" : ""}>↑</button><button class="b" data-h="calDn" data-i="${i}" ${i >= TM.cal.length - 1 ? "disabled" : ""}>↓</button><button class="b bad" data-h="calDel" data-i="${i}" ${TM.cal.length <= 1 ? "disabled" : ""}>✕</button>`}</td></tr>`; };
    return `<h2>Kalender-Editor · Saison ${TM.year}</h2><p class="tm-muted">Alle ${keys.length} Strecken stammen aus dem bestehenden Streckenbestand (race-control/tracks.js + Grid Line Ring). Bereits gefahrene Rennen sind gesperrt; Gehälter und Sponsorraten werden auf die Anzahl der Rennen verteilt.</p>
      <div class="tm-card"><table><tr><th>#</th><th>Strecke</th><th>Format</th><th>Distanz</th><th>Wetter</th><th>Sessions</th><th></th></tr>${TM.cal.map(row).join("")}</table>
      <div style="margin-top:8px"><select id="tmAddTrack">${keys.map(k => `<option value="${k}">${esc(TRACKS[k].name)}</option>`).join("")}</select> <button class="b" data-h="calAdd" ${TM.cal.length >= 30 ? "disabled" : ""}>+ Rennen anhängen</button>
      <button class="b" data-h="calReal">Offiziellen Kalender (${CALENDAR.length} Rennen) laden</button><button class="b" data-h="calShort" ${editable ? "" : "disabled"}>Kurzsaison (6 Rennen)</button></div></div>`;
  }
  if (tab === "drivers") {
    const ids = [...TM.org.race, TM.org.reserve, TM.org.third].filter(Boolean);
    return `<h2>Fahrer & Verträge</h2><div class="tm-card"><table><tr><th>Fahrer</th><th>Fähigkeit</th><th>Potenzial</th><th>Moral</th><th>Vertrag</th><th></th></tr>${ids.map(c => tmDrvRow(c, `<button class="b" data-h="nego" data-c="${c}">Verlängern / ändern</button>${tmRoleOf(c) !== "race" && TM.org.race.length >= 2 ? `<button class="b" data-h="promote" data-c="${c}">In Stammcockpit</button>` : ""}<button class="b bad" data-h="release" data-c="${c}">Freistellen</button>`)).join("")}</table>
      <p class="tm-muted">Fähigkeit wirkt direkt auf den Physikwert perf (grip in b.js). Moral verschiebt die Fähigkeit um bis zu ±2 Punkte. Freistellen kostet 50 % des Restgehalts als Abfindung.</p></div>
      ${arg && arg.nego ? tmNegoHtml(arg.nego) : ""}${arg && arg.promote ? `<div class="tm-card hl"><h3>${esc(tmDrv(arg.promote).name)} ins Stammcockpit – wen ersetzt er?</h3>${TM.org.race.map(c => `<button class="b" data-h="promoteDo" data-c="${arg.promote}" data-s="${c}">${esc(tmDrv(c).name)} wird ${TM_ROLE[tmRoleOf(arg.promote)]}</button>`).join("")}</div>` : ""}`;
  }
  if (tab === "market") {
    const q = arg && arg.q || "", status = arg && arg.status || "all", series = arg && arg.series || "all", own = new Set(tmOwnCodes());
    const codes = Object.keys(DB), drivers = codes.map(tmDrv).sort((a, b) => b.rating - a.rating || a.name.localeCompare(b.name, "de"));
    const ownCount = codes.filter(c => own.has(c)).length, rivalCount = codes.filter(c => !own.has(c) && tmAiTeamOf(c)).length, freeCount = codes.length - ownCount - rivalCount;
    const rows = drivers.map(d => {
      const role = tmRoleOf(d.code), team = role ? null : tmAiTeamOf(d.code), statusKey = role ? "own" : team ? "rival" : "free";
      const statusLabel = role ? "Dein Team" : team ? "Konkurrenz" : "Frei", teamLabel = role ? TM.teamName : team ? TEAMS[team].name : "Ohne Team";
      const tier = d.tier ? d.tier.replace(/_/g, " ") : "Fahrerpool", seriesKey = /f1/i.test(d.tier) ? "f1" : /(f2|f3|f4|junior|academy)/i.test(d.tier) || d.age <= 21 ? "junior" : "other";
      const searchText = [d.name, d.code, teamLabel, tier, statusLabel].join(" ").toLocaleLowerCase("de-DE"), lock = TM.neg[d.code] && TM.neg[d.code].lock;
      const action = lock ? `<span class="tm-muted">Gespräche ${lock} Rennen pausiert</span>` : `<button class="b" data-h="nego" data-c="${esc(d.code)}" aria-label="${role ? "Vertrag bearbeiten" : "Mit " + esc(d.name) + " verhandeln"}">${role ? "Vertrag bearbeiten" : "Verhandeln"}</button>`;
      return `<tr data-driver-row data-status="${statusKey}" data-series="${seriesKey}" data-search="${esc(searchText)}"><td><div class="tm-driver-name">${esc(d.name)}<span class="tm-driver-code">${esc(d.code)}</span></div><div class="tm-muted">${esc(tier)}</div></td><td><span class="tm-driver-rating">${d.rating.toFixed(1)}</span><div class="tm-bar"><i style="width:${Math.min(100, d.rating)}%"></i></div></td><td>${d.pot.toFixed(0)}</td><td>${d.age}</td><td><span class="tm-status ${statusKey}">${esc(statusLabel)}</span><div class="tm-muted">${esc(teamLabel)}${role ? " · " + esc(TM_ROLE[role]) : ""}</div></td><td>${action}</td></tr>`;
    }).join("");
    return `<h2>Alle Fahrer</h2><p class="tm-muted">Vollständige Datenbank mit ${codes.length} Fahrern: dein Kader, alle Konkurrenzteams und freie Fahrer. Sortiert nach Fähigkeit. Verhandlungen verwenden die bestehenden Vertragsregeln.</p>
      <div class="tm-driver-summary" aria-label="Fahrerübersicht"><div class="tm-driver-stat"><span>Fahrer gesamt</span><b>${codes.length}</b></div><div class="tm-driver-stat"><span>Dein Team</span><b>${ownCount}</b></div><div class="tm-driver-stat"><span>Konkurrenz</span><b>${rivalCount}</b></div><div class="tm-driver-stat"><span>Ohne Cockpit</span><b>${freeCount}</b></div></div>
      <div class="tm-driver-tools"><input id="tmDriverSearch" type="search" autocomplete="off" placeholder="Fahrer, Team oder Serie suchen" value="${esc(q)}" aria-label="Fahrerliste durchsuchen"><select data-driver-filter="status" aria-label="Nach Teamstatus filtern"><option value="all"${status === "all" ? " selected" : ""}>Alle Status</option><option value="own"${status === "own" ? " selected" : ""}>Dein Team</option><option value="rival"${status === "rival" ? " selected" : ""}>Konkurrenz</option><option value="free"${status === "free" ? " selected" : ""}>Ohne Cockpit</option></select><select data-driver-filter="series" aria-label="Nach Rennserie filtern"><option value="all"${series === "all" ? " selected" : ""}>Alle Serien</option><option value="f1"${series === "f1" ? " selected" : ""}>Formel 1</option><option value="junior"${series === "junior" ? " selected" : ""}>Nachwuchsserien</option><option value="other"${series === "other" ? " selected" : ""}>Weitere</option></select><span class="tm-driver-count" id="tmDriverCount" aria-live="polite"></span></div>
      <div class="tm-table-wrap"><table aria-label="Vollständige Fahrerliste"><thead><tr><th>Fahrer</th><th>Fähigkeit</th><th>Potenzial</th><th>Alter</th><th>Status / Team</th><th>Aktion</th></tr></thead><tbody>${rows}<tr id="tmDriverEmpty" hidden><td colspan="6">Keine Fahrer entsprechen deiner Suche.</td></tr></tbody></table></div>
      ${arg && arg.nego ? tmNegoHtml(arg.nego) : ""}`;
  }
  if (tab === "academy") {
    const own = new Set(tmOwnCodes()), scout = Object.keys(DB).filter(c => !own.has(c) && !tmAiTeamOf(c)).map(tmDrv).filter(d => d.age <= 19).sort((a, b) => b.pot - a.pot).slice(0, 12);
    return `<h2>Nachwuchsakademie</h2><div class="tm-card"><p class="tm-muted">Akademiefahrer entwickeln sich nach jedem Rennen Richtung Potenzial (Tempo hängt vom Fahrerförderer ab: ${esc(TM.staff.coach.name)}, ${TM.staff.coach.rating}). Ihre Nachwuchsserie wird nur als Ergebnisliste geführt – sie fährt nicht in der GRIDLINE-Physik. Max. 4 Plätze.</p>
      <table><tr><th>Fahrer</th><th>Fähigkeit</th><th>Pot.</th><th>Moral</th><th>Vertrag</th><th></th></tr>${TM.org.academy.map(c => tmDrvRow(c, `<div class="tm-muted">Nachwuchsserie: ${(tmDrv(c).jr || []).slice(-5).map(p => "P" + p).join(" ") || "–"}</div>${TM.org.reserve ? "" : `<button class="b" data-h="toRole" data-c="${c}" data-r="reserve">Zum Ersatzfahrer</button>`}${TM.org.third ? "" : `<button class="b" data-h="toRole" data-c="${c}" data-r="third">Zum dritten Fahrer</button>`}<button class="b bad" data-h="release" data-c="${c}">Entlassen</button>`)).join("") || '<tr><td colspan="6">Keine Akademiefahrer.</td></tr>'}</table></div>
      <h3 style="margin-top:14px">Scouting: Talente ohne Vertrag</h3><div class="tm-card"><table><tr><th>Fahrer</th><th>Fähigkeit</th><th>Pot.</th><th>Alter</th><th></th></tr>${scout.map(d => `<tr><td>${esc(d.name)}<div class="tm-muted">${esc(d.tier)}</div></td><td>${d.rating.toFixed(1)}</td><td>${d.pot.toFixed(0)}</td><td>${d.age}</td><td><button class="b" data-h="nego" data-c="${d.code}" data-role="academy">Angebot</button></td></tr>`).join("")}</table></div>${arg && arg.nego ? tmNegoHtml(arg.nego) : ""}`;
  }
  if (tab === "dev") {
    const td = TM.staff.td, cap = td.rating >= 80 ? 3 : 2, capUsed = tmCapUsed();
    return `<h2>Fahrzeugentwicklung</h2><p class="tm-muted">Stufen in Aerodynamik, Fahrwerk und Antrieb senken TEAMS.pace deines Teams (je Stufe ${TM_LVL_PACE}) – genau der Wert, den die Race-Control-Physik in grip() verwendet. Parallel möglich: ${cap} Projekte (TD ${esc(td.name)}, ${td.rating}).</p><div class="tm-card"><b>Budgetobergrenze ${TM.year}:</b> ${tmM(capUsed)} von ${tmM(TM_CAP)} (Entwicklung, Personal, Reparaturen)<div class="tm-bar"><i style="width:${Math.min(100, capUsed / TM_CAP * 100)}%;${capUsed > TM_CAP ? "background:var(--red)" : ""}"></i></div><span class="tm-muted">Überschreitung: Geldstrafe 50 % des Übertrags, Ruf-Verlust, längere Entwicklung in der Folgesaison.</span></div>
      <div class="tm-grid3">${Object.keys(TM_AREAS).map(a => { const lvl = TM.car[a], cost = Math.round((2 + lvl * 0.9) * TM_AREAS[a].f * 10) / 10, dur = Math.max(1, Math.ceil((1 + lvl * 0.25) * (1.3 - td.rating / 200))) + (TM.capPen ? 1 : 0), run = TM.dev.find(p => p.area === a);
        return `<div class="tm-card"><h3>${TM_AREAS[a].n} · Stufe ${lvl}</h3><div class="tm-muted">${TM_AREAS[a].d}</div><div class="tm-bar"><i style="width:${lvl * 10}%"></i></div>
        ${run ? `<p>In Arbeit: noch ${run.left} Rennen</p>` : `<p>Nächste Stufe: ${tmM(cost)} · ${dur} Rennen · Erfolg ca. ${Math.round((0.72 + td.rating / 400) * 100)} %</p><button class="b go" data-h="devStart" data-a="${a}" ${TM.dev.length >= cap || lvl >= 10 || TM.money < cost ? "disabled" : ""}>Projekt starten</button>`}</div>`; }).join("")}</div>
      <div class="tm-card" style="margin-top:12px"><h3>Leistungsvergleich (TEAMS.pace, kleiner = schneller)</h3><table>${TEAM_KEYS.slice().sort((a, b) => tmTeamPace(a) - tmTeamPace(b)).map((t, i) => `<tr${t === TM.team ? ' style="color:var(--yellow)"' : ""}><td>${i + 1}</td><td>${esc(tmTeamName(t))}</td><td>${tmTeamPace(t).toFixed(2)}</td><td>${t === TM.team ? "Zuverlässigkeit " + TM.car.rel : "Zuverlässigkeit " + TM.aiRel[t]}</td></tr>`).join("")}</table></div>`;
  }
  if (tab === "staff") {
    return `<h2>Personal</h2><div class="tm-grid2">${Object.keys(TM_STAFF).map(r => { const s = TM.staff[r];
      return `<div class="tm-card"><h3>${TM_STAFF[r].n}</h3><div class="tm-muted">${TM_STAFF[r].d}</div><p><b>${esc(s.name)}</b> · Bewertung ${s.rating} · ${tmM(s.salary)}/J.</p>
      <h4 class="tm-muted">Kandidaten</h4>${TM.staffMarket.filter(x => x.role === r).map(x => `<div>${esc(x.name)} · ${x.rating} · ${tmM(x.salary)}/J. <button class="b" data-h="hire" data-id="${x.id}">Einstellen (Ablöse ${tmM(x.salary * 0.5)} + Abfindung ${tmM(s.salary * 0.5)})</button></div>`).join("") || '<span class="tm-muted">Keine Kandidaten – neue zur nächsten Saison.</span>'}</div>`; }).join("")}</div>`;
  }
  if (tab === "sponsors") {
    const slots = 4;
    return `<h2>Sponsoren</h2><div class="tm-grid2"><div class="tm-card"><h3>Aktive Verträge (${TM.sponsors.length}/${slots})</h3>${TM.sponsors.map(s => { const g = tmGoalProgress(s.goal);
      return `<div class="tm-msg ${g.ok ? "good" : ""}"><b>${esc(s.name)}</b> (${s.tier === "title" ? "Titelsponsor" : s.tier === "main" ? "Hauptsponsor" : "Partner"}) · ${tmM(s.annual)}/Saison bis ${s.until}<br><span class="tm-muted">Zahlungsplan: ${tmM(s.annual / TM.cal.length)} pro Rennen · Bonus ${tmM(s.bonus)} bei Ziel: ${esc(tmGoalText(s.goal))} · Stand ${g.txt}</span></div>`; }).join("") || "Keine Sponsoren."}</div>
      <div class="tm-card"><h3>Angebote</h3>${TM.offers.map(s => `<div class="tm-msg"><b>${esc(s.name)}</b> · ${s.tier === "title" ? "Titelsponsor" : s.tier === "main" ? "Hauptsponsor" : "Partner"}<br>${tmM(s.annual)}/Saison · ${s.years} Saison(s) · Unterschrift ${tmM(s.sign)} · Erfolgsbonus ${tmM(s.bonus)}<br><span class="tm-muted">Ziel: ${esc(tmGoalText(s.goal))}. Verfehlt: Ruf −2, bei Mehrjahresvertrag 50 % Kündigungsrisiko.</span><br><button class="b go" data-h="sponsor" data-id="${s.id}" ${TM.sponsors.length >= slots || (s.tier === "title" && TM.sponsors.some(x => x.tier === "title")) ? "disabled" : ""}>Unterschreiben</button></div>`).join("") || "Keine Angebote."}</div></div>`;
  }
  if (tab === "fin") {
    const cats = {}; TM.ledger.filter(l => l.y === TM.year).forEach(l => cats[l.cat] = (cats[l.cat] || 0) + l.amt);
    const sum = Object.values(cats).reduce((a, b) => a + b, 0), capUsed = tmCapUsed();
    return `<h2>Finanzen · ${TM.year}</h2><div class="tm-grid2"><div class="tm-card"><h3>Nach Kategorie</h3><table>${Object.entries(cats).sort((a, b) => a[1] - b[1]).map(([k, v]) => `<tr><td>${esc(k)}</td><td class="${v < 0 ? "tm-neg" : "tm-pos"}">${tmM(v)}</td></tr>`).join("")}<tr><th>Saldo der Saison</th><th>${tmM(sum)}</th></tr><tr><th>Kontostand</th><th>${tmM(TM.money)}</th></tr><tr><th>Budgetobergrenze (Entw./Personal/Reparatur)</th><th class="${capUsed > TM_CAP ? "tm-neg" : ""}">${tmM(capUsed)} / ${tmM(TM_CAP)}</th></tr></table></div>
      <div class="tm-card"><h3>Buchungen</h3><div style="max-height:460px;overflow:auto"><table>${TM.ledger.slice().reverse().slice(0, 150).map(l => `<tr><td class="tm-muted">${l.y}/${l.r + 1}</td><td>${esc(l.label)}</td><td class="${l.amt < 0 ? "tm-neg" : "tm-pos"}">${tmM(l.amt)}</td></tr>`).join("")}</table></div></div></div>`;
  }
  if (tab === "stand") { const st = tmStandings();
    return `<h2>WM-Stand ${TM.year}</h2><div class="tm-grid2"><div class="tm-card"><h3>Konstrukteure</h3><table>${st.t.map((x, i) => `<tr${x.k === TM.team ? ' style="color:var(--yellow)"' : ""}><td>${i + 1}</td><td>${esc(tmTeamName(x.k))}</td><td>${x.p}</td></tr>`).join("")}</table></div>
      <div class="tm-card"><h3>Fahrer</h3><table>${st.d.slice(0, 22).map((x, i) => `<tr><td>${i + 1}</td><td>${esc(tmDrv(x.c).name)}</td><td>${x.p}</td></tr>`).join("") || "<tr><td>Noch keine Punkte.</td></tr>"}</table></div>
      <div class="tm-card"><h3>Vergangene Saisons</h3>${TM.seasons.map(s => `${s.y}: P${s.pos} (${s.pts} Pkt.) · Weltmeister ${esc(s.champ ? tmDrv(s.champ).name : "–")}`).join("<br>") || "–"}</div></div>`; }
  if (tab === "save") { const st = tmStore();
    return `<h2>Spielstand</h2><div class="tm-card"><p class="tm-muted">Speicherformat Version ${TM_SCHEMA}. Gespeichert wird nur lokal in diesem Browser (localStorage „${TM_KEY}“) – keine Cloud-Synchronisierung. Automatisch nach jedem Rennen und jeder Vertragsänderung.</p>
      ${["auto", "s1", "s2", "s3"].map(k => `<div class="tm-msg"><b>${k === "auto" ? "Automatisch" : "Slot " + k.slice(1)}</b> · ${st.slots[k] ? esc(st.slots[k].name) + " · " + st.slots[k].date : "leer"} ${k !== "auto" ? `<button class="b" data-h="saveSlot" data-s="${k}">Hier speichern</button>` : ""} ${st.slots[k] ? `<button class="b" data-h="loadSlot" data-s="${k}">Laden</button>` : ""}</div>`).join("")}
      <button class="b" data-h="export">Als Datei exportieren</button></div>`; }
  return "";
}
function tmNegoHtml() { return ""; }
function tmNegoOpen(code, role) {
  const hub = tmHubEl(); let m = $("tmNego");
  if (!m || !m.isConnected) { m = document.createElement("div"); m.id = "tmNego"; hub.appendChild(m); m.oninput = tmNegoEstimate; m.onchange = tmNegoEstimate;
    m.addEventListener("mousedown", e => { if (e.target === m) m.dataset.down = 1; }); m.addEventListener("click", e => { if (e.target === m && m.dataset.down) tmNegoClose(); m.dataset.down = ""; }); }
  const d = tmDrv(code), cur = TM.contracts[code], p = tmPref(code), n = TM.neg[code] || {}, c = n.counter, from = tmAiTeamOf(code), own = tmRoleOf(code);
  const role0 = role || (cur ? cur.role : p.wantsRace ? "race" : "reserve");
  const v = c || { salary: cur ? cur.salary : p.ask, years: p.years, role: role0, ptsB: cur ? cur.ptsB : 0, winB: cur ? cur.winB : 0, sign: 0 };
  const pat = n.patience == null ? 3 : n.patience, locked = n.lock > 0;
  const team = own ? TM.teamName : from ? TEAMS[from].name : "ohne F1-Cockpit", tc = own ? TEAMS[TM.team].color : from ? TEAMS[from].color : "#6b7685";
  const stat = (k, val, max) => `<div class="tm-ng-stat"><span>${k}</span><b>${val}</b>${max != null ? `<div class="tm-bar"><i style="width:${Math.max(0, Math.min(100, max))}%"></i></div>` : ""}</div>`;
  const log = (n.log || []).slice(-6);
  m.dataset.code = code;
  m.innerHTML = `<div class="tm-ng" role="dialog" aria-modal="true" aria-label="Verhandlung mit ${esc(d.name)}">
    <div class="tm-ng-head" style="--dc:${tc}"><div><div class="tm-over">${own ? "Vertrag anpassen" : "Vertragsverhandlung"} · ${esc(team)}</div><h2 class="tm-ng-name">${esc(d.name)}</h2>
      <div class="tm-muted">${d.age} Jahre · ${esc(d.tier || "–")}${cur ? ` · aktuell ${TM_ROLE[cur.role]}, ${tmM(cur.salary)}/J. bis ${cur.end}` : ""}</div></div><button class="tm-ng-x" data-h="closeNego" aria-label="Schließen">✕</button></div>
    <div class="tm-ng-body">
      <section><h3>Profil</h3><div class="tm-ng-stats">${stat("Fähigkeit", d.rating.toFixed(1), d.rating)}${stat("Potenzial", d.pot.toFixed(0), d.pot)}${stat("Moral", Math.round(d.morale), d.morale)}</div>
        <h3 style="margin-top:18px">Forderungen</h3><div class="tm-ng-wants">
          <div><span>Gehalt</span><b>~ ${tmM(p.ask)}</b><small>pro Jahr</small></div><div><span>Laufzeit</span><b>${p.years} ${p.years === 1 ? "Jahr" : "Jahre"}</b><small>bevorzugt</small></div>
          <div><span>Rolle</span><b>${p.wantsRace ? "Stammfahrer" : "flexibel"}</b><small>${p.wantsRace ? "Reservistenrolle wird abgewertet" : "jede Rolle möglich"}</small></div>
          <div><span>Ablöse</span><b>${p.fee ? tmM(p.fee) : "keine"}</b><small>${p.fee ? "an " + esc(TEAMS[from].name) : "vertragsfrei"}</small></div></div>
        <div class="tm-ng-pat"><span>Geduld</span>${[0, 1, 2].map(i => `<i class="${i < pat ? "on" : ""}"></i>`).join("")}<small>${locked ? `Gespräche ${n.lock} Rennen pausiert` : pat <= 1 ? "letzter Versuch" : "Verhandlungsspielraum"}</small></div>
        ${log.length ? `<h3 style="margin-top:18px">Verlauf</h3><div class="tm-ng-log">${log.map(l => `<div class="${l.st || "me"}"><b>${l.st ? esc(d.name.split(" ").pop()) : "Du"}</b>${esc(l.text)}</div>`).join("")}</div>` : ""}</section>
      <section class="tm-ng-offer"><h3>Dein Angebot</h3>
        <div class="tm-ng-form"><label class="wide">Rolle<select id="tmOR">${Object.entries(TM_ROLE).map(([k, n2]) => `<option value="${k}"${k === v.role ? " selected" : ""}>${n2}</option>`).join("")}</select></label>
          <label>Gehalt / Jahr<div class="tm-ng-in"><input type="number" step="0.05" min="0" id="tmOS" value="${v.salary}"><em>Mio. $</em></div></label>
          <label>Laufzeit<select id="tmOY">${[1, 2, 3, 4].map(y => `<option value="${y}"${y === v.years ? " selected" : ""}>${y} ${y === 1 ? "Jahr" : "Jahre"}</option>`).join("")}</select></label>
          <label>Bonus je WM-Punkt<div class="tm-ng-in"><input type="number" step="0.01" min="0" id="tmOP" value="${v.ptsB || 0}"><em>Mio. $</em></div></label>
          <label>Siegprämie<div class="tm-ng-in"><input type="number" step="0.1" min="0" id="tmOW" value="${v.winB || 0}"><em>Mio. $</em></div></label>
          <label>Handgeld<div class="tm-ng-in"><input type="number" step="0.1" min="0" id="tmOH" value="${v.sign || 0}"><em>Mio. $</em></div></label>
          ${TM.org.race.length >= 2 && !TM.org.race.includes(code) ? `<label class="wide" id="tmSeatWrap">Ersetzt im Stammcockpit<select id="tmOSeat">${TM.org.race.map(x => `<option value="${x}">${esc(tmDrv(x).name)} → ${TM.org.reserve ? "freigestellt" : "Ersatzfahrer"}</option>`).join("")}</select></label>` : ""}</div>
        <div class="tm-ng-est" id="tmNgEst"></div>
        ${c ? `<div class="tm-ng-counter"><h3>Gegenangebot von ${esc(d.name.split(" ").pop())}</h3><div>${tmM(c.salary)}/J. · ${c.years} ${c.years === 1 ? "Jahr" : "Jahre"} · ${TM_ROLE[c.role]}</div><button class="b" data-h="acceptCounter" data-c="${code}">Gegenangebot annehmen</button></div>` : ""}
        ${n.last && n.last.st !== "counter" ? `<div class="tm-msg ${n.last.st === "accept" ? "good" : "bad"}">${esc(n.last.text)}</div>` : ""}
      </section></div>
    <div class="tm-ng-foot"><button class="b" data-h="closeNego">Schließen</button><span style="flex:1"></span><button class="b go" data-h="offer" data-c="${code}" ${locked ? "disabled" : ""}>Angebot abgeben</button></div></div>`;
  m.classList.add("show"); tmNegoEstimate();
  const f = $("tmOS"); if (f && f.focus) f.focus();
}
function tmNegoClose() { const m = $("tmNego"); if (m && m.classList) { m.classList.remove("show"); m.innerHTML = ""; } }
function tmNegoEstimate() {
  const m = $("tmNego"), el = $("tmNgEst"); if (!m || !el || !m.dataset.code || !$("tmOS")) return;
  const code = m.dataset.code, o = tmReadOffer(), { ratio } = tmEvaluate(code, o), from = tmAiTeamOf(code), fee = from ? tmPref(code).fee : 0;
  const lvl = ratio >= 1 ? ["Sehr wahrscheinlich angenommen", "good", 100] : ratio >= 0.8 ? ["Knapp – Gegenangebot erwartet", "flag", 70] : ratio >= 0.55 ? ["Deutlich zu niedrig", "warn", 40] : ["Wird abgelehnt – Gesprächsabbruch droht", "bad", 15];
  const sw = $("tmSeatWrap"); if (sw && sw.style) sw.style.display = o.role === "race" ? "" : "none";
  const total = o.salary * o.years + o.sign + fee;
  el.innerHTML = `<div class="tm-ng-meter ${lvl[1]}"><i style="width:${lvl[2]}%"></i></div><b class="${lvl[1]}">${lvl[0]}</b><span class="tm-muted">Einschätzung des Sportdirektors · Gesamtkosten Vertrag ${tmM(total)}${fee ? " inkl. Ablöse" : ""} · Kasse ${tmM(TM.money)}</span>`;
}
function tmReadOffer() { return { salary: Math.max(0, +$("tmOS").value || 0), years: +$("tmOY").value || 1, role: $("tmOR").value, ptsB: Math.max(0, +$("tmOP").value || 0), winB: Math.max(0, +$("tmOW").value || 0), sign: Math.max(0, +$("tmOH").value || 0) }; }
function tmHubChange(e) {
  const t = e.target;
  if (t.dataset.driverFilter) tmApplyDriverFilters(e.currentTarget, true);
  else if (t.dataset.cal != null) { const i = +t.dataset.cal; TM.cal[i][t.dataset.k] = t.value; tmSave(); tmHub("cal"); }
  else if (t.dataset.lu != null) { const lu = (TM.strat.lineup || TM.org.race).slice(); lu[+t.dataset.lu] = t.value; if (lu[0] === lu[1]) { tmFlash("Ein Fahrer kann nicht zwei Autos fahren.", "bad"); } else TM.strat.lineup = lu; tmSave(); tmHub("weekend"); }
  else if (t.dataset.fpd) { TM.strat.fpDriver = t.value || null; TM.strat.fpThird = false; tmSave(); }
}
function tmHubClick(e) {
  const b = e.target.closest("button"); if (!b || b.disabled) return;
  if (b.dataset.tab) return tmHub(b.dataset.tab);
  const h = b.dataset.h, c = b.dataset.c;
  if (h === "goWeekend") return tmHub("weekend");
  if (h === "resume") return tmStartWeekend(true);
  if (h === "race") { const lu = TM.strat.lineup; if (lu && (!lu.every(x => tmOwnCodes().includes(x)) || lu[0] === lu[1])) TM.strat.lineup = null; return tmStartWeekend(); }
  if (h === "season") { const notes = tmSeasonEnd(); tmFlash(`Saison abgeschlossen. ${notes.length} Meldungen im Postfach. Plane jetzt Kalender, Verträge und Sponsoren für ${TM.year}.`, "good"); return tmHub("home"); }
  if (h === "exit") { tmSave(); tmHubHide(); return typeof titleScreen === "function" ? titleScreen() : menuMain(); }
  if (h === "calUp" || h === "calDn") { const i = +b.dataset.i, j = h === "calUp" ? i - 1 : i + 1; [TM.cal[i], TM.cal[j]] = [TM.cal[j], TM.cal[i]]; tmSave(); return tmHub("cal"); }
  if (h === "calDel") { TM.cal.splice(+b.dataset.i, 1); tmSave(); return tmHub("cal"); }
  if (h === "calAdd") { TM.cal.push({ track: $("tmAddTrack").value, format: "quali", laps: "12", wx: "rand", mode: "short" }); tmSave(); return tmHub("cal"); }
  if (h === "calReal" || h === "calShort") { const done = TM.cal.slice(0, TM.round >= TM.cal.length ? 0 : TM.round), rest = (h === "calReal" ? CALENDAR : CALENDAR.filter((_, i) => i % 4 === 0)).map(track => ({ track, format: "quali", laps: "12", wx: "rand", mode: "short" }));
    TM.cal = done.concat(rest.slice(done.length)); if (!TM.cal.length) TM.cal = rest; tmSave(); return tmHub("cal"); }
  if (h === "nego") return tmNegoOpen(c, b.dataset.role);
  if (h === "closeNego") return tmNegoClose();
  if (h === "mSearch") return tmHub("market", { q: $("tmQ").value, f: $("tmF").value });
  if (h === "offer" || h === "acceptCounter") {
    const offer = h === "offer" ? tmReadOffer() : Object.assign({}, TM.neg[c].counter);
    const seat = offer.role === "race" && !TM.org.race.includes(c) && TM.org.race.length >= 2 ? ($("tmOSeat") ? $("tmOSeat").value : TM.org.race[1]) : null;
    const own = tmRoleOf(c);
    const done = (err, okText) => { if (err) { TM.neg[c] = TM.neg[c] || {}; TM.neg[c].last = { st: "reject", text: err }; return tmNegoOpen(c); } tmNegoClose(); tmFlash(okText, "good"); return tmHub(TM_TAB, TM_ARG); };
    if (h === "acceptCounter") return done(tmSign(c, offer, seat), `${tmDrv(c).name} unterschreibt.`);
    const r = tmNegotiate(c, offer); TM.neg[c] = TM.neg[c] || {}; const nn = TM.neg[c]; nn.log = nn.log || [];
    nn.log.push({ text: `${tmM(offer.salary)}/J., ${offer.years} J., ${TM_ROLE[offer.role]}${offer.ptsB ? `, ${tmM(offer.ptsB)}/Pkt.` : ""}${offer.winB ? `, Sieg ${tmM(offer.winB)}` : ""}${offer.sign ? `, Handgeld ${tmM(offer.sign)}` : ""}` });
    nn.log.push({ st: r.st, text: r.st === "counter" ? `Fordert ${tmM(r.counter.salary)}/J., ${r.counter.years} J., ${TM_ROLE[r.counter.role]}.` : r.text }); nn.log = nn.log.slice(-12); nn.last = r;
    if (r.st === "accept") { if (own) tmLog(`${tmDrv(c).name}: Vertrag angepasst.`, "good"); return done(tmSign(c, offer, seat), r.text); }
    tmSave(); return tmNegoOpen(c);
  }
  if (h === "release") { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Wirklich? Klick erneut"; return; } tmPayout(c); tmRelease(c); tmLog(`${tmDrv(c).name} wurde freigestellt.`, "bad"); tmSave(); return tmHub(TM_TAB); }
  if (h === "promote") return tmHub("drivers", { promote: c });
  if (h === "promoteDo") { const s = b.dataset.s, role = tmRoleOf(c); TM.org.race = TM.org.race.map(x => x === s ? c : x); if (role === "reserve") TM.org.reserve = s; else TM.org.third = s;
    TM.contracts[s].role = role; TM.contracts[c].role = "race"; tmDrv(s).morale = clamp(tmDrv(s).morale - 15, 5, 100); tmDrv(c).morale = clamp(tmDrv(c).morale + 10, 5, 100); TM.strat.lineup = null; tmLog(`${tmDrv(c).name} übernimmt das Stammcockpit von ${tmDrv(s).name}.`, "flag"); tmSave(); return tmHub("drivers"); }
  if (h === "toRole") { const r = b.dataset.r; TM.org.academy = TM.org.academy.filter(x => x !== c); if (r === "reserve") TM.org.reserve = c; else TM.org.third = c; TM.contracts[c].role = r; TM.contracts[c].salary = Math.max(TM.contracts[c].salary, 0.3); tmLog(`${tmDrv(c).name} steigt aus der Akademie zum ${TM_ROLE[r]} auf.`, "good"); tmSave(); return tmHub("academy"); }
  if (h === "devStart") { const a = b.dataset.a, lvl = TM.car[a], td = TM.staff.td.rating, cost = Math.round((2 + lvl * 0.9) * TM_AREAS[a].f * 10) / 10, dur = Math.max(1, Math.ceil((1 + lvl * 0.25) * (1.3 - td / 200))) + (TM.capPen ? 1 : 0);
    if (tmCapUsed() + cost > TM_CAP && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Überschreitet die Budgetobergrenze – trotzdem?"; return; }
    tmBook("Entwicklung", `${TM_AREAS[a].n} Stufe ${lvl + 1}`, -cost); TM.dev.push({ area: a, left: dur, cost }); tmLog(`Projekt gestartet: ${TM_AREAS[a].n} → Stufe ${lvl + 1} (${dur} Rennen, ${tmM(cost)}).`); tmSave(); return tmHub("dev"); }
  if (h === "hire") { const x = TM.staffMarket.find(s => s.id === b.dataset.id); if (!x) return; const old = TM.staff[x.role]; tmBook("Personal", `Einstellung ${x.name} (${TM_STAFF[x.role].n})`, -x.salary * 0.5); tmBook("Personal", `Abfindung ${old.name}`, -old.salary * 0.5);
    TM.staff[x.role] = x; TM.staffMarket = TM.staffMarket.filter(s => s !== x); tmLog(`${x.name} ist neuer ${TM_STAFF[x.role].n}.`, "good"); tmSave(); return tmHub("staff"); }
  if (h === "sponsor") { const s = TM.offers.find(x => x.id === b.dataset.id); if (!s) return; TM.offers = TM.offers.filter(x => x !== s); s.since = TM.year; s.until = TM.year + s.years - 1 + (TM.round >= TM.cal.length ? 1 : 0); TM.sponsors.push(s); tmBook("Sponsoren", `Unterschriftsbonus ${s.name}`, s.sign); tmLog(`Sponsorvertrag mit ${s.name} unterschrieben.`, "good"); tmSave(); return tmHub("sponsors"); }
  if (h === "saveSlot") { tmFlash(tmSave(b.dataset.s) ? "Gespeichert." : "Speichern nicht möglich (Browser-Speicher gesperrt).", "good"); return tmHub("save"); }
  if (h === "loadSlot") { if (tmLoad(b.dataset.s)) { tmFlash("Spielstand geladen.", "good"); return tmHub("home"); } tmFlash("Spielstand ist mit dieser Version nicht kompatibel.", "bad"); return tmHub("save"); }
  if (h === "export") { try { const blob = new Blob([JSON.stringify({ schema: TM_SCHEMA, data: TM })], { type: "application/json" }), a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `gridline-team-manager-${TM.year}.json`; a.click(); } catch (err) { } return; }
}

/* ---------- Start: neuer Spielstand / fortsetzen ---------- */
function tmStartMenu() {
  tmCaptureBase(); if (typeof hideTitle === "function") hideTitle();
  const st = tmStore(), auto = st.slots.auto, el = tmHubEl(); el.classList.add("show");
  const teams = TEAM_KEYS.slice().sort((a, b) => BASE_PACE[a] - BASE_PACE[b]);
  const tier = p => p <= 0.6 ? "Titelkandidat" : p <= 1.2 ? "Mittelfeld" : "Außenseiter";
  el.style.setProperty("--tc", "#e10600");
  el.innerHTML = `<div class="tm-shell"><aside class="tm-side"><div class="tm-brand"><b>Gridline<span>Team Manager</span></b><small>Neue Karriere</small></div>
    <nav>${auto ? `<button data-x="cont" class="on"><i>▶</i>Fortsetzen</button>` : ""}${Object.keys(st.slots).filter(k => k !== "auto").map(k => `<button data-x="slot" data-s="${k}"><i>${k.slice(1)}</i>Slot ${k.slice(1)} laden</button>`).join("")}</nav>
    <div class="tm-side-foot"><button class="b" data-x="back" style="width:100%">Zurück</button></div></aside>
    <div class="tm-body"><div class="tm-head"><div class="tm-over">Formel-Saison ${2026} · Teamchef</div><h1 class="tm-title">Übernimm <span>dein Team</span></h1></div><main>
    ${auto ? `<div class="tm-card hl" style="margin-bottom:18px"><h3>Letzter Spielstand</h3><b>${esc(auto.name)}</b><div class="tm-muted">${auto.date}</div><button class="b go" data-x="cont" style="margin-top:10px">Weiterspielen</button></div>` : ""}
    <h2>Team wählen</h2><input type="hidden" id="tmNT" value="WIL"><div class="tm-teams">${teams.map(t => `<button class="tm-team${t === "WIL" ? " on" : ""}" data-x="team" data-t="${t}" style="--c:${TEAMS[t].color}"><img src="img/${t}.png" alt="" onerror="this.remove()"><b>${esc(TEAMS[t].name)}</b><span>${tier(BASE_PACE[t])}</span><i style="width:${Math.round((2.2 - BASE_PACE[t]) / 2.2 * 100)}%"></i></button>`).join("")}</div>
    <h2 style="margin-top:26px">Karriere einrichten</h2><div class="tm-card"><div class="tm-grid3"><label>Teamname<br><input id="tmNN" maxlength="32" placeholder="optional" style="width:100%"></label><label>Budget<br><select id="tmND" style="width:100%"><option value="easy">Großzügig</option><option value="normal" selected>Normal</option><option value="hard">Knapp</option></select></label>
    <label>Kalender<br><select id="tmNC" style="width:100%"><option value="short">Kurz – 6 Rennen</option><option value="def" selected>Standard – 10 Rennen</option><option value="full">Komplett – ${CALENDAR.length} Rennen</option></select></label></div>
    <p class="tm-muted">Kalender, Strecken und Formate lassen sich danach im Kalender-Editor anpassen. Spielstände bleiben lokal in diesem Browser.</p><button class="b go" data-x="new" style="font-size:14px;padding:11px 28px 11px 18px">Karriere starten →</button></div></main></div></div>`;
  el.onclick = e => { const b = e.target.closest("button"); if (!b) return; const x = b.dataset.x;
    if (x === "team") { $("tmNT").value = b.dataset.t; el.querySelectorAll(".tm-team").forEach(n => n.classList.toggle("on", n === b)); return; }
    if (x === "back") { tmHubHide(); el.onclick = tmHubClick; return typeof titleScreen === "function" ? titleScreen() : menuMain(); }
    if (x === "cont" || x === "slot") { if (tmLoad(x === "cont" ? "auto" : b.dataset.s)) { el.onclick = tmHubClick; tmHub("home"); } else b.textContent = "Nicht kompatibel"; return; }
    if (x === "new") { const team = $("tmNT").value, cv = $("tmNC").value; const cal = cv === "full" ? CALENDAR.map(track => ({ track, format: "quali", laps: "12", wx: "rand", mode: "short" })) : cv === "short" ? CALENDAR.filter((_, i) => i % 4 === 0).map(track => ({ track, format: "quali", laps: "12", wx: "rand", mode: "short" })) : tmDefaultCal();
      tmCreate(team, $("tmNN").value.trim() || TEAMS[team].name, cal, $("tmND").value); el.onclick = tmHubClick; tmHub("home"); } };
}

/* ---------- Einstieg im Titelmenü und Pause ---------- */
if (typeof ttItems === "function") { const _tmTtItems = ttItems; ttItems = function () { const it = _tmTtItems(); it.splice(Math.min(1, it.length), 0, { k: "tm", t: "Team Manager", s: "Teamchef: Fahrer, Verträge, Budget, Entwicklung, Rennstrategie", f: () => tmStartMenu() }); return it; }; }
const _tmMenuPause = menuPause;
menuPause = function () {
  if (!TMRT.on) return _tmMenuPause();
  const m = $("modal"); if (UI.speed) UI.prevSpeed = UI.speed; setSpeed(0); m.className = "modal";
  m.innerHTML = `<h2>☰ Team Manager · Pause</h2><p class="hint">Zu Beginn jeder Session wird automatisch gespeichert. Beim Fortsetzen beginnt die laufende Session von vorn.</p><div class="menu"><button id="tmPC">Weiter</button><button id="tmPP">Ins Teamchef-Büro<small>Wochenende pausieren – Fortsetzen ab der aktuellen Session</small></button><button id="tmPA">Wochenende abbrechen<small>zurück ins Büro, keine Punkte, Logistikkosten fallen an</small></button></div>`;
  $("overlay").classList.add("show"); $("tmPC").onclick = () => { $("overlay").classList.remove("show"); setSpeed(UI.prevSpeed || 1); };
  $("tmPP").onclick = () => { $("overlay").classList.remove("show"); tmEndRaceMode(); tmSave(); tmHub("weekend"); };
  $("tmPA").onclick = () => { $("overlay").classList.remove("show"); tmAbortWeekend(); };
};
try { const mb = $("menuBtn"); if (mb) mb.onclick = () => menuPause(); } catch (e) { }
try { if (typeof TT !== "undefined" && TT.on && typeof ttRender === "function") ttRender(); } catch (e) { }
window.__tm = { get TM() { return TM; }, set TM(v) { TM = v; }, TMRT, create: tmCreate, start: tmStartWeekend, tick: tmTick, autoRC: tmAutoRC, hub: tmHub, save: tmSave, load: tmLoad, seasonEnd: tmSeasonEnd, negotiate: tmNegotiate, sign: tmSign, migrate: tmMigrate, teamPace: tmTeamPace };
document.addEventListener("keydown", e => { if (e.key === "Escape") { const m = $("tmNego"); if (m && m.classList && m.classList.contains("show")) { e.stopPropagation(); tmNegoClose(); } } });
