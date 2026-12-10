"use strict";
/* ============ GRIDLINE Team Manager · Oberfläche „Boxenmauer-Konsole“ ============
   Reine Darstellungsschicht. Spiellogik, Speicherstände und Simulation bleiben in tm.js bzw. den Race-Control-Modulen.
   Ersetzt nur die Anzeige-Funktionen: tmStartMenu, tmHub, tmRaceMount, tmRaceUpdate, tmRaceCompact, tmRaceUnmount. */

const TX_MODULES = [["drivers", "Fahrer", "Verträge & Rollen"], ["market", "Fahrermarkt", "Verhandeln"], ["academy", "Akademie", "Nachwuchs"], ["dev", "Entwicklung", "Fahrzeug"], ["staff", "Personal", "Schlüsselrollen"],
  ["sponsors", "Sponsoren", "Verträge & Ziele"], ["fin", "Finanzen", "Kassenbuch"], ["cal", "Kalender", "Saison planen"], ["stand", "WM-Stand", "Fahrer & Teams"], ["save", "Spielstand", "Speichern & Laden"]];
const TX_TITLES = Object.assign(Object.fromEntries(TX_MODULES.map(m => [m[0], m[1]])), { weekend: "Rennwochenende", report: "Rennbericht" });

function txCss() {
  if ($("txCss") && $("txCss").isConnected) return; const s = document.createElement("style"); s.id = "txCss"; s.textContent = `
.tx{--bg:#06080b;--p1:#0c1015;--p2:#121820;--ln:rgba(255,255,255,.08);--ln2:rgba(255,255,255,.16);--tx:#e8edf3;--mu:#7d8896;--ac:#e10600;--am:#ffb000;--ok:#22c46c;--tc:#e10600;
  --mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;font:13px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--tx)}
.tx *{box-sizing:border-box}.tx button{font:inherit;color:inherit}
.tx .k{font-size:9.5px;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:var(--mu)}
.tx .num{font-family:var(--mono);font-variant-numeric:tabular-nums}
.tx .key{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:7px 12px;border:1px solid var(--ln2);background:rgba(255,255,255,.03);font-weight:800;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;transition:background .12s,border-color .12s}
.tx .key:hover:not(:disabled){background:rgba(255,255,255,.09);border-color:rgba(255,255,255,.3)}.tx .key:disabled{opacity:.3;cursor:default}.tx .key:focus-visible,.tx button:focus-visible{outline:2px solid #fff;outline-offset:2px}
.tx .key.go{background:var(--ac);border-color:var(--ac);color:#fff}.tx .key.go:hover:not(:disabled){background:#ff2117}
.tx .key.big{padding:13px 26px;font-size:14px;letter-spacing:.1em}
.tx .seg{display:inline-flex;border:1px solid var(--ln2)}.tx .seg button{all:unset;box-sizing:border-box;cursor:pointer;padding:6px 10px;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#aeb8c4;white-space:nowrap}
.tx .seg button+button{border-left:1px solid var(--ln)}.tx .seg button:hover{background:rgba(255,255,255,.07)}.tx .seg button.on{background:var(--ac);color:#fff}
/* ---------- Kopfleiste (Büro und Rennen) ---------- */
.tx-bar{display:flex;align-items:center;gap:18px;height:54px;padding:0 16px;border-bottom:1px solid var(--ln);background:linear-gradient(90deg,color-mix(in srgb,var(--tc) 20%,var(--bg)),var(--bg) 38%)}
.tx-logo{font-weight:900;font-style:italic;text-transform:uppercase;line-height:.95;font-size:14px}.tx-logo span{display:block;color:var(--ac);font-size:9px;letter-spacing:.32em;font-style:normal}
.tx-chip{display:flex;align-items:center;gap:8px;font-weight:900;font-style:italic;text-transform:uppercase;font-size:15px;white-space:nowrap}.tx-chip:before{content:"";width:5px;height:24px;background:var(--tc);transform:skewX(-14deg)}
.tx-read{display:flex;gap:0;height:100%}.tx-read>div{display:flex;flex-direction:column;justify-content:center;padding:0 14px;border-left:1px solid var(--ln)}.tx-read b{font-family:var(--mono);font-size:16px;font-weight:700;white-space:nowrap}
.tx-sp{flex:1}
/* ---------- Büro: Boxenmauer ---------- */
#tmHub.tx{position:fixed;inset:0;z-index:40;display:none;background:var(--bg);overflow:hidden}#tmHub.tx.show{display:flex;flex-direction:column}
#tmHub.tx:before{content:"";position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(255,255,255,.022) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.022) 1px,transparent 1px);background-size:32px 32px}
.tx-board{position:relative;flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1.7fr) minmax(300px,1fr);grid-template-rows:minmax(0,1fr) auto;gap:12px;padding:12px 16px 16px}
.tx-pane{position:relative;background:var(--p1);border:1px solid var(--ln);min-height:0;overflow:hidden;display:flex;flex-direction:column}
.tx-pane>.k{padding:10px 14px 0}
.tx-next{border-left:3px solid var(--ac)}
.tx-next-body{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,.9fr);gap:10px;padding:6px 18px 16px}
.tx-track{position:relative;min-height:0;display:flex;align-items:center;justify-content:center}.tx-track svg{width:100%;height:100%;max-height:100%;overflow:visible}
.tx-track path{fill:none;stroke:#e8edf3;stroke-width:3.2;stroke-linejoin:round;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--tc) 60%,transparent))}.tx-track circle{fill:var(--ac)}
.tx-ninfo{display:flex;flex-direction:column;min-height:0}
.tx-round{font-family:var(--mono);color:var(--am);font-size:12px;letter-spacing:.1em}
.tx-tname{margin:4px 0 6px;font-weight:900;font-style:italic;text-transform:uppercase;font-size:clamp(24px,2.6vw,40px);line-height:.95}
.tx-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px 0}.tx-facts div{border:1px solid var(--ln);padding:7px 9px}.tx-facts b{display:block;font-family:var(--mono);font-size:14px;margin-top:2px}
.tx-lineup{display:flex;flex-direction:column;gap:6px;margin-top:4px}
.tx-drv{display:grid;grid-template-columns:4px 1fr auto auto;align-items:center;gap:10px;padding:7px 10px;background:var(--p2);border:1px solid var(--ln)}.tx-drv i{align-self:stretch;background:var(--tc)}
.tx-drv b{font-weight:900;font-style:italic;text-transform:uppercase}.tx-drv small{display:block;color:var(--mu);font-size:11px}.tx-drv span{font-family:var(--mono);font-size:12px;text-align:right}
.tx-cta{margin-top:auto;display:flex;gap:8px;padding-top:12px}.tx-cta .go{flex:1}
.tx-right{display:grid;grid-template-rows:minmax(0,1.2fr) minmax(0,1fr);gap:12px;min-height:0}
.tx-inbox{flex:1;min-height:0;overflow:hidden;padding:6px 14px 10px;display:flex;flex-direction:column;gap:5px;mask-image:linear-gradient(#000 82%,transparent)}
.tx-msg{flex:0 0 auto;padding:6px 9px;border-left:2px solid #3b4450;background:rgba(255,255,255,.025);font-size:12px}.tx-msg.good{border-color:var(--ok)}.tx-msg.bad{border-color:var(--ac)}.tx-msg.flag{border-color:var(--am)}.tx-msg small{display:block;font-family:var(--mono);color:var(--mu);font-size:10px}
.tx-wm{flex:1;min-height:0;overflow:hidden;padding:6px 14px 10px}
.tx-wm div{display:grid;grid-template-columns:22px 4px 1fr auto;align-items:center;gap:8px;padding:4px 0;border-bottom:1px solid var(--ln);font-size:12.5px}.tx-wm div i{height:14px;background:var(--c)}.tx-wm div.me{color:#fff;font-weight:800}.tx-wm div.me b{color:var(--am)}.tx-wm b{font-family:var(--mono)}
.tx-keys{grid-column:1/-1;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:6px}
.tx-mod{all:unset;box-sizing:border-box;cursor:pointer;padding:10px 12px;background:var(--p1);border:1px solid var(--ln);border-top:2px solid #2b333d;transition:border-color .12s,background .12s;min-width:0}
.tx-mod:hover{background:var(--p2);border-top-color:var(--ac)}.tx-mod b{display:block;font-weight:900;font-style:italic;text-transform:uppercase;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tx-mod small{display:block;color:var(--mu);font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-mod em{display:block;font-style:normal;font-family:var(--mono);color:var(--am);font-size:12px;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-flash{position:absolute;left:50%;top:62px;transform:translateX(-50%);z-index:5;padding:8px 16px;background:var(--p2);border:1px solid var(--ln2);border-left:3px solid var(--am);font-weight:700;max-width:80vw;animation:txIn .2s ease-out}.tx-flash.good{border-left-color:var(--ok)}.tx-flash.bad{border-left-color:var(--ac)}
@keyframes txIn{from{opacity:0;transform:translate(-50%,-6px)}to{opacity:1;transform:translate(-50%,0)}}
/* ---------- Overlay-Fenster (Module) ---------- */
.tx-drawer{position:absolute;inset:54px 0 0 auto;width:min(1180px,96vw);z-index:6;background:#090c10;border-left:1px solid var(--ln2);box-shadow:-30px 0 80px rgba(0,0,0,.6);display:flex;flex-direction:column;animation:txSlide .2s cubic-bezier(.2,.8,.2,1)}
@keyframes txSlide{from{transform:translateX(30px);opacity:0}to{transform:none;opacity:1}}
.tx-scrim{position:absolute;inset:54px 0 0 0;z-index:5;background:rgba(0,0,0,.55)}
.tx-dh{display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid var(--ln)}.tx-dh h2{margin:0;font-weight:900;font-style:italic;text-transform:uppercase;font-size:22px;flex:1}
.tx-x{all:unset;cursor:pointer;width:34px;height:34px;display:grid;place-items:center;border:1px solid var(--ln2);color:var(--mu)}.tx-x:hover{color:#fff;border-color:#fff}
.tx-db{flex:1;min-height:0;overflow:auto;padding:16px 18px 24px;scrollbar-width:thin}
#tmHub.tx .tx-db h2{font-weight:900;font-style:italic;text-transform:uppercase;font-size:18px;margin:0 0 12px;display:block;padding:0;border:0}#tmHub.tx .tx-db h2:before{display:none}
#tmHub.tx .tx-db h3{font-size:9.5px;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:var(--mu);margin:0 0 8px}
#tmHub.tx .tm-card{background:var(--p1);border:1px solid var(--ln);border-left:2px solid #2f3842;border-radius:0;padding:12px 14px;backdrop-filter:none}#tmHub.tx .tm-card.hl{border-left-color:var(--ac);background:var(--p1)}
#tmHub.tx table{width:100%;border-collapse:collapse;font-size:12.5px}#tmHub.tx td,#tmHub.tx th{padding:6px 8px;border-bottom:1px solid var(--ln);text-align:left}#tmHub.tx th{font-size:9px;letter-spacing:.18em;text-transform:uppercase;color:var(--mu)}
#tmHub.tx button.b,#tmHub.tx .tm-card button{border-radius:0;background:rgba(255,255,255,.03);border:1px solid var(--ln2);padding:5px 10px;font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;clip-path:none;color:var(--tx)}
#tmHub.tx button.go{background:var(--ac);border-color:var(--ac);color:#fff;font-style:normal;clip-path:none;padding-right:10px}
#tmHub.tx input,#tmHub.tx select{border-radius:0;background:#0f141a;border:1px solid var(--ln2);color:var(--tx)}
#tmHub.tx .tm-bar{height:4px;transform:none;background:rgba(255,255,255,.08)}#tmHub.tx .tm-bar i{background:var(--am)}
#tmHub.tx .tm-msg{border-radius:0}
/* ---------- Startbildschirm ---------- */
.tx-start{position:relative;flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1.6fr) minmax(320px,1fr);gap:12px;padding:12px 16px 16px}
.tx-teams{flex:1;min-height:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(0,1fr);gap:8px;padding:8px 14px 14px}
.tx-team{all:unset;box-sizing:border-box;cursor:pointer;position:relative;display:flex;flex-direction:column;justify-content:flex-end;padding:12px 14px;min-height:0;overflow:hidden;background:linear-gradient(160deg,color-mix(in srgb,var(--c) 22%,var(--p2)),var(--p1) 70%);border:1px solid var(--ln);border-bottom:3px solid var(--c);transition:transform .12s,box-shadow .12s}
.tx-team img{position:absolute;right:6px;top:6px;height:46%;opacity:.22}.tx-team b{font-weight:900;font-style:italic;text-transform:uppercase;font-size:15px}.tx-team small{color:var(--mu);font-size:10.5px;letter-spacing:.14em;text-transform:uppercase}
.tx-team:hover{transform:translateY(-2px)}.tx-team.on{box-shadow:0 0 0 2px var(--c),0 12px 30px color-mix(in srgb,var(--c) 35%,transparent)}
.tx-team .pace{display:flex;gap:2px;margin-top:6px}.tx-team .pace i{flex:1;height:4px;background:rgba(255,255,255,.12)}.tx-team .pace i.on{background:var(--c)}
.tx-setup{padding:10px 16px 16px;display:flex;flex-direction:column;gap:12px;flex:1;min-height:0}
.tx-setup label{display:flex;flex-direction:column;gap:5px}.tx-setup input,.tx-setup select{background:#0f141a;border:1px solid var(--ln2);color:var(--tx);padding:9px 10px;font:inherit}
.tx-saves{display:flex;flex-direction:column;gap:6px}.tx-save{all:unset;box-sizing:border-box;cursor:pointer;padding:9px 12px;border:1px solid var(--ln);background:var(--p2);display:flex;justify-content:space-between;gap:8px}.tx-save:hover{border-color:var(--ln2)}.tx-save small{color:var(--mu);font-family:var(--mono);font-size:11px}
/* ---------- Rennen: Vollbild + Konsole ---------- */
#tmRace.tx{position:fixed;inset:0;z-index:9;display:block;background:#000;overflow:hidden;height:100vh;height:100dvh;grid-template-rows:none}
#tmRace.tx .tx-stage{position:absolute;inset:0}
#tmRace.tx .tx-stage .mon{position:absolute;border:0;border-radius:0;background:#000;overflow:hidden}#tmRace.tx .tx-stage .mon canvas{position:absolute;inset:0;width:100%;height:100%}
#tmRace.tx .mon.tx-feed{inset:0}#tmRace.tx .mon .cc,#tmRace.tx .mon .ml{display:none}
#tmRace.tx .mon.tx-map{right:14px;bottom:calc(var(--ch,150px) + 14px);width:clamp(180px,22vw,330px);aspect-ratio:16/9;border:1px solid var(--ln2);background:rgba(3,5,8,.9);box-shadow:0 10px 40px rgba(0,0,0,.6);z-index:3}
#tmRace.tx .tx-bar{position:absolute;left:0;right:0;top:0;z-index:5;background:linear-gradient(180deg,rgba(4,6,9,.95),rgba(4,6,9,.75));backdrop-filter:blur(6px)}
.tx-sess{display:flex;flex-direction:column;line-height:1.1}.tx-sess b{font-family:var(--mono);font-size:20px}.tx-sess b em{font-style:normal;color:var(--mu);font-size:14px}
.tx-flag{padding:4px 12px;font-weight:900;font-style:italic;text-transform:uppercase;font-size:12px;letter-spacing:.05em}.tx-flag.grn{background:#11a35a}.tx-flag.yel{background:#ffd400;color:#111}.tx-flag.sc{background:#ff8a00;color:#111}.tx-flag.red{background:var(--ac)}.tx-flag.chq{background:repeating-conic-gradient(#fff 0 25%,#111 0 50%) 0 0/10px 10px;text-shadow:0 0 4px #000}
.tx-wx{font-size:12px;color:#b9c3cf;white-space:nowrap}
.tx-cams{display:flex;gap:0}
#tmRace.tx .tx-tower{position:absolute;left:12px;top:66px;bottom:calc(var(--ch,150px) + 12px);width:208px;z-index:3;display:flex;flex-direction:column;background:rgba(4,6,9,.82);backdrop-filter:blur(6px);border:1px solid var(--ln)}
.tx-tower .k{padding:6px 10px 4px}.tx-tw{flex:1;min-height:0;display:flex;flex-direction:column;padding-bottom:4px}
.tx-row{all:unset;box-sizing:border-box;cursor:pointer;flex:1 1 0;min-height:0;max-height:26px;display:grid;grid-template-columns:20px 4px 1fr auto 15px;align-items:center;gap:6px;padding:0 8px;font-size:clamp(10px,1.3vh,12.5px);border-left:3px solid transparent;overflow:hidden}
.tx-row:hover{background:rgba(255,255,255,.06)}.tx-row .p{color:var(--mu);text-align:right;font-family:var(--mono)}.tx-row i{height:60%;max-height:13px;background:var(--c)}.tx-row b{font-weight:800;letter-spacing:.04em}.tx-row .g{font-family:var(--mono);color:#aeb8c4;font-size:.9em;text-align:right}
.tx-row.me{background:linear-gradient(90deg,color-mix(in srgb,var(--tc) 35%,transparent),transparent);border-left-color:var(--tc)}.tx-row.me b{color:#fff}.tx-row.out{opacity:.35}.tx-row.cam{box-shadow:inset 0 0 0 1px rgba(255,255,255,.4)}
.tx-row em{font-style:normal;font-size:8.5px;font-weight:900;background:var(--am);color:#111;padding:0 3px;margin-left:4px}
.tx-ty{width:15px;height:15px;border-radius:50%;display:grid;place-items:center;font-size:8px;font-weight:900;border:2px solid #888}.tx-ty.tS{border-color:#ff4b42;color:#ff4b42}.tx-ty.tM{border-color:#ffd400;color:#ffd400}.tx-ty.tH{border-color:#eee;color:#eee}.tx-ty.tI{border-color:#22c46c;color:#22c46c}.tx-ty.tW{border-color:#3b82f6;color:#5e9bff}
#tmRace.tx .tx-console{position:absolute;left:0;right:0;bottom:0;z-index:4;background:linear-gradient(0deg,rgba(4,6,9,.98),rgba(4,6,9,.92));border-top:1px solid var(--ln2);backdrop-filter:blur(8px)}
#tmRace.tx #tmPanel{all:unset;display:block}
.tx-con{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(260px,.62fr);min-height:0}
.tx-unit{padding:9px 14px 11px;border-right:1px solid var(--ln);border-top:3px solid var(--c);min-width:0}
.tx-u1{display:flex;align-items:center;gap:10px;min-width:0}
.tx-pos{font-family:var(--mono);font-weight:700;font-size:24px;line-height:1;min-width:46px}
.tx-who{flex:1;min-width:0}.tx-who b{display:block;font-weight:900;font-style:italic;text-transform:uppercase;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tx-who small{display:block;font-family:var(--mono);font-size:11px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-tyre{display:flex;align-items:center;gap:7px}.tx-tyre .tx-ty{width:22px;height:22px;font-size:10px}
.tx-wear{width:64px}.tx-wear i{display:block;height:5px}.tx-wear small{display:block;font-family:var(--mono);font-size:10.5px;color:#b6c0cc}
.tx-state{font-size:9px;font-weight:900;letter-spacing:.16em;text-transform:uppercase;color:var(--ok);white-space:nowrap}.tx-state.pit{color:var(--am)}.tx-state.bad{color:#ff6b63}
.tx-u2{display:flex;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap}
.tx-cyc{all:unset;box-sizing:border-box;cursor:pointer;padding:6px 10px;border:1px solid var(--ln2);font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;white-space:nowrap}.tx-cyc small{color:var(--mu);margin-right:5px;font-size:9px;letter-spacing:.18em}.tx-cyc:hover{background:rgba(255,255,255,.07)}.tx-cyc.hot{border-color:var(--am);color:var(--am)}
.tx-tyres{display:flex;gap:4px}.tx-tb{all:unset;box-sizing:border-box;cursor:pointer;width:28px;height:28px;border-radius:50%;border:2px solid var(--t);color:var(--t);display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:11px;line-height:1}
.tx-tb small{font-size:7.5px;opacity:.8;font-family:var(--mono)}.tx-tb:disabled{opacity:.25;cursor:default}.tx-tb.on{background:var(--t);color:#111;box-shadow:0 0 0 2px #05070a,0 0 0 4px var(--t)}.tx-tb.on.tS,.tx-tb.on.tW{color:#fff}
.tx-tb.tS{--t:#ff4b42}.tx-tb.tM{--t:#ffd400}.tx-tb.tH{--t:#e8e8e8}.tx-tb.tI{--t:#22c46c}.tx-tb.tW{--t:#3b82f6}
.tx-box{all:unset;box-sizing:border-box;cursor:pointer;margin-left:auto;padding:7px 18px;background:var(--ac);color:#fff;font-weight:900;font-style:italic;text-transform:uppercase;letter-spacing:.06em;font-size:13px;clip-path:polygon(8% 0,100% 0,92% 100%,0 100%)}.tx-box:hover{background:#ff2117}.tx-box.armed{background:var(--am);color:#111}.tx-box:disabled{opacity:.3;cursor:default}
.tx-tbk{padding:9px 14px 11px;display:flex;flex-direction:column;gap:8px;min-width:0}
.tx-tbk .seg{width:100%}.tx-tbk .seg button{flex:1;text-align:center}
.tx-radio{display:flex;flex-direction:column;gap:3px;font-size:11.5px;min-width:0}.tx-radio div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#b9c3cf}.tx-radio .team{color:#ffe07a}.tx-radio .bad{color:#ff8b8b}.tx-radio .good{color:#7be0a5}
.tx-foot{display:flex;gap:6px;margin-top:auto}.tx-foot .key{flex:1;padding:5px 8px;font-size:10px}
.tx-toasts{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(var(--ch,150px) + 12px);z-index:6;display:flex;flex-direction:column;gap:6px;align-items:center;width:min(720px,92vw)}
.tx-toast{display:flex;align-items:center;gap:8px;width:100%;padding:8px 10px 8px 12px;background:rgba(10,13,18,.96);border:1px solid var(--ln2);border-left:3px solid var(--am);box-shadow:0 10px 30px rgba(0,0,0,.5);font-size:12.5px}.tx-toast span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tx-toast b{color:var(--am);font-size:9px;letter-spacing:.2em;text-transform:uppercase;margin-right:4px}
.tx-ticker{position:absolute;left:232px;right:auto;top:66px;z-index:3;max-width:min(640px,calc(100vw - 600px));padding:5px 12px;background:rgba(4,6,9,.82);border-left:3px solid var(--ac);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-ttog{display:none}
body.tm-race #overlay{z-index:20}
@media (max-width:1320px){.tx-read>div:nth-child(n+4){display:none}.tx-wx{display:none}}
@media (max-width:1180px){.tx-keys{grid-template-columns:repeat(5,minmax(0,1fr))}.tx-con{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.tx-con .tx-tbk{grid-column:1/-1;flex-direction:row;align-items:center;border-top:1px solid var(--ln)}.tx-tbk .seg{width:auto}.tx-radio{flex:1}.tx-foot{margin:0}}
@media (max-width:860px){
 .tx-bar{height:auto;min-height:48px;flex-wrap:wrap;gap:6px 12px;padding:6px 10px}.tx-logo,.tx-read{display:none}
 .tx-board,.tx-start{grid-template-columns:1fr;grid-template-rows:auto;overflow:auto;padding:10px}.tx-next-body{grid-template-columns:1fr}.tx-track{height:140px}.tx-right{grid-template-rows:auto auto}.tx-keys{grid-template-columns:repeat(2,1fr)}.tx-teams{grid-template-columns:repeat(2,1fr);grid-auto-rows:84px}
 .tx-drawer{inset:0;width:100%}.tx-scrim{display:none}
 #tmRace.tx{display:flex;flex-direction:column}#tmRace.tx .tx-bar{position:relative}#tmRace.tx .tx-stage{position:relative;flex:1 1 auto;min-height:150px}
 #tmRace.tx .tx-console{position:relative;flex:0 0 auto}#tmRace.tx .mon.tx-map{bottom:8px;right:8px;width:36%}
 #tmRace.tx .tx-tower{display:none;top:8px;bottom:8px;left:8px;width:min(230px,60vw)}#tmRace.tx.tw .tx-tower{display:flex}.tx-ttog{display:inline-flex}
 .tx-ticker{display:none}.tx-con{grid-template-columns:1fr}.tx-unit{border-right:0;padding:7px 10px 8px}.tx-pos{font-size:19px;min-width:36px}.tx-u2{gap:6px;margin-top:6px}.tx-cyc{padding:5px 7px}.tx-box{padding:6px 12px}
 .tx-con .tx-tbk{flex-direction:column;align-items:stretch;padding:7px 10px}.tx-radio{display:none}.tx-toasts{bottom:auto;top:56px}
 .tx-cams .key{padding:5px 8px}
}
@media (max-width:860px){#tmRace.tx .tx-bar{order:0}#tmRace.tx .tx-stage{order:1}#tmRace.tx .tx-console{order:2}#tmRace.tx>.mon.tx-map{display:none}#tmRace.tx .tx-tower,#tmRace.tx .tx-toasts{position:absolute}}`;
  document.head.appendChild(s);
}
function txTrackSvg(key) {
  const t = TRACKS[key]; if (!t || !t.pts || !t.pts.length) return "";
  const xs = t.pts.map(p => p[0]), ys = t.pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = x1 - x0 || 1, h = y1 - y0 || 1, pad = Math.max(w, h) * 0.06;
  const step = Math.max(1, Math.floor(t.pts.length / 400)), pts = t.pts.filter((_, i) => i % step === 0);
  const d = pts.map((p, i) => (i ? "L" : "M") + (p[0] - x0 + pad).toFixed(1) + " " + (y1 - p[1] + pad).toFixed(1)).join(" ") + " Z";
  const st = pts[0];
  return `<svg viewBox="0 0 ${(w + 2 * pad).toFixed(0)} ${(h + 2 * pad).toFixed(0)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Streckenverlauf ${esc(t.name)}"><path d="${d}" vector-effect="non-scaling-stroke"/><circle cx="${(st[0] - x0 + pad).toFixed(1)}" cy="${(y1 - st[1] + pad).toFixed(1)}" r="${(Math.max(w, h) * 0.018).toFixed(1)}"/></svg>`;
}
function txBar(right) {
  const st = tmStandings(), pos = st.t.findIndex(x => x.k === TM.team) + 1, raced = TM.history.some(h => h.y === TM.year);
  return `<div class="tx-bar"><div class="tx-logo">Gridline<span>Team Manager</span></div><div class="tx-chip">${esc(TM.teamName)}</div>
    <div class="tx-read"><div><span class="k">Saison</span><b>${TM.year} · ${Math.min(TM.round + 1, TM.cal.length)}/${TM.cal.length}</b></div><div><span class="k">Budget</span><b style="color:${TM.money < 0 ? "#ff6b63" : "inherit"}">${tmM(TM.money)}</b></div><div><span class="k">Konstrukteure</span><b>${raced ? "P" + pos + " · " + (TM.pts.t[TM.team] || 0) + " Pkt." : "–"}</b></div><div><span class="k">Ruf</span><b>${Math.round(TM.rep)}</b></div><div><span class="k">Tempo</span><b>${tmPaceRank()}/11</b></div></div>
    <span class="tx-sp"></span>${right || ""}</div>`;
}

