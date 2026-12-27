/* Curio · Référentiels (domaines, époques, niveaux…) et liste des leçons (socle + lots) */
/* ---------- Référentiels du profil ---------- */
const DIRS={passe:{l:"Remonter le temps",s:"Civilisations, grandes inventions, œuvres, personnages",t:"Passé"},present:{l:"Comprendre aujourd'hui",s:"Société, économie, sciences, institutions, actualité",t:"Présent"},futur:{l:"Explorer demain",s:"Innovations, espace, énergie, défis qui arrivent",t:"Futur"}};
const DOMAIN_GROUPS=[
 ["Le monde et les sociétés",[["histoire","Histoire"],["geo","Géographie et pays"],["politique","Politique et institutions"],["droit","Droit et justice"],["eco","Économie et argent"],["societe","Société et modes de vie"],["medias","Médias et information"],["langues","Langues du monde"]]],
 ["Sciences et techniques",[["sciences","Sciences et découvertes"],["espace","Espace et univers"],["nature","Nature, climat et animaux"],["corps","Corps humain et santé"],["psycho","Psychologie et cerveau"],["tech","Tech et numérique"],["inventions","Grandes inventions"],["maths","Maths du quotidien"]]],
 ["Arts et idées",[["arts","Peinture et arts"],["litterature","Littérature"],["musique","Musique"],["cinema","Cinéma et séries"],["jeux","Jeux vidéo"],["philo","Philosophie et idées"],["religions","Religions et mythologies"],["archi","Architecture et patrimoine"],["mode","Mode et design"]]],
 ["Art de vivre",[["sport","Sport"],["gastro","Gastronomie"],["voyage","Voyages et cultures"],["ecolo","Écologie au quotidien"],["metiers","Métiers et entreprise"]]]];
const DOMAINS=Object.fromEntries(DOMAIN_GROUPS.flatMap(g=>g[1]));
const EPOCHS=[["prehistoire","Préhistoire","Lascaux, premiers outils, agriculture"],["antiquite","Antiquité","Égypte, Grèce, Rome"],["moyenage","Moyen Âge","Châteaux, cathédrales, croisades"],["renaissance","Renaissance et Temps modernes","Imprimerie, grandes découvertes, Lumières"],["xix","XIXe siècle","Révolution industrielle, impressionnisme"],["xx","XXe siècle","Guerres mondiales, guerre froide, conquête spatiale"],["recent","Depuis 2000","Internet, mondialisation, grands enjeux actuels"]];
const EPN=Object.fromEntries(EPOCHS.map(e=>[e[0],e[1]]));
const WHY=[["plaisir","Pour le plaisir d'apprendre"],["conversation","Être à l'aise dans les conversations"],["actu","Mieux comprendre l'actualité"],["concours","Préparer un concours ou un examen"],["travail","Évoluer dans mon travail"],["transmettre","Pouvoir expliquer à mes proches"],["debat","Savoir argumenter et débattre"],["confiance","Prendre confiance en moi"]];
const IMPROVE=[["dates","Retenir les dates clés","Plus de questions sur les dates"],["ordre","Situer les événements dans l'ordre","Plus d'exercices de chronologie"],["personnages","Connaître les grands personnages","Plus d'associations « qui a fait quoi »"],["mecanismes","Comprendre comment ça marche","Plus de vrai ou faux et de « pourquoi »"],["vocabulaire","Enrichir mon vocabulaire","Plus de mots-clés et de phrases à compléter"],["lieux","Situer les lieux et les pays","Plus de questions sur les lieux"]];
const SKILLN={dates:"Dates",ordre:"Chronologie",personnages:"Personnages",mecanismes:"Compréhension",vocabulaire:"Vocabulaire",lieux:"Lieux"};
const LEVELS=[["decouverte","Je découvre","Des bases claires, sans prérequis"],["curieux","J'en connais un peu","Les bases, plus un « pour aller plus loin »"],["expert","Je veux creuser","Toutes les nuances et les détails"]];
const STYLES=[["lire","Plutôt lire","Lecture complète, vidéos en silence"],["ecouter","Plutôt regarder","Vidéos animées en musique"],["mix","Un peu des deux","Lecture complète et vidéos en musique"]];
/* ---------- Leçons : format complet + anciennes leçons en format court ---------- */
const OLD_TAGS={eratosthene:["sciences","geo","espace"],"impressionnisme":["arts"],"mur-berlin":["histoire","politique","geo"],"union-europeenne":["politique","geo"],internet:["tech","inventions"],inflation:["eco"],artemis:["espace","sciences"],"ia-generative":["tech"],fusion:["sciences","inventions"],vieillissement:["societe","eco"]};
const OLD_EP={eratosthene:["antiquite"],impressionnisme:["xix"],"mur-berlin":["xx"]};
const LESSONS=OLD_LESSONS.map(o=>{
 const f=FULL_LESSONS.find(x=>x.id===o.id); if(f) return Object.assign({epochs:[]},f);
 return {id:o.id,dir:o.dir,tags:OLD_TAGS[o.id]||[o.domain],epochs:OLD_EP[o.id]||[],full:false,title:o.title,hook:o.hook,read:o.read,more:o.more,
  story:o.story.map(s=>({y:"title",k:s[0],big:s[1],cap:s[2],v:s[2]})),keys:o.keys,
  ex:o.quiz.map(q=>({t:"qcm",k:"mecanismes",q:q.q,o:q.o,a:q.a,e:q.e}))};
});
FULL_LESSONS.forEach(f=>{if(!LESSONS.some(x=>x.id===f.id))LESSONS.push(Object.assign({epochs:[]},f))});
const L=Object.fromEntries(LESSONS.map(l=>[l.id,l]));
