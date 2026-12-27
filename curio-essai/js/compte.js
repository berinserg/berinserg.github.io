/* Curio · Compte Berinserg : invitation, création, connexion, choix entre deux versions, suppression. Même parcours que MonBudget (js/compte.js), à garder identique. */
/* ACV : écran affiché. Plein écran (AFS) : inv, new (e-mail), np (mot de passe), ok, in, reset, sent. Fenêtre en bas : conf, del */
var AFS={inv:1,new:2,np:3,ok:4,in:0,reset:0,sent:0},ACH=[];
var ACV=null,ACM="",ACB=false,LATK="curio-compte-plus-tard",ATK="curio-compte-essais";
/* Déjà un compte dans MonBudget sur ce téléphone : l'e-mail est prérempli */
try{ACM=(JSON.parse(localStorage.getItem("budget-cloud"))||{}).mail||""}catch(e){}
function accFs(){return document.querySelector(".acf:not(.fx-out)")}
function accOpen(v,back){var f=v in AFS&&accFs(),o=ACV;ACV=v;
 if(f){if(v==="ok"||v==="sent"||o==="sent")ACH=[];else if(!back&&o!==v)ACH.push(o);accSwapV(f,back)}else{ACH=[];accShow()}
 accFoc();if(v==="new"||v==="np"||v==="in"||v==="reset")fbReady().catch(function(){})}
/* Un écran remplace l'autre dans le même décor : le fond et la barre restent en place */
function accSwapV(f,back){var o=f.querySelector(".acfi"),n=document.createElement("div");n.className="acfi "+(back?"asb":"asn")+" play";n.innerHTML=accV();o.replaceWith(n);f.querySelector(".acft").classList.toggle("nb",!AFS[ACV]);
 f.querySelector(".acfp i").style.transform="translateX("+((AFS[ACV]||0)*25-100)+"%)";f.querySelector(".acfk").hidden=!ACH.length;f.querySelector(".acfx").hidden=ACV==="inv"||ACV==="ok"}
function accFoc(){var m=document.getElementById("ac-m"),p=document.getElementById("ac-p"),e=ACV==="np"?p:ACV==="in"&&m&&m.value?p:m;if(e&&ACV in AFS)e.focus({preventScroll:true})}
function accGo(v){var e=document.getElementById("ac-m");if(e)ACM=e.value.trim();accOpen(v)}
function accBack(){if(ACB||!ACH.length)return;var e=document.getElementById("ac-m");if(e)ACM=e.value.trim();accOpen(ACH.pop(),true)}
/* La fenêtre du compte est posée sur l'app ; pendant le questionnaire, il reste tel quel dessous */
function accEl(){return document.querySelector(".sheet.acf:not(.fx-out),.sheet.acs:not(.fx-out)")}
function accShow(){var o=accEl(),d=document.createElement("div");d.innerHTML=accH();var n=d.firstChild;if(o)o.remove();if(n)document.body.appendChild(n)}
function accClose(){ACV=null;ACH=[];var o=accEl();if(o)o.remove();if(!ob)render();if(NTP){NTP=0;if(ntCpt()&&!ob)ntFen()}}
/* Balayage vers la droite : l'écran suit le doigt puis revient au précédent */
(function(){var g=null;
document.addEventListener("touchstart",function(e){var f=accFs();g=null;if(!f||!ACH.length||ACB||e.touches.length>1||!f.contains(e.target))return;var t=e.touches[0];g={x:t.clientX,y:t.clientY,t:Date.now(),d:0,l:0,n:f.querySelector(".acfi")}},{passive:true});
document.addEventListener("touchmove",function(e){if(!g)return;var t=e.touches[0],x=t.clientX-g.x,y=t.clientY-g.y;if(!g.l){if(Math.abs(y)>10&&Math.abs(y)>=Math.abs(x)||x<-10){g=null;return}if(x<10)return;g.l=1;g.n.style.transition="none";g.n.style.animation="none"}
 g.d=Math.max(0,x);g.n.style.translate=g.d+"px 0";g.n.style.opacity=String(1-Math.min(.6,g.d/500))},{passive:true});
function end(e){var q=g;g=null;if(!q||!q.l)return;if(e.type==="touchend"&&(q.d>innerWidth*.35||q.d>40&&Date.now()-q.t<260)){accBack();return}q.n.style.transition="translate .3s var(--ios),opacity .3s";q.n.style.translate="0 0";q.n.style.opacity="1"}
document.addEventListener("touchend",end,{passive:true});document.addEventListener("touchcancel",end,{passive:true})})();
/* Invitation à l'ouverture, après une première leçon ; « Plus tard » la repousse de 7 jours */
function invMaybe(){if(CM||window.claude||BAD||!S.onboarded||ob||ACV||!cSum(S).lec)return;var l=0;try{l=+localStorage.getItem(LATK)||0}catch(e){}if(Date.now()-l<7*864e5)return;accOpen("inv")}
function accLater(){try{localStorage.setItem(LATK,String(Date.now()))}catch(e){}accClose()}
/* Essais limités : 5 erreurs puis une attente qui double à chaque fois (Firebase bloque aussi de son côté) */
function atGet(){try{return JSON.parse(localStorage.getItem(ATK))||{n:0,u:0}}catch(e){return{n:0,u:0}}}
function atFail(){var a=atGet();a.n++;if(a.n>=5)a.u=Date.now()+Math.min(900,30*Math.pow(2,a.n-5))*1000;try{localStorage.setItem(ATK,JSON.stringify(a))}catch(e){}}
function atOk(){try{localStorage.removeItem(ATK)}catch(e){}}
function accErr(e){var c=String(e&&e.code||"");
 if(/invalid-credential|wrong-password|user-not-found/.test(c))return ACV==="del"?"Mot de passe incorrect.":"E-mail ou mot de passe incorrect.";
 if(/email-already-in-use/.test(c))return "Un compte existe déjà avec cet e-mail. Connecte-toi plutôt.";
 if(/invalid-email|missing-email/.test(c))return "Vérifie ton adresse e-mail.";
 if(/weak-password|password-does-not-meet|missing-password/.test(c))return "Choisis un mot de passe d’au moins 8 caractères.";
 if(/too-many-requests/.test(c))return "Trop d’essais. Attends quelques minutes avant de recommencer.";
 if(/user-disabled/.test(c))return "Ce compte est désactivé. Écris à berinserg.app@gmail.com.";
 if(/network|unavailable|timeout/.test(c)||navigator.onLine===false)return "Pas de connexion. Réessaie quand tu as du réseau.";
 return "Ça n’a pas marché. Réessaie dans un instant."}
