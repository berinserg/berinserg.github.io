/* Curio · Défi expert */
/* Défi expert : questions pointues, en bonus. Une seule tentative : le score est gardé dès la première réponse
   (S.expert[id] pour une leçon, S.xweek pour le défi de la semaine), même si on quitte en route.
   retry : rattrapage du bilan (voir canRetry dans cartes.js), sans-faute exigé et aucun point. */
function openExpert(list,title,lid,after,retry){if(retry?!canRetry(lid):lid?S.expert[lid]:S.xweek&&S.xweek.n===S.week.n)return;const before=lid?rarityOf(lid):-1;
 const xs=shuffle(list).map(x=>Object.assign({},x));if(!xs.length)return;
 const el=document.createElement("div");el.className="lsn dcol";el.setAttribute("style",(lid?dirStyle(L[lid].dir)+";":"")+"z-index:46");document.body.appendChild(el);
 let xi=0,xst=exState(xs[0]);const res=[];COMBO=0;
 const rec=()=>{const o={sc:res.filter(Boolean).length,tot:xs.length,date:today()};if(retry){S.expert[lid].rt=o.sc;S.xretry={n:S.week.n,id:lid,sc:o.sc,tot:o.tot}}else if(lid)S.expert[lid]=o;else S.xweek=Object.assign({n:S.week.n},o);save()};
 function draw(){let h;
  if(xi<xs.length){const x=xs[xi];h='<div class="eyb">'+esc(title)+' · '+(xi+1)+' sur '+xs.length+'</div><div class="bar" style="margin:4px 0 16px"><i style="width:'+Math.max(6,xi/xs.length*100)+'%"></i></div><div class="xpert">Niveau expert</div><div id="exb">'+exHTML(x,xst)+'</div>'+(xst.done?'<button class="pbtn" id="nx">'+(xi<xs.length-1?"Suivante":"Voir mon score")+'</button>':x.t==="ordre"?'<button class="pbtn" id="val"'+(exReady(x,xst)?"":" disabled")+'>Valider</button>':'')}
  else{const sc=res.filter(Boolean).length;rec();if(!retry)addXP(sc*5);save();if(sc===xs.length){snd("level");confetti()}else snd("done");
   h='<div class="card" style="text-align:center;margin-top:6vh"><div class="xpert" style="margin:0 auto 8px">Niveau expert</div><div class="score'+(sc===xs.length?" ok":"")+'">'+sc+' / '+xs.length+'</div><p class="mut" style="font-size:15px;line-height:1.5">'+(retry?(sc===xs.length?"Sans-faute : ta carte est sauvée !":"Il fallait un sans-faute. Ta carte garde son rang, et c'est déjà très bien d'avoir retenté."):sc===xs.length?"Sans faute au niveau expert. Impressionnant !":sc?"Ces questions sont volontairement difficiles : chaque bonne réponse rapporte 5 points.":lid?"C'est le niveau le plus exigeant. Relis la leçon : tu pourras rattraper un défi raté au bilan du 7e jour.":"C'est le niveau le plus exigeant, et tu as osé. Bravo !")+'</p>'+(retry?'':'<div class="xpline">+'+(sc*5)+' points de savoir</div>')+'</div><button class="pbtn" id="dn">Terminer</button>';
   el.innerHTML='<div class="lw"><div class="enter">'+h+'</div></div>';el.querySelector("#dn").onclick=()=>{el.remove();const af=lid?rarityOf(lid):-1,go=()=>{render();after&&after()};if(lid&&af>before)revealCard(L[lid],af,before,go);else go()};flushRank();return}
  el.innerHTML='<div class="lw"><div class="lh"><button class="x" id="cl" aria-label="Fermer">'+ic("x",18)+'</button></div><div class="enter">'+h+'</div></div>';
  el.querySelector("#cl").onclick=()=>{if(!res.length){el.remove();render();after&&after();return}ask(retry?"Arrêter le rattrapage ?":"Arrêter le défi ?",retry?"Il faut répondre juste aux "+xs.length+" questions, et tu n'as qu'un rattrapage cette semaine.":"Il ne se tente qu'une fois : ton score s'arrêtera à "+res.filter(Boolean).length+" / "+xs.length+".","Arrêter").then(y=>{if(y){xi=xs.length;draw();el.scrollTop=0}})};
  const x=xs[xi],fin=()=>{scoreEx(x,xst,res,retry);rec();const y=el.scrollTop;draw();el.scrollTop=y};
  exBind(el.querySelector("#exb"),x,xst,auto=>{if(auto&&!xst.done&&exReady(x,xst))fin();else{const y=el.scrollTop;draw();el.scrollTop=y}});
  const v=el.querySelector("#val");if(v)v.onclick=fin;
  const nx=el.querySelector("#nx");if(nx)nx.onclick=()=>{xi++;if(xi<xs.length)xst=exState(xs[xi]);draw();el.scrollTop=0};
 }
 draw();
}
