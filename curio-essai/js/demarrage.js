/* Curio · Démarrage de l'app */
try{checkBadges(false)}catch(e){};
shell();
/* Compte Berinserg : à partir d'ici, chaque vrai changement part en ligne */
if(!BAD)LASTH=cHash(S);if(CM&&!CM.dirty&&!BAD){CM.h=LASTH;cmS()}
if(CM)cloudSync();else if(!ntVoir())invMaybe();
/* Notifications : présentées une fois, puis tenues à jour */
if(!BAD&&ntVoir())ntFen();
setTimeout(ntVeille,4000);
/* Hors ligne (service worker) et stockage protégé : seulement sur le site publié, pas dans Claude */
try{if(!window.claude&&location.protocol==="https:"){if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}}catch(e){}
