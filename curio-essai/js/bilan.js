/* Curio · Jour 7 : grand test et bilan */
/* Test en pause : gardé à part de curio-v1, repris à la même question */
const BILK="curio-v1-bilan";
const bilKey=()=>S.week.n+"|"+days().map(d=>d.id+d.date).join();
function bilGet(){try{const r=JSON.parse(localStorage.getItem(BILK));return r&&r.k===bilKey()&&r.xs&&r.xs.length&&r.xs.every(x=>L[x.lid])?r:null}catch(e){return null}}
function bilClear(){try{localStorage.removeItem(BILK)}catch(e){}}
function openBilan(){COMBO=0;
 const ids=days().map(d=>d.id),wds=Object.entries(S.words).sort((a,b)=>(b[1].ko-b[1].ok)-(a[1].ko-a[1].ok)).slice(0,2),per=wds.length?[3,2,2,2,2,2]:[3,3,3,2,2,2];
 const wx=wds.map(([w,d])=>{const l0=L[d.lid];if(l0&&l0.word&&l0.word.w===w)return Object.assign({lid:d.lid},wordEx(l0));return null}).filter(Boolean);
 const RS=bilGet(),uid=[...new Set(ids)],all=RS?[]:ids.flatMap((id,i)=>pickExercises(L[id],Math.min(per[i],L[id].ex.length)).map(e=>Object.assign({lid:id},e))).concat(wx).filter((x,i,a)=>a.findIndex(y=>y.lid===x.lid&&y.q===x.q)===i);
 /* Leçon par leçon, dans l'ordre de la semaine ; les mots d'une autre semaine passent en dernier */
 const xs=RS?RS.xs:uid.flatMap(id=>all.filter(x=>x.lid===id)).concat(all.filter(x=>!uid.includes(x.lid)));
 const grp=x=>uid.includes(x.lid)?x.lid:"mots",G=[...new Set(xs.map(grp))];
 const segs=()=>'<div class="stepper bseg">'+G.map(g=>{const a=xs.map((x,i)=>i).filter(i=>grp(xs[i])===g),n=a.filter(i=>i<xi||i===xi&&xst.done).length;return '<i class="'+(g===grp(xs[xi])?"cur":"")+'" style="'+(L[g]?dirStyle(L[g].dir):"")+'"><b style="width:'+n/a.length*100+'%"></b></i>'}).join("")+'</div>';
 const el=document.createElement("div");el.className="lsn";document.body.appendChild(el);
 let xi=RS?RS.xi:0,xst=RS?RS.xst:exState(xs[0]);const res=RS?RS.res:[];if(RS)COMBO=RS.combo||0;
 const keep=()=>{try{localStorage.setItem(BILK,JSON.stringify({k:bilKey(),xs,xi,xst,res,combo:COMBO}))}catch(e){}};
 const close=()=>zoomOut(el,render),wxH=()=>{const x=S.xweek;return x&&x.n===S.week.n?'<div class="xmeta"><span>Défi relevé : '+x.sc+' / '+x.tot+'</span></div>':'<button class="fromb" id="wxp">Relever le défi</button>'},
  /* Rattrapage : une seule carte au choix parmi les défis ratés de la semaine */
  rtH=()=>{const r=S.xretry,hd='<div class="xpert">Rattrapage</div>';if(r&&r.n===S.week.n&&L[r.id])return hd+'<h2 style="margin-top:8px">'+esc(L[r.id].title)+'</h2><p class="mut" style="font-size:15px;margin:6px 0 0">'+(r.sc>=r.tot?"Sans-faute : ta carte est maintenant "+RAR[rarityOf(r.id)].n+".":"Ta carte garde son rang : "+RAR[Math.max(0,rarityOf(r.id))].n+".")+'</p><div class="xmeta"><span>Rattrapage : '+r.sc+' / '+r.tot+'</span></div>';
   const c=[...new Set(ids)].filter(canRetry);return c.length?hd+'<h2 style="margin-top:8px">'+(c.length>1?"Sauve une de tes cartes":"Sauve ta carte")+'</h2><p class="mut" style="font-size:15px;margin:6px 0 4px">'+(c.length>1?"Choisis un seul défi raté cette semaine. ":"Une dernière chance pour ton défi raté. ")+'Réponds juste aux 3 questions et la carte devient Épique.</p><div class="rtl">'+c.map(id=>'<button data-rt="'+id+'">'+holoCard(L[id],rarityOf(id),"xs")+'<span><b>'+esc(L[id].title)+'</b><small>Défi : '+S.expert[id].sc+' / '+S.expert[id].tot+'</small></span>'+ic("right",16)+'</button>').join("")+'</div><div class="xmeta"><span>Un seul rattrapage par semaine</span><span>Sans points</span></div>':""};
 function draw(){
  let h;keep();
  if(xi<xs.length){const x=xs[xi];
   h='<div class="lh"><button class="x" id="cl" aria-label="Fermer">'+ic("x",18)+'</button>'+segs()+'</div><div class="eyb">'+(L[grp(x)]?'Leçon '+(G.indexOf(grp(x))+1)+' sur '+uid.length:'Ton carnet de mots')+' · question '+(xi+1)+' sur '+xs.length+'</div><div class="bttl">'+esc(L[x.lid].title)+'</div><div id="exb">'+exHTML(x,xst)+'</div>'+(xst.done?'<button class="pbtn" id="nx">'+(xi<xs.length-1?"Suivant":"Voir mon bilan")+'</button>':x.t==="ordre"?'<button class="pbtn" id="val"'+(exReady(x,xst)?"":" disabled")+'>Valider</button>':'');
  } else {
   const pl={},pk={};xs.forEach((x,i)=>{pl[x.lid]=pl[x.lid]||[0,0];pl[x.lid][1]++;if(res[i])pl[x.lid][0]++;pk[x.k]=pk[x.k]||[0,0];pk[x.k][1]++;if(res[i])pk[x.k][0]++});
   const sc=res.filter(Boolean).length,r=sc/xs.length;
   const weak=Object.entries(pl).filter(([,v])=>v[0]/v[1]<.67).map(([id])=>id);
   if(!S.mastered)S.mastered={};const ups=[];Object.entries(pl).forEach(([id,[a,b]])=>{if(a===b&&!S.mastered[id]){const r0=rarityOf(id);S.mastered[id]=1;const r1=rarityOf(id);if(r1>r0)ups.push([id,r1,r0])}});save();
   if(ups.length&&!el._rv){el._rv=1;setTimeout(()=>revealCard(L[ups[0][0]],ups[0][1],ups[0][2]),600)}
   const ks=Object.entries(pk).sort((a,b)=>b[1][0]/b[1][1]-a[1][0]/a[1][1]),strong=ks.filter(([,v])=>v[0]===v[1]).map(([k])=>SKILLN[k]),weakK=ks.filter(([,v])=>v[0]/v[1]<.6).map(([k])=>k);
   h='<div class="card" style="text-align:center;margin-top:4vh"><div class="mut">Bilan · semaine '+S.week.n+'</div><div class="score">'+sc+' / '+xs.length+'</div><p class="mut" style="font-size:15px;line-height:1.5">'+(r>=.8?"Excellente semaine : l'essentiel est bien acquis.":r>=.55?"Bonne base. Quelques points méritent une révision.":"Certaines notions ne sont pas encore fixées : tes révisions vont t'aider.")+'</p></div>'+
    '<div class="card"><h2>Leçon par leçon</h2>'+Object.entries(pl).map(([id,[a,b]])=>'<div class="row"><span class="n">'+esc(L[id].title)+'</span><b class="'+(a===b?"ok":a/b<.67?"bad":"")+'">'+(a===b?"Maîtrisé":a/b<.67?"À revoir":"À consolider")+'</b></div>').join("")+'</div>'+
    '<div class="card skc"><h2>Ce que tu maîtrises</h2><p class="skr" style="margin-top:6px">'+(strong.length?(strong.length>1?'Points forts':'Point fort')+'\u00a0: <b>'+esc(strong.join(", "))+'</b>':'Pas encore de sans-faute cette semaine.')+(weakK.length?'<br>À renforcer\u00a0: <b>'+esc(weakK.map(k=>SKILLN[k]).join(", "))+'</b>':'')+'</p><div class="skg">'+
     ks.map(([k,[a,b]])=>{const v=Math.round(a/b*100);return '<div class="skl"><span>'+SKILLN[k]+'</span><b>'+v+'\u00a0%</b><div class="bar"><i style="width:'+v+'%"></i></div></div>'}).join("")+'</div>'+
    (weakK.length?'<p class="mut" style="font-size:15px;margin:14px 0 0">La semaine prochaine, tu auras un peu plus d\'exercices de '+esc(weakK.map(k=>SKILLN[k].toLowerCase()).join(" et "))+'.</p>':'')+'</div>'+
    (weak.length?'<div class="card"><h2>Ajouté à « À revoir »</h2><p class="mut" style="font-size:15px;margin-top:6px">'+weak.map(id=>esc(L[id].title)).join(" · ")+'</p></div>':'')+
    (rtH()?'<div class="card xcard" id="rtb">'+rtH()+'</div>':'')+
    (ids.some(id=>L[id].expert)?'<div class="card xcard"><div class="xpert">Niveau expert</div><h2 style="margin-top:8px">Défi expert de la semaine</h2><p class="mut" style="font-size:15px;margin:6px 0 0">5 questions pointues sur tes 6 séances. Bonus : 5 points par bonne réponse. Une seule tentative.</p><div id="wxb">'+wxH()+'</div></div>':'')+
    '<button class="pbtn" id="fin">Passer à la semaine '+(S.week.n+1)+'</button>';
   el.innerHTML='<div class="lw"><div class="enter">'+h+'</div></div>';el.scrollTop=0;
   const wxp=el.querySelector("#wxp");if(wxp)wxp.onclick=()=>openExpert(shuffle(ids.flatMap(id=>L[id].expert||[])).slice(0,5),"Défi expert de la semaine",null,()=>{if(S.xweek&&S.xweek.n===S.week.n)el.querySelector("#wxb").innerHTML=wxH()});
   const rtBind=()=>el.querySelectorAll("[data-rt]").forEach(b=>b.onclick=()=>openExpert(L[b.dataset.rt].expert,"Rattrapage",b.dataset.rt,()=>{el.querySelector("#rtb").innerHTML=rtH();rtBind()},true));rtBind();
   el.querySelector("#fin").onclick=()=>{S.bilans.push({week:S.week.n,date:today(),score:sc,total:xs.length});logDay();S.review=[...new Set([...S.review,...weak])];
    S.boost={};weakK.forEach(k=>S.boost[k]=1.5);S.week={n:S.week.n+1,days:[]};addXP(30+sc*2);save();bilClear();close();snd("done");confetti();toast("Semaine "+S.week.n+" : c'est parti !")};
   return}
  el.innerHTML='<div class="lw"><div class="enter">'+h+'</div></div>';
  el.querySelector("#cl").onclick=()=>ask("Quitter le grand test ?","Ton test est gardé : tu reprendras à cette question.","Quitter").then(y=>{if(y)close()});
  const x=xs[xi];const fin=()=>{scoreEx(x,xst,res);const y=el.scrollTop;draw();el.scrollTop=y};
  exBind(el.querySelector("#exb"),x,xst,auto=>{if(auto&&!xst.done&&exReady(x,xst))fin();else{const y=el.scrollTop;draw();el.scrollTop=y}});
  const v=el.querySelector("#val");if(v)v.onclick=fin;
  const nx=el.querySelector("#nx");if(nx)nx.onclick=()=>{xi++;if(xi<xs.length)xst=exState(xs[xi]);draw();el.scrollTop=0;hold(el)};
 }
 draw();zoomIn(el,()=>root.querySelector(".hero"));
}
