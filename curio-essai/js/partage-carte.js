/* Curio · Partage d'une carte en image (1080 × 1350, format 4:5) : cartes de leçon et cartes « Le mot juste » */
/* La carte est redessinée sur un canvas avec les mêmes proportions que .hc dans style.css (u = 1 % de la largeur). */
const FOIL2=["#ff7ac6","#ffd36e","#7cf5c8","#6ec3ff","#b58cff"],FOIL3=["#ffd36e","#fff1b0","#ff9ec4","#9eead9"];
const FRAMES=[[["#f6f6f9",0],["#b5b9c7",.5],["#eceef3",1]],[["#dcefff",0],["#5b9dff",.4],["#cfe0ff",.65],["#3d6ddf",1]],[["#ffc6ea",0],["#9b6bff",.3],["#6ec3ff",.55],["#ffd36e",.8],["#ff9ec4",1]],[["#fff4c2",0],["#f2b53a",.25],["#fff1b0",.5],["#c98a12",.75],["#ffe58a",1]]];
const GEMC=["#ffffff","#d6ebff","#ffe0f5","#ffd24a"];
function svgImg(s,w,h,col){return new Promise(r=>{s=s.replace(/<svg([^>]*)>/,(m,a)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"'+a.replace(/ (width|height|xmlns)="[^"]*"/g,"")+'>').replace(/currentColor/g,col||"#fff");
 const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)})}
/* Ce qu'il faut dessiner : d = {t, n, pill, icon, col:{d1,d2,b1,b2}, name | (g, title, sub), art} */
function cardInfo(l){const c=DIRC[l.dir];return {t:rarityOf(l.id),n:LESSONS.indexOf(l)+1,pill:DIRS[l.dir].t,icon:DIRI[l.dir],col:{d1:c.c1,d2:c.c2,b1:c.bg1,b2:c.bg2},name:l.title,art:cardArt(l),res:S.results[l.id]||null}}
function langInfo(it){const c=LCC[it.cat]||LCC.expr;return {t:Math.max(0,lRar(it.id)),n:LANG.indexOf(it)+1,pill:LANGCAT[it.cat][0],icon:{ortho:"abc",vocab:"book",expr:"quote"}[it.cat],col:{d1:c.d1,d2:c.d2,b1:c.b1,b2:c.b2},g:LCG[it.cat],title:lcTitle(it),sub:nbT(it.tip||it.rule||"")}}
const cvF=(w,s)=>w+" "+s+"px -apple-system,BlinkMacSystemFont,'SF Pro Display','Helvetica Neue',system-ui,sans-serif";
const cvA=(h,a)=>{const n=parseInt(h.slice(1),16);return "rgba("+(n>>16)+","+(n>>8&255)+","+(n&255)+","+a+")"};
function cvT(c,t,x,y,font,col,al,ls){c.font=font;c.fillStyle=col;c.textAlign=al||"left";const s="letterSpacing" in c;if(s)c.letterSpacing=(ls||0)+"px";c.fillText(t,x,y);if(s)c.letterSpacing="0px"}
function cvR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
/* Dégradé orienté comme en CSS (angle en degrés) */
function cvLin(c,x,y,w,h,deg){const a=deg*Math.PI/180,s=Math.sin(a),k=-Math.cos(a),n=(Math.abs(w*s)+Math.abs(h*k))/2,X=x+w/2,Y=y+h/2;return c.createLinearGradient(X-s*n,Y-k*n,X+s*n,Y+k*n)}
/* Halo elliptique : centre et rayons en fraction de la boîte, transparent à « end » */
function cvHalo(c,x,y,w,h,cx,cy,rx,ry,col,end,al){c.save();c.translate(x+w*cx,y+h*cy);c.scale(w*rx,h*ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,cvA(col,al||1));g.addColorStop(end,cvA(col,0));c.fillStyle=g;c.fillRect(-9,-9,18,18);c.restore()}
/* Texte coupé proprement en n lignes au plus (… si besoin) */
function cvWrap(c,t,max,n){const L=[];let k="";String(t).split(" ").forEach(w=>{const q=k?k+" "+w:w;if(k&&c.measureText(q).width>max){L.push(k);k=w}else k=q});if(k)L.push(k);
 if(L.length>n){L.length=n;let e=L[n-1];while(e&&c.measureText(e+"…").width>max)e=e.replace(/\s*\S$/,"");L[n-1]=e.replace(/[\s,;:.]+$/,"")+"…"}return L}
