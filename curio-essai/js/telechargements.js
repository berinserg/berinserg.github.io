/* Curio · Téléchargements de fichiers */
var DLNS=null;
try{if(window.claude&&claude.use)claude.use("downloads").then(d=>{DLNS=d}).catch(()=>{})}catch(e){};
function dlSave(fn,data,okMsg){
 if(window.claude&&claude.use){const p=DLNS?Promise.resolve(DLNS):claude.use("downloads");p.then(d=>{if(!d)return toast("Téléchargement indisponible ici");return d.save({filename:fn,data:data}).then(()=>toast(okMsg),()=>toast("Ouvre Curio dans Safari pour l'ajouter"))}).catch(()=>toast("Téléchargement impossible ici"));return}
 try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([data],{type:"text/plain;charset=utf-8"}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);toast(okMsg)}catch(e){toast("Téléchargement impossible ici")}}
