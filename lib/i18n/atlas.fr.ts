import type { AtlasDict } from "./atlas";
import { EN_PLACEHOLDERS } from "./placeholders";

export const fr: AtlasDict = {
  landing: {
    pretitle: "Un atlas de curiosités mathématiques",
    title1: "À partir de presque rien",
    title2: "tout",
    subtitle: "Des idées où une seule règle se déploie en un univers entier.",
    hook: "Un opérateur. Une règle. Une équation. Et soudain : logique, vie, chaos. Des univers à partir de presque rien : la mathématique au moment où elle cesse d'être un devoir et commence à ressembler à de l'art.",
    intro1:
      "Chaque salle commence avec presque rien (un opérateur, une règle, une équation) et marche jusqu'à ce que l'image soit dense. Chaque salle est entièrement bâtie ; tu peux tourner chaque bouton, relancer chaque itération, zoomer chaque image jusqu'au dernier chiffre.",
    intro2:
      "Clique sur une tuile pour entrer. Deux minutes de lecture, dix de jeu. Aucun tour de magie. Ce sont les petits énoncés sur lesquels les mathématiciens reviennent sans cesse, posés là pour que tu les voies.",
    forWhomLabel: "Pour qui c'est",
    forWhom:
      "Pour quiconque s'est déjà arrêté parce qu'une formule était belle. Élèves, étudiants, développeurs, enseignants, artistes, curieux, et tous ceux qui devinent que la plus belle part des mathématiques n'a jamais atteint le manuel.",
    motivationLabel: "Pourquoi ce site existe",
    motivation:
      "Parce que le plus beau dans une démonstration n'est que rarement la démonstration elle-même : c'est l'instant où une règle minuscule produit pour la première fois quelque chose que personne n'attendait. Les manuels filent devant cet instant. Foldscape est ma tentative de te le mettre entre les mains.",
    browseLabel: "Parcourir l'atlas",
    statusInteractive: "Interactif",
    statusStub: "En préparation",
    categoryLogic: "Logique",
    categoryComputation: "Calcul",
    categoryChaos: "Chaos",
    categoryGeometry: "Géométrie",
    categoryAnalysis: "Analyse",
    categoryParadox: "Paradoxe",
    enterTopic: "Entrer →",
    inDevelopment:
      "La salle interactive est encore en construction. Ci-dessous se trouve l'idée même, en mots simples.",
    authoredByPrefix: "Commissariat",
    authoredByName: "Simon Franzen",
    authoredByOrg: "zauberware",
  },
  nav: { atlas: "Atlas" },
  footer: { author: "Commissariat : Simon Franzen · zauberware" },
  comingSoon: {
    title: "Bientôt disponible",
    body: "Une salle interactive pour cette curiosité est en préparation. Le texte ci-dessous présente l'idée en langage simple : exacte, mais pas encore jouable.",
    back: "← Retour à l'atlas",
  },
  topics: {
    ...EN_PLACEHOLDERS,
    boids: {
      title: "Boids : une nuée née de trois règles",
      tagline: "Séparation, alignement, cohésion. Et une nuée s'envole.",
      body: "En 1986, Craig Reynolds a donné à chaque oiseau simulé trois instincts locaux : s'écarter des voisins trop proches (séparation), s'orienter selon le cap moyen des congénères voisins (alignement) et se diriger vers leur position moyenne (cohésion). Pas de chef, pas de plan, pas de vue d'ensemble. De ces trois petites pulsions émergent des nuées serrées, des flots qui se séparent, des retrouvailles tourbillonnantes : la même chorégraphie que les vrais étourneaux, les bancs de poissons et les essaims de criquets.",
    },
    dla: {
      title: "Agrégation limitée par diffusion",
      tagline: "Des marches aléatoires qui se figent et font pousser des coraux",
      body: "Plante un seul pixel germe. Lâche des particules une par une, chacune en marche aléatoire ; dès qu'une particule errante touche l'amas, elle s'y fige. Recommence dix mille fois et une structure ramifiée, dendritique, pousse à partir du germe : la même forme fractale que prend le cuivre en galvanoplastie, le lichen sur un mur ou la foudre sur la peau. Witten et Sander ont montré en 1981 que le résultat a une dimension fractale ≈ 1,71 en deux dimensions, quel que soit le germe.",
    },
    langton: {
      title: "La fourmi de Langton",
      tagline: "Deux règles, dix mille pas, une autoroute",
      body: "Une fourmi se tient sur une case blanche d'une grille infinie. Règle : sur blanc, change la couleur, tourne à droite, avance. Sur noir, change la couleur, tourne à gauche, avance. Pendant environ dix mille pas, la trace ressemble au chaos. Puis, sans prévenir, la fourmi se met à dessiner un motif parfaitement périodique de 104 pas qui file vers l'infini. Personne n'a prouvé que l'autoroute apparaît toujours, seulement qu'elle l'a toujours fait jusqu'ici. Deux règles, un miracle émergent non résolu.",
    },
    pascalmod: {
      title: "Le triangle de Pascal (mod n)",
      tagline: "Colore selon la divisibilité, et une fractale apparaît",
      body: "Écris le triangle de Pascal. Colore ensuite chaque entrée selon son reste modulo un nombre premier p. Pour p = 2 (impairs en noir, pairs en blanc), le résultat est le triangle de Sierpiński : exact, infini, engendré en comptant. Pour p = 3, 5, 7, tu obtiens chaque fois une autre figure autosimilaire. Le théorème sous-jacent (Kummer, 1852) dit que C(n, k) est divisible par p exactement quand l'addition k + (n − k) en base p comporte au moins une retenue : la fractale est donc, en secret, une image des retenues.",
    },
    sternbrocot: {
      title: "L'arbre de Stern-Brocot",
      tagline: "Chaque fraction, une seule fois, en additionnant mal",
      body: "Pars de 0/1 et 1/0. Dès que deux fractions sont côte à côte, insère entre elles la médiante (a + c)/(b + d). Continue sans fin. Dans l'arbre infini qui pousse, chaque fraction irréductible p/q avec p, q > 0 occupe un seul nœud (aucune ne manque, aucune ne se répète) et le chemin gauche-droite vers une fraction code son développement en fraction continue. Le même arbre donne les meilleures approximations rationnelles des irrationnels : la route vers π et φ passe par lui.",
    },
    ulam: {
      title: "La spirale d'Ulam",
      tagline: "Des nombres premiers alignés sur de mystérieuses diagonales",
      body: "Stanisław Ulam, qui s'ennuyait à une conférence en 1963, a griffonné les entiers en spirale carrée et entouré les nombres premiers. Ils ne se sont pas dispersés : ils se sont serrés le long de diagonales visibles. Beaucoup d'entre elles correspondent à des polynômes quadratiques riches en nombres premiers, comme n² − n + 41 d'Euler, premier pour tout n de 0 à 40. Pourquoi les nombres premiers préfèrent certaines formes quadratiques relève de la zone non résolue la plus profonde de la théorie des nombres. Ulam l'a vu sur une serviette.",
    },
    aizawa: {
      title: "L'attracteur d'Aizawa",
      tagline: "Le cousin plus étrange et plus bizarre de Lorenz",
      body: "Comme Lorenz, Aizawa est fait de trois équations différentielles couplées qui entraînent un point dans l'espace 3D. Contrairement au papillon de Lorenz, la trajectoire se replie ici en un tore noué en forme de panier, avec une pointe verticale au centre, une forme si reconnaissable que c'est l'un des attracteurs étranges les plus représentés de la théorie du chaos. De minuscules changements de paramètres remodèlent toute la géométrie : une seule molette change le panier en fleur, puis en vase, puis en chaos.",
    },
    cardioid: {
      title: "La cardioïde du café",
      tagline: "La courbe de lumière dans ta tasse est le cœur de Mandelbrot",
      body: "Place une petite source de lumière ponctuelle (une LED) au bord d'une tasse à café cylindrique. Les reflets sur la paroi intérieure ne reviennent pas en un point : ils enveloppent une courbe lumineuse en forme de cœur à la surface du café. Cette courbe est une cardioïde : r = 2a(1 − cos θ) en coordonnées polaires. La même équation décrit le bulbe principal de l'ensemble de Mandelbrot. Chaque matin, dans chaque café, la forme la plus célèbre de la dynamique se dessine en lumière.",
    },
    galton: {
      title: "La planche de Galton",
      tagline: "Des billes qui rebondissent dessinent toujours la même cloche",
      body: "Le quinconce de Francis Galton est un triangle de clous. Lâche une bille au sommet : à chaque clou, elle part à gauche ou à droite à pile ou face, jusqu'à ce que la gravité la dépose dans un des casiers du bas. Lâche dix mille billes et les casiers se remplissent, toujours, selon la forme de la loi normale. La cloche n'est pas un hasard : c'est le théorème central limite rendu tangible. La somme de nombreuses petites secousses aléatoires indépendantes converge vers une gaussienne, quelle que soit l'allure de chacune.",
    },
    magpendulum: {
      title: "Le pendule magnétique",
      tagline: "Colore selon le vainqueur et découvre une fractale",
      body: "Suspends un pendule de fer au-dessus de trois aimants en triangle. Le mouvement est déterministe (les lois de Newton, l'attraction magnétique et un peu de frottement) et pourtant la question « au-dessus de quel aimant finit-il ? » n'a pas de réponse lisse. Colore chaque position de départ selon son vainqueur et tu révèles une fractale de bassins d'attraction : des régions rouges, vertes et bleues imbriquées à toutes les échelles, chaque point de la frontière touchant les trois aimants à la fois. Le déterminisme sans la prévisibilité.",
    },
    sat: {
      title: "Satisfaisabilité booléenne (SAT)",
      tagline: "Le problème auquel se ramène tout problème difficile",
      body: "Étant donné une formule logique de variables reliées par ET, OU et NON : peux-tu mettre chaque variable à vrai ou faux pour que l'ensemble devienne vrai ? Vérifier une affectation proposée est trivial ; en trouver une peut être brutal. En 1971, Stephen Cook (et, indépendamment, Leonid Levin) a prouvé que SAT est NP-complet : tout problème dont les réponses sont faciles à vérifier s'y ramène, donc un solveur SAT rapide les résoudrait tous d'un coup. Ce fut le premier problème jamais prouvé NP-complet, au cœur de P contre NP. Et pourtant les solveurs réels, armés de la recherche DPLL et de l'apprentissage de clauses par conflit, règlent couramment des formules à des millions de variables.",
    },
    diffusion: {
      title: "Modèles de diffusion",
      tagline: "Du bruit dissous en image, pas après pas",
      body: "Prenez une photographie et saupoudrez-y un peu de bruit gaussien. Recommencez mille fois et l'image n'est plus que grésillement. Apprenez maintenant l'inverse : à partir de bruit pur, prédisez la version un peu moins bruitée. Empilez mille étapes de ce type et vous générez des images inédites depuis du pur hasard. C'est toute l'idée derrière Stable Diffusion, Midjourney et DALL·E : une chaîne de Markov entraînée à faire tourner l'équation de la chaleur à l'envers.",
    },
    nand: {
      title: "La barre de Sheffer",
      tagline: "Une seule porte suffit à toute la logique numérique",
      body: "La porte NAND (a ↑ b = ¬(a ∧ b)) est fonctionnellement complète à elle seule : toute expression booléenne (ET, OU, NON, XOR, l'intégralité) se construit avec des NAND seuls. C'est pour cela que des puces entières sont physiquement réalisées comme une mer de NAND. Le résultat a été établi par Henry Sheffer dans les années 1910.",
    },
    iota: {
      title: "Le combinateur Iota",
      tagline: "Un symbole, et avec lui la complétude de Turing",
      body: "Iota (℩) est un combinateur unique défini par ℩x = xSK. Avec seulement Iota et des parenthèses on retrouve S et K, et à partir de S et K on encode toute fonction calculable. Tout un langage habite dans un seul symbole.",
    },
    life: {
      title: "Le jeu de la vie de Conway",
      tagline: "Quatre règles. Vaisseaux, usines, ordinateurs.",
      body: "Une cellule sur une grille naît avec exactement trois voisines vivantes, survit avec deux ou trois, meurt sinon. De ces quatre lignes naissent planeurs, canons à planeurs, oscillateurs, réplicateurs et une machine de Turing pleinement fonctionnelle. On a bâti le jeu de la vie à l'intérieur du jeu de la vie.",
    },
    rule110: {
      title: "Règle 110",
      tagline: "Une règle huit bits, démontrablement universelle",
      body: "Chaque cellule se regarde et regarde ses deux voisines, puis se met à jour selon la règle numérotée 110 en binaire (01101110). Le motif issu d'un seul point encode des calculs : Matthew Cook a prouvé (conjecturé par Wolfram) que cette règle unique est Turing-complète. La machine universelle la plus simple connue tient dans un tweet.",
    },
    logistic: {
      title: "La carte logistique",
      tagline: "Une formule inoffensive où l'ordre bascule en chaos",
      body: "Itérez xₙ₊₁ = r · xₙ · (1 − xₙ) en augmentant r. Le point fixe se scinde en cycle de 2, puis 4, puis 8 : une cascade de doublements qui s'achève en chaos total vers r ≈ 3,5699. Dans cette cascade se cache la constante de Feigenbaum 4,6692…, le même nombre qui régit des systèmes chaotiques sans rapport en physique.",
    },
    mandelbrot: {
      title: "L'ensemble de Mandelbrot",
      tagline: "Carrer et ajouter. À l'infini.",
      body: "Pour chaque nombre complexe c, itérez zₙ₊₁ = zₙ² + c en partant de 0 et demandez si la suite reste bornée. La tache noire des points qui le font est l'ensemble de Mandelbrot, l'un des objets les plus complexes jamais dessinés. Zoomez n'importe où sur son bord, la structure ne se simplifie jamais.",
    },
    lorenz: {
      title: "L'attracteur de Lorenz",
      tagline: "Trois lignes de code, un papillon",
      body: "Trois équations différentielles couplées modélisant un morceau d'atmosphère. Tracée dans l'espace, la trajectoire s'enroule autour de deux centres en une forme exactement de papillon, la signature visuelle de la théorie du chaos et l'origine de l'« effet papillon ».",
    },
    fourier: {
      title: "La transformation de Fourier",
      tagline: "Tout signal est une somme d'ondes sinusoïdales",
      body: "Toute fonction raisonnable du temps se décompose en une somme (possiblement infinie) de sinus et cosinus purs, chacun avec sa fréquence et son amplitude. Ce seul fait explique pourquoi MP3, JPEG, IRM, votre Wi-Fi et presque tout outil audio moderne fonctionnent. Son, image, signal : tous, en secret, des ondes empilées sur des ondes.",
    },
    euler: {
      title: "L'identité d'Euler",
      tagline: "Les cinq nombres les plus importants en une ligne",
      body: "eⁱᵖⁱ + 1 = 0. Le nombre e issu de la croissance, π des cercles, i de l'imaginaire, plus 0 et 1 : tous reliés par une seule égalité. La plupart des mathématiciens la votent plus belle formule connue ; la démonstration tient en deux lignes d'analyse et un saut d'identification.",
    },
    banach: {
      title: "Le paradoxe de Banach-Tarski",
      tagline: "Découpez une boule, obtenez-en deux de même taille",
      body: "Avec l'axiome du choix, on peut décomposer une boule pleine de l'espace tridimensionnel en un nombre fini de morceaux et les réassembler, sans étirer ni déformer, en deux boules pleines identiques à l'originale. C'est rigoureusement prouvé et impossible avec quoi que ce soit de physique. Les « morceaux » ne sont pas des ensembles mesurables ; c'est là que vit l'étrangeté.",
    },
    lsystem: {
      title: "Les L-systèmes",
      tagline: "Des réécritures lettre à lettre qui poussent en plantes",
      body: "Un L-système (système de Lindenmayer) part d'une chaîne de lettres et d'une poignée de règles de réécriture. À chaque étape, chaque lettre est remplacée selon les règles, simultanément. Interprétez la chaîne obtenue comme un jeu de commandes pour une tortue graphique et vous obtenez fougères fractales, coraux, ramures : de la botanique tirée de quelques caractères.",
    },
    wang: {
      title: "Les tuiles de Wang",
      tagline: "Des carrés à bords colorés, secrètement un ordinateur",
      body: "Une tuile de Wang est un carré unité dont les quatre bords portent des couleurs. Les tuiles doivent être posées de sorte que les bords adjacents s'accordent ; la rotation est interdite. Avec le bon ensemble fini on simule n'importe quelle machine de Turing et l'on force le pavage à ne jamais se répéter. Calcul et apériodicité cachés dans un accord de couleurs.",
    },
    collatz: {
      title: "La conjecture de Collatz",
      tagline: "Divise si pair, triple-et-un si impair",
      body: "Partez d'un entier positif quelconque. S'il est pair, divisez par deux ; s'il est impair, multipliez par trois et ajoutez un. La conjecture : quel que soit le départ, la suite finit par atteindre 1. Vérifiée par ordinateur jusqu'à 2⁶⁸, jamais démontrée. Tracée à rebours depuis 1, la chaîne de tous les entiers forme un arbre qui ressemble à un corail.",
    },
    doublependulum: {
      title: "Le double pendule",
      tagline: "Deux pendules en série, chaos absolu",
      body: "Suspendez un second pendule à la masse d'un premier. Le système n'a que deux angles et deux vitesses, et pourtant son mouvement est célèbrement chaotique : des départs identiques à l'œil divergent en quelques secondes. Les orbites dans l'espace des phases tracent certaines des courbes les plus belles de la théorie des systèmes dynamiques.",
    },
    bzr: {
      title: "La réaction de Belooussov-Jabotinski",
      tagline: "Une réaction chimique qui dessine des spirales",
      body: "Mélangez bromate, acide malonique et un catalyseur dans les bonnes proportions et la solution ne se stabilise pas : elle pulse, change de couleur, s'organise spontanément en ondes spirales tournantes. La chimie est réelle ; la mathématique sous-jacente est un système de réaction-diffusion dont les motifs se retrouvent dans le code.",
    },
    turingpattern: {
      title: "Les motifs de Turing",
      tagline: "D'où viennent les taches du léopard",
      body: "En 1952, Alan Turing a montré que deux « substances chimiques » en interaction qui diffusent à des vitesses différentes peuvent rompre spontanément la symétrie et former des motifs stables : taches, rayures, réseaux ramifiés. Les mêmes équations expliquent le pelage du léopard, les rayures du zèbre, la peau du poisson-ange et des pans du développement embryonnaire. Un petit système de réaction-diffusion, une portée stupéfiante.",
    },
    sierpinski: {
      title: "Le triangle de Sierpiński",
      tagline: "Un seul fractal, trois chemins pour y arriver",
      body: "Le même fractal triangulaire troué apparaît à partir de trois recettes complètement différentes : subdivision récursive d'un triangle, jeu du chaos à trois sommets et entrées impaires du triangle de Pascal. Le motif est le point fixe de trois processus indépendants : preuves convergentes que cette structure était inévitable.",
    },
    chaosgame: {
      title: "Le jeu du chaos",
      tagline: "Lance un dé, dessine un fractal",
      body: "Placez trois points en triangle. Choisissez un point de départ quelconque. Répétez : tirez un sommet au hasard, avancez de la moitié du chemin et marquez la position. En quelques milliers de tirages, le bruit se condense en un triangle de Sierpiński parfait : l'ordre surgi du hasard pur, sans autre instruction qu'une étape de bissection.",
    },
    penrose: {
      title: "Les pavages de Penrose",
      tagline: "Des tuiles qui couvrent le plan sans jamais se répéter",
      body: "Le pavage cerf-volant-et-fléchette de Roger Penrose couvre un plan infini avec seulement deux formes de tuile, mais aucune portion finie ne se reproduit exactement ailleurs. Les symétries sont d'ordre cinq, interdites par la cristallographie classique, et secrètement régies par le nombre d'or. Les quasi-cristaux naturels copient l'astuce.",
    },
    apollonian: {
      title: "L'empilement apollinien",
      tagline: "Des cercles dans des cercles dans des cercles",
      body: "Partez de trois cercles mutuellement tangents. On peut en tracer deux autres tangents aux trois ; remplissez chaque interstice par un nouveau tel cercle, récursivement, à l'infini. Le théorème de Descartes lie leurs courbures algébriquement, et dans certaines configurations initiales chaque cercle de l'empilement a une courbure entière. De la géométrie pleine d'arithmétique secrète.",
    },
    phi: {
      title: "Nombre d'or & Fibonacci",
      tagline: "1, 1, 2, 3, 5, 8 … et le rapport qui se cache partout",
      body: "Chaque terme de la suite de Fibonacci est la somme des deux précédents. Le rapport de termes consécutifs converge vers φ = (1 + √5)/2 ≈ 1,618. Le même φ se retrouve dans les spirales des graines de tournesol, dans les pommes de pin, dans les proportions de l'architecture et, moins fiablement, dans les affiches qui en parlent.",
    },
    buffon: {
      title: "Pi par l'aiguille de Buffon",
      tagline: "Jetez des aiguilles sur du papier rayé, divisez, obtenez π",
      body: "Tracez des lignes parallèles distantes de d. Lâchez au hasard une aiguille de longueur ℓ ≤ d. La probabilité que l'aiguille croise une ligne vaut exactement 2ℓ/(πd). Donc en lâchant mille aiguilles et en comptant les croisements on estime π : une constante issue des cercles, surgie d'aiguilles droites sur du papier droit.",
    },
    hilberthotel: {
      title: "L'hôtel de Hilbert",
      tagline: "Toujours une chambre de plus, même complet",
      body: "Imaginez un hôtel à une infinité de chambres, toutes occupées. Un nouveau client arrive ; demandez à chacun de monter d'une chambre, et la chambre 1 est libre. Une infinité de nouveaux clients arrivent ; déplacez chacun au double de son numéro, libérant toutes les chambres impaires. L'infini ne se comporte comme rien de fini, et l'hôtel de Hilbert en est l'introduction la plus joyeuse.",
    },
    gabrielshorn: {
      title: "La trompette de Gabriel",
      tagline: "Volume fini, surface infinie",
      body: "Faites tourner la courbe y = 1/x autour de l'axe des x, pour x ≥ 1. La trompette obtenue a un volume fini (π unités cubiques), mais une surface infinie. Vous pourriez y verser π unités cubiques de peinture ; vous ne pourriez jamais en peindre l'extérieur.",
    },
    cantor: {
      title: "L'argument diagonal de Cantor",
      tagline: "Il y a plus de réels que d'entiers à compter",
      body: "Supposez que les réels entre 0 et 1 puissent être listés en suite. Cantor montre comment construire, à partir de toute telle liste, un réel qui en est absent : changez le premier chiffre du premier, le deuxième chiffre du deuxième, et ainsi de suite le long de la diagonale. Le nouveau réel ne peut être aucun de la liste. Les réels sont indénombrables, et l'infini a des tailles.",
    },
    godel: {
      title: "L'incomplétude de Gödel",
      tagline: "Il existe des énoncés vrais qu'aucun système ne peut prouver",
      body: "Kurt Gödel, 1931. Dans tout système formel cohérent assez riche pour exprimer l'arithmétique, il existe un énoncé vrai que le système lui-même ne peut prouver. L'astuce : bâtir une phrase qui dit, dans le langage du système, « je ne suis pas prouvable ». Si vous pouviez la prouver, elle serait fausse ; si vous ne le pouvez pas, elle est exactement ce qu'elle affirme. La mathématique ne sera jamais complète comme Hilbert l'espérait.",
    },
    halting: {
      title: "Le problème de l'arrêt",
      tagline: "Aucun programme ne peut prédire tous les autres",
      body: "Alan Turing, 1936. Supposez une fonction magique arrête(P, x) qui décide si le programme P s'arrête sur l'entrée x. Construisez un programme H' qui appelle arrête sur lui-même puis fait l'inverse : s'arrêter si arrête(H', H') dit boucle, boucler si arrête dit arrêter. Donnez H' en entrée à lui-même. Contradiction. Donc aucun tel décideur universel n'existe. La limite originelle de ce que les ordinateurs peuvent décider.",
    },
    pvsnp: {
      title: "P contre NP",
      tagline: "La plus grande question ouverte de l'informatique",
      body: "P est la classe des problèmes qu'un ordinateur résout vite. NP est la classe où, étant donnée une réponse, on la vérifie vite. Tout problème NP est-il secrètement dans P ? Des décennies de recherche, un prix Clay d'un million de dollars, aucune preuve dans un sens ou l'autre. Si P = NP, tout système cryptographique tomberait et tout plus court chemin fondrait. La plupart parient P ≠ NP, mais personne ne sait.",
    },
    rsa: {
      title: "RSA & fonctions à sens unique",
      tagline: "Multiplier est facile ; factoriser est impossible",
      body: "Rivest, Shamir, Adleman, 1977. Prenez deux énormes nombres premiers p et q. Multipliez : n = p · q. Tout le monde sait multiplier, personne ne sait scinder n sans un calcul colossal. De cette asymétrie viennent la cryptographie à clé publique, les signatures numériques, la banque en ligne et les chats chiffrés. La mathématique sous chaque poignée de main TLS.",
    },
    mobius: {
      title: "Ruban de Möbius & bouteille de Klein",
      tagline: "Des surfaces à une seule face",
      body: "Faites un demi-tour à une bande de papier et collez les extrémités. Le résultat a un bord et une face : une fourmi qui parcourt la surface visite « les deux côtés » sans jamais traverser le bord. En quatre dimensions, le même tour appliqué à un tube donne la bouteille de Klein : une surface fermée sans intérieur ni extérieur. Des jouets, de l'art et les fondations de la topologie.",
    },
    eulerchar: {
      title: "Caractéristique d'Euler",
      tagline: "S − A + F = 2 pour tout polyèdre sage",
      body: "Comptez les sommets, soustrayez les arêtes, ajoutez les faces. Pour tout polyèdre sans trou, la réponse vaut toujours 2 : cube, dodécaèdre, ballon de foot, votre maison. Le nombre est un invariant topologique : étirez la forme à votre guise, la réponse reste fixe. Ajoutez un trou et il tombe à 0. La topologie en une équation.",
    },
    konigsberg: {
      title: "Les ponts de Königsberg",
      tagline: "Sept ponts, une promenade impossible",
      body: "En 1736, Leonhard Euler prouve qu'on ne peut traverser exactement une fois chacun des sept ponts de Königsberg. La preuve : ramener la carte à un graphe ; un chemin eulérien n'existe que si au plus deux îles ont un nombre impair de ponts. Königsberg en avait quatre de degré impair. Avec ce raisonnement, Euler inventait la théorie des graphes.",
    },
    fourcolor: {
      title: "Le théorème des quatre couleurs",
      tagline: "Toute carte plane se colore avec au plus quatre couleurs",
      body: "Énoncé en 1852, prouvé en 1976 par Kenneth Appel et Wolfgang Haken. Toute subdivision du plan en régions peut être coloriée avec au plus quatre couleurs sans que deux régions voisines partagent leur couleur. Ce fut le premier grand théorème vérifié par ordinateur : il réduit le problème à 1834 configurations inévitables et les vérifie une à une. Pendant des années on a débattu de savoir si la preuve « comptait vraiment ».",
    },
    smallworld: {
      title: "Six degrés & petits mondes",
      tagline: "Deux personnes quelconques, à six poignées de main",
      body: "L'expérience de Stanley Milgram (1967) envoyait des lettres à travers les États-Unis par contacts personnels. La chaîne moyenne était d'environ six maillons. En 1998, Duncan Watts et Steven Strogatz montrent qu'il suffit d'ajouter quelques raccourcis aléatoires à un réseau régulier pour faire chuter la longueur moyenne des chemins à environ log(N) tout en conservant un fort clustering local. Réseaux sociaux, cerveaux, réseaux électriques et Internet vivent tous dans ce régime de petit monde.",
    },
    riemann: {
      title: "L'hypothèse de Riemann",
      tagline: "Tout zéro non trivial de ζ se trouve sur la droite critique",
      body: "La fonction zêta de Riemann ζ(s) = 1 + 1/2ˢ + 1/3ˢ + 1/4ˢ + … se prolonge à tout le plan complexe. Les zéros qui ne sont pas aux entiers pairs négatifs semblent tous se tenir sur une seule droite verticale : partie réelle exactement 1/2. Bernhard Riemann l'a conjecturé en 1859 et personne ne l'a prouvé ni réfuté depuis. Une preuve fixerait la distribution des nombres premiers ; l'un des sept problèmes du millénaire, un million de dollars à la clé.",
    },
    backprop: {
      title: "Rétropropagation",
      tagline: "Descente de gradient sur la règle de la chaîne",
      body: "La rétropropagation est l'algorithme qui permet à un réseau de neurones d'apprendre de ses erreurs. Fais passer une entrée à travers les couches, compare la sortie à la cible, puis remonte la règle de la chaîne pour déterminer, poids par poids, de combien chacun doit changer pour rapprocher la réponse la prochaine fois. Tout l'essor moderne de l'IA repose sur cette idée : juste du calcul multivariable plus beaucoup de GPUs. Découverte plusieurs fois indépendamment ; popularisée par Rumelhart, Hinton et Williams en 1986.",
    },
  },
};
