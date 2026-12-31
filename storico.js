/* ===== ESPN 16 – STORICO TRADE (come «Trade Alert · Operazioni chiuse» di Dreamers) =====
   TRADES: una riga per operazione, la più recente in cima: {data:"gg/mm/aaaa",ora:"hh:mm",titolo:"Scambio",lati:[["QUE",["Giocatore","Scelta 1° giro 2027"]],["HOU",[...]]]}
   (ogni lato = squadra e ciò che RICEVE). Si aggiunge quando un GM manda lo scambio con «Copia per Claude» del Pic-Trade.
   (44) In più, in automatico dalla lega ESPN (lega-data.js): LEGA.trades = giocatori arrivati con uno scambio e ancora in rosa, raggruppati per ora
   (ESPN non mostra in pubblico le scelte scambiate né chi è stato poi ceduto di nuovo); se c è una riga a mano per la stessa data e le stesse squadre vale quella.
   LEGA.mov = firme e tagli di free agent («Movimenti»). Banner in Home per 24 ore dopo ogni scambio, come Dreamers (tocca → Storico trade). */
const TRADES=[
 /* (31/12) due scambi mandati da Francesco: giocatori dal lunedì (quando ESPN li sposta), scelte subito */
 {data:"31/12/2026",ora:"12:01",titolo:"Scambio",lati:[["LVA",["Noah Clowney","Swap 1° giro 2028: la peggiore tra Aliens e Mavericks"]],["CAN",["Swap 1° giro 2028: la migliore tra Aliens e Mavericks","Scelta 2° giro 2031 (degli Aliens)"]]]},
 {data:"31/12/2026",ora:"12:00",titolo:"Scambio",lati:[["LVA",["Collin Gillespie","Toumani Camara"]],["FAL",["Bennett Stirtz","Keegan Murray","Cameron Johnson","Scelta 2° giro 2029 (degli Aliens)","Scelta 2° giro 2031 (dei Samb)"]]]},
 /* (30/12) scambio mandato da Francesco: giocatori dal lunedì (quando ESPN li sposta), scelte subito */
 {data:"30/12/2026",ora:"12:00",titolo:"Scambio",lati:[["BOS",["John Collins"]],["FAL",["Jake LaRavia","Scelta 3° giro 2027 (dei Teabags)","Scelta 2° giro 2031 (dei Mavericks, torna a casa)"]]]},
 /* (26/12) scambio mandato da Francesco: giocatori dal lunedì (quando ESPN li sposta), scelte subito */
 {data:"26/12/2026",ora:"16:27",titolo:"Scambio",lati:[["LVA",["Trae Young","Cameron Johnson","Scelta 2° giro 2031 (dei Samb)"]],["NYS",["Tyrese Haliburton","Jamison Battle","Scelta 3° giro 2031 (degli Aliens)"]]]},
 /* (24/12) scambio mandato da Francesco: giocatori dal lunedì (quando ESPN li sposta), scelte subito */
 {data:"24/12/2026",ora:"15:50",titolo:"Scambio",lati:[["ALA",["Michael Porter Jr."]],["FAL",["Toumani Camara","Scelta 2° giro 2029 (dei Whales)","Scelta 3° giro 2028 (dei Whales)"]]]},
 /* (22/12/2026) scambi del 21/12 visti su ESPN quando la lega è tornata pubblica, scelte dal file della lega del 22/12 */
 {data:"21/12/2026",ora:"14:31",titolo:"Scambio",lati:[["FAL",["Keldon Johnson","Scelta 2° giro 2027 (dei Cougars)","Scelta 3° giro 2027 (degli Aviators)","Scelta 1° giro 2031 (dei Cougars)"]],["HOU",["Nickeil Alexander-Walker","Scelta 2° giro 2030 (dei Mavericks)"]]]},
 {data:"21/12/2026",ora:"09:31",titolo:"Scambio",lati:[["HON",["Kelly Oubre Jr."]],["SRO",["Duncan Robinson","Joan Beringer","Scelta 2° giro 2030 (dei Monk Seal)"]]]},
 {data:"21/12/2026",ora:"09:31",titolo:"Scambio",lati:[["ALB",["Coby White","Yves Missi"]],["SRO",["Day'Ron Sharpe"]]]},
 {data:"21/12/2026",ora:"09:22",titolo:"Scambio",lati:[["LVA",["Keegan Murray"]],["CAN",["Nolan Traore"]]]},
 /* (22/12/2026) scambi presi dal file della lega del 22/12 (contratti e scelte) con data e ora registrate da ESPN */
 {data:"07/12/2026",ora:"22:24",titolo:"Scambio",lati:[["CHA",["Austin Reaves"]],["LVA",["Keyonte George"]]]},
 {data:"07/12/2026",ora:"09:34",titolo:"Scambio",lati:[["LVA",["Paolo Banchero","Bennett Stirtz","Scelta 1° giro 2028 (la loro, tornata dai Mayans)"]],["CAN",["Jaylon Tyson","Darius Acuff Jr.","Scelta 1° giro 2027 (dei Bluesky, migliore tra Bluesky e Mavericks)","Scelta 1° giro 2030 (degli Aliens, swap con Mayans e Bluesky)","Scelta 2° giro 2030 (dei TeaBags)","Swap 1° giro 2029: i Mayans prendono la migliore anche con la scelta degli Aliens"]]]},
 {data:"30/11/2026",ora:"11:57",titolo:"Scambio",lati:[["WIC",["Karim Lopez","Bobby Portis","Scelta 2° giro 2029 (via Houston)"]],["BOS",["Nique Clifford","Ryan Kalkbrenner"]]]},
 {data:"30/11/2026",ora:"11:29",titolo:"Scambio",lati:[["CHA",["Anfernee Simons"]],["DET",["De'Andre Hunter"]]]},
 {data:"23/11/2026",ora:"09:28",titolo:"Scambio",lati:[["HON",["Miles Bridges"]],["CHA",["Andrew Wiggins","Josh Hart"]]]},
 /* (113) scambio Quebec-Cleveland del 15/11/2026 */
 {data:"15/11/2026",ora:"15:44",titolo:"Scambio",lati:[["QUE",["Brayden Burries","Morez Johnson Jr.","Hannes Steinbach","Scelta 1° giro 2031 (dei Cadavers)","Scelta 2° giro 2027 (dei Mayans)","Scelta 2° giro 2027 (dei Mavericks)"]],["CLE",["Brandon Miller","Christian Braun"]]]},
 /* (111) foto «ESPN Trade a 2 squadre» (12/11/2026): ai Ducks Ament, Philon Jr. e la 2ª 2028 dei Bluesky; ai Bluesky Sharpe e Aldama. In campo con la nuova squadra dal turno che parte lunedì */
 {data:"12/11/2026",ora:"19:14",titolo:"Scambio",lati:[["QUE",["Nate Ament","Labaron Philon Jr.","Scelta 2° giro 2028 (dei Bluesky)"]],["ALB",["Day'Ron Sharpe","Santi Aldama"]]]},
 /* (44) primo scambio da quando è entrato Francesco (foto «ESPN Trade», 09/11/2026; ora dalla lega ESPN) */
 {data:"11/11/2026",ora:"11:01",titolo:"Scambio",lati:[["CAN",["Scelta 1° giro 2027 (dei Ducks)","Scelta 1° giro 2029 (dei Ducks)"]],["QUE",["Scelta 1° giro 2028 (dei Ducks)","Scelta 1° giro 2030 (dei Mayans, migliore tra Mayans, Bluesky e Aliens)","Scelta 1° giro 2030 (dei Ducks)","Scelta 1° giro 2030 (via Santa Rosa)"]]]},
 {data:"09/11/2026",ora:"21:15",titolo:"Scambio",lati:[["HON",["Rui Hachimura"]],["QUE",["Koa Peat","Scelta 2° giro 2027 (via Honolulu)","Scelta 3° giro 2028 (via Mavericks)"]]]}
];/* (115) giocatori degli scambi: subito nelle rose della nuova squadra; negli scontri diretti dal lunedì (formazione ESPN) */
try{window.e16Pending&&e16Pending(TRADES)}catch(e){}try{window.e16CapResync&&e16CapResync()}catch(e){}/* (24/12) capsync rivede gli scambi ora che TRADES c è */

