/* Headless-Audit des Team-Manager-Modus (race-control/tm.js) auf der echten Race-Control-Simulation.
   Prüft: Spielstand anlegen, Kalender, Wochenende mit FP/Quali/Rennen in der bestehenden Physik, KI-Rennleitung,
   Strategie- und Tempo-Eingriffe, Verbuchung, Verhandlung, Saisonende, Speichern/Laden. */
import vm from "node:vm";
import { loadGame } from "./race-control-harness.mjs";

const ctx = loadGame();
ctx.setTimeout = (f) => { f(); return 0; };
const run = (code) => vm.runInContext(code, ctx);
let fails = 0;
const check = (ok, msg) => { console.log((ok ? "  ok   " : "  FAIL ") + msg); if (!ok) fails++; };

run(`__tm.create("WIL","Audit Racing",[{track:"monza",format:"race",laps:"8",wx:"dry",mode:"short"},{track:"spa",format:"quali",laps:"8",wx:"rand",mode:"short"}],"normal");`);
check(run(`__tm.TM.schema===1&&__tm.TM.cal.length===2&&__tm.TM.org.race.length===2`), "Spielstand v1 mit Kalender und zwei Stammfahrern angelegt");
check(run(`Object.keys(__tm.TM.cal).every(i=>!!TRACKS[__tm.TM.cal[i].track])`), "Kalender verweist nur auf vorhandene TRACKS");

/* Wochenende 1: nur Rennen, Strategie bestätigen */
function playWeekend(label, maxSteps = 400000) {
  run(`__tm.start();`);
  let strat = 0, steps = 0, sess = new Set();
  while (steps < maxSteps) {
    if (run(`!!__tm.TMRT.pendingStrat`)) {
      run(`__tm.TMRT.pendingStrat();`); strat++;
      run(`for(const c of S.cars)if(c.drv.team===__tm.TM.team){c.plan=[{lap:3,comp:"H"}];}`);
    }
    if (!run(`__tm.TMRT.on`)) break;
    sess.add(run(`S?S.name:""`));
    run(`if(S&&S.type!=="race"&&S.started&&S.clock>=LAPT*1.35)for(const c of S.cars)if(c.drv.team===__tm.TM.team&&c.mode==="garage"&&!c.pit&&!c.retired&&!c.noStart&&!Number.isFinite(c.nextOut))c.nextOut=S.dur-S.clock; for(let i=0;i<300;i++){simStep(DT);if(S.ended)break;} __tm.tick(10*DT);`);
    steps += 300;
  }
  return { strat, steps, sess: [...sess] };
}
const t0 = run(`TEAMS.WIL.pace`);
const w1 = playWeekend("Monza");
check(w1.strat === 1, `Strategie-Dialog vor dem Rennen (${w1.strat}×)`);
check(!run(`__tm.TMRT.on`), `Rennen in Monza beendet nach ${w1.steps} Simulationsschritten, Sessions: ${w1.sess.join(", ")}`);
check(run(`__tm.TM.round===1&&__tm.TM.history.length===1`), "Ergebnis verbucht, Runde 1 → 2");
console.log("   Ergebnis:", run(`JSON.stringify(__tm.TM.history[0].own.map(o=>({c:o.code,grid:o.grid,pos:o.pos,stops:o.stops,mech:o.mech})))`));
check(run(`__tm.TM.history[0].own.every(o=>o.stops>=1||!o.pos)`), "Box-Plan des Spielers wurde in der Simulation ausgeführt (≥1 Stopp)");
check(run(`__tm.TM.ledger.some(l=>l.cat==="Logistik")&&__tm.TM.ledger.some(l=>l.cat==="Gehälter Fahrer")&&__tm.TM.ledger.some(l=>l.cat==="Sponsoren")`), "Einnahmen/Ausgaben im Kassenbuch");
check(run(`TEAMS.WIL.pace`) === t0, "Race-Control-Grundwerte (TEAMS.pace) nach dem Wochenende wiederhergestellt");

