/* Cap — Actions */
var UN=null;
function toast(m,u){var e=document.getElementById("ts");if(!e)return;e.textContent=m;UN=u||null;if(u){var b=document.createElement("button");b.className="tu";b.textContent="Annuler";b.onclick=function(){var f=UN;UN=null;e.classList.remove("on","act");if(f){f();save();rendre()}};e.append(" ",b)}e.classList.add("on");e.classList.toggle("act",!!u);clearTimeout(tt);tt=setTimeout(function(){e.classList.remove("on","act");UN=null},u?5000:2000)}
function go(v){var c=v!==vue;if(v==="sem"&&!c)sem=lun(auj());if(c&&(v==="tac"||v==="note"))fil="tout";vue=v;rendre(c);if(c)scrollTo(0,0);else scrollTo({top:0,behavior:"smooth"})}
function aller(v){vue=v;rendre(1);scrollTo(0,0)}
function filtre(v){fil=v;act=null;rendre()}
function semaine(n){sem=dAdd(sem,n);rendre(1)}
function arches(f){var a={};document.querySelectorAll("[data-a]").forEach(function(i){a[i.dataset.a]=i.style.height});f();document.querySelectorAll("[data-a]").forEach(function(i){var z=i.style.height,y=a[i.dataset.a];if(y&&y!==z){i.style.height=y;void i.offsetWidth;i.style.height=z}})}
function apres(b,f){var p=b&&b.classList&&b.classList.contains("cpk")&&b.parentNode;if(p){p.classList.toggle("fini");setTimeout(f,260)}else f()}
function coche(k,b){var o=trouve(k);if(!o)return;var z=b&&b.getBoundingClientRect&&b.getBoundingClientRect();apres(b,function(){var u=touche(k,{ok:o.ok?0:1});save();arches(rendre);if(o.ok)return;
  var fin=o.d===auj()&&occ(S,o.d,o.d).every(function(x){return x.ok});eclat(z,o.t.a,fin);toast(fin?"Journée bouclée":"Fait",u)})}
/* Petite récompense : quelques arches aux couleurs du projet, une gerbe plus grande quand la journée est finie */
function eclat(z,a,fin){if(!document.body.animate||matchMedia("(prefers-reduced-motion:reduce)").matches)return;var x=z&&z.width?z.left+z.width/2:innerWidth/2,y=z&&z.width?z.top+z.height/2:innerHeight/3,n=fin?34:8,C=fin?["curio","mb","insta","bsg"]:[a];
 for(var i=0;i<n;i++)(function(i){var e=document.createElement("i"),g=(i/n)*6.283+Math.random()*.5,d=(fin?70:22)+Math.random()*(fin?130:16),dx=Math.cos(g)*d,dy=Math.sin(g)*d-(fin?50:0),q=Math.random()*320-160,T=function(x,y,r,s){return "translate(-50%,-50%) translate("+x+"px,"+y+"px) rotate("+r+"deg) scale("+s+")"};
  e.className="ecl";e.style.cssText="left:"+x+"px;top:"+y+"px;background:var(--"+C[i%C.length]+")";document.body.appendChild(e);
  e.animate([{transform:T(0,0,0,.3),opacity:1},{transform:T(dx,dy,q*.6,1),opacity:1,offset:.45},{transform:T(dx*1.1,dy+(fin?120:8),q,.7),opacity:0}],{duration:fin?1300:520,easing:"cubic-bezier(.15,.7,.3,1)"}).onfinish=function(){e.remove()}})(i)}
