/* Curio · Sons courts, confettis, bulles, passage de rang */
/* ---------- Sons courts, créés dans l'app (aucun fichier) ---------- */
let AC=null;
function snd(kind){if(!S.settings.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
 const Q={ok:[[660,0,.09],[880,.08,.16]],ko:[[262,0,.12],[196,.1,.2]],done:[[523,0,.12],[659,.11,.12],[784,.22,.26]],level:[[523,0,.12],[659,.12,.12],[784,.24,.12],[1047,.36,.36]],combo:[[784,0,.08],[988,.07,.08],[1175,.14,.14]],tap:[[600,0,.035]]}[kind]||[];
 const t0=AC.currentTime;Q.forEach(([f,t,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=kind==="ko"?"triangle":"sine";o.frequency.value=f;g.gain.setValueAtTime(0,t0+t);g.gain.linearRampToValueAtTime(kind==="tap"?.06:.16,t0+t+.012);g.gain.exponentialRampToValueAtTime(.0008,t0+t+d);o.connect(g);g.connect(AC.destination);o.start(t0+t);o.stop(t0+t+d+.05)})}catch(e){}}
/* ---------- Célébrations ---------- */
function confetti(){if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;const c=document.createElement("div");c.className="cf";const cols=[getComputedStyle(document.documentElement).getPropertyValue("--bar1").trim()||"#9aa0e6","#bec3f0","#0b0b0d","#ffffff",(ACC[S.settings.accent]||ACC.lavande).c];
 let h="";for(let i=0;i<46;i++){const w=6+Math.random()*6;h+='<i style="left:'+(Math.random()*100).toFixed(1)+'%;width:'+w.toFixed(0)+'px;height:'+(w*(Math.random()>.5?1:.45)).toFixed(0)+'px;background:'+cols[i%cols.length]+';border-radius:'+(Math.random()>.6?"50%":"2px")+';animation-delay:'+(Math.random()*.35).toFixed(2)+'s;animation-duration:'+(1.4+Math.random()*.9).toFixed(2)+'s;--r:'+(Math.random()*720-360).toFixed(0)+'deg;--x:'+(Math.random()*80-40).toFixed(0)+'px"></i>'}
 c.innerHTML=h;document.body.appendChild(c);setTimeout(()=>c.remove(),2600)}
function bubble(t){const b=document.createElement("div");b.className="bubble";b.textContent=t;document.body.appendChild(b);setTimeout(()=>b.remove(),1700)}
function showRankUp(r){const m=document.createElement("div");m.className="sheet";
 const arcs=['<path d="M14 80A36 36 0 0 1 86 80H78A28 28 0 0 0 22 80Z"/>','<path d="M28 80A22 22 0 0 1 72 80H64A14 14 0 0 0 36 80Z"/>','<path d="M42 80A8 8 0 0 1 58 80Z"/>'];
 m.innerHTML='<div class="card rk"><div class="rkart"><svg viewBox="0 0 100 70" width="150"><g transform="translate(0 -14)">'+arcs.map((a,i)=>'<g class="rkp" style="animation-delay:'+(.15+i*.2)+'s;fill:'+(i<=Math.min(2,r.i-1)?"var(--acc)":"var(--bar)")+'">'+a+'</g>').join("")+'</g></svg></div><div class="mut">Nouveau niveau</div><div class="ww" style="margin:4px 0 8px">'+esc(r.name)+'</div><p class="tp">'+esc(r.txt)+'</p><button class="pbtn" data-r="1">Continuer</button></div>';
 m.onclick=e=>{if(e.target.closest("[data-r]")||e.target===m)m.remove()};document.body.appendChild(m);snd("level");confetti()}
function flushRank(){if(pendingRank){const r=pendingRank;pendingRank=null;setTimeout(()=>showRankUp(r),350)}}