/* Physik-Hooks direkt messen */
run(`__tm.TM.car.aero+=2;`);
check(Math.abs(run(`__tm.teamPace("WIL")`) - (run(`BASE_PACE.WIL`) + 0.6 - (run(`__tm.TM.car.aero+__tm.TM.car.chassis+__tm.TM.car.power`)) * 0.07)) < 1e-9, "Entwicklungsstufen verändern TEAMS.pace des Spielerteams");

/* Verhandlung: Gegenangebot und Unterschrift */
const code = run(`Object.keys(DB).find(c=>!__tm.TM.org.race.includes(c)&&DB[c].ageGame<=18&&!Object.values(__tm.TM.ai).flat().includes(c)&&!__tm.TM.org.academy.includes(c))`);
const lo = run(`JSON.stringify(__tm.negotiate(${JSON.stringify(code)},{salary:0.001,years:2,role:"academy",ptsB:0,winB:0,sign:0}))`);
console.log("   Niedriges Angebot:", lo);
check(JSON.parse(lo).st === "reject" && JSON.parse(run(`JSON.stringify(__tm.negotiate(${JSON.stringify(code)},{salary:5,years:2,role:"academy",ptsB:0,winB:0,sign:0}))`)).st === "locked", "Nach Abbruch ist der Fahrer für Gespräche gesperrt");
const code2 = run(`Object.keys(DB).find(c=>c!==${JSON.stringify(code)}&&!__tm.TM.org.race.includes(c)&&DB[c].ageGame<=18&&!Object.values(__tm.TM.ai).flat().includes(c)&&!__tm.TM.org.academy.includes(c))`);
const mid = JSON.parse(run(`JSON.stringify(__tm.negotiate(${JSON.stringify(code2)},{salary:tmAsk(${JSON.stringify(code2)})*0.85,years:2,role:"academy",ptsB:0,winB:0,sign:0}))`));
check(mid.st === "counter" && mid.counter.salary > 0, "Angebot knapp unter Forderung führt zu Gegenangebot");
console.log("   Mittleres Angebot:", JSON.stringify(mid));
const hi = run(`JSON.stringify(__tm.negotiate(${JSON.stringify(code2)},{salary:5,years:2,role:"academy",ptsB:0,winB:0,sign:0}))`);
check(JSON.parse(hi).st === "accept", "Hohes Angebot wird akzeptiert");
const err = run(`__tm.sign(${JSON.stringify(code2)},{salary:5,years:2,role:"academy",ptsB:0,winB:0,sign:0})`);
check(err === null && run(`__tm.TM.org.academy.includes(${JSON.stringify(code2)})`), "Akademievertrag unterschrieben");
const seatErr = run(`__tm.sign(__tm.TM.org.race[0],{salary:3,years:2,role:"race",ptsB:0.01,winB:0.5,sign:0},null)`);
check(seatErr === null && run(`__tm.TM.org.race.length===2`), "Vertragsverlängerung eines Stammfahrers ohne Cockpitkonflikt");

/* Wochenende 2: Quali-Format mit FP-freiem Ablauf Q1–Q3 → Rennen */
const w2 = playWeekend("Spa");
check(w2.sess.includes("Q1") && w2.sess.includes("Q3") && w2.sess.includes("Rennen"), `Quali + Rennen durchlaufen (${w2.sess.join(", ")})`);
check(run(`__tm.TM.round===2`), "Zweites Rennen verbucht");

/* Wear/Grip-Wrapper messen (eigener Wagen, Rennsession) */
run(`__tm.TMRT.on=true;setTrack("monza");mkWeekend({fb:false,wx:"dry",mode:"short",format:"race",laps:8,lapsSel:"8"},{type:"tm",score:0,dec:{ok:0,total:0},rep:60,lic:{},history:[],points:{}});__tm.TMRT.pendingStrat=null;`);
run(`startSession(W.defs[0]);__tm.TMRT.ord={};`);
const ratio = run(`(()=>{const c=S.cars.find(x=>x.drv.team===__tm.TM.team);__tm.TMRT.ord[c.drv.code]={pace:"push"};const a=wearRate(c),g1=grip(c,10);__tm.TMRT.ord[c.drv.code]={pace:"save"};const b=wearRate(c),g2=grip(c,10);return JSON.stringify({wear:a/b,grip:g1/g2});})()`);
console.log("   Angriff/Schonen:", ratio);
check(JSON.parse(ratio).wear > 1.7 && JSON.parse(ratio).grip > 1.005, "Tempo-Anweisungen wirken auf wearRate und grip");
run(`__tm.TMRT.on=false;S=null;`);

