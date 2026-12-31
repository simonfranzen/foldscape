import type { TopicApplications } from "../topicApplications";

export const applications: TopicApplications = {
  sat: [
    {
      domain: "Vérification matérielle et de puces",
      description:
        "Avant la fabrication d'une puce, les vérifications d'équivalence et de propriétés sont compilées en instances SAT/SMT ; Intel, AMD et Apple les exécutent des millions de fois par jour. Un bug manqué sur un jeu de masques à plusieurs millions de dollars est catastrophique : le bounded model checking fondé sur SAT est désormais une pratique standard en EDA.",
    },
    {
      domain: "Vérification logicielle et analyse de programmes",
      description:
        "Z3 de Microsoft (un solveur SMT bâti sur un cœur SAT) vérifie des pilotes, trouve des failles de sécurité et contrôle que les optimisations du compilateur préservent le sens. SAT/SMT sous-tend l'exécution symbolique et une grande part de l'analyse statique moderne.",
    },
    {
      domain: "Planification, ordonnancement et configuration",
      description:
        "Les planificateurs d'IA, la création d'emplois du temps et les configurateurs de produits (quelles options de voiture sont compatibles entre elles ?) encodent leurs contraintes en clauses booléennes et les confient à un solveur SAT, souvent plus rapide qu'un algorithme sur mesure.",
    },
    {
      domain: "Cryptanalyse",
      description:
        "Encoder la logique d'un chiffre en formule FNC permet à un solveur SAT de chercher des clés ou des collisions ; des attaques SAT ont analysé des versions à tours réduits de fonctions de hachage et de chiffrements de flux.",
    },
  ],
  mandelbrot: [
    {
      domain: "Art génératif et motion design",
      description:
        "Cinéastes et artistes numériques zooment dans l'ensemble de Mandelbrot pour produire des arrière-plans pour tout, des clips musicaux aux séquences d'ouverture des keynotes Apple.",
    },
    {
      domain: "Antennes fractales",
      description:
        "Des contours façonnés à la Mandelbrot/Julia sont utilisés dans certaines antennes multibandes compactes (par exemple les premiers modules Bluetooth), car la forme autosimilaire résonne sur de nombreuses fréquences.",
    },
    {
      domain: "Enseignement",
      description:
        "Exemple universitaire standard pour la dynamique complexe, le chaos déterministe et la frontière entre ordre et chaos.",
    },
    {
      domain: "Analogues naturels",
      description:
        "Côtes, crêtes montagneuses, frondes de fougère et fleurettes de brocoli présentent la même structure de bord autosimilaire : c'était précisément le propos de Mandelbrot sur la géométrie fractale.",
    },
  ],
  life: [
    {
      domain: "Enseignement de l'informatique",
      description:
        "Tout cursus d'informatique, du MIT 6.001 aux clubs lycéens, utilise le Life de Conway pour enseigner l'émergence, les automates cellulaires et la Turing-complétude en un après-midi.",
    },
    {
      domain: "Art génératif",
      description:
        "Les designers utilisent Life et ses variantes (HighLife, Day & Night…) pour générer des visuels en perpétuelle évolution pour clips, installations et économiseurs d'écran.",
    },
    {
      domain: "Modélisation biologique discrète",
      description:
        "Démographie, dynamique proie-prédateur et propagation épidémique sont parfois prototypées sur des grilles façon Life avant de passer à des modèles à base d'agents plus riches.",
    },
    {
      domain: "Bricolage matériel",
      description:
        "Les projets FPGA et microcontrôleurs affichent souvent Life sur des matrices LED comme « hello world » du matériel cellulaire parallèle.",
    },
  ],
  nand: [
    {
      domain: "Au cœur de chaque puce",
      description:
        "Du silicium série M d'Apple aux microcontrôleurs industriels, des milliards de portes NAND sont gravées dans le silicium chaque minute. De nombreux ASIC numériques sont synthétisés uniquement à partir de NAND.",
    },
    {
      domain: "Mémoire flash",
      description:
        "La mémoire flash NAND (clés USB, SSD, smartphones) doit son nom et son architecture aux portes NAND organisées en réseaux de transistors à grille flottante.",
    },
    {
      domain: "Cours de matériel",
      description:
        "Le cours nand2tetris construit un ordinateur complet en partant d'une seule puce NAND, utilisé dans plus de 100 universités.",
    },
    {
      domain: "Logique embarquée",
      description:
        "Des circuits discrets 74HC00 contenant quatre portes NAND continuent d'être produits aujourd'hui pour la logique de glue, le décalage de niveau et les oscillateurs sur les PCB amateurs.",
    },
  ],
  iota: [
    {
      domain: "Interpréteurs de combinateurs",
      description:
        "Les compilateurs de langages fonctionnels (par exemple Lazy K) traduisent les programmes du lambda-calcul en expressions pures de combinateurs (façon Iota) lors de la génération de code.",
    },
    {
      domain: "Langages ésotériques",
      description:
        "Iota et son frère Jot sont des langages de programmation minimalistes utilisés pour étudier la plus petite syntaxe Turing-complète possible.",
    },
    {
      domain: "Enseignement du lambda-calcul",
      description:
        "Les universités utilisent Iota pour montrer qu'un unique combinateur suffit, séparant ainsi syntaxe et puissance de calcul.",
    },
  ],
  rule110: [
    {
      domain: "Wolfram Physics Project",
      description:
        "Le programme de Stephen Wolfram, visant à trouver la règle sous-jacente de l'univers, cite explicitement la règle 110 comme preuve que de très petites règles peuvent être universellement calculatoires.",
    },
    {
      domain: "Enseignement du calcul formel",
      description:
        "Citée dans toute introduction moderne aux automates cellulaires comme le plus simple système universel connu : une machine de Turing en un tweet.",
    },
    {
      domain: "Bruit procédural de texture",
      description:
        "Certaines bibliothèques de shaders utilisent la règle 110 (et la 30) comme source bon marché de bruit 1D complexe pour des graphismes génératifs stylisés.",
    },
  ],
  logistic: [
    {
      domain: "Biologie des populations",
      description:
        "L'équation logistique continue modélise des populations strictement bornées de bactéries, de levures et même de certains mammifères ; l'itération discrète est enseignée dans tout cours d'écologie quantitative.",
    },
    {
      domain: "Épidémiologie",
      description:
        "La croissance épidémique bornée (avec capacité de charge = pool des susceptibles) suit des courbes logistiques ; les courbes cumulées de cas de COVID-19 en sont un exemple manuel.",
    },
    {
      domain: "Apprentissage automatique",
      description:
        "Les calendriers de taux d'apprentissage en deep learning tombent parfois dans le même chaos par doublement de période quand le taux est trop grand ; l'itération logistique en donne l'intuition.",
    },
    {
      domain: "Neurosciences",
      description:
        "Les modèles de taux de décharge neuronale à fort courant d'entrée bifurquent exactement comme l'itération logistique, prédisant l'apparition de décharges irrégulières.",
    },
    {
      domain: "Climat et météo",
      description:
        "Le doublement de période à la Feigenbaum a été reproduit expérimentalement dans des cellules de convection, montrant la même route universelle vers la turbulence.",
    },
  ],
  lorenz: [
    {
      domain: "Prévision météorologique",
      description:
        "Les services opérationnels recourent aux méthodes d'ensemble parce que l'atmosphère partage la sensibilité de Lorenz aux conditions initiales : la prévisibilité s'effondre au bout d'environ 14 jours.",
    },
    {
      domain: "Modélisation climatique",
      description:
        "L'article de Lorenz de 1963 a fait naître la théorie moderne du chaos et façonne notre lecture des limites de prévisibilité des simulations climatiques à long terme.",
    },
    {
      domain: "Enseignement",
      description:
        "Tout cours de licence en systèmes dynamiques visualise l'attracteur de Lorenz comme l'attracteur étrange canonique.",
    },
    {
      domain: "Communication sécurisée",
      description:
        "Des schémas de chiffrement chaotique ont utilisé la synchronisation à la Lorenz pour masquer des signaux : niche, mais réel (Cuomo et Oppenheim, 1993).",
    },
  ],
  fourier: [
    {
      domain: "MP3, AAC, Opus",
      description:
        "Tous les codecs audio modernes avec perte transforment de courtes fenêtres de son dans le domaine fréquentiel, jettent les composantes inaudibles puis transforment en sens inverse.",
    },
    {
      domain: "JPEG et HEIC",
      description:
        "Chaque bloc de 8×8 pixels d'une image JPEG est stocké sous forme de coefficients de la transformée en cosinus discrète, d'où les motifs horizontaux/verticaux du ringing JPEG.",
    },
    {
      domain: "IRM",
      description:
        "Une machine IRM mesure littéralement des coefficients de Fourier (l'espace k) de vos tissus et les transforme en sens inverse pour produire l'image vue chez le médecin.",
    },
    {
      domain: "Wi-Fi, 5G, ADSL",
      description:
        "Les transmissions sans fil et filaires modernes utilisent l'OFDM, qui répartit les données sur des milliers de porteuses sinusoïdales soigneusement espacées : de l'ingénierie de Fourier pure.",
    },
    {
      domain: "Parole et ML",
      description:
        "Les caractéristiques mel-spectrogrammes (audio transformé par Fourier) constituent l'entrée de presque tous les modèles de reconnaissance vocale et d'assistants vocaux.",
    },
  ],
  euler: [
    {
      domain: "Traitement du signal",
      description:
        "Tout manuel de DSP utilise e^{iωt} comme sinusoïde complexe canonique ; FFT, transformée en Z et conception de filtres vivent sur la formule d'Euler.",
    },
    {
      domain: "Mécanique quantique",
      description:
        "Les fonctions d'onde sont des exponentielles complexes ; les facteurs de phase e^{iθ} portent les motifs d'interférence qui rendent la mécanique quantique quantique.",
    },
    {
      domain: "Analyse des circuits en courant alternatif",
      description:
        "Les ingénieurs en électricité modélisent tensions et courants alternatifs comme des exponentielles complexes ; l'arithmétique d'impédance via phaseurs est une application directe de la formule d'Euler.",
    },
    {
      domain: "Théorie du contrôle",
      description:
        "La stabilité des systèmes asservis se lit à la position des pôles dans le plan complexe ; la formule d'Euler est le pont entre temps et fréquence.",
    },
  ],
  banach: [
    {
      domain: "Enseignement de la théorie des ensembles",
      description:
        "Banach-Tarski est l'exemple manuel de pourquoi l'axiome du choix prête à controverse, utilisé dans tout cours de master en analyse réelle.",
    },
    {
      domain: "Fondements des mathématiques",
      description:
        "Il a motivé au XXᵉ siècle les travaux sur des fondements ensemblistes alternatifs (constructivisme, intuitionnisme) et influencé les preuves vérifiées par ordinateur.",
    },
    {
      domain: "Philosophie des mathématiques",
      description:
        "Fréquemment invoqué dans les discussions sur le réalisme mathématique, le sens de l'« infini » et les limites de l'intuition.",
    },
  ],
  lsystem: [
    {
      domain: "Plantes procédurales au cinéma et dans les jeux",
      description:
        "Arbres, fougères et herbes dans des titres comme Le Roi Lion (1994), Avatar (2009) et d'innombrables jeux modernes sont générés à partir de L-systèmes via SpeedTree et des middlewares similaires.",
    },
    {
      domain: "Architecture et CAO",
      description:
        "Les outils d'architecture générative (Grasshopper pour Rhino) utilisent les L-systèmes pour faire croître des structures ramifiées, des façades et des réseaux de rues.",
    },
    {
      domain: "Recherche en biologie végétale",
      description:
        "Les biologistes ajustent des L-systèmes à des espèces réelles (par exemple la topologie du pommier) pour étudier dynamique de croissance, compétition pour la lumière et optimisation du rendement.",
    },
    {
      domain: "Composition musicale",
      description:
        "Les compositeurs et compositrices mappent les chaînes de L-systèmes sur des événements MIDI pour faire pousser algorithmiquement des thèmes qui développent une autosimilarité fractale dans le temps.",
    },
  ],
  wang: [
    {
      domain: "Graphisme temps réel",
      description:
        "Les jeux de tuiles de Wang servent à empaqueter des textures non répétitives (herbe, brique, sable) dans de minuscules atlas, important sur les appareils à mémoire limitée comme les GPU mobiles.",
    },
    {
      domain: "Conception procédurale de niveaux",
      description:
        "Les moteurs de jeu (Houdini, moteurs roguelike maison) utilisent les tuiles de Wang pour assembler de grandes cartes de donjons ou de mondes à partir de petites briques modulaires, sans coutures visibles.",
    },
    {
      domain: "Matériaux et quasi-cristaux",
      description:
        "La théorie des tuiles de Wang recoupe en partie les mathématiques des quasi-cristaux : toutes deux produisent des arrangements infinis apériodiques.",
    },
  ],
  collatz: [
    {
      domain: "Problème ouvert de mathématiques pures",
      description:
        "Listé parmi les problèmes ouverts les plus célèbres de la théorie élémentaire des nombres ; vérifié par ordinateur jusqu'à 2,95×10²⁰ en 2024.",
    },
    {
      domain: "Calcul distribué",
      description:
        "Le projet BOINC / collatzconjecture.org externalise la recherche d'un contre-exemple en utilisant du temps GPU bénévole.",
    },
    {
      domain: "Pédagogie",
      description:
        "Utilisé dans les démonstrations de « tours de nombres » au collège et dans les projets de recherche de licence sur les suites entières.",
    },
  ],
  doublependulum: [
    {
      domain: "Robotique",
      description:
        "Les bras robotisés à deux maillons sont mathématiquement des doubles pendules ; comprendre leur couplage non linéaire est essentiel pour le contrôle stable des manipulateurs industriels.",
    },
    {
      domain: "Biomécanique",
      description:
        "Les membres humains lors de la marche, du lancer et des mouvements gymniques sont modélisés comme des systèmes multi-pendules pour la recherche en rééducation et en prothèses.",
    },
    {
      domain: "Musées de sciences",
      description:
        "Les expositions de doubles pendules dans les musées (par exemple Exploratorium, Deutsches Museum) démontrent physiquement l'effet papillon au public.",
    },
    {
      domain: "Acrobatie et gréage",
      description:
        "Le Cirque du Soleil et les gréeurs de spectacle doivent comprendre la dynamique pendule-de-pendule pour des chorégraphies sûres au trapèze et aux tissus aériens.",
    },
  ],
  bzr: [
    {
      domain: "Arythmies cardiaques",
      description:
        "Des motifs d'ondes spirales très semblables aux spirales BZR sont observés à la surface du cœur lors de la fibrillation, centraux pour la conception et la recherche sur les défibrillateurs.",
    },
    {
      domain: "Neurosciences",
      description:
        "La dépression corticale envahissante (une onde de dépolarisation neuronale liée aux migraines) est modélisée comme un milieu excitable façon BZR.",
    },
    {
      domain: "Enseignement de la chimie",
      description:
        "BZR est la plus spectaculaire démo de « chimie vivante » qu'un enseignant de lycée puisse montrer : oscillation visible dans un ballon.",
    },
    {
      domain: "Théorie primée par le Nobel",
      description:
        "Ilya Prigogine a reçu le prix Nobel 1977 pour la théorie des structures dissipatives, fondée sur des systèmes comme BZR.",
    },
  ],
  turingpattern: [
    {
      domain: "Biologie du développement",
      description:
        "Les rayures du poisson-zèbre, l'espacement des follicules pileux chez la souris, la formation des empreintes digitales et le patterning des doigts chez les embryons de vertébrés suivent, d'après les mesures, des dynamiques de Turing.",
    },
    {
      domain: "Phyllotaxie",
      description:
        "Les spirales de graines de tournesol, les écailles de pomme de pin et les écailles d'ananas émergent de réaction-diffusion plus angle d'or : chimie de Turing sur surface en croissance.",
    },
    {
      domain: "Art génératif et graphisme",
      description:
        "Les motifs de réaction-diffusion sont largement utilisés comme bruit procédural de texture (peau, écorce, corail) dans des outils 3D comme Substance Designer et Houdini.",
    },
    {
      domain: "Libération de médicaments et matériaux",
      description:
        "Des microstructures auto-organisées dans les membranes polymères et les revêtements à libération de médicaments sont conçues à partir d'instabilités de type Turing.",
    },
  ],
  sierpinski: [
    {
      domain: "Antennes fractales",
      description:
        "Les antennes en triangle de Sierpiński sont des produits commerciaux : téléphones, routeurs Wi-Fi et récepteurs GPS utilisent des patchs fractals multibandes qui résonnent à de nombreuses fréquences dans un faible encombrement.",
    },
    {
      domain: "Échangeurs de chaleur",
      description:
        "Des canaux ramifiés façon Sierpiński apparaissent dans des plaques de refroidissement imprimées pour LED de puissance et refroidissement de puces, maximisant la surface d'échange.",
    },
    {
      domain: "Compression et graphisme",
      description:
        "Les systèmes de fonctions itérées (IFS façon Sierpiński) fondent les algorithmes de compression fractale d'images, encore utilisés dans des encodeurs de niche pour l'imagerie aérienne.",
    },
    {
      domain: "Réseaux",
      description:
        "Le routage IP hiérarchique et les topologies en arbre héritent de propriétés de mise à l'échelle fractale façon Sierpiński pour la répartition de charge.",
    },
  ],
  chaosgame: [
    {
      domain: "Bio-informatique",
      description:
        "La Chaos Game Representation (CGR) est un mode standard de visualisation des séquences d'ADN : chaque nucléotide pousse un point vers l'un des quatre coins d'un carré ; les espèces se regroupent en signatures fractales reconnaissables.",
    },
    {
      domain: "Compression fractale",
      description:
        "La compression fractale d'images de Barnsley encode les images en un petit ensemble d'applications contractantes que l'on récupère via le jeu du chaos.",
    },
    {
      domain: "Texturage procédural",
      description:
        "Les sorties du jeu du chaos (variantes de la fougère de Barnsley) sont largement employées pour le feuillage procédural et les coups de pinceau stylisés.",
    },
  ],
  penrose: [
    {
      domain: "Quasi-cristaux",
      description:
        "La découverte par Dan Shechtman en 1982 des quasi-cristaux métalliques (Nobel 2011) a été comprise grâce aux pavages de Penrose : la même mathématique de symétrie d'ordre cinq gouverne les deux.",
    },
    {
      domain: "Architecture",
      description:
        "La façade de la Storey Hall à Melbourne et plusieurs motifs mathématico-islamiques du palais de Topkapı utilisent une géométrie apériodique façon Penrose.",
    },
    {
      domain: "Science des matériaux",
      description:
        "Des revêtements quasi-cristallins (par exemple sur les poêles antiadhésives Sjöbo) sont commercialisés aujourd'hui, exploitant des arrangements atomiques façon pavage de Penrose.",
    },
    {
      domain: "Cryptographie",
      description:
        "Des générateurs pseudo-aléatoires récemment proposés utilisent des séquences de pavages apériodiques pour un échantillonnage à faible discrépance.",
    },
  ],
  apollonian: [
    {
      domain: "Empilement granulaire",
      description:
        "La manière dont sable, graviers et poudres pharmaceutiques remplissent les contenants se modélise par des empilements de sphères apolloniens, important pour le béton, les comprimés et la métallurgie des poudres.",
    },
    {
      domain: "Théorie des nombres",
      description:
        "Les empilements apolloniens entiers sont étudiés par les théoriciens analytiques des nombres : des travaux de Sarnak, Bourgain et Kontorovich ont fourni de nouveaux résultats sur les courbures premières.",
    },
    {
      domain: "Physique des mousses et des émulsions",
      description:
        "Les structures de mousse (mousse de bière, émulsions alimentaires, alvéoles pulmonaires) héritent, à leur formation, des contraintes d'empilement façon Apollonius.",
    },
    {
      domain: "Design graphique",
      description:
        "Logos, affiches et tatouages utilisent les filets d'Apollonius pour une géométrie radiale frappante.",
    },
  ],
  phi: [
    {
      domain: "Phyllotaxie végétale",
      description:
        "Les spirales de graines de tournesol, les écailles de pommes de pin et les arrangements foliaires de la plupart des plantes convergent vers l'angle d'or, vérifié sur des milliers d'espèces.",
    },
    {
      domain: "Fractions continues",
      description:
        "φ possède le développement en fraction continue le plus simple [1;1,1,…], ce qui en fait le nombre « le plus irrationnel », concept clé de la théorie KAM en mécanique classique.",
    },
    {
      domain: "Quasi-cristaux et Penrose",
      description:
        "Les rapports de longueurs dans les pavages de Penrose (et le facteur d'inflation) valent exactement φ ; le même rapport apparaît dans des quasi-cristaux réels découverts dans la nature en 2009.",
    },
    {
      domain: "Théorie des nombres",
      description:
        "Les nombres de Fibonacci fondent le théorème de Zeckendorf et des représentations entières efficaces utilisées dans certains algorithmes de compression et structures de données.",
    },
    {
      domain: "Scepticisme honnête",
      description:
        "Les affirmations selon lesquelles φ apparaîtrait dans le Parthénon, La Joconde, la coquille de nautile ou les proportions humaines sont en grande partie des mythes, démystifiés notamment par George Markowsky (1992).",
    },
  ],
  buffon: [
    {
      domain: "Intégration de Monte-Carlo",
      description:
        "L'aiguille de Buffon est la graine historique des méthodes de Monte-Carlo, aujourd'hui utilisées partout, de la valorisation financière (Black-Scholes) à la simulation de physique des particules (Geant4) et au rendu (path tracing).",
    },
    {
      domain: "Simulation physique",
      description:
        "L'échantillonnage aléatoire d'intégrales en grande dimension en QCD sur réseau, ingénierie nucléaire et conception de réacteurs étend la logique de Buffon à des millions de dimensions.",
    },
    {
      domain: "Infographie",
      description:
        "L'échantillonnage stratifié des rayons lumineux dans les path tracers modernes (Pixar, Cycles, Unreal Lumen) descend en ligne directe de l'aiguille de Buffon.",
    },
    {
      domain: "Enseignement des statistiques",
      description:
        "Démonstration introductive standard de probabilités ; encore réalisée dans les TP de statistique de licence partout dans le monde.",
    },
  ],
  hilberthotel: [
    {
      domain: "Théorie des ensembles et enseignement",
      description:
        "Analogie canonique pour comprendre l'arithmétique cardinale et la différence entre infinis dénombrables et non dénombrables.",
    },
    {
      domain: "Programmation avec structures infinies",
      description:
        "Les listes paresseuses infinies en Haskell, les générateurs en Python et les streams en Scala font écho aux remaniements façon hôtel de Hilbert de l'infini dénombrable.",
    },
    {
      domain: "Vulgarisation scientifique",
      description:
        "Vidéo TED-Ed, Vsauce, PBS Infinite Series : l'explication moderne de l'infini la plus partagée.",
    },
  ],
  gabrielshorn: [
    {
      domain: "Enseignement du calcul",
      description:
        "Exemple standard de début de calcul intégral d'une intégrale impropre contre-intuitive, présent dans tout manuel de deuxième année.",
    },
    {
      domain: "Philosophie des mathématiques",
      description:
        "Cité dans les débats sur le sens des paradoxes géométriques et les limites de l'intuition physique, expérience de pensée fondatrice.",
    },
    {
      domain: "Microfluidique",
      description:
        "Des analogues réels avec écoulement capillaire dans des canaux toujours plus étroits (dispositifs microfluidiques) rencontrent les cas limites que la corne de Gabriel formalise.",
    },
  ],
  cantor: [
    {
      domain: "Théorie de la calculabilité",
      description:
        "La diagonale de Cantor produit directement la preuve du problème de l'arrêt de Turing et les théorèmes d'incomplétude de Gödel, pierres angulaires de l'informatique théorique.",
    },
    {
      domain: "Théorie des langages de programmation",
      description:
        "Utilisée pour prouver qu'il n'existe aucun système de types « universel » qui décide le typage pour tous les programmes (théorème de Rice).",
    },
    {
      domain: "Cryptographie et complexité",
      description:
        "Les arguments de diagonalisation sous-tendent les résultats modernes de théorie de la complexité : séparations entre P, NP, EXP.",
    },
    {
      domain: "Philosophie des mathématiques",
      description:
        "L'argument de Cantor a renversé les visions aristotéliciennes et kantiennes de l'infini, façonnant la logique et la philosophie analytique du XXᵉ siècle.",
    },
  ],
  boids: [
    {
      domain: "Effets visuels au cinéma",
      description:
        "Batman, le défi (essaim de chauves-souris de 1992), Le Roi Lion (ruée de gnous de 1994) et d'innombrables films modernes utilisent les Boids, généralement via Massive ou Houdini.",
    },
    {
      domain: "Essaims de drones",
      description:
        "Les spectacles de drones records d'Intel (JO de PyeongChang 2018, JO de Paris 2024) utilisent des règles dérivées des Boids à très grande échelle.",
    },
    {
      domain: "Simulation de foules",
      description:
        "Les agences d'architecture simulent l'évacuation de stades et les flux en centres commerciaux avec des agents façon Boids, employés en planification de stades depuis les années 2000.",
    },
    {
      domain: "Essaims de robots",
      description:
        "Les laboratoires de recherche emploient des règles façon Boids pour des essaims robotiques autonomes en recherche et sauvetage et en surveillance agricole.",
    },
    {
      domain: "Vraie nature",
      description:
        "Les études empiriques sur les murmurations d'étourneaux (Cavagna et al., 2010), les bancs de poissons et les troupeaux confirment des règles très proches des Boids d'origine.",
    },
  ],
  aizawa: [
    {
      domain: "Recherche en systèmes dynamiques",
      description:
        "Aizawa fait partie d'une famille d'attracteurs étranges 3D utilisés pour tester intégrateurs numériques, algorithmes de visualisation et méthodes de détection du chaos.",
    },
    {
      domain: "Art mathématique",
      description:
        "Les artistes génératifs rendent les attracteurs d'Aizawa, Thomas et Halvorsen sous forme de tracés, de tirages et d'animations vendus sur Etsy et dans les foires d'art.",
    },
    {
      domain: "Enseignement",
      description:
        "De plus en plus utilisé aux côtés de Lorenz dans les cours de master de systèmes dynamiques pour montrer un éventail plus large de formes chaotiques.",
    },
  ],
  dla: [
    {
      domain: "Électrochimie",
      description:
        "Les dépôts de zinc, de cuivre et d'autres métaux obtenus en cellule électrolytique forment des dendrites de type DLA, directement pertinents pour la galvanoplastie, la conception de batteries (dendrites de lithium) et la corrosion.",
    },
    {
      domain: "Croissance cristalline",
      description:
        "La formation des flocons de neige, le givre sur les fenêtres, les dendrites minérales dans la roche : tous présentent des lois d'échelle DLA.",
    },
    {
      domain: "Biologie",
      description:
        "Les fronts de colonies bactériennes sur boîtes de Petri, les cônes de croissance neuronaux et la frontière de certaines tumeurs suivent des règles façon DLA.",
    },
    {
      domain: "Physique de la foudre",
      description:
        "La ramification des éclairs et les motifs de claquage diélectrique sont bien modélisés par la DLA.",
    },
  ],
  langton: [
    {
      domain: "Vie artificielle",
      description:
        "La fourmi de Langton est un exemple fondateur du champ de la vie artificielle qu'il a contribué à fonder au Santa Fe Institute.",
    },
    {
      domain: "Informatique théorique",
      description:
        "Utilisée comme exemple minimal de calcul universel pour les machines de Turing 2D ; encore citée dans des articles fondateurs de complexité.",
    },
    {
      domain: "Enseignement",
      description:
        "Exemple introductif favori des cours sur les automates cellulaires : la phase « autoroute » est l'un des phénomènes émergents les plus accessibles de l'informatique.",
    },
  ],
  pascalmod: [
    {
      domain: "Théorie des nombres",
      description:
        "Le théorème de Lucas (1878) anime directement des algorithmes efficaces pour les coefficients binomiaux modulo un nombre premier, utilisés en cryptographie, combinatoire des mots et programmation compétitive.",
    },
    {
      domain: "Théorie des codes",
      description:
        "Les codes correcteurs de Reed-Muller et BCH s'appuient sur la machinerie des coefficients binomiaux modulo p ; ils sont dans les codes QR, les sondes spatiales lointaines (Mariner 9, Voyager) et la TNT DVB-T.",
    },
    {
      domain: "Arts visuels",
      description:
        "Pascal mod 2 est l'origine algébrique du triangle de Sierpiński, vendu en poster, tissé dans des tapis, utilisé dans des installations de galerie.",
    },
  ],
  sternbrocot: [
    {
      domain: "Musique par ordinateur et accord",
      description:
        "Les compositeurs de musique microtonale utilisent Stern-Brocot pour trouver des approximations tempérées des rapports d'intonation juste, central pour la musique xénharmonique.",
    },
    {
      domain: "Conception d'engrenages en robotique",
      description:
        "La recherche des meilleures approximations rationnelles de rapports d'engrenages parcourt l'arbre de Stern-Brocot pour trouver des réductions mécaniques efficaces.",
    },
    {
      domain: "Calendriers",
      description:
        "Les règles d'année bissextile fondées sur des fractions continues (calendrier persan, corrections grégoriennes proposées) se déduisent des médiantes de Stern-Brocot.",
    },
    {
      domain: "Rendu d'image",
      description:
        "L'échantillonnage sous-pixel et la rastérisation moderne des polices utilisent des médiantes façon Stern-Brocot pour choisir les rapports de couverture de pixel.",
    },
  ],
  ulam: [
    {
      domain: "Théorie des nombres pure",
      description:
        "Visualiser les nombres premiers via les spirales façon Ulam continue d'inspirer de nouvelles conjectures sur les densités de premiers polynomiaux (Hardy-Littlewood, Sato-Tate).",
    },
    {
      domain: "Enseignement",
      description:
        "Présentation standard dans les musées de mathématiques et exploration introductive dans les cours de théorie des nombres.",
    },
    {
      domain: "Art génératif",
      description:
        "Des œuvres dérivées de la spirale d'Ulam apparaissent dans les expositions d'artistes (Roman Verostko, Tristan Perich).",
    },
  ],
  cardioid: [
    {
      domain: "Ingénierie audio",
      description:
        "Les microphones cardioïdes (utilisés par tout podcasteur et professionnel du broadcast) doivent leur nom au diagramme de captation cardioïde : sensibles à l'avant et sourds à l'arrière.",
    },
    {
      domain: "Conception d'antennes",
      description:
        "Certains diagrammes de directivité d'antennes sont cardioïdes ; courants en VHF marine et en équipement de radiogoniométrie.",
    },
    {
      domain: "Architecture et éclairage",
      description:
        "Des réflecteurs cardioïdes sont utilisés dans l'éclairage de théâtre classique (PAR cans) pour projeter des faisceaux asymétriques.",
    },
    {
      domain: "Lien avec Mandelbrot",
      description:
        "Le bulbe principal de l'ensemble de Mandelbrot est exactement une cardioïde ; comprendre cette forme éclaire le diagramme de bifurcation de Mandelbrot.",
    },
  ],
  galton: [
    {
      domain: "Enseignement des statistiques",
      description:
        "La planche de Galton est la démonstration canonique du théorème central limite, présente dans presque tous les musées de sciences (Deutsches Museum, Boston Museum of Science, MOSS Toronto).",
    },
    {
      domain: "Quinconce en génétique",
      description:
        "Galton a construit la planche d'origine pour rendre visibles les statistiques héréditaires au public victorien ; elle a posé les bases de la biométrie et de la génétique statistique.",
    },
    {
      domain: "Plinko et conception de jeu",
      description:
        "Les planches de Galton ont inspiré le jeu télévisé Plinko et les jeux mobiles modernes de pachinko et de machines à sous, physiques comme numériques.",
    },
    {
      domain: "Analyse de tolérances en fabrication",
      description:
        "Les calculs statistiques de cumul de tolérances en mécanique invoquent directement la logique du théorème central limite que la planche de Galton visualise.",
    },
  ],
  magpendulum: [
    {
      domain: "Démonstrations de chaos",
      description:
        "Le jouet de bureau « pendule à trois aimants » est la démonstration physique la plus populaire des bassins d'attraction fractals, vendu par ThinkGeek, Nikola Labs et de nombreuses boutiques de cadeaux scientifiques.",
    },
    {
      domain: "Recherche en lévitation magnétique",
      description:
        "La dynamique des pendules à aimants permanents sous-tend les trains maglev, les paliers magnétiques et les amortisseurs magnétorhéologiques.",
    },
    {
      domain: "Enseignement",
      description:
        "Démonstration standard de dynamique non linéaire en licence de physique ; sert à enseigner l'espace des phases, la dissipation et la sensibilité à l'état final.",
    },
  ],
  godel: [
    {
      domain: "Fondements des mathématiques",
      description:
        "Gödel a mis fin au programme hilbertien de mécanisation des mathématiques ; il a refaçonné ce que les mathématiciens et mathématiciennes croient démontrable en principe.",
    },
    {
      domain: "Informatique",
      description:
        "L'indéfinissabilité de la vérité de Tarski, le problème de l'arrêt de Turing et le théorème de Rice en sont des descendants directs, présents dans tout cours de licence de logique et calculabilité.",
    },
    {
      domain: "Philosophie de l'esprit",
      description:
        "L'argument de Penrose selon lequel l'esprit humain n'est pas purement algorithmique (L'esprit, l'ordinateur et les lois de la physique, 1989) s'appuie fortement sur Gödel (controversé mais influent).",
    },
    {
      domain: "Logiciel vérifié",
      description:
        "Les assistants de preuve modernes (Coq, Lean, Isabelle) se heurtent quotidiennement aux limites de Gödel ; toute leur utilité tient à formaliser ce qui est démontrable dans un système explicite.",
    },
  ],
  halting: [
    {
      domain: "Compilateurs et analyse statique",
      description:
        "Les analyseurs statiques modernes (Coverity, Infer, le borrow checker de Rust) doivent renoncer à une précision parfaite parce que les propriétés non triviales de programmes sont indécidables : conséquence directe du problème de l'arrêt (théorème de Rice).",
    },
    {
      domain: "Antivirus",
      description:
        "Pourquoi aucun antivirus n'attrape tous les logiciels malveillants : détecter parfaitement les programmes hostiles reviendrait à résoudre une variante du problème de l'arrêt.",
    },
    {
      domain: "Nuages de calcul",
      description:
        "Les autoscalers cloud ne peuvent jamais garantir que « cette tâche utilisateur se terminera » ; ils imposent des délais parce que décider de l'arrêt est impossible.",
    },
    {
      domain: "Enseignement",
      description:
        "Introduction canonique à l'indécidabilité dans tous les cours de théorie de la calculabilité du monde.",
    },
  ],
  pvsnp: [
    {
      domain: "Cryptographie",
      description:
        "Si P = NP, RSA, AES, toute la blockchain et le trafic protégé par TLS seraient cassés du jour au lendemain : tout secret numérique moderne dépend du fait que P ≠ NP en pratique.",
    },
    {
      domain: "Optimisation",
      description:
        "Logistique (routage UPS), conception de puces (placement-routage) et recherche d'hyperparamètres en apprentissage automatique attaquent des problèmes NP-difficiles par heuristique parce que les solutions exactes sont hors de portée.",
    },
    {
      domain: "IA et solveurs SAT",
      description:
        "Les solveurs SAT/SMT modernes (Z3, MiniSat) résolvent couramment des instances NP-difficiles à des millions de variables grâce à des heuristiques astucieuses, alors même que la complexité au pire cas est exponentielle.",
    },
    {
      domain: "Bio-informatique",
      description:
        "Le repliement des protéines, l'assemblage de génomes et la reconstruction d'arbres phylogénétiques sont tous NP-difficiles, ce qui pousse le domaine à inventer des algorithmes d'approximation et des méthodes d'IA (AlphaFold).",
    },
    {
      domain: "Prix ouvert",
      description:
        "L'un des sept problèmes du millénaire de Clay, doté d'un prix d'un million de dollars pour une preuve ou une réfutation.",
    },
  ],
  rsa: [
    {
      domain: "TLS / HTTPS",
      description:
        "Chaque cadenas dans votre navigateur fait intervenir, lors du handshake initial, RSA ou son cousin sur courbes elliptiques (ECDSA), des milliards de fois par seconde.",
    },
    {
      domain: "Signatures numériques",
      description:
        "L'App Store d'Apple, Google Play et Microsoft Update signent chaque version avec de la cryptographie à clé publique façon RSA ; en cas de falsification, les logiciels malveillants se répandraient librement.",
    },
    {
      domain: "Banque et blockchain",
      description:
        "Les messages SWIFT, les transactions par carte à puce et la plupart des portefeuilles blockchain reposent sur des hypothèses de dureté de la factorisation ou du logarithme discret équivalentes à RSA.",
    },
    {
      domain: "Documents d'identité",
      description:
        "Les passeports modernes (ICAO 9303) contiennent des données biométriques signées par RSA ; les postes-frontières vérifient la signature face aux CA nationales.",
    },
    {
      domain: "Panique post-quantique",
      description:
        "L'algorithme de Shor casse RSA sur un ordinateur quantique suffisamment grand ; le NIST est en train de standardiser des successeurs post-quantiques (Kyber, Dilithium).",
    },
  ],
  mobius: [
    {
      domain: "Bandes transporteuses industrielles",
      description:
        "Les courroies d'entraînement en bande de Möbius s'usent uniformément sur les deux « côtés » (il n'y en a qu'un !), utilisées dans les vieilles presses d'imprimerie, les bandes modernes d'enregistrement et certains systèmes VHS.",
    },
    {
      domain: "Génie mécanique",
      description:
        "Des engrenages de Möbius et des résistances en forme de Möbius ont été brevetés pour réduire de moitié respectivement l'usure et l'inductance.",
    },
    {
      domain: "Recherche en topologie",
      description:
        "La bande de Möbius est la surface non orientable la plus simple, porte d'entrée vers un vaste domaine qui classifie toutes les surfaces, utilisé en cosmologie et en théorie des cordes.",
    },
    {
      domain: "Art et architecture",
      description:
        "Le Ruban sans fin de Max Bill, le triangle du symbole de recyclage et des architectes du Mexique à Astana utilisent la topologie de Möbius pour des installations frappantes.",
    },
    {
      domain: "Chimie",
      description:
        "Les molécules aromatiques de Möbius (Heilbronner 1964 ; première synthèse en 2003) portent une demi-torsion des électrons π ; elles affichent des propriétés électroniques qu'aucun cycle plan ne peut avoir.",
    },
  ],
  eulerchar: [
    {
      domain: "Infographie",
      description:
        "La validation de maillages (Blender, Maya) vérifie V−A+F face au χ attendu pour détecter trous ou géométrie dupliquée avant impression 3D.",
    },
    {
      domain: "Topologie des données",
      description:
        "Les pipelines d'homologie persistante utilisent des caractéristiques d'Euler pour résumer la forme de nuages de points en grande dimension, appliqué en génomique, réseaux de capteurs et cosmologie.",
    },
    {
      domain: "Architecture",
      description:
        "Les dômes géodésiques de Buckminster Fuller (Spaceship Earth d'Epcot, Biosphère de Montréal) sont conçus pour que V−A+F=2 force exactement 12 pentagones parmi les hexagones.",
    },
    {
      domain: "Conception du ballon de football",
      description:
        "Le ballon classique en icosaèdre tronqué porte 12 pentagones et 20 hexagones ; la formule d'Euler explique pourquoi il y en a exactement 12, pas un de moins.",
    },
    {
      domain: "Physique des particules",
      description:
        "Le théorème d'indice d'Atiyah-Singer, fondamental pour la théorie de jauge moderne, généralise la formule d'Euler et relie topologie et équations différentielles.",
    },
  ],
  konigsberg: [
    {
      domain: "Naissance de la théorie des graphes",
      description:
        "Königsberg a lancé tout le champ : la théorie des graphes sous-tend aujourd'hui le PageRank de Google, l'analyse des réseaux sociaux, le placement de puces et la planification d'itinéraires.",
    },
    {
      domain: "Séquençage de l'ADN",
      description:
        "Les algorithmes de chemin eulérien inspirés de Königsberg sont les chevaux de trait de l'assemblage moderne de génomes (Pevzner et Tang, 2001 ; utilisés dans SPAdes, Velvet, megahit).",
    },
    {
      domain: "Optimisation d'itinéraires",
      description:
        "Postiers, bennes à ordures et chasse-neige résolvent le problème du postier chinois, descendant direct des ponts de Königsberg.",
    },
    {
      domain: "Tourisme",
      description:
        "Kaliningrad (la Königsberg moderne) capitalise sur les ponts ; les touristes tentent la promenade même si seuls cinq des sept ponts d'origine ont survécu à la Seconde Guerre mondiale.",
    },
  ],
  fourcolor: [
    {
      domain: "Conception cartographique",
      description:
        "Les cartographes et ingénieurs SIG utilisent réellement des algorithmes de coloration à quatre couleurs pour les cartes politiques, les atlas par pays et la visualisation météo.",
    },
    {
      domain: "Réseaux mobiles",
      description:
        "L'allocation de fréquences entre antennes-relais se ramène à une coloration de graphes ; le théorème des quatre couleurs est le cas limite pour certains agencements planaires.",
    },
    {
      domain: "Ordonnancement",
      description:
        "Les calendriers d'examens universitaires, l'attribution de salles de conférence et les calendriers sportifs sont tous des problèmes de coloration de graphes ; les variantes planaires héritent de la borne des quatre couleurs.",
    },
    {
      domain: "Mathématiques vérifiées par ordinateur",
      description:
        "Avec la conjecture de Kepler, le théorème des quatre couleurs a été un jalon de la preuve assistée par ordinateur : la culture des assistants de preuve (Coq, Lean) en tire sa légitimité.",
    },
  ],
  smallworld: [
    {
      domain: "Réseaux sociaux",
      description:
        "La fonctionnalité « contacts du 2ᵉ degré » de LinkedIn, les cascades de retweets de Twitter et le « vous connaissez peut-être » de Facebook exploitent la structure en petit monde pour la pertinence.",
    },
    {
      domain: "Modèles épidémiques",
      description:
        "La modélisation de la propagation du COVID-19, les applications de traçage de contacts et les stratégies vaccinales utilisent des modèles de réseaux en petit monde pour prédire la dynamique des flambées.",
    },
    {
      domain: "Recherche cérébrale",
      description:
        "Les études d'IRMf montrent que le connectome humain est un réseau en petit monde ; le coefficient de petit monde est désormais un biomarqueur standard dans la recherche sur la maladie d'Alzheimer et la schizophrénie.",
    },
    {
      domain: "Routage Internet",
      description:
        "Le graphe des systèmes autonomes d'Internet présente des propriétés de petit monde ; BGP et les CDN modernes (Cloudflare, Fastly) exploitent les courtes distances en sauts.",
    },
    {
      domain: "Six Degrees of Kevin Bacon",
      description:
        "Le jeu cinéphile de 1994 et le site du Bacon Number sont des artefacts pop de la théorie du petit monde ; les mathématiciens et mathématiciennes se disputent les faibles numéros d'Erdős.",
    },
  ],
  diffusion: [
    {
      domain: "Génération d'images",
      description:
        "Stable Diffusion, Midjourney, DALL·E 3 et Imagen sont tous des modèles de diffusion latente. Tape un prompt et le modèle ramène du bruit gaussien vers une image cohérente avec le texte.",
    },
    {
      domain: "Génération vidéo",
      description:
        "Sora, Veo et Runway étendent la même mathématique de diffusion à trois dimensions (hauteur × largeur × temps), si bien que le débruiteur apprend la cohérence spatio-temporelle en plus de l'apparence.",
    },
    {
      domain: "Conception de médicaments et de protéines",
      description:
        "RFdiffusion (laboratoire Baker) et Chroma génèrent de nouveaux squelettes protéiques en débruitant des coordonnées 3D plutôt que des pixels ; des candidats publiés ont été synthétisés et se replient correctement.",
    },
    {
      domain: "Audio et voix",
      description:
        "AudioLDM, Riffusion et la lignée de synthèse vocale ElevenLabs/Vall-E utilisent de la diffusion 1D sur des formes d'onde ou des spectrogrammes pour générer musique et voix naturelles à partir de texte.",
    },
    {
      domain: "Physique et thermodynamique",
      description:
        "Le processus direct est littéralement de la dynamique de Langevin : le calendrier de bruit reflète un système qui se relaxe vers l'équilibre thermique. L'article original de Sohl-Dickstein (2015) était formulé comme de la thermodynamique hors équilibre.",
    },
  ],
  riemann: [
    {
      domain: "Théorème des nombres premiers",
      description:
        "Le terme d'erreur dans le comptage des premiers inférieurs à N est contrôlé par les zéros de ζ ; l'hypothèse de Riemann équivaut à la borne la plus fine possible sur l'irrégularité de la distribution des premiers.",
    },
    {
      domain: "Cryptographie",
      description:
        "RSA, la cryptographie sur courbes elliptiques et la dureté de la factorisation reposent sur des hypothèses concernant la distribution des premiers ; des énoncés RH-équivalents nourrissent les meilleures bornes connues sur la sécurité cryptographique.",
    },
    {
      domain: "Chaos quantique",
      description:
        "La statistique des écarts entre zéros de zêta coïncide avec la statistique des valeurs propres de matrices hermitiennes aléatoires, les mêmes qui modélisent les niveaux d'énergie des noyaux lourds. La conjecture de Montgomery-Dyson (1972) est l'un des ponts les plus surprenants de la mathématique.",
    },
    {
      domain: "Vérifications numériques par ordinateur",
      description:
        "Les 10^13 premiers zéros non triviaux ont été calculés sur la droite critique (Xavier Gourdon, 2004 et successeurs). Aucune campagne de vérification n'a jamais trouvé de contre-exemple à RH.",
    },
    {
      domain: "Vulgarisation et prestige des problèmes ouverts",
      description:
        "Riemann est le problème ouvert le plus célèbre en dehors de Fermat : un prix du millénaire de Clay (1 M$), des apparitions récurrentes dans la fiction (Un homme d'exception, La musique des nombres premiers) et un flot continu de « preuves » qui ne survivent pas à la relecture par les pairs.",
    },
  ],
  backprop: [
    {
      domain: "Apprentissage profond",
      description:
        "Tout réseau de neurones moderne (classifieur d'images, modèle de langage, recommandeur) est entraîné par rétropropagation. PyTorch et JAX l'implémentent comme cœur de différentiation (autograd).",
    },
    {
      domain: "Vision par ordinateur",
      description:
        "Les réseaux convolutionnels pour l'imagerie médicale, la conduite autonome et l'identification biométrique apprennent leurs noyaux de filtres directement à partir de données étiquetées via backprop ; les gradients remontent à travers les convolutions et le pooling.",
    },
    {
      domain: "Modèles de langage",
      description:
        "GPT, Claude, Llama et chaque transformer s'entraînent en rétropropageant la perte d'entropie croisée à travers des milliers de milliards de paramètres. Le seul algorithme qui passe d'un neurone à mille milliards.",
    },
    {
      domain: "Robotique & contrôle",
      description:
        "Les méthodes de gradient de politique en apprentissage par renforcement utilisent backprop pour mettre à jour des contrôleurs neuronaux à partir des signaux de récompense ; les robots bipèdes et de manipulation dextre modernes en dépendent tous.",
    },
    {
      domain: "Problèmes inverses en science",
      description:
        "Les physiciens inversent des expériences en montant le modèle direct dans PyTorch/JAX puis en rétropropageant à travers, utilisé en conception de protéines (AlphaFold), rendu différentiable et conception expérimentale par gradient.",
    },
  ],
};
