/* Curio · Séance : lecture, exercices, correction, mots, leçon */
function pickExercises(l,n,excl){
 const want=S.profile.improve||[],bo=S.boost||{};
 const pool=l.ex.filter(e=>e!==excl).map(e=>({e,s:(want.includes(e.k)?2:0)+(bo[e.k]||0)+Math.random()}));
 pool.sort((a,b)=>b.s-a.s);const out=[],cnt={};
 for(const x of pool){if(out.length>=n)break;if((cnt[x.e.t]||0)>=2)continue;cnt[x.e.t]=(cnt[x.e.t]||0)+1;out.push(x.e)}
 for(const x of pool){if(out.length>=n)break;if(!out.includes(x.e))out.push(x.e)}
 const easy=out.filter(e=>e.t==="qcm"||e.t==="vf"||e.t==="trous"),hard=out.filter(e=>!easy.includes(e));
 const es=shuffle(easy);return [...es.slice(0,2),...shuffle(hard),...es.slice(2)];
}
function trackSkill(k,ok){S.skills[k]=S.skills[k]||[0,0];S.skills[k][1]++;if(ok)S.skills[k][0]++}
/* Verdict adapté au degré réel de réussite : « Presque » seulement quand il ne manque qu'un rien */
function fbHead(x,st){
 if(x.t==="paires"){const n=st.errs||0;return !n?"Bravo, sans erreur !":n===1?"Bien joué, une seule erreur.":n===2?"Presque : une erreur de trop.":"À revoir : "+n+" erreurs."}
 if(st.ok)return "Bonne réponse.";
 if(x.t==="ordre"){const t=x.items.length,n=st.sel.filter((it,i)=>x.items[i]===it).length;return n===t-2?"Presque : deux éléments inversés.":n?n+" sur "+t+(n>1?" bien placés.":" bien placé."):"Ce n'est pas le bon ordre."}
 return "Ce n'est pas ça."}
