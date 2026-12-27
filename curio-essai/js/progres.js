/* Curio · Onglet Progrès / Mon savoir (tableau de bord) */
/* Compétences : % de bonnes réponses par type de question (à partir de 6 réponses), point fort et point à renforcer */
const SKORD=["dates","ordre","personnages","mecanismes","vocabulaire","lieux"];
function skillView(){const sk=S.skills||{},it=SKORD.map(k=>{const v=sk[k];return {k,n:SKILLN[k],v:v&&v[1]>=6?Math.round(v[0]/v[1]*100):null}}),got=it.filter(x=>x.v!=null),ord=got.concat(it.filter(x=>x.v==null));
 if(!got.length)return {it,strong:[],weak:null};
 const mx=Math.max(...got.map(x=>x.v)),lo=got.reduce((a,b)=>b.v<a.v?b:a);
 return {it:ord,strong:got.filter(x=>x.v===mx).map(x=>x.n).slice(0,2),weak:lo.v<mx?lo.n:null}}
/* Une barre n'apparaît qu'avec son premier score */
function skillsHTML(){const s=skillView(),on=s.it.filter(x=>x.v!=null);
 return '<div class="sect">Ce que tu maîtrises</div><div class="card skc"><p class="skr">'+(s.strong.length?(s.strong.length>1?'Points forts':'Point fort')+'\u00a0: <b>'+s.strong.map(esc).join(", ")+'</b>'+(s.weak?'<br>À renforcer\u00a0: <b>'+esc(s.weak)+'</b>':''):'Tes scores apparaissent après 6 questions d\'un même type.')+'</p>'+(on.length?'<div class="skg">'+
  on.map(x=>'<div class="skl"><span>'+esc(x.n)+'</span><b>'+x.v+'\u00a0%</b><div class="bar"><i style="width:'+x.v+'%"></i></div></div>').join("")+'</div>':'')+'</div>'}
/* Mon savoir : tableau de bord */
function vProgress(){
 const rs=Object.values(S.results),done=rs.filter(r=>r.ok).length,q=rs.reduce((a,r)=>[a[0]+r.score,a[1]+r.total],[0,0]),rate=q[1]?Math.round(q[0]/q[1]*100):0;
 const okL=Object.keys(S.results).filter(id=>S.results[id].ok&&L[id]),tl=okL.filter(id=>L[id].tell),wk=Object.keys(S.words),sm=Object.keys(S.summaries).filter(id=>L[id]),rk=rankOf(S.xp||0);
 let h='<div class="card dbh"><div class="dbh-a">'+avatarSVG(myAv(),72,rk.next?rk.prog:1)+'</div><div class="dbh-t"><div class="mut">Ton niveau</div><div class="dbh-n">'+esc(rk.name)+'</div><div class="bar"><i style="width:'+Math.round(rk.prog*100)+'%"></i></div><div class="mut sm">'+(S.xp||0)+' pts'+(rk.next?' · encore '+(rk.next-(S.xp||0))+' avant «\u00a0'+esc(rk.nextName)+'\u00a0»':'')+'</div></div></div><button class="fromb shp" data-act="shareprof">'+ic("share",17)+'Partager mon profil</button>';
 h+='<div class="kt4">'+[["book",done,"sujet"+(done>1?"s":"")+" compris","#7b6cf6"],["abc",wk.length,"mot"+(wk.length>1?"s":"")+" appris","#ff8fbf"],["check",q[1]?rate+" %":"À venir","de bonnes réponses","#1fb5a3"],["trophy",S.bilans.length,"bilan"+(S.bilans.length>1?"s":"")+" passé"+(S.bilans.length>1?"s":""),"#f5b73b"]].map(k=>'<div class="kt" style="--c:'+k[3]+'"><span class="kti">'+ic(k[0],16)+'</span><b'+(k[1]==="À venir"?' class="kt0"':'')+'>'+k[1]+'</b><small>'+k[2]+'</small></div>').join("")+'</div>';
 if(done)h+=skillsHTML();
 if(!done)h+='<div class="card dbe"><b>Ton tableau se remplit à chaque séance</b><p class="mut">Fais ta première séance pour démarrer.</p><button class="pbtn" data-go="today">'+ic("play",16)+'Aller à ma séance</button></div>';
 if(S.review.length)h+='<div class="sect">À revoir</div><div class="card" style="padding:4px 16px">'+S.review.map(id=>'<button class="lrow" data-act="review" data-id="'+id+'"><span class="nb">'+ic("redo",14)+'</span><span class="rn"><b>'+esc(L[id].title)+'</b><span class="mut">Relire et refaire sans faute</span></span>'+ic("right",16)+'</button>').join("")+'</div>';
/* Où j'en suis : progression, grands tests, niveaux, repliés */
 const pg=progressParts();
 const lv=Object.entries(S.dxp||{}).sort((a,b)=>b[1]-a[1]).map(([t,x])=>[DOMAINS[t]||t,lvOf(x)]).concat(Object.keys(LANGCAT).filter(c=>(S.lxp||{})[c]).map(c=>["Le mot juste · "+LANGCAT[c][0],lvOf(S.lxp[c])]));
 let oj='<details class="dd"><summary><b>'+ic("route",16)+'Ma progression</b><span class="mut">'+pg.n+' / '+LESSONS.length+'</span></summary><div class="pgc">'+pg.prog+'</div></details>'+
  '<details class="dd"><summary><b>'+ic("trophy",16)+'Mes grands tests</b><span class="mut">'+(pg.nb||"À venir")+'</span></summary><div class="pgc">'+pg.tests+'</div></details>';
 if(lv.length)oj+='<details class="dd"><summary><b>'+ic("star",16)+'Mes niveaux</b><span class="mut">'+lv.length+'</span></summary><div class="lvc">'+lv.map(([n,v])=>'<div class="lvr"><span>'+esc(n)+'</span><b>Niv. '+v.lv+'</b><div class="bar"><i style="width:'+Math.round(v.prog*100)+'%"></i></div></div>').join("")+'</div></details>';
 h+='<div class="sect">Où j’en suis</div><div class="card dbl">'+oj+'</div>';
 h+=collectionHTML().replace(/class="rgh"/g,'class="sect"')+badgesHTML();
 const lst=[];
 if(wk.length)lst.push('<details class="dd"><summary><b>'+ic("abc",16)+'Mon carnet de mots</b><span class="mut">'+wk.length+'</span></summary>'+wk.sort((a,b)=>a.localeCompare(b,"fr")).map(w=>{const d=S.words[w];return '<div class="wdi"><b>'+esc(w)+'</b> <span class="mut">'+esc(d.nat)+'</span><p class="wd">'+esc(d.def)+'</p></div>'}).join("")+'<button class="pbtn" data-act="deck">Réviser en cartes</button><button class="fromb" data-act="words">Faire le quiz</button></details>');
 if(tl.length)lst.push('<details class="dd"><summary><b>'+ic("chat",16)+'À raconter</b><span class="mut">'+tl.reduce((a,id)=>a+L[id].tell.length,0)+'</span></summary>'+tl.map(id=>'<div class="wdi"><b>'+esc(L[id].title)+'</b>'+L[id].tell.map(t=>'<div class="tell">'+esc(t)+'</div>').join("")+'</div>').join("")+'</details>');
 if(sm.length)lst.push('<details class="dd"><summary><b>'+ic("pen",16)+'Mes résumés</b><span class="mut">'+sm.length+'</span></summary>'+sm.map(id=>'<div class="wdi"><b>'+esc(L[id].title)+'</b><p class="wd">'+esc(S.summaries[id].t)+'</p></div>').join("")+'</details>');
 if(lst.length)h+='<div class="sect">Mes carnets</div><div class="card dbl">'+lst.join("")+'</div>';
 return h}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-go]");if(b)go(b.dataset.go)});
