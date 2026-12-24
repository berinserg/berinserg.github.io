/* Cap — Glisser une tâche au doigt : à droite, faite ; à gauche, au lendemain */
(function(){var g=null,SEUIL=88;
function fin(){if(g&&g.f)g.f.remove();g=null}
function fond(){var r=g.r,f=document.createElement("div");f.className="glb";f.setAttribute("aria-hidden","true");f.style.cssText="top:"+r.offsetTop+"px;left:"+r.offsetLeft+"px;width:"+r.offsetWidth+"px;height:"+r.offsetHeight+"px";r.parentNode.insertBefore(f,r);g.f=f;r.classList.add("glr")}
function pose(x){var d=x>0,o=g.o;if(g.d!==d){g.d=d;g.f.className="glb "+(d?"dr":"ga");g.f.innerHTML="<span>"+(d?(o.ok?"À refaire":"Fait"):o.d>auj()?"Le lendemain":"Demain")+"</span>"}
 g.f.classList.toggle("pret",Math.abs(x)>=SEUIL);g.r.style.transform="translateX("+x.toFixed(1)+"px)"}
document.addEventListener("touchstart",function(e){if(g){if(g.lock)return;fin()}var t=e.touches[0],r=e.target.closest&&e.target.closest("#app .ro[data-k]");
 /* le bord gauche reste au geste « retour » de l'iPhone */
 if(!r||e.touches.length>1||t.clientX<20)return;var o=trouve(r.dataset.k);if(o)g={r:r,o:o,k:r.dataset.k,x:t.clientX,y:t.clientY,t:Date.now(),dx:0}},{passive:true});
document.addEventListener("touchmove",function(e){if(!g||g.end)return;var t=e.touches[0],x=t.clientX-g.x,y=t.clientY-g.y;
 if(!g.lock){if(Math.abs(y)>8&&Math.abs(y)>=Math.abs(x)){g=null;return}if(Math.abs(x)<10||Math.abs(x)<Math.abs(y)*1.3)return;g.lock=1;g.x+=x>0?10:-10;x=t.clientX-g.x;fond()}
 e.preventDefault();if(!g.r.isConnected){fin();return}
 /* une tâche déjà faite ne se reporte pas ; au-delà du seuil, ça résiste */
 if(x<0&&g.o.ok)x=x/6;var a=Math.abs(x);if(a>SEUIL)x=(x<0?-1:1)*(SEUIL+(a-SEUIL)*.45);g.dx=x;pose(x)},{passive:false});
function lache(e){if(!g||g.end)return;if(!g.lock){g=null;return}var s=g,r=s.r,x=s.dx,a=Math.abs(x),ok=e.type==="touchend"&&!(x<0&&s.o.ok)&&(a>=SEUIL||(a>36&&Date.now()-s.t<240)),part=ok&&x<0;s.end=1;
 if(e.cancelable)e.preventDefault();if(!r.isConnected){fin();return}
 var fait=false,suite=function(){if(fait)return;fait=true;r.classList.remove("glr","gle");r.style.transform="";fin();if(!ok)return;if(part)decale(s.k,1);else coche(s.k,r.isConnected&&r.querySelector(".cpk"))};
 r.classList.add("gle");void r.offsetWidth;r.style.transform=part?"translateX(-100%)":"translateX(0)";setTimeout(suite,matchMedia("(prefers-reduced-motion:reduce)").matches?0:220)}
document.addEventListener("touchend",lache,{passive:false});document.addEventListener("touchcancel",lache,{passive:false});
})();
