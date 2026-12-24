/* Cap — Alertes : cet appareil s'inscrit, le script Google envoie à l'heure (outils/alertes) */
var AK="cap-appareil",MOI=null,SW=null,PASS=null;try{MOI=localStorage.getItem(AK)}catch(e){}
function appareil(){var u=navigator.userAgent;return /iPhone/.test(u)?"iPhone":/iPad/.test(u)?"iPad":/Mac/.test(u)?"Mac":"Appareil"}
function installe(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}
function alOn(){return !!(MOI&&S.dev&&S.dev[MOI]&&S.dev[MOI].k&&window.Notification&&Notification.permission==="granted")}
async function alActive(){if(window.claude){toast("Possible dans la vraie app");return}
 if(!L){toast("Connecte-toi d’abord");return}
 if(appareil()!=="Mac"&&!installe()){fen("installer");return}
 if(!("Notification"in window)||!SW){toast("Cet appareil ne gère pas les alertes");return}
 var p=await Notification.requestPermission();if(p!=="granted"){toast("Alertes refusées dans les réglages");return}
 try{toast("Activation…");await fbReady();var k=await BFB.token(await SW);if(!MOI){MOI=id();try{localStorage.setItem(AK,MOI)}catch(e){}}
  S.dev=S.dev||{};S.dev[MOI]={k:k,n:appareil(),ts:Date.now()};save();rafraichir();toast("Alertes activées")}catch(e){toast("Activation impossible, réessaie")}}
async function alOff(q){if(MOI&&S.dev&&S.dev[MOI]&&S.dev[MOI].k){S.dev[MOI]={n:appareil(),ts:Date.now()};save();try{await fbReady();await BFB.noToken()}catch(e){}if(!q){rafraichir();toast("Alertes coupées ici")}}}
function alBasc(){alOn()?alOff():alActive()}
function alEssai(){S.essai={ts:Date.now()};save();sync();toast("Ça doit sonner d’ici 2 minutes")}
/* Le script note son passage : on sait s'il tourne */
async function alPassage(){if(!L||window.claude)return;try{await fbReady();var r=await BFB.get(L.uid,"cap-alertes");PASS=r?+r.ts||0:0;var e=document.getElementById("pass");if(e&&e.textContent!==passT()){if(vue==="reg"&&!document.getElementById("fe").firstChild&&PASS===0&&!alPassage.vu){alPassage.vu=1;rendre()}else e.textContent=passT()}}catch(e){}}
function passT(){return PASS===null?"Vérification…":!PASS?"Le service d’envoi n’est pas encore installé":Date.now()-PASS>20*6e4?"Service d’envoi arrêté depuis "+court(new Date(PASS).toLocaleDateString("sv"))+", "+hh(new Date(PASS).toTimeString().slice(0,5)):"Service d’envoi actif"}
function pastille(){var n=retards().length;try{if(navigator.setAppBadge)n?navigator.setAppBadge(n):navigator.clearAppBadge()}catch(e){}}
/* Le script d'envoi, prêt à coller, avec l'identifiant du compte (jamais écrit dans le dépôt) */
async function copieService(){if(!L)return;try{var a=await(await fetch("js/moteur.js")).text(),b=await(await fetch("outils/alertes/envoi.gs")).text();presse(b.replace("TON_IDENTIFIANT",L.uid)+"\n"+a,"Service copié")}catch(e){toast("Copie impossible, réessaie")}}
