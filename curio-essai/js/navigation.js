/* Curio · Coquille de l'app : en-tête, onglets, rendu (render), balayage entre onglets */
let tab="today",dir=0,rg=null;
const TABS=[["today","Aujourd'hui","home"],["path","Parcours","route"],["progress","Mon savoir","book"],["settings","Réglages","sliders"]];
function shell(){
 applyTheme();
 if(!S.onboarded&&!BAD){obStart(false);return}
 document.body.classList.remove("obm");
 root.innerHTML='<div class="veil" aria-hidden="true"></div><header class="brand"><div class="bl" aria-hidden="true">'+BMONO+'</div><div><div class="bn">Curio</div></div><button class="bl bell" id="me" aria-label="Notifications"></button></header><nav class="tabs" id="tb"><i class="tpill" aria-hidden="true"></i>'+TABS.map((t,j)=>'<button data-tab="'+t[0]+'" aria-label="'+t[1]+'">'+ic(t[2],22)+'<span class="tl">'+t[1]+'</span></button>').join("")+'</nav><div id="app"></div>';
 root.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>go(b.dataset.tab));
 $("#me").onclick=()=>nfOpen();
 root.querySelectorAll(".brand .bl:not(.bell),.brand .bn").forEach(e=>e.onclick=goHome);
 render();
}
function go(t){const a=TABS.findIndex(x=>x[0]===tab),b=TABS.findIndex(x=>x[0]===t);if(t==="settings"&&tab==="settings")rg=null;dir=b>a?1:b<a?-1:0;const ch=a!==b;tab=t;render(true);if(ch)window.scrollTo(0,0)}
function goHome(){rg=null;if(tab==="today")window.scrollTo({top:0,behavior:"smooth"});else go("today")}
function render(anim){
 if((!S.onboarded&&!BAD)||!$("#app")){shell();return}
 applyTheme();checkStreak();
 root.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));
 $("#tb").style.setProperty("--ti",TABS.findIndex(x=>x[0]===tab));
 bellUpd();
 const ap=$("#app");ap.innerHTML=BAD?badH()+(tab==="settings"?vSettings():""):(tab==="today"?svfH():"")+{today:vToday,path:vPath,progress:vProgress,settings:vSettings}[tab]();
 if(anim){ap.className="";void ap.offsetWidth;ap.className=dir>0?"enter r":dir<0?"enter l":"enter";dir=0}
 bind();
 flushRank();
}
/* Glisser entre les onglets (comme MonBudget) */
let tx=0,ty=0;
document.addEventListener("touchstart",e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
document.addEventListener("touchend",e=>{if(!S.onboarded||ob||$(".lsn")||$(".sheet:not(.fx-out)"))return;const t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;if(Math.abs(dx)<60||Math.abs(dy)>45||Math.abs(dx)<Math.abs(dy)*2)return;if(e.target.closest&&e.target.closest("input,textarea,.chips"))return;if(tab==="settings"&&rg&&dx>0){rgo(null);return}const i=TABS.findIndex(x=>x[0]===tab)+(dx<0?1:-1);if(i>=0&&i<TABS.length)go(TABS[i][0])},{passive:true});
["gesturestart","gesturechange","gestureend"].forEach(n=>document.addEventListener(n,e=>e.preventDefault(),{passive:false}));
document.addEventListener("touchmove",e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
