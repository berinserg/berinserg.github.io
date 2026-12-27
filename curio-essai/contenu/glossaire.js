/* =====================================================================
   CURIO · MOTS EXPLIQUÉS DES LEÇONS DU SOCLE
   Dans la lecture, chaque terme listé apparaît en gras (à sa 1re apparition).
   Un appui ouvre une fiche : définition simple + explication dans la leçon.
   Format : ["forme exacte dans le texte", "Définition simple.", "Ce que ça veut dire ici."]
   Les nouvelles leçons portent leurs mots dans leur propre champ gloss:[…].
   ===================================================================== */
const GLOSS={
"gutenberg":[
 ["caractères mobiles","Petites pièces de métal portant chacune une lettre, qu'on assemble pour former un texte, puis qu'on réutilise.","C'est le cœur du système de Gutenberg : au lieu de graver une page entière, on compose la page lettre par lettre, et on récupère les lettres pour la page suivante."],
 ["parchemin","Peau d'animal (mouton, chèvre, veau) préparée pour qu'on puisse écrire dessus.","Certaines Bibles de Gutenberg ont été imprimées sur parchemin : plus solide et plus luxueux que le papier, mais beaucoup plus cher."],
 ["incunables","Livres imprimés en Europe avant 1501, aux tout débuts de l'imprimerie.","Le mot vient du latin « incunabula », le berceau : ce sont les livres du « berceau » de l'imprimerie."],
 ["Réforme protestante","Mouvement religieux du XVIe siècle qui conteste l'autorité du pape et donne naissance aux Églises protestantes.","Les idées de Luther se sont répandues très vite parce qu'elles étaient imprimées : l'imprimerie a servi d'accélérateur."]],
"effet-serre":[
 ["rayonnement infrarouge","Lumière invisible à l'œil, émise par tout objet chaud : c'est de la chaleur qui voyage.","La Terre chauffée par le Soleil renvoie sa chaleur vers l'espace sous cette forme, et certains gaz en retiennent une partie."],
 ["ppm","« Parties par million » : le nombre de molécules d'un gaz pour un million de molécules d'air.","420 ppm de CO₂, c'est 420 molécules de CO₂ sur un million : peu en apparence, mais assez pour réchauffer la planète."],
 ["GIEC","Groupe d'experts du climat créé par l'ONU, qui fait la synthèse de toutes les recherches scientifiques sur le sujet.","Ses rapports servent de référence aux États, notamment lors des COP."],
 ["COP","« Conférence des parties » : grande réunion annuelle des pays de l'ONU sur le climat.","C'est lors de la COP21, en 2015, qu'a été signé l'Accord de Paris."]],
"eratosthene":[
 ["solstice d'été","Jour de l'année où le Soleil monte le plus haut dans le ciel, vers le 21 juin dans l'hémisphère Nord.","Ce jour-là, à Syène, le Soleil est pile au-dessus des têtes : c'est ce qui rend l'expérience possible."],
 ["tropique du Cancer","Ligne imaginaire autour de la Terre, au nord de l'équateur, où le Soleil passe à la verticale une fois par an.","Syène se trouvait presque dessus : voilà pourquoi les puits y étaient éclairés jusqu'au fond."],
 ["gnomon","Bâton ou tige plantée bien droite, dont l'ombre sert à mesurer la hauteur du Soleil.","C'est le seul « instrument » d'Ératosthène : un bâton et son ombre."],
 ["circonférence","Longueur du tour complet d'un cercle, ou ici de la Terre.","Ératosthène calcule le tour de la Terre en multipliant la distance entre les deux villes par 50."]],
"impressionnisme":[
 ["Académie des beaux-arts","Institution officielle qui fixait, au XIXe siècle, les règles de la « bonne » peinture.","Elle préférait les grands sujets historiques au fini parfait : tout le contraire de ce que voulaient les impressionnistes."],
 ["Salon","Grande exposition officielle de peinture à Paris, dont le jury choisissait les œuvres exposées.","Être refusé au Salon, c'était avoir du mal à vendre : d'où l'exposition organisée par le groupe lui-même en 1874."],
 ["touches","Petits coups de pinceau, laissés visibles sur la toile.","Les impressionnistes juxtaposent des touches de couleur pure : de loin, l'œil les mélange et la lumière semble vibrer."],
 ["post-impressionnistes","Peintres venus juste après les impressionnistes, qui ont gardé leur liberté mais cherché d'autres voies.","Van Gogh, Cézanne ou Gauguin font le lien entre l'impressionnisme et l'art moderne."]],
"mur-berlin":[
 ["guerre froide","Rivalité entre les États-Unis et l'URSS de 1947 à 1991, sans guerre directe entre eux.","C'est elle qui coupe l'Allemagne et Berlin en deux camps."],
 ["RFA","République fédérale d'Allemagne : l'Allemagne de l'Ouest, démocratique et alliée des États-Unis.","À la réunification, en 1990, la RDA rejoint la RFA."],
 ["RDA","République démocratique allemande : l'Allemagne de l'Est, communiste et sous influence soviétique.","Malgré son nom, ce n'était pas une démocratie : c'est elle qui a construit le mur."],
 ["miradors","Tours de guet d'où des gardes surveillent une zone.","Le long du mur, ils permettaient de repérer et d'arrêter ceux qui tentaient de passer à l'Ouest."]],
"union-europeenne":[
 ["traité de Rome","Accord signé en 1957 qui crée la Communauté économique européenne, ancêtre de l'Union européenne.","C'est l'acte de naissance du marché commun européen."],
 ["Commission européenne","Organe de l'UE qui propose les lois et veille à leur bonne application.","Sans proposition de la Commission, pas de loi européenne : c'est le moteur de l'Union."],
 ["suffrage universel direct","Élection où tous les citoyens en âge de voter choisissent eux-mêmes leurs représentants.","Le Parlement européen est la seule institution de l'UE élue directement par les citoyens."],
 ["procédure législative ordinaire","Façon habituelle d'adopter une loi européenne : proposition de la Commission, puis accord du Parlement et du Conseil.","C'est le chemin suivi par la plupart des lois européennes."]],
"internet":[
 ["protocole","Ensemble de règles communes qui permettent à des machines différentes de se comprendre.","Le protocole TCP/IP est la « langue commune » d'Internet depuis 1983."],
 ["adresse IP","Suite de chiffres qui identifie un appareil connecté, comme une adresse postale.","Chaque paquet de données sait ainsi où il doit arriver."],
 ["DNS","Service qui traduit le nom d'un site en adresse IP, comme un annuaire.","Quand tu tapes un nom de site, le DNS trouve l'adresse en une fraction de seconde."],
 ["routeur","Appareil qui reçoit des paquets de données et les envoie dans la bonne direction.","Une photo voyage de routeur en routeur, découpée en petits paquets."]],
"inflation":[
 ["pouvoir d'achat","Quantité de biens et services qu'on peut acheter avec son argent.","Quand les prix montent plus vite que les revenus, le pouvoir d'achat baisse."],
 ["indice des prix à la consommation","Mesure de l'évolution des prix d'un « panier » de produits et services achetés par les ménages.","C'est l'outil de l'INSEE pour calculer l'inflation chaque mois."],
 ["taux d'intérêt directeurs","Taux auxquels les banques empruntent auprès de la banque centrale.","Quand la BCE les relève, les crédits deviennent plus chers et l'inflation ralentit."],
 ["déflation","Baisse générale et durable des prix.","Elle paraît agréable, mais elle bloque l'économie : chacun attend que les prix baissent encore avant d'acheter."]],
"ia-generative":[
 ["apprentissage profond","Méthode d'IA où un programme apprend seul à partir d'énormément d'exemples, grâce à des réseaux de neurones artificiels.","C'est cette méthode, avec des processeurs plus puissants, qui a relancé l'IA dans les années 2010."],
 ["paramètres","Réglages internes d'un modèle d'IA, ajustés pendant l'entraînement.","Un grand modèle en compte des milliards : c'est là qu'est « rangé » ce qu'il a appris."],
 ["tokens","Petits morceaux de texte (mots ou bouts de mots) que le modèle lit et produit un par un.","Une réponse est fabriquée token après token, chacun choisi comme la suite la plus probable."],
 ["hallucinations","Erreurs d'une IA qui invente une information fausse tout en la présentant avec assurance.","Elles viennent du fait que le modèle produit ce qui est probable, pas forcément ce qui est vrai."]],
"artemis":[
 ["SLS","« Space Launch System » : la fusée géante de la NASA conçue pour aller vers la Lune.","C'est elle qui propulse la capsule Orion hors de l'orbite terrestre."],
 ["capsule Orion","Vaisseau de la NASA qui transporte l'équipage et le ramène sur Terre.","Son module de service, qui fournit énergie, air et eau, est construit en Europe."],
 ["atterrisseur","Engin conçu pour se poser sur un astre, ici la Lune.","Orion ne se pose pas : les astronautes passeront dans un atterrisseur fourni par une entreprise privée."],
 ["bouclier thermique","Couche protectrice qui résiste à la chaleur extrême du retour dans l'atmosphère.","Il doit supporter près de 2 800 °C quand la capsule revient de la Lune à très grande vitesse."]],
"fusion":[
 ["fission","Réaction qui casse un noyau d'atome lourd, comme l'uranium, en libérant de l'énergie.","C'est ce qu'utilisent les centrales nucléaires actuelles ; la fusion fait l'inverse."],
 ["deutérium","Forme d'hydrogène un peu plus lourde que l'hydrogène ordinaire.","Avec le tritium, c'est le combustible de la fusion ; on l'extrait de l'eau de mer."],
 ["plasma","Matière chauffée si fort que les atomes perdent leurs électrons : ni solide, ni liquide, ni gaz.","À plus de 100 millions de degrés, le combustible devient un plasma qu'aucune paroi ne peut toucher."],
 ["tokamak","Machine en forme d'anneau qui maintient le plasma grâce à de puissants aimants.","Inventé en URSS, c'est le type de réacteur utilisé par ITER et par WEST à Cadarache."]],
"vieillissement":[
 ["espérance de vie","Nombre moyen d'années que vivrait un nouveau-né si les conditions de mortalité de l'année restaient les mêmes.","Elle a gagné plus de 15 ans en France depuis 1950."],
 ["fécondité","Nombre moyen d'enfants par femme dans une population.","Il en faut environ 2,1 pour que les générations se renouvellent ; la France est à 1,56."],
 ["solde migratoire","Différence entre le nombre de personnes qui arrivent dans un pays et celles qui en partent.","C'est lui qui fait encore légèrement augmenter la population française."],
 ["baby-boom","Forte hausse des naissances après la Seconde Guerre mondiale, jusqu'au milieu des années 1960.","Ces générations nombreuses arrivent aujourd'hui à la retraite, ce qui accélère le vieillissement."]],
"revolution-francaise":[
 ["monarchie absolue","Régime où le roi détient seul tous les pouvoirs, sans contrôle.","C'est le régime de la France avant 1789 ; la Révolution y met fin."],
 ["privilèges","Avantages réservés à certains, comme l'exemption de certains impôts.","Le clergé et la noblesse en bénéficiaient ; ils sont abolis dans la nuit du 4 août 1789."],
 ["tiers état","Tout le peuple qui n'appartient ni au clergé ni à la noblesse.","L'immense majorité de la population, qui payait l'essentiel des impôts sans avoir de vrai pouvoir."],
 ["États généraux","Assemblée réunissant des représentants des trois ordres, convoquée par le roi.","En 1789, le roi les réunit pour trouver de l'argent : c'est le point de départ de la Révolution."]],
"pyramides":[
 ["pharaon","Roi de l'Égypte ancienne, considéré comme un dieu vivant.","Les pyramides sont ses tombeaux, pour l'aider à rejoindre les dieux après sa mort."],
 ["momifié","Se dit d'un corps traité et enveloppé de bandelettes pour qu'il se conserve.","Les Égyptiens pensaient que le corps devait être préservé pour la vie dans l'au-delà."],
 ["papyrus","Feuille fabriquée à partir d'une plante des bords du Nil, sur laquelle on écrivait.","Les papyrus de Merer, retrouvés en 2013, racontent le chantier de la Grande Pyramide."],
 ["hiéroglyphes","Écriture de l'Égypte ancienne, faite de petits dessins.","Plus personne ne savait les lire avant que Champollion ne les déchiffre en 1822."]],
"sommeil":[
 ["sommeil paradoxal","Phase du sommeil où le cerveau est très actif alors que les muscles sont paralysés.","C'est le moment des rêves les plus vivants, et il aide à fixer ce qu'on a appris."],
 ["hormone de croissance","Substance produite par le corps qui aide à grandir et à réparer les tissus.","Elle est surtout libérée pendant le sommeil profond."],
 ["rythme circadien","Horloge interne d'environ 24 heures qui règle le sommeil et l'éveil.","Il est surtout réglé par la lumière du jour."],
 ["mélatonine","Hormone qui prépare le corps au sommeil, produite quand il fait sombre.","La lumière des écrans le soir peut retarder sa production."]],
"biodiversite":[
 ["écosystèmes","Milieux naturels avec tous les êtres vivants qui y vivent et interagissent, comme une forêt ou un récif.","La biodiversité ne se limite pas aux espèces : elle inclut aussi ces milieux."],
 ["IPBES","Groupe d'experts de l'ONU qui fait le point sur l'état de la biodiversité, un peu comme le GIEC pour le climat.","C'est lui qui estime qu'un million d'espèces sont menacées."],
 ["espèces exotiques envahissantes","Espèces venues d'ailleurs qui s'installent et prennent la place des espèces locales.","Le frelon asiatique, arrivé en France vers 2004, en est un exemple."],
 ["pollinisateurs","Animaux qui transportent le pollen d'une fleur à l'autre et permettent aux plantes de faire des fruits.","Abeilles, bourdons et papillons : sans eux, une grande partie de nos cultures produirait beaucoup moins."]],
"mars":[
 ["oxyde de fer","Composé de fer et d'oxygène : c'est de la rouille.","C'est lui qui donne sa couleur rouge à la poussière martienne."],
 ["sol","Nom donné à une journée sur Mars, qui dure environ 24 h 37.","Les équipes qui pilotent les rovers comptent les missions en sols."],
 ["rovers","Véhicules robotisés qui se déplacent à la surface d'une planète pour l'explorer.","Curiosity et Perseverance analysent les roches martiennes à la recherche de traces de vie passée."],
 ["fenêtres de lancement","Périodes où la position des planètes rend le voyage plus court et moins coûteux.","Pour Mars, elles ne reviennent qu'environ tous les 26 mois."]],
"voiture-electrique":[
 ["lithium-ion","Type de batterie rechargeable, légère et puissante, utilisée dans les téléphones et les voitures.","C'est la batterie de la plupart des voitures électriques."],
 ["freinage régénératif","Système où le moteur récupère l'énergie du freinage pour recharger un peu la batterie.","Au lieu de perdre l'énergie en chaleur, la voiture en récupère une partie."],
 ["voiture thermique","Voiture à moteur à essence ou diesel.","Sa fabrication émet moins de CO₂ que celle d'une électrique, mais elle en émet bien plus en roulant."],
 ["autonomie","Distance qu'une voiture peut parcourir avant de devoir recharger ou faire le plein.","C'est l'une des grandes inquiétudes des acheteurs de voitures électriques."]],
"biais-cognitifs":[
 ["biais cognitifs","Erreurs de raisonnement prévisibles, dues aux raccourcis que prend notre cerveau.","Tout le monde en a : les connaître aide à mieux décider."],
 ["système 1","Notre façon de penser rapide, automatique et intuitive.","Les biais apparaissent surtout quand il décide seul, sans que le « système 2 », lent et réfléchi, ne vérifie."],
 ["biais d'ancrage","Tendance à se laisser influencer par le premier chiffre qu'on a vu.","Un prix barré à 200 € fait paraître 120 € raisonnable."],
 ["effet de halo","Quand une seule qualité visible colore tout notre jugement sur une personne.","Une personne à l'aise ou séduisante paraît aussi, à tort, plus compétente."]],
"justice":[
 ["infractions","Actes interdits par la loi et punis d'une sanction.","On les classe en trois catégories : contraventions, délits et crimes."],
 ["procureur","Magistrat qui représente la société : il accuse et demande une peine.","Il ne défend ni la victime ni l'accusé, mais l'intérêt de tous."],
 ["partie civile","Victime qui participe au procès pour faire reconnaître le préjudice et demander réparation.","Elle peut être défendue par un avocat, comme la personne poursuivie."],
 ["Cour de cassation","Plus haute juridiction judiciaire en France.","Elle ne rejuge pas les faits : elle vérifie seulement que la loi a été bien appliquée."],
 ["présomption d'innocence","Principe selon lequel toute personne est innocente tant que sa culpabilité n'est pas prouvée.","Elle est inscrite dans la Déclaration des droits de l'homme de 1789."]],
"jeux-video":[
 ["oscilloscope","Appareil de laboratoire dont l'écran affiche des signaux électriques.","Le tout premier jeu, « Tennis for Two », tournait sur cet écran de mesure."],
 ["console de salon","Appareil branché à la télévision pour jouer chez soi.","La Magnavox Odyssey, en 1972, est la toute première."],
 ["arcade","Salle où l'on joue sur de grandes bornes de jeu, en glissant une pièce.","« Pong » et « Pac-Man » y ont connu leurs premiers succès."],
 ["e-sport","Compétitions de jeux vidéo entre joueurs professionnels, souvent devant un public.","Les grands tournois remplissent des stades et sont suivis en direct par des millions de personnes."]],
"desinformation":[
 ["désinformation","Diffusion volontaire de fausses informations pour tromper.","La différence avec une simple erreur, c'est l'intention de tromper."],
 ["infox","Mot français officiel pour « fake news » : une fausse information.","Recommandé depuis 2018, il mêle « information » et « intox »."],
 ["lecture latérale","Méthode de vérification qui consiste à ouvrir d'autres sources pour voir ce qu'on dit d'un site ou d'une info.","C'est la technique des professionnels : ne pas rester sur la page, mais regarder autour."],
 ["hypertrucages","Fausses vidéos ou voix créées par l'IA, très réalistes (en anglais, « deepfakes »).","Elles peuvent faire dire n'importe quoi à n'importe qui : d'où l'importance de vérifier la source."]],
"victor-hugo":[
 ["romantisme","Mouvement artistique du XIXe siècle qui met en avant les émotions, la liberté et le peuple.","Victor Hugo en est l'une des grandes figures."],
 ["coup d'État","Prise du pouvoir par la force ou en violant les règles légales.","En 1851, Louis-Napoléon Bonaparte s'empare ainsi du pouvoir ; Hugo s'y oppose."],
 ["exil","Fait de devoir quitter son pays, souvent pour des raisons politiques.","Hugo vit près de vingt ans à Guernesey et y écrit Les Misérables."],
 ["bagne","Prison où les condamnés étaient soumis aux travaux forcés.","Jean Valjean y est envoyé pour avoir volé du pain."],
 ["Panthéon","Monument de Paris où reposent des personnalités qui ont marqué la France.","Hugo y est inhumé en 1885, après des funérailles suivies par deux millions de personnes."]],
"rap":[
 ["MC","« Maître de cérémonie » : celui qui prend le micro et rappe.","À l'origine, il animait les fêtes en parlant en rythme sur la musique du DJ."],
 ["breaks","Passages instrumentaux d'un morceau, où la batterie est mise en avant.","Les DJ les prolongeaient pour faire danser : c'est la base musicale du rap."],
 ["sample","Court extrait d'un ancien morceau réutilisé pour en créer un nouveau.","Grâce au sample, le rap a fait redécouvrir la soul, le funk et le jazz."],
 ["flow","Façon de placer ses mots sur le rythme.","Deux rappeurs peuvent dire le même texte avec des flows totalement différents."]],
"cinema":[
 ["kinétoscope","Boîte inventée par Edison dans laquelle une seule personne regarde un film, l'œil collé à une fente.","Contrairement au cinématographe, il ne permet pas de projeter pour toute une salle."],
 ["cinématographe","Appareil des frères Lumière qui filme, développe et projette les images.","Son nom signifie « écriture du mouvement » ; il a donné le mot « cinéma »."],
 ["trucages","Procédés qui créent une illusion à l'écran.","Méliès invente disparitions et surimpressions : les ancêtres des effets spéciaux."],
 ["muets","Se dit des films sans son enregistré.","Des textes s'affichaient entre les scènes et un pianiste jouait souvent dans la salle."]],
"socrate":[
 ["agora","Grande place publique d'une cité grecque, lieu de rencontre, de commerce et de débat.","C'est là que Socrate interroge tous ceux qu'il croise."],
 ["sophistes","Professeurs d'éloquence payés pour apprendre à convaincre.","Socrate, lui, ne fait pas payer et cherche la vérité plutôt qu'à gagner un débat."],
 ["maïeutique","Méthode qui fait découvrir la vérité à quelqu'un par une série de questions.","Le mot évoque l'accouchement, en clin d'œil à la mère de Socrate, sage-femme."],
 ["ciguë","Plante très toxique, dont on tirait un poison.","Condamné à mort, Socrate boit la ciguë plutôt que de fuir."]],
"mythologie":[
 ["mont Olympe","Plus haute montagne de Grèce, où vivaient les principaux dieux selon les Grecs.","Les douze grands dieux sont appelés les Olympiens à cause de lui."],
 ["mythes","Récits légendaires qui expliquent le monde, les dieux et les héros.","Prométhée, Pandore ou Atlas : chaque mythe raconte l'origine de quelque chose."],
 ["Titan","Géant divin qui régnait avant les dieux de l'Olympe.","Atlas, l'un d'eux, a été condamné à porter le ciel."],
 ["sanctuaire","Lieu sacré dédié à un dieu.","Olympie, où se tenaient les Jeux antiques, était un sanctuaire de Zeus."]]
};