/* Rappel de la bonne réponse, sauf si l'explication la donne déjà */
function fbGood(x,st){if(st.ok||!["qcm","trous","vf"].includes(x.t))return "";
 const g=x.t==="vf"?(x.a?"vrai":"faux"):x.o[x.a],n=s=>s.toLowerCase().replace(/[«»"]/g,"").trim();
 return n(x.e).includes(n(g))?"":"La bonne réponse : « "+g+" ». "}
/* À retenir : fiche mémo [["repère","texte court"],…], la dernière ligne « À ne pas confondre ».
   Les leçons pas encore converties gardent leurs 4 phrases. */
const keyText=k=>Array.isArray(k)?k[0]+" : "+k[1]:k;
function keysHTML(l,sm){return Array.isArray(l.keys[0])?'<div class="memo'+(sm?" sm":"")+'">'+l.keys.map((k,i)=>'<div class="'+(i===l.keys.length-1?"mx":"mk")+'"><b>'+esc(k[0])+'</b><span>'+esc(k[1])+'</span></div>').join("")+'</div>':'<ul class="keys"'+(sm?' style="margin-top:6px"':'')+'>'+l.keys.map(k=>'<li'+(sm?' style="font-size:15px"':'')+'>'+esc(k)+'</li>').join("")+'</ul>'}
/* Un exercice : rendu + correction. cb(ok) à la validation */
function exHTML(x,st){
 let h='<div class="eyb">'+({qcm:"Question",vf:"Vrai ou faux ?",ordre:"Remets dans l'ordre",paires:"Associe",trous:"Complète la phrase"}[x.t])+'</div>';
 const q=x.t==="trous"?esc(x.q).replace("___","<u>"+(st.ans!=null?esc(x.o[st.ans]):"&nbsp;")+"</u>"):esc(x.q);
 h+='<div class="q">'+q+'</div>';
 const done=st.done;
 if(x.t==="qcm"||x.t==="trous")h+=x.o.map((o,i)=>'<button class="opt'+(done?(i===x.a?" okk"+(st.ok?" win":""):i===st.ans?" ko":""):"")+'" data-o="'+i+'"'+(done?" disabled":"")+'>'+esc(o)+'</button>').join("");
 if(x.t==="vf")h+='<div class="vf">'+[[true,"Vrai"],[false,"Faux"]].map(([v,t])=>'<button class="opt'+(done?(v===x.a?" okk"+(st.ok?" win":""):v===st.ans?" ko":""):"")+'" data-v="'+v+'"'+(done?" disabled":"")+'>'+t+'</button>').join("")+'</div>';
 if(x.t==="ordre"){const sel=st.sel||[];
  h+='<div class="ld">Touche les éléments du plus ancien au plus récent. Touche à nouveau pour retirer.</div>'+st.items.map(it=>{const p=sel.indexOf(it);const right=done&&x.items.indexOf(it)===p;return '<button class="opt'+(p>=0?" sel":"")+(done?(right?" okk":" ko"):"")+'" data-it="'+esc(it)+'"'+(done?" disabled":"")+'>'+(p>=0?'<span class="num">'+(p+1)+'</span>':'')+esc(it)+'</button>'}).join("");
  if(done&&!st.ok)h+='<div class="fb"><b>Le bon ordre :</b> '+x.items.map((it,i)=>(i+1)+". "+esc(it)).join(" · ")+'</div>'}
 if(x.t==="paires"){const m=st.m||{},dL=Object.keys(m),dR=Object.values(m);
  const tile=(side,v)=>{const mt=side==="l"?dL.includes(v):dR.includes(v),sel=st.pick&&st.pick[0]===side&&st.pick[1]===v,bad=st.bad&&st.bad[side==="l"?0:1]===v,hit=st.hit&&st.hit[side==="l"?0:1]===v;
   return '<button class="pt'+(mt?" m":"")+(sel?" sel":"")+(bad?" bad":"")+(hit?" hit":"")+'" data-p'+side+'="'+esc(v)+'"'+(mt?" disabled":"")+'>'+esc(v)+(mt?'<span class="pk">'+ic("check",14)+'</span>':'')+'</button>'};
  if(done)h+='<div class="pdone">'+x.pairs.map(p=>'<div class="pd"><span>'+esc(p[0])+'</span>'+ic("right",16)+'<span>'+esc(p[1])+'</span></div>').join("")+'</div>';
  else h+='<div class="ld">Touche un élément de chaque colonne pour les relier.</div><div class="pairs2"><div class="pc">'+st.lefts.map(v=>tile("l",v)).join("")+'</div><div class="pc">'+st.rights.map(v=>tile("r",v)).join("")+'</div></div><div class="pprog">'+dL.length+' / '+x.pairs.length+' paires reliées'+(st.errs?' · '+st.errs+' erreur'+(st.errs>1?"s":""):"")+'</div>'}
 if(done)h+='<div class="fb"><b class="'+(st.ok?"ok":"bad")+'">'+esc(fbHead(x,st))+'</b> '+esc(fbGood(x,st)+x.e)+'</div>';
 return h;
}
function exState(x){return x.t==="ordre"?{items:shuffle(x.items),sel:[]}:x.t==="paires"?{lefts:shuffle(x.pairs.map(p=>p[0])),rights:shuffle(x.pairs.map(p=>p[1])),m:{},errs:0}:{}}
function exReady(x,st){return x.t==="ordre"?st.sel.length===x.items.length:x.t==="paires"?Object.keys(st.m).length===x.pairs.length:st.ans!=null}
function exCheck(x,st){if(x.t==="qcm"||x.t==="trous")return st.ans===x.a;if(x.t==="vf")return st.ans===x.a;if(x.t==="ordre")return st.sel.every((it,i)=>x.items[i]===it);if(x.t==="paires")return (st.errs||0)<=1;return false}
function exBind(el,x,st,redraw){
 el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{st.ans=+b.dataset.o;redraw(true)});
 el.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{st.ans=b.dataset.v==="true";redraw(true)});
 el.querySelectorAll("[data-it]").forEach(b=>b.onclick=()=>{const it=b.dataset.it,i=st.sel.indexOf(it);i<0?st.sel.push(it):st.sel.splice(i,1);redraw(false)});
 el.querySelectorAll("[data-pl],[data-pr]").forEach(b=>b.onclick=()=>{if(st.done)return;const side=b.dataset.pl!=null?"l":"r",v=side==="l"?b.dataset.pl:b.dataset.pr;
  if(!st.pick||st.pick[0]===side){st.pick=st.pick&&st.pick[1]===v?null:[side,v];snd("tap");redraw(false);return}
  const Lv=side==="l"?v:st.pick[1],Rv=side==="r"?v:st.pick[1];st.pick=null;
  if(x.pairs.some(p=>p[0]===Lv&&p[1]===Rv)){st.m[Lv]=Rv;st.hit=[Lv,Rv];snd("ok");const all=Object.keys(st.m).length===x.pairs.length;redraw(false);st.hit=null;if(all)setTimeout(()=>redraw(true),420)}
  else{st.errs=(st.errs||0)+1;st.bad=[Lv,Rv];snd("ko");redraw(false);st.bad=null}});
}
/* Mot du jour : exercice et carnet */
function wordEx(l){const w=l.word;return {t:"trous",k:"vocabulaire",q:w.q,o:w.o,a:w.a,e:w.e,word:w.w}}
function addWord(l){const w=l.word;if(!w)return;if(!S.words[w.w])addXP(5);S.words[w.w]=Object.assign({ok:0,ko:0,date:today()},S.words[w.w]||{},{nat:w.nat,def:w.def,ex:w.ex,syn:w.syn,lid:l.id});save()}
function markWord(x,ok){if(!x.word||!S.words[x.word])return;S.words[x.word][ok?"ok":"ko"]++}
let COMBO=0;
function scoreEx(x,st,results,noXP){st.done=true;st.ok=exCheck(x,st);results.push(st.ok);trackSkill(x.k,st.ok);markWord(x,st.ok);
 if(st.ok){COMBO++;snd("ok");if(COMBO===3||COMBO===5||COMBO===8){const nb=COMBO;setTimeout(()=>{bubble(nb+" bonnes réponses d'affilée !");snd("combo")},250);if(!noXP)addXP(3)}}else{COMBO=0;snd("ko")}save()}
