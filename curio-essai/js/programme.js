/* Curio · Parcours personnalisé : ordre des leçons, semaine de 6 séances, révision, leçon du jour */
/* ---------- Parcours personnalisé ---------- */
function buildPath(p){
 const words=(p.deep||"").toLowerCase().split(/[^a-zàâçéèêëîïôûùüÿœ0-9]+/).filter(w=>w.length>=4);
 const sc=l=>{let s=0;if(p.dirs.includes(l.dir))s+=4;s+=Math.min(2,l.tags.filter(t=>p.domains.includes(t)).length)*2;if(l.epochs.some(e=>p.epochs.includes(e)))s+=1;
  const txt=(l.title+" "+l.hook+" "+l.read.map(r=>r.join(" ")).join(" ")).toLowerCase();if(words.some(w=>txt.includes(w)))s+=5;if(l.full)s+=.5;return s};
 const rankList=list=>{const ranked=list.map((l,i)=>({l,i,s:sc(l)})).sort((a,b)=>b.s-a.s||a.i-b.i).map(x=>x.l);
  const chosen=ranked.filter(l=>p.dirs.includes(l.dir)),others=ranked.filter(l=>!p.dirs.includes(l.dir));
  const buckets=p.dirs.map(d=>chosen.filter(l=>l.dir===d)),mixed=[];
  while(buckets.some(b=>b.length))buckets.forEach(b=>{if(b.length)mixed.push(b.shift())});
  return [...mixed,...others]};
 /* Semaines fixes (contenu/socle.js) : on suit les semaines dans l'ordre, et on trie seulement à l'intérieur de chacune */
 if(typeof SEMAINES!=="undefined"&&SEMAINES.length){const inW=new Set(),out=[];
  SEMAINES.forEach(w=>{const ls=w.lecons.map(id=>LESSONS.find(l=>l.id===id)).filter(Boolean);ls.forEach(l=>inW.add(l.id));out.push(...rankList(ls))});
  out.push(...rankList(LESSONS.filter(l=>!inW.has(l.id))));return out.map(l=>l.id)}
 return rankList(LESSONS).map(l=>l.id);
}
/* ---------- Semaine : 6 séances d'affilée, le 7e jour bilan ---------- */
const days=()=>S.week.days;
const doneToday=()=>days().length&&days()[days().length-1].date===today();
const started=()=>S.settings.demo||!S.start||S.start<=today();
const bilanReady=()=>days().length>=6&&(S.settings.demo||today()>days()[5].date);
/* Parcours : les leçons faites restent à leur place ; la suite suit l'ordre des semaines.
   Si une leçon prévue n'est pas chargée (fichier absent), on ne touche à rien. */
function syncPath(){try{if(!S.path.length||!(S.profile.dirs||[]).length)return;const ids=new Set(LESSONS.map(l=>l.id));
 if(S.path.slice(S.pos).some(id=>!ids.has(id)))return;
 const done=S.path.slice(0,S.pos).filter(id=>ids.has(id)),np=[...done,...buildPath(S.profile).filter(id=>!done.includes(id))];
 let ch=S.pv!==2;if(np.join()!==S.path.join()){safeCopy(S.pv===2?"nouveau-contenu":"semaines");S.path=np;S.pos=done.length;ch=true}
 S.pv=2;if(ch)save()}catch(e){}}
syncPath();
/* Semaine de révision : quand toutes les leçons disponibles sont faites, chaque séance reprend
   une leçon déjà faite, en commençant par les moins bien réussies. La série et le grand test continuent. */
const inRevision=()=>S.path.length>0&&S.pos>=S.path.length;
function revPick(){const wk=new Set(days().map(d=>d.id));
 const c=S.path.filter(id=>L[id]&&S.results[id]&&S.results[id].ok&&!wk.has(id));
 c.sort((a,b)=>{const ra=S.results[a],rb=S.results[b],x=ra.score/(ra.total||1),y=rb.score/(rb.total||1);return x-y||String(ra.date).localeCompare(String(rb.date))});
 return c.length?L[c[0]]:null}
const currentLesson=()=>{const id=S.path[S.pos];if(id)return L[id]||null;return inRevision()?revPick():null};
function weekStart(){return days().length?days()[0].date:(S.start&&S.start>today()?S.start:today())}
