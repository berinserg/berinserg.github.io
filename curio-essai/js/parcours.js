/* Curio · Onglet Parcours */
function vPath(){
 const p=S.profile,tags=[...p.dirs.map(d=>DIRS[d].t),...p.domains.map(d=>DOMAINS[d])];
 const nd=p.domains.length;let h='<div class="card prof"><div class="prof-h">'+avatarSVG(myAv(),54)+'<div><h2>'+(p.name?esc(p.name):"Ton profil")+'</h2><div class="mut">'+nd+' thème'+(nd>1?"s":"")+' · '+(p.minutes||10)+' min par jour</div></div></div><div class="prof-d">'+p.dirs.map(d=>'<span class="pd2" style="'+dirStyle(d)+'">'+ic(DIRI[d],14)+DIRS[d].t+'</span>').join("")+'</div><div class="prof-t">'+p.domains.slice(0,4).map(d=>esc(DOMAINS[d]||d)).join(" · ")+(nd>4?' <b>+ '+(nd-4)+' autre'+(nd>5?'s':'')+'</b>':'')+'</div>'+(p.deep?'<div class="prof-x">'+ic("star",14)+'<span>À approfondir : '+esc(p.deep)+'</span></div>':'')+'<button class="fromb" data-act="redo">Modifier mes préférences</button></div>';
 const dn=Object.values(S.results).filter(r=>r.ok).length;
 h+='<div class="card chap"><div class="mut">Chapitre 1</div><div class="big" style="font-size:24px">Les bases</div><div class="mut" style="font-size:15px">Les grands repères à connaître pour suivre une conversation.</div><div class="bar"><i style="width:'+Math.round(dn/S.path.length*100)+'%"></i></div><div class="mut">'+dn+' / '+S.path.length+' leçons</div></div>';
 const known=S.path.filter(id=>L[id]),grp=[];
 if(typeof SEMAINES!=="undefined"&&SEMAINES.length){const seen=new Set();SEMAINES.forEach(w=>{const ids=known.filter(id=>w.lecons.includes(id)),ds=dossierOf(w.n);ids.forEach(id=>seen.add(id));if(ds&&ds.semaines[0]===w.n)grp.push(["__dossier",ds,0]);if(ids.length)grp.push(["Semaine "+w.n+(ds?" · "+ds.titre:""),ids,Math.max(0,6-w.lecons.length)])});
  DOSS().filter(d=>!SEMAINES.some(w=>d.semaines.includes(w.n))).forEach(d=>grp.push(["__dossier",d,0]));const rest=known.filter(id=>!seen.has(id));if(rest.length)grp.push(["Autres leçons",rest,0])}
 else for(let w=0;w*6<known.length;w++)grp.push(["Semaine "+(w+1),known.slice(w*6,w*6+6),0]);
 grp.forEach(([tt,ids,soon])=>{if(tt==="__dossier"){h+=dossierCover(ids);return}h+='<div class="rgh">'+tt+'</div><div class="card" style="padding:4px 16px">';
  ids.forEach(id=>{const i=S.path.indexOf(id),l=L[id],r=S.results[id],ok=r&&r.ok,can=ok||S.settings.demo;
   h+='<button class="lrow'+(ok?" done":"")+'"'+(can?' data-act="open" data-id="'+id+'"':'')+' style="'+dirStyle(l.dir)+'"><span class="nb">'+(ok?"":i+1)+'</span><span class="rn"><b>'+esc(l.title)+'</b><span class="mut">'+esc(meta(l))+(l.full?"":" · format court")+(ok?" · "+r.score+"/"+r.total:"")+'</span></span>'+(i===S.pos?'<span class="tag">Prochaine</span>':can?ic("right",16):"")+'</button>'});
  if(soon)h+='<div class="row"><span class="n mut">'+soon+' leçon'+(soon>1?'s arrivent':' arrive')+' bientôt pour compléter cette semaine</span></div>';
  h+='</div>'});
 h+='<div class="card chap lockd"><div class="mut">'+ic("lock",13)+' Chapitre 2</div><div class="big" style="font-size:24px">Approfondir</div><div class="mut" style="font-size:15px">Des leçons qui vont plus loin sur tes sujets préférés. Se débloque à la fin du chapitre 1 (contenu en préparation).</div></div>';
 return h+(S.settings.demo?'<p class="mut" style="text-align:center">Mode test : touche une leçon pour l\'ouvrir (sans compter dans ta série).</p>':'');
}