(function(){
const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sur=n=>{const p=String(n).replace(/\s+(Jr\.?|II|III|IV)$/i,"").split(" ");return p.length>1?p.slice(1).join(" "):p[0]};
const nmAb=n=>{const p=String(n).split(" ");return p.length>1?p[0][0]+". "+p.slice(1).join(" "):n};
const nick=t=>TM[t]?TM[t].nome.split(" ").slice(-1)[0]:t;
const wedge=t=>`<span class="wedge" style="--tc:${TCOL[t]}"><span class="badge logo lg-${t}"></span></span>`;
const isPl=n=>{try{return!!(OWNH[__ownKey(n)]||VAL.p[n])}catch(_){return false}};
const RLx=n=>{try{const t=OWNH[__ownKey(n)];const g=t&&(ROSE[t]||[]).find(x=>__ownKey(x[0])===__ownKey(n));const r=g?String(g[3]).split(",")[0]:"";return r==="C"?"C":/G/.test(r)?"G":"F"}catch(_){return"F"}};
const pad=v=>String(v).padStart(2,"0");
const fromTs=ms=>{const f=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date(ms)),g=t=>f.find(x=>x.type===t).value;return{data:`${g("day")}/${g("month")}/${g("year")}`,ora:`${g("hour")}:${g("minute")}`}};
/* ora italiana "gg/mm/aaaa" + "hh:mm" → istante (ms) */
const tsOf=x=>{if(x.ts)return x.ts;if(!x.data||!x.ora)return 0;const[d,m,y]=x.data.split("/").map(Number),[hh,mm]=x.ora.split(":").map(Number);
 const guess=Date.UTC(y,m-1,d,hh,mm),off=(()=>{const f=fromTs(guess);const[d2,m2]=f.data.split("/").map(Number),[h2,mi2]=f.ora.split(":").map(Number);return Date.UTC(y,m2-1,d2,h2,mi2)-guess})();return guess-off};
/* scambi: righe a mano + automatici da ESPN (stesso giorno e stesse squadre = vale la riga a mano) */
/* (122) REGOLA FRANCESCO: nello storico SOLO gli scambi registrati a mano (TRADES), quando Francesco li manda con le scelte.
   ESPN non ha le scelte, quindi i suoi scambi sono incompleti: non si aggiungono più in automatico (prima comparivano due volte). */
function allTrades(){const L=TRADES.map(x=>({...x,ts:tsOf(x),auto:0}));
 if(false)try{/* (44) lo storico parte dal primo scambio di Francesco (09/11/2026): quelli prima non si mostrano */for(const T of (LEGA.trades||[]).filter(x=>x.d>=Date.parse("2026-11-09T00:00:00Z"))){const by={};for(const[t,p]of T.l)(by[t]=by[t]||[]).push(p);const f=fromTs(T.d),tms=Object.keys(by).sort().join();
  if(L.some(x=>x.data===f.data&&x.lati.map(l=>l[0]).sort().join().includes(tms)))continue;
  L.push({data:f.data,ora:f.ora,titolo:"Scambio",lati:Object.keys(by).map(t=>[t,by[t]]),ts:T.d,auto:1})}}catch(_){}
 return L.sort((a,b)=>b.ts-a.ts)}
window.e16Trades=allTrades;
function vStorico(){const T=allTrades();
 const cell=x=>x&&TM[x[0]]?`<div class="tc">${wedge(x[0])}<div class="tct"><small>${e(nick(x[0]))} · riceve</small><div class="trc"><div>${x[1].map(n=>`<span${isPl(n)?"":` class="tcr2"`}>${e(isPl(n)?sur(n):n)}</span>`).join("")}</div></div></div></div>`:`<div class="tc"></div>`;
 const rows=T.map(x=>{const sides=x.lati.length>=2?x.lati:[...x.lati,null];return `<div class="tr3"><div class="tty3"><span>${e(x.titolo||"Scambio")}${x.data?" "+x.data.slice(0,5):""}</span></div>${sides.map(cell).join("")}</div>`}).join("");
 const M=(typeof LEGA!=="undefined"&&LEGA.mov||[]).filter(m=>m.ty==="add"||m.ty==="drop");
 const mv=M.slice(0,120).map(m=>{const f=fromTs(m.d);return `<div class="e16mv" ${isPl(m.p)||m.ty==="drop"?`data-pl="${e(m.p)}"`:""}><span class="e16mvd">${f.data.slice(0,5)}</span>${m.t&&TM[m.t]?wedge(m.t):"<span></span>"}<span class="e16mvt ${m.ty}">${m.ty==="add"?"Firmato":"Tagliato"}</span><b>${e(m.p)}</b><small>${m.t?e(nick(m.t)):""}</small></div>`}).join("");
 return `<button class="gback" data-go="home">‹ Home</button><h2><span class="t"><span>Trade Alert</span></span><em>Operazioni chiuse</em></h2>`+
  (rows?`<div class="tbl-wrap ttab">${rows}</div><p class="note">Scambi registrati a mano (Pic-Trade) e quelli letti in automatico da ESPN («· ESPN»): di questi ESPN mostra solo i giocatori arrivati con lo scambio e ancora in rosa; le scelte del Draft scambiate non si vedono.</p>`:`<p class="note">Nessuno scambio registrato finora.</p>`)+
  `<h2><span class="t"><span>Movimenti</span></span><em>free agent · da ESPN</em></h2>${mv?`<div class="e16mvl">${mv}</div>`:`<p class="note">Nessun movimento.</p>`}`}
window.SCAMBIV=window.SCAMBIV||{};SCAMBIV.storico=vStorico;
/* banner in Home (striscia che scorre) per 24 ore dopo ogni scambio, come Dreamers: per ogni lato la squadra che riceve e i giocatori */
window.e16TradeCards=function(){const now=Date.now(),H=24*36e5;
 return allTrades().filter(x=>x.ts&&now>=x.ts&&now-x.ts<H).map(x=>{const side=l=>{const t=l[0],its=l[1]||[],pl=its.filter(isPl),ot=its.filter(n=>!isPl(n));
   return `<div class="tmcol"><div class="tmhd" style="background:linear-gradient(90deg,${TCOL[t]||"#334"},rgba(0,0,0,.25))"><span class="tmlg"><span class="badge logo lg-${t}"></span></span>${e(nick(t))} ricevono</div>${pl.map(n=>`<span class="tmp"><i class="${RLx(n)}"></i>${e(nmAb(n))}</span>`).join("")}${ot.map(n=>`<span class="tmcr">${e(n)}</span>`).join("")}</div>`};
  return `<div class="tmc" data-tmgo="1" role="link" tabindex="0" aria-label="Apri lo scambio nello Storico trade"><div class="tmrow">${x.lati.map(side).join('<span class="tmar">⇄</span>')}</div></div>`})};
document.addEventListener("click",ev=>{const b=ev.target.closest("[data-tmgo]");if(!b)return;ev.preventDefault();cur="storico";curTeam=null;render();scrollTo(0,0)});
})();