/* ---------- Büro ---------- */
tmHub = function (tab, arg) {
  if (!TM) return tmStartMenu();
  if (typeof hideTitle === "function") hideTitle();
  txCss(); $("overlay").classList.remove("show"); TM_TAB = tab || TM_TAB || "home"; TM_ARG = arg;
  const el = tmHubEl(); el.className = "tx show"; el.style.setProperty("--tc", TEAMS[TM.team].color); el.dataset.tab = TM_TAB;
  const ev = TM.cal[TM.round], done = TM.round >= TM.cal.length, st = tmStandings(), wk = TM.wk && ev && TM.wk.round === TM.round && TM.wk.y === TM.year;
  const lineup = (TM.strat.lineup || TM.org.race).filter(Boolean).slice(0, 2);
  const drv = c => { const d = tmDrv(c), k = TM.contracts[c] || {}; return `<div class="tx-drv"><i></i><div><b>${esc(d.name)}</b><small>${TM_ROLE[k.role] || "–"} · Vertrag bis ${k.end || "–"}${d.inj > 0 ? " · verletzt" : ""}</small></div><span><span class="k">Fähigk.</span><br>${d.rating.toFixed(1)}</span><span><span class="k">Moral</span><br>${Math.round(d.morale)}</span></div>`; };
  const fmt = ev ? `${esc(SEASON_WEEKEND_FORMATS[ev.format] || ev.format)}` : "";
  const next = done ? `<div class="tx-pane tx-next"><div class="k">Saison ${TM.year}</div><div class="tx-next-body"><div class="tx-track"><div class="tx-tname">Saison<br>beendet</div></div><div class="tx-ninfo"><div class="tx-round">${TM.cal.length} RENNEN GEFAHREN</div>
      <p style="color:var(--mu)">Preisgeld, Sponsorziele, Verträge und Alterung werden beim Abschluss verbucht.</p><div class="tx-cta"><button class="key go big" data-h="season">Saison abschließen</button></div></div></div></div>`
    : `<div class="tx-pane tx-next"><div class="k">Nächstes Rennwochenende</div><div class="tx-next-body"><div class="tx-track">${txTrackSvg(ev.track)}</div>
      <div class="tx-ninfo"><div class="tx-round">LAUF ${String(TM.round + 1).padStart(2, "0")} / ${String(TM.cal.length).padStart(2, "0")}</div><div class="tx-tname">${esc(TRACKS[ev.track] ? TRACKS[ev.track].name : ev.track)}</div>
        <div class="tx-facts"><div><span class="k">Format</span><b>${fmt}</b></div><div><span class="k">Runden</span><b>${ev.laps === "full" ? TRACKS[ev.track].laps : ev.laps}</b></div><div><span class="k">Wetter</span><b>${{ rand: "Zufall", dry: "Trocken", wet: "Regen" }[ev.wx] || ev.wx}</b></div></div>
        <div class="k">Aufstellung</div><div class="tx-lineup">${lineup.map(drv).join("")}</div>
        <div class="tx-cta">${wk ? `<button class="key go big" data-h="resume">▶ Fortsetzen ab ${esc(TM.wk.name)}</button>` : `<button class="key go big" data-h="race">▶ Wochenende starten</button>`}<button class="key" data-tab="weekend">Planen</button></div></div></div></div>`;
  const inbox = TM.inbox.slice(0, 12).map(m => `<div class="tx-msg ${m.kind}"><small>${m.y} · nach Lauf ${m.r}</small>${esc(m.text)}</div>`).join("") || `<div class="tx-msg">Noch keine Meldungen.</div>`;
  const wm = st.t.slice(0, 11).map((x, i) => `<div class="${x.k === TM.team ? "me" : ""}" style="--c:${TEAMS[x.k].color}"><span class="num">${i + 1}</span><i></i><span>${esc(tmTeamName(x.k))}</span><b>${x.p}</b></div>`).join("");
  const val = { drivers: `${TM.org.race.length + (TM.org.reserve ? 1 : 0) + (TM.org.third ? 1 : 0)} Fahrer`, market: `${Object.keys(DB).length} im Pool`, academy: `${TM.org.academy.length}/4 Plätze`, dev: TM.dev.length ? `${TM.dev.length} in Arbeit` : "frei", staff: `TD ${TM.staff.td ? TM.staff.td.rating : "–"}`,
    sponsors: `${TM.sponsors.length}/4 aktiv`, fin: tmM(TM.money), cal: `${TM.cal.length} Rennen`, stand: TM.history.some(h => h.y === TM.year) ? `P${st.t.findIndex(x => x.k === TM.team) + 1}` : "–", save: "lokal" };
  const keys = TX_MODULES.map(([k, n, d]) => `<button class="tx-mod" data-tab="${k}"><b>${n}</b><small>${d}</small><em>${val[k]}</em></button>`).join("");
  const drawer = TM_TAB !== "home" ? `<div class="tx-scrim" data-tab="home"></div><div class="tx-drawer" role="dialog" aria-label="${esc(TX_TITLES[TM_TAB] || TM_TAB)}"><div class="tx-dh"><h2>${esc(TX_TITLES[TM_TAB] || TM_TAB)}</h2><button class="tx-x" data-tab="home" aria-label="Schließen">✕</button></div><div class="tx-db">${tmTabHtml(TM_TAB, arg)}</div></div>` : "";
  el.innerHTML = `${txBar(`<button class="key" data-h="exit">Hauptmenü</button>`)}${TM_FLASH ? `<div class="tx-flash ${TM_FLASH.k}">${esc(TM_FLASH.t)}</div>` : ""}
    <div class="tx-board">${next}<div class="tx-right"><div class="tx-pane"><div class="k">Boxenfunk · Postfach</div><div class="tx-inbox">${inbox}</div></div><div class="tx-pane"><div class="k">Konstrukteurs-WM</div><div class="tx-wm">${wm}</div></div></div>
    <div class="tx-keys">${keys}</div></div>${drawer}`;
  if (TM_TAB === "market" && typeof tmApplyDriverFilters === "function") tmApplyDriverFilters(el);
  if (arg && arg.nego) tmNegoOpen(arg.nego, arg.role);
  TM_FLASH = null;
  if (TM_TAB !== "home") { const x = el.querySelector(".tx-x"); if (x && x.focus) x.focus({ preventScroll: true }); }
};
document.addEventListener("keydown", e => { if (e.key !== "Escape") return; const h = $("tmHub"), n = $("tmNego"); if (n && n.classList && n.classList.contains("show")) return; if (h && h.classList && h.classList.contains("show") && h.classList.contains("tx") && TM && TM_TAB !== "home") tmHub("home"); });

