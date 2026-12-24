/* Fabriqué : envoi.gs + js/moteur.js. Précédé dans Google de la ligne : var CAP_ID = "identifiant du compte"; */
/* Cap — Alertes. À ajouter au projet Google Apps Script des e-mails Berinserg (mêmes autorisations), dans un fichier « Cap ».
   Déclencheur : capAlertes, toutes les minutes. Aucune clé secrète : le script agit avec les droits du compte Google qui le déploie. */
var CAP_PROJET = "berinserg";
var CAP_DOC = "https://firestore.googleapis.com/v1/projects/" + CAP_PROJET + "/databases/(default)/documents/users/" + CAP_ID + "/apps/";

function capAppel(url, methode, corps) {
  var o = { method: methode, muteHttpExceptions: true, headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken(), "x-goog-user-project": CAP_PROJET } };
  if (corps) { o.contentType = "application/json"; o.payload = JSON.stringify(corps); }
  var r = UrlFetchApp.fetch(url, o);
  return { code: r.getResponseCode(), corps: JSON.parse(r.getContentText() || "{}") };
}

function capAlertes() {
  var verrou = LockService.getScriptLock();
  if (!verrou.tryLock(1000)) return;
  try {
    var r = capAppel(CAP_DOC + "cap", "get");
    if (r.code !== 200) { console.error("Lecture de Cap : " + r.code); return; }
    r = capClaude(r);
    var S = JSON.parse(r.corps.fields.d.stringValue), P = PropertiesService.getScriptProperties();
    var n = new Date(), d = Utilities.formatDate(n, "Europe/Paris", "yyyy-MM-dd"), h = Utilities.formatDate(n, "Europe/Paris", "HH:mm"), m = mnt(h);
    var fait = JSON.parse(P.getProperty("capFait") || "{}");
    if (fait.d !== d) fait = { d: d, k: {} };
    alertes(S, d, m).forEach(function (o) {
      var k = o.k + "@" + o.h;
      if (fait.k[k]) return;
      var reste = mnt(o.h) - m;
      if (capEnvoi(S, { t: o.t.t, b: (reste > 0 ? "Dans " + reste + " min" : "C'est l'heure") + (o.t.m ? ", avec " + o.t.m : ""), k: o.k })) { fait.k[k] = 1; P.setProperty("capFait", JSON.stringify(fait)); }
    });
    points(S, d, m).forEach(function (o) {
      var k = o.g + "@" + o.h;
      if (!fait.k[k] && capEnvoi(S, { t: o.t, b: o.b, k: "", g: o.g })) { fait.k[k] = 1; P.setProperty("capFait", JSON.stringify(fait)); }
    });
    var e = S.essai && +S.essai.ts || 0;
    if (e > +(P.getProperty("capEssai") || 0)) {
      P.setProperty("capEssai", String(e));
      if (Date.now() - e < 10 * 60000) capEnvoi(S, { t: "Cap sonne bien", b: "Tes alertes arrivent sur cet appareil", k: "" });
    }
    /* Trace du passage, une fois tous les quarts d'heure : Cap sait que le service tourne */
    if (Date.now() - +(P.getProperty("capTrace") || 0) > 14 * 60000) {
      var t = capAppel(CAP_DOC + "cap-alertes", "patch", { fields: { ts: { integerValue: String(Date.now()) } } });
      if (t.code === 200) P.setProperty("capTrace", String(Date.now()));
    }
  } finally { verrou.releaseLock(); }
}

/* Vrai si au moins un appareil a reçu l'alerte */
function capEnvoi(S, x) {
  var ok = false;
  Object.keys(S.dev || {}).forEach(function (i) {
    if (!S.dev[i].k) return;
    var r = capAppel("https://fcm.googleapis.com/v1/projects/" + CAP_PROJET + "/messages:send", "post",
      { message: { token: S.dev[i].k, data: x, webpush: { headers: { Urgency: "high", TTL: "1800" } } } });
    if (r.code === 200) ok = true; else console.error("Envoi " + S.dev[i].n + " : " + r.code + " " + JSON.stringify(r.corps.error || ""));
  });
  return ok;
}

/* Cap — Moteur : dates, répétitions, fusion entre appareils. Sans écran ni stockage : le même fichier sert au script qui envoie les alertes. */
var JMS=864e5;
function dP(d){return Date.UTC(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8,10))}
function dS(n){return new Date(n).toISOString().slice(0,10)}
function dAdd(d,n){return dS(dP(d)+n*JMS)}
function dW(d){return new Date(dP(d)).getUTCDay()}
function lun(d){return dAdd(d,-((dW(d)+6)%7))}
function mnt(h){return +h.slice(0,2)*60+ +h.slice(3,5)}
/* La tâche tombe-t-elle ce jour-là ? r : {f:"d"} chaque jour, {f:"w",i,w:[0-6]} chaque semaine, {f:"m",n,w} le n-ième jour du mois */
function tombe(t,d){var r=t.r;if(!r)return d===t.d;if(d<t.d||(r.u&&d>r.u))return false;
 if(r.f==="d")return ((dP(d)-dP(t.d))/JMS)%(r.i||1)===0;
 if(r.f==="w")return r.w.indexOf(dW(d))>=0&&((dP(lun(d))-dP(lun(t.d)))/JMS/7)%(r.i||1)===0;
 if(r.f==="m")return dW(d)===r.w&&Math.ceil(+d.slice(8)/7)===r.n;
 return false}
