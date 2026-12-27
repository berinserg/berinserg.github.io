/* Curio · Balayer vers la droite pour revenir à l'écran précédent (geste iPhone), utilisé par openLesson */
/* o.can() : un écran avant celui-ci ? · o.back() : l'affiche dans el · o.undo() : rétablit l'état si on relâche trop tôt
   o.vid() : pendant la vidéo, {pl, prev} (prev absent sur la première scène) ; sinon null */
/* Courbe des écrans iOS : départ franc, arrivée très douce */
const IOSC="cubic-bezier(.32,.72,0,1)",calmFx=()=>!!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches);
/* Écran suivant : il arrive de la droite, l'ancien recule un peu dessous (transition iPhone). draw() dessine le nouvel écran dans el */
function pushNext(el,draw){
 if(calmFx()||el._psh){draw();return}
 el._psh=1;
 const y=el.scrollTop,s=document.createElement("div"),b=document.createElement("div");
 s.className=el.className+" swu";s.setAttribute("style",el.getAttribute("style")||"");b.className="swi";
 el.querySelectorAll(".enter").forEach(x=>x.classList.remove("enter","r","l"));
 b.append(...el.childNodes);s.appendChild(b);document.body.insertBefore(s,el);b.scrollTop=y;
 draw();el.querySelectorAll(".enter").forEach(x=>x.classList.remove("enter","r","l"));
 const k={duration:480,easing:IOSC,fill:"both"};el.classList.add("swp");el.style.animation="none"; /* sinon l'ouverture de la leçon se rejoue */
 const a=el.animate([{translate:"100%"},{translate:"0px"}],k);
 b.animate([{translate:"0px",opacity:1},{translate:"-28%",opacity:.55}],k);
 const end=()=>{a.cancel();el.classList.remove("swp");s.className="fx-out";s.remove();el._psh=0};
 setTimeout(end,490);
}
function swipeBack(el,o){
 let g=null,busy=false;
 const still=r=>r.querySelectorAll(".enter").forEach(x=>x.classList.remove("enter","r","l"));
 const slide=(n,v,ms)=>{n.style.transition=ms?"translate "+ms+"ms "+IOSC+",opacity "+ms+"ms "+IOSC:"none";n.style.translate=v};
 const soft=(dx,w)=>(1-1/(Math.max(0,dx)*.55/w+1))*w*.35;
 /* L'écran actuel passe sur une feuille à part, le précédent se dessine dessous */
 function lift(){
  const y=el.scrollTop,s=document.createElement("div"),b=document.createElement("div");
  s.className=el.className+" swg";s.setAttribute("style",el.getAttribute("style")||"");b.className="swi";
  still(el);b.append(...el.childNodes);s.appendChild(b);document.body.appendChild(s);b.scrollTop=y;
  g.s=s;g.b=b;g.y=y;o.back();still(el);g.u=el.querySelector(".lw");
 }
 function place(dx,ms){const w=g.w,p=Math.min(1,Math.max(0,dx/w));
  slide(g.s,Math.max(0,dx)+"px",ms);if(g.u){slide(g.u,(-28*(1-p))+"%",ms);g.u.style.opacity=(.55+.45*p).toFixed(3)}
  g.s.style.setProperty("--sd",(.12*(1-p)).toFixed(3))}
 /* o.out() : premier écran, le balayage referme (o.close) en ramenant la carte à sa place ; o.no : zone où le geste ne part pas */
 function move(e){
  if(!g||e.touches.length>1)return;const t=e.touches[0],ax=t.clientX-g.x,ay=t.clientY-g.y0;
  if(!g.lock){
   if(Math.abs(ay)>10&&Math.abs(ay)>=Math.abs(ax)||ax<-10){stop();return}
   if(ax<9||ax<Math.abs(ay)*1.3)return;
   g.lock=1;g.x=t.clientX;g.w=el.clientWidth||innerWidth;
   const v=o.vid();
   if(o.out&&!(v&&v.prev)&&!o.can()&&o.out()){g.z=1;zoomGrab(el)}
   else if(v&&(v.prev||!o.can())){g.v=v;g.n=v.pl}
   else if(o.can())lift();
   else g.n=el.querySelector(".lw")}
  e.preventDefault();
  const now=e.timeStamp,x=t.clientX;if(now>g.lt){g.sp=.6*(x-g.lx)/(now-g.lt)+.4*g.sp;g.lx=x;g.lt=now}
  g.dx=x-g.x;
  if(g.z)zoomDrag(el,g.dx,ay);
  else if(g.s)place(g.dx,0);
  else if(g.n)slide(g.n,(g.v&&g.v.prev?Math.max(0,g.dx):soft(g.dx,g.w))+"px",0)}
 function stop(){if(!g)return;const t=g.t;["touchmove","touchend","touchcancel"].forEach((n,i)=>t.removeEventListener(n,i?end:move));if(!g.lock)g=null}
 function end(e){
  if(!g)return;stop();if(!g)return;
  const q=g,ok=e.type==="touchend"&&(q.dx>q.w*.35||q.sp>.35&&q.dx>24)&&q.sp>-.2,left=ok?1-Math.min(1,q.dx/(q.w||1)):Math.min(1,q.dx/(q.w||1)),ms=calmFx()?0:Math.round(ok?300+180*left:340+100*left);
  if(q.z){g=null;if(ok)o.close();else zoomBack(el);return}
  if(!q.s){g=null;if(!q.n)return;
   if(q.v&&q.v.prev&&ok){slide(q.n,q.w+"px",ms);q.v.prev()}
   else{slide(q.n,"0px",ms);setTimeout(()=>{q.n.style.translate="";q.n.style.transition=""},ms+20)}
   return}
  busy=true;place(ok?q.w+30:0,ms);
  setTimeout(()=>{
   if(!ok&&el.isConnected){el.replaceChildren(...q.b.childNodes);el.scrollTop=q.y;o.undo()}
   else if(q.u){q.u.style.translate="";q.u.style.opacity="";q.u.style.transition=""}
   q.s.className="fx-out";q.s.remove();g=null;busy=false},ms+20)}
 el.addEventListener("touchstart",e=>{
  if(busy||el._psh||el._zi||el._zx||e.touches.length>1){if(g&&!g.lock)stop();return}
  if(g||e.target.closest("input,textarea,select"+(o.no?","+o.no:"")))return;
  const t=e.touches[0];
  /* Dans Safari (hors écran d'accueil), le tout bord de l'écran appartient au navigateur : on le garde pour la leçon */
  if(t.clientX<16&&!navigator.standalone&&e.cancelable)e.preventDefault();
  g={t:e.target,x:t.clientX,y0:t.clientY,lx:t.clientX,lt:e.timeStamp,sp:0,dx:0,lock:0};
  /* Écoute posée sur l'élément touché : le geste continue même quand l'écran change de feuille */
  g.t.addEventListener("touchmove",move,{passive:false});g.t.addEventListener("touchend",end);g.t.addEventListener("touchcancel",end)},{passive:false});
}