/* ---------- Start ---------- */
tmStartMenu = function () {
  tmCaptureBase(); if (typeof hideTitle === "function") hideTitle(); txCss();
  const st = tmStore(), slots = Object.entries(st.slots || {}), el = tmHubEl(); el.className = "tx show"; el.style.setProperty("--tc", "#e10600");
  const teams = TEAM_KEYS.slice().sort((a, b) => BASE_PACE[a] - BASE_PACE[b]);
  const tier = p => p <= 0.6 ? "Titelkandidat" : p <= 1.2 ? "Mittelfeld" : "Außenseiter", bars = p => { const n = Math.max(1, Math.round((2.2 - p) / 2.2 * 6)); return `<div class="pace">${[0, 1, 2, 3, 4, 5].map(i => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</div>`; };
  let pickT = "WIL";
  el.innerHTML = `<div class="tx-bar"><div class="tx-logo">Gridline<span>Team Manager</span></div><div class="tx-chip">Neue Karriere</div><span class="tx-sp"></span><button class="key" data-x="back">Zurück</button></div>
    <div class="tx-start"><div class="tx-pane"><div class="k">Team wählen · Balken = Fahrzeugtempo</div><div class="tx-teams">${teams.map(t => `<button class="tx-team${t === pickT ? " on" : ""}" data-x="team" data-t="${t}" style="--c:${TEAMS[t].color}"><img src="img/${t}.png" alt="" onerror="this.remove()"><small>${tier(BASE_PACE[t])}</small><b>${esc(TEAMS[t].name)}</b>${bars(BASE_PACE[t])}</button>`).join("")}</div></div>
      <div class="tx-pane"><div class="k">Karriere</div><div class="tx-setup">
        <label><span class="k">Teamname (optional)</span><input id="tmNN" maxlength="32" placeholder="z. B. eigener Name"></label>
        <label><span class="k">Budget</span><select id="tmND"><option value="easy">Großzügig</option><option value="normal" selected>Normal</option><option value="hard">Knapp</option></select></label>
        <label><span class="k">Kalender</span><select id="tmNC"><option value="short">Kurz – 6 Rennen</option><option value="def" selected>Standard – 10 Rennen</option><option value="full">Komplett – ${CALENDAR.length} Rennen</option></select></label>
        <button class="key go big" data-x="new">▶ Karriere starten</button>
        ${slots.length ? `<div class="k" style="margin-top:6px">Spielstände</div><div class="tx-saves">${slots.map(([k, v]) => `<button class="tx-save" data-x="slot" data-s="${k}"><span>${k === "auto" ? "▶ " : ""}${esc(v.name)}</span><small>${esc(v.date)}</small></button>`).join("")}</div>` : ""}
        <p style="color:var(--mu);font-size:11.5px;margin:auto 0 0">Kalender, Verträge und Fahrzeug planst du danach in der Boxenmauer. Spielstände bleiben lokal in diesem Browser.</p></div></div></div>`;
  el.onclick = e => { const b = e.target.closest("button"); if (!b) return; const x = b.dataset.x;
    if (x === "team") { pickT = b.dataset.t; el.querySelectorAll(".tx-team").forEach(n => n.classList.toggle("on", n === b)); return; }
    if (x === "back") { tmHubHide(); el.onclick = tmHubClick; return typeof titleScreen === "function" ? titleScreen() : menuMain(); }
    if (x === "slot") { if (tmLoad(b.dataset.s)) { el.onclick = tmHubClick; tmHub("home"); } else b.lastElementChild.textContent = "nicht kompatibel"; return; }
    if (x === "new") { const cv = $("tmNC").value, mk = track => ({ track, format: "quali", laps: "12", wx: "rand", mode: "short" });
      const cal = cv === "full" ? CALENDAR.map(mk) : cv === "short" ? CALENDAR.filter((_, i) => i % 4 === 0).map(mk) : tmDefaultCal();
      tmCreate(pickT, $("tmNN").value.trim() || TEAMS[pickT].name, cal, $("tmND").value); el.onclick = tmHubClick; tmHub("home"); } };
};

