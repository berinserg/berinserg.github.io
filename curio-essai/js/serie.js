/* Curio · Série de jours, record et joker */
/* ---------- Joker de série : protège 1 jour manqué par semaine ---------- */
function streakGap(){const d=days();if(!d.length||d.length>=6||S.settings.demo)return null;const last=[d[d.length-1].date,S.week.grace||""].sort().pop();return last}
/* Historique des jours d'apprentissage (pour la série et son record) : reconstitué une fois, puis tenu à jour */
function logDay(){S.hist=S.hist||[];const t=today();if(!S.hist.includes(t)){S.hist.push(t);S.hist.sort()}}
if(!Array.isArray(S.hist)){S.hist=[...new Set([...Object.values(S.results||{}).map(r=>r&&r.date),...(S.week.days||[]).map(d=>d.date),...(S.bilans||[]).map(b=>b.date)].filter(x=>/^\d{4}-\d\d-\d\d$/.test(x||"")))].sort();if(RAW0)save()};
function streaks(){const h=S.hist||[];let best=0,run=0,prev="";h.forEach(d=>{run=prev&&addD(prev,1)===d?run+1:1;best=Math.max(best,run);prev=d});
 const last=h[h.length-1],cur=last&&(last===today()||last===yest())?run:0;return {cur,best}}
function checkStreak(){const last=streakGap();if(!last||last>=yest())return;
 if(!S.week.joker&&addD(last,1)===yest()){S.week.joker=true;S.week.grace=yest();S.notice="joker";save();return}
 S.week.days=[];S.week.grace="";S.notice="Ta série a été interrompue : ta semaine repart de zéro. Les leçons déjà faites restent acquises.";save()}