function accMsg(t){var e=document.getElementById("ac-e");if(e){e.textContent=t||"";e.hidden=!t}}
function accBusy(b,t){ACB=b;var e=document.getElementById("ac-b");if(e){e.disabled=b;if(b){e.setAttribute("data-t",e.textContent);e.textContent=t}else if(e.getAttribute("data-t"))e.textContent=e.getAttribute("data-t")}}
async function accSend(ev){ev.preventDefault();if(ACB)return false;var v=ACV,m=(document.getElementById("ac-m")||{}).value,p=(document.getElementById("ac-p")||{}).value||"";m=(m||"").trim();ACM=m;accMsg("");
 if(!/^\S+@\S+\.\S+$/.test(m)){accMsg("Vérifie ton adresse e-mail.");return false}
 if(v==="new"){accOpen("np");return false}
 if(v==="np"&&p.length<8){accMsg("Choisis un mot de passe d’au moins 8 caractères.");return false}
 if(v==="in"&&!p){accMsg("Entre ton mot de passe.");return false}
 var a=atGet();if(v==="in"&&a.u>Date.now()){accMsg("Trop d’essais. Réessaie dans "+Math.ceil((a.u-Date.now())/1000)+" secondes.");return false}
 accBusy(true,v==="np"?"Création…":v==="in"?"Connexion…":"Envoi…");
 try{await fbReady();
  if(v==="reset"){await accMail("reset",m);accBusy(false);if(ACV)accOpen("sent");return false}
  var u=v==="np"?await BFB.create(m,p):await BFB.login(m,p);atOk();
  if(CM&&CM.uid===u.uid)delete CM.out;else CM={uid:u.uid,p:FBC.projectId,mail:u.email,rev:v==="np"?0:-1,h:"",dirty:1};if(u.emailVerified)CM.ver=1;ACF=null;cmS();
  if(v==="np")accMail("verify").catch(function(){});
  var ok=await cloudSync();accBusy(false);
  if(ACF)return false;
  if(v==="np"){accOpen("ok");return false}
  accClose();toast(!ok?"Connecté, copie en attente":S.onboarded?"Ta progression est à jour":"Tu es connecté")}
 catch(e){accBusy(false);if(v==="in"&&/invalid-credential|wrong-password|user-not-found/.test(String(e&&e.code)))atFail();
  /* Compte déjà ouvert depuis une autre app : on passe à la connexion, e-mail rempli */
  if(v==="np"&&/email-already-in-use/.test(String(e&&e.code))){accOpen("in");accMsg("Tu as déjà un compte avec cet e-mail. Entre ton mot de passe.");return false}
  accMsg(accErr(e))}
 return false}
