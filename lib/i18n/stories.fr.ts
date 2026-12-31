import type { StoriesDict } from "./stories";

export const fr: StoriesDict = {
  sectionLabels: {
    cathedral: "Cathédrale",
    atelier: "Atelier",
    resonance: "Résonance",
    story: "Histoire",
    explorer: "Explorateur",
    sandbox: "Bac à sable",
    sound: "Son",
  },
  pages: {
    mandelbrot: {
      pretitle: "Sujet II · Chaos",
      title: "L'ensemble de Mandelbrot",
      tagline: "Élever au carré et ajouter. Indéfiniment.",
      intro:
        "L'un des objets les plus photographiés des mathématiques est la visualisation d'une règle absurdement simple. Ci-dessous : ce qu'est la règle, ce que nous regardons réellement, et un bouton qui mène droit à l'Explorateur quand tu as envie de t'envoler.",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · La règle",
          title: "Choisis un nombre complexe, puis itère",
          body: "Choisis n'importe quel nombre complexe c. Démarre une suite avec z₀ = 0 et applique sans relâche zₙ₊₁ = zₙ² + c. C'est toute la règle. On pose alors une seule question oui/non : la suite reste-t-elle bornée, ou finit-elle par s'enfuir à l'infini ? L'ensemble des valeurs de c pour lesquelles la suite reste bornée : voilà l'ensemble de Mandelbrot. Tout le reste, y compris la fameuse image, n'est qu'une réponse colorée à cette question.",
        },
        {
          pretitle: "Étape deux · Observer l'orbite",
          title: "Trois points, trois destins",
          body: "Il est utile de voir vraiment la suite évoluer. Pour un c bien à l'intérieur de l'ensemble, l'orbite se resserre autour d'une petite boucle et ne la quitte jamais. Pour un c juste à l'extérieur, l'orbite dérive vers l'extérieur et explose en quelques étapes. Pour un c pile sur la frontière, l'orbite danse à jamais, sans jamais se calmer ni s'échapper. Les trois panneaux animés ci-dessous montrent ces trois régimes côte à côte.",
        },
        {
          pretitle: "Étape trois · Pourquoi l'image est infinie",
          title: "La frontière ne se simplifie jamais",
          body: "Une fois que tu colores chaque c selon la vitesse à laquelle son orbite s'échappe, la frontière s'illumine. Le fait stupéfiant, prouvé entre autres par Tan Lei, est que la frontière est autosimilaire dans un sens profond : où que tu zoomes, tu trouves de nouvelles minuscules copies de la forme entière, entourées d'un filigrane qui ne se répète jamais. C'est pour cela que l'Explorateur descend jusqu'à un zoom de 10¹⁰ : à chaque échelle, il y a véritablement quelque chose de neuf.",
        },
        {
          pretitle: "Étape quatre · Les points fixes",
          title: "Où se cache la mathématique",
          body: "À l'intérieur de la grande cardioïde centrale, l'itération converge vers un unique point fixe. À l'intérieur de chaque disque rond qui y est attaché, l'itération converge vers un 2-cycle, puis un 4-cycle, puis 8 : la même cascade de doublement de période que la suite logistique. L'ensemble de Mandelbrot est, en un sens précis, une carte des endroits où l'histoire logistique est paisible et de ceux où elle bascule dans le chaos. Deux systèmes chaotiques célèbres, une seule image.",
        },
      ],
    },
    life: {
      pretitle: "Sujet III · Computation",
      title: "Le Jeu de la vie de Conway",
      tagline: "Quatre règles. Des univers en découlent.",
      intro:
        "Martin Gardner a présenté les règles de Conway dans sa chronique de Scientific American d'octobre 1970. Deux pages de magazine, quatre lignes de règles, et une communauté de mathématiciens passe depuis cinquante ans à découvrir ce qu'elles contenaient déjà. Le Bac à sable te permet de dessiner et de lancer n'importe quel motif, mais d'abord, les quatre règles en action.",
      ctaInteractive: "→ Ouvrir le Bac à sable",
      sections: [
        {
          pretitle: "Étape un · Les règles",
          title: "Naissance, survie, mort, et rien d'autre",
          body: "La grille est infinie, chaque cellule est vivante ou morte, et chaque cellule regarde ses huit voisines. Si une cellule morte se trouve entourée d'exactement trois voisines vivantes, elle s'allume ; si une cellule vivante en a déjà deux ou trois autour d'elle, elle passe entière à l'étape suivante. Tout autre cas (trop peu de voisines, trop de voisines, aucune voisine) tue la cellule. Les quatre démos animées ci-dessous montrent chaque règle s'activer sur une grille de cinq par cinq.",
        },
        {
          pretitle: "Étape deux · Des règles au mouvement",
          title: "Le Planeur avance",
          body: "Un motif de cinq cellules, le Planeur, est la plus petite chose mobile dans le Jeu de la vie. Regarde-le avancer. Après quatre générations, il a retrouvé sa forme initiale, mais décalé d'une cellule en diagonale. Voilà comment fonctionne le mouvement dans un monde qui n'a pas de notion de mouvement : une forme qui, après quelques applications des règles, est identique à elle-même ailleurs.",
        },
        {
          pretitle: "Étape trois · Du mouvement à la computation",
          title: "Les planeurs transportent de l'information",
          body: "Si un planeur se déplace, on peut le viser. Si on peut le viser, il peut entrer en collision avec d'autres planeurs. À partir de collisions, on peut construire ET, OU, NON, et de là, n'importe quel circuit booléen. Des gens ont construit des machines de Turing, des simulateurs de Jeu de la vie, et des ordinateurs entièrement programmables uniquement avec des planeurs soigneusement disposés. Le Bac à sable contient le préréglage du canon à planeurs de Gosper : un motif qui tire un planeur toutes les trente générations, pour toujours.",
        },
        {
          pretitle: "Étape quatre · Ce que cela nous apprend",
          title: "La complexité n'a pas besoin de règles complexes",
          body: "La leçon plus profonde est philosophique. Le Jeu de la vie montre qu'une structure élaborée (mouvement, réplication, computation, voire conscience, si l'on adhère aux versions fortes) peut tenir dans une règle assez petite pour être écrite sur une carte postale. C'est la même leçon que NAND offre à la logique et la Règle 110 aux automates cellulaires. Une petite primitive, appliquée avec discipline, suffit.",
        },
      ],
    },
    nand: {
      pretitle: "Sujet · Logique",
      title: "La barre de Sheffer",
      tagline: "Une seule porte suffit pour toute la logique numérique.",
      intro:
        "La porte NAND est le matériel informatique le plus simple qu'on puisse tenir en tête. Le Builder te permet de basculer entre les portes et de voir leur squelette NAND se mettre à jour en temps réel.",
      ctaInteractive: "→ Ouvrir le Builder",
      sections: [
        {
          pretitle: "Étape un · La porte",
          title: "Quatre lignes, fixées en 1913",
          body: "La barre de Henry Sheffer (a ↑ b) est la négation du ET. Elle renvoie 1 sauf quand les deux entrées valent 1. L'article de Sheffer de 1913 a montré que cet unique opérateur (avec des constantes et des variables) peut exprimer toute proposition de la logique booléenne classique. Charles Sanders Peirce avait discrètement noté la même chose dans un manuscrit non publié trente ans plus tôt ; tous deux y sont parvenus de manière indépendante.",
        },
        {
          pretitle: "Étape deux · Construire tout le reste",
          title: "Même pierre, plusieurs formes",
          body: "L'astuce est la composition. Renvoie la sortie d'un NAND dans un autre NAND, parfois en câblant une copie d'une entrée sur elle-même, et les quatre portes classiques tombent presque immédiatement. NON, c'est un NAND. ET, c'est deux. OU, c'est trois. XOR, c'est quatre. Toute autre expression booléenne peut alors être assemblée à partir de celles-ci.",
        },
        {
          pretitle: "Étape trois · Pourquoi les puces s'en soucient",
          title: "Une mer de NAND dans le silicium",
          body: "Les transistors CMOS réalisent un NAND avec quatre transistors, moins que ET ou OU. Comme toute expression booléenne se réduit à des NAND, les concepteurs de puces synthétisent souvent un circuit entier sans rien d'autre : une rangée de cellules NAND identiques, câblées en additionneurs, multiplexeurs, mémoire, puis finalement un processeur. Tout ordinateur moderne est, physiquement, la barre de Sheffer itérée quelques milliards de fois.",
        },
        {
          pretitle: "Étape quatre · L'autre versant",
          title: "NAND a gagné la puce, NOR a gagné la Lune",
          body: "NOR (¬(a ∨ b)) est l'autre porte unique fonctionnellement complète. L'Apollo Guidance Computer, qui a posé des humains sur la Lune, était entièrement bâti à partir de portes NOR. NAND a remporté la course des puces grand public ; NOR a remporté la Lune. Deux façons de bâtir un univers : choisis ton camp.",
        },
      ],
    },
    iota: {
      pretitle: "Sujet · Computation",
      title: "Le combinateur Iota",
      tagline: "Un seul symbole, Turing-complet.",
      intro:
        "Iota est la plus simple base à un combinateur connue : une unique règle de réécriture d'où découle toute fonction calculable. Le Reducer lit n'importe quelle expression SKI ou Iota et la réécrit, étape par étape, jusqu'à sa forme normale.",
      ctaInteractive: "→ Ouvrir le Reducer",
      sections: [
        {
          pretitle: "Étape un · Logique combinatoire",
          title: "Deux lettres qui calculent tout",
          body: "Dans les années 1920, Moses Schönfinkel et Haskell Curry ont montré que toute la computation pouvait être bâtie à partir de deux toutes petites règles. Appelons-les S et K. Elles prennent d'autres choses en entrée et les réarrangent : aucune variable nécessaire. Ensemble, elles forment le calcul des combinateurs SKI, dont on peut prouver qu'il est aussi puissant que n'importe quel lambda-calcul, n'importe quel langage de programmation, n'importe quelle machine de Turing.",
        },
        {
          pretitle: "Étape deux · Un seul symbole",
          title: "L'Iota de Chris Barker",
          body: "En 2001, Chris Barker a trouvé un unique combinateur qui contient à la fois S et K. Il l'a nommé Iota (ι, ℩) et défini par ι x = x S K. À partir de cette seule ligne, S et K peuvent tous deux être redérivés. Applique Iota à Iota selon un motif précis, et S sort. Un autre motif donne K. Avec rien d'autre que le symbole ι et des parenthèses, toute fonction calculable peut être exprimée.",
        },
        {
          pretitle: "Étape trois · La forme d'une preuve",
          title: "Universalité dans un unique symbole",
          body: "L'argument est court. La définition d'Iota donne x S K appliquée à x. Choisis x astucieusement (Iota encore, appliqué à Iota, appliqué à Iota) et le dépliage retire les couches jusqu'à ce qu'il ne reste que K. Choisis un autre motif, et il ne reste que S. Puisque S et K ensemble sont Turing-complets (Schönfinkel, 1924) et qu'Iota produit les deux, Iota seul l'est aussi.",
        },
        {
          pretitle: "Étape quatre · Pourquoi cela compte",
          title: "Un reçu philosophique",
          body: "Iota ne produit pas de programmes rapides ou lisibles : il produit des preuves d'existence. Tout algorithme exprimable dans n'importe quel langage peut être encodé comme une expression Iota. Le Reducer dans la pièce d'à côté te permet de taper une expression et de la regarder se réécrire, étape par étape, jusqu'à sa forme normale (quand elle existe). C'est la computation dans sa version la plus dépouillée : un seul symbole, une seule règle, toute la mathématique.",
        },
      ],
    },
    rule110: {
      pretitle: "Sujet · Computation",
      title: "La règle 110",
      tagline: "Une règle de huit bits, prouvée universelle.",
      intro:
        "Un octet de règle, appliqué à une rangée de bits, suffit pour encoder n'importe quel calcul. Le Simulateur te permet de changer règle, graine et vitesse en direct.",
      ctaInteractive: "→ Ouvrir le Simulateur",
      sections: [
        {
          pretitle: "Étape un · Le dispositif",
          title: "Une rangée de cellules, une règle, on recommence",
          body: "Un automate cellulaire élémentaire fonctionne sur une rangée de cellules, chacune noire ou blanche. La génération suivante est dessinée en dessous : chaque cellule se regarde et regarde ses deux voisines immédiates (trois cellules) et décide de sa couleur selon une règle fixée. Huit motifs de voisinage possibles ; pour chacun, une réponse d'un bit. Huit bits = un octet = une des 256 règles possibles. Stephen Wolfram les a numérotées de 0 à 255 en binaire.",
        },
        {
          pretitle: "Étape deux · Lire la règle 110",
          title: "Huit motifs, un octet",
          body: "Écris les huit motifs de trois cellules dans l'ordre binaire décroissant : 111, 110, 101, …, 000. Sous chaque motif, écris la valeur de la cellule centrale à la génération suivante. Lis la rangée de réponses comme un seul nombre binaire : pour la règle 110, cela donne 01101110, soit 110 en décimal. La règle, c'est exactement cet octet.",
        },
        {
          pretitle: "Étape trois · Un pixel fait pousser un univers",
          title: "Pars d'un seul point",
          body: "Initialise la rangée du haut avec une seule cellule noire, tout le reste en blanc. Applique la règle ; dessine la génération suivante en dessous. Répète pendant quelques centaines de rangées. Avec la règle 110, le résultat n'est ni le tout-noir/tout-blanc ennuyeux des règles 0 ou 255, ni le simple Sierpiński de la règle 90 : c'est un trafic permanent et mobile de planeurs triangulaires sur fond rayé, superposé en quelque chose qui ne se stabilise véritablement jamais.",
        },
        {
          pretitle: "Étape quatre · La preuve de Cook",
          title: "C'est, démontré, un ordinateur",
          body: "À la fin des années 1990, Matthew Cook a montré comment disposer des motifs de planeurs précis dans la règle 110 pour que leurs collisions agissent comme des portes logiques, puis comment assembler un système de tags cycliques fonctionnel, qui est lui-même Turing-complet. La preuve est délicate, mais la conséquence est nette : cette règle de huit bits, appliquée à une rangée de bits, est universelle. Tout calcul que tu peux faire, tu peux le faire dans la règle 110.",
        },
      ],
    },
    logistic: {
      pretitle: "Sujet · Chaos",
      title: "La suite logistique",
      tagline: "Une formule innocente où l'ordre bascule dans le chaos.",
      intro:
        "Un modèle de poche pour la population de l'an prochain qui, d'un tour de bouton, devient le morceau de chaos le plus étudié en mathématiques. L'Explorateur te laisse tourner ce bouton en temps réel.",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · La formule",
          title: "Une formule pour la population de demain",
          body: "L'équation logistique de 1845 de Pierre-François Verhulst, échantillonnée en temps discret, donne la suite xₙ₊₁ = r · xₙ · (1 − xₙ). Lis x comme une fraction de la capacité de charge entre 0 et 1 ; r comme le taux de croissance. Le terme (1 − x) est le frein : trop d'individus affament la génération suivante. Avec 0 ≤ r ≤ 4, l'itération reste bornée.",
        },
        {
          pretitle: "Étape deux · De la paix au chaos",
          title: "Doubler, doubler, disparaître",
          body: "Pour r en dessous de 1, toute population s'éteint. De 1 à 3, elle se stabilise sur un point fixe unique, une population stable. À r = 3, le point fixe perd sa stabilité et se scinde en un 2-cycle : cette année en haut, l'année prochaine en bas. À r ≈ 3,449 le 2-cycle devient un 4-cycle, à r ≈ 3,544 un 8-cycle, et les doublements s'accumulent de plus en plus vite jusqu'à r ≈ 3,56995, où le système bascule enfin dans le chaos.",
        },
        {
          pretitle: "Étape trois · La constante universelle de Feigenbaum",
          title: "Un nombre qui voyage entre les systèmes",
          body: "Mesure le rapport entre les longueurs de deux intervalles de doublement successifs. Le nombre qui sort est δ ≈ 4,66920…, la constante de Mitchell Feigenbaum. Le fait stupéfiant est que la même constante apparaît dans des systèmes totalement étrangers les uns aux autres : la suite de Hénon, l'oscillateur de Duffing, jusqu'à des expériences de convection en fluide. Le doublement de période est une route universelle vers le chaos, et δ en est l'empreinte digitale.",
        },
        {
          pretitle: "Étape quatre · Îlots d'ordre",
          title: "Où le calme se cache dans le chaos",
          body: "Au cœur du régime chaotique, le système se rétablit soudain en un 3-cycle stable à r ≈ 1 + √8 ≈ 3,8284. De là, il double à nouveau (période 6, 12, 24) et replonge dans le chaos. Le théorème de Li-Yorke rend la chute rigoureuse : « période trois implique chaos ». L'article de Robert May en 1976, « Simple mathematical models with very complicated dynamics », a posé toute l'histoire sous les yeux des biologistes. Elle n'en est plus repartie depuis.",
        },
      ],
    },
    lorenz: {
      pretitle: "Sujet · Chaos",
      title: "L'attracteur de Lorenz",
      tagline: "Trois lignes de code, un papillon.",
      intro:
        "Un modèle jouet de l'atmosphère qui a accidentellement inventé la théorie du chaos. L'Explorateur intègre les équations en direct et te laisse regarder la trajectoire refuser de se répéter.",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · Une atmosphère jouet",
          title: "Lorenz, 1963",
          body: "Edward Lorenz, météorologue au MIT, cherchait à simuler la convection : de l'air chauffé par le bas, refroidi par le haut. Margaret Hamilton avait programmé les simulations météorologiques antérieures; Ellen Fetter a mené les calculs derrière le modèle à trois équations. Il a ramené le problème à trois variables et trois équations. L'article de 1963, « Deterministic Nonperiodic Flow », soutenait que même cette simplification drastique pouvait se comporter de manière imprévisible. L'article est resté largement ignoré pendant une décennie.",
        },
        {
          pretitle: "Étape deux · Les trois équations",
          title: "Trois lignes couplées",
          body: "dx/dt = σ(y − x). dy/dt = x(ρ − z) − y. dz/dt = xy − βz. σ est le nombre de Prandtl, ρ le nombre de Rayleigh, β le rapport géométrique. Les valeurs chaotiques célèbres sont σ = 10, ρ = 28, β = 8/3, fixées par Lorenz lui-même. Change ρ et le système parcourt un long catalogue de comportements (points fixes, orbites périodiques, chaos transitoire) avant d'atteindre le papillon canonique.",
        },
        {
          pretitle: "Étape trois · Le papillon",
          title: "Un attracteur en 3D",
          body: "Intègre dans le temps et la trajectoire boucle autour de deux équilibres instables, sautant de l'un à l'autre dans une séquence qui ne se répète jamais. La forme, en trois dimensions, ressemble à des ailes de papillon, d'où le nom. L'attracteur n'est ni une courbe ni une surface ; sa dimension de Hausdorff est d'environ 2,06. C'est un attracteur étrange : dense en lui-même, jamais fermé, fractal à toutes les échelles.",
        },
        {
          pretitle: "Étape quatre · Dépendance sensible",
          title: "Pourquoi les prévisions météo ont un horizon",
          body: "Prends deux points de départ qui diffèrent d'une part sur cent mille. Après un court instant, les deux trajectoires sont totalement décorrélées. Lorenz a formalisé cela comme la dépendance sensible aux conditions initiales ; l'exposant de Lyapunov dominant est positif. Dans une conférence de 1972, il s'est demandé si « un battement d'ailes de papillon au Brésil pouvait déclencher une tornade au Texas », et a offert à la discipline la métaphore qui la définit. La raison pour laquelle les prévisions météo s'effondrent au bout d'environ deux semaines est ce même exposant, dans l'atmosphère réelle.",
        },
      ],
    },
    fourier: {
      pretitle: "Sujet · Analyse",
      title: "La transformée de Fourier",
      tagline: "Tout signal est une somme d'ondes sinusoïdales.",
      intro:
        "L'un des faits les plus profonds des mathématiques, et le moteur silencieux du MP3, du JPEG, du Wi-Fi et de l'IRM. L'Explorateur te permet d'ajouter les harmoniques une à une et de regarder une onde carrée naître de pures sinusoïdes.",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · L'affirmation de Fourier",
          title: "Conduction de la chaleur, 1822",
          body: "Joseph Fourier publie sa « Théorie analytique de la chaleur » en 1822. Pour résoudre l'équation de la chaleur, il avance une affirmation à l'allure scandaleuse : toute fonction, continue ou en escaliers, peut s'écrire comme somme de pures sinus et cosinus. Les mathématiciens de son temps ne l'ont pas cru. Il a fallu un demi-siècle de raffinements (Dirichlet, Riemann, Lebesgue) pour que l'affirmation se transforme en théorème.",
        },
        {
          pretitle: "Étape deux · La recette",
          title: "Somme de tons purs",
          body: "Pour une fonction périodique : une série de Fourier, une somme sur des fréquences discrètes. Pour une fonction intégrable quelconque : une transformée de Fourier f̂(ξ) = ∫ f(t) e^(−2πi ξ t) dt, un spectre continu. Les deux disent la même chose autrement : un signal dans le temps, aussi compliqué soit-il, se décompose en oscillations pures. Un accord devient ses notes. Une photographie devient ses rayures.",
        },
        {
          pretitle: "Étape trois · Pourquoi ton téléphone fonctionne",
          title: "Caché dans le MP3, le JPEG, l'IRM, le Wi-Fi",
          body: "Identifie les fréquences qui comptent ; jette les autres ; comprime. Le MP3 garde les bandes audibles et jette ce que l'oreille n'entend pas. Le JPEG découpe une image en blocs 8×8 et conserve les fréquences spatiales dominantes. Les IRM mesurent physiquement des échantillons de l'espace de fréquences et reviennent à l'anatomie par transformation de Fourier inverse. Le Wi-Fi et la 5G utilisent l'OFDM, en empilant des données sur des milliers de fréquences porteuses en parallèle. La FFT de Cooley-Tukey (1965) a rendu tout cela assez rapide pour devenir praticable.",
        },
        {
          pretitle: "Étape quatre · Le compromis d'incertitude",
          title: "Plus net dans le temps, plus flou en fréquence",
          body: "Comprime un signal dans une fenêtre temporelle étroite et sa transformée de Fourier s'étale nécessairement sur beaucoup de fréquences, et inversement. Ce n'est pas de l'ingénierie ; c'est de la mathématique. La fonction gaussienne se tient à l'optimum du compromis : elle est sa propre transformée de Fourier. La même inégalité, en physique, devient le principe d'incertitude de Heisenberg. Temps et fréquence sont des coordonnées duales ; tu ne peux pas affûter les deux à la fois.",
        },
      ],
    },
    godel: {
      pretitle: "Sujet · Paradoxe",
      title: "L'incomplétude de Gödel",
      tagline: "Les mathématiques ne seront jamais complètes.",
      intro:
        "Kurt Gödel, Vienne, 1931. Dans tout système formel cohérent assez riche pour exprimer l'arithmétique, il existe des énoncés vrais que le système lui-même ne peut pas prouver. L'Explorateur te conduit pas à pas à travers la numérotation de Gödel et la construction de la proposition autoréférentielle G qui dit, en arithmétique, « je ne suis pas démontrable ».",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · Le rêve de Hilbert",
          title: "Mécaniser toutes les mathématiques",
          body: "Début du vingtième siècle. Les Principia Mathematica (1910-1913) de Whitehead et Russell tentaient de dériver chaque théorème de l'arithmétique d'une unique tour d'axiomes logiques. David Hilbert, dans son programme de Paris de 1900 puis sa poussée formaliste des années 1920, réclamait un système fini et mécanique d'où toute affirmation vraie pouvait être prouvée, et dont la cohérence pouvait être prouvée de l'intérieur. Une mathématique formelle complète, cohérente, décidable. Quiconque aurait du papier et de la patience pourrait, en principe, trancher chaque question mathématique. Tel était le rêve.",
        },
        {
          pretitle: "Étape deux · La numérotation de Gödel",
          title: "Une arithmétique qui parle d'elle-même",
          body: "Le premier coup de Gödel fut une astuce de codage. Attribue un nombre à chaque symbole du langage formel : ¬ → 1, ∨ → 2, ∀ → 3, =, +, ·, parenthèses, variables, et ainsi de suite. Puis encode une formule entière (s₁, s₂, …, sₖ) sous la forme du seul entier naturel 2^s₁ · 3^s₂ · 5^s₃ · … en utilisant les nombres premiers consécutifs. Par l'unicité de la décomposition en facteurs premiers, l'encodage est réversible. Les preuves, suites de formules, reçoivent elles aussi des numéros. Soudain, des propriétés comme « x est une preuve de y » deviennent des prédicats arithmétiques Prov(x, y) que le système formel peut exprimer à propos de ses propres énoncés.",
        },
        {
          pretitle: "Étape trois · L'astuce diagonale",
          title: "G dit : « G n'est pas démontrable »",
          body: "Avec le lemme de diagonalisation, descendant direct de l'argument diagonal de Cantor de 1891, Gödel construisit une proposition G dont le numéro de Gödel est ⌜G⌝, et qui est arithmétiquement équivalente à ¬∃x Prov(x, ⌜G⌝) : « aucun nombre x n'est une preuve de la formule de numéro de Gödel ⌜G⌝ ». En clair : G dit « je ne suis pas démontrable dans ce système ». Vient alors l'étau. Si G est démontrable, le système prouve une affirmation fausse et est incohérent. Si G n'est pas démontrable, alors ce que G affirme est exactement vrai, mais le système ne peut pas le prouver. D'une manière ou d'une autre, le rêve de Hilbert d'une arithmétique complète et cohérente s'effondre. Le second théorème d'incomplétude suit presque immédiatement : un tel système ne peut prouver sa propre cohérence, car s'il le pouvait, il prouverait aussi G, contredisant le premier.",
        },
        {
          pretitle: "Étape quatre · Où l'idée s'est répandue",
          title: "Tarski, Turing, Church, et tous les assistants de preuve depuis",
          body: "La même astuce diagonale ne cesse de réapparaître. Alfred Tarski (1933) a prouvé que la vérité en arithmétique n'est pas définissable à l'intérieur de l'arithmétique : l'indéfinissabilité de la vérité. Alan Turing (1936) a montré que le problème de l'arrêt est indécidable en diagonalisant sur les machines de Turing. Alonzo Church (1936) a prouvé que la logique du premier ordre elle-même est indécidable. Chaque résultat est, structurellement, un cousin de celui de Gödel : un système assez riche pour se décrire lui-même contient une question à laquelle il ne peut répondre sur lui-même. Les assistants de preuve modernes (Coq, Lean, Isabelle, HOL) opèrent sous les bornes de Gödel : ils peuvent mécaniser une quantité énorme de mathématiques, mais ils ne peuvent pas prouver leur propre cohérence, et il existe des énoncés concrets de théorie des nombres (le théorème de Goodstein, Paris-Harrington) qui sont vrais et démontrablement non démontrables dans l'arithmétique de Peano. Le rêve est mort ; l'édifice est plus grand que jamais.",
        },
      ],
    },
    halting: {
      pretitle: "Sujet · Calcul",
      title: "Le problème de l'arrêt",
      tagline: "Aucun programme ne peut prédire tous les autres.",
      intro:
        "Alan Turing, 1936. Étant donné un programme P et une entrée x, peut-on toujours décider si P s'arrête sur x ? Turing a répondu non, et l'a prouvé par une astuce diagonale autoréférentielle qu'aucune machine ne peut esquiver. L'Explorateur fait tourner une poignée de programmes-jouets sur un petit ruban : tu en vois certains se terminer, d'autres tourner à jamais, et un programme, le diagonal D, se replier sur lui-même pour produire la contradiction que Turing a couchée sur le papier.",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · La question",
          title: "Est-ce que P s'arrête sur x ?",
          body: "Étant donné le code source d'un programme P et une entrée x, décide si P finit par se terminer ou s'il tourne pour toujours. On dirait quelque chose qu'un analyseur assez malin devrait toujours pouvoir déterminer : les programmes ne sont, après tout, que des chaînes finies de symboles, et un ordinateur peut les simuler. David Hilbert, dans son Entscheidungsproblem de 1928, a réclamé exactement une telle procédure de décision universelle. Au milieu des années 1930, Alonzo Church (via le λ-calcul) et Alan Turing (via ce qu'on appelle aujourd'hui les machines de Turing) convergeaient vers la même réponse depuis des directions opposées.",
        },
        {
          pretitle: "Étape deux · La contradiction de Turing",
          title: "Suppose halts(P, x), puis construis D",
          body: "Supposons, par l'absurde, qu'il existe une fonction totale calculable halts(P, x) renvoyant ⊤ quand P s'arrête sur l'entrée x et ⊥ sinon. On peut alors écrire un nouveau programme D(P) : calcule halts(P, P) ; s'il renvoie ⊤, boucle pour toujours ; s'il renvoie ⊥, arrête-toi aussitôt. D est admissible : chacune de ses étapes est calculable par hypothèse. Maintenant la question : que renvoie halts(D, D) ? Si halts(D, D) = ⊤, alors par la définition de D le programme D boucle sur l'entrée D, donc D ne s'arrête pas sur D, ce qui contredit ⊤. Si halts(D, D) = ⊥, alors D s'arrête sur D, ce qui contredit ⊥. Aucune réponse ne tient, donc une telle fonction halts ne peut exister. (Turing 1936, « On Computable Numbers, with an Application to the Entscheidungsproblem ».)",
        },
        {
          pretitle: "Étape trois · La diagonalisation déguisée",
          title: "Cantor, Gödel, Turing : le même coup",
          body: "La même astuce alimente la diagonale de Cantor (construire un réel qui diffère du n-ième réel listé en son n-ième chiffre), le premier théorème d'incomplétude de Gödel (construire une proposition qui dit « je ne suis pas démontrable »), et l'argument de l'arrêt de Turing (construire un programme qui fait le contraire de ce que dit le décideur). Chaque construction aligne les candidats en une liste et lit le long de la diagonale pour forger un objet que la liste ne peut contenir. Le problème de l'arrêt fut le premier problème de décision concret à être prouvé indécidable : le moment où les limites du calcul sont devenues un théorème.",
        },
        {
          pretitle: "Étape quatre · Pourquoi c'est encore important",
          title: "Le théorème de Rice et ses retombées pratiques",
          body: "Le théorème de Rice (Henry Gordon Rice, 1953) généralise Turing : toute propriété sémantique non triviale des programmes (« renvoie-t-il jamais zéro ? », « fuit-il de la mémoire ? », « est-il malveillant ? ») est indécidable. Les analyseurs statiques doivent donc approcher : ils sur-signalent (faux positifs) ou sous-signalent (bugs manqués), jamais à la fois propres et complets. Les compilateurs expirent en optimisant, refusant d'inliner au-delà d'une heuristique. Les antivirus ne peuvent jamais attraper tous les malwares en général. Les autoscalers du cloud ne peuvent promettre qu'un job soumis s'arrêtera ; ils plafonnent le temps CPU à la place. Le problème de l'arrêt n'est pas une curiosité : c'est le mur sur lequel tout programme-sur-les-programmes finit par buter.",
        },
      ],
    },
    pvsnp: {
      pretitle: "Sujet · Calcul",
      title: "P contre NP",
      tagline: "La plus grande question ouverte de l'informatique.",
      intro:
        "Certains problèmes sont faciles à résoudre. D'autres sont faciles à vérifier une fois qu'on te tend la réponse. P contre NP demande si ces deux classes sont en secret la même, et un oui ferait voler en éclats la cryptographie moderne. L'Explorateur est un petit solveur 3-SAT qui te laisse voir pourquoi la vérification est triviale mais la recherche, brutale : dépose une formule, puis suis DPLL le long de l'arbre de retour arrière à mesure qu'il essaie des affectations et élague des branches entières d'une seule contradiction.",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · Deux classes de problèmes",
          title: "Solubles vite contre vérifiables vite",
          body: "P est la classe des problèmes de décision qu'une machine déterministe peut résoudre en temps polynomial : multiplier deux nombres, trier une liste, vérifier si un graphe est connexe. NP est la classe pour laquelle, étant donné une solution candidate, une machine polynomiale peut vérifier que la réponse est correcte. Les deux ne sont pas évidemment identiques. Le Sudoku est l'exemple canonique : remplir une grille 9×9 est véritablement difficile, mais si un ami te tend une grille complétée, tu peux confirmer chaque ligne, chaque colonne et chaque case en un seul balayage linéaire. La partie difficile, c'est trouver la solution ; la partie facile, c'est la vérifier.",
        },
        {
          pretitle: "Étape deux · La NP-complétude",
          title: "Cook 1971, Karp 1972, Levin indépendamment",
          body: "En 1971, Stephen Cook a prouvé le théorème de Cook-Levin : tout problème dans NP se réduit en temps polynomial à la satisfiabilité booléenne (SAT). Leonid Levin a publié le même résultat indépendamment en Union soviétique. Un an plus tard, Richard Karp a montré que 21 problèmes classiques (3-SAT, le chemin hamiltonien, la clique, la somme de sous-ensembles, la version décisionnelle du voyageur de commerce) sont tous interréductibles en temps polynomial. Aujourd'hui, la liste se compte en milliers : Sudoku N×N, Tetris, le démineur généralisé, et même les modèles en treillis du repliement des protéines appartiennent tous à la même classe d'équivalence. Résous-en un efficacement et tu les as tous résolus. Les réductions de Cook-Karp-Levin ont transformé une question sur un problème en une question sur tous les problèmes de recherche intéressants à la fois.",
        },
        {
          pretitle: "Étape trois · Et si P = NP ?",
          title: "La cryptographie tombe, la biologie plie, l'univers devient ennuyeux",
          body: "Un algorithme polynomial pour 3-SAT se composerait avec les réductions de Karp pour briser RSA (la factorisation devient faisable), casser la cryptographie sur courbes elliptiques, déchiffrer toutes les sessions TLS jamais enregistrées, et forger toute signature numérique. Le repliement des protéines se réduirait à une consultation polynomiale. L'ordonnancement optimal, l'allocation optimale de registres dans les compilateurs, la planification d'itinéraires optimale : tous les problèmes NP-difficiles que les ingénieurs approchent aujourd'hui auraient des solutions polynomiales exactes. La plupart des informaticiens parient contre : le sondage de Scott Aaronson dans la discipline donne >80 % à P ≠ NP. Mais ni preuve ni réfutation n'existe. L'inclusion que l'on connaît est P ⊆ NP ⊆ PSPACE ⊆ EXP, avec P ⊊ EXP prouvée par le théorème de hiérarchie temporelle, donc au moins une de ces inclusions est stricte, mais personne ne sait laquelle.",
        },
        {
          pretitle: "Étape quatre · Le prix d'un million de dollars",
          title: "Problème du millénaire de Clay, 2000",
          body: "Le Clay Mathematics Institute a nommé P contre NP l'un des sept Problèmes du Prix du Millénaire en mai 2000, avec une récompense de 1 000 000 $ pour une résolution correcte dans un sens ou l'autre. C'est le seul des sept qui touche directement la technologie quotidienne. Des dizaines de fausses preuves circulent chaque année : l'annonce de Vinay Deolalikar en 2010 fut la tentative récente la plus médiatique et s'est défaite en quelques semaines. L'attente partagée dans la communauté est que la réponse soit P ≠ NP. La question non résolue n'est pas quelle est la réponse, mais pourquoi, et quel fragment des mathématiques contiendra la bonne technique de borne inférieure. Plus de quarante ans de barrières (relativisation, preuves naturelles, algébrisation) disent qu'elle ne viendra d'aucune méthode que nous connaissons aujourd'hui.",
        },
      ],
    },
    rsa: {
      pretitle: "Sujet · Calcul",
      title: "RSA et fonctions à sens unique",
      tagline: "Multiplier est facile. Factoriser est impossible.",
      intro:
        "Rivest, Shamir et Adleman, 1977 : le premier cryptosystème à clé publique publié et encore, près d'un demi-siècle plus tard, celui qui sécurise l'essentiel de l'internet en marche. L'Explorateur déroule une génération de clés, un chiffrement et un déchiffrement RSA complets sur de petits nombres pour que tu voies chaque étape : choisis des premiers, dérive les exposants public et privé, puis chiffre un message et regarde la même mathématique le rouvrir.",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · L'asymétrie",
          title: "Fonctions à sens unique : faciles en avant, dures en arrière",
          body: "Multiplier deux grands premiers p et q est rapide : quelques millisecondes sur un téléphone. Récupérer p et q à partir de leur produit n = p · q ne l'est pas : le meilleur algorithme classique connu (le crible général de corps de nombres) s'exécute en temps sous-exponentiel mais super-polynomial, et un n de 2048 bits est confortablement hors d'atteinte de toute machine jamais construite. Cette propriété à sens unique (bon marché en avant, ruineusement chère en arrière) est le fondement de la cryptographie à clé publique. RSA habille cette asymétrie pour qu'une clé publique puisse être tendue à n'importe qui et que seul le détenteur de la clé privée correspondante puisse lire ce qu'on lui a écrit en retour.",
        },
        {
          pretitle: "Étape deux · Génération des clés",
          title: "Choisis e, dérive d par l'algorithme d'Euclide étendu",
          body: "Calcule φ(n) = (p − 1)(q − 1), l'indicatrice d'Euler, le nombre d'entiers de [1, n] premiers avec n. Choisis un petit exposant public e premier avec φ(n) ; 65537 est le choix canonique parce qu'il est premier, n'a que deux bits à 1, et survit à toutes les attaques connues à petit exposant. Calcule ensuite l'exposant privé d = e⁻¹ mod φ(n) à l'aide de l'algorithme d'Euclide étendu : il renvoie les coefficients de Bézout (x, y) avec e·x + φ(n)·y = 1, et réduire x mod φ(n) donne d. La clé publique est le couple (n, e) ; la clé privée est (n, d). Une fois d en main, jette p et q.",
        },
        {
          pretitle: "Étape trois · Chiffrer et déchiffrer",
          title: "c = m^e mod n,   m = c^d mod n",
          body: "Considère le texte clair m comme un entier dans [0, n). Le chiffré est c = m^e mod n ; le déchiffrement est m = c^d mod n. La raison pour laquelle cela marche vient directement d'Euler et de Fermat : parce que ed ≡ 1 mod φ(n), on a m^(ed) = m^(1 + kφ(n)) ≡ m mod n pour tout m premier avec n (théorème d'Euler), et un court argument à l'aide du théorème des restes chinois étend l'identité à tout m dans [0, n). L'élévation au carré et la multiplication ramènent les exposants gigantesques à quelques milliers de multiplications modulaires : rapide en pratique, mathématiquement exact.",
        },
        {
          pretitle: "Étape quatre · Où en est-on aujourd'hui",
          title: "De TLS à la migration post-quantique",
          body: "RSA, c'est la mathématique sous chaque poignée de main TLS que ton navigateur négocie encore avec un certificat RSA, sous les clés d'hôte SSH, sous les chaînes de signature de code qui authentifient les apps d'Apple et de Google, sous les passeports électroniques et les premières générations de blockchain. Mais en 1994, Peter Shor a écrit un algorithme quantique qui factorise les entiers en temps polynomial : étant donné un ordinateur quantique tolérant aux fautes suffisamment grand, RSA se brise. Aucun n'existe encore, mais le calendrier est assez incertain pour que le NIST ait normalisé des remplaçants post-quantiques (CRYSTALS-Kyber pour l'échange de clés en 2024, CRYSTALS-Dilithium pour les signatures) et la migration mondiale est déjà en cours.",
        },
      ],
    },
    mobius: {
      pretitle: "Sujet · Géométrie",
      title: "Ruban de Möbius et bouteille de Klein",
      tagline: "Des surfaces à un seul côté.",
      intro:
        "Prends une bande de papier, donne-lui un demi-tour, recolle les extrémités, et tu obtiens une surface à un seul côté et à un seul bord. L'Explorateur affiche un ruban de Möbius 3D en rotation que tu peux découper selon différents ratios pour voir ce qu'il en sort : coupe-le par le milieu et il reste d'un seul tenant ; coupe-le au tiers et tu obtiens deux anneaux entrelacés. Un bouton bascule vers la bouteille de Klein, l'analogue fermé qui a besoin de quatre dimensions pour vivre sans se croiser.",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · Le demi-tour",
          title: "Recoller les extrémités avec un retournement",
          body: "Prends une bande de papier rectangulaire. Donne à une extrémité un demi-tour (180°) avant de la coller à l'autre. Le résultat a un seul bord et un seul côté. Promène un stylo le long de la bande et tu couvres ce qui ressemble aux deux « faces » sans jamais traverser la frontière ; trace le pourtour et tu reviens à ton point de départ après avoir fait deux fois le tour. Découvert indépendamment par August Ferdinand Möbius et Johann Benedict Listing en 1858 : la première surface non orientable jamais explicitement décrite. Sa caractéristique d'Euler est χ = 0.",
        },
        {
          pretitle: "Étape deux · Les surprises du ciseau",
          title: "Ce que les ciseaux révèlent sur la topologie",
          body: "Coupe le ruban de Möbius par le milieu. Il ne tombe pas en morceaux : tu obtiens une bande plus longue avec deux tours complets (quatre demi-tours), et surtout cette bande est de nouveau à deux côtés. Coupe un ruban de Möbius à un tiers de la distance d'un bord, en gardant la coupe parallèle au bord tout du long, et les ciseaux font deux fois le tour avant de refermer la boucle : il en sort deux anneaux entrelacés, un nouveau ruban de Möbius plus étroit (toujours avec un seul demi-tour) et un anneau plus long à deux côtés avec deux demi-tours (qui n'est plus un ruban de Möbius), enlacés l'un dans l'autre. La topologie regorge de ces surprises : la torsion globale cachée par la planéité locale.",
        },
        {
          pretitle: "Étape trois · La bouteille de Klein",
          title: "Felix Klein, 1882",
          body: "Prends maintenant un tube et recolle une extrémité à l'autre après l'avoir fait passer à travers la paroi du tube, en faisant correspondre les cercles avec des orientations opposées. Dans l'espace à quatre dimensions, c'est une surface fermée, non orientable, parfaitement lisse : pas de bord, pas d'intérieur, pas d'extérieur. Felix Klein l'a décrite en 1882. En trois dimensions, le passage force le tube à se traverser lui-même, de sorte que toute bouteille de Klein en verre que tu as jamais vue est une immersion, pas un vrai plongement. Recolle deux rubans de Möbius le long de leur unique bord, et le résultat est exactement une bouteille de Klein.",
        },
        {
          pretitle: "Étape quatre · Où elles vivent",
          title: "Des courroies de transmission à la chimie",
          body: "Les rubans de Möbius apparaissent comme courroies de transport et d'imprimante (l'usure se répartit sur toute la surface, doublant la durée de vie), comme les sculptures Endless Ribbon de Max Bill, comme des résistances de Möbius qui annulent leur propre auto-inductance, comme des guides d'ondes micro-ondes de Möbius supraconducteurs, et, depuis 2003, comme des molécules aromatiques de Möbius synthétisées par Rainer Herges. Le triangle familier du recyclage est, à strictement parler, un ruban de Möbius avec trois demi-tours, toujours à un seul côté, mais plus tordu que le ruban classique à un seul demi-tour. Surtout, le ruban de Möbius et la bouteille de Klein sont les portes d'entrée vers la classification des surfaces : le théorème selon lequel toute surface fermée est déterminée à homéomorphisme près par son genre, son orientabilité et un seul entier χ.",
        },
      ],
    },
    eulerchar: {
      pretitle: "Sujet · Géométrie",
      title: "Caractéristique d'Euler",
      tagline: "V − E + F = 2, quelle que soit la forme.",
      intro:
        "Descartes l'a écrite en 1639 et Euler l'a redécouverte un siècle plus tard : compte les sommets, les arêtes et les faces de n'importe quel polyèdre convexe et V − E + F vaut toujours 2. L'Explorateur parcourt les solides platoniciens et archimédiens et fait le compte V, E, F en direct : tu vois la formule tenir, du cube au dodécaèdre au ballon de football. Puis cintre la surface autour d'un beignet et regarde la constante changer.",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · Compter sommets, arêtes, faces",
          title: "La constante qui refuse de bouger",
          body: "Prends un cube : 8 sommets, 12 arêtes, 6 faces. Soustrais et ajoute : 8 − 12 + 6 = 2. Essaie un tétraèdre : 4 − 6 + 4 = 2. Le ballon de football (un icosaèdre tronqué, douze pentagones et vingt hexagones cousus le long de leurs arêtes) a 60 sommets, 90 arêtes, 32 faces, et 60 − 90 + 32 = 2, une fois encore. Parcours tous les solides platoniciens et archimédiens que les Grecs ont jamais dessinés, et la réponse est la même. La constante n'est pas une coïncidence.",
        },
        {
          pretitle: "Étape deux · Topologie, pas géométrie",
          title: "Presse le cube jusqu'à en faire une sphère",
          body: "Gonfle le cube jusqu'à ce qu'il s'arrondisse en une sphère parfaite. Les coins s'adoucissent, les arêtes droites se courbent, les faces planes se bombent : V − E + F vaut toujours 2. Il en va de même si tu l'écrases en crêpe, le tords en œuf, ou le tires en n'importe quelle forme, tant que tu ne déchires, ne recolles ni ne perces de trou. Le nombre ne dépend que de la topologie. χ = 2 pour toute forme topologiquement équivalente à une sphère : pour la surface de tout polyèdre convexe, de tout ovoïde lisse, de toute pomme de terre.",
        },
        {
          pretitle: "Étape trois · Les trous la font chuter",
          title: "Chaque anse te coûte deux",
          body: "Enveloppe maintenant la surface autour d'un beignet. Triangule le tore comme tu veux : V − E + F tombe à 0. Un double tore, deux beignets recollés côte à côte, donne χ = −2. La règle est χ = 2 − 2g, où g est le nombre de trous (le genre). Chaque anse que tu couds te coûte 2. La caractéristique d'Euler mesure la topologie en un seul entier : elle te dit combien de trous a une surface fermée, peu importe comment elle est dessinée ou étirée.",
        },
        {
          pretitle: "Étape quatre · Pourquoi c'est important",
          title: "Du ballon de football à la médaille Fields",
          body: "La chimie des fullerènes est imposée par χ : toute cage de fullerène bâtie à partir de pentagones et d'hexagones doit contenir exactement 12 pentagones, parce que la caractéristique d'Euler d'une sphère est 2. Les dômes géodésiques de Buckminster Fuller suivent la même règle. Les slicers d'impression 3D utilisent V − E + F pour vérifier qu'un maillage est fermé et imprimable. Gauss-Bonnet relie la courbure totale d'une surface lisse à 2π·χ, liant la géométrie à la topologie en une seule équation. Le théorème d'indice d'Atiyah-Singer (médaille Fields 1966) est le descendant moderne de la même idée, et Preuves et réfutations de Lakatos retrace les deux siècles de cas limites qui ont failli briser V − E + F = 2 avant de la renforcer.",
        },
      ],
    },
    konigsberg: {
      pretitle: "Sujet · Analyse",
      title: "Les ponts de Königsberg",
      tagline: "Sept ponts, une promenade impossible.",
      intro:
        "Pourrais-tu traverser Königsberg, franchir chaque pont exactement une fois et revenir à ton point de départ ? L'Explorateur te laisse tenter la promenade toi-même, voir l'argument de parité en direct à chaque pont traversé, et ajouter ou retirer des ponts pour rendre la promenade possible.",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · L'énigme",
          title: "Une promenade que personne ne trouvait",
          body: "Königsberg enjambait la Pregel avec deux îles et deux rives (quatre masses de terre au total) reliées par sept ponts. Les habitants posaient une question de promenade dominicale : pourrais-tu faire une promenade à travers la ville qui franchisse chaque pont exactement une fois et qui se termine là où elle a commencé ? Tout le monde a essayé. Tout le monde a échoué. Personne ne pouvait prouver que c'était impossible.",
        },
        {
          pretitle: "Étape deux · La réduction d'Euler",
          title: "La géométrie devient topologie",
          body: "En 1736, Leonhard Euler a fait ce que personne n'avait fait avant lui. Il a ignoré les distances. Il a ignoré les angles. Il a ignoré quel pont était en amont de quel autre. Il a dessiné les quatre masses de terre comme quatre points et les sept ponts comme sept arêtes. La carte est devenue un graphe. Le problème de position (geometria situs) venait de naître, et avec lui la théorie des graphes et la topologie.",
        },
        {
          pretitle: "Étape trois · L'argument de parité",
          title: "Chaque masse de terre a besoin d'un compte pair",
          body: "Chaque fois que tu entres sur une masse de terre, tu empruntes un pont ; quand tu en sors, tu en empruntes un autre. Chaque masse de terre a donc besoin d'un nombre pair de ponts incidents, sauf, éventuellement, le départ et l'arrivée de la promenade. Königsberg avait quatre masses de terre, toutes dotées d'un nombre impair de ponts. Quatre sommets de degré impair, c'est deux de trop. Impossible.",
        },
        {
          pretitle: "Étape quatre · La naissance de la théorie des graphes",
          title: "D'une promenade dominicale au monde moderne",
          body: "Le même argument de parité alimente aujourd'hui le routage GPS, le problème du postier chinois (utilisé pour optimiser les tournées des chasse-neige, des camions à ordures et des facteurs) et l'assemblage de l'ADN : tout assembleur de génome moderne parcourt un chemin eulérien à travers un graphe de de Bruijn. La Seconde Guerre mondiale a détruit deux des ponts de Königsberg ; seuls cinq des sept d'origine subsistent. Le graphe actuel a exactement deux sommets de degré impair, si bien qu'aujourd'hui la promenade est enfin possible, sauf qu'Euler n'est plus là pour la faire.",
        },
      ],
    },
    fourcolor: {
      pretitle: "Sujet · Analyse",
      title: "Le théorème des quatre couleurs",
      tagline: "Toute carte plane se contente de quatre couleurs.",
      intro:
        "Toute carte tracée sur le plan peut être coloriée avec au plus quatre couleurs de sorte que deux régions partageant une frontière n'aient jamais la même couleur. L'Explorateur te laisse construire des cartes et regarder un algorithme de coloriage avec retour arrière attribuer au plus quatre couleurs, région après région, en choisissant à chaque fois la plus petite valeur valable.",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · La conjecture",
          title: "Francis Guthrie, 1852",
          body: "En coloriant une carte des comtés d'Angleterre, le jeune Francis Guthrie remarqua que quatre couleurs semblaient toujours suffire. Il en parla à son frère Frederick, qui en parla à leur professeur Augustus De Morgan, qui en parla à tout le monde. La conjecture avait l'air inoffensive, et elle a tenu les mathématiciens en échec pendant 124 ans. Plusieurs preuves publiées (Kempe 1879, Tait 1880) se sont révélées contenir des lacunes subtiles que personne n'a repérées avant plus d'une décennie.",
        },
        {
          pretitle: "Étape deux · Pourquoi trois ne suffisent pas, cinq sont de trop",
          title: "Quatre est la borne exacte",
          body: "Trois couleurs ne suffisent manifestement pas : quatre régions mutuellement adjacentes peuvent déjà être tracées dans le plan (pense à trois pays se rejoignant en un coin avec un quatrième les entourant). Le théorème des cinq couleurs, dû à Heawood en 1890, se démontre en une page avec la formule d'Euler V − E + F = 2 et un argument soigné sur les degrés. Combler l'écart de cinq à quatre, c'est ce qui a pris encore quatre-vingt-six ans.",
        },
        {
          pretitle: "Étape trois · La preuve d'Appel et Haken, 1976",
          title: "Le premier théorème prouvé par ordinateur",
          body: "Kenneth Appel et Wolfgang Haken, à l'université de l'Illinois, ont réduit le problème à une liste finie de 1834 « configurations inévitables », puis ont montré que chacune est réductible. Leur preuve a tourné sur un IBM 370 pendant environ 1200 heures. De nombreux mathématiciens ont refusé de l'accepter : une preuve qu'un humain ne peut lire dans son intégralité, soutenaient-ils, n'est pas une preuve. Le courrier sortant du département de mathématiques de l'université de l'Illinois fut affranchi de « Four Colors Suffice » pendant des années.",
        },
        {
          pretitle: "Étape quatre · Où en est-on",
          title: "Robertson-Sanders-Seymour-Thomas, Gonthier, et au-delà",
          body: "En 1996, Robertson, Sanders, Seymour et Thomas ont simplifié la preuve à 633 configurations et un argument de décharge plus propre. En 2005, Georges Gonthier a mécanisé l'intégralité de la preuve dans l'assistant de preuve Coq : chaque étape logique, analyse de cas comprise, vérifiée par la machine de bout en bout. Le théorème alimente aujourd'hui l'attribution de fréquences dans les réseaux cellulaires, l'allocation des registres dans les compilateurs, et les problèmes d'ordonnancement et d'emplois du temps partout où les conflits forment un graphe planaire.",
        },
      ],
    },
    smallworld: {
      pretitle: "Sujet · Analyse",
      title: "Six degrés et petits mondes",
      tagline: "Deux personnes, séparées par six poignées de main.",
      intro:
        "Stanley Milgram a envoyé des lettres à des inconnus et a découvert qu'en moyenne, six transferts suffisaient pour les faire traverser l'Amérique. Quarante ans plus tard, Watts et Strogatz ont montré pourquoi : une pincée de raccourcis aléatoires sur un réseau par ailleurs régulier fait s'effondrer la longueur de chemin moyenne sans toucher au regroupement local. L'Explorateur te permet d'ajuster la probabilité de recâblage de Watts-Strogatz p et de regarder la longueur de chemin moyenne L s'effondrer en temps réel.",
      ctaInteractive: "→ Ouvrir l'Explorateur",
      sections: [
        {
          pretitle: "Étape un · L'expérience des lettres",
          title: "Milgram, 1967",
          body: "Stanley Milgram, alors à Harvard, a envoyé des lettres à des gens au hasard à Omaha et Wichita en leur demandant de la faire suivre, de la main à la main, jusqu'à un agent de change cible à Boston, mais uniquement par l'intermédiaire d'une personne qu'ils connaissaient personnellement par son prénom. La plupart des lettres ne sont jamais arrivées. Celles qui y sont parvenues comptaient en moyenne environ six maillons de l'expéditeur à la cible. La formule devenue de pop-culture « six degrés de séparation » était née. Le raccourci : la société a des plaques tournantes, et ce sont elles qui font l'essentiel du routage.",
        },
        {
          pretitle: "Étape deux · Watts et Strogatz, 1998",
          title: "Recâbler avec probabilité p",
          body: "Pars d'un anneau en treillis : N nœuds sur un cercle, chacun relié à ses k plus proches voisins de chaque côté. Le graphe a un fort regroupement C (tes amis sont amis entre eux) mais une longue longueur de chemin moyenne L de l'ordre de N/k. Recâble maintenant chaque arête avec probabilité p vers une destination aléatoire. À mesure que p grimpe à partir de 0, L s'effondre logarithmiquement tandis que C bouge à peine. Quelques raccourcis aléatoires rétrécissent le monde. Le point idéal, autour de p ≈ 0,01 à 0,1, est le régime du petit monde : C élevé comme un treillis, L bas comme un graphe aléatoire.",
        },
        {
          pretitle: "Étape trois · Où le monde est vraiment petit",
          title: "Films, cerveaux, réseaux électriques, le web",
          body: "Les graphes de collaboration académique nous ont donné le nombre d'Erdős ; Hollywood nous a donné le nombre de Bacon (le jeu des « Six degrés de Kevin Bacon »). Le ver C. elegans a un cerveau de 302 neurones parfaitement cartographié avec une connectivité de petit monde ; les connectomes humains montrent la même signature à une échelle bien plus grande. Réseaux électriques, Internet, réseaux de citations, graphe des liens de Wikipédia, réseaux d'interactions protéiques : le régime du petit monde réapparaît partout où l'on prend la peine de mesurer L et C. Le monde est petit, structurellement, presque partout.",
        },
        {
          pretitle: "Étape quatre · Conséquences",
          title: "Diffusion rapide, recherche maligne, cerveaux malades",
          body: "Sur les réseaux à petit monde, virus, rumeurs et idées atteignent tout le monde rapidement : magnifique pour la diffusion de l'innovation, terrible en pandémie. Kleinberg (2000) a prouvé que la recherche gloutonne décentralisée ne réussit dans les petits mondes que lorsque la distribution des raccourcis a le bon exposant, ce qui explique pourquoi les transmetteurs de lettres de Milgram parvenaient effectivement à trouver la cible. Et la neurologie clinique utilise aujourd'hui les coefficients de petit monde (σ, ω) comme biomarqueurs : Alzheimer et schizophrénie montrent toutes deux des écarts mesurables par rapport à la signature saine du petit monde.",
        },
      ],
    },
  },
  storyLabels: {
    nowTryIt: "Essaie maintenant.",
    readyToFly: "Prêt à t'envoler ?",
    yourTurn: "À toi.",
    stepIntoIt: "Entres-y.",
    buildWithOne: "Construis avec une seule pierre.",
  },
};
