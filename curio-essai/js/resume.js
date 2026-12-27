/* Curio · « Raconte-le en 3 phrases » et « Explique-le avec tes mots » */
/* « Raconte-le en 3 phrases » : résumé guidé */
const STARTS=[["En gros,","de quoi parle la leçon, en une phrase"],["Ce qui m'a surpris, c'est","un fait étonnant à raconter"],["Je retiens que","l'idée la plus importante pour toi"]];
function explainCardHTML(l){const s=S.summaries[l.id];
 return '<div class="card xpl"><div class="xpl-h"><span class="xpl-i">'+ic("pen",18)+'</span><div><h2>Raconte-le en 3 phrases</h2><div class="mut">1 minute · +10 points</div></div></div><p class="mut">Le début de chaque phrase est déjà écrit :</p><div class="xpl-s">'+STARTS.map((st,i)=>'<div><b>'+(i+1)+'</b><span>'+esc(st[0])+' …</span></div>').join("")+'</div>'+(s?'<div class="tell">'+esc(s.t)+'</div>':'')+'<button class="tbtn" id="xp">'+(s?"Modifier mon récit":"Je me lance")+'</button></div>'}
function openExplain(l,after){
 const el=document.createElement("div");el.className="lsn";el.style.zIndex=45;el.setAttribute("style",dirStyle(l.dir)+";z-index:45");el.classList.add("dcol");document.body.appendChild(el);
 const prev=S.summaries[l.id]||{};let P=(prev.p||["","",""]).slice(),cmp=false;const hint=[0,0,0];
 const HINT=[l.hook,(l.tell||[])[0]||"",keyText((l.keys||[])[0]||"")];
 const wc=s=>s.trim().split(/\s+/).filter(Boolean).length,clean=s=>{s=s.trim().replace(/^[,\s]+/,"");return s?s+(/[.!?…]$/.test(s)?"":"."):""};
 const full=()=>STARTS.map((s,i)=>clean(P[i])?s[0]+" "+clean(P[i]):"").filter(Boolean).join(" ");
 const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
 function draw(){let h;const nOk=P.filter(p=>wc(p)>=3).length;
  if(!cmp)h='<div class="eyb">Raconte-le en 3 phrases</div><h1 class="ltitle">'+esc(l.title)+'</h1><p class="mut" style="font-size:15px;line-height:1.5;margin:0 0 14px">Complète chaque début de phrase avec tes mots, comme si tu le racontais à un ami.</p><div class="gprog" id="gp">'+[0,1,2].map(i=>'<i class="'+(wc(P[i])>=3?"on":"")+'"></i>').join("")+'</div>'+
   STARTS.map((s,i)=>'<div class="gs'+(wc(P[i])>=3?" ok":"")+'" id="gs'+i+'"><label for="g'+i+'"><span class="gn">'+(wc(P[i])>=3?ic("check",13):i+1)+'</span>'+esc(s[0])+' …</label><textarea id="g'+i+'" data-g="'+i+'" rows="2" maxlength="240" enterkeyhint="done" placeholder="'+esc(s[1])+'">'+esc(P[i])+'</textarea>'+(hint[i]?'<div class="ghint"><b>Une piste :</b> '+esc(HINT[i])+'</div>':(HINT[i]?'<button class="glink" data-h="'+i+'">Besoin d\'un coup de pouce ?</button>':''))+'</div>').join("")+
   '<button class="pbtn" id="cp"'+(nOk>=2?"":" disabled")+'>Comparer avec la version modèle</button><p class="mut" id="gm" style="text-align:center;font-size:13px;margin-top:8px">'+(nOk>=2?"Tu peux comparer, ou compléter la troisième phrase.":"Complète au moins 2 phrases (3 mots ou plus).")+'</p>';
  else{const t=norm(full());const got=l.check.map(c=>[c[0],c[1].some(w=>t.includes(norm(w)))]),n=got.filter(g=>g[1]).length;
   h='<div class="eyb">Raconte-le en 3 phrases</div><div class="card"><h2>Ton récit</h2><p class="wd" style="font-size:17px">'+esc(full())+'</p></div><div class="card"><h2>La version modèle</h2><p class="wd" style="font-size:17px">'+esc(l.model)+'</p></div><div class="card"><h2>As-tu pensé à…</h2>'+got.map(g=>'<div class="row"><span class="n">'+esc(g[0])+'</span><b class="'+(g[1]?"ok":"mut")+'">'+(g[1]?ic("check",18):"·")+'</b></div>').join("")+'<p class="mut" style="font-size:15px;margin-top:8px">'+(n===got.length?"Tout y est : tu peux en parler avec assurance.":n?"Bonne base. Ajoute "+(got.length-n>1?"les points manquants":"le point manquant")+" et ce sera complet.":"Relis la version modèle, puis réessaie : la deuxième fois est toujours plus facile.")+'</p></div><div class="duo"><button class="fromb" id="ag">Modifier</button><button class="pbtn" id="sv">'+(S.summaries[l.id]?"Enregistrer":"Garder (+10 points)")+'</button></div>'}
  el.innerHTML='<div class="lw"><div class="lh"><button class="x" id="cl" aria-label="Fermer">'+ic("x",18)+'</button></div><div class="enter">'+h+'</div></div>';
  el.querySelector("#cl").onclick=()=>{el.remove();after&&after()};
  el.querySelectorAll("[data-g]").forEach(ta=>{const i=+ta.dataset.g,fit=()=>{ta.style.height="auto";ta.style.height=ta.scrollHeight+"px"};fit();
   ta.oninput=()=>{P[i]=ta.value;fit();const ok=wc(P[i])>=3,box=el.querySelector("#gs"+i);if(box.classList.contains("ok")!==ok){box.classList.toggle("ok",ok);box.querySelector(".gn").innerHTML=ok?ic("check",13):i+1;if(ok)snd("tap")}
    el.querySelectorAll("#gp i").forEach((d,j)=>d.classList.toggle("on",wc(P[j])>=3));const nOk=P.filter(p=>wc(p)>=3).length;el.querySelector("#cp").disabled=nOk<2;el.querySelector("#gm").textContent=nOk>=2?"Tu peux comparer, ou compléter la troisième phrase.":"Complète au moins 2 phrases (3 mots ou plus)."}});
  el.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>{hint[+b.dataset.h]=1;const y=el.scrollTop;draw();el.scrollTop=y});
  const cp=el.querySelector("#cp");if(cp)cp.onclick=()=>{cmp=true;draw();el.scrollTop=0};
  const ag=el.querySelector("#ag");if(ag)ag.onclick=()=>{cmp=false;draw()};
  const sv=el.querySelector("#sv");if(sv)sv.onclick=()=>{if(!S.summaries[l.id])addXP(10);S.summaries[l.id]={t:full(),p:P.map(x=>x.trim()),date:today()};save();el.remove();snd("done");toast("Ton récit est gardé dans Mon savoir");after&&after()};
 }
 draw();
}
