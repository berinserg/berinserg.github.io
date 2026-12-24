/* node outils/alertes/fabrique.js : refait complet.gs (fichier « Cap » dans Google) et lien-complet.gs (fichier « Lien ») */
const fs=require("fs"),R=f=>fs.readFileSync(__dirname+"/"+f,"utf8"),J=f=>R("../../js/"+f);
fs.writeFileSync(__dirname+"/complet.gs",'/* Fabriqué : envoi.gs + js/moteur.js. Précédé dans Google de la ligne : var CAP_ID = "identifiant du compte"; */\n'+R("envoi.gs").replace(/^var CAP_ID.*\n/m,"")+"\n"+J("moteur.js"));
const a=J("actions.js"),i=J("importer.js"),L=x=>{if(!x)throw Error("morceau introuvable");return x[0]};
fs.writeFileSync(__dirname+"/lien-complet.gs","/* Fabriqué : lien.gs + vérification des champs de Cap */\n"+R("lien.gs")+[L(i.match(/^var APN=.*$/m)),L(i.match(/^function hid.*$/m)),L(a.match(/^var DATE=.*$/m)),L(a.match(/^function tx.*$/m)),L(a.match(/^function idok.*$/m)),L(a.match(/^function propre[\s\S]*?return o\}$/m))].join("\n")+"\n");