/* E-mails du compte : habillés Berinserg par le script (outils/mails), sinon ceux de Firebase en secours. MAILS vide = Firebase seul */
var MAILS="https://script.google.com/macros/s/AKfycbzJNNJpzc7QAoW1_-9ACDZOAZGxCR7CyX-NotwcDG2adgHF-brbFT2Q_d58Fj6adrm_cA/exec";
async function accMail(t,m){
 if(MAILS){var r=null,c=new AbortController(),k=setTimeout(function(){c.abort()},12000);
  try{var q=t==="reset"?{t:t,mail:m}:{t:t,id:await BFB.user().getIdToken()};r=await(await fetch(MAILS,{method:"POST",body:JSON.stringify(q),signal:c.signal})).json()}catch(e){}
  clearTimeout(k);if(r&&r.ok)return;if(r&&r.wait)throw{code:"auth/too-many-requests"}}
 return t==="reset"?BFB.reset(m):BFB.verify()}
function accEye(b){var e=document.getElementById("ac-p");if(!e)return;var s=e.type==="password";e.type=s?"text":"password";b.textContent=s?"Masquer":"Voir"}
/* Deux versions différentes : la personne choisit, l'autre est mise de côté sur ce téléphone */
function accKeep(w){var f=ACF;if(!f||!CM)return;var o=w==="tel"?f.c:S;if(!cKeep(o)){toast("Stockage plein, rien n’a changé");return}ACF=null;
 if(w==="tel"){CM.rev=f.rev;CM.dirty=1;cmS()}else cAdopt(f.c,f.rev);
 accClose();toast("C’est fait");cloudSync()}
function bkOld(){try{var o=JSON.parse(localStorage.getItem(BKK)||"null");return o&&Array.isArray(o.path)?o:null}catch(e){return null}}
function accSwap(){var o=bkOld();if(!o)return;if(!cKeep(S)){toast("Stockage plein, rien n’a changé");return}var r=CM?CM.rev:0;cAdopt(o,r);if(CM){CM.dirty=1;CM.h="";cmS();cloudSync()}toast("Versions échangées")}
async function accOut(){if(ACB)return;ACB=true;toast("Déconnexion…");await ntOff();try{if(CM&&CM.dirty&&!ACF&&!CM.out)await cloudSync()}catch(e){}try{await fbReady();await BFB.logout()}catch(e){}ACB=false;CM=null;ACF=null;cmS();cst("local");try{localStorage.setItem(LATK,String(Date.now()))}catch(e){}render();toast("Déconnecté")}
async function accVer(){try{await fbReady();var u=BFB.user();if(u){await BFB.reload();if(u.emailVerified){CM.ver=1;cmS();render();toast("E-mail confirmé");return}await accMail("verify");toast("E-mail envoyé")}else toast("Reconnecte-toi d’abord")}catch(e){toast(/too-many/.test(String(e&&e.code))?"Attends un peu avant de renvoyer":"Envoi impossible")}}
/* Suppression : mot de passe, puis doigt maintenu 1,2 s ; relâcher annule */
var HT=0;
function holdOn(b,ev){if(ACB)return;if(ev&&ev.preventDefault)ev.preventDefault();b.classList.add("hold");clearTimeout(HT);HT=setTimeout(function(){b.classList.remove("hold");accDel()},1200)}
function holdOff(b){clearTimeout(HT);b.classList.remove("hold")}
async function accDel(){if(ACB)return;var p=(document.getElementById("ac-p")||{}).value||"",w=!!(document.getElementById("ac-w")||{}).checked;accMsg("");if(!p){accMsg("Entre ton mot de passe.");return}
 var a=atGet();if(a.u>Date.now()){accMsg("Trop d’essais. Réessaie dans "+Math.ceil((a.u-Date.now())/1000)+" secondes.");return}
 accBusy(true,"Suppression…");clearTimeout(pend);
 try{if(SYN)await SYN;await fbReady();if(!BFB.user()){accBusy(false);accMsg("Reconnecte-toi d’abord, puis recommence.");return}await BFB.erase(p);atOk();if(NT.on){NT.on=0;NT.s="";ntS();BFB.noToken().catch(()=>{})}}
 catch(e){accBusy(false);if(/invalid-credential|wrong-password/.test(String(e&&e.code)))atFail();accMsg(accErr(e));return}
 ACB=false;CM=null;ACF=null;cmS();cst("local");
 if(w){try{Object.keys(localStorage).forEach(function(k){if(/^curio-(v1|cloud|compte|notifs)/.test(k))localStorage.removeItem(k)})}catch(e){}LASTH=null;location.reload();return}
 try{localStorage.setItem(LATK,String(Date.now()))}catch(e){}accClose();toast("Compte supprimé")}
