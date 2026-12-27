/* Curio · Cloche : centre de notifications, rappel de sauvegarde, nouveautés */
const BELLI='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 17h12l-1.6-2.2v-4a4.4 4.4 0 0 0-8.8 0v4L6 17z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
 BELLF='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 17h12l-1.6-2.2v-4a4.4 4.4 0 0 0-8.8 0v4L6 17z"/><path d="M10 20a2 2 0 0 0 4 0" fill="none"/></svg>';
function nfRead(k,v){S.nfRead=S.nfRead||{};S.nfRead[k]=v||1;const ks=Object.keys(S.nfRead);while(ks.length>60)delete S.nfRead[ks.shift()]}
/* Rappel de sauvegarde (commun aux apps Berinserg) : notif si aucune copie depuis 30 jours */
function bkDays(){if(!S.since){S.since=today();save()}const a=(S.bkAt||S.since).split("-");return Math.floor((new Date()-new Date(+a[0],+a[1]-1,+a[2]))/864e5)}
function bkLine(){if(!S.bkAt)return "Jamais copiée sur cet appareil";const a=S.bkAt.split("-");return "Dernière copie le "+new Date(+a[0],+a[1]-1,+a[2]).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})}
function nfList(){const L=[],R=S.nfRead||{},n=new Date(),ms=n.getHours()*60+n.getMinutes();
 if(CM&&CM.out){const k="acc:"+CM.uid;if(R[k]!==2)L.push({k,t:"acc",r:R[k]===1,title:"Reconnecte-toi à ton compte",text:"La sauvegarde en ligne est en pause. Ta progression reste sur ce téléphone."})}
 if(S.onboarded){const bd=bkDays();if(bd>=30&&!(CM&&!CM.out)){const k="bk:"+Math.floor(bd/30);if(R[k]!==2)L.push({k,t:"bk",r:R[k]===1,title:"Pense à copier ta sauvegarde",text:(S.bkAt?"Ta dernière copie date de plus de 30 jours.":"Tu n'as encore jamais copié ta sauvegarde.")+" Garde-la dans Notes : si les données de Safari sont effacées, ta progression n'est pas perdue."})}}
 if(vlt(S.seenV,NEWS[0].v)||vlt(CURIO_V,S.seenV)){const nw=NEWS[0],k="news:"+nw.v;if(R[k]!==2)L.push({k,t:"news",r:R[k]===1,title:"Nouveau dans Curio "+nw.v,text:nw.s||(nw.t+" : "+nw.items.length+(nw.items.length>1?" changements.":" changement."))})}
 if(started()&&!dayDone()){const sem=nfSem()&&semJour()===today(),tm=ntHeure().split(":");if((sem||nfJour())&&ms>=+tm[0]*60+ +tm[1]){const k="jour:"+today();if(R[k]!==2)L.push({k,t:"jour",r:R[k]===1,title:sem?"Ta nouvelle semaine est prête":bilanReady()?"Ton grand test est prêt":"Ta séance est prête",text:sem?"Six leçons à découvrir.":bilanReady()?"Il fait le tour de ta semaine.":"Quelques minutes suffisent."})}}
 return L.sort((a,b)=>(a.r?1:0)-(b.r?1:0))}