/* Mon savoir : contenu de « Ma progression » et « Mes grands tests » */
function progressParts(){const okIds=LESSONS.filter(l=>S.results[l.id]&&S.results[l.id].ok).map(l=>l.id),ms=okIds.filter(id=>(S.mastered||{})[id]).length,st=streaks();
 let h='<div class="pgh"><b>Semaine '+(S.week.n||1)+'</b><span class="mut">'+okIds.length+' / '+LESSONS.length+' leçons</span></div><div class="bar"><i style="width:'+Math.round(okIds.length/Math.max(1,LESSONS.length)*100)+'%"></i></div>';
 h+='<div class="pgk"><div><b>'+ms+'</b><small>maîtrisée'+(ms>1?"s":"")+' au grand test</small></div><div><b>'+st.cur+' j</b><small>de série · record '+st.best+' j</small></div></div>';
 ["passe","present","futur"].forEach(d=>{const all=LESSONS.filter(l=>l.dir===d),dn=all.filter(l=>okIds.includes(l.id)).length;
  h+='<div class="pgr" style="'+dirStyle(d)+'"><div class="pgl"><span>'+DIRS[d].t+'</span><span class="mut">'+dn+' / '+all.length+'</span></div><div class="bar"><i style="width:'+Math.round(dn/Math.max(1,all.length)*100)+'%"></i></div></div>'});
 const prog=h;h='';
 const B=(S.bilans||[]).filter(b=>b.total>0);
 if(!B.length)h+='<p class="mut" style="margin:0;font-size:15px">Ton premier grand test arrive le 7e jour.</p>';
 else{const pc=b=>Math.round(b.score/b.total*100),sh=B.slice(-8),best=B.reduce((a,b)=>pc(b)>pc(a)?b:a,B[0]),avg=Math.round(B.reduce((a,b)=>a+pc(b),0)/B.length);
  h+='<div class="tch">'+sh.map(b=>'<div><span class="tv">'+pc(b)+'</span><i class="'+(b===best?"hl":"")+'" style="height:'+Math.max(6,Math.round(pc(b)*.8))+'px"></i><span>S'+b.week+'</span></div>').join("")+'</div><div class="pgl" style="margin-top:8px;flex-direction:column;align-items:flex-start;gap:2px"><span class="mut">Meilleur : semaine '+best.week+' · '+best.score+' / '+best.total+'</span><span class="mut">Moyenne aux grands tests : '+avg+' %</span></div>'}
 if(B.length)h+='<div class="bls">'+B.slice().reverse().map(b=>'<div class="row"><span class="n">Semaine '+b.week+'<br><span class="mut">'+esc(dayLong(b.date))+'</span></span><b>'+b.score+' / '+b.total+'</b></div>').join("")+'</div>';
 return {prog,tests:h,n:okIds.length,nb:B.length}}
