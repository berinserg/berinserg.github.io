/* Curio · Question du jour */
/* ---------- Question du jour ---------- */
const qodEx=l=>l?l.ex.find(e=>e.t==="qcm"||e.t==="vf"):null;
function qodCard(l){const x=qodEx(l);if(!x)return"";const st=S.qod&&S.qod.date===today()&&S.qod.id===l.id?S.qod:null;
 let h='<div class="card qod"><div class="mut">La question du jour</div><div class="q" style="font-size:17px;margin:6px 0 12px">'+esc(x.q)+'</div>';
 if(x.t==="vf")h+='<div class="vf">'+[[true,"Vrai"],[false,"Faux"]].map(([v,t])=>'<button class="opt'+(st?(v===x.a?" okk":v===st.ans?" ko":""):"")+'" data-qod="'+v+'"'+(st?" disabled":"")+'>'+t+'</button>').join("")+'</div>';
 else h+=x.o.map((o,i)=>'<button class="opt'+(st?(i===x.a?" okk":i===st.ans?" ko":""):"")+'" data-qod="'+i+'"'+(st?" disabled":"")+'>'+esc(o)+'</button>').join("");
 if(st)h+='<p class="mut" style="font-size:15px;margin:4px 0 0">'+(st.ok?"Bien vu ! +2 points. ":"Pas cette fois. ")+'L\'explication complète t\'attend dans la séance.</p>';
 return h+'</div>'}
