/* Cap — Courbes : dessinées à la largeur réelle de l'écran ; on passe le doigt ou la souris pour lire chaque jour */
var CB=[];
/* series : [{n:nom,c:couleur,v:[…]}], lab : étiquettes, but : ligne d'objectif */
function courbe(series,lab,but){CB.push({s:series,l:lab,b:but});return '<div class="cb" data-cb="'+(CB.length-1)+'" role="img" aria-label="'+esc(series.map(function(s){return s.n+" : "+s.v.join(", ")}).join(". "))+'"></div>'}
/* Courbe douce qui passe par chaque point sans jamais dépasser les vraies valeurs */
function lisse(p){var n=p.length,d=[],m=[],i,o="M"+p[0][0].toFixed(1)+" "+p[0][1].toFixed(1);for(i=0;i<n-1;i++)d.push((p[i+1][1]-p[i][1])/(p[i+1][0]-p[i][0]));
 for(i=0;i<n;i++)m.push(i===0?d[0]||0:i===n-1?d[n-2]:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
 for(i=0;i<n-1;i++){var h=(p[i+1][0]-p[i][0])/3;o+="C"+[p[i][0]+h,p[i][1]+m[i]*h,p[i+1][0]-h,p[i+1][1]-m[i+1]*h,p[i+1][0],p[i+1][1]].map(function(x){return x.toFixed(1)}).join(" ")}return o}
function pas(m){var p=[1,2,5,10,20,25,50,100,200,250,500,1000,2000,5000];for(var i=0;i<p.length;i++)if(m/p[i]<=4)return p[i];return Math.ceil(m/4)}
function tracer(){document.querySelectorAll(".cb").forEach(function(d){var g=CB[+d.dataset.cb],w=d.clientWidth;if(!g||!w||d._w===w)return;d._w=w;var n=g.l.length,H=138,T=22,G=30,W=w-G-8,m=Math.max.apply(0,[g.b||1,1].concat([].concat.apply([],g.s.map(function(s){return s.v})))),p=pas(m),M=Math.ceil(m/p)*p,X=function(i){return G+(n<2?W/2:i*W/(n-1))},Y=function(v){return T+H-v/M*H},h="",k=Math.ceil(n*24/W);
 for(var v=0;v<=M;v+=p)h+='<path d="M'+G+" "+Y(v)+"H"+(G+W)+'" stroke="var(--l)"/><text x="'+(G-8)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+v+'</text>';
 if(g.b)h+='<path d="M'+G+" "+Y(g.b)+"H"+(G+W)+'" stroke="var(--m)" stroke-dasharray="3 4"/>';
 g.s.forEach(function(s,j){var a=lisse(s.v.map(function(v,i){return[X(i),Y(v)]}));if(!j&&g.s.length===1)h+='<path d="'+a+"L"+X(n-1)+" "+Y(0)+"L"+X(0)+" "+Y(0)+'Z" fill="'+s.c+'" opacity=".12"/>';h+='<path class="tr" pathLength="1" d="'+a+'" fill="none" stroke="'+s.c+'" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>'});
 g.l.forEach(function(l,i){if((n-1-i)%k===0)h+='<text x="'+X(i)+'" y="'+(T+H+17)+'" text-anchor="middle">'+esc(l)+'</text>'});
 d.innerHTML='<svg width="'+w+'" height="178" aria-hidden="true">'+h+'<g class="cu"></g></svg>';
 var q=d.querySelector(".cu");function lit(e){var r=d.getBoundingClientRect(),i=Math.max(0,Math.min(n-1,Math.round((e.clientX-r.left-G)/(W/Math.max(1,n-1))))),x=X(i),t=g.l[i]+" : "+g.s.map(function(s){return (g.s.length>1?s.n+" ":"")+s.v[i]}).join(", "),an=x<w*.25?"start":x>w*.75?"end":"middle";
  q.innerHTML='<path d="M'+x+" "+T+"V"+(T+H)+'" stroke="var(--m)" opacity=".5"/>'+g.s.map(function(s){return '<circle cx="'+x+'" cy="'+Y(s.v[i])+'" r="4" fill="'+s.c+'" stroke="var(--b)" stroke-width="2"/>'}).join("")+'<text x="'+x+'" y="12" text-anchor="'+an+'" style="fill:var(--t);font-weight:600;font-size:12px">'+esc(t)+'</text>'}
 d.onpointermove=lit;d.onpointerdown=lit;d.onpointerleave=function(){q.innerHTML=""}})}
function mini(v,c){var m=Math.max.apply(0,[1].concat(v)),n=v.length;return '<svg class="mv" width="100%" height="22" viewBox="0 0 100 22" preserveAspectRatio="none" aria-hidden="true"><path d="'+lisse(v.map(function(y,i){return[n<2?50:i*100/(n-1),20-y/m*18]}))+'" fill="none" stroke="'+(c||"var(--a)")+'" stroke-width="1.8" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>'}
addEventListener("resize",function(){clearTimeout(tracer.t);tracer.t=setTimeout(tracer,120)});