/* Fenêtres */
function acMail(){return '<label for="ac-m">E-mail</label><input id="ac-m" type="email" autocomplete="username" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value="'+esc(ACM)+'">'}
function acPass(l,ac){return '<label for="ac-p">'+l+'</label><div class="acp"><input id="ac-p" type="password" autocomplete="'+ac+'" autocapitalize="none" enterkeyhint="go"><button type="button" class="ace" onclick="accEye(this)">Voir</button></div>'}
function acRows(s){return [["Leçons réussies",s.lec],["Points de savoir",s.pts],["Mots dans ton carnet",s.mots]].filter(function(x){return x[1]>0}).map(function(x){return '<div><i></i><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join("")}
function acVer(o,t,w){var s=cSum(o),l=[];if(s.lec)l.push(s.lec+" leçon"+(s.lec>1?"s":""));if(s.pts)l.push(s.pts+" point"+(s.pts>1?"s":""));if(s.mots)l.push(s.mots+" mot"+(s.mots>1?"s":""));
 return '<button class="acv" onclick="accKeep(\''+w+'\')"><b>'+t+'</b><span>'+(o.ts?"Modifiée "+cmWhen(o.ts):"Date inconnue")+'</span><span>'+(l.join(", ")||"Presque vide")+'</span></button>'}
/* Pastilles du mot de passe : elles se remplissent à chaque caractère */
function accDots(e){var n=e.value.length,d=document.querySelectorAll(".acd i"),t=document.getElementById("ac-n"),l=8-n;for(var i=0;i<d.length;i++)d[i].classList.toggle("on",i<n);
 if(t)t.textContent=!n?"8 caractères minimum":l>0?"Encore "+l+" caractère"+(l>1?"s":""):"C’est bon"}
var ACB0='<svg viewBox="50 30 103 160" fill="currentColor" aria-hidden="true"><path d="M50 30H100A30 30 0 0 1 100 90H50Z"/><path d="M50 100H108A45 45 0 0 1 108 190H50Z"/></svg>';
/* Les apps reliées par le compte. o : 0 invitation, 1 progression enregistrée, 2 enregistrement en attente */
function accApps(o){var a=function(src,n,c){return '<div class="apx '+c+'"><img src="assets/'+src+'.png" alt="" width="112" height="112"><span>'+n+'</span></div>'},s=o===2?"so":"";
 return '<div class="aps'+(o===1?" ok":"")+'" aria-hidden="true">'+a("monbudget","MonBudget",s)+'<i class="'+s+'"></i>'+a("curio","Curio",s||"mb")+'</div>'}
/* Contenu de chaque écran */
function accV(){var n=S.profile.name,er='<p class="ace2" id="ac-e" role="alert" hidden></p>',fo='<form onsubmit="return accSend(event),false" novalidate>',L='<div class="acfl">'+ACB0+'</div>',r=cSum(S).any,
 b1=function(t){return '<button class="b1" id="ac-b">'+t+'</button>'},b3=function(t,c){return '<button type="button" class="b3" onclick="'+c+'">'+t+'</button>'},go=function(v){return "accGo('"+v+"')"};
 if(ACV==="inv")return accApps(0)+'<h2>Un seul compte pour toutes tes apps</h2><p class="aci">Gratuit, il garde ta progression et te suit partout. C’est le même que dans MonBudget.</p><div class="acb"><button class="b1" onclick="accOpen(\'new\')">Créer mon compte</button><div class="ac2">'+b3("Plus tard","accLater()")+b3("J’ai déjà un compte","accOpen('in')")+'</div></div>';
 if(ACV==="new")return fo+L+'<h2>Ton e-mail</h2><p>C’est avec lui que tu retrouveras ta progression.</p>'+acMail()+er+'<div class="acb">'+b1("Continuer")+b3("J’ai déjà un compte",go("in"))+'</div></form>';
 if(ACV==="np")return fo+L+'<h2>Ton mot de passe</h2><p class="acm">Pour '+esc(ACM)+'</p><input type="email" autocomplete="username" value="'+esc(ACM)+'" id="ac-m" hidden>'+acPass("Mot de passe","new-password").replace("<input ",'<input oninput="accDots(this)" aria-describedby="ac-n" ')+'<div class="acd"><span aria-hidden="true">'+"<i></i>".repeat(8)+'</span><em id="ac-n" aria-live="polite">8 caractères minimum</em></div>'+er+'<div class="acb"><p class="acn">Ta progression sera copiée chez Google Firebase, <span class="nw">à Paris</span>. <a href="https://berinserg.fr/#cf" target="_blank" rel="noopener">Confidentialité</a></p>'+b1("Créer mon compte")+'</div></form>';
 if(ACV==="in")return fo+L+'<h2>Content de te revoir</h2><p>Connecte-toi pour retrouver ta progression.</p>'+acMail()+acPass("Mot de passe","current-password")+er+'<div class="acb">'+b1("Me connecter")+'<div class="ac2">'+b3("Mot de passe oublié",go("reset"))+(CM?"":b3("Créer un compte",go("new")))+'</div></div></form>';
 if(ACV==="reset")return fo+L+'<h2>Nouveau mot de passe</h2><p>Reçois un lien pour en choisir un autre. Ta progression n’est pas touchée.</p>'+acMail()+er+'<div class="acb">'+b1("Envoyer l’e-mail")+'</div></form>';
 if(ACV==="sent")return L+'<h2>Regarde tes e-mails</h2><p>Si un compte existe avec cette adresse, un lien vient de partir. Pense aussi aux indésirables.</p><div class="acb"><button class="b1" onclick="accOpen(\'in\')">Me connecter</button></div>';
 var k=CS==="ok";return accApps(k?1:2)+'<h2>'+(!k?"Ton compte est créé":r?"Ta progression est à l’abri"+(n?", "+esc(n):""):"Ton compte est prêt"+(n?", "+esc(n):""))+'</h2><p>'+(k?"Elle est enregistrée et se met à jour toute seule. ":"Ta progression s’enregistrera toute seule dès que possible. ")+'Pense à confirmer ton adresse avec <span class="nw">l’e-mail</span> qui vient de partir.</p><div class="acb"><button class="b1" onclick="accClose()">Continuer</button></div>'}
function accF(){var p=AFS[ACV]||0;return '<div class="sheet acf"><div class="acfs"></div><div class="acfw" role="dialog" aria-modal="true" aria-label="Compte Berinserg"><div class="acft'+(p?"":" nb")+'"><button class="acfk" onclick="accBack()" aria-label="Retour"'+(ACH.length?"":" hidden")+'>'+ic("left",22)+'</button><div class="acfp" aria-hidden="true"><i style="transform:translateX('+(p*25-100)+'%)"></i></div><button class="acfx" onclick="accClose()" aria-label="Fermer"'+(ACV==="inv"||ACV==="ok"?" hidden":"")+'>'+ic("x",20)+'</button></div><div class="acfi">'+accV()+'</div></div></div>'}
function accH(){if(!ACV)return"";var h="",er='<p class="ace2" id="ac-e" role="alert" hidden></p>',x='<div class="acx"><button class="x" onclick="accClose()" aria-label="Fermer">'+ic("x",18)+'</button></div>';
 if(ACV in AFS)return accF();
 if(ACV==="conf"&&ACF)h='<h2>Quelle progression veux-tu garder ?</h2><p>Celle de ce téléphone et celle de ton compte sont différentes. L’autre sera mise de côté sur ce téléphone, dans Réglages, Compte Berinserg.</p>'+acVer(S,"Celle de ce téléphone","tel")+acVer(ACF.c,"Celle de mon compte","cpt")+'<div class="acb"><button class="b3" onclick="ACF=null;accClose();cst(\'err\')">Décider plus tard</button></div>';
 else if(ACV==="del")h=x+'<h2>Supprimer ton compte</h2><p>Il est commun à toutes tes apps Berinserg. Le supprimer efface tout ce qu’il garde en ligne, dans MonBudget comme dans Curio, sans retour possible.</p><input type="email" autocomplete="username" value="'+esc(CM?CM.mail:"")+'" hidden>'+acPass("Mot de passe","current-password")+'<label class="acck"><span>Effacer aussi ma progression sur ce téléphone</span><input type="checkbox" id="ac-w"></label>'+er+'<div class="acb"><button class="b1 bdel" id="ac-b" onpointerdown="holdOn(this,event)" onpointerup="holdOff(this)" onpointerleave="holdOff(this)" onpointercancel="holdOff(this)" onkeydown="if((event.key===\'Enter\'||event.key===\' \')&&!event.repeat)holdOn(this,event)" onkeyup="holdOff(this)" oncontextmenu="return false"><span>Maintiens pour supprimer</span></button><button class="b2" onclick="accClose()">Garder mon compte</button></div>';
 else return"";
 return '<div class="sheet acs"><div class="card acw" role="dialog" aria-modal="true">'+h+'</div></div>'}
/* Réglages : invitation ou ligne du compte, et page du compte */
/* État court : [texte, couleur du voyant] */
function csShort(){if(!CM)return["",""];if(CM.out)return["À reconnecter","w"];if(ACF)return["Un choix t’attend","w"];if(CS==="load")return["Sauvegarde en cours","g"];if(CS==="big")return["Sauvegarde impossible","w"];if(CS==="err"||CM.dirty)return["En attente de réseau","w"];return[S.onboarded&&cSum(S).any?"Progression sauvegardée":"Connecté","k"]}
function csPill(){var x=csShort();return '<span class="csp '+x[1]+'"><i></i><span>'+x[0]+'</span></span>'}
function csUpd(){var e=document.querySelectorAll("[data-csp]");for(var i=0;i<e.length;i++)e[i].innerHTML=csPill()}
function accHero(){if(window.claude)return"";
 if(!CM)return '<div class="card ach0"><b>Un seul compte pour toutes tes apps</b><p>Gratuit, il garde ta progression et te suit partout.</p><div class="acb"><button class="b1" onclick="accOpen(\'new\')">Créer mon compte</button><button class="b3" onclick="accOpen(\'in\')">J’ai déjà un compte</button></div>'+(bkOld()?'<button class="abn" onclick="rgo(\'compte\')"><span>Version mise de côté</span>'+ic("right",18)+'</button>':'')+'</div>';
 return sgrp("",'<button class="srow" onclick="rgo(\'compte\')">'+stile("user","t-b")+'<span class="sn">Compte Berinserg<small data-csp>'+csPill()+'</small></span>'+CHV+'</button>')}
function accPage(){var o=bkOld(),h="";
 if(!CM)h=accHero();
 else{var x=csShort()[1],r=x==="k"?acRows(cSum(S)):"";
  h='<div class="acp0">'+avatarSVG(myAv(),88)+'<h2>'+esc(S.profile.name||"Mon compte")+'</h2><p class="acm">'+esc(CM.mail)+'</p><span data-csp>'+csPill()+'</span></div>'+
  (x==="w"?'<div class="card acs2"><p>'+csText()+'</p><div class="acb">'+(CM.out?'<button class="b1" onclick="ACM=CM.mail;accOpen(\'in\')">Me reconnecter</button>':ACF?'<button class="b1" onclick="accOpen(\'conf\')">Choisir</button>':'<button class="b2" onclick="cloudSync().then(function(){render()})">Réessayer</button>')+'</div></div>':'')+
  (CM.ver||CM.out?'':sgrp("",accRow("Confirmer mon e-mail","accVer()"),"Utile si tu oublies ton mot de passe."))+
  (r?sgrp("À l’abri en ligne",'<div class="acl">'+r+'</div>'):'')}
 if(o)h+=sgrp("",accRow("Reprendre la version mise de côté","accSwap()"),(o.ts?"Modifiée "+cmWhen(o.ts)+". ":"")+"La version actuelle prend sa place.");
 if(CM)h+=sgrp("",accRow("Se déconnecter","accOut()"),"Ta progression reste sur ce téléphone.")+'<button class="sdl" onclick="accOpen(\'del\')">Supprimer mon compte et mes données</button>';
 return page("",h)}
function accRow(t,f){return '<button class="srow" onclick="'+f+'"><span class="sn">'+t+'</span>'+CHV+'</button>'}
