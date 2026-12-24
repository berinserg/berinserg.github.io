/* Fabriqué : lien.gs + vérification des champs de Cap */
/* Cap — Lien avec Claude. Claude dépose une demande dans le Drive Berinserg, ce script l'applique dans Cap, puis tient à jour « Cap-etat ».
   Appelé par capAlertes. Seuls les fichiers créés par ce compte sont lus. Une demande refusée ne change rien. */
var CL_DOSSIER = "Cap", CL_ETAT = "Cap-etat.txt";

function capDossier() {
  var P = PropertiesService.getScriptProperties(), i = P.getProperty("clDossier");
  if (i) try { var x = DriveApp.getFolderById(i); if (!x.isTrashed()) return x; } catch (e) {}
  var d = DriveApp.createFolder(CL_DOSSIER); P.setProperty("clDossier", d.getId()); return d;
}

/* r : lecture de Cap déjà faite. Rend la version à jour. */
function capClaude(r) {
  try {
    var P = PropertiesService.getScriptProperties(), min = new Date().getMinutes();
    if (min % 2 === 0) {
      var l = DriveApp.searchFiles("title contains 'cap-demande' and trashed = false and 'me' in owners"), F = [];
      while (l.hasNext() && F.length < 20) F.push(l.next());
      F.sort(function (a, b) { return a.getDateCreated() - b.getDateCreated(); }).forEach(function (f) { r = capDemande(f, r, P); });
    }
    var rev = r.corps.fields.rev.integerValue + "/" + (P.getProperty("clRecus") || "").length + "/" + (JSON.parse(P.getProperty("clRecus") || "[]")[0] || {}).at;
    if (rev !== P.getProperty("clRev")) { capEtat(r, P); P.setProperty("clRev", rev); }
  } catch (e) { console.error("Lien Claude : " + e); }
  return r;
}

function capDemande(f, r, P) {
  var recu = { f: f.getName(), at: Date.now() };
  try {
    var o = JSON.parse(f.getBlob().getDataAsString("UTF-8").replace(/^\uFEFF/, ""));
    for (var i = 0; i < 3; i++) {
      var S = JSON.parse(r.corps.fields.d.stringValue), a = applique(S, o, Date.now()), F = r.corps.fields;
      var u = capAppel(CAP_DOC + "cap?currentDocument.updateTime=" + encodeURIComponent(r.corps.updateTime), "patch",
        { fields: { d: { stringValue: JSON.stringify(S) }, ts: { integerValue: String(Date.now()) }, rev: { integerValue: String(+F.rev.integerValue + 1) } } });
      if (u.code === 200) { r = u; recu.ok = a.n; recu.avant = a.avant; break; }
      /* Un appareil a enregistré entre-temps : on relit et on recommence */
      r = capAppel(CAP_DOC + "cap", "get");
      if (r.code !== 200 || i === 2) throw new Error("Cap occupée");
    }
  } catch (e) { recu.erreur = String(e && e.message || e).slice(0, 200); }
  if (recu.erreur === "Cap occupée") return r;
  f.setTrashed(true);
  if (recu.avant) { capDossier().createFile("cap-avant-" + recu.at + ".txt", JSON.stringify(recu.avant), "text/plain"); delete recu.avant; }
  var R = JSON.parse(P.getProperty("clRecus") || "[]"); R.unshift(recu); P.setProperty("clRecus", JSON.stringify(R.slice(0, 10)));
  return r;
}

/* Ce que Claude lit avant de changer quoi que ce soit. Jamais les identifiants des appareils. */
function capEtat(r, P) {
  var S = JSON.parse(r.corps.fields.d.stringValue), d = capDossier(), i = P.getProperty("clEtat"), f = null;
  var t = JSON.stringify({ rev: +r.corps.fields.rev.integerValue, at: new Date().toISOString(), recus: JSON.parse(P.getProperty("clRecus") || "[]"), tasks: S.tasks, notes: S.notes, caps: S.caps, vac: S.vac, q: S.q, al: S.al });
  if (i) try { f = DriveApp.getFileById(i); if (f.isTrashed()) f = null; } catch (e) {}
  if (f) f.setContent(t); else P.setProperty("clEtat", d.createFile(CL_ETAT, t, "text/plain").getId());
}

/* {"cap":1,"ops":[…]} — tout ou rien : une seule erreur et la demande entière est refusée.
   {o:"ajoute",l,v}  {o:"change",l,id,v}  {o:"supprime",l,id}  {o:"jour",id,b,v:{d,h,ok,x}}  {o:"vacances",v:{a,b}}   l : "tasks" (par défaut), "notes", "caps" */
