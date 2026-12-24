/* Cap — Projets : chiffres de Curio et MonBudget lus en direct sur leurs pages, Instagram apporté par Claude */
var PK="cap-projets",P=null;try{P=JSON.parse(localStorage.getItem(PK)||"null")}catch(e){}
async function lire(u){var r=await fetch(u,{cache:"no-cache"});if(!r.ok)throw r.status;return r}
async function projets(f){if(window.claude||(!f&&P&&Date.now()-P.at<30*6e4))return;
 var o={at:Date.now(),c:{},m:{}},dep=new Date(Date.now()-13*864e5).toLocaleDateString("sv");
 async function un(x,rep,v){try{var t=await(await lire("/"+rep+"/js/nouveautes.js")).text(),m=v.exec(t);if(m)x.v=m[1]}catch(e){}
  try{var l=[];for(var p=1;p<4;p++){var q=await(await lire("https://api.github.com/repos/berinserg/"+rep+"/commits?per_page=100&page="+p+"&since="+dep+"T00:00:00Z")).json();l=l.concat(q);if(q.length<100)break}
   x.j={};l.forEach(function(c){var d=new Date(c.commit.committer.date).toLocaleDateString("sv");x.j[d]=(x.j[d]||0)+1})}catch(e){}}
 await Promise.all([un(o.c,"curio",/CURIO_V\s*=\s*"([^"]+)"/),un(o.m,"monbudget",/MB_V\s*=\s*"([^"]+)"/),(async function(){try{
  var lo=await(await lire("/curio/contenu/lots.js")).text(),n=JSON.parse(/^const LOTS\s*=\s*(\[[^\]]*\])/m.exec(lo)[1]),t=await(await lire("/curio/contenu/socle.js")).text();
  for(var i=0;i<n.length;i++)t+=await(await lire("/curio/contenu/lot-"+n[i]+".js")).text();
  var W={},g=/^semaine\((\d+),(\[[^\]…]*\])\)/gm,m;while(m=g.exec(t)){var a=JSON.parse(m[2]);W[m[1]]=(W[m[1]]||[]).concat(a)}
  var D={},h=/\{\s*id:"([a-z0-9-]+)",\s*dir:"(\w+)"/g;while(m=h.exec(t))D[m[1]]=m[2];
  var th={};Object.keys(D).forEach(function(k){th[D[k]]=(th[D[k]]||0)+1});o.c.s=Object.keys(W).map(function(k){return[+k,new Set(W[k]).size]}).sort(function(a,b){return a[0]-b[0]});o.c.th=th;o.c.n=Object.keys(D).length}catch(e){}})()]);
 if(P){["c","m"].forEach(function(k){o[k]=Object.assign({},P[k],o[k])})}
 P=o;try{localStorage.setItem(PK,JSON.stringify(P))}catch(e){}if(/^(curio|mb|ens)$/.test(vue))rafraichir()}
