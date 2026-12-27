/* Curio · Onglet Réglages (liste façon iOS), durée de séance */
/* ---------- Durée de séance ---------- */
const DUREES=[["5","5 minutes","L'essentiel : vidéo, lecture, 3 exercices et 1 point de langue"],["10","10 minutes","La séance complète : vidéo, lecture, 6 exercices et 2 points de langue"],["15","15 minutes","Tout, avec 8 exercices et 3 points de langue"]];
/* Icônes des Réglages : une couleur par thème (leçons, sons, app, aide), comme MonBudget */
const SI={hour:IC.clock,pref:IC.sliders,bell:'<path d="M6 17h12l-1.6-2.2v-4a4.4 4.4 0 0 0-8.8 0v4L6 17z"/><path d="M10 20a2 2 0 0 0 4 0"/>',music:'<path d="M9 17.5V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>',sound:IC.sound,drop:'<path d="M12 3.5s6.5 6.7 6.5 11a6.5 6.5 0 0 1-13 0c0-4.3 6.5-11 6.5-11z"/>',moon:'<path d="M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z"/>',help:'<path d="M9 9.2a3 3 0 1 1 4.3 2.7c-.9.45-1.3 1-1.3 2"/><path d="M12 17.8v.1"/>',user:'<circle cx="12" cy="8.2" r="3.7"/><path d="M4.8 19.5a7.2 7.2 0 0 1 14.4 0"/>',save:'<path d="M12 4v10.5"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M5 19.5h14"/>'};
const stile=(n,c)=>'<i class="tl2 '+c+'"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+SI[n]+'</svg></i>';
/* Pages : une seule chose par page. rgY garde la position de la liste pour la retrouver au retour */
let rgY=0;
function rgo(k){if(k&&!rg)rgY=window.scrollY||0;rg=k||null;dir=rg?1:-1;render(true);window.scrollTo(0,rg?0:rgY)}
/* Ligne : icône, nom, valeur actuelle */
const CHV=ic("right",18);
const srow=(k,i,c,t,v)=>'<button class="srow" data-rg="'+k+'">'+stile(i,c)+'<span class="sn">'+t+'</span><span class="sv">'+(v||"")+'</span>'+CHV+'</button>';
const stog=(on,act,t,d,ico)=>'<div class="srow">'+(ico||"")+'<span class="sn">'+t+(d?'<small>'+d+'</small>':'')+'</span><button class="sw'+(on?" on":"")+'" data-act="'+act+'" role="switch" aria-checked="'+!!on+'" aria-label="'+t+'"></button></div>';
const sact=(t,act,ico)=>'<button class="srow" data-act="'+act+'">'+(ico||"")+'<span class="sn">'+t+'</span>'+CHV+'</button>';
const sgrp=(t,b,n)=>(t?'<h3 class="sgh">'+t+'</h3>':'')+'<div class="card sg">'+b+'</div>'+(n?'<p class="sgn">'+n+'</p>':'');
const THN={auto:"Auto",light:"Clair",dark:"Nuit"};
const about=()=>'<div class="card about v2"><div class="abt"><span style="color:var(--tx)">'+mono(44)+'</span><div><b>Curio</b><div class="mut" style="margin-top:2px">Version '+CURIO_V+'</div></div></div><button class="abn" data-act="news"><span>Nouveautés de cette version</span>'+ic("right",18)+'</button><button class="abn" onclick="window.open(\'https://berinserg.fr/\',\'_blank\')"><span>Découvrir les autres apps Berinserg</span>'+ic("right",18)+'</button><button class="abn" onclick="window.open(\'https://berinserg.fr/#ml\',\'_blank\')"><span>Mentions légales</span>'+ic("right",18)+'</button><button class="abn" onclick="window.open(\'https://berinserg.fr/#cf\',\'_blank\')"><span>Confidentialité</span>'+ic("right",18)+'</button></div>';
function page(t,b){return '<button class="back" data-rg="">'+ic("left",16)+'<span>Réglages</span></button>'+(t?'<h2 class="rgt">'+t+'</h2>':'')+b}
function rgSub(k){
 const th=S.settings.theme;
 if(k==="profil")return page("",'<div class="acp0">'+avatarSVG(myAv(),112)+'<h2>'+esc(S.profile.name||AVATARS[myAv()].n)+'</h2><p>'+esc(rankOf(S.xp||0).name)+' · '+(S.xp||0)+' pts</p></div>'+
  sgrp("Prénom",'<input class="sin" id="nm" enterkeyhint="done" autocomplete="given-name" autocapitalize="words" maxlength="24" placeholder="Ton prénom" aria-label="Prénom" value="'+esc(S.profile.name)+'">')+
  sgrp("Mon compagnon",'<div class="avg">'+AVATARS.map((a,i)=>'<button class="avb'+(myAv()===i?" on":"")+'" data-avs="'+i+'" aria-label="'+a.n+'">'+avatarSVG(i,48)+'<small>'+a.n+'</small></button>').join("")+'</div>'));
 if(k==="compte")return accPage();
 if(k==="duree")return page("Durée d'une leçon",sgrp("",DUREES.map(x=>'<button class="srow" role="radio" aria-checked="'+(S.profile.minutes===x[0])+'" data-dur="'+x[0]+'"><span class="sn">'+x[1]+'<small>'+x[2]+'</small></span><i class="rad'+(S.profile.minutes===x[0]?" on":"")+'"></i></button>').join("")));
 if(k==="rappel")return page("Rappels",ntPage());
 if(k==="couleur")return page("Ma couleur",'<div class="accs">'+Object.entries(ACC).map(([n,a])=>'<button class="acc'+(S.settings.accent===n?" on":"")+'" aria-pressed="'+(S.settings.accent===n)+'" data-acc="'+n+'"><i style="background:'+a.c+'"></i><span>'+a.n+'</span></button>').join("")+'</div><p class="sgn">Elle teinte le fond et tes barres de progression.</p>');
 if(k==="theme")return page("Thème",'<div class="thp" role="group" aria-label="Thème">'+["auto","light","dark"].map(v=>'<button class="thb'+(th===v?" on":"")+'" aria-pressed="'+(th===v)+'" data-theme="'+v+'"><span class="thm '+v+'"><i></i><i></i><i></i></span>'+THN[v]+'</button>').join("")+'</div><p class="sgn">Auto suit le mode clair ou sombre de ton téléphone.</p>');
 if(k==="aide")return page("Aide",sgrp("",sact("Revoir la présentation","replay"))+lexH());
 if(k==="copie")return page("Copie de secours",'<div class="card"><div class="mut bkd" id="bkd">'+bkLine()+'</div><div class="mut" style="margin:8px 0 12px">Ta progression est enregistrée sur ce téléphone. Copie ce texte et garde-le dans Notes. Pour la retrouver, colle-le ici puis touche Restaurer.</div><textarea id="bk" rows="4" style="font-size:12px" aria-label="Copie de ta progression">'+esc(JSON.stringify(S))+'</textarea><div class="duo"><button class="fromb" data-act="restore">Restaurer</button><button class="pbtn" data-act="copy">Copier</button></div></div><button class="sdl" data-act="reset">Tout recommencer</button>');
 return""}
