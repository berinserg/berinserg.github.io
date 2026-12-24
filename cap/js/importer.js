/* Cap — Import : calendrier Apple (.ics) et textes préparés par Claude */
var APN={curio:"Curio",mb:"MonBudget",insta:"Instagram",bsg:"Berinserg"};
function hid(s){var a=5381,b=52711;for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);a=(a*33)^c;b=(b*31)^c;a|=0;b|=0}return "i"+(a>>>0).toString(36)+(b>>>0).toString(36)}
function sansE(s){return s.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu,"").replace(/[ \t]+/g," ").replace(/^ /gm,"").trim()}
function icsD(p,v){/* heure de Paris telle qu'écrite ; les heures en UTC sont converties à l'heure de l'appareil */
 var m=/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)(Z?))?/.exec(v);if(!m)return null;if(!m[4])return{d:m[1]+"-"+m[2]+"-"+m[3],h:null};
 if(m[7]){var x=new Date(Date.UTC(+m[1],m[2]-1,+m[3],+m[4],+m[5]));return{d:x.toLocaleDateString("sv"),h:x.toTimeString().slice(0,5)}}
 return{d:m[1]+"-"+m[2]+"-"+m[3],h:m[4]+":"+m[5]}}
var JIC={SU:0,MO:1,TU:2,WE:3,TH:4,FR:5,SA:6};
function icsR(v,s){var q={};v.split(";").forEach(function(x){var i=x.indexOf("=");q[x.slice(0,i)]=x.slice(i+1)});var i=+(q.INTERVAL||1),u=q.UNTIL?icsD("",q.UNTIL).d:null,r=null,by=(q.BYDAY||"").split(",").filter(Boolean);
 if(q.FREQ==="DAILY"&&!by.length)r={f:"d",i:i};
 else if(q.FREQ==="WEEKLY")r={f:"w",i:i,w:by.length?by.map(function(x){return JIC[x.slice(-2)]}):[dW(s.d)]};
 else if(q.FREQ==="MONTHLY"&&i===1&&by.length===1){var n=parseInt(by[0],10)||+(q.BYSETPOS||0);if(n>0)r={f:"m",n:n,w:JIC[by[0].slice(-2)]}}
 if(!r)return null;if(u)r.u=u;
 if(q.COUNT){var c=+q.COUNT,d=s.d,t={d:s.d,r:r};for(var k=0;k<4000&&c>0;k++){if(tombe(t,d)&&--c===0)break;d=dAdd(d,1)}r.u=d}
 return r}
function detail(t){t=t.replace(/\r/g,"");var i=t.search(/à copier\s*:/i),p="",n=t;
 if(i>=0){var r=t.slice(i).replace(/^à copier\s*:\s*/i,""),j=r.search(/\n\s*\n[^\n]*à copier\s*:/i);p=(j>=0?r.slice(0,j):r).trim();n=t.slice(0,t.lastIndexOf("\n",i)+1)+(j>=0?r.slice(j).trim():"")}
 var m=/mod[èe]le[^\n]*?\b(Opus|Sonnet|Haiku)\b/i.exec(t);return{p:p,n:sansE(n).replace(/\n{3,}/g,"\n\n"),m:m?m[1][0].toUpperCase()+m[1].slice(1).toLowerCase():""}}
/* Ne garde que les événements Berinserg, à partir d'aujourd'hui */
function lireICS(txt,auj){var L=txt.replace(/\r\n/g,"\n").replace(/\n[ \t]/g,"").split("\n"),ev=[],c=null,al=0,rate=0;
 L.forEach(function(l){if(l==="BEGIN:VEVENT"){c={x:[],al:[]};return}if(!c)return;if(l==="END:VEVENT"){ev.push(c);c=null;return}
  if(l==="BEGIN:VALARM"){al=1;return}if(l==="END:VALARM"){al=0;return}
  var i=l.search(/:/),q=/^([^:"]|"[^"]*")*/.exec(l)[0].length;i=q<l.length?q:i;var a=l.slice(0,i),v=l.slice(i+1),k=a.split(";")[0];
  if(al){var g=k==="TRIGGER"&&/^-?P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:\d+S)?)?$/.exec(v);if(g)c.al.push((+g[1]||0)*1440+(+g[2]||0)*60+(+g[3]||0));return}
  if(k==="SUMMARY"||k==="DESCRIPTION")c[k]=v.replace(/\\n/gi,"\n").replace(/\\([,;\\])/g,"$1");
  else if(k==="DTSTART")c.s=icsD(a,v);else if(k==="RRULE")c.r=v;else if(k==="UID")c.u=v;else if(k==="RECURRENCE-ID")c.rid=icsD(a,v);
  else if(k==="EXDATE")v.split(",").forEach(function(x){var y=icsD(a,x);if(y)c.x.push(y.d)});else if(k==="STATUS")c.st=v});
 var T=[],par={};
 ev.forEach(function(e){var s=e.SUMMARY||"";if(!e.s||!e.s.h||e.st==="CANCELLED"||!/📚|📸|🛠|berinserg/iu.test(s))return;
  var D=detail(e.DESCRIPTION||""),nu=sansE(s),ap=/📸/u.test(s)?"insta":/^Curio\b/i.test(nu)||/·\s*Curio\b/i.test(nu)?"curio":/·\s*MonBudget\b/i.test(nu)?"mb":"bsg";
  var t={id:hid((e.u||s)+(e.rid?"@"+e.rid.d:"")),t:nu.replace(/^(Berinserg|Curio)\s*·\s*/i,"").replace(/^(Curio|MonBudget)\s*:\s*/i,""),a:ap,d:e.s.d,h:e.s.h,m:D.m,p:D.p,n:D.n,al:e.al.length?Math.min.apply(0,e.al):5,ex:{}};
  t.t=t.t.charAt(0).toUpperCase()+t.t.slice(1);
  if(e.r&&!e.rid){t.r=icsR(e.r,e.s);if(!t.r)rate++;e.x.forEach(function(d){t.ex[d]={x:1,ts:1}});par[e.u]=t;if(t.r&&t.d<auj){if(t.r.i>1){while(t.d<auj&&dAdd(t.d,7*t.r.i)<=auj)t.d=dAdd(t.d,7*t.r.i)}else t.d=auj}}
  if(/✅/u.test(s))t.ex[t.d]={ok:1,ts:1};
  t._r=e.rid&&{u:e.u,d:e.rid.d};T.push(t)});
 T.forEach(function(t){if(t._r&&par[t._r.u])par[t._r.u].ex[t._r.d]={x:1,ts:1};delete t._r});
 return{t:T.filter(function(t){return t.r?(!t.r.u||t.r.u>=auj):t.d>=auj}),rate:rate}}
if(typeof module!=="undefined")module.exports={lireICS:lireICS,detail:detail};