async function drawHolo(c,d,x,y,w){
 const u=w/100,h=w*88/63,R=6.9*u,{d1,d2,b1,b2}=d.col,lang=!!d.title,t=d.t;
 const [art,icon]=await Promise.all([d.art?svgImg(d.art,1280,960):null,svgImg(ic(d.icon,24),192,192)]);
 /* Ombre puis cadre */
 c.save();c.shadowColor=t===3?"rgba(242,181,58,.5)":"rgba(10,8,30,.38)";c.shadowBlur=9*u;c.shadowOffsetY=3.4*u;cvR(c,x,y,w,h,R);c.fillStyle="#888";c.fill();c.restore();
 c.save();cvR(c,x,y,w,h,R);c.clip();
 const fr=cvLin(c,x,y,w,h,145);(lang&&t===0?[["#ffffff",0],["#eef0f6",1]]:FRAMES[t]).forEach(([k,p])=>fr.addColorStop(p,k));c.fillStyle=fr;c.fillRect(x,y,w,h);
 /* Intérieur */
 const ix=x+w*.046,iy=y+h*.033,iw=w-2*(ix-x),ih=h-2*(iy-y),ir=(lang?3.8:4.5)*u;
 c.save();cvR(c,ix,iy,iw,ih,ir);c.clip();c.fillStyle=b1;c.fillRect(ix,iy,iw,ih);
 if(lang){cvHalo(c,ix,iy,iw,ih,0,1,1.1,.9,b2,.7);cvHalo(c,ix,iy,iw,ih,1,0,1.2,.7,d2,.55)}
 else{cvHalo(c,ix,iy,iw,ih,1,1,.9,.6,d1,.75);cvHalo(c,ix,iy,iw,ih,.2,0,1.1,.7,b2,.7)}
 const px=ix+4.5*u,pw=iw-9*u,py=iy+4.5*u;
 if(lang){c.save();c.globalAlpha=.13;let z=30;const gf=()=>"900 "+z*u+"px Georgia,'Times New Roman',serif";c.font=gf();while(c.measureText(d.g).width>pw&&z>14){z-=1;c.font=gf()}c.fillStyle="#fff";c.textAlign="center";c.fillText(d.g,ix+iw/2,iy+18*u+z*.82*u);c.restore()}
 /* Étiquette et gemmes */
 const ph=9.6*u,pt=d.pill.toUpperCase(),ps=pt.length>8?5.2:6.4,pf=cvF(800,ps*u),sp="letterSpacing" in c?.06*ps*u:0;c.font=pf;const tw=c.measureText(pt).width+sp*pt.length;
 cvR(c,px,py,2*u+6.6*u+1.5*u+tw+3*u,ph,ph/2);c.fillStyle="rgba(255,255,255,.16)";c.fill();
 if(icon)c.drawImage(icon,px+2*u,py+(ph-6.6*u)/2,6.6*u,6.6*u);
 c.save();c.textBaseline="alphabetic";cvT(c,pt,px+10.1*u,py+ph/2+ps*.355*u,pf,"#fff","left",sp);c.restore();
 c.fillStyle=GEMC[t];if(t>=3){const s=8*u;c.save();c.translate(px+pw-s,py+(ph-s)/2);c.scale(s/16,s/16);c.fill(new Path2D("M8 0l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L8 12.4 3 15.2l1.2-5.6L0 5.8l5.6-.6z"));c.restore()}
 else for(let i=0;i<=t;i++){const gw=5.4*u,gh=6.3*u;c.save();c.translate(px+pw-gw-(t-i)*(gw+.9*u),py+(ph-gh)/2);c.scale(gw/12,gh/14);c.fill(new Path2D("M6 0 12 7 6 14 0 7Z"));c.restore()}
 /* Pied */
 const fy=iy+ih-3.5*u,ff=cvF(700,5.4*u);c.save();c.globalAlpha=.85;cvT(c,RAR[t].n.toUpperCase(),px,fy-1.2*u,ff,"#fff","left",.32*u);cvT(c,"N° "+String(d.n).padStart(2,"0"),px+pw+(sp?.32*u:0),fy-1.2*u,ff,"#fff","right",.32*u);c.restore();
 const ly=fy-8.6*u;c.fillStyle="rgba(255,255,255,.22)";c.fillRect(px,ly,pw,.4*u);
 if(lang){let z=12.5,T;do{c.font=cvF(800,z*u);T=cvWrap(c,d.title,pw-2*u,9);z-=.5}while((T.length>3||T.some(q=>c.measureText(q).width>pw-2*u))&&z>7);z+=.5;
  c.font=cvF(500,5.4*u);const s=d.sub?cvWrap(c,d.sub,pw-2*u,4):[];let yy=ly-3.4*u-(s.length?(s.length-1)*7.3*u:0);
  c.save();c.globalAlpha=.9;s.forEach((q,i)=>cvT(c,q,px+u,yy+i*7.3*u,cvF(500,5.4*u),"#fff"));c.restore();
  if(s.length)yy-=9*u;T.slice().reverse().forEach((q,i)=>cvT(c,q,px+u,yy-i*z*1.05*u,cvF(800,z*u),"#fff","left",-.02*z*u))}
 else{const ay=py+ph+3.5*u,ah=pw*.75;c.save();cvR(c,px,ay,pw,ah,3*u);c.clip();c.fillStyle="rgba(0,0,0,.22)";c.fillRect(px,ay,pw,ah);cvHalo(c,px,ay,pw,ah,.3,.2,.9,.9,"#ffffff",.6,.12);
  if(art)c.drawImage(art,px,ay,pw,ah);c.restore();cvR(c,px+.3*u,ay+.3*u,pw-.6*u,ah-.6*u,2.7*u);c.strokeStyle="rgba(255,255,255,.22)";c.lineWidth=.6*u;c.stroke();
  let z=9.4,T;do{c.font=cvF(800,z*u);T=cvWrap(c,d.name,pw,9);z-=.4}while((T.length>3||T.some(q=>c.measureText(q).width>pw))&&z>6);z+=.4;const y0=ay+ah+3.5*u+z*.95*u;T.slice(0,3).forEach((q,i)=>cvT(c,q,px,y0+i*z*1.12*u,cvF(800,z*u),"#fff","left",-.01*z*u))}
 if(t===3){cvR(c,ix+.6*u,iy+.6*u,iw-1.2*u,ih-1.2*u,ir-.6*u);c.strokeStyle="rgba(255,214,110,.65)";c.lineWidth=1.2*u;c.stroke()}
 c.restore();
 /* Reflet holographique selon la rareté */
 if(t===1){c.save();c.globalCompositeOperation="overlay";c.globalAlpha=.5;c.strokeStyle="rgba(160,210,255,.8)";c.lineWidth=.75*u;const a=30*Math.PI/180;c.translate(x+w/2,y+h/2);c.rotate(a);for(let k=-120;k<120;k+=7.6){c.beginPath();c.moveTo(k*u,-120*u);c.lineTo(k*u,120*u);c.stroke()}c.restore()}
 if(t>=2){const C=t===2?FOIL2:FOIL3,st=t===2?.07:.06,g=cvLin(c,x-w*.8,y-h*.5,w*3,h*3,115);let i=0;for(let p=0;p<=1.0001;p+=st)g.addColorStop(Math.min(1,p),C[i++%C.length]);
  c.save();c.globalCompositeOperation="color-dodge";c.globalAlpha=t===2?.34:.4;c.fillStyle=g;c.fillRect(x,y,w,h);c.restore();
  c.save();c.globalAlpha=t===2?.2:.26;c.fillStyle=t===2?"#fff":"#fff0b4";const q=(t===2?4.8:3.6)*u;for(let a=q/2;a<w;a+=q)for(let b=q/2;b<h;b+=q){c.beginPath();c.arc(x+a,y+b,.32*u,0,7);c.fill()}c.restore()}
 const gl=c.createRadialGradient(x+w*.5,y+h*.22,0,x+w*.5,y+h*.22,w*.8);gl.addColorStop(0,"rgba(255,255,255,.6)");gl.addColorStop(1,"rgba(255,255,255,0)");c.save();c.globalCompositeOperation="overlay";c.globalAlpha=.4;c.fillStyle=gl;c.fillRect(x,y,w,h);c.restore();
 c.restore()}
