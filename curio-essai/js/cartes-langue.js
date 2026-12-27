/* Curio · Cartes de langue (une par règle maîtrisée) */
/* ---------- v0.9 : cartes de langue (une par règle maîtrisée) ---------- */
const LCC={ortho:{d1:"#e2559a",d2:"#ffb3d4",d3:"#ffd36e",b1:"#5a1440",b2:"#b02a6d"},vocab:{d1:"#e8a317",d2:"#ffe08a",d3:"#ff9ec4",b1:"#5a3a00",b2:"#b77708"},expr:{d1:"#8a63ff",d2:"#d2c2ff",d3:"#7cf5c8",b1:"#2a1a66",b2:"#5b3fd0"}};
const lcStyle=c=>{const x=LCC[c]||LCC.expr;return "--d1:"+x.d1+";--d2:"+x.d2+";--d3:"+x.d3+";--dbg1:"+x.b1+";--dbg2:"+x.b2};
function lRar(id){const c=(S.lcards||{})[id]||0;return c>=5?3:c>=3?2:c>=2?1:c>=1?0:-1}
const LCT={v7:"Polémique ou prolixe ?",v8:"Allocution ou allocation ?",par1:"Éruption ou irruption ?",par2:"Conjoncture ou conjecture ?",reg1:"Commencer → entamer",reg2:"Demander → solliciter",f7:"Se rappeler quelque chose",f4:"Bien que, pas « malgré que »",f6:"Si j'avais su"};
/* Espaces insécables : jamais de « ? », « : » ou guillemet seul en début ou fin de ligne */
const nbT=s=>String(s).replace(/ ([?!:;»])/g,"\u00a0$1").replace(/« /g,"«\u00a0");
function lcTitle(it){return nbT(lcTitle0(it))}
function lcTitle0(it){if(LCT[it.id])return LCT[it.id];if(it.type==="faute")return it.bad+" → "+it.opts[it.a];if(/^(Une expression|Le mot juste|Ne pas confondre|Un mot)/.test(it.title)&&it.ex){const m=it.ex[0].q.match(/«\s*([^»]+?)\s*»/);if(m)return m[1]}return it.title}
function revealLang(it,t,prev,after){revealAny(langCard(it,t,"big"),cardBack("big"),t,prev,prev<0?"Le mot juste : "+lcTitle(it):"Ta carte passe "+RAR[t].n+" !",after,'data-shlang="'+it.id+'"')}
const LSTEPS=[["Commune","Réussir ce point sans faute"],["Rare","Le réussir sans faute 2 fois"],["Épique","3 fois sans faute"],["Légendaire","5 fois sans faute"]];
function openLangCard(it){const t=lRar(it.id),c=(S.lcards||{})[it.id]||0,m=document.createElement("div");m.className="sheet cardview";
 m.innerHTML='<div class="cv-stage">'+langCard(it,Math.max(0,t),"big")+'<div class="cv-hint">Fais glisser ton doigt sur la carte</div>'+(t<0?'':shareBtn('data-shlang="'+it.id+'"',"shpill"))+'</div><div class="card cv-info" style="'+lcStyle(it.cat)+'"><h2>Faire monter cette carte</h2><p class="mut" style="margin:4px 0 6px">Réussi sans faute '+c+' fois. Ce point revient régulièrement dans tes séances.</p>'+LSTEPS.map((s,i)=>'<div class="rstep'+(i<=t?" on":"")+'"><span class="rg t'+i+'">'+gem(i)+'</span><span class="rs"><b>'+s[0]+'</b><small>'+s[1]+'</small></span>'+(i<=t?'<span class="rok">'+ic("check",16)+'</span>':'')+'</div>').join("")+
  (it.rule?'<h2 style="margin-top:16px">La règle</h2><p class="wd" style="font-size:15px;margin:6px 0 0">'+esc(it.rule)+'</p>':'')+(it.tip?'<div class="wx" style="margin-top:10px">'+esc(it.tip)+'</div>':'')+'<button class="pbtn" data-r="0">Fermer</button></div>';
 m.onclick=e=>{if(e.target===m||e.target.closest("[data-r]")||e.target.classList.contains("cv-stage"))zoomOut(m)};document.body.appendChild(m);const k=m.querySelector(".hc.big");if(k)tilt(k);cardZoom(m,()=>root.querySelector('[data-lcard="'+it.id+'"] .hc'));snd("tap")}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-lcard]");if(b){const it=LANG.find(x=>x.id===b.dataset.lcard);if(it)openLangCard(it)}});
/* Le mot juste : cartes « sticker » */
/* Étiquette courte sur les petites cartes, pour laisser la place à la rareté */
const LCP={ortho:"Ortho",vocab:"Vocab",expr:"Expr."};
const LCG={ortho:"Aa",vocab:"Mot",expr:"« »"};
function langCard(it,t,cls){const n=LANG.indexOf(it)+1,LI={ortho:"abc",vocab:"book",expr:"quote"};
 return '<div class="hc lc st t'+t+' '+(cls||"")+'" style="'+lcStyle(it.cat)+'"><div class="hc-in"><span class="lc-g">'+LCG[it.cat]+'</span><div class="hc-top"><span class="hc-dir">'+ic(LI[it.cat],11)+(cls==="big"?LANGCAT[it.cat][0]:LCP[it.cat])+'</span><span class="hc-gem">'+gem(t)+'</span></div><div class="lc-mid"><div class="lc-t">'+esc(lcTitle(it))+'</div><div class="lc-s">'+esc(nbT(it.tip||it.rule||""))+'</div></div><div class="hc-foot"><span>'+RAR[t].n+'</span><span>N° '+String(n).padStart(2,"0")+'</span></div></div><i class="hc-foil"></i><i class="hc-glare"></i></div>'}