function cocheN(i,b){apres(b,function(){var n=S.notes.find(function(x){return x.id===i});n.ok=n.ok?0:1;n.ts=Date.now();save();rendre();if(n.ok)toast("Réglé",function(){n.ok=0;n.ts=Date.now()})})}
function cocheC(i,b){apres(b,function(){var n=S.caps.find(function(x){return x.id===i});n.ok=n.ok?0:1;n.ts=Date.now();save();rendre()})}
/* Masquer : la tâche reste dans le planning, elle quitte seulement la cloche */
function passe(k){var o=trouve(k),u=touche(k,{v:sonne(o)});save();rendre();fen("cloche");toast("Masquée",function(){u();setTimeout(function(){if(document.querySelector("#fe [data-n]"))fen("cloche")},0)})}
function decale(k,j){var o=trouve(k),v;if(j)v={d:dAdd(o.d<auj()?auj():o.d,1)};else{var pa=o.d<auj(),m=(o.d<=auj()?Math.max(mnt(o.h),Math.ceil(mtn()/15)*15):mnt(o.h))+60;if(m>1425){toast("Trop tard, choisis demain");return}v={h:String(m/60|0).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};if(pa)v.d=auj()}
 fermer();var u=touche(k,v);save();rendre();toast(j?"Reporté : "+jour(v.d).toLowerCase():"Reporté à "+hh(v.h),u)}
function deplace(k,d){if(!DATE.test(d))return;fermer();var u=touche(k,{d:d});save();rendre();toast("Reporté : "+jour(d).toLowerCase(),u)}
async function presse(t,m){try{await navigator.clipboard.writeText(t);toast(m)}catch(e){fen("texte",t)}}
function copie(k){var o=trouve(k);presse(o.t.p,"Prompt copié"+(o.t.m?", ouvre "+o.t.m:""))}
function repV(){document.getElementById("fj").hidden=document.getElementById("fr").value!=="w"}
function val(i){return document.getElementById(i).value.trim()}
function prj(i){var e=document.querySelector("#"+i+" .on");return e?e.dataset.a:"bsg"}
function noteN(t,a,k){S.notes.push({id:id(),t:t,a:a,k:k,ok:0,ts:Date.now()});save()}
function tacheOk(e,i,b){e.preventDefault();if(!i&&TK!=="t"){var tn=val("ft");if(!tn)return;noteN(tn,prj("fa"),TK);fermer();rendre();toast(TK==="bug"?"Bug noté":"Idée notée");return}
 var t=i?tache(i):{id:id(),ex:{}},n=!i,f=val("fr"),d=val("fd"),r=null;
 if(f==="d")r={f:"d",i:t.r&&t.r.f==="d"?t.r.i||1:1};if(f==="w"){var w=[].map.call(document.querySelectorAll("#fj .on"),function(x){return +x.dataset.w});r={f:"w",i:t.r&&t.r.f==="w"?t.r.i||1:1,w:w.length?w:[dW(d)]}}if(f==="m")r=t.r&&t.r.f==="m"&&t.d===d?t.r:{f:"m",n:Math.ceil(+d.slice(8)/7),w:dW(d)};
 if(r&&t.r&&t.r.u)r.u=t.r.u;
 /* Le formulaire montre le jour et l'heure réels : les anciens reports sont vidés, même s'ils reviennent d'un autre appareil */
 if(!n&&(!r||!t.r)){var x=(t.ex||{})[t.d]||{},N=Date.now();t.ex={};t.ex[t.d]={ts:N};t.ex[d]={ok:x.ok?1:0,ts:N}}
 Object.assign(t,{t:val("ft"),a:prj("fa"),d:d,h:val("fh"),m:val("fm"),p:val("fp"),n:val("fn"),al:+val("fl"),r:r,ts:Date.now()});if(n)S.tasks.push(t);
 if(n&&!r)act=t.id+"|"+t.d;fermer();save();rendre();toast(n?"Tâche ajoutée":"Enregistré")}
function suppr(k,un){var o=trouve(k),u;if(un){u=touche(k,{x:1})}else{var t=o.t;S.tasks=S.tasks.filter(function(x){return x!==t});S.del[t.id]=Date.now();u=function(){delete S.del[t.id];t.ts=Date.now()+1;S.tasks.push(t)}}
 if(un){var b=o.b;u=function(){o.t.ex[b]={ok:o.ok?1:0,ts:Date.now()}}}fermer();save();rendre();toast("Supprimé",u)}