/* Creuser ce sujet : la leçon liée devient la prochaine séance */
function digDeeper(id){if(S.results[id]&&S.results[id].ok){toast("Tu as déjà fait cette leçon");return}const i=S.path.indexOf(id);if(i<0)return;S.path.splice(i,1);S.path.splice(S.pos,0,id);save();toast("Prochaine séance : "+L[id].title)}
/* Séance du jour en pause : gardée à part de curio-v1, reprise là où on s'est arrêté (même le lendemain) */
const RESK="curio-v1-seance";
function resGet(id){try{const r=JSON.parse(localStorage.getItem(RESK));return r&&r.id===id&&!(S.results[id]&&S.results[id].date>r.date)&&r.xs&&r.xs.length&&r.step<r.n&&(r.step>0||r.y>200||r.results.length||r.v)?r:null}catch(e){return null}}
function resSet(r){try{localStorage.setItem(RESK,JSON.stringify(r))}catch(e){}}
function resClear(){try{localStorage.removeItem(RESK)}catch(e){}}
/* Vidéos déjà vues en entier : à part de curio-v1. Une leçon déjà faite compte comme vue. */
const VUK="curio-v1-vues";
function vidSeen(id){if(S.results[id])return true;try{return (JSON.parse(localStorage.getItem(VUK))||[]).includes(id)}catch(e){return false}}
function vidMark(id){if(vidSeen(id))return;let a=[];try{a=JSON.parse(localStorage.getItem(VUK))||[]}catch(e){}a.push(id);try{localStorage.setItem(VUK,JSON.stringify(a))}catch(e){}}
function vidForget(){try{localStorage.removeItem(VUK)}catch(e){}}
/* quiet : pas d'agrandissement à l'ouverture (on arrive d'une autre fenêtre) */
function openLesson(l,mode,quiet){
 const el=document.createElement("div");el.className="lsn";document.body.appendChild(el);
 COMBO=0;setScc(l.dir);el.setAttribute("style",dirStyle(l.dir));el.classList.add("dcol");const n=exCount(l),excl=(S.qod&&S.qod.date===today()&&S.qod.id===l.id)?qodEx(l):null,mk=()=>l.word?[...pickExercises(l,n-1,excl),wordEx(l)]:pickExercises(l,n,excl);
 const LG={items:mode==="review"?[]:Array.from({length:LANGN()},(_,j)=>nextLang(j)).filter((x,j,a)=>x&&a.indexOf(x)===j),k:0,it:null,f:{step:0,found:false,tap:-1},xi:0,st:null,res:[],d:{txt:"",done:false,ok:false,peek:false}};if(LG.items.length)langLoad(LG,0);
 const xs=mk();let step=0,xi=0,xst=exState(xs[0]),results=[],resDone=null,atTell=false;
 const STEPS=["video","read","keys"].concat(l.word?["word"]:[],["ex"],LG.it?["lang"]:[],["res"]),KEYS=STEPS.indexOf("keys");
 const vid={i:0,max:0,t:0,on:false,started:false,seen:vidSeen(l.id)};
 let sts={};const ys={};
 const RS=mode==="daily"?resGet(l.id):null;
 if(RS){xs.splice(0,xs.length,...RS.xs);xi=RS.xi;xst=RS.xst;results=RS.results;COMBO=RS.combo||0;sts=RS.sts||{};if(RS.v)Object.assign(vid,RS.v);if(RS.LG)Object.assign(LG,RS.LG);STEPS.splice(0,STEPS.length,...RS.steps);step=RS.step}
 sts[xi]=xst;
 function keep(){if(mode!=="daily"||!el.isConnected)return;if(STEPS[step]==="res"||atTell){resClear();return}
  resSet({id:l.id,date:today(),step,n:STEPS.length-1,steps:STEPS,xs,xi,xst,sts,results,combo:COMBO,LG,v:vid.max&&!vid.seen?{i:vid.i,max:vid.max,asked:vid.asked}:null,y:el.scrollTop})}
 let kt=0;el.addEventListener("scroll",()=>{clearTimeout(kt);kt=setTimeout(keep,300)},{passive:true});
 const close=()=>{keep();if(vid.stop)vid.stop();musicStop();stopVoice();clearTimeout(vid.t);zoomOut(el,render)};
 function head(){return '<div class="lh"><button class="x" id="cl" aria-label="Fermer">'+ic("x",18)+'</button><div class="stepper">'+STEPS.slice(0,-1).map((_,i)=>'<i class="'+(i<=step?"on":"")+'"></i>').join("")+'</div></div>'}
 function draw(){
  stopVoice();clearTimeout(vid.t);if(vid.stop)vid.stop();musicStop();vid.on=false;
  const k=STEPS[step];let h="";
  /* Libellé du bouton selon l'écran suivant (une séance reprise peut garder l'ancien ordre) */
  const nxl=({read:ic("book",18)+"Lire la leçon",video:ic("play",18)+"Voir la vidéo",keys:"L'essentiel à retenir"})[STEPS[step+1]]||"Continuer";
  /* Dernier écran : une phrase à raconter */
  if(atTell){const t=l.tell,hr=new Date().getHours();
   el.innerHTML='<div class="lw"><div class="enter tlx"><div class="eyb">'+(hr<18?"Ce soir, tu peux raconter ça":"Demain, tu pourras raconter ça")+'</div><p class="tlx-1">'+esc(t[0])+'</p>'+(t.length>1?'<div class="tlx-o">'+t.slice(1).map(x=>'<div class="tell">'+esc(x)+'</div>').join("")+'</div>':'')+'<button class="pbtn" id="dn">Terminer</button></div></div>';
   el.scrollTop=0;el.querySelector("#dn").onclick=close;return}
  if(k==="read"){_glL=l;const GL=glossOf(l),GU=new Set(),gt=x=>glossTxt(x,GL,GU);h='<div class="eyb">'+esc(meta(l))+'</div><h1 class="ltitle">'+esc(l.title)+'</h1><div class="mut" style="font-size:15px">'+(l.full?"Environ 4 minutes de lecture":"Lecture courte")+'</div><div class="read">'+l.read.map(r=>'<h3>'+esc(r[0])+'</h3><p>'+gt(r[1])+'</p>').join("")+'</div>'+
   (l.know?'<div class="card box"><h2>Le saviez-tu ?</h2><p>'+gt(l.know)+'</p></div>':'')+
   (l.today?'<div class="card box"><h2>Et aujourd\'hui ?</h2><p>'+gt(l.today)+'</p></div>':'')+
   (S.profile.level!=="decouverte"&&l.more?'<div class="card box"><h2>Pour aller plus loin</h2><p>'+gt(l.more)+'</p></div>':'')+'<button class="pbtn" id="nx">'+nxl+'</button>'}
  if(k==="video"){h='<div class="eyb">'+esc(meta(l))+'</div><div class="story" id="st" style="background:radial-gradient(90% 70% at 15% 5%,var(--dbg2),transparent 70%),radial-gradient(80% 60% at 95% 95%,var(--dbg1),transparent 70%),#0b0b0d"><i class="bgb a"></i><i class="bgb b"></i><div class="bars">'+l.story.map(()=>'<i><b></b></i>').join("")+'</div><div id="pl"></div><button class="tz l" id="pv" aria-label="Plan précédent"></button><button class="tz r" id="fw" aria-label="Plan suivant"></button><div class="ctl"><button id="pp">'+ic("pause",16)+'Pause</button><button id="vo">'+ic(S.settings.music?"sound":"mute",16)+(S.settings.music?"Musique":"Silence")+'</button></div>'+(vid.started?"":'<button class="go" id="gv"><b>'+esc(l.title)+'</b><span>'+esc(l.hook)+'</span><i>'+ic("play",30)+'</i>'+(vid.max?'Reprendre':'Lancer')+' la vidéo<small>'+(vid.max?'Reprise là où tu en étais':vidMin(l)+' min'+(l.story.some(p=>p.ask)?' · une question à deviner':''))+'</small></button>')+'</div><div class="mut vhint" id="vh">'+(vid.seen?VHINT[1]:VHINT[0])+'</div><button class="pbtn" id="nx"'+(vid.seen?"":" disabled")+'>'+nxl+'</button>'}
  if(k==="keys")h='<div class="eyb">À retenir</div><h1 class="ltitle">'+esc(l.title)+'</h1><div class="card" style="margin-top:12px">'+keysHTML(l)+'</div><button class="pbtn" id="nx">'+(l.word?ic("book",18)+'Le mot du jour':ic("pen",18)+'Faire les '+xs.length+' exercices')+'</button>';
  if(k==="word")h='<div class="eyb">Le mot du jour</div>'+wordCard(l.word,!!S.words[l.word.w])+'<p class="mut" style="font-size:15px;text-align:center;margin-top:16px">Il rejoint ton carnet, et tu vas l\'employer dans un exercice.</p><button class="pbtn" id="nx"></button>';
  if(k==="ex"){const x=xs[xi];h='<div class="eyb">Exercice '+(xi+1)+' sur '+xs.length+(x.word?' · le mot du jour':'')+'</div><div class="bar" style="margin:4px 0 16px"><i style="width:'+Math.max(6,xi/xs.length*100)+'%"></i></div><div id="exb">'+exHTML(x,xst)+'</div>'+(xst.done?'<button class="pbtn" id="nx">'+(xi<xs.length-1?"Exercice suivant":"Voir mon résultat")+'</button>':x.t==="ordre"?'<button class="pbtn" id="val"'+(exReady(x,xst)?"":" disabled")+'>Valider</button>':'')}
  if(k==="lang")h=langView(LG);
  if(k==="res"){
   if(!resDone){const before=rarityOf(l.id);const sc=results.filter(Boolean).length,tot=results.length,need=mode==="review"?tot:Math.ceil(tot*.6),ok=sc>=need;let msg="";
    if(mode==="daily"){if(ok){const rv=S.path[S.pos]!==l.id,pr=S.results[l.id];S.results[l.id]=rv&&pr?Object.assign({},pr,{date:today(),score:Math.max(pr.score,sc),total:tot,ok:true}):{date:today(),score:sc,total:tot,ok:true};S.week.days.push(rv?{id:l.id,date:today(),rev:true}:{id:l.id,date:today()});logDay();if(!rv)S.pos++;save();checkBadges(true);
      msg=days().length>=6?"6 séances d'affilée ! Ton grand test et ton bilan t'attendent "+(S.settings.demo?"maintenant.":"demain, "+dayLong(addD(today(),1))+"."):"Séance "+days().length+" sur 6 validée. À demain pour la suite."}
     else msg="Il faut au moins "+need+" bonnes réponses sur "+tot+" pour valider la journée. Revois l'essentiel et réessaie : ta série n'est pas perdue."}
    else if(mode==="review"){if(ok){S.review=S.review.filter(i=>i!==l.id);if(S.results[l.id])S.results[l.id].perfect=true;save();msg="Leçon consolidée : elle sort de ta liste « À revoir »."}else msg=(tot-sc===1?"Presque : une seule erreur. ":"Pas encore acquis. ")+"Il faut un sans-faute pour valider une révision."}
    else msg="Séance de révision terminée (elle ne compte pas dans ta série).";
    let xp=0;if(mode==="daily"&&ok){xp=10+sc*2;addDomXP(l,xp)}else if(mode!=="daily")xp=sc;addXP(xp);
    if(ok){snd("done");if(mode==="daily")setTimeout(confetti,150)}
    resDone={sc,tot,ok,msg,xp,before,after:rarityOf(l.id),shown:false}}
   const R=resDone,fin=R.ok||mode==="reread"||mode==="preview";
   const rel=(l.related||[]).filter(id=>L[id]&&!(S.results[id]&&S.results[id].ok));
   const gain=R.after>R.before&&R.after>=0;
   h='<div class="card" style="text-align:center;margin-top:4vh"><div class="mut">Résultat</div><div class="score'+(R.ok?" ok":"")+'">'+R.sc+' / '+R.tot+'</div><p class="mut" style="font-size:15px;line-height:1.5">'+esc(R.msg)+'</p>'+(R.xp||LG.res.length?'<div class="xpline">'+(R.xp?'+'+R.xp+' points de savoir':'')+(R.xp&&LG.res.length?' · ':'')+(LG.res.length?'le mot juste '+LG.res.filter(Boolean).length+' / '+LG.res.length:'')+'</div>':'')+'</div>'+
    (gain?'<div class="card gainc" style="text-align:center;'+dirStyle(l.dir)+'"><div class="mut">'+(R.before<0?"Carte gagnée":"Carte améliorée")+'</div><button class="cslot" data-cardg style="width:118px;margin:10px auto 4px">'+holoCard(l,R.after,"sm")+'</button><div style="font-weight:600">'+RAR[R.after].n+'</div>'+(S.expert[l.id]?'':shareBtn('data-shcard="'+l.id+'"'))+'</div>':'')+
    (fin&&l.model?explainCardHTML(l):'')+
    (fin&&l.expert?expertCardHTML(l):'')+
    (fin&&rel.length?'<div class="card"><h2>Creuser ce sujet</h2><p class="mut" style="font-size:15px;margin:6px 0 0">Une leçon liée, à faire dès ta prochaine séance :</p>'+rel.map(id=>'<button class="fromb" data-dig="'+id+'">'+ic("route",16)+esc(L[id].title)+'</button>').join("")+'</div>':'')+
    (fin?'<button class="pbtn" id="dn">'+(l.tell&&l.tell.length?"Continuer":"Terminer")+'</button>':'<button class="pbtn" id="rt">Revoir l\'essentiel et réessayer</button><button class="fromb" id="dn">Plus tard</button>')}
  el.innerHTML='<div class="lw">'+(k==="res"?"":head())+'<div class="enter">'+h+'</div></div>';
  if(k!=="ex"&&k!=="lang"||(k==="ex"&&xi===0))el.scrollTop=0;
  if(k==="res"){flushRank();const R=resDone;if(R&&R.after>R.before&&R.after>=0&&!R.shown){R.shown=true;setTimeout(()=>revealCard(l,R.after,R.before),700)}const cg=el.querySelector("[data-cardg]");if(cg)cg.onclick=()=>openCard(l,()=>el.querySelector("[data-cardg] .hc"))}
  if(k==="lang")langBind(el,LG,()=>{const y=el.scrollTop;draw();el.scrollTop=y},()=>{step++;draw()});
  const c=el.querySelector("#cl");if(c)c.onclick=()=>{close()};
  const nx=el.querySelector("#nx");if(nx&&k!=="lang")nx.onclick=()=>{ys[scrK()]=el.scrollTop;if(k==="word")addWord(l);if(k==="ex"){if(xi<xs.length-1){xi++;xst=sts[xi]=sts[xi]||exState(xs[xi])}else step++}else step++;pushNext(el,()=>{draw();if(k==="ex")el.scrollTop=0});hold(el)};
  if(k==="word")wordStep(el,ic("pen",18)+'Faire les '+xs.length+' exercices');
  const dn=el.querySelector("#dn");if(dn)dn.onclick=()=>{if(k==="res"&&resDone&&(resDone.ok||mode==="reread"||mode==="preview")&&l.tell&&l.tell.length){atTell=true;draw()}else close()};
  const xp=el.querySelector("#xp");if(xp)xp.onclick=()=>openExplain(l,()=>draw());
  const xpb=el.querySelector("#xpb");if(xpb)xpb.onclick=()=>openExpert(l.expert,"Défi expert",l.id,()=>{const y=el.scrollTop;draw();el.scrollTop=y});
  el.querySelectorAll("[data-dig]").forEach(b=>b.onclick=()=>{digDeeper(b.dataset.dig);b.disabled=true;b.innerHTML=ic("check",16)+"Ajouté pour ta prochaine séance"});
  const rt=el.querySelector("#rt");if(rt)rt.onclick=()=>{step=KEYS;xi=0;results=[];resDone=null;xs.splice(0,xs.length,...mk());xst=exState(xs[0]);sts={0:xst};draw()};
  if(k==="ex"){const x=xs[xi];const redraw=(auto)=>{if(auto&&!xst.done&&exReady(x,xst))scoreEx(x,xst,results);const y=el.scrollTop;draw();el.scrollTop=y};
   exBind(el.querySelector("#exb"),x,xst,redraw);
   const v=el.querySelector("#val");if(v)v.onclick=()=>{scoreEx(x,xst,results);const y=el.scrollTop;draw();el.scrollTop=y}}
  if(k==="video")video(el,l,vid);
  keep();
 }
 /* Retour à l'écran précédent : les réponses validées restent affichées, figées. Une fois le résultat donné, on ne revient plus. */
 const scrK=()=>STEPS[step]+xi,isV=()=>STEPS[step]==="video";
 const can=()=>atTell||STEPS[step]!=="res"&&(STEPS[step]==="ex"&&xi>0?!!sts[xi-1]:step>0||STEPS[step]==="lang"&&!!(LG.hist||[]).length);
 let was=null;
 function back(){was={step,xi,xst,atTell,lg:langSnap(LG),h:(LG.hist||[]).slice(),f:(LG.fwd||[]).slice()};
  if(atTell)atTell=false;else if(STEPS[step]==="ex"&&xi>0){xi--;xst=sts[xi]}else if(!(STEPS[step]==="lang"&&langBack(LG)))step--;
  draw();el.scrollTop=ys[scrK()]||0}
 function undo(){if(vid.stop)vid.stop();step=was.step;xi=was.xi;xst=was.xst;atTell=was.atTell;langSet(LG,was.lg);LG.hist=was.h;LG.fwd=was.f;if(isV())draw();else keep()}
 swipeBack(el,{can,back,undo,close,out:()=>step===0&&!atTell,vid:()=>isV()&&vid.started?{pl:el.querySelector("#pl .pl.in"),prev:vid.i>0?vid.prev:null}:null});
 const y0=RS?RS.y:0;draw();if(y0)el.scrollTop=y0;
 const src=zmLesson(l.id,mode);if(quiet)el._zf=src;else zoomIn(el,src);
}
/* Explique-le avec tes mots : résumé libre, comparé à un modèle */
/* Réviser mes mots : quiz de définitions */
const DISTRACT=["pérenne","prolifique","éphémère","fulgurant","tangible","exhaustif","ambivalent","sporadique"];
function openWordQuiz(){
 const ws=Object.entries(S.words).sort((a,b)=>(b[1].ko-b[1].ok)-(a[1].ko-a[1].ok)).slice(0,6);if(!ws.length)return;
 const xs=shuffle(ws).map(([w,d])=>{const others=shuffle([...Object.keys(S.words).filter(x=>x!==w),...DISTRACT.filter(x=>!S.words[x])]).slice(0,2),o=shuffle([w,...others]);return {t:"qcm",k:"vocabulaire",q:"Quel mot signifie : « "+d.def+" » ?",o,a:o.indexOf(w),e:"« "+w+" » : "+d.ex,word:w}});
 const el=document.createElement("div");el.className="lsn";document.body.appendChild(el);
 let xi=0,xst=exState(xs[0]);const res=[];
 function draw(){let h;
  if(xi<xs.length){const x=xs[xi];h='<div class="eyb">Mes mots · '+(xi+1)+' sur '+xs.length+'</div><div class="bar" style="margin:4px 0 16px"><i style="width:'+Math.max(6,xi/xs.length*100)+'%"></i></div><div id="exb">'+exHTML(x,xst)+'</div>'+(xst.done?'<button class="pbtn" id="nx">'+(xi<xs.length-1?"Suivant":"Terminer")+'</button>':'')}
  else{const sc=res.filter(Boolean).length;h='<div class="card" style="text-align:center;margin-top:6vh"><div class="mut">Mes mots</div><div class="score'+(sc===xs.length?" ok":"")+'">'+sc+' / '+xs.length+'</div><p class="mut" style="font-size:15px">'+(sc===xs.length?"Ton vocabulaire est bien ancré.":"Les mots manqués reviendront plus souvent.")+'</p></div><button class="pbtn" id="dn">Terminer</button>'}
  el.innerHTML='<div class="lw"><div class="lh"><button class="x" id="cl" aria-label="Fermer">'+ic("x",18)+'</button></div><div class="enter">'+h+'</div></div>';
  const close=()=>{el.remove();render()};
  el.querySelector("#cl").onclick=close;const dn=el.querySelector("#dn");if(dn)dn.onclick=close;
  if(xi<xs.length){const x=xs[xi];exBind(el.querySelector("#exb"),x,xst,auto=>{if(auto&&!xst.done&&exReady(x,xst))scoreEx(x,xst,res);draw()});
   const nx=el.querySelector("#nx");if(nx)nx.onclick=()=>{xi++;if(xi<xs.length)xst=exState(xs[xi]);draw()}}
 }
 draw();
}
