/* Curio · Cloud : sauvegarde en ligne de la progression (compte Berinserg, Firebase). Même fonctionnement que MonBudget. */
/* Configuration publique du projet Firebase (pas un secret : les règles de monbudget/outils/firestore.rules protègent les données) */
const FBC={apiKey:"AIzaSyBW2LYDOegnoJIB4UXPGN45P0_keVZg1rk",authDomain:"berinserg.firebaseapp.com",projectId:"berinserg",messagingSenderId:"897793678944",appId:"1:897793678944:web:b35d91d9d4ac94b461ed05"};
/* CM : lien entre ce téléphone et le compte. uid, mail, rev (version en ligne connue), h (empreinte du dernier état envoyé), dirty (changements à envoyer), at (dernière synchro), ver (e-mail confirmé), out (à reconnecter) */
const CMK="curio-cloud",BKK="curio-v1-avant-cloud";
let CM=null,CS="local",pend=0,FBP=null,SYN=null,ACF=null,LASTH=null;
try{const c=JSON.parse(localStorage.getItem(CMK)||"null");if(c&&c.uid)CM=c}catch(e){}
function cmS(){try{if(CM)localStorage.setItem(CMK,JSON.stringify(CM));else localStorage.removeItem(CMK)}catch(e){}}
function cmWhen(t){const d=new Date(t),h=d.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});return(iso(d)===today()?"aujourd’hui":"le "+d.toLocaleDateString("fr-FR",{day:"numeric",month:"long"}))+" à "+h}
function csText(){if(!CM)return"";if(CM.out)return "Reconnecte-toi pour reprendre la sauvegarde en ligne.";if(ACF)return "En attente de ton choix entre deux versions.";if(CS==="big")return "Ta progression est trop volumineuse pour la sauvegarde en ligne. Elle reste enregistrée sur ce téléphone.";return "En attente de connexion. Tes progrès sont sur ce téléphone et partiront dès que possible."}
function cst(s){const p=CS;CS=s;csUpd();if(p!==s&&tab==="settings"&&(rg==="compte"||!rg)&&S.onboarded&&!ob&&!uiBusy()&&!ACV)render()}
/* Empreinte de la progression : ignore ce qui change tout seul (semaine et série recalculées à l'ouverture, ordre des prochaines leçons, notifs lues) ou qui est propre au téléphone (voix).
   Toute séance change aussi results, xp ou bilans : rien d'utile n'est perdu, et tout S est envoyé. */
const HX=["v","dv","pv","ts","path","week","notice","hist","badges","since","bkAt","nfRead","seenV"],HXS=["voiceURI","demo"];
function cHash(o){const s=JSON.stringify([Object.keys(o).sort().filter(k=>!HX.includes(k)&&k!=="settings").map(k=>[k,o[k]]),Object.keys(o.settings||{}).sort().filter(k=>!HXS.includes(k)).map(k=>[k,o.settings[k]])]);
 let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=(a*33)^c;b=(b*33)^c;a|=0;b|=0}return a+"."+b+"."+s.length}
/* Appelé par save() : date la progression si elle a vraiment changé, puis prépare l'envoi. LASTH est vide tant que l'app démarre. */
function cloudChg(){if(LASTH===null)return false;const h=cHash(S);if(h===LASTH)return false;LASTH=h;S.ts=Date.now();return true}
function cloudPush(){if(!CM||LASTH===CM.h)return;CM.dirty=1;cmS();cloudSoon(1500)}
function cloudSoon(ms){clearTimeout(pend);pend=setTimeout(cloudSync,ms)}
/* Ce que contient une progression : sert à la fin du parcours et au choix entre deux versions */
function cSum(o){const r=Object.values(o.results||{}).filter(x=>x&&x.ok).length,w=Object.keys(o.words||{}).length,p=o.xp||0;return{lec:r,mots:w,pts:p,any:r>0||w>0||p>0}}
/* Firebase n'est chargé que si la personne a un compte ou en ouvre un */
function fbReady(){if(!FBP){FBP=new Promise((ok,ko)=>{if(window.BFB)return ok();const s=document.createElement("script");s.src="js/firebase.js";s.onload=ok;s.onerror=()=>{s.remove();ko({code:"auth/network-request-failed"})};document.head.appendChild(s)}).then(()=>BFB.start(FBC));FBP.catch(()=>{FBP=null})}return FBP}
function cloudSync(){if(!CM||window.claude)return Promise.resolve(false);if(ACF){if(!uiBusy()&&!ACV)accOpen("conf");return Promise.resolve(false)}if(SYN)return SYN;clearTimeout(pend);cst("load");
 SYN=cSync().then(r=>{SYN=null;cst(CS==="load"?(r?"ok":"err"):CS);if(CM&&CM.dirty&&r&&S.onboarded)cloudSoon(1500);return r},e=>{SYN=null;cErr(e);return false});return SYN}
