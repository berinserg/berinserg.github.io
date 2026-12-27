/* Curio · Actions des boutons (bind) */
/* ---------- Actions ---------- */
function bind(){
 root.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
 root.querySelectorAll("[data-rg]").forEach(b=>b.onclick=()=>rgo(b.dataset.rg));
 root.querySelectorAll("[data-acc]").forEach(b=>b.onclick=()=>{S.settings.accent=b.dataset.acc;save();applyAccent();render();snd("tap")});
 root.querySelectorAll("[data-dur]").forEach(b=>b.onclick=()=>{S.profile.minutes=b.dataset.dur;save();render()});
 root.querySelectorAll("[data-qod]").forEach(b=>b.onclick=()=>{const l=currentLesson(),x=qodEx(l);if(!x)return;const v=x.t==="vf"?b.dataset.qod==="true":+b.dataset.qod,ok=v===x.a;S.qod={date:today(),id:l.id,ans:v,ok};if(ok)addXP(2);snd(ok?"ok":"ko");save();render()});
 root.querySelectorAll("[data-card]").forEach(b=>b.onclick=()=>openCard(L[b.dataset.card]));
 const rmd=$("#rmd");if(rmd)rmd.onchange=()=>{if(/^\d\d:\d\d$/.test(rmd.value)){S.settings.remind=rmd.value;S.settings.remindSet=true;save();toast("Heure enregistrée")}};
 root.querySelectorAll("[data-avs]").forEach(b=>b.onclick=()=>{S.profile.avatar=+b.dataset.avs;save();snd("tap");render()});
 root.querySelectorAll("[data-vc]").forEach(b=>b.onclick=()=>{S.settings.voiceURI=b.dataset.vc;save();pickVoice();render();sayDemo()});
 root.querySelectorAll("[data-rate]").forEach(b=>b.onclick=()=>{S.settings.rate=+b.dataset.rate;save();render();sayDemo()});
 root.querySelectorAll("[data-theme]").forEach(b=>b.onclick=()=>{S.settings.theme=b.dataset.theme;save();render()});
 const nm=$("#nm");if(nm)nm.onchange=()=>{S.profile.name=nm.value.replace(/\s+/g," ").trim().slice(0,24);save();render();toast(S.profile.name?"Prénom enregistré":"Prénom retiré")};
 root.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>{const a=b.dataset.act,id=b.dataset.id;
  if(a==="start")openLesson(L[id],"daily");
  if(a==="open")openLesson(L[id],S.results[id]&&S.results[id].ok?"reread":"preview");
  if(a==="review")openLesson(L[id],"review");
  if(a==="bilan")openBilan();
  if(a==="words")openWordQuiz();
  if(a==="deck")openWordDeck();
  if(a==="dismiss"){S.notice="";save();render()}
  if(a==="ck")ckGo(b.dataset.k);
  if(a==="nostart"){S.noStart=true;save();render();toast("Liste masquée")}
  if(a==="replay")replayIntro();
  if(a==="startnow"){S.start=today();save();render();toast("C'est parti !")}
  if(a==="redo")obStart(true);
  if(a==="demo"){S.settings.demo=!S.settings.demo;save();render()}
  if(a==="saydemo")sayDemo();
  if(a==="sound"){S.settings.sound=!S.settings.sound;save();render();snd("ok")}
  if(a==="nfon"){S.settings.nfOn=S.settings.nfOn===false;save();render();bellUpd(true)}
  if(a==="news")newsSheet();
  if(a==="nfsem"){S.settings.nfSem=!nfSem();save();render();bellUpd(true)}
  if(a==="ntb")ntBasc();
  if(a==="nte")ntEssai();
  if(a==="ntcal")ntFen("cal");
  if(a==="music"){S.settings.music=!S.settings.music;save();render()}
  if(a==="voice"){S.settings.voice=!S.settings.voice;save();render()}
  if(a==="copy"){const t=$("#bk");t.select();try{const mark=()=>{S.bkAt=today();save();const d=$("#bkd");if(d)d.textContent=bkLine();bellUpd(true)};navigator.clipboard.writeText(t.value).then(()=>{mark();toast("Sauvegarde copiée")},()=>{mark();toast("Sélectionne le texte et copie-le")})}catch(e){toast("Sélectionne le texte et copie-le")}}
  if(a==="restore"){let d;try{d=JSON.parse($("#bk").value)}catch(e){}if(!d||!Array.isArray(d.path)){toast("Ce texte n'est pas une sauvegarde Curio");return}
   ask("Restaurer cette sauvegarde ?","Ta progression actuelle sera remplacée.","Restaurer").then(y=>{if(!y)return;BAD=null;if(LASTH===null)LASTH="";S=Object.assign(blank(),d);S.settings=Object.assign(blank().settings,S.settings||{});save();rg=null;shell();toast("Sauvegarde restaurée")})}
  if(a==="reset")ask("Tout recommencer ?",CM?"Toute ta progression sera effacée, sur cet appareil puis dans ton compte dès que tu recommences. C'est définitif.":"Toute ta progression sur cet appareil sera effacée. C'est définitif.","Tout effacer","hold").then(y=>{if(!y)return;BAD=null;try{localStorage.removeItem(KEY)}catch(e){}resClear();bilClear();vidForget();S=blank();rg=null;tab="today";shell()});
 });
}
