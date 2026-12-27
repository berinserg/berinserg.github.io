/* Curio · Cartes qui s'agrandissent depuis leur place et y retournent (bouton ou balayage), avec l'écran d'accueil qui recule et se floute derrière */
/* find() renvoie l'élément touché ; il est rappelé à la fermeture, car l'écran a été redessiné entre-temps.
   el : une leçon (.lsn) entière, ou une fenêtre .cardview (dans ce cas seule la carte .hc.big voyage). */
const ZIN=540,ZOUT=430,ZBACK=.95;
const zmApp=()=>document.getElementById("app");
/* Élément d'une leçon sur l'écran : sa grande carte, sa ligne ou sa petite carte de collection */
const zmLesson=(id,mode)=>()=>{const b=root.querySelector('[data-act][data-id="'+id+'"]');return b?b.closest(".hero")||b:mode==="daily"?root.querySelector(".hero"):root.querySelector('[data-card="'+id+'"]')};
const zmTr=(n,ms,props,wait)=>{n.style.transition=ms?props.map(p=>p+" "+ms+"ms "+IOSC+" "+(wait||0)+"ms").join():"none"};
/* L'écran derrière : v = son échelle, null = état normal */
function zmDepth(v,ms){const a=zmApp();if(!a)return;clearTimeout(a._zt);
 if(v==null&&!ms){a.style.scale=a.style.transition=a.style.transformOrigin="";return}
 if(!a.style.scale)a.style.transformOrigin="50% "+Math.round(innerHeight/2-a.getBoundingClientRect().top)+"px";
 zmTr(a,ms,["scale"]);a.style.scale=v==null?"1":String(v);
 if(v==null)a._zt=setTimeout(()=>{a.style.scale=a.style.transition=a.style.transformOrigin=""},ms+20)}
function zmSpot(find){let n=null;try{n=find&&find()}catch(e){}if(!n||!n.isConnected)return null;
 const a=zmApp(),s=a&&a.style.scale,t=a&&a.style.transition;if(a){a.style.transition="none";a.style.scale="none"}
 const r=n.getBoundingClientRect(),c=getComputedStyle(n),m=n.classList.contains("lrow")?12:0;if(a){a.style.scale=s;void a.offsetWidth;a.style.transition=t}
 return !r.width||r.bottom<60||r.top>innerHeight-60?null:{n,m,x:r.left-m,y:r.top,w:r.width+2*m,h:r.height,rad:Math.max(14,parseFloat(c.borderTopLeftRadius)||0)}}
/* Copie de l'élément touché, posée sur ce qui grandit, qui se fond dans le contenu */
function zmCopy(host,t,k,top){const w=document.createElement("div"),c=t.n.cloneNode(true);w.className="zmc";w.setAttribute("aria-hidden","true");
 c.removeAttribute("id");c.querySelectorAll("[id]").forEach(x=>{if(!x.closest("defs"))x.removeAttribute("id")});
 c.style.visibility="";c.style.margin="0";c.style.width=t.w-2*t.m+"px";c.style.height=t.h+"px";c.style.boxSizing="border-box";c.style.transformOrigin="0 0";c.style.transform="translate("+t.m/k+"px) scale("+1/k+")";
 w.style.top=top+"px";w.style.height=t.h/k+"px";w.appendChild(c);host.appendChild(w);return w}
function zmVeil(el,on){if(!el._zv){const v=el._zv=document.createElement("div");v.className="zmv"+(el._zc?" c":"");v.style.opacity=on?1:0;el.before(v)}return el._zv}
const zmSide=el=>[...el.querySelectorAll(".cv-hint,.cv-stage .shpill,.cv-info")];
/* Position : t = à la place de la carte, null = ouvert en entier */
function zmPut(el,t,ms){
 const c=el._zc;
 if(c){zmTr(c,ms,["translate","scale"]);
  if(t){const o=c.style.translate,s=c.style.scale,q=c.style.transition;c.style.transition="none";c.style.translate=c.style.scale="none";const r=c.getBoundingClientRect();c.style.translate=o;c.style.scale=s;void c.offsetWidth;c.style.transition=q;
   c.style.translate=(t.x+t.w/2-r.left-r.width/2)+"px "+(t.y+t.h/2-r.top-r.height/2)+"px";c.style.scale=t.w/c.offsetWidth}
  else{c.style.translate="0px 0px";c.style.scale="1"}
  zmSide(el).forEach(n=>{zmTr(n,ms&&(t?200:340),["opacity","translate"],t||!ms?0:120);n.style.opacity=t?0:1;n.style.translate=t?"0 16px":"0 0"});return}
 zmTr(el,ms,["translate","scale","clip-path"]);
 if(t){const k=t.w/el.offsetWidth;el.style.translate=t.x+"px "+t.y+"px";el.style.scale=k;el.style.clipPath="inset(0 0 "+Math.max(0,el.offsetHeight-t.h/k)+"px 0 round "+t.rad/k+"px)"}
 else{el.style.translate="0px 0px";el.style.scale="1";el.style.clipPath="inset(0 0 0px 0 round "+(ms?36:0)+"px)"}}