/* Zwischenspeichern im Wochenende: nach Q1 abbrechen (Tab zu), fortsetzen */
run(`__tm.TM.cal.push({track:"suzuka",format:"quali",laps:"8",wx:"dry",mode:"short"});__tm.start();`);
for (let i = 0; i < 400 && run(`S&&S.name`) === "Q1"; i++) run(`if(S&&S.type!=="race"&&S.started&&S.clock>=LAPT*1.35)for(const c of S.cars)if(c.drv.team===__tm.TM.team&&c.mode==="garage"&&!c.pit&&!c.retired&&!c.noStart&&!Number.isFinite(c.nextOut))c.nextOut=S.dur-S.clock; for(let i=0;i<300;i++){simStep(DT);if(S.ended)break;} __tm.tick(10*DT);`);
check(run(`!!__tm.TM.wk&&__tm.TM.wk.name==="Q2"`), "Checkpoint zu Beginn von Q2 gespeichert");
run(`__tm.TMRT.on=false;S=null;__tm.load("auto");`);
check(run(`__tm.TM.wk&&__tm.TM.wk.name`) === "Q2", "Checkpoint übersteht Laden aus localStorage");
run(`__tm.start(true);`);
check(run(`S.name`) === "Q2" && run(`W.q.length`) === 16, "Fortsetzen startet bei Q2 mit den 16 Q1-Qualifizierten");
check(run(`S.cars.every(c=>/^[A-Z]{3}$/.test(c.drv.code))`), "Alle Fahrer tragen 3-Buchstaben-Kürzel in der Zeitnahme");
const w3 = playWeekend("Suzuka-Rest");
check(run(`__tm.TM.round===3&&!__tm.TM.wk`), "Fortgesetztes Wochenende verbucht, Checkpoint gelöscht");
check(run(`Array.isArray(__tm.TM.history[2].scrut)&&__tm.TM.history[2].scrut.length>=3`), `Technische Abnahme lief (${run(`__tm.TM.history[2].scrut.join(",")`)})`);
check(run(`(()=>{const s=__tm.TMRT.sets;return Object.values(s).every(x=>x.S+x.M+x.H<13);})()`), `Reifenkontingent verbraucht (${run(`JSON.stringify(__tm.TMRT.sets)`)})`);
check(run(`tmCapUsed()>0&&tmCapUsed()<TM_CAP`), `Budgetobergrenze wird gezählt (${run(`tmCapUsed().toFixed(1)`)} / ${run(`TM_CAP`)})`);

/* Saisonende + Speichern/Laden */
const notes = run(`__tm.seasonEnd().length`);
check(run(`__tm.TM.year===2027&&__tm.TM.round===0&&__tm.TM.seasons.length===1`), `Saisonabschluss (${notes} Meldungen), Jahr 2027`);
check(run(`__tm.save("s1")`) === true, "In Slot 1 gespeichert");
run(`__tm.TM.money=-999;`);
check(run(`__tm.load("s1")&&__tm.TM.money!==-999&&__tm.TM.year===2027`), "Slot 1 geladen");
check(run(`__tm.migrate({schema:99})`) === null, "Neueres Speicherformat wird abgelehnt");
check(run(`__tm.migrate({})&&__tm.migrate({}).schema===1`), "Alter Spielstand ohne Schema wird migriert");

console.log(fails ? `\n${fails} Prüfung(en) fehlgeschlagen` : "\nAlle Team-Manager-Prüfungen bestanden");
process.exit(fails ? 1 : 0);
