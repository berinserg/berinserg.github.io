/* Curio · Socle Berinserg : fond figé sous les feuilles, glisser à gauche pour effacer une notif */
/* Socle Berinserg : fond figé sous les feuilles + centre de notifications façon iPhone (glisser à gauche pour effacer) */
(function(){
var sx=0,sy=0,lx=0,ly=0,inS=null,sw=null;
function scr(el,hx,stop){for(;el&&el.nodeType===1&&el!==document.body;el=el.parentElement){var cs=getComputedStyle(el),o=hx?cs.overflowX:cs.overflowY;if((o==="auto"||o==="scroll")&&(hx?el.scrollWidth>el.clientWidth+1:el.scrollHeight>el.clientHeight+1))return el;if(el===stop)break}return null}
document.addEventListener("touchstart",function(e){if(e.touches.length>1)return;var t=e.touches[0],g=e.target;sx=lx=t.clientX;sy=ly=t.clientY;sw=null;
 inS=document.querySelector(".sheet:not(.fx-out)")?((g.closest&&g.closest(".sheet"))||"out"):null;
 var it=inS&&g.closest&&g.closest(".nfi");if(it&&!g.closest("input,select,textarea"))sw={it:it,dx:0,lock:0,t:Date.now()}},{passive:true});
document.addEventListener("touchmove",function(e){if(!inS||e.touches.length>1)return;var t=e.touches[0],dx=t.clientX-lx,dy=t.clientY-ly,ax=t.clientX-sx,ay=t.clientY-sy;lx=t.clientX;ly=t.clientY;
 if(sw&&!sw.lock){if(Math.abs(ax)>8&&Math.abs(ax)>Math.abs(ay)*1.2){sw.lock=1;sw.it.style.transition="none"}else if(Math.abs(ay)>8)sw=null}
 if(sw&&sw.lock){e.preventDefault();sw.dx=ax<0?ax:ax/4;sw.it.style.transform="translateX("+sw.dx+"px)";sw.it.style.opacity=String(Math.max(.3,1+Math.min(0,sw.dx)/280));return}
 if(inS==="out"){e.preventDefault();return}
 var g=e.target;if(g.closest&&g.closest("input[type=range]"))return;
 var hx=Math.abs(ax)>Math.abs(ay),el=scr(g,hx,inS);
 if(rb){e.preventDefault();rbMove(dy);return}
 if(!el){e.preventDefault();if(!hx&&!e.defaultPrevented)rbStart(g,null,dy);return}
 if(hx?((dx>0&&el.scrollLeft<=0)||(dx<0&&el.scrollLeft+el.clientWidth>=el.scrollWidth-1)):((dy>0&&el.scrollTop<=0)||(dy<0&&el.scrollTop+el.clientHeight>=el.scrollHeight-1))){e.preventDefault();if(!hx)rbStart(g,el,dy)}},{passive:false});
/* Rebond élastique dans les fenêtres : on tire au-delà du bord, ça résiste puis revient en douceur */
var rb=null;
function rbStart(g,el,dy){if(!dy||window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;var t=el||(g.closest&&(g.closest(".sheet>.card")||g.closest(".sheet>*")));if(!t||t.classList.contains("sheet"))return;
 rb={t:t,off:0,sg:dy>0?1:-1,h:Math.max(240,t.clientHeight)};t.style.transition="none";rbMove(dy)}
function rbMove(dy){var r=rb;r.off+=dy;if(r.off*r.sg<=0){r.t.style.translate="";rb=null;return}
 var x=Math.abs(r.off),v=(1-1/(x*.55/r.h+1))*r.h*.5;r.t.style.translate="0 "+(r.sg*v).toFixed(1)+"px"}
function rbEnd(){var r=rb;rb=null;if(!r)return;var t=r.t;t.style.transition="translate .5s cubic-bezier(.22,.9,.24,1)";t.style.translate="0 0";
 setTimeout(function(){if(t.style.translate==="0 0"||t.style.translate==="0px 0px"||t.style.translate==="0px"){t.style.translate="";t.style.transition=""}},520)}
document.addEventListener("touchend",rbEnd,{passive:true});document.addEventListener("touchcancel",rbEnd,{passive:true});
function swEnd(){var s=sw;sw=null;if(!s||!s.lock)return;var it=s.it,fast=s.dx<-40&&Date.now()-s.t<260;it.style.transition="transform .22s cubic-bezier(.2,.8,.2,1),opacity .22s";
 if(s.dx<-100||fast){it.style.transform="translateX(-115%)";it.style.opacity="0";
  setTimeout(function(){var h=it.offsetHeight;it.style.overflow="hidden";it.style.height=h+"px";void it.offsetHeight;it.style.transition="height .2s ease,margin .2s ease,padding .2s ease";it.style.height="0";it.style.marginBottom="0";it.style.paddingTop="0";it.style.paddingBottom="0";
   setTimeout(function(){var b=it.querySelector("[data-nf=del],.nfd");if(b)b.click()},200)},200)}
 else{it.style.transform="";it.style.opacity=""}}
document.addEventListener("touchend",swEnd,{passive:true});document.addEventListener("touchcancel",swEnd,{passive:true});
})();
/* Focus Berinserg (déc. 2026) : fenêtres qui sortent en douceur, sections qui s'ouvrent et se ferment en fondu */
(function(){
var OV=".sheet,.cel,.lsn,.reveal";
function isOv(n){return n.nodeType===1&&n.matches&&n.matches(OV)&&!n.classList.contains("fx-out")}
function sig(n){return String(n.className).replace(/\bfx-\S+/g,"").replace(/\s+/g," ").trim()}
/* Mémorise la position de défilement pour que la fenêtre qui disparaît ne saute pas en haut */
document.addEventListener("scroll",function(e){var t=e.target;if(t&&t.nodeType===1)t._fxs=t.scrollTop},true);
function ghost(r){r.classList.add("fx-out");r.setAttribute("aria-hidden","true");r.inert=true;
 var ids=r.querySelectorAll("[id]");for(var i=0;i<ids.length;i++)ids[i].removeAttribute("id");r.removeAttribute("id");
 document.body.appendChild(r);
 var all=[r].concat(Array.prototype.slice.call(r.querySelectorAll("*")));all.forEach(function(x){if(x._fxs)x.scrollTop=x._fxs});
 setTimeout(function(){if(r.parentNode)r.parentNode.removeChild(r)},280)}
new MutationObserver(function(ms){var rem=[],add=[];
 ms.forEach(function(m){m.removedNodes.forEach(function(n){if(isOv(n))rem.push(n)});m.addedNodes.forEach(function(n){if(isOv(n))add.push(n)})});
 add.forEach(function(a){if(!a.isConnected)return;for(var i=0;i<rem.length;i++)if(sig(rem[i])===sig(a)){rem.splice(i,1);a.classList.add("fx-keep");return}});
 rem.forEach(function(r){if(r.isConnected||!document.body)return;
  var s=sig(r),same=Array.prototype.some.call(document.querySelectorAll(OV),function(x){return !x.classList.contains("fx-out")&&sig(x)===s});
  if(!same)ghost(r)})
}).observe(document.documentElement,{childList:true,subtree:true});
/* Les cartes ne rejouent leur animation d'arrivée qu'au changement d'onglet, pas à chaque mise à jour de l'écran */
document.addEventListener("animationend",function(e){var t=e.target;if(t&&t.classList&&t.classList.contains("enter")&&(e.animationName==="fxTr"||e.animationName==="fxTl"||e.animationName==="fin"))setTimeout(function(){t.classList.remove("enter","r","l")},400)});
/* Sections repliables : ouverture en fondu, fermeture en fondu avant de se replier */
document.addEventListener("click",function(e){if(e.defaultPrevented)return;var t=e.target,s=t.closest&&t.closest("summary");if(!s)return;
 var d=s.parentElement;if(!d||d.tagName!=="DETAILS")return;var c=t.closest("input,select,textarea,button,a,label");if(c&&s.contains(c))return;
 if(d.open){e.preventDefault();if(d._fxc)return;d.classList.remove("fx-op");d.classList.add("fx-cl");d._fxc=setTimeout(function(){d._fxc=0;d.classList.remove("fx-cl");d.open=false},170)}
 else{d.classList.add("fx-op");clearTimeout(d._fxo);d._fxo=setTimeout(function(){d.classList.remove("fx-op")},360)}
},true);
})();
