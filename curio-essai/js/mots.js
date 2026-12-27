/* Curio · Mots expliqués dans les leçons (gras touchable + fiche du bas) */
/* Sources : champ gloss:[[forme, définition, contexte]] de la leçon, sinon GLOSS[id] (contenu/glossaire.js). */
function glossOf(l){return (l&&l.gloss)||(typeof GLOSS!=="undefined"&&l&&GLOSS[l.id])||[]}
const _glRe=s=>new RegExp("(^|[^\\p{L}\\p{N}])("+s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![\\p{L}\\p{N}])","iu");
/* Met en gras la 1re apparition de chaque terme (dans tout le texte de la leçon, grâce à used) */
function glossTxt(txt,list,used){
 txt=String(txt||"");const hits=[];
 list.forEach((g,i)=>{if(used.has(i))return;const m=_glRe(g[0]).exec(txt);if(!m)return;
  const a=m.index+m[1].length,b=a+m[2].length;if(hits.some(h=>a<h.b&&b>h.a))return;hits.push({a,b,i});used.add(i)});
 hits.sort((x,y)=>x.a-y.a);let h="",p=0;
 hits.forEach(x=>{h+=esc(txt.slice(p,x.a))+'<b class="glw" role="button" tabindex="0" data-gl="'+x.i+'">'+esc(txt.slice(x.a,x.b))+'</b>';p=x.b});
 return h+esc(txt.slice(p))}
/* Fiche du bas : définition + explication dans la leçon */
let _glL=null;
function glossOpen(i){const g=glossOf(_glL)[i];if(!g)return;snd("tap");
 const sh=document.createElement("div");sh.className="glsh";
 const t=g[0].charAt(0).toUpperCase()+g[0].slice(1);
 sh.innerHTML='<div class="glc" role="dialog" aria-modal="true" aria-label="'+esc(t)+'"><i class="glg"></i><div class="glt">'+esc(t)+'</div><p class="gld">'+esc(g[1])+'</p>'+(g[2]?'<div class="glx"><div class="glk">Dans cette leçon</div><p>'+esc(g[2])+'</p></div>':'')+'<button class="pbtn glok">J\'ai compris</button></div>';
 document.body.appendChild(sh);const c=sh.querySelector(".glc");
 const close=()=>{if(sh.dataset.out)return;sh.dataset.out=1;sh.classList.add("out");setTimeout(()=>sh.remove(),240)};
 sh.addEventListener("click",e=>{if(e.target===sh)close()});c.querySelector(".glok").onclick=close;
 /* Le fond ne bouge pas ; glisser vers le bas ferme la fiche */
 let y0=null,dy=0;
 sh.addEventListener("touchstart",e=>{y0=e.touches[0].clientY;dy=0;c.style.transition="none"},{passive:true});
 sh.addEventListener("touchmove",e=>{e.preventDefault();if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);c.style.transform="translateY("+dy+"px)"},{passive:false});
 sh.addEventListener("touchend",()=>{c.style.transition="";if(dy>90)close();else c.style.transform="";y0=null});
}
document.addEventListener("click",e=>{const w=e.target.closest&&e.target.closest("[data-gl]");if(w)glossOpen(+w.dataset.gl)});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.dataset&&e.target.dataset.gl!=null){e.preventDefault();glossOpen(+e.target.dataset.gl)}});
