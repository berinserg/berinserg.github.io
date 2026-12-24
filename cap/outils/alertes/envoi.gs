/* Cap — Alertes. À ajouter au projet Google Apps Script des e-mails Berinserg (mêmes autorisations), dans un fichier « Cap ».
   Déclencheur : capAlertes, toutes les minutes. Aucune clé secrète : le script agit avec les droits du compte Google qui le déploie. */
var CAP_ID = "TON_IDENTIFIANT";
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
