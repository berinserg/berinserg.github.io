/* Curio · Clavier iPhone : le champ reste visible, « Entrée » valide */
/* Clavier iPhone : toucher la page le ferme, « Entrée » valide, le champ reste visible */
document.addEventListener("touchstart",e=>{const a=document.activeElement;if(!a||!/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;if(e.target.closest&&e.target.closest("input,textarea,select,button,a,label"))return;a.blur()},{passive:true});
document.addEventListener("mousedown",e=>{const a=document.activeElement;if(!a||!/^(INPUT|TEXTAREA)$/.test(a.tagName))return;if(e.target.closest&&e.target.closest("input,textarea,select,button,a,label"))return;a.blur()});
document.addEventListener("keydown",e=>{const t=e.target;if(e.key!=="Enter"||!t||t.tagName!=="INPUT"||t.closest(".acf"))return;e.preventDefault();if(t.id==="obn"){const b=$("#obx");t.blur();if(b&&!b.disabled)b.click();return}t.blur()});
document.addEventListener("focusin",e=>{const t=e.target;if(!t||!/^(INPUT|TEXTAREA)$/.test(t.tagName))return;setTimeout(()=>{try{const f=t.closest(".ob")?($("#obx")||t):t;f.scrollIntoView({block:"center",behavior:"smooth"})}catch(x){}},300)});
/* Place prise par le clavier (--kb, .kbo), pour les écrans du compte */
(()=>{const vv=window.visualViewport;if(!vv||!vv.addEventListener)return;const de=document.documentElement,u=()=>{const k=Math.max(0,Math.round(innerHeight-vv.height-vv.offsetTop));de.style.setProperty("--kb",k+"px");de.classList.toggle("kbo",k>80)};vv.addEventListener("resize",u);vv.addEventListener("scroll",u);u()})();
function keepScroll(fn){const y=window.scrollY;fn();window.scrollTo(0,y)}