/* Page principale : la carte du compagnon, puis quatre groupes */
function vSettings(){
 if(rg){const p=rgSub(rg);if(p)return p}
 const rk=rankOf(S.xp||0);
 return '<button class="card ach" data-rg="profil">'+avatarSVG(myAv(),64,rk.next?rk.prog:1)+'<span class="acht"><b>'+esc(S.profile.name||"Mon profil")+'</b><span class="csp">'+esc(rk.name)+' · '+(S.xp||0)+' pts</span></span>'+CHV+'</button>'+accHero()+
 sgrp("Mes leçons",srow("duree","hour","t-b","Durée",S.profile.minutes+" min")+sact("Mes préférences","redo",stile("pref","t-b"))+srow("rappel","bell","t-b","Rappels",nfJour()||nfSem()?esc(ntHeure()):"Aucun"))+
 sgrp("Sons",stog(S.settings.music,"music","Musique des vidéos","",stile("music","t-r"))+stog(S.settings.sound,"sound","Sons des réponses","",stile("sound","t-r")))+
 sgrp("Mon app",srow("couleur","drop","t-a","Couleur",(ACC[S.settings.accent]||ACC.lavande).n)+srow("theme","moon","t-a","Thème",THN[S.settings.theme]||"Auto"))+
 sgrp("Aide et données",srow("aide","help","t-h","Aide")+srow("copie","save","t-h","Copie de secours"))+about();
}
