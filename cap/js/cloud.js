/* Cap — Compte Berinserg : le même que MonBudget. Les données de Cap restent dans ce compte, lisibles par lui seul. */
var FBC={apiKey:"AIzaSyBW2LYDOegnoJIB4UXPGN45P0_keVZg1rk",authDomain:"berinserg.firebaseapp.com",projectId:"berinserg",messagingSenderId:"897793678944",appId:"1:897793678944:web:b6b5d9a8a3d74d0761ed05"};
var LK="cap-lien",L=null,FBP=null,SYN=null,tim=0,ETAT="";
try{L=JSON.parse(localStorage.getItem(LK)||"null")}catch(e){}
function lS(){try{if(L)localStorage.setItem(LK,JSON.stringify(L));else localStorage.removeItem(LK)}catch(e){}}
function fbReady(){if(!FBP){FBP=new Promise(function(ok,ko){if(window.BFB)return ok();var s=document.createElement("script");s.src="js/firebase.js";s.onload=ok;s.onerror=function(){s.remove();ko({code:"auth/network-request-failed"})};document.head.appendChild(s)}).then(function(){return BFB.start(FBC)});FBP.catch(function(){FBP=null})}return FBP}
function aEnvoyer(){if(!L)return;L.dirty=1;lS();clearTimeout(tim);tim=setTimeout(sync,900)}
function sync(){if(!L||BAD||window.claude)return Promise.resolve(false);if(SYN)return SYN;clearTimeout(tim);
 SYN=(async function(){await fbReady();var u=BFB.user();if(!u||u.uid!==L.uid){L.out=1;return false}delete L.out;
  for(var i=0;i<4;i++){var r=await BFB.get(L.uid,"cap");if(!L)return false;
   if(r&&r.rev!==L.rev){var c=JSON.parse(r.d);if(!c||!Array.isArray(c.tasks))return false;var av=JSON.stringify(S);S=fus(S,c);local();if(JSON.stringify(S)!==av)rafraichir();L.rev=r.rev;if(JSON.stringify(S)!==r.d)L.dirty=1}
   if(!r){L.rev=0;L.dirty=1}
   if(!L.dirty){L.at=Date.now();return true}
   var d=JSON.stringify(S);if(d.length>880000)return false;L.dirty=0;var n;
   try{n=await BFB.put(L.uid,"cap",L.rev||0,d,Date.now())}catch(e){if(L)L.dirty=1;throw e}
   if(!L)return false;if(n>0){L.rev=n;L.at=Date.now();if(!L.dirty)return true}else L.dirty=1}
  return false})().then(function(r){ETAT=r?"":"err";return r},function(e){ETAT=/permission/.test(String(e&&e.code))?"regle":"err";return false}).then(function(r){SYN=null;lS();var x=document.getElementById("etat");if(x)x.textContent=etat();x=document.getElementById("etat2");if(x)x.textContent=etat();if(L&&L.dirty&&r)aEnvoyer();return r});
 return SYN}
function etat(){if(!L)return "Tes données sont seulement sur cet appareil";if(L.out)return "Reconnecte-toi pour reprendre la synchronisation";if(ETAT==="regle")return "Le compte n’autorise pas encore Cap";if(ETAT||L.dirty)return "En attente de connexion";return L.at?"Synchronisé à "+hh(new Date(L.at).toTimeString().slice(0,5)):"Synchronisation…"}
async function entrer(ev){ev.preventDefault();var m=document.getElementById("lm").value.trim(),p=document.getElementById("lp").value,b=document.getElementById("lb"),e=document.getElementById("le");
 if(!m||!p){e.textContent="Entre ton e-mail et ton mot de passe";return}b.disabled=true;b.textContent="Connexion…";e.textContent="";
 try{await fbReady();var u=await BFB.login(m,p);L={uid:u.uid,mail:u.email,rev:-1,dirty:0};lS();try{localStorage.removeItem("cap-plus-tard")}catch(x){}await sync();aller("tac")}
 catch(x){var c=String(x&&x.code);e.textContent=/network/.test(c)?"Pas de connexion, réessaie":/too-many/.test(c)?"Trop d’essais, attends quelques minutes":"E-mail ou mot de passe incorrect";b.disabled=false;b.textContent="Se connecter"}}
async function sortir(){try{await sync();await alOff(1);await fbReady();await BFB.logout()}catch(e){}if(L&&L.dirty){toast("Pas encore synchronisé, réessaie");return}
 L=null;lS();S={v:1,tasks:[],notes:[],caps:[],del:{},dev:{}};try{localStorage.removeItem(CLE);localStorage.removeItem("cap-plus-tard")}catch(e){}aller("tac")}
document.addEventListener("visibilitychange",function(){if(!document.hidden){rafraichir();sync()}else if(L&&L.dirty)sync()});
window.addEventListener("online",function(){sync()});
setInterval(function(){if(!document.hidden&&!SYN)sync()},60000);