function ote(l,i){var x=S[l].find(function(y){return y.id===i});S[l]=S[l].filter(function(y){return y!==x});S.del[i]=Date.now();fermer();save();rendre();toast("Supprimé",function(){delete S.del[i];x.ts=Date.now()+1;S[l].push(x)})}
function puce(b){[].forEach.call(b.parentNode.children,function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)})}
function typeN(v,b){TN=v;[].forEach.call(b.parentNode.children,function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-checked",x===b)})}
function noteVite(e){e.preventDefault();var i=document.getElementById("nv"),t=i.value.trim();if(!t){i.focus();return}noteN(t,prj("np"),TN);i.value="";i.blur();rendre();toast(TN==="bug"?"Bug noté":"Idée notée")}
function noteOk(e,i){e.preventDefault();Object.assign(S.notes.find(function(x){return x.id===i}),{t:val("gt"),a:val("ga"),k:val("gk"),ts:Date.now()});fermer();save();rendre();toast("Enregistré")}
function capOk(e,i){e.preventDefault();var c=i?S.caps.find(function(x){return x.id===i}):{id:id(),ok:0};Object.assign(c,{t:val("ht"),d:val("hd"),ts:Date.now()});if(!i)S.caps.push(c);fermer();save();rendre();toast("Enregistré")}
function quotaOk(){S.q={p:+document.getElementById("qi").value,w:lun(auj()),ts:Date.now()};fermer();save();rendre()}
function vacOk(e){e.preventDefault();var a=val("va"),b=val("vb");if(b<a){toast("La fin est avant le début");return}S.vac={a:a,b:b,ts:Date.now()};fermer();save();rendre();toast("Vacances notées")}
function vacNon(){S.vac={ts:Date.now()};fermer();save();rendre();toast("Vacances annulées")}
function rapM(k,v){var a=S.al||{};S.al={m:a.m||{},s:a.s||{},g:a.g||{},ts:Date.now()};S.al[k]=Object.assign({},alR(S,k),a[k],v);save()}
function rapO(k){rapM(k,{on:alR(S,k).on?0:1});rendre()}
function rapH(k,h){if(HEURE.test(h))rapM(k,{h:h})}
function theme(v){S.set={theme:v,ts:Date.now()};appliqueT();save();rendre()}
function appliqueT(){var t=(S.set||{}).theme;if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;else if(!window.claude)delete document.documentElement.dataset.theme}
function plusTard(){try{localStorage.setItem("cap-plus-tard","1")}catch(e){}aller("tac")}
function reprendre(){BAD=null;S={v:1,tasks:[],notes:[],caps:[],del:{},dev:{}};if(L)L.rev=-1;local();rendre();sync().then(rafraichir)}
function copieBrute(){presse(BAD,"Copie faite")}
/* --- Import --- */
var DATE=/^\d{4}-\d\d-\d\d$/,HEURE=/^\d\d:\d\d$/;
function tx(x,n){return String(x==null?"":x).slice(0,n)}
function idok(x){return /^[a-z0-9]{3,40}$/i.test(x)?x:null}
/* Tout ce qui entre est vérifié champ par champ */
function propre(t){if(!t||!DATE.test(t.d)||!HEURE.test(t.h)||!t.t)return null;var r=t.r,o={id:idok(t.id)||hid(t.t+t.d+t.h),t:tx(t.t,200),a:APN[t.a]?t.a:"bsg",d:t.d,h:t.h,m:/^(Opus|Sonnet|Haiku)$/.test(t.m)?t.m:"",p:tx(t.p,8000),n:tx(t.n,8000),al:Number.isInteger(t.al)?t.al:5,r:null,ex:{}};
 if(r&&r.f==="d")o.r={f:"d",i:+r.i||1};if(r&&r.f==="w"&&Array.isArray(r.w))o.r={f:"w",i:+r.i||1,w:r.w.map(Number).filter(function(w){return w>=0&&w<7})};if(r&&r.f==="m")o.r={f:"m",n:+r.n||1,w:+r.w||0};if(o.r&&r.u&&DATE.test(r.u))o.r.u=r.u;
 Object.keys(t.ex||{}).forEach(function(d){var e=t.ex[d]||{};if(!DATE.test(d))return;var x={ts:+e.ts||1};if(e.ok)x.ok=1;if(e.x)x.x=1;if(DATE.test(e.d))x.d=e.d;if(HEURE.test(e.h))x.h=e.h;o.ex[d]=x});return o}
function ajoute(txt){var n={t:0,m:0,n:0,c:0,ig:0,rate:0},T=[],o=null;txt=String(txt).trim();
 if(/BEGIN:VCALENDAR/.test(txt)){var r=lireICS(txt,auj());T=r.t;n.rate=r.rate}
 else{var a=txt.indexOf("{"),b=txt.lastIndexOf("}");o=JSON.parse(txt.slice(a,b+1));if(!o||!o.cap)throw 0;T=o.tasks||[]}
 T.map(propre).filter(Boolean).forEach(function(t){var p=tache(t.id);if(p){var ex=Object.assign({},t.ex,p.ex);Object.assign(p,t,{ex:ex,ts:Date.now()});n.m++}else{delete S.del[t.id];t.ts=Date.now();S.tasks.push(t);n.t++}});
 if(o){(o.notes||[]).forEach(function(x){if(!x||!x.t)return;var i=idok(x.id)||hid(x.t);if(S.notes.some(function(y){return y.id===i})||S.del[i])return;S.notes.push({id:i,t:tx(x.t,1000),a:APN[x.a]?x.a:"bsg",k:x.k==="bug"?"bug":"idee",ok:x.ok?1:0,ts:Date.now()});n.n++});
  (o.caps||[]).forEach(function(x){if(!x||!x.t||!DATE.test(x.d))return;var i=idok(x.id)||hid(x.t);if(S.caps.some(function(y){return y.id===i})||S.del[i])return;S.caps.push({id:i,t:tx(x.t,200),d:x.d,ok:x.ok?1:0,ts:Date.now()});n.c++});
  var g=o.ig;if(g&&Array.isArray(g.posts)&&DATE.test(g.d)){var N=function(z){return +z||0},h=Object.assign({},(S.ig||{}).hist);Object.keys(g.hist||{}).forEach(function(d){if(DATE.test(d))h[d]=N(g.hist[d])});h[g.d]=N(g.fol);
   S.ig={fol:N(g.fol),d:g.d,hist:h,days:(g.days||[]).slice(-14).map(function(x){return[N(x[0]),N(x[1])]}),posts:g.posts.map(function(p){return{t:tx(p.t,80),d:tx(p.d,20),reel:p.reel?1:0,app:p.app==="m"||p.app==="c"?p.app:"",reach:N(p.reach),views:N(p.views),likes:N(p.likes),com:N(p.com),saved:N(p.saved),shares:N(p.shares)}}),ts:Date.now()};n.ig=1}}
 return n}
function importe(t){var n;try{n=ajoute(t)}catch(e){toast("Contenu non reconnu");return}
 var k=n.t+n.m+n.n+n.c+n.ig;if(!k){toast("Rien de nouveau à ajouter");return}fermer();save();rendre();
 toast(n.t||n.m?n.t+n.m+" tâches importées":n.ig&&!n.n&&!n.c?"Instagram à jour":"Import terminé");if(n.rate)setTimeout(function(){toast(n.rate+" répétition"+(n.rate>1?"s":"")+" à vérifier")},2300)}
function importT(e){e.preventDefault();var v=document.getElementById("ic").value;if(v.trim())importe(v)}
function importF(i){var f=i.files[0];if(f)f.text().then(importe)}
/* --- Vers Claude --- */
function copieNotes(){presse("Mode éco\nVoici mes bugs et idées notés dans Cap :\n"+S.notes.filter(function(n){return !n.ok}).map(function(n){return "- "+APN[n.a]+", "+(n.k==="bug"?"bug":"idée")+" : "+n.t}).join("\n"),"Liste copiée")}
function copieEtat(){var a=auj(),l=occ(S,dAdd(a,-7),dAdd(a,14));presse("Mode éco\nVoici l’état de Cap au "+court(a)+(S.q&&S.q.w===lun(a)?", quota Claude à "+S.q.p+" %":"")+" :\n"+l.map(function(o){return "- "+o.d+" "+o.h+" ["+(o.ok?"fait":o.d<a?"pas fait":"à faire")+"] "+APN[o.t.a]+" : "+o.t.t+(o.t.m?" ("+o.t.m+")":"")}).join("\n"),"État copié, colle-le dans Claude")}
/* --- Mac : glisser d'un jour à l'autre, clavier --- */
var DK=null;
document.addEventListener("dragstart",function(e){var t=e.target.closest&&e.target.closest("[data-k]");if(!t)return;DK=t.dataset.k;e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",DK);t.classList.add("vol")});
document.addEventListener("dragend",function(){DK=null;document.querySelectorAll(".vol,.sur").forEach(function(x){x.classList.remove("vol","sur")})});
document.addEventListener("dragover",function(e){var c=DK&&e.target.closest&&e.target.closest("[data-d]");document.querySelectorAll(".sur").forEach(function(x){if(x!==c)x.classList.remove("sur")});if(c){e.preventDefault();c.classList.add("sur")}});
document.addEventListener("drop",function(e){var c=DK&&e.target.closest&&e.target.closest("[data-d]");if(!c)return;e.preventDefault();var k=DK,o=trouve(k),d=c.dataset.d;DK=null;if(!o||o.d===d)return;var u=touche(k,{d:d});save();rendre();toast("Déplacé : "+jour(d).toLowerCase(),u)});
document.addEventListener("keydown",function(e){var f=document.getElementById("fe").firstChild;if(e.key==="Escape"&&f){fermer();return}
 if(f&&e.key==="Tab"){var l=[].filter.call(f.querySelectorAll("button,input,select,textarea,a"),function(x){return x.offsetParent&&!x.disabled});if(l.length){if(e.shiftKey&&document.activeElement===l[0]){e.preventDefault();l[l.length-1].focus()}else if(!e.shiftKey&&(document.activeElement===l[l.length-1]||!f.contains(document.activeElement))){e.preventDefault();l[0].focus()}}return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"&&vue!=="entree"){e.preventDefault();if(!f)fen("chercher");return}
 var ae=document.activeElement;if(f||vue==="entree"||e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))return;
 var tac=vue==="tac"&&large();
 if(e.key==="n"){e.preventDefault();fen("tache")}else if(e.key==="i"){e.preventDefault();go("note");document.getElementById("nv").focus()}else if(/^[1-9]$/.test(e.key)){var m=menu()[+e.key-1];if(m)go(m)}
 else if(tac&&(e.key==="ArrowDown"||e.key==="ArrowUp")){e.preventDefault();var l=[].map.call(document.querySelectorAll(".ro[data-k]"),function(x){return x.dataset.k}),i=l.indexOf(act)+(e.key==="ArrowDown"?1:-1);if(l[i]){act=l[i];rendre();var z=document.querySelector(".ro.sel");if(z)z.scrollIntoView({block:"nearest"})}}
 else if(tac&&act&&e.key===" "&&ae.tagName!=="BUTTON"){e.preventDefault();var q=document.querySelector(".ro.sel .cpk");coche(act,q)}else if(tac&&act&&e.key==="c"&&trouve(act)&&trouve(act).t.p)copie(act)});
var LG=mac()+"|"+large();addEventListener("resize",function(){var g=mac()+"|"+large();if(g!==LG){LG=g;rendre()}});
