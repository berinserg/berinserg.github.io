/* =====================================================================
   CURIO · LISTE DES LOTS DE LEÇONS
   Chaque mois a son fichier : contenu/lot-AAAA-MM.js (ex. lot-2027-01.js).
   Pour activer un nouveau mois, ajouter son nom à la liste, dans l'ordre :
     const LOTS=["2027-01","2027-02"];
   Ne jamais retirer un mois déjà publié : la progression en dépend.
   ===================================================================== */
const LOTS=["2026-12"];
const LOTS_V="3";
LOTS.forEach(n=>document.write('<script src="contenu/lot-'+n+'.js?v='+LOTS_V+'"><\/script>'));