function applique(S, o, ts) {
  if (!o || !o.cap || !Array.isArray(o.ops) || !o.ops.length || o.ops.length > 200) throw new Error("Demande illisible");
  var avant = [];
  S.del = S.del || {};
  o.ops.forEach(function (x, n) {
    var l = x.l || "tasks", non = function (m) { throw new Error("Opération " + (n + 1) + " : " + m); };
    if (["tasks", "notes", "caps"].indexOf(l) < 0) non("liste inconnue");
    var L = S[l] = S[l] || [], i = -1, v = x.v || {};
    L.forEach(function (t, k) { if (t.id === x.id) i = k; });
    if (["change", "supprime", "jour"].indexOf(x.o) >= 0) { if (i < 0) non("introuvable, " + x.id); avant.push({ l: l, v: JSON.parse(JSON.stringify(L[i])) }); }
    if (x.o === "ajoute") {
      var a = capPropre(l, v); if (!a) non("élément invalide");
      if (L.some(function (t) { return t.id === a.id; })) non("existe déjà, " + a.id);
      a.ts = ts; delete S.del[a.id]; Object.keys(a.ex || {}).forEach(function (b) { a.ex[b].ts = ts; }); L.push(a);
    } else if (x.o === "change") {
      if (v.id || v.ex) non("champ interdit");
      var c = capPropre(l, Object.assign({}, L[i], v)); if (!c) non("changement invalide");
      ["d", "h", "a", "m", "al"].forEach(function (k) { if (k in v && c[k] !== v[k]) non("valeur invalide, " + k); });
      L[i] = Object.assign({}, L[i], c, { ts: ts });
    } else if (x.o === "supprime") { S.del[x.id] = ts; L.splice(i, 1); }
    else if (x.o === "jour") {
      if (l !== "tasks" || !DATE.test(x.b) || !tombe(L[i], x.b)) non("ce jour n'existe pas, " + x.b);
      if ((v.d && !DATE.test(v.d)) || (v.h && !HEURE.test(v.h))) non("jour ou heure invalide");
      var e = Object.assign({}, (L[i].ex || {})[x.b]);
      ["d", "h", "ok", "x"].forEach(function (k) { if (k in v) { if (v[k]) e[k] = k === "ok" || k === "x" ? 1 : v[k]; else delete e[k]; } });
      e.ts = ts; L[i].ex = Object.assign({}, L[i].ex); L[i].ex[x.b] = e; L[i].ts = ts;
    } else if (x.o === "vacances") {
      if (v.a && (!DATE.test(v.a) || !DATE.test(v.b) || v.b < v.a)) non("dates invalides");
      avant.push({ l: "vac", v: S.vac || null }); S.vac = v.a ? { a: v.a, b: v.b, ts: ts } : { ts: ts };
    } else non("action inconnue");
  });
  return { n: o.ops.length, avant: avant };
}
function capPropre(l, v) {
  if (l === "tasks") return propre(v);
  if (!v.t) return null;
  var i = idok(v.id) || hid(v.t);
  if (l === "notes") return { id: i, t: tx(v.t, 1000), a: APN[v.a] ? v.a : "bsg", k: v.k === "bug" ? "bug" : "idee", ok: v.ok ? 1 : 0 };
  return DATE.test(v.d) ? { id: i, t: tx(v.t, 200), d: v.d, ok: v.ok ? 1 : 0 } : null;
}
var APN={curio:"Curio",mb:"MonBudget",insta:"Instagram",bsg:"Berinserg"};
function hid(s){var a=5381,b=52711;for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);a=(a*33)^c;b=(b*31)^c;a|=0;b|=0}return "i"+(a>>>0).toString(36)+(b>>>0).toString(36)}
var DATE=/^\d{4}-\d\d-\d\d$/,HEURE=/^\d\d:\d\d$/;
function tx(x,n){return String(x==null?"":x).slice(0,n)}
function idok(x){return /^[a-z0-9]{3,40}$/i.test(x)?x:null}
function propre(t){if(!t||!DATE.test(t.d)||!HEURE.test(t.h)||!t.t)return null;var r=t.r,o={id:idok(t.id)||hid(t.t+t.d+t.h),t:tx(t.t,200),a:APN[t.a]?t.a:"bsg",d:t.d,h:t.h,m:/^(Opus|Sonnet|Haiku)$/.test(t.m)?t.m:"",p:tx(t.p,8000),n:tx(t.n,8000),al:Number.isInteger(t.al)?t.al:5,r:null,ex:{}};
 if(r&&r.f==="d")o.r={f:"d",i:+r.i||1};if(r&&r.f==="w"&&Array.isArray(r.w))o.r={f:"w",i:+r.i||1,w:r.w.map(Number).filter(function(w){return w>=0&&w<7})};if(r&&r.f==="m")o.r={f:"m",n:+r.n||1,w:+r.w||0};if(o.r&&r.u&&DATE.test(r.u))o.r.u=r.u;
 Object.keys(t.ex||{}).forEach(function(d){var e=t.ex[d]||{};if(!DATE.test(d))return;var x={ts:+e.ts||1};if(e.ok)x.ok=1;if(e.x)x.x=1;if(DATE.test(e.d))x.d=e.d;if(HEURE.test(e.h))x.h=e.h;o.ex[d]=x});return o}
