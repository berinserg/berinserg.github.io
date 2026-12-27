/* Curio · Cartes de savoir holographiques : rareté, collection, ouverture, inclinaison */
const RAR=[{n:"Commune"},{n:"Rare"},{n:"Épique"},{n:"Légendaire"}];
const RSTEPS=[["Commune","Réussir la leçon"],["Rare","Sans-faute aux exercices de la leçon"],["Épique","Réussir le défi expert (au moins 2 sur 3, une seule tentative), ou son rattrapage au bilan"],["Légendaire","Carte Épique et leçon maîtrisée au grand test du 7e jour"]];
function rarityOf(id){const r=S.results[id];if(!r||!r.ok)return -1;let t=0;if(r.perfect||r.score===r.total)t=1;const x=(S.expert||{})[id];if(x&&(x.sc>=2||x.rt>=x.tot))t=2;if(t===2&&(S.mastered||{})[id])t=3;return t}
const gem=t=>t>=3?'<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M8 0l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L8 12.4 3 15.2l1.2-5.6L0 5.8l5.6-.6z" fill="#ffd24a"/></svg>':Array.from({length:t+1},()=>'<svg viewBox="0 0 12 14" width="8" height="10" aria-hidden="true"><path d="M6 0 12 7 6 14 0 7Z" fill="currentColor"/></svg>').join("");
function cardHTML(l){const t=rarityOf(l.id);return t<0?'<div class="cslot">'+cardBack("sm")+'</div>':'<button class="cslot" data-card="'+l.id+'">'+holoCard(l,t,"sm")+'</button>'}
function tilt(card){
 const set=(x,y)=>{const r=card.getBoundingClientRect(),px=Math.max(0,Math.min(1,(x-r.left)/r.width)),py=Math.max(0,Math.min(1,(y-r.top)/r.height));
  card.style.setProperty("--rx",((.5-py)*24).toFixed(1)+"deg");card.style.setProperty("--ry",((px-.5)*28).toFixed(1)+"deg");card.style.setProperty("--mx",(px*100).toFixed(0)+"%");card.style.setProperty("--my",(py*100).toFixed(0)+"%");card.classList.add("live")};
 const reset=()=>card.classList.remove("live");
 card.addEventListener("pointerdown",e=>set(e.clientX,e.clientY));card.addEventListener("pointermove",e=>set(e.clientX,e.clientY));
 ["pointerup","pointerleave","pointercancel"].forEach(ev=>card.addEventListener(ev,reset))}
/* find : d'où part la carte (par défaut sa place dans la collection) */
function openCard(l,find){const t=rarityOf(l.id),m=document.createElement("div");m.className="sheet cardview";
 m.innerHTML='<div class="cv-stage">'+(t<0?cardBack("big"):holoCard(l,t,"big"))+'<div class="cv-hint">Fais glisser ton doigt sur la carte</div>'+(t<0?'':shareBtn('data-shcard="'+l.id+'"',"shpill"))+'</div><div class="card cv-info" style="'+dirStyle(l.dir)+'"><h2>Faire monter cette carte</h2>'+RSTEPS.map((s,i)=>'<div class="rstep'+(i<=t?" on":"")+'"><span class="rg t'+i+'">'+gem(i)+'</span><span class="rs"><b>'+s[0]+'</b><small>'+s[1]+'</small></span>'+(i<=t?'<span class="rok">'+ic("check",16)+'</span>':'')+'</div>').join("")+
  '<h2 style="margin-top:16px">L\'essentiel</h2>'+keysHTML(l,true)+(l.tell?'<h2 style="margin-top:8px">À raconter</h2><div class="tell">'+esc(l.tell[0])+'</div>':'')+'<div class="duo"><button class="fromb" data-r="0">Fermer</button><button class="pbtn" data-r="1">Revoir la leçon</button></div></div>';
 m.onclick=e=>{const b=e.target.closest("[data-r]");if(b||e.target===m||e.target.classList.contains("cv-stage")){if(b&&b.dataset.r==="1"){zoomDrop(m);openLesson(l,"reread",true)}else zoomOut(m)}};
 document.body.appendChild(m);const c=m.querySelector(".hc.big");if(c)tilt(c);cardZoom(m,find||(()=>root.querySelector('[data-card="'+l.id+'"] .hc')));snd("tap")}
