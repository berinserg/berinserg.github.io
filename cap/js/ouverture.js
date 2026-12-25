/* Cap — Animation d’ouverture (logo B qui rejoint l’en-tête) */
(function(){var e=document.getElementById("splash");if(!e)return;var done=false,R=document.documentElement;R.classList.add("sp-on");
function end(){if(done)return;done=true;R.classList.remove("sp-on");if(e&&e.parentNode)e.parentNode.removeChild(e);e=null}
setTimeout(end,3200);
try{var q=function(s){return e.querySelector(s)},bg=q(".sp-bg"),lg=q(".sp-logo"),sh=q(".sp-sh"),hs=e.querySelectorAll(".sp-h");
if(!lg.animate){setTimeout(end,900);return}
var tp=q(".sp-top"),vl=document.querySelector(".veil"),cs=getComputedStyle(e),v=function(n){return cs.getPropertyValue(n).trim()},K=v("--k"),M=v("--m"),O=[+v("--o1"),+v("--o2"),+v("--o3")],V=getComputedStyle(vl||R).backgroundColor,k=function(c,o){return{backgroundColor:c,color:c,offset:o}};
var F="forwards",T=2200,io="cubic-bezier(.65,0,.35,1)";
if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){lg.style.opacity=1;hs[0].style.opacity=O[0];
 tp.animate([k(K,0),k(K,.5),k(V,1)],{duration:900,fill:F});
 e.animate([{opacity:1},{opacity:1,offset:.5},{opacity:0}],{duration:900,fill:F}).onfinish=end;return}
hs[0].animate([{opacity:0,transform:"scale(.7)"},{opacity:O[0],transform:"translate(8vmax,6vmax) scale(1)",offset:.4},{opacity:O[0],transform:"translate(13vmax,10vmax) scale(1.25)",offset:.6},{opacity:0,transform:"translate(18vmax,12vmax) scale(1.6)"}],{duration:T,fill:F,easing:"ease-in-out"});
hs[1].animate([{opacity:0,transform:"scale(.7)"},{opacity:O[1],transform:"translate(-8vmax,-6vmax) scale(1)",offset:.4},{opacity:O[1],transform:"translate(-12vmax,-12vmax) scale(1.2)",offset:.6},{opacity:0,transform:"translate(-16vmax,-16vmax) scale(1.5)"}],{duration:T,fill:F,easing:"ease-in-out"});
hs[2].animate([{opacity:0,transform:"scale(.5)"},{opacity:O[2],transform:"scale(1)",offset:.45},{opacity:O[2],offset:.6},{opacity:0,transform:"scale(1.8)"}],{duration:T,fill:F,easing:"ease-in-out"});
bg.animate([{opacity:1},{opacity:1,offset:.6},{opacity:0}],{duration:T,fill:F,easing:"cubic-bezier(.4,0,.2,1)"});
/* même mélange que le fond et le dégradé qui s'effacent en dessous : la zone de l'heure et la page gardent la même couleur */
var mx=function(a,x,y){return"color-mix(in srgb,"+x+" "+a*100+"%,"+y+")"};
tp.animate([k(K,0),k(M,.4)].concat([1,.8,.6,.4,.2,0].map(function(a){return k(mx(a,M,mx(a,K,V)),1-.4*a)})),{duration:T,fill:F,easing:"cubic-bezier(.4,0,.2,1)"});
tp.firstChild.animate([{opacity:1,color:K},{color:M,offset:.4},{opacity:1,offset:.6},{opacity:0,color:M}],{duration:T,fill:F,easing:"cubic-bezier(.4,0,.2,1)"});
var bl=lg.cloneNode(true),ez="cubic-bezier(.2,.8,.2,1)";bl.querySelectorAll("defs,g").forEach(function(n){n.remove()});bl.style.filter="blur(8px)";e.insertBefore(bl,lg);
bl.animate([{opacity:0,transform:"scale(.9)"},{opacity:.9,transform:"scale(.97)",offset:.35},{opacity:0,transform:"scale(1)"}],{duration:530,fill:"both",easing:ez}).onfinish=function(){bl.remove()};
lg.animate([{opacity:0,transform:"scale(.9)"},{opacity:0,transform:"scale(.94)",offset:.15},{opacity:1,transform:"scale(1)"}],{duration:530,fill:"both",easing:ez});
sh.animate([{transform:"rotate(18deg) translateX(-60px)"},{transform:"rotate(18deg) translateX(180px)"}],{duration:530,delay:530,fill:"both",easing:"ease-in-out"});
setTimeout(function(){if(!e)return;var m=document.querySelector(".brand .bl:not(.bell) svg"),r=m&&m.getBoundingClientRect();
 var vis=!!(r&&r.width);for(var z=m&&m.parentElement;vis&&z&&z.nodeType===1;z=z.parentElement){var cs=getComputedStyle(z);if(+cs.opacity<.1||cs.visibility==="hidden"||cs.display==="none")vis=false}
 if(!vis){lg.animate([{opacity:1,transform:"scale(1)"},{opacity:0,transform:"scale(1.15)"}],{duration:500,fill:F,easing:"ease-in"});setTimeout(end,1100);return}
 var L=lg.getBoundingClientRect(),dx=r.left+r.width/2-(L.left+L.width/2),dy=r.top+r.height/2-(L.top+L.height/2),s=r.height/L.height,c=getComputedStyle(m).color;
 lg.animate([{transform:"scale(1)",color:v("--b"),offset:0},{transform:"translate("+dx*.55+"px,"+dy*.45+"px) scale("+(1+s)/2+")",color:R.classList.contains("sp-jour")?v("--b"):c,offset:.6,easing:"cubic-bezier(.3,0,.2,1)"},{transform:"translate("+dx+"px,"+dy+"px) scale("+s+")",color:c,offset:1}],{duration:1000,fill:F,easing:io}).onfinish=function(){R.classList.remove("sp-on");lg.animate([{opacity:1},{opacity:0}],{duration:120,fill:F}).onfinish=end};
},1100);
}catch(x){end()}})();