function cOut(){CM.out=1;cmS();bellUpd()}
function cErr(e){if(CM&&/user-token-expired|user-not-found|user-disabled|invalid-user-token/.test(String(e&&e.code||"")))cOut();cst("err")}
async function cSync(){
 await fbReady();const u=BFB.user();if(!CM)return false;
 if(!u||u.uid!==CM.uid){cOut();return false}
 if(CM.out){delete CM.out;cmS()}
 if(u.emailVerified&&!CM.ver){CM.ver=1;cmS()}
 for(let i=0;i<3;i++){
  const r=await BFB.get(CM.uid,"curio");if(!CM)return false;
  if(r&&(BAD||r.rev!==CM.rev)){
   let c=null;try{c=JSON.parse(r.d)}catch(e){}if(!c||!Array.isArray(c.path))return false;
   if(!BAD&&cHash(c)===cHash(S)){CM.rev=r.rev;CM.h=cHash(S);CM.dirty=0}
   else if(BAD||!CM.dirty||!cSum(S).any){if(uiBusy()){cloudSoon(5000);return true}cAdopt(c,r.rev)}
   else{ACF={c,rev:r.rev};if(!uiBusy())accOpen("conf");return false}
   CM.at=Date.now();cmS();return true}
  /* Copie disparue : le compte a peut-être été supprimé depuis une autre app ou un autre téléphone, on vérifie avant de réécrire */
  if(!r&&CM.rev>0){await BFB.reload();if(!CM)return false}
  if(!r)CM.rev=0;
  if(BAD)return false;
  /* Rien à envoyer : à jour, ou Curio pas encore commencé (compte ouvert depuis MonBudget) */
  if(r&&!CM.dirty||!S.onboarded){CM.at=Date.now();cmS();return true}
  const h=cHash(S),d=JSON.stringify(S);if(d.length>=900000||new Blob([d]).size>1000000){cst("big");return false}
  const n=await BFB.put(CM.uid,"curio",CM.rev,d,S.ts||Date.now());if(!CM)return false;
  if(n>0){CM.rev=n;CM.h=h;CM.dirty=cHash(S)===h?0:1;CM.at=Date.now();cmS();return true}}
 return false}
/* Remplace la progression de ce téléphone par celle reçue */
function cAdopt(c,rev){const vo=S.settings.voiceURI;BAD=null;LASTH=null;S=Object.assign(blank(),c);S.settings=Object.assign(blank().settings,S.settings||{},{voiceURI:vo});S.profile=Object.assign(blank().profile,S.profile||{});S.dv=Math.max(S.dv||0,DATA_V);
 syncPath();try{checkBadges(false)}catch(e){}save();if(S.onboarded)ob=null;shell();LASTH=cHash(S);if(CM){CM.rev=rev;CM.h=LASTH;CM.dirty=0;cmS()}}
function cKeep(o){try{localStorage.setItem(BKK,JSON.stringify(o));return true}catch(e){return false}}
/* Ne remplace rien pendant une leçon, le questionnaire, une saisie ou une fenêtre (sauf la fenêtre du compte, qui l'a demandé) */
function uiBusy(){if(ACV&&ACV!=="inv")return false;const a=document.activeElement;return !!ob||!!(a&&/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))||[...document.querySelectorAll(".sheet,.lsn,.cel,.reveal,.glsh")].some(e=>!e.classList.contains("fx-out"))}
document.addEventListener("visibilitychange",()=>{if(!CM)return;if(document.hidden){if(CM.dirty)cloudSync()}else if(CM.dirty||Date.now()-(CM.at||0)>30000)cloudSync()});
window.addEventListener("online",()=>{if(CM)cloudSync()});
