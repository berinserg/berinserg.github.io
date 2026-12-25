/* Cap — Données : état, enregistrement, dates du jour */
var CLE="cap-v1",S={v:1,tasks:[],notes:[],caps:[],del:{},dev:{}},BAD=null,SVF=false,VERSION="1.3.1";
(function(){var t=null;try{t=localStorage.getItem(CLE)}catch(e){}if(!t)return;
 try{var o=JSON.parse(t);if(!o||!Array.isArray(o.tasks))throw 0;S=o}catch(e){BAD=t;try{localStorage.setItem(CLE+"-secours",t)}catch(x){}}})();
function local(){if(BAD)return;try{localStorage.setItem(CLE,JSON.stringify(S));SVF=false}catch(e){if(!SVF){SVF=true;toast("Non enregistré")}}}
function save(){local();aEnvoyer()}
function auj(){return new Date().toLocaleDateString("sv")}
function mtn(){var d=new Date();return d.getHours()*60+d.getMinutes()}
function id(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
var JR=["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"],JC=["dim.","lun.","mar.","mer.","jeu.","ven.","sam."],MS=["janv.","févr.","mars","avril","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
function jour(d){var a=auj();return d===a?"Aujourd’hui":d===dAdd(a,1)?"Demain":d===dAdd(a,-1)?"Hier":JR[dW(d)]+" "+ +d.slice(8)+(d.slice(0,7)===a.slice(0,7)?"":" "+MS[+d.slice(5,7)-1])}
function court(d){return +d.slice(8)+" "+MS[+d.slice(5,7)-1]}
function hh(h){return h.slice(0,2)+"h"+h.slice(3)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
/* Pour l'affichage seulement : guillemets et ponctuation ne passent jamais seuls à la ligne */
function joli(s){return esc(s).replace(/« /g,"«\u00a0").replace(/ ([»?!:;])(?!\S)/g,"\u00a0$1")}
function pl(n,m){return n+" "+m+(n>1?"s":"")}
function tache(i){return S.tasks.find(function(t){return t.id===i})}
function trouve(k){var p=k.split("|"),t=tache(p[0]);if(!t)return null;var e=(t.ex||{})[p[1]]||{};return{k:k,t:t,b:p[1],d:e.d||p[1],h:e.h||t.h,ok:!!e.ok}}
/* Modifie une seule date d'une tâche, sans toucher aux autres */
function touche(k,v){var o=trouve(k);if(!o)return null;var a=(o.t.ex||(o.t.ex={}))[o.b];o.t.ex[o.b]=Object.assign({},a,v,{ts:Date.now()});return function(){o.t.ex[o.b]=Object.assign({},a||{ok:0},{ts:Date.now()})}}
function retard(o){if(o.ok||pause(S,o.d))return false;var a=auj();return o.d<a||(o.d===a&&mnt(o.h)<mtn())}
/* Une tâche oubliée reste visible 7 jours */
function retards(){var a=auj();return occ(S,dAdd(a,-7),a).filter(retard)}
/* La cloche : les retards, sauf ceux masqués. Une tâche reportée peut y revenir. */
function sonne(o){return o.d+o.h}
function cloche(){return retards().filter(function(o){return ((o.t.ex||{})[o.b]||{}).v!==sonne(o)})}
