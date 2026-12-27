/* Curio · Points de savoir, rangs et niveaux par domaine */
/* ---------- Points de savoir et niveaux ---------- */
const RANKS=[["Curieux",0,"Tu as ouvert la porte : chaque séance compte."],["Apprenti",120,"Tu poses des bases solides, sujet après sujet."],["Éclairé",350,"Tu relies les idées entre elles et tu sais en parler."],["Cultivé",800,"Ta culture devient une vraie aisance au quotidien."],["Érudit",1600,"Tu maîtrises, tu transmets, tu creuses encore."]];
function rankOf(x){let i=0;RANKS.forEach((r,j)=>{if(x>=r[1])i=j});const nx=RANKS[i+1];return {i,name:RANKS[i][0],txt:RANKS[i][2],next:nx?nx[1]:null,nextName:nx?nx[0]:null,prog:nx?Math.min(1,(x-RANKS[i][1])/(nx[1]-RANKS[i][1])):1}}
let pendingRank=null;
function addXP(n){if(!n)return;const b=rankOf(S.xp||0).i;S.xp=(S.xp||0)+n;const a=rankOf(S.xp);if(a.i>b)pendingRank=a;save()}
const DLV=[0,40,100,180,300,450,650,900];
function lvOf(x){let i=0;DLV.forEach((t,j)=>{if(x>=t)i=j});const nx=DLV[i+1];return {lv:i+1,prog:nx?Math.min(1,(x-DLV[i])/(nx-DLV[i])):1}}
function addDomXP(l,n){l.tags.slice(0,2).forEach(t=>{S.dxp[t]=(S.dxp[t]||0)+n})}
