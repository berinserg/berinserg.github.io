/* Cap — Démarrage */
appliqueT();
if("serviceWorker"in navigator&&location.protocol==="https:"&&!window.claude){SW=navigator.serviceWorker.register("sw.js").then(function(){return navigator.serviceWorker.ready});navigator.serviceWorker.addEventListener("message",function(e){if(e.data&&e.data.k)montre(e.data.k)});if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){})}
function montre(k){var o=trouve(k);if(!o)return;fil="tout";act=k;aller("tac");if(!large())fen("detail",k)}
(function(){var pt=null;try{pt=localStorage.getItem("cap-plus-tard")}catch(e){}if(!L&&!pt&&!window.claude&&!S.tasks.length)vue="entree";rendre();
 var m=/^#t=(.+)$/.exec(location.hash);if(m){var k=decodeURIComponent(m[1]);history.replaceState(null,"",location.pathname);if(!trouve(k)&&L)sync().then(function(){montre(k)});else montre(k)}sync();projets()})();
var JOUR=auj();setInterval(function(){if(document.hidden||document.getElementById("fe").firstChild)return;if(JOUR!==auj()){JOUR=auj()}var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;if(vue==="tac"||vue==="sem")rendre()},60000);