/* Une carte part de sa place ; balayer à côté d'elle, ou depuis le bord, la renvoie d'où elle vient */
function cardZoom(m,find){zoomIn(m,find);swipeBack(m,{can:()=>false,vid:()=>null,out:()=>true,close:()=>zoomOut(m),no:".hc.big"})}
/* Rattrapage : au bilan du 7e jour, une seule carte par semaine parmi les défis ratés ; sans-faute exigé, aucun point.
   S.expert[id].rt = score du rattrapage, S.xretry = {n: semaine, id, sc, tot} */
function canRetry(id){const x=S.expert[id];return !!(x&&L[id]&&L[id].expert&&rarityOf(id)>=0&&rarityOf(id)<2&&x.rt==null&&!(S.xretry&&S.xretry.n===S.week.n)&&days().some(d=>d.id===id))}
/* Carte « Défi expert » de fin de leçon */
function expertCardHTML(l){const t=rarityOf(l.id),x=S.expert[l.id],tg=Math.max(2,t);
 const arts=t>=2||x?holoCard(l,Math.max(0,t),"xs"):(t>=0?holoCard(l,t,"xs dim"):cardBack("xs"))+'<span class="xarrow">'+ic("right",20)+'</span>'+holoCard(l,tg,"xs glow");
 return '<div class="card xcard2" style="'+dirStyle(l.dir)+'"><div class="xpert">Niveau expert</div><div class="xup">'+arts+'</div><h2>'+(x&&t<2?"Défi relevé : "+x.sc+" / "+x.tot:t>=2?"Ta carte est "+RAR[t].n:"Fais passer ta carte Épique")+'</h2><p class="mut">'+(t===3?"Elle a atteint le rang maximal. Bravo !":t===2?"Prochaine étape : maîtrise cette leçon au grand test du 7e jour pour la rendre Légendaire.":x?"Il fallait au moins 2 bonnes réponses pour la rendre Épique. Ta carte reste dans ta collection"+(t>=0?", au rang "+RAR[t].n:"")+"."+(canRetry(l.id)?" Au bilan du 7e jour, tu pourras rattraper un défi raté de la semaine.":""):"3 questions pointues, une seule tentative. Réussis-en au moins 2 et ta carte devient Épique, avec son reflet holographique.")+'</p><div class="xmeta">'+(x?'':'<span>+5 points par bonne réponse</span>')+(x?'<span>Ton score : '+x.sc+' / '+x.tot+'</span>'+(x.rt!=null?'<span>Rattrapage : '+x.rt+' / '+x.tot+'</span>':''):'<span>Une seule tentative</span>')+'</div>'+(x?(t>=0?shareBtn('data-shcard="'+l.id+'"',"pbtn"):''):'<button class="pbtn" id="xpb">Relever le défi</button>')+'</div>'}
/* ---------- Cartes : art épuré, proportions fixes ---------- */
const DIRICO={passe:"hourglass",present:"eye",futur:"rocket"};
function cardArt(l){setScc(l.dir);const s0=l.story&&l.story[0],i=({gutenberg:"book"})[l.id]||(s0&&s0.p&&s0.p.i)||DIRICO[l.dir]||"bulb";let st="";
 for(let k=0;k<14;k++){const a=(k*137.5)%360,r=34+((k*41)%44);st+='<circle class="tw" style="animation-delay:'+((k%6)*.4).toFixed(1)+'s" cx="'+(80+Math.cos(a*Math.PI/180)*r*1.3).toFixed(0)+'" cy="'+(60+Math.sin(a*Math.PI/180)*r*.8).toFixed(0)+'" r="'+(k%3?1.1:1.8)+'" fill="'+(k%2?"#fff":SCC.c3)+'"/>'}
 return '<svg viewBox="0 0 160 120" class="cart2" aria-hidden="true"><defs><radialGradient id="cg'+l.id+'"><stop offset="0" stop-color="'+SCC.c2+'" stop-opacity=".55"/><stop offset="1" stop-color="'+SCC.c2+'" stop-opacity="0"/></radialGradient></defs><circle cx="80" cy="60" r="58" fill="url(#cg'+l.id+')"/><circle cx="80" cy="60" r="44" fill="none" stroke="#fff" stroke-opacity=".18"/><circle cx="80" cy="60" r="31" fill="'+SCC.c1+'" opacity=".35"/>'+st+'<g transform="translate(80 60) scale(.62)">'+(ICO[i]?ICO[i]():ICO.bulb())+'</g></svg>'}
