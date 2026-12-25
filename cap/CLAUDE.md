# Cap — plan de l'app

Tableau de bord privé de Berinserg : https://berinserg.github.io/cap/ (dossier `cap/` du dépôt berinserg.github.io, non référencé). Aucune donnée personnelle dans ce dépôt public : tout vit dans le compte Berinserg.

- `cap.css` : tout le style. Outil de travail (24 déc. 2026, « Poste de travail ») : dense, lignes fines, une couleur par projet, clair et nuit. Sans commun.css. Mac à partir de 900 px, détail à droite à partir de 1120 px.
- Ouverture de jour ou de nuit : petit script d'index.html (classe `sp-jour`), couleurs en variables sur `#splash` (cap.css).
- `da.css` : nouvelle DA Berinserg (refonte 2027), chargée après cap.css. Fond = halos de l’ouverture (`assets/fond-*.webp`, versions `-mac` au-delà de 900 px). `assets/cible.webp` : affichée quand la journée est bouclée.
- `js/moteur.js` : dates, répétitions, fusion iPhone/Mac, calcul des alertes. Sans écran : le même code est collé dans le script Google.
- `js/importer.js` : lecture d'un export .ics du Calendrier Apple.
- `js/donnees.js` : état `S` (localStorage `cap-v1`), enregistrement, utilitaires.
- `js/cloud.js` : compte et synchronisation, `users/{uid}/apps/cap`. Fusion élément par élément (`fus`), jamais d'écrasement.
- `js/alertes.js` : inscription de l'appareil, essai, état du service. `sw.js` affiche l'alerte.
- Rappels du matin, du soir et des grandes dates : `points` dans moteur.js, réglages dans `S.al`. Après un changement de moteur.js ou d’envoi.gs, lancer `node cap/outils/alertes/fabrique.js` et recoller `complet.gs` (fichier « Cap ») et `lien-complet.gs` (fichier « Lien ») dans le script Google.
- Texte des notifications : raccourci par `court` dans `sw.js`, rien à recoller dans Google pour le changer.
- `js/projets.js` : versions, leçons et activité lues en direct. Instagram arrive par import (page Cap de Claude, « Copier pour Cap »).
- `js/courbes.js` : courbes tracées à la largeur réelle, lecture au doigt ou à la souris.
- `js/glisser.js` : glisser une tâche au doigt (droite : faite, gauche : lendemain), seulement les lignes `.ro[data-k]`.
- `js/ecrans.js`, `js/fenetres.js`, `js/actions.js`, `js/demarrage.js`.
- `outils/firestore.rules` : règles du projet Firebase, communes aux trois apps. `outils/alertes/envoi.gs` : service d'envoi (Google Apps Script). `outils/firebase-src.js` : source de `js/firebase.js`.

Données : `tasks` {id,t,a,d,h,m,p,n,al,r,ex{jour:{ok,d,h,x,ts}},ts}, `notes`, `caps`, `ig`, `q`, `vac`, `dev`, `del` (suppressions). Chaque élément porte `ts` ; toute modification doit le mettre à jour.
Version : `VERSION` dans donnees.js et `CV` dans sw.js, ensemble. Tout nouveau fichier js : index.html et sw.js.
Accueil (1.3.0) : prochaine tâche en grand (`aFaire`), aujourd’hui en entier, demain repliable (`suite`) ; les 14 jours seulement avec un filtre. Quota Claude dans les Réglages, pas sur l’accueil.
En-tête et bloc Semaine : `.brand::before` et `.tete7::before` reprennent le fond de l’app calé sur l’écran, pour que rien ne se lise derrière.
Cloche (1.1.0) : `cloche()` = retards non masqués. Masquer pose `ex[jour].v` (jour + heure), la tâche reste au planning ; reportée puis oubliée, elle revient.
Formulaire : une valeur rare (Haiku, alerte 30 min, tous les 2 jours) doit toujours survivre à un enregistrement, voir `optG`.
Import préparé par Claude : `{"cap":1,"tasks":[],"notes":[],"caps":[],"ig":{}}`.
- Lien avec Claude : `outils/alertes/lien.gs`. Claude dépose `cap-demande-*` dans le Drive Berinserg, le script l’applique toutes les 2 minutes et tient à jour `Cap-etat.txt`. Tout ou rien, version d’avant gardée. Mode d’emploi : skill cap-planning.
