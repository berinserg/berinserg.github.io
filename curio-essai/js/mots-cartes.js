/* Curio · Mots en cartes : la carte du mot du jour qui se retourne, et le paquet de cartes pour réviser son carnet */
/* Deux faces : le mot devant, son sens derrière. d = {w, nat, def, ex, syn} */
const wordFaces=d=>'<div class="fcf fr"><div class="ww" style="font-size:'+Math.min(40,Math.floor(500/Math.max(8,d.w.length)))+'px">'+esc(d.w)+'</div><div class="mut">'+esc(d.nat||"")+'</div><span class="fch">Tu connais ? Touche la carte</span></div><div class="fcf bk"><b class="fcw">'+esc(d.w)+'</b><p class="wd">'+esc(d.def||"")+'</p>'+(d.ex?'<div class="wx">« '+esc(d.ex)+' »</div>':'')+((d.syn||[]).length?'<div class="fcs">'+d.syn.map(x=>'<span class="tag">'+esc(x)+'</span>').join("")+'</div>':'')+'</div>';
function wordCard(d,open){return '<div class="fc'+(open?" on":"")+'" role="button" tabindex="0" aria-label="'+esc(d.w)+', carte à retourner"><div class="fci">'+wordFaces(d)+'</div></div>'}
/* La face cachée ne doit pas être lue par VoiceOver */
function flipA11y(c){const on=c.classList.contains("on");c.querySelector(".fr").setAttribute("aria-hidden",on);c.querySelector(".bk").setAttribute("aria-hidden",!on)}
function flip(c,on){c.classList.toggle("on",on);flipA11y(c);snd("tap")}
/* Écran « mot du jour » d'une leçon : le bouton retourne d'abord la carte, puis passe aux exercices */
function wordStep(el,label){const c=el.querySelector(".fc"),nx=el.querySelector("#nx"),go=nx.onclick;let seen=c.classList.contains("on");
 const lab=()=>swapIn(nx,seen?label:ic("redo",18)+"Retourner la carte");lab();flipA11y(c);
 const tap=()=>{flip(c,!c.classList.contains("on"));if(!seen){seen=true;lab()}};
 c.onclick=tap;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();tap()}};
 nx.onclick=e=>{if(!seen){tap();hold(el);return}go.call(nx,e)}}
/* Paquet de cartes : à droite « Je savais », à gauche « À revoir ». Les mots les moins sûrs passent en premier (8 au plus). */
function openWordDeck(){
 let ws=Object.entries(S.words).sort((a,b)=>(b[1].ko-b[1].ok)-(a[1].ko-a[1].ok)).slice(0,8).map(([w,d])=>Object.assign({w},d));if(!ws.length)return;
 const el=document.createElement("div");el.className="lsn";document.body.appendChild(el);
 let i=0,ko=[],first=true,busy=false;const close=()=>{el.remove();render()};
 function draw(){
  const end=i>=ws.length,n=ws.length,ok=n-ko.length;
  el.innerHTML='<div class="lw"><div class="lh"><button class="x" id="cl" aria-label="Fermer">'+ic("x",18)+'</button><div class="stepper">'+ws.map((_,j)=>'<i class="'+(j<i?"on":"")+'"></i>').join("")+'</div></div>'+
   (end?'<div class="enter"><div class="card" style="text-align:center;margin-top:6vh"><div class="mut">Mes mots</div><div class="score'+(ok===n?" ok":"")+'">'+ok+' / '+n+'</div><p class="mut" style="font-size:15px">'+(ko.length?"Les mots à revoir reviendront en premier.":"Tu les connais tous.")+'</p></div>'+(ko.length?'<button class="pbtn" id="ag">Revoir '+(ko.length>1?"ces "+ko.length+" mots":"ce mot")+'</button><button class="fromb" id="dn">Terminer</button>':'<button class="pbtn" id="dn">Terminer</button>')+'</div>':
   '<div class="eyb">Carte '+(i+1)+' sur '+n+'</div><div class="dk">'+[2,1].filter(k=>i+k<n).map(k=>'<div class="dkb b'+k+'" aria-hidden="true"></div>').join("")+'<div class="dkc"><span class="dkt no">À revoir</span><span class="dkt ye">Je savais</span>'+wordCard(ws[i])+'</div></div><div class="duo dkd"><button class="fromb" data-k="0">À revoir</button><button class="pbtn" data-k="1">Je savais</button></div>')+'</div>';
  el.querySelector("#cl").onclick=close;
  if(end){el.querySelector("#dn").onclick=close;const ag=el.querySelector("#ag");if(ag)ag.onclick=()=>{ws=ko;ko=[];i=0;first=false;draw()};return}
  const top=el.querySelector(".dkc"),c=top.querySelector(".fc");flipA11y(c);
  const put=(x,ms)=>{top.style.transition=ms?"transform "+ms+"ms "+IOSC+",opacity "+ms+"ms":"none";top.style.transform="translateX("+x+"px) rotate("+(x/22).toFixed(2)+"deg)";top.style.setProperty("--y",Math.max(0,Math.min(1,x/90)));top.style.setProperty("--n",Math.max(0,Math.min(1,-x/90)))};
  const out=know=>{if(busy)return;busy=true;const w=ws[i];if(first){markWord({word:w.w},know);save()}if(!know)ko.push(w);snd(know?"ok":"tap");
   el.querySelector(".dk").classList.add("nx");const ms=calmFx()?0:280;put((know?1:-1)*(innerWidth+80),ms||1);setTimeout(()=>{i++;busy=false;if(el.isConnected)draw()},ms)};
  let g=null,moved=false;
  top.onpointerdown=e=>{if(busy||!e.isPrimary)return;g={x:e.clientX,y:e.clientY,t:e.timeStamp,dx:0};moved=false};
  top.onpointermove=e=>{if(!g)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!moved){if(Math.abs(dx)<9||Math.abs(dx)<Math.abs(dy))return;moved=true;try{top.setPointerCapture(e.pointerId)}catch(x){}}g.dx=dx;put(dx,0)};
  top.onpointerup=e=>{const q=g;g=null;if(!q||!moved)return;const fast=Math.abs(q.dx)>40&&e.timeStamp-q.t<260;if(Math.abs(q.dx)>110||fast)out(q.dx>0);else put(0,280)};
  top.onpointercancel=()=>{if(g&&moved)put(0,280);g=null};
  const tap=()=>{if(moved){moved=false;return}if(!busy)flip(c,!c.classList.contains("on"))};
  c.onclick=tap;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();moved=false;tap()}};
  el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>out(b.dataset.k==="1"))}
 draw()}
