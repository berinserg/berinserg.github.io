/* Curio · Vidéo commentée de la leçon (motion design, musique, compagnon) */
/* Vidéo : motion design + musique, textes animés */
function planHTML(p){
 const k='<div class="kk">'+esc(p.k||"")+'</div>';
 if(p.y==="scene")return k+sceneSVG(p.sc,p.p)+'<div class="h2v"'+(p.count?' data-count="'+p.count+'" data-suf="'+esc(p.suf||'')+'" data-pre="'+esc(p.pre||'')+'"':'')+'>'+esc(p.big)+'</div>'+subHTML(p.v);
 if(p.y==="compare")return k+'<div class="cmp"><div class="ap"><span>'+esc(p.a[0])+'</span><b>'+esc(p.a[1])+'</b></div><div class="ap" style="animation-delay:.35s"><span>'+esc(p.b[0])+'</span><b>'+esc(p.b[1])+'</b></div></div>';
 if(p.y==="list")return k+p.items.map((it,i)=>'<div class="li ap" style="animation-delay:'+(i*.45)+'s"><i>'+(i+1)+'</i><span>'+esc(it)+'</span></div>').join("");
 if(p.y==="timeline")return k+'<div class="tl">'+p.items.map((it,i)=>'<div class="te2 ap" style="animation-delay:'+(i*.5)+'s"><b>'+esc(it[0])+'</b><span>'+esc(it[1])+'</span></div>').join("")+'</div>';
 return k+'<div class="hg ap"'+(p.y==="number"&&/^\d+$/.test(p.big)?' data-count="'+p.big+'"':'')+'>'+esc(p.big)+'</div><div class="cp ap" style="animation-delay:.25s">'+esc(p.cap||"")+'</div>';
}
/* Vidéo obligatoire la première fois, mais chacun avance à son rythme : la leçon s'ouvre à la dernière scène */
const VHINT=["Touche à droite pour avancer, garde le doigt appuyé pour faire pause.","Touche à droite pour avancer, balaie vers la droite pour revenir."];
/* Durée d'un plan, et de la vidéo entière (minutes) */
const VTAIL=2100,planMs=p=>p.v?Math.max(5000,p.v.split(/\s+/).length*350+VTAIL):7800,vidMin=l=>Math.max(1,Math.round(l.story.reduce((a,p)=>a+planMs(p),0)/60000));
/* « À ton avis ? » : ask:["Question",["A","B","C"],bonne] sur une scène ; la question passe avant, la scène donne la réponse. Sans points. */
function askHTML(a){return '<div class="kk">À ton avis ?</div><div class="askq">'+esc(a[0])+'</div>'+a[1].map((o,i)=>'<button class="asko" data-ask="'+i+'">'+esc(o)+'</button>').join("")+'<div class="askr" aria-live="polite">Devine, la suite te répond.</div>'}
function subHTML(t){let pos=0;return '<div class="sub">'+String(t||"").split(/(\s+)/).map(w=>{const st=pos;pos+=w.length;return /\S/.test(w)?'<span data-c="'+st+'">'+esc(w)+'</span>':w}).join("")+'</div>'}
function video(el,l,vid){
 const bars=[...el.querySelectorAll(".story .bars b")],pl=el.querySelector("#pl");
 let ticker=0,run=null,held=false;const st=el.querySelector(".story");vid.asked=vid.asked||{};
 const show=()=>{clearTimeout(vid.t);clearInterval(ticker);run=null;setScc(l.dir);const p=l.story[vid.i];vid.max=Math.max(vid.max||0,vid.i);if(vid.on)vid.end=false;
  pl.querySelectorAll(".pl").forEach(o=>{o.classList.remove("in");o.classList.toggle("bk",!!vid.bk);o.classList.add("out");setTimeout(()=>o.remove(),520)});
  const n=document.createElement("div"),q=vid.started&&p.ask&&!vid.asked[vid.i];n.className="pl in"+(vid.bk?" bk":"")+(q?" ask":p.y==="scene"?" scn":"");n.innerHTML=q?askHTML(p.ask):planHTML(p);pl.appendChild(n);vid.bk=false;
  bars.forEach((b,j)=>{b.style.transition="none";b.style.width=j<vid.i||vid.end&&j===vid.i?"100%":"0%"});st.classList.toggle("asking",!!q);
  if(q){n.querySelectorAll("[data-ask]").forEach(b=>b.onclick=()=>{if(vid.asked[vid.i])return;const ok=+b.dataset.ask===p.ask[2],i=vid.i;vid.asked[i]=true;
    n.querySelectorAll("[data-ask]").forEach((o,j)=>{o.disabled=true;if(j===p.ask[2])o.classList.add("okk",ok?"win":"see");else if(o===b)o.classList.add("ko")});
    n.querySelector(".askr").textContent=ok?"Bien vu ! Voyons pourquoi.":"Eh non ! Voyons pourquoi.";snd(ok?"ok":"tap");
    vid.t=setTimeout(()=>{if(vid.i===i&&el.isConnected&&n.isConnected){if(!vid.on){vid.on=true;musicStart(l.dir)}show();upd()}},1100)});return}
  const c=n.querySelector("[data-count]");if(c){const to=+c.dataset.count,t0=performance.now(),fmt=v=>v.toLocaleString("fr-FR");const f=t=>{const r=Math.min(1,(t-t0)/1400);c.textContent=(c.dataset.pre||"")+fmt(Math.round(to*(1-Math.pow(1-r,3))))+(c.dataset.suf||"");if(r<1&&c.isConnected)requestAnimationFrame(f)};requestAnimationFrame(f)}
  const words=[...n.querySelectorAll(".sub span")];
  const light=i=>words.forEach((w,j)=>w.classList.toggle("on",j<=i));
  if(!vid.on){light(words.length);return}
  const dur=planMs(p),b=bars[vid.i];
  /* go(déjà écoulé) : lance la scène, ou la reprend là où l'appui long l'a figée */
  const go=from=>{const t0=performance.now()-from;run={stop:()=>{clearTimeout(vid.t);clearInterval(ticker);const w=getComputedStyle(b).width;b.style.transition="none";b.style.width=w;const e=performance.now()-t0;return()=>go(e)}};
  void b.offsetWidth;b.style.transition="width "+(dur-from)+"ms linear";b.style.width="100%";
  if(words.length)ticker=setInterval(()=>light(Math.floor((performance.now()-t0-600)/(dur-VTAIL)*words.length)),110);
  vid.t=setTimeout(()=>{clearInterval(ticker);light(words.length);if(!vid.on)return;if(vid.i<l.story.length-1){vid.i++;show()}else fin()},dur-from)};go(0)};
 const fin=()=>{stopAll();vid.end=true;const b=bars[vid.i];b.style.transition="none";b.style.width="100%";pl.querySelectorAll(".pl.in .sub span").forEach(w=>w.classList.add("on"));upd();done()};
 const upd=()=>{const pp=el.querySelector("#pp");swapIn(pp,vid.on?ic("pause",16)+"Pause":ic("play",16)+(vid.end?"Revoir":"Lecture"))};
 const done=()=>{if(vid.seen)return;vid.seen=true;vidMark(l.id);const nx=el.querySelector("#nx"),vh=el.querySelector("#vh");if(nx){nx.disabled=false;nx.classList.add("win")}if(vh)vh.textContent="Vidéo terminée : la leçon est ouverte.";snd("ok")};
 vid.prev=()=>{if(vid.i>0){vid.i--;vid.end=false;vid.bk=true;show();upd()}};
 const start=()=>{vid.started=true;vid.on=true;const g=el.querySelector("#gv");if(g)g.remove();musicStart(l.dir);show();upd()};
 const stopAll=()=>{vid.on=false;clearTimeout(vid.t);clearInterval(ticker);musicStop()};
 vid.stop=stopAll;
 const g=el.querySelector("#gv");if(g)g.onclick=start;
 el.querySelector("#fw").onclick=()=>{if(!vid.started)return start();if(held){held=false;return}if(vid.i<l.story.length-1){vid.i++;show();upd()}else if(!vid.end)fin()};
 el.querySelector("#pv").onclick=()=>{if(!vid.started)return start();if(held){held=false;return}vid.prev()};
 el.querySelector("#pp").onclick=()=>{if(!vid.started)return start();if(vid.on){const b=bars[vid.i],w=getComputedStyle(b).width;stopAll();b.style.transition="none";b.style.width=w}else{if(vid.end){vid.i=0;vid.asked={}}vid.on=true;musicStart(l.dir);show()}upd()};
 el.querySelector("#vo").onclick=()=>{S.settings.music=!S.settings.music;SND.forced=S.settings.music;save();const vo=el.querySelector("#vo");if(vo._h===undefined)vo._h="";swapIn(vo,ic(S.settings.music?"sound":"mute",16)+(S.settings.music?"Musique":"Silence"));if(S.settings.music&&vid.on)musicStart(l.dir);else musicStop()};
 /* Appui long : la scène se fige tant que le doigt reste posé */
 el.querySelectorAll(".tz").forEach(z=>{let h=0,back=null;
  z.addEventListener("pointerdown",()=>{held=false;clearTimeout(h);h=setTimeout(()=>{if(vid.on&&run&&z.isConnected){held=true;back=[run,run.stop()];st.classList.add("held")}},260)});
  const up=()=>{clearTimeout(h);st.classList.remove("held");if(back){const [r,f]=back;back=null;if(vid.on&&run===r&&el.isConnected)f()}};
  ["pointerup","pointercancel","pointerleave"].forEach(n=>z.addEventListener(n,up));z.addEventListener("contextmenu",e=>e.preventDefault())});
 show();upd();
}
/* Vidéos : ton compagnon t'accompagne */
const _video=video;
video=function(el,l,vid){const st=el.querySelector(".story");if(st&&!st.querySelector(".vguide")){const g=document.createElement("div");g.className="vguide";g.innerHTML=avatarSVG(myAv(),46);st.appendChild(g)}
 _video(el,l,vid);const pl=el.querySelector("#pl");if(pl&&st){new MutationObserver(()=>{const g=st.querySelector(".vguide");if(g){g.classList.remove("hop");void g.offsetWidth;g.classList.add("hop")}}).observe(pl,{childList:true})}};
