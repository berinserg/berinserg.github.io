/* Curio · Couleur d'accent et thème clair/sombre */
/* ---------- Couleur d'accent (reste dans la palette Berinserg) ---------- */
const ACC={
 lavande:{n:"Lavande",c:"#6a70c4",l:{"--bar1":"#9aa0e6","--soft":"rgba(154,160,230,.20)","--glow":"rgba(106,112,196,.30)","--g1":"#c8c4fa","--g4":"#c6c2f8","--cardb":"rgba(190,195,240,.55)"},d:{"--bar1":"#6a70c4","--soft":"rgba(190,195,240,.16)","--glow":"rgba(190,195,240,.22)","--g1":"#352d7c","--g4":"#302977","--cardb":"rgba(255,255,255,.18)"}},
 nuit:{n:"Bleu nuit",c:"#3f5fa8",l:{"--bar1":"#7f9ad8","--soft":"rgba(127,154,216,.20)","--glow":"rgba(63,95,168,.28)","--g1":"#d3def4","--g4":"#cbd8f1","--cardb":"rgba(170,190,235,.55)"},d:{"--bar1":"#5f7fc8","--soft":"rgba(140,170,235,.16)","--glow":"rgba(140,170,235,.22)","--g1":"#1b2a4a","--g4":"#15223e","--cardb":"rgba(255,255,255,.18)"}},
 sauge:{n:"Sauge",c:"#4f8a6e",l:{"--bar1":"#8fbfa6","--soft":"rgba(143,191,166,.22)","--glow":"rgba(79,138,110,.26)","--g1":"#d6eadf","--g4":"#cfe5d8","--cardb":"rgba(170,210,190,.55)"},d:{"--bar1":"#5f9f80","--soft":"rgba(143,191,166,.16)","--glow":"rgba(143,191,166,.2)","--g1":"#1b3229","--g4":"#162a22","--cardb":"rgba(255,255,255,.18)"}},
 rose:{n:"Rose poudré",c:"#b5607e",l:{"--bar1":"#e0a3b9","--soft":"rgba(224,163,185,.22)","--glow":"rgba(181,96,126,.26)","--g1":"#f3dbe4","--g4":"#efd2dd","--cardb":"rgba(230,185,200,.55)"},d:{"--bar1":"#c27a95","--soft":"rgba(224,163,185,.16)","--glow":"rgba(224,163,185,.2)","--g1":"#3a1f2c","--g4":"#301a25","--cardb":"rgba(255,255,255,.18)"}}};
const isDark=()=>{const t=S.settings.theme;return t==="dark"||(t==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)};
function applyAccent(){const a=ACC[S.settings.accent]||ACC.lavande,v=isDark()?a.d:a.l,r=document.documentElement;Object.entries(v).forEach(([k,x])=>r.style.setProperty(k,x));r.style.setProperty("--acc",a.c)}
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>applyAccent())}catch(e){};
function applyTheme(){const t=S.settings.theme;if(t==="auto")document.documentElement.removeAttribute("data-theme");else document.documentElement.setAttribute("data-theme",t);applyAccent()}