function bellUpd(force){const el=$("#me");if(!el)return;const n=nfList().filter(x=>!x.r).length;if(!force&&el.dataset.n===String(n))return;el.dataset.n=String(n);el.className="bl bell"+(n?" on":"");el.innerHTML=(n?BELLF:BELLI)+(n?'<i class="bd">'+n+'</i>':"");el.setAttribute("aria-label",n?n+" notification"+(n>1?"s":""):"Notifications")}
const BKI='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
const ACI='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8.2" r="3.7"/><path d="M4.8 19.5a7.2 7.2 0 0 1 14.4 0"/></svg>';
function nfOpen(){const m=document.createElement("div");m.className="sheet nfsh";
 const draw=()=>{const L=nfList();m.innerHTML='<div class="card nfc"><div class="nfh"><h2>Notifications</h2><button class="nfx" data-nf="close" aria-label="Fermer">'+ic("x",18)+'</button></div>'+
  (L.length?L.map(x=>'<div class="nfi'+(x.r?" rd":"")+'" style="--c:'+(x.t==="news"?"#7b6cf6":x.t==="bk"||x.t==="acc"?"#3d86ff":"#1fb5a3")+'"><span class="nfg">'+(x.t==="news"?ic("star",18):x.t==="bk"?BKI:x.t==="acc"?ACI:BELLI)+'</span><div class="nfb"><b>'+esc(x.title)+'</b><div class="mut">'+esc(x.text)+'</div><div class="nfa"><button class="nfp" data-nf="'+(x.t==="news"?"news":x.t==="bk"||x.t==="acc"?x.t:"go")+'" data-k="'+x.k+'">'+(x.t==="news"?"Découvrir":x.t==="bk"?"Sauvegarder":x.t==="acc"?"Me reconnecter":"Commencer")+'</button><button class="nfl" data-nf="del" data-k="'+x.k+'">Effacer</button></div></div></div>').join(""):'<div class="nfe">'+BELLI+'<p class="mut">Rien de neuf. Tes rappels et les nouveautés de Curio apparaîtront ici.</p></div>')+
  '<button class="fromb" data-nf="set">'+ic("sliders",16)+'Régler les rappels</button></div>'};
 draw();L0();
 function L0(){nfList().forEach(x=>{if(!x.r)nfRead(x.k,1)});save()}
 m.onclick=e=>{if(e.target===m){m.remove();bellUpd(true);return}const b=e.target.closest("[data-nf]");if(!b)return;const a=b.dataset.nf,k=b.dataset.k;
  if(a==="close"){m.remove();bellUpd(true)}
  else if(a==="del"){nfRead(k,2);if(k.startsWith("news:"))S.seenV=NEWS[0].v;save();draw();bellUpd(true)}
  else if(a==="news"){nfRead(k,2);S.seenV=NEWS[0].v;save();m.remove();bellUpd(true);newsSheet()}
  else if(a==="go"){nfRead(k,2);save();m.remove();bellUpd(true);go("today")}
  else if(a==="set"){m.remove();bellUpd(true);tab="settings";rg="rappel";render(true)}
  else if(a==="bk"){nfRead(k,2);save();m.remove();bellUpd(true);tab="settings";rg="copie";render(true)}
  else if(a==="acc"){nfRead(k,1);save();m.remove();bellUpd(true);ACM=CM.mail;accOpen("in")}};
 document.body.appendChild(m)}
const newsDay=s=>{const d=parse(s);return d.toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"numeric"})};
function newsSheet(){const m=document.createElement("div");m.className="sheet nfsh";
 m.innerHTML='<div class="card nfc news"><div class="nfh"><h2>Nouveautés</h2><button class="nfx" data-r="0" aria-label="Fermer">'+ic("x",18)+'</button></div>'+NEWS.map((n,i)=>'<div class="nwv'+(i?" old":"")+'"><div class="nwh"><span class="nwb">'+n.v+'</span><b>'+esc(n.t)+'</b><span class="mut">'+esc(newsDay(n.d))+'</span></div><ul>'+n.items.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>').join("")+'<button class="pbtn" data-r="0">Super !</button></div>';
 m.onclick=e=>{if(e.target===m||e.target.closest("[data-r]"))m.remove()};document.body.appendChild(m)}
try{setInterval(()=>bellUpd(),30000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)bellUpd()})}catch(e){};
/* Bandeaux de protection des données (communs aux apps Berinserg) */
function badH(){return '<div class="card warnc"><b>Ta sauvegarde n’a pas pu être lue</b><div class="mut">Pour la protéger, Curio n’enregistre plus rien. Envoie-toi la copie, puis restaure une sauvegarde dans Réglages › Copie de secours ou écris à berinserg.app@gmail.com.</div><button class="fromb" onclick="badSend()">Envoyer la copie</button></div>'}
function svfH(){return '<div class="card warnc" id="svf"'+(SVF?'':' style="display:none"')+'><b>Tes derniers progrès ne sont pas enregistrés</b><div class="mut">Le stockage du téléphone est peut-être plein, ou tu es en navigation privée.</div></div>'}
function badSend(){const t=BAD||"",fb=()=>dlSave("curio-copie-de-secours.txt",t,"Copie enregistrée");try{if(navigator.share){navigator.share({title:"Curio, copie de secours",text:t}).catch(e=>{if(!e||e.name!=="AbortError")fb()});return}}catch(e){}fb()}
