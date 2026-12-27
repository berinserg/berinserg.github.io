/* Curio · Questionnaire de départ en 7 étapes (profil) */
let ob=null;
function optCard(on,attr,title,sub){return '<button class="optc'+(on?" on":"")+'" '+attr+'><div><b>'+esc(title)+'</b>'+(sub?'<span>'+esc(sub)+'</span>':'')+'</div><span class="ck">'+(on?ic("check",14):"")+'</span></button>'}
/* ---------- Questionnaire : 7 étapes fixes ---------- */
const WHYI={plaisir:"heart",conversation:"chat",actu:"news",concours:"school",travail:"bag",transmettre:"users",debat:"scale",confiance:"star"};
const DIRI={passe:"hour",present:"eye",futur:"rocket"};
const DEEPS=["La Révolution française","L'espace","L'intelligence artificielle","La peinture","Le cerveau","L'économie"];
function obStart(edit){const p=JSON.parse(JSON.stringify(S.profile));if(p.avatar==null)p.avatar=0;if(!p.improve||!p.improve.length)p.improve=IMPROVE.map(x=>x[0]);ob={edit:!!edit,i:0,p,start:"today",slide:0};renderOb()}
function obSteps(){if(ob&&ob.replay)return["intro"];return(ob.edit?[]:["intro","profil"]).concat(["why","dirs","domains","langue","deep","rythme","ready"])}
const tile=(on,attr,icon,title,sub,style)=>'<button class="tile'+(on?" on":"")+'" '+attr+(style?' style="'+style+'"':'')+'><span class="ti-i">'+ic(icon,20)+'</span><b>'+esc(title)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'<span class="ti-k">'+ic("check",13)+'</span></button>';
function renderOb(){
 applyTheme();
 const st=obSteps(),k=st[ob.i],p=ob.p,steps=st.filter(x=>x!=="intro"),n=steps.length,idx=steps.indexOf(k)+1;
 let h="",can=true,next="Continuer";const tg=(a,v)=>a.includes(v);
 if(k==="intro"){h=introHTML();next=(ob.slide||0)<3?"Suivant":"Commencer"}
 else if(k==="profil"){h='<div class="obhero">'+avatarSVG(p.avatar,104)+'</div><h1 class="c">'+(p.name?"Salut, "+esc(p.name)+" !":"Faisons connaissance")+'</h1><p class="tp c">Ton prénom, ton compagnon de route et ta couleur.</p><input id="obn" enterkeyhint="done" maxlength="24" placeholder="Ton prénom" autocomplete="given-name" autocapitalize="words" value="'+esc(p.name)+'" class="obin"><div class="grp">Ton compagnon</div><div class="avg">'+AVATARS.map((a,i)=>'<button class="avb'+(p.avatar===i?" on":"")+'" data-av="'+i+'" aria-label="'+a.n+'">'+avatarSVG(i,52)+'<small>'+a.n+'</small></button>').join("")+'</div><div class="grp">Ta couleur</div><div class="accr">'+Object.entries(ACC).map(([kk,a])=>'<button class="accb'+(S.settings.accent===kk?" on":"")+'" data-acc2="'+kk+'" aria-label="'+a.n+'" style="--c:'+a.c+'"><i></i></button>').join("")+'</div>'}
 else if(k==="why"){h='<h1>Qu\'est-ce qui te motive ?</h1><p class="tp">Choisis tout ce qui te parle.</p><div class="tiles">'+WHY.map(w=>tile(tg(p.why,w[0]),'data-a="why" data-v="'+w[0]+'"',WHYI[w[0]]||"star",w[1])).join("")+'</div>';can=p.why.length>0}
 else if(k==="dirs"){h='<h1>Où veux-tu voyager ?</h1><p class="tp">Une, deux ou les trois.</p><div class="dirs">'+Object.entries(DIRS).map(([kk,d])=>'<button class="dirc'+(tg(p.dirs,kk)?" on":"")+'" data-a="dirs" data-v="'+kk+'" style="'+dirStyle(kk)+'"><span class="di">'+ic(DIRI[kk],24)+'</span><span class="dt"><b>'+esc(d.l)+'</b><small>'+esc(d.s)+'</small></span><span class="ti-k">'+ic("check",14)+'</span></button>').join("")+'</div>'+
   (tg(p.dirs,"passe")?'<div class="grp">Des époques préférées ? <span style="text-transform:none;letter-spacing:0;font-weight:500">(facultatif)</span></div><div class="chips">'+EPOCHS.map(e=>'<button class="qc2'+(tg(p.epochs,e[0])?" on":"")+'" data-a="epochs" data-v="'+e[0]+'">'+esc(e[1])+'</button>').join("")+'</div>':'');can=p.dirs.length>0}
 else if(k==="domains"){const nd=p.domains.length;h='<h1>Quels thèmes t\'attirent ?</h1><p class="tp">Au moins trois.</p><div class="cnt'+(nd>=3?" ok":"")+'">'+nd+' choisi'+(nd>1?"s":"")+(nd<3?' · encore '+(3-nd):'')+'</div>'+DOMAIN_GROUPS.map(g=>'<div class="grp">'+esc(g[0])+'</div><div class="chips">'+g[1].map(d=>'<button class="qc2'+(tg(p.domains,d[0])?" on":"")+'" data-a="domains" data-v="'+d[0]+'">'+esc(d[1])+'</button>').join("")+'</div>').join("");can=nd>=3}
 else if(k==="langue"){const LI={ortho:"abc",vocab:"book",expr:"quote"};h='<h1>Le mot juste</h1><p class="tp">2 à 3 minutes à la fin de chaque séance. Choisis ce que tu veux travailler.</p><div class="tiles one">'+Object.entries(LANGCAT).map(([kk,c])=>tile(tg(p.lang,kk),'data-a="lang" data-v="'+kk+'"',LI[kk],c[0],c[1])).join("")+'</div>';can=p.lang.length>0}
 else if(k==="deep"){h='<h1>Un sujet qui te passionne ?</h1><p class="tp">Facultatif.</p><textarea id="obd" enterkeyhint="done" rows="3" maxlength="140" placeholder="Ce que j\'aimerais vraiment comprendre…">'+esc(p.deep)+'</textarea><div class="grp">Des idées</div><div class="chips">'+DEEPS.map(d=>'<button class="qc2" data-deep="'+esc(d)+'">'+esc(d)+'</button>').join("")+'</div>';next=p.deep?"Continuer":"Passer"}
 else if(k==="rythme"){const tm=p.remind||(ob.edit&&S.settings.remind)||"19:00",on=p.nfOn!==false;
  h='<h1>Ton rythme</h1><p class="tp">Combien de temps par jour, et quand veux-tu qu\'on te le rappelle ?</p><div class="grp">Durée d\'une séance</div><div class="tiles one">'+DUREES.map(d=>tile((p.minutes||"10")===d[0],'data-min="'+d[0]+'"',"clock",d[1],d[2])).join("")+'</div>'+
   '<div class="grp">Rappel quotidien</div><div class="card rmc"><div class="row" style="padding:0"><span class="n"><b>Me le rappeler</b><br><span class="mut">La cloche, en haut de l\'écran</span></span><button class="sw'+(on?" on":"")+'" id="obnf" role="switch" aria-checked="'+on+'"></button></div>'+(on?'<div class="chips rmt">'+[["08:00","Le matin"],["12:30","Le midi"],["19:00","Le soir"],["21:30","Avant de dormir"]].map(x=>'<button class="qc2'+(tm===x[0]?" on":"")+'" data-rt="'+x[0]+'">'+x[1]+' · '+x[0].replace(":","h")+'</button>').join("")+'</div><div class="row" style="padding:12px 0 0"><span class="n">Ou une autre heure</span><input type="time" id="obt" value="'+tm+'" style="width:auto"></div><p class="mut" style="font-size:13px;margin:12px 0 0;line-height:1.4">Après ta première séance, tu pourras aussi être prévenu quand Curio est fermé.</p>':'')+'</div>'}
 else if(k==="ready"){const path=buildPath(p).slice(0,3),nm=nextMonday(),isMon=new Date().getDay()===1;
  h='<div class="obhero sm">'+avatarSVG(p.avatar,76)+'</div><h1 class="c">'+(p.name?esc(p.name)+", ton":"Ton")+' parcours est prêt</h1><p class="tp c">6 séances, puis ton grand test et ton bilan le 7e jour.</p>'+
   (ob.edit?'':'<div class="grp">Quand commences-tu ?</div><div class="tiles">'+tile(ob.start==="today",'data-start="today"',"play","Aujourd'hui","Bilan le "+dayLong(addD(today(),6)))+(isMon?'':tile(ob.start==="monday",'data-start="monday"',"cal","Lundi prochain","Bilan chaque dimanche"))+'</div>')+
   '<div class="grp">Tes premières leçons</div><div class="card" style="padding:4px 16px">'+path.map((id,i)=>'<div class="lrow" style="'+dirStyle(L[id].dir)+'"><span class="nb">'+(i+1)+'</span><span class="rn"><b>'+esc(L[id].title)+'</b><span class="mut">'+esc(meta(L[id]))+'</span></span></div>').join("")+'</div>';next=ob.edit?"Mettre à jour":"C'est parti"}
 const prog=k!=="intro"?'<div class="stp">Étape '+idx+' sur '+n+'</div><div class="prog">'+steps.map((_,j)=>'<i class="'+(j<idx?"on":"")+'"></i>').join("")+'</div>':"";
 document.body.classList.add("obm");root.innerHTML='<div class="ob'+(ob.still?"":" enter")+(k==="intro"?" intro":"")+'">'+prog+h+'<div class="foot">'+(ob.i||ob.edit?'<button class="fromb" id="obb">'+(ob.i?"Retour":"Annuler")+'</button>':'')+'<button class="pbtn" id="obx"'+(can?"":" disabled")+'>'+next+'</button></div></div>';
 if(!ob.still)window.scrollTo(0,0);ob.still=false;if(k==="intro")introBind();
 root.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{grab();const key=b.dataset.a,a=p[key],v=b.dataset.v,i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);snd("tap");
  if(key==="dirs"&&v==="passe"){ob.still=true;keepScroll(renderOb);return}
  b.classList.toggle("on",i<0);const ok=k==="domains"?p.domains.length>=3:k==="epochs"?true:(p[key]||[]).length>0||key==="epochs";const x=$("#obx");if(x&&key!=="epochs")x.disabled=!ok;
  const c=root.querySelector(".cnt");if(c&&k==="domains"){const nd=p.domains.length;c.className="cnt"+(nd>=3?" ok":"");c.textContent=nd+" choisi"+(nd>1?"s":"")+(nd<3?" · encore "+(3-nd):"")}});
 root.querySelectorAll("[data-av]").forEach(b=>b.onclick=()=>{grab();p.avatar=+b.dataset.av;snd("tap");ob.still=true;keepScroll(renderOb)});
 root.querySelectorAll("[data-acc2]").forEach(b=>b.onclick=()=>{grab();S.settings.accent=b.dataset.acc2;save();snd("tap");ob.still=true;keepScroll(renderOb)});
 root.querySelectorAll("[data-start]").forEach(b=>b.onclick=()=>{ob.start=b.dataset.start;ob.still=true;keepScroll(renderOb)});
 root.querySelectorAll("[data-min]").forEach(b=>b.onclick=()=>{p.minutes=b.dataset.min;snd("tap");ob.still=true;keepScroll(renderOb)});
 root.querySelectorAll("[data-rt]").forEach(b=>b.onclick=()=>{p.remind=b.dataset.rt;snd("tap");ob.still=true;keepScroll(renderOb)});
 const obt=$("#obt");if(obt)obt.onchange=()=>{if(/^\d\d:\d\d$/.test(obt.value)){p.remind=obt.value;ob.still=true;keepScroll(renderOb)}};
 const obnf=$("#obnf");if(obnf)obnf.onclick=()=>{p.nfOn=p.nfOn===false;snd("tap");ob.still=true;keepScroll(renderOb)};
 root.querySelectorAll("[data-deep]").forEach(b=>b.onclick=()=>{p.deep=b.dataset.deep;ob.still=true;keepScroll(renderOb)});
 const nmI=$("#obn");if(nmI)nmI.oninput=()=>{const t=nmI.value.trim().split(" ")[0];const h1=root.querySelector("h1.c");if(h1)h1.textContent=t?"Salut, "+t.charAt(0).toUpperCase()+t.slice(1)+" !":"Faisons connaissance"};
 function grab(){const n1=$("#obn");if(n1)p.name=n1.value.replace(/\s+/g," ").trim().slice(0,24).replace(/(^|[\s-])(\S)/g,(m,a,b)=>a+b.toUpperCase());const d=$("#obd");if(d)p.deep=d.value.trim()}
 const bb=$("#obb");if(bb)bb.onclick=()=>{grab();if(ob.i){ob.i--;renderOb()}else{ob=null;shell()}};
 $("#obx").onclick=()=>{grab();if(ob.replay&&k==="intro"&&(ob.slide||0)>=3){ob=null;shell();return}if(k==="intro"&&(ob.slide||0)<3){introNext();return}if(k!=="ready"){ob.i++;renderOb();return}
  const edit=ob.edit;if(p.remind)S.settings.remind=p.remind;S.settings.nfOn=p.nfOn!==false;delete p.remind;delete p.nfOn;if(!p.minutes)p.minutes="10";if(!edit)S.seenV=NEWS[0].v;S.profile=JSON.parse(JSON.stringify(p));
  const done=Object.keys(S.results).filter(id=>S.results[id].ok);
  S.path=[...done,...buildPath(p).filter(id=>!done.includes(id))];S.pos=done.length;
  if(!edit){S.start=ob.start==="monday"?nextMonday():today();S.settings.music=true}
  S.onboarded=true;ob=null;save();tab="today";shell();toast(edit?"Parcours mis à jour":"Bienvenue dans Curio")};
}
/* ---------- Accueil : 3 écrans plus explicites ---------- */
const TEMPS={"5":["option","2 min","2 min","1 min"],"10":["2 min","3 min","3 min","2 min"],"15":["3 min","4 min","5 min","3 min"]};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-imin]");if(!b||!ob)return;ob.p.minutes=b.dataset.imin;const t=TEMPS[ob.p.minutes];document.querySelectorAll("[data-imin]").forEach(x=>x.classList.toggle("on",x===b));document.querySelectorAll(".ia2n").forEach((n,i)=>{n.textContent=t[i];n.classList.remove("pop");void n.offsetWidth;n.classList.add("pop")});snd("tap")});
DIRI.passe="temple";
DIRI.present="globe2";
DIRI.futur="rocket";
