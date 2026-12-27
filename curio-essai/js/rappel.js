/* Curio · Notifications, même app fermée. Même système que MonBudget (js/rappel.js) : cet appareil s'inscrit, le script Google envoie à l'heure (monbudget/outils/rappels).
   En ligne (rappels/{uid}_curio) : adresse des appareils, heure, dernier jour fait, jour de la nouvelle semaine. Jamais une leçon ni un score. */
var NTK="curio-notifs",NT={},NTP=0,NTT=null;
/* NT, propre à ce téléphone : id de l'appareil, on, vu (fenêtre déjà montrée), s (dernier état envoyé), at (dernier renouvellement) */
try{NT=JSON.parse(localStorage.getItem(NTK)||"{}")||{}}catch(e){}
function ntS(){try{localStorage.setItem(NTK,JSON.stringify(NT))}catch(e){}}
function ntNom(){var u=navigator.userAgent;return /iPhone/.test(u)?"iPhone":/iPad/.test(u)||(/Mac/.test(u)&&navigator.maxTouchPoints>1)?"iPad":/Mac/.test(u)?"Mac":/Android/.test(u)?"téléphone":"appareil"}
function ntCet(){var n=ntNom();return(n==="appareil"||n==="iPhone"||n==="iPad"?"cet ":"ce ")+n}
function ntInst(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}
function ntCpt(){return !!(CM&&!CM.out)}
function ntOn(){return !!(NT.on&&ntCpt()&&window.Notification&&Notification.permission==="granted")}
function ntHeure(){var t=S.settings.remind;return /^\d\d:\d\d$/.test(t||"")?t:"19:00"}
const nfJour=()=>S.settings.nfOn!==false,nfSem=()=>S.settings.nfSem!==false;
/* Séance ou grand test du jour déjà fait (après le grand test, la semaine repart à vide) */
const dayDone=()=>!!doneToday()||(S.bilans||[]).some(b=>b.date===today());
/* Nouvelle semaine : le lendemain du grand test, si elle n'est pas commencée et qu'il reste une semaine entière de leçons */
function semJour(){const b=(S.bilans||[])[(S.bilans||[]).length-1];return b&&!days().length&&S.path.length-S.pos>=6?addD(b.date,1):""}
function ntVoir(){return !NT.vu&&!window.claude&&S.onboarded&&!ob&&cSum(S).lec>0}
function ntVu(){NT.vu=1;ntS()}
function ntLoc(ms,tz){return new Date(ms).toLocaleString("sv",{timeZone:tz,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).replace(", "," ")}
function ntEtat(){const x={h:ntHeure(),soir:nfJour()?ntHeure():"",sem:nfSem()?semJour():"",deb:S.start&&S.start>today()?S.start:"",fait:dayDone()?today():"",tz:"Europe/Paris"};
 try{x.tz=Intl.DateTimeFormat().resolvedOptions().timeZone||x.tz}catch(e){}return x}
/* Jour du grand test, gardé sur le téléphone : sw.js adapte le texte, rien de plus en ligne */
function ntNote(){const d=days(),j=d.length>=6?addD(d[5].date,1):"";try{caches.open("notifs-curio").then(c=>c.put("bilan",new Response(j))).catch(()=>{})}catch(e){}}
/* Appelé à chaque enregistrement : n'envoie que si un rappel change */
function ntMaj(){if(!ntOn()||BAD||!S.onboarded)return;ntNote();if(dayDone())ntRange();const s=JSON.stringify(ntEtat());if(s===NT.s)return;clearTimeout(NTT);NTT=setTimeout(ntVite,800)}
function ntVite(){if(!NTT)return;clearTimeout(NTT);NTT=null;ntPousse().catch(()=>{})}
/* Séance faite : le rappel encore affiché sur le téléphone n'a plus lieu d'être */
function ntRange(){try{navigator.serviceWorker.ready.then(r=>r.getNotifications({tag:"curio-jour"})).then(l=>l.forEach(n=>n.close())).catch(()=>{})}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(document.hidden)ntVite();else ntMaj()});
async function ntPousse(plus){const x=ntEtat(),s=JSON.stringify(x);x.p=ntSuite(x,Date.now(),ntLoc);Object.assign(x,plus||{});x.ts=Date.now();await fbReady();const u=BFB.user();if(!u||!CM||u.uid!==CM.uid)throw{code:"auth/no-user"};await BFB.rap(CM.uid,x,"curio");NT.s=s;ntS()}
function ntDev(k){const d={};d[NT.id]={k,n:ntNom(),ts:Date.now()};return{dev:d}}
async function ntActive(){if(window.claude){toast("Possible dans la vraie app");return}
 if(!ntCpt()){NTP=1;ntFerme();ACM=CM?CM.mail:ACM;accOpen(CM?"in":"new");return}
 if(/^iP/.test(ntNom())&&!ntInst()){ntFen("inst");return}
 if(!("Notification"in window)||!("serviceWorker"in navigator)||!("PushManager"in window)){toast("Pas possible sur "+ntCet());return}
 const p=await Notification.requestPermission();if(p!=="granted"){ntFen("non");return}
 ntB(true);
 try{await fbReady();const k=await BFB.token(await navigator.serviceWorker.ready);if(!NT.id)NT.id="a"+Date.now().toString(36)+Math.random().toString(36).slice(2,10);await ntPousse(ntDev(k));NT.on=1;NT.at=Date.now();ntVu();ntNote();
  if(S.settings.remindSet&&ntAncien())ntFen("cal");else ntFerme();render();toast("Notifications activées")}
 catch(e){ntB(false);const f=$(".ntf");if(f)f.textContent="Code : "+String(e&&(e.code||e.name)||"inconnu");toast("Activation impossible, réessaie")}}