function holoCard(l,t,cls){const n=LESSONS.indexOf(l)+1;
 return '<div class="hc t'+t+' '+(cls||"")+'" style="'+dirStyle(l.dir)+'"><div class="hc-in"><div class="hc-top"><span class="hc-dir">'+ic(DIRI[l.dir],11)+DIRS[l.dir].t+'</span><span class="hc-gem">'+gem(t)+'</span></div><div class="hc-art">'+cardArt(l)+'</div><div class="hc-name'+(/\S{15}/.test(l.title)?" long":"")+(l.title.length>32?" tri":"")+'">'+esc(l.title)+'</div><div class="hc-foot"><span>'+RAR[t].n+'</span><span>N° '+String(n).padStart(2,"0")+'</span></div></div><i class="hc-foil"></i><i class="hc-glare"></i></div>'}
function cardBack(cls){return '<div class="hc back '+(cls||"")+'"><div class="hc-in"><svg viewBox="0 0 100 70" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"><path d="M12 64a38 38 0 0 1 76 0"/><path d="M28 64a22 22 0 0 1 44 0"/><path d="M44 64a6 6 0 0 1 12 0"/></g></svg><span>Curio</span></div></div>'}
function revealAny(front,back,t,prev,title,after,sh){const m=document.createElement("div");m.className="reveal";
 m.innerHTML='<div class="rv-rays t'+t+'"></div><div class="rv-k">'+(prev<0?"Nouvelle carte":"Carte améliorée")+'</div><div class="rv-card"><div class="rvb">'+back+'</div><div class="rvf">'+front+'</div></div><div class="rv-t">'+esc(title)+'</div><div class="rv-s"><span class="rg t'+t+'">'+gem(t)+'</span>'+RAR[t].n+'</div><button class="pbtn" id="rvok">Ajouter à ma collection</button>'+(sh?shareBtn(sh,"shpill"):'');
 document.body.appendChild(m);snd("tap");setTimeout(()=>{m.classList.add("flip");snd("level");if(t>=1)confetti()},650);
 const c=m.querySelector(".rvf .hc");if(c)tilt(c);
 m.querySelector("#rvok").onclick=()=>{m.classList.add("out");setTimeout(()=>{m.remove();after&&after()},260)}}
function revealCard(l,t,prev,after){revealAny(holoCard(l,t,"big"),cardBack("big"),t,prev,prev<0?l.title:"Ta carte passe "+RAR[t].n+" !",after,'data-shcard="'+l.id+'"')}
/* Cartes : rien ne bouge tout seul quand on manipule la carte */
const _tilt=tilt;
tilt=function(card){_tilt(card);["touchstart","touchmove"].forEach(ev=>card.addEventListener(ev,e=>{e.preventDefault();const t=e.touches[0];if(t)card.dispatchEvent(new PointerEvent("pointermove",{clientX:t.clientX,clientY:t.clientY}))},{passive:false}));card.addEventListener("touchend",()=>card.classList.remove("live"))};
/* Collection : tes cartes d'abord, les emplacements vides repliés */
function collectionHTML(){const ts=LESSONS.map(l=>rarityOf(l.id)),own=LESSONS.filter((l,i)=>ts[i]>=0),cnt=[0,1,2,3].map(t=>ts.filter(x=>x===t).length);
 const lo=LANG.filter(it=>lRar(it.id)>=0);
 const teaser=n=>'<div class="cards">'+Array.from({length:n},()=>'<div class="cslot">'+cardBack("sm")+'</div>').join("")+'</div>';
 let h='<div class="sect">Ma collection · '+own.length+' / '+LESSONS.length+'</div><div class="card colh"><div class="rcount">'+cnt.map((c,t)=>'<span class="t'+t+'"><i>'+gem(t)+'</i><b>'+c+'</b><small>'+RAR[t].n+'</small></span>').join("")+'</div><p class="mut">'+(own.length?'Touche une carte pour la voir de près et savoir comment la faire monter.':'Chaque leçon réussie te donne sa carte. Elle brille plus fort quand tu la maîtrises.')+'</p></div>';
 h+=own.length?'<div class="cards">'+own.map(cardHTML).join("")+'</div>':teaser(3);
 if(own.length&&own.length<LESSONS.length)h+='<p class="mut cleft">Encore '+(LESSONS.length-own.length)+' cartes à découvrir.</p>';
 h+='<div class="sect">Cartes Le mot juste · '+lo.length+' / '+LANG.length+'</div>'+(lo.length?'<div class="cards">'+lo.map(it=>'<button class="cslot" data-lcard="'+it.id+'">'+langCard(it,lRar(it.id),"sm")+'</button>').join("")+'</div>':'<div class="card colh"><p class="mut" style="margin:0">Chaque point du « Mot juste » réussi sans faute te donne sa carte. Elle monte de rareté à 2, 3 puis 5 réussites.</p></div>');
 return h}