/* Toutes les tâches entre deux jours. b = jour d'origine, d et h = jour et heure réels après report */
function occ(S,a,z){var o=[];(S.tasks||[]).forEach(function(t){var ex=t.ex||{},vu={};
  function add(b){if(vu[b])return;vu[b]=1;var e=ex[b]||{},d=e.d||b;if(e.x||d<a||d>z)return;o.push({k:t.id+"|"+b,t:t,b:b,d:d,h:e.h||t.h,ok:!!e.ok,mv:!!(e.d||e.h)})}
  if(!t.r)add(t.d);else{for(var d=a<t.d?t.d:a;d<=z;d=dAdd(d,1))if(tombe(t,d))add(d);Object.keys(ex).forEach(function(b){if(ex[b].d&&tombe(t,b))add(b)})}});
 return o.sort(function(x,y){return x.d<y.d?-1:x.d>y.d?1:mnt(x.h)-mnt(y.h)||(x.t.t<y.t.t?-1:1)})}
function pause(S,d){var v=S.vac;return !!(v&&v.a&&v.a<=d&&d<=v.b)}
/* Fusion de deux versions : la plus récente gagne, élément par élément. Rien ne se perd si l'iPhone et le Mac changent en même temps. */
function fus(A,B){var o={v:1,del:{}},k;
 [A,B].forEach(function(s){Object.keys(s.del||{}).forEach(function(i){o.del[i]=Math.max(o.del[i]||0,s.del[i])})});
 ["tasks","notes","caps"].forEach(function(l){var m={};(A[l]||[]).concat(B[l]||[]).forEach(function(t){var p=m[t.id];
   if(!p){m[t.id]=t;return}var n=(t.ts||0)>(p.ts||0)?t:p;
   if(l==="tasks"){var e={};[p.ex||{},t.ex||{}].forEach(function(x){Object.keys(x).forEach(function(b){if(!e[b]||(x[b].ts||0)>(e[b].ts||0))e[b]=x[b]})});n=Object.assign({},n,{ex:e})}
   m[t.id]=n});
  o[l]=Object.keys(m).sort().map(function(i){return m[i]}).filter(function(t){return !(o.del[t.id]>=(t.ts||0))})});
 ["ig","q","vac","set","essai","al"].forEach(function(l){var a=A[l],b=B[l];k=!a?b:!b?a:(b.ts||0)>(a.ts||0)?b:a;if(k)o[l]=k});
 o.dev={};[A,B].forEach(function(s){Object.keys(s.dev||{}).forEach(function(i){var x=s.dev[i];if(!o.dev[i]||(x.ts||0)>(o.dev[i].ts||0))o.dev[i]=x})});
 return o}
/* Alertes à envoyer maintenant : 10 minutes de marge si le script a pris du retard */
function alertes(S,d,m){return occ(S,d,d).filter(function(o){if(o.ok||pause(S,o.d)||o.t.al===-1)return false;var a=Math.max(0,mnt(o.h)-(o.t.al==null?5:o.t.al));return m>=a&&m<=a+10})}
/* Rappels du jour : m = point du matin, s = rappel du soir, g = grandes dates (la veille et le jour même) */
var ALD={m:{on:1,h:"08:30"},s:{on:1,h:"21:15"},g:{on:1,h:"09:00"}};
function alR(S,k){return Object.assign({},ALD[k],(S.al||{})[k])}
function points(S,d,m){if(pause(S,d))return[];var o=[],r=occ(S,d,d).filter(function(x){return !x.ok}),n=r.length,pl=n>1?"s":"",q=function(k){var a=alR(S,k);return a.on&&m>=mnt(a.h)&&m<=mnt(a.h)+10?a.h:null},h;
 if((h=q("m"))&&n)o.push({g:"matin",h:h,t:n+" tâche"+pl+" aujourd’hui",b:(n>1?"La première à ":"À ")+r[0].h+" : "+r[0].t.t});
 if((h=q("s"))&&n)o.push({g:"soir",h:h,t:"Il reste "+n+" tâche"+pl,b:r.slice(0,2).map(function(x){return x.t.t}).join(", ")+(n>2?" et "+(n-2)+" autre"+(n>3?"s":""):"")});
 if(h=q("g"))(S.caps||[]).forEach(function(c){if(!c.ok&&(c.d===d||c.d===dAdd(d,1)))o.push({g:"date-"+c.id,h:h,t:c.t,b:c.d===d?"C’est aujourd’hui":"C’est demain"})});
 return o}
if(typeof module!=="undefined")module.exports={occ:occ,fus:fus,alertes:alertes,dAdd:dAdd,lun:lun,tombe:tombe,pause:pause};