function ntB(b){const e=$("#nt-b");if(e){e.disabled=b;e.textContent=b?"Activation…":"Activer"}}
async function ntOff(){if(!NT.on)return;NT.on=0;NT.s="";ntS();try{await ntPousse(ntDev(""))}catch(e){}try{await BFB.noToken()}catch(e){}}
function ntBasc(){if(ntOn()){ntOff();render();toast("Notifications coupées")}else ntActive()}
async function ntEssai(){try{await ntPousse({p:Date.now(),essai:Date.now()});toast("Arrive d’ici 5 minutes")}catch(e){toast("Essai impossible, réessaie")}}
/* L'adresse d'un appareil peut changer : renouvelée une fois par semaine */
async function ntVeille(){if(!ntOn())return;try{if(Date.now()-(NT.at||0)>7*864e5){await fbReady();const k=await BFB.token(await navigator.serviceWorker.ready);await ntPousse(ntDev(k));NT.at=Date.now();ntS()}else ntMaj()}catch(e){}}
try{navigator.serviceWorker.addEventListener("message",e=>{if(e.data&&e.data.g&&S.onboarded&&!uiBusy()&&!ACV)goHome()})}catch(e){}

/* Fenêtre : au premier lancement de cette version, une seule fois par appareil, jamais avant une première leçon */
const BELLG='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 003.4 0"/></svg>';
const ntEl=()=>$(".sheet.nts:not(.fx-out)");
function ntFerme(){const e=ntEl();if(e)e.remove()}
function ntPlus(){ntVu();ntFerme()}
function ntCalFin(){NT.cal=1;ntS();ntFerme();if(tab==="settings")render()}
const ntL=l=>'<ol class="nte">'+l.map(x=>'<li>'+x+'</li>').join("")+'</ol>',ntOk=(t,a)=>'<button class="pbtn" onclick="'+a+'">'+t+'</button>',ntIc='<div class="remi">'+BELLG+'</div>';
const ntApercu=()=>'<div class="ntx" aria-hidden="true"><img src="assets/curio.png" alt="" width="40" height="40"><div><b>Ta séance est prête</b><span>Quelques minutes suffisent.</span></div><time>'+ntHeure()+'</time></div>';
function ntH(v){
 if(v==="cal")return ntIc+'<h2>Supprime l’ancien rappel</h2><p class="tp">Si tu avais ajouté Curio à Calendrier, <span class="nw">enlève-le</span> pour ne pas être prévenu deux fois.</p>'+ntL(["Dans <b>Calendrier</b>, touche « Curio : ta séance du jour », à la date d’aujourd’hui.","Touche <b>Supprimer l’événement</b>.","Choisis <b>Supprimer tous les événements futurs</b>."])+ntOk("C’est fait","ntCalFin()");
 if(v==="inst")return ntIc+'<h2>Ajoute d’abord l’app</h2><p class="tp">Sur '+ntNom()+', les notifications marchent depuis l’icône de l’écran d’accueil.</p>'+ntL(["Dans Safari, touche <b>Partager</b>, puis <b>Sur l’écran d’accueil</b>.","Ouvre Curio depuis son icône et connecte-toi : ta progression te suit.","Active les notifications."])+ntOk("J’ai compris","ntPlus()");
 if(v==="non")return ntIc+'<h2>Notifications bloquées</h2><p class="tp">Autorise Curio dans les réglages de '+ntCet()+', partie Notifications, puis reviens les activer dans Réglages, Rappels.</p>'+ntOk("J’ai compris","ntPlus()");
 return ntApercu()+'<h2>Curio te prévient, même fermé</h2><p class="tp">À l’heure que tu choisis, si ta séance n’est pas faite. Et quand une nouvelle semaine t’attend.</p>'+(ntCpt()?'':'<p class="tp">Il te faut un compte Berinserg, gratuit.</p>')+'<div class="duo"><button class="fromb" onclick="ntPlus()">Pas maintenant</button><button class="pbtn" id="nt-b" onclick="ntActive()">'+(ntCpt()?"Activer":CM?"Me connecter":"Créer mon compte")+'</button></div><p class="mut ntf">À retrouver dans Réglages, Rappels.</p>'}
function ntFen(v){ntFerme();const m=document.createElement("div");m.className="sheet nts";m.innerHTML='<div class="card ntw" role="dialog" aria-modal="true">'+ntH(v)+'</div>';document.body.appendChild(m)}
/* Réglages, Rappels (même page que MonBudget) */
function ntPage(){const nt=ntOn(),j=nfJour(),s=nfSem();return sgrp("Notifications",stog(nt,"ntb","Sur "+ntCet(),"Même app fermée")+(nt?sact("Envoyer un essai","nte"):""),nt||ntCpt()?"":"Il faut un compte Berinserg, gratuit.")+
 sgrp("Ce qu’on te rappelle",stog(j,"nfon","Ma séance du jour","Seulement si elle n’est pas faite")+stog(s,"nfsem","Ma nouvelle semaine","Le lendemain du grand test")+(j||s?'<label class="srow"><span class="sn">Heure</span><input type="time" id="rmd" value="'+esc(ntHeure())+'"></label>':''),"Dans la cloche, et en notification si tu les actives.")+
 (ntAncien()?sgrp("Ancien rappel",sact("L’enlever de Calendrier","ntcal")):"")}
/* L'ajout à Calendrier n'existe plus depuis la 1.11.0 : l'aide pour l'enlever s'efface après « C'est fait » et n'apparaît pas aux nouveaux */
function ntAncien(){return !NT.cal&&!!S.since&&S.since<="2026-12-28"}