/* ---------- Rennen ---------- */
tmRaceMount = function () {
  if ($("tmRace") && $("tmRace").isConnected) return;
  txCss(); const r = document.createElement("div"); r.id = "tmRace"; r.className = "tx";
  r.innerHTML = `<div class="tx-stage" id="txStage"></div>
    <div class="tx-bar"><div class="tx-chip" id="txTeam"></div><div class="tx-sess" id="txSess"></div><div class="tx-flag" id="txFlag"></div><div class="tx-wx" id="txWx"></div><span class="tx-sp"></span>
      <div class="seg tx-cams" id="txCams"></div><button class="key tx-ttog" id="txTT">Zeitnahme</button>
      <div class="seg" id="txSpeed">${[0, 1, 2, 4, 8, 16, 50].map(n => `<button data-sp="${n}">${n ? n + "×" : "❚❚"}</button>`).join("")}</div><button class="key" id="txFF">⏩</button><button class="key" id="txMenu">Menü</button></div>
    <div class="tx-tower"><div class="k">Zeitnahme</div><div class="tx-tw" id="txTower"></div></div>
    <div class="tx-ticker" id="txTick"></div><div class="tx-toasts" id="txToasts"></div>
    <div class="tx-console" id="tmRaceSide"></div>`;
  document.body.appendChild(r);
  TMRT.moved = []; const stage = r.querySelector("#txStage");
  for (const [cv, cls] of [[$("cvFeed"), "tx-feed"], [$("cvAll"), "tx-map"]]) { const mon = cv && cv.closest ? cv.closest(".mon") : null; if (!mon) continue;
    TMRT.moved.push({ el: mon, parent: mon.parentNode, next: mon.nextSibling, cls }); mon.classList.add(cls); (cls === "tx-map" ? r : stage).appendChild(mon); }
  r.onclick = e => {
    const sp = e.target.closest("[data-sp]"); if (sp) { setSpeed(+sp.dataset.sp); tmRaceUpdate(); return; }
    const row = e.target.closest("[data-car]"); if (row && S) { const c = S.cars[+row.dataset.car]; if (c) { focusCar(c); tmRaceUpdate(); } return; }
    const cam = e.target.closest("[data-cam]"); if (cam && S) { if (cam.dataset.cam === "auto") { UI.feedAuto = true; const fa = $("feedAuto"); if (fa) fa.classList.add("on"); } else { const c = tmCarOf(cam.dataset.cam); if (c) focusCar(c); } tmRaceUpdate(); return; }
    if (e.target.closest("#txTT")) { r.classList.toggle("tw"); return; }
    if (e.target.closest("#txMenu")) { menuPause(); return; }
    if (e.target.closest("#txFF")) { TMRT.ff = !TMRT.ff; tmRaceUpdate(); return; }
    const tb = e.target.closest("#txToasts button"); if (tb && typeof tmPanelClick === "function") { tmPanelClick({ target: tb }); return; }
  };
};
tmRaceUnmount = function () {
  for (const m of TMRT.moved || []) { m.el.classList.remove("tx-feed", "tx-map", "tr-feed", "tr-map", "tr-cctv"); if (m.parent) m.parent.insertBefore(m.el, m.next && m.next.parentNode === m.parent ? m.next : null); }
  TMRT.moved = []; const r = $("tmRace"); if (r && r.remove) r.remove();
};
tmRaceUpdate = function () {
  const r = $("tmRace"); if (!r || !S || !TMRT.on) return;
  const race = S.type === "race"; r.style.setProperty("--tc", TEAMS[TM.team].color);
  const con = $("tmRaceSide"); if (con && con.offsetHeight) r.style.setProperty("--ch", con.offsetHeight + "px");
  const order = race ? S.cars.filter(c => !c.removed || c.retired).slice().sort((a, b) => (b.finished - a.finished) || ((a.retired || a.dsq) - (b.retired || b.dsq)) || b.s - a.s) : timedOrder();
  const lead = order[0], lapLen = L / Math.max(1, LAPT), lapNow = race ? Math.min(S.laps, Math.max(1, Math.floor((lead ? lead.s : 0) / L) + 1)) : 0;
  $("txTeam").textContent = TM.teamName;
  $("txSess").innerHTML = `<span class="k">${esc(S.name)} · ${esc(TRACK.name)}</span><b>${race ? (S.phase === "racing" || S.chequered ? `RD ${lapNow}<em>/${S.laps}</em>` : { pre: "AUFSTELLUNG", form: "FORMATION", gridwait: "AUFSTELLUNG", lights: "START" }[S.phase] || "START") : esc(($("clock") && $("clock").textContent) || fmtClock(S.clock))}</b>`;
  const fm = S.chequered ? ["chq", "Zielflagge"] : S.flag.mode === "red" ? ["red", "Rot"] : S.flag.mode === "sc" ? ["sc", "Safety Car"] : S.flag.mode === "vsc" ? ["sc", "VSC"] : S.sec.some(x => x > 0) ? ["yel", "Gelb S" + (S.sec.findIndex(x => x > 0) + 1)] : ["grn", "Grün"];
  $("txFlag").className = "tx-flag " + fm[0]; $("txFlag").textContent = fm[1];
  const rain = S.wx ? S.wx.rain || 0 : 0, wet = S.wx ? S.wx.wet || 0 : 0;
  $("txWx").textContent = `${rain > 0.05 ? "🌧 Regen" : wet > 0.1 ? "💧 nass" : "☀ trocken"}${S.wx && S.wx.eta < 600 && rain < 0.05 ? " · Regen ~" + Math.ceil(S.wx.eta / 60) + " Min." : ""}`;
  r.querySelectorAll("[data-sp]").forEach(b => b.classList.toggle("on", +b.dataset.sp === UI.speed));
  $("txFF").textContent = TMRT.ff ? "⏩ läuft" : "⏩ Vorspulen"; $("txFF").classList.toggle("go", !!TMRT.ff);
  const mine = S.cars.filter(tmMine);
  $("txCams").innerHTML = `<button data-cam="auto" class="${UI.feedAuto ? "on" : ""}">Regie</button>${mine.map(c => `<button data-cam="${tmCode(c)}" class="${!UI.feedAuto && UI.sel === c.i ? "on" : ""}">${esc(c.drv.code)}</button>`).join("")}`;
  const best0 = !race && lead ? bestLap(lead) : null;
  $("txTower").innerHTML = order.map((c, i) => { const out = c.retired || c.dsq || c.noStart; let g;
    if (race) g = out ? (c.dsq ? "DSQ" : "DNF") : i === 0 ? (c.finished ? "ZIEL" : "—") : (lead.s - c.s > L ? "+" + Math.floor((lead.s - c.s) / L) + "R" : "+" + ((lead.s - c.s) / lapLen).toFixed(1));
    else { const b = bestLap(c); g = b == null ? (c.mode === "garage" ? "BOX" : "–") : i === 0 ? fmtLap(b * TSCALE) : "+" + ((b - best0) * TSCALE).toFixed(3); }
    return `<button class="tx-row${tmMine(c) ? " me" : ""}${out ? " out" : ""}${!UI.feedAuto && UI.sel === c.i ? " cam" : ""}" data-car="${c.i}" style="--c:${c.drv.color}"><span class="p">${out && race ? "–" : i + 1}</span><i></i><b>${esc(c.drv.code)}${race && c.pit ? "<em>BOX</em>" : ""}</b><span class="g">${g}</span><span class="tx-ty t${c.tyre}">${c.tyre}</span></button>`; }).join("");
  const lg = $("log"), fe = lg && lg.firstElementChild, first = fe ? Array.from(fe.childNodes).map(n => n.textContent.trim()).filter(Boolean).join(" · ") : "";
  $("txTick").textContent = first ? "RACE CONTROL · " + first : "RACE CONTROL · keine Meldungen";
  const toasts = S.incidents.filter(i => i.cars && i.cars.some(tmMine) && i.kind !== "info").map(i => {
    const st = TMRT.stmt[i.id], a = i.applied, against = i.status === "done" && a && tmMine(a.car) && !i.tmProt, hid = i.status === "hidden" && !i.tmReported && i.kind === "inc";
    const act = i.status === "open" && !st ? `<button class="key" data-a="stmt" data-i="${i.id}" data-v="blame">Nicht schuld</button><button class="key" data-a="stmt" data-i="${i.id}" data-v="accept">Akzeptieren</button>` : hid ? `<button class="key" data-a="report" data-i="${i.id}">Melden</button>` : against ? `<button class="key" data-a="protest" data-i="${i.id}">Protest · 0,05 Mio.</button>` : "";
    return act ? `<div class="tx-toast"><span><b>Stewards</b>${esc(i.title)}</span>${act}</div>` : ""; }).filter(Boolean).slice(-2).join("");
  const tw = $("txToasts"); if (tw.innerHTML !== toasts) tw.innerHTML = toasts;
};
tmRaceCompact = function (el) {
  const race = S.type === "race", mine = S.cars.filter(tmMine).sort((a, b) => b.s - a.s);
  const order = race ? S.cars.filter(c => !c.removed).slice().sort((a, b) => (b.finished - a.finished) || b.s - a.s) : timedOrder();
  const posOf = c => order.indexOf(c) + 1;
  const cyc = (code, k, cur, opts, label) => { const i = opts.findIndex(o => o[0] === cur), nx = opts[(i + 1) % opts.length]; const now = opts[Math.max(0, i)];
    return `<button class="tx-cyc${cur !== "norm" ? " hot" : ""}" data-a="${k}" data-c="${code}" data-v="${nx[0]}" title="Klicken: ${nx[1]}"><small>${label}</small>${now[1]}</button>`; };
  const units = mine.map(c => {
    const code = tmCode(c), o = TMRT.ord[code] || (TMRT.ord[code] = { pace: "norm", risk: "norm", power: "norm" }), sets = TMRT.sets[code] || {};
    const ahead = race ? order[posOf(c) - 2] : null, gap = ahead && !c.finished ? Math.max(0, (ahead.s - c.s) / Math.max(20, c.v)) : null;
    const lap = race ? Math.min(S.laps, Math.floor(c.s / L) + 1) : 0, best = !race ? bestLap(c) : null, fuel = race && TMRT.fuel && TMRT.fuel[code];
    const inGarage = c.mode === "garage" && !c.pit, onCircuit = c.mode === "push" && !c.pit && !c.wantPit, out = c.retired || c.dsq || c.noStart;
    const queued = inGarage && Number.isFinite(c.nextOut) && !S.chequered && !S.ended;
    const state = c.retired ? "Ausgefallen" : c.dsq ? "DSQ" : c.noStart ? "Kein Start" : c.finished ? "Im Ziel" : c.pit || c.mode === "in" || c.wantPit ? "Box" : inGarage ? (queued ? "Freigegeben" : "Garage") : c.mode === "out" ? "Ausfahrt" : "Strecke";
    const info = race ? `RD ${lap}/${S.laps}${gap != null ? ` · +${gap.toFixed(1)}s ${ahead.drv.code}` : ""}${c.plan && c.plan[0] ? ` · Stopp RD ${c.plan[0].lap}` : ""}${fuel ? ` · ${tmFuelForecast(c, fuel, o.power)}` : ""}${c.penTot ? ` · +${c.penTot}s Strafe` : ""}` : `Beste ${best ? fmtLap(best * TSCALE) : "–"}`;
    const wc = c.wear > 0.75 ? "#e10600" : c.wear > 0.5 ? "#ffb000" : "#22c46c";
    const u1 = `<div class="tx-u1"><span class="tx-pos">${out && race ? "–" : "P" + posOf(c)}</span><div class="tx-who"><b>${esc(c.drv.name)}</b><small>${info}</small></div>
      <div class="tx-tyre"><span class="tx-ty t${c.tyre}">${c.tyre}</span><div class="tx-wear"><i style="width:${Math.round(Math.min(1, c.wear) * 100)}%;background:${wc}"></i><small>${Math.round(c.wear * 100)}%${race ? " · " + (c.tyreLaps || 0) + " RD" : ""}</small></div></div>
      <span class="tx-state${out ? " bad" : c.pit || c.mode === "in" || c.wantPit ? " pit" : ""}">${state}</span></div>`;
    let u2;
    if (race) {
      u2 = `<div class="tx-u2"><div class="seg">${[["push", "▲ Angriff"], ["norm", "● Normal"], ["save", "▼ Schonen"]].map(([v, t]) => `<button data-a="pace" data-c="${code}" data-v="${v}" class="${(o.pace || "norm") === v ? "on" : ""}">${t}</button>`).join("")}</div>
        ${cyc(code, "risk", o.risk || "norm", [["norm", "Normal"], ["high", "Aggressiv"], ["low", "Sicher"]], "Risiko")}${cyc(code, "power", o.power || "norm", [["norm", "Normal"], ["push", "Push"], ["save", "Sparen"]], "Motor")}
        <button class="tx-cyc" data-a="stay" data-c="${code}" title="Geplanten Stopp um 3 Runden verschieben"><small>Stint</small>+3</button>
        <div class="tx-tyres">${["S", "M", "H", "I", "W"].map(t => `<button class="tx-tb t${t}${o.boxTyre === t ? " on" : ""}" data-a="tyre" data-c="${code}" data-v="${t}" ${sets[t] ? "" : "disabled"} title="${TYN[t]} · ${sets[t] || 0} Sätze">${t}<small>${sets[t] || 0}</small></button>`).join("")}</div>
        <button class="tx-box${o.box ? " armed" : ""}" data-a="box" data-c="${code}" ${out || c.finished ? "disabled" : ""}>${o.box ? "Box ✓" : "Box"}</button></div>`;
    } else {
      const pref = TMRT.runPrefs && TMRT.runPrefs[code] || (TMRT.runPrefs[code] = { tyre: S.type === "q" ? "S" : "M", laps: 1 });
      const can = !S.chequered && !S.ended && S.flag.mode !== "red" && !out && Object.values(sets).some(n => n > 0) && S.clock >= LAPT * 1.35;
      u2 = `<div class="tx-u2"><button class="tx-cyc" data-a="runTyre" data-c="${code}" ${!inGarage || queued ? "disabled" : ""}><small>Reifen</small>${TYN[pref.tyre] || pref.tyre} · ${sets[pref.tyre] || 0}</button><button class="tx-cyc" data-a="runLaps" data-c="${code}" ${!inGarage || queued ? "disabled" : ""}><small>Runden</small>${pref.laps}</button>
        ${S.type === "q" ? `<div class="seg">${[["push", "▲ Angriff"], ["norm", "● Sauber"], ["save", "▼ Sicher"]].map(([v, t]) => `<button data-a="pace" data-c="${code}" data-v="${v}" class="${(o.pace || "norm") === v ? "on" : ""}">${t}</button>`).join("")}</div>` : ""}
        ${inGarage ? `<button class="tx-box" data-a="dispatch" data-c="${code}" ${can && !queued ? "" : "disabled"}>${queued ? "Wartet …" : "Raus"}</button>` : onCircuit ? `<button class="tx-box" data-a="garage" data-c="${code}">Rein</button>` : ""}</div>`;
    }
    return `<div class="tx-unit" style="--c:${c.drv.color}">${u1}${u2}</div>`;
  }).join("");
  const sure = Date.now() - TMRT.abortSure < 4000;
  const team = `<div class="tx-tbk">${race ? `<div class="seg">${[["free", "Frei fahren"], ["hold", "Halten"], ["swap", "Tauschen"]].map(([v, t]) => `<button data-a="order" data-v="${v}" class="${TMRT.team.order === v ? "on" : ""}">${t}</button>`).join("")}</div>` : `<span class="k">${esc(S.name)} · Autos selbst rausschicken</span>`}
    <div class="tx-radio">${TMRT.feed.slice(0, 3).map(f => `<div class="${f.kind}">${esc(f.text)}</div>`).join("") || '<div>Noch kein Funkverkehr.</div>'}</div>
    <div class="tx-foot"><button class="key${sure ? " go" : ""}" data-a="abort">${sure ? "Nochmal: abbrechen" : "Wochenende abbrechen"}</button></div></div>`;
  el.innerHTML = `<div class="tx tx-con">${units}${team}</div>`;
  const r = $("tmRace"); if (r && el.parentNode && el.parentNode.offsetHeight) r.style.setProperty("--ch", el.parentNode.offsetHeight + "px");
};
try { if ($("tmHub") && $("tmHub").classList.contains("show") && TM) tmHub(TM_TAB); } catch (e) { }

/* Direkteinstieg aus der GRIDLINE-Spielauswahl. */
if (new URLSearchParams(window.location.search).get("mode") === "team-manager") {
  document.addEventListener("click", e => {
    const target = e.target instanceof Element ? e.target : null;
    const back = target && target.closest("#tmHub [data-x='back'], #tmHub [data-h='exit']");
    if (!back) return;
    e.preventDefault(); e.stopImmediatePropagation();
    window.location.href = "../main-menu.html";
  }, true);
  const launchTeamManager = () => { if (typeof tmStartMenu === "function") tmStartMenu(); };
  if (document.readyState === "complete") launchTeamManager();
  else window.addEventListener("load", launchTeamManager, { once: true });
}
