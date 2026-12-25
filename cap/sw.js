/* Cap — Hors ligne (réseau d'abord) et alertes. Changer CV à chaque version. */
var CV="cap-1.3.0",F=["./","index.html","cap.css","assets/b-nacre.webp","assets/b-indigo.webp","da.css","assets/cible.webp","assets/fond-jour.webp","assets/fond-nuit.webp","assets/fond-jour-mac.webp","assets/fond-nuit-mac.webp","manifest.webmanifest","assets/apple-touch-icon.png","assets/icon-192.png","assets/icon-512.png"].concat(["moteur","importer","donnees","cloud","firebase","alertes","projets","courbes","ecrans","fenetres","actions","glisser","socle","demarrage","ouverture"].map(function(x){return "js/"+x+".js"}));
self.addEventListener("install",function(e){e.waitUntil(caches.open(CV).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf("cap-")===0&&n!==CV}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||r.url.indexOf(self.registration.scope)!==0)return;
 if(/\/assets\/b-(nacre|indigo)\.webp$/.test(r.url)){e.respondWith(caches.match(r).then(function(m){return m||fetch(r)}));return}
 e.respondWith(fetch(r).then(function(x){if(x&&x.ok){var c=x.clone();caches.open(CV).then(function(k){k.put(r,c)})}return x}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||(r.mode==="navigate"?caches.match("index.html"):Response.error())})}))});
/* Texte raccourci ici : une ligne de 30 signes au plus, iOS ajoutant déjà « from Cap » */
function court(d){var b=d.b||"",m;
 if(d.g==="matin")return (m=b.match(/^(La première à|À) \d\d:\d\d/))?m[0]:b;
 if(d.g==="soir")return "À cocher ou à reporter.";
 if(d.t==="Cap sonne bien")return "Tes alertes arriveront ici.";
 return b.replace("C'est l'heure","C’est l’heure").replace(", avec "," · ")}
self.addEventListener("push",function(e){var d={};try{d=e.data.json();d=d.data||d}catch(x){}
 e.waitUntil(self.registration.showNotification(d.t||"Cap",{body:court(d),icon:"assets/icon-192.png",badge:"assets/icon-192.png",tag:d.k||d.g||"cap",data:{k:d.k||""}}))});
self.addEventListener("notificationclick",function(e){var k=e.notification.data&&e.notification.data.k;e.notification.close();
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){var c=l.find(function(x){return x.url.indexOf(self.registration.scope)===0});if(c)return c.focus().then(function(){if(k)c.postMessage({k:k})});return self.clients.openWindow(self.registration.scope+(k?"#t="+encodeURIComponent(k):""))}))});