async function drawCardShare(d){
 const W=1080,H=1350,M=84,cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d"),D=isDark();
 const tx=D?"#fff":"#111114",ac=D?"#cecbf6":"#3c3489",mu=D?"rgba(255,255,255,.64)":"#6b6b72";
 if(D){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#26215c");g.addColorStop(1,"#0b0b14");c.fillStyle=g}else c.fillStyle="#f5f3ee";c.fillRect(0,0,W,H);
 /* Halo à la couleur de la carte */
 const hl=(x,y,r,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,cvA(d.col.d2,a));g.addColorStop(1,cvA(d.col.d2,0));c.fillStyle=g;c.fillRect(0,0,W,H)};hl(W*.86,0,W*1.05,D?.5:.75);hl(W*.1,H*.62,W*.8,D?.16:.35);
 /* En-tête : logo Horizon + date, comme la carte de profil */
 c.save();c.translate(M-5,46);c.scale(.56,.56);[["M14 80A36 36 0 0 1 86 80H78A28 28 0 0 0 22 80Z",D?"rgba(255,255,255,.6)":"#9a9aa3"],["M28 80A22 22 0 0 1 72 80H64A14 14 0 0 0 36 80Z",D?"rgba(255,255,255,.85)":"#3b3b42"],["M42 80A8 8 0 0 1 58 80Z",D?"#fff":"#0b0b0d"]].forEach(([p,f])=>{c.fillStyle=f;c.fill(new Path2D(p))});c.restore();
 cvT(c,"CURIO",M+62,98,cvF(700,28),ac,"left",6);
 cvT(c,new Date().toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"numeric"}).toUpperCase().replace(".",""),W-M,98,cvF(600,24),mu,"right",3);
 const r=d.res&&d.res.total?d.res:null,cw0=r?620:660;
 await drawHolo(c,d,(W-cw0)/2,r?160:170,cw0);
 const nm=(S.profile.name||"").trim(),y0=r?1128:1202;
 cvT(c,"Carte "+RAR[d.t].n,W/2,y0,cvF(800,72),tx,"center",-2);
 cvT(c,nm?"Dans la collection de "+nm:"Dans ma collection Curio",W/2,y0+56,cvF(600,32),ac,"center");
 /* Résultat à la leçon : de quoi se comparer */
 if(r){const ok=r.score>=r.total,t=ok?"Sans faute · "+r.score+" / "+r.total:r.score+" / "+r.total+" bonnes réponses",f=cvF(700,30);c.font=f;const w=c.measureText(t).width+64,x=(W-w)/2,y=y0+94;
  cvR(c,x,y,w,62,31);c.fillStyle=ok?cvA(d.col.d1,D?.9:1):(D?"rgba(255,255,255,.1)":"#ffffff");c.fill();if(!ok&&!D){c.strokeStyle="#e3e0d9";c.lineWidth=2;c.stroke()}
  cvT(c,t,W/2,y+41,f,ok?"#fff":tx,"center")}
 return cv}
const shareLesson=l=>shareImage("Ma carte "+RAR[rarityOf(l.id)].n,"curio-carte-"+l.id+".png",()=>drawCardShare(cardInfo(l)));
const shareLang=it=>shareImage("Ma carte "+RAR[Math.max(0,lRar(it.id))].n,"curio-carte-"+it.id+".png",()=>drawCardShare(langInfo(it)));
const shareBtn=(attr,cls)=>'<button class="'+(cls||"fromb")+'" '+attr+'>'+ic("share",18)+'Partager ma carte</button>';
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-shcard],[data-shlang]");if(!b)return;
 if(b.dataset.shcard){const l=L[b.dataset.shcard];if(l&&rarityOf(l.id)>=0)shareLesson(l)}else{const it=LANG.find(x=>x.id===b.dataset.shlang);if(it)shareLang(it)}});