/* Retour à l'état normal une fois ouvert : plus aucun style en trop */
function zmRest(el){const c=el._zc;el.classList.remove("zmd");el._zi=0;
 [c||el].concat(c?zmSide(el):[]).forEach(n=>{n.style.translate=n.style.scale=n.style.clipPath=n.style.transition=n.style.opacity=""});
 const lw=!c&&el.querySelector(".lw");if(lw)lw.style.opacity=lw.style.transition="";
 el.querySelectorAll(".zmc").forEach(n=>n.remove());
 if(el._zh){el._zh.style.visibility="";el._zh=null}
 if(!c){if(el._zv){el._zv.remove();el._zv=null}zmDepth(null)}}
/* Le texte de la leçon attend que celui de la carte soit parti (et inversement) : jamais deux textes l'un sur l'autre */
function zmText(el,v,ms,wait){const n=!el._zc&&el.querySelector(".lw");if(n){zmTr(n,ms,["opacity"],wait);n.style.opacity=v}}
const zmHide=(el,t)=>{el._zh=t.n;t.n.style.visibility="hidden"};
function zoomIn(el,find){
 el._zf=find;el._zc=el.classList.contains("cardview")?el.querySelector(".hc.big"):null;if(calmFx())return;
 const t=zmSpot(find);if(!t)return;
 const c=el._zc;el.classList.add("zm","zmd");el._zi=1;zmVeil(el);zmPut(el,t,0);
 const w=c?zmCopy(c,t,t.w/c.offsetWidth,0):zmCopy(el,t,t.w/el.offsetWidth,el.scrollTop);el.style.setProperty("--zy",el.scrollTop+"px");
 zmText(el,0,0);zmHide(el,t);void el.offsetWidth;
 zmPut(el,null,ZIN);zmTr(w,c?300:190,["opacity"],c?40:0);w.style.opacity=0;zmText(el,1,340,80);zmTr(el._zv,ZIN,["opacity"]);el._zv.style.opacity=1;zmDepth(ZBACK,ZIN);
 el._zt=setTimeout(()=>zmRest(el),ZIN+20)}
/* after() redessine l'écran avant le retour : la carte se range dans l'écran à jour */
function zoomOut(el,after){
 if(el._zx||el._zi)return;
 if(calmFx()||!el._zf){el.remove();if(after)after();return}
 const drag=el._zg;
 el._zx=1;el.inert=true;el.classList.add("zm","zmd","zmg");if(after)after();
 const t=zmSpot(el._zf),c=el._zc,v=zmVeil(el,1);
 if(!drag){el.style.setProperty("--zy",el.scrollTop+"px");zmPut(el,null,0);if(!c)el.style.clipPath="inset(0 0 0px 0 round 36px)";zmDepth(ZBACK)}
 void el.offsetWidth;
 if(t){const w=c?zmCopy(c,t,t.w/c.offsetWidth,0):zmCopy(el,t,t.w/el.offsetWidth,el.scrollTop);w.style.opacity=0;zmHide(el,t);void w.offsetWidth;zmPut(el,t,ZOUT);zmText(el,0,120);zmTr(w,220,["opacity"],25);w.style.opacity=1}
 else{/* Sa place n'est plus à l'écran : simple sortie en fondu */
  const n=c||el;zmTr(n,ZOUT,["translate","scale","opacity"]);n.style.opacity=0;if(drag)n.style.translate="100vw 0px";else n.style.scale=".94";if(c)zmSide(el).forEach(x=>{zmTr(x,140,["opacity"]);x.style.opacity=0})}
 zmTr(v,ZOUT,["opacity"]);v.style.opacity=0;zmDepth(null,ZOUT);
 setTimeout(()=>{if(el._zh)el._zh.style.visibility="";v.remove();el.className="fx-out";el.remove()},ZOUT+10)}
/* Fermeture sans retour (on part vers un autre écran) */
function zoomDrop(el){clearTimeout(el._zt);const v=el._zv;if(el._zi)zmRest(el);if(v){zmTr(v,220,["opacity"]);v.style.opacity=0;setTimeout(()=>v.remove(),240)}zmDepth(null);el.remove()}
/* Balayage : l'écran suit le doigt et rétrécit (appelé par swipeBack). L'écran derrière reste immobile pendant le geste : son flou n'est pas recalculé à chaque image */
function zoomGrab(el){if(calmFx())return;el._zg=1;el.classList.add("zm","zmd");el.style.setProperty("--zy",el.scrollTop+"px");zmVeil(el,1)}
function zoomDrag(el,dx,dy){if(calmFx())return;const c=el._zc,n=c||el,W=innerWidth,p=Math.min(1,Math.max(0,dx)/W),k=1-.3*p;
 n.style.transition="none";n.style.scale=k;
 if(c){c.style.translate=dx*.9+"px "+dy*.4*Math.min(1,p*4)+"px";zmSide(el).forEach(x=>{x.style.transition="none";x.style.opacity=Math.max(0,1-p*3)})}
 else{el.style.translate=Math.max(0,dx)*.85+"px "+(el.offsetHeight*(1-k)/2+dy*.3*Math.min(1,p*4))+"px";el.style.clipPath="inset(0 0 0px 0 round 36px)"}
 const v=zmVeil(el,1);v.style.transition="none";v.style.opacity=1-.55*p;if(!zmApp().style.scale)zmDepth(ZBACK)}
function zoomBack(el){el._zg=0;if(calmFx())return;el._zi=1;zmPut(el,null,ZOUT);const v=zmVeil(el,1);zmTr(v,ZOUT,["opacity"]);v.style.opacity=1;zmDepth(ZBACK,ZOUT);el._zt=setTimeout(()=>zmRest(el),ZOUT+20)}
