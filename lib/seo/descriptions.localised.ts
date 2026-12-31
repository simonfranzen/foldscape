// Meta descriptions for the translated pages, the counterpart of TOPIC_SEO in
// descriptions.ts. The atlas cards are too long for a result snippet and were
// cut off mid-sentence, so each page has its own complete one. "home" is the
// landing page. Keep each between 125 and 160 characters and dash-free.

import type { TopicId } from "@/lib/topics";
import type { Locale } from "@/lib/i18n/types";

type Descriptions = Record<TopicId | "home", string>;

export const LOCALISED_DESCRIPTIONS: Record<Exclude<Locale, "en">, Descriptions> = {
  de: {
    home: "Interaktiver Atlas mathematischer Kuriositäten: Fraktale, Chaos, Logik und Berechenbarkeit. Mandelbrot-Menge, Game of Life, Lorenz und Fourier zum Ausprobieren.",
    mandelbrot:
      "Die Mandelbrot-Menge einfach erklärt: z² + c wiederholen und sehen, welche Punkte beschränkt bleiben. Mit interaktivem Explorer zum Zoomen in den Rand.",
    life: "Conways Game of Life erklärt: Aus wenigen Regeln auf einem Gitter entstehen Gleiter, Oszillatoren und sogar eine Turingmaschine. Mit Sandbox zum Ausprobieren.",
    nand: "Warum das NAND-Gatter (Sheffer-Strich) funktional vollständig ist: UND, ODER, NICHT und XOR lassen sich allein aus NAND bauen. Mit Schaltungsbaukasten.",
    sat: "Erfüllbarkeit (SAT) erklärt: das erste als NP-vollständig bewiesene Problem, warum sich so viele darauf zurückführen lassen und wie DPLL-Solver suchen.",
    iota: "Der Iota-Kombinator erklärt: Ein einziges Symbol liefert S und K und damit jede berechenbare Funktion. Eine Turing-vollständige Sprache aus einem Zeichen.",
    rule110:
      "Regel 110 erklärt: ein elementarer zellulärer Automat mit einer Achtbit-Regel, dessen Turing-Vollständigkeit Matthew Cook bewies. Mit Simulator im Browser.",
    logistic:
      "Die logistische Abbildung erklärt: Eine Populationsformel führt über Periodenverdopplung ins Chaos. Mit Bifurkationsdiagramm und Feigenbaum-Konstante.",
    lorenz:
      "Der Lorenz-Attraktor erklärt: Drei Differentialgleichungen aus einem Atmosphärenmodell zeichnen den Schmetterling der Chaostheorie. Interaktiv zum Ausprobieren.",
    fourier:
      "Die Fourier-Transformation einfach erklärt: Jedes Signal ist eine Summe von Sinuswellen. Wellen selbst zusammensetzen und sehen, was MP3, JPEG und MRT nutzen.",
    euler:
      "Eulers Identität e^iπ + 1 = 0 erklärt: wie e, i, π, 0 und 1 am Einheitskreis zusammenfinden, hergeleitet über Taylorreihen. Mit interaktivem Explorer.",
    banach:
      "Das Banach-Tarski-Paradoxon erklärt: Mit dem Auswahlaxiom wird eine Kugel in endlich viele Teile zerlegt und zu zwei gleich großen Kugeln zusammengesetzt.",
    lsystem:
      "L-Systeme (Lindenmayer-Systeme) erklärt: Einfache Ersetzungsregeln und Turtle-Grafik lassen fraktale Pflanzen und Farne wachsen. Eigene Regeln ausprobieren.",
    wang: "Wang-Kacheln erklärt: Quadrate mit farbigen Kanten, die jede Turingmaschine simulieren und Muster erzwingen, die sich nie wiederholen. Interaktiv ausprobieren.",
    collatz:
      "Die Collatz-Vermutung (3n+1-Problem) erklärt: Gerade Zahlen halbieren, ungerade mal drei plus eins. Endet jede Folge bei 1? Folgen und Baum selbst zeichnen.",
    doublependulum:
      "Das Doppelpendel erklärt: zwei Pendel, zwei Winkel und vollständiges Chaos. Fast gleiche Startwerte laufen in der Live-Simulation rasch auseinander.",
    bzr: "Die Belousov-Zhabotinsky-Reaktion erklärt: Eine oszillierende chemische Reaktion bildet rotierende Spiralwellen. Mit Simulation des Musters im Browser.",
    turingpattern:
      "Turing-Muster erklärt: Alan Turings Reaktions-Diffusions-Theorie von 1952, wie Flecken und Streifen auf Tierfellen entstehen. Mit Gray-Scott-Simulation.",
    sierpinski:
      "Das Sierpiński-Dreieck erklärt: ein Fraktal, drei Wege dorthin: rekursive Unterteilung, Chaosspiel und Pascalsches Dreieck modulo 2. Selbst zeichnen.",
    chaosgame:
      "Das Chaosspiel erklärt: zufällige Ecke wählen, halben Weg gehen, wiederholen. Aus reinem Zufall entstehen das Sierpiński-Dreieck und Barnsleys Farn.",
    penrose:
      "Penrose-Parkettierungen erklärt: Zwei Kachelformen füllen die Ebene mit fünfzähliger Symmetrie, ohne sich zu wiederholen. Mit Bezug zum Goldenen Schnitt.",
    apollonian:
      "Die apollonische Kreispackung erklärt: Kreise füllen endlos die Lücken zwischen sich berührenden Kreisen, verbunden durch den Satz von Descartes. Interaktiv.",
    phi: "Goldener Schnitt und Fibonacci-Folge erklärt: warum die Verhältnisse gegen φ ≈ 1,618 gehen und wie Sonnenblumen dieselbe Zahl nutzen. Interaktiv erkunden.",
    buffon:
      "Buffons Nadelproblem erklärt: Nadeln auf liniertes Papier werfen, Kreuzungen zählen und Pi schätzen. Die Monte-Carlo-Schätzung live mitverfolgen.",
    hilberthotel:
      "Hilberts Hotel erklärt: Ein volles Hotel mit unendlich vielen Zimmern hat immer noch Platz, sogar für unendlich viele Gäste. Ein Einstieg in die Unendlichkeit.",
    gabrielshorn:
      "Gabriels Horn erklärt: Rotiert y = 1/x um die x-Achse, entsteht ein Körper mit endlichem Volumen π und unendlicher Oberfläche. Das Maler-Paradoxon interaktiv.",
    cantor:
      "Cantors Diagonalargument einfach erklärt: warum die reellen Zahlen überabzählbar sind und es verschieden große Unendlichkeiten gibt. Schritt für Schritt.",
    boids:
      "Der Boids-Algorithmus erklärt: Mit drei Regeln von Craig Reynolds (Trennung, Ausrichtung, Zusammenhalt) entstehen Vogel- und Fischschwärme. Live simulieren.",
    dla: "Diffusionsbegrenzte Aggregation (DLA) erklärt: Zufällige Wanderer bleiben an einem Cluster haften und bilden Fraktale wie Korallen und Blitze.",
    langton:
      "Langtons Ameise erklärt: Zwei Regeln erzeugen rund zehntausend Schritte Chaos und dann eine Autobahn, deren Auftreten nie allgemein bewiesen wurde.",
    pascalmod:
      "Pascalsches Dreieck modulo n: Färbt man die Binomialkoeffizienten nach ihrem Rest, erscheinen Fraktale wie das Sierpiński-Dreieck. Mit dem Satz von Kummer.",
    sternbrocot:
      "Der Stern-Brocot-Baum erklärt: Durch Medianten zwischen Nachbarbrüchen entsteht jeder positive Bruch genau einmal. Mit Verbindung zu Kettenbrüchen.",
    ulam: "Die Ulam-Spirale erklärt: Ordnet man die natürlichen Zahlen spiralförmig an, reihen sich Primzahlen auf Diagonalen auf. Mit Eulers Polynom und Explorer.",
    aizawa:
      "Der Aizawa-Attraktor erklärt: Drei gekoppelte Gleichungen wickeln eine Bahn zu einem Torus mit Spitze in der Mitte. Den seltsamen Attraktor in 3D drehen.",
    cardioid:
      "Die Kardioide in der Kaffeetasse erklärt: Reflektiertes Licht zeichnet eine Herzkurve, dieselbe Form wie der Hauptkörper der Mandelbrot-Menge.",
    galton:
      "Das Galtonbrett erklärt: Kugeln, die zufällig nach links oder rechts springen, bilden eine Glockenkurve. Normalverteilung und Grenzwertsatz interaktiv.",
    magpendulum:
      "Das magnetische Pendel erklärt: Ein Eisenpendel über drei Magneten ist deterministisch und doch unvorhersagbar. Nach Zielmagnet gefärbt entsteht ein Fraktal.",
    godel:
      "Gödels Unvollständigkeitssätze einfach erklärt: Jedes widerspruchsfreie System mit genug Arithmetik enthält wahre Aussagen, die es nicht beweisen kann.",
    halting:
      "Das Halteproblem einfach erklärt: Alan Turings Beweis von 1936, dass kein Programm für jedes andere entscheiden kann, ob es anhält. Mit dem Diagonaltrick.",
    pvsnp:
      "P vs. NP einfach erklärt: Wenn sich eine Lösung schnell prüfen lässt, lässt sie sich auch schnell finden? Die größte offene Frage der Informatik.",
    rsa: "RSA-Verschlüsselung einfach erklärt: Zwei Primzahlen zu multiplizieren ist leicht, das Produkt zu zerlegen schwer. Schritt für Schritt verschlüsseln.",
    mobius:
      "Möbiusband und Kleinsche Flasche erklärt: Flächen mit nur einer Seite, auf denen eine Ameise überall hinkommt, ohne eine Kante zu überqueren. In 3D drehen.",
    eulerchar:
      "Die Euler-Charakteristik erklärt: Ecken minus Kanten plus Flächen ergibt 2 für jedes Polyeder ohne Löcher, und jedes Loch ändert sie. Topologie in einer Zeile.",
    konigsberg:
      "Das Königsberger Brückenproblem erklärt: wie Euler 1736 bewies, dass kein Spaziergang jede Brücke genau einmal überquert, und so die Graphentheorie begann.",
    fourcolor:
      "Der Vierfarbensatz erklärt: Jede ebene Landkarte lässt sich mit vier Farben so färben, dass Nachbarn verschieden sind. Der erste große Computerbeweis.",
    smallworld:
      "Das Kleine-Welt-Phänomen erklärt: Milgrams Briefexperiment, sechs Ecken und das Watts-Strogatz-Modell, in dem wenige Abkürzungen alle einander näherbringen.",
    backprop:
      "Backpropagation einfach erklärt: wie neuronale Netze mit Kettenregel und Gradientenabstieg lernen. Ein kleines Netz trainieren und die Gewichte beobachten.",
    diffusion:
      "Diffusionsmodelle einfach erklärt: wie Bildgeneratoren wie Stable Diffusion lernen, Rauschen Schritt für Schritt umzukehren und daraus Bilder zu erzeugen.",
    riemann:
      "Die Riemannsche Vermutung einfach erklärt: Liegen alle nichttrivialen Nullstellen der Zeta-Funktion auf einer Geraden? Und was das über Primzahlen verrät.",
  },
  es: {
    home: "Atlas interactivo de curiosidades matemáticas: fractales, caos, lógica y computación. Explora el conjunto de Mandelbrot, el Juego de la Vida, Lorenz y Fourier.",
    mandelbrot:
      "El conjunto de Mandelbrot explicado: repite z² + c y conserva los puntos que no escapan al infinito. Haz zoom en su borde con un explorador interactivo.",
    life: "El Juego de la Vida de Conway explicado: unas pocas reglas en una cuadrícula crean planeadores, osciladores y hasta una máquina de Turing. Pruébalo en vivo.",
    nand: "Por qué la puerta NAND (barra de Sheffer) es funcionalmente completa: Y, O, NO y XOR se construyen solo con NAND. Monta tus propios circuitos lógicos.",
    sat: "La satisfacibilidad booleana (SAT) explicada: el primer problema demostrado NP-completo, por qué tantos otros se reducen a él y cómo busca un solver DPLL.",
    iota: "El combinador Iota explicado: un solo símbolo que recupera S y K y, con ellos, toda función computable. Un lenguaje Turing completo hecho de un signo.",
    rule110:
      "La regla 110 explicada: un autómata celular elemental con una regla de ocho bits que Matthew Cook demostró Turing completo. Míralo en el simulador.",
    logistic:
      "El mapa logístico explicado: una fórmula de población cuya duplicación de periodo acaba en caos. Explora el diagrama de bifurcación interactivo.",
    lorenz:
      "El atractor de Lorenz explicado: tres ecuaciones diferenciales de un modelo atmosférico dibujan la mariposa de la teoría del caos. Explóralo en vivo.",
    fourier:
      "La transformada de Fourier explicada: toda señal es una suma de ondas sinusoidales. Construye ondas y descubre por qué la usan MP3, JPEG y la resonancia.",
    euler:
      "La identidad de Euler, e^iπ + 1 = 0, explicada: cómo e, i, π, 0 y 1 se encuentran en el círculo unitario a partir de series de Taylor. Con explorador.",
    banach:
      "La paradoja de Banach-Tarski explicada: con el axioma de elección, una bola se corta en un número finito de piezas y se recompone en dos bolas iguales.",
    lsystem:
      "Los sistemas L (sistemas de Lindenmayer) explicados: reglas sencillas de reescritura y gráficos de tortuga hacen crecer plantas fractales. Prueba tus reglas.",
    wang: "Las teselas de Wang explicadas: cuadrados con bordes de colores que simulan cualquier máquina de Turing y fuerzan teselados que nunca se repiten.",
    collatz:
      "La conjetura de Collatz (problema 3n + 1) explicada: divide los pares entre dos, triplica los impares y suma uno. ¿Se llega siempre a 1? Dibuja las secuencias.",
    doublependulum:
      "El péndulo doble explicado: dos péndulos unidos, dos ángulos y caos total. Mira cómo dos inicios casi idénticos se separan en una simulación física en vivo.",
    bzr: "La reacción de Belousov-Zhabotinsky explicada: una reacción química oscilante que forma ondas espirales giratorias. Simula el patrón en el navegador.",
    turingpattern:
      "Los patrones de Turing explicados: la teoría de reacción y difusión de 1952 sobre cómo surgen manchas y rayas en la piel animal. Hazlos crecer en vivo.",
    sierpinski:
      "El triángulo de Sierpiński explicado: un fractal y tres caminos, la subdivisión recursiva, el juego del caos y el triángulo de Pascal módulo 2. Dibújalo.",
    chaosgame:
      "El juego del caos explicado: elige un vértice al azar, avanza la mitad y repite. Del puro azar surge el triángulo de Sierpiński y el helecho de Barnsley.",
    penrose:
      "Los teselados de Penrose explicados: dos formas cubren el plano con simetría quíntuple sin repetirse nunca, ligadas a la razón áurea y a los cuasicristales.",
    apollonian:
      "El empaquetamiento de Apolonio explicado: círculos que llenan sin fin los huecos entre círculos tangentes, unidos por el teorema de Descartes. Explóralo.",
    phi: "La razón áurea y la sucesión de Fibonacci explicadas: por qué los cocientes tienden a 1,618 y cómo los girasoles usan el mismo número. Explóralo en vivo.",
    buffon:
      "La aguja de Buffon explicada: lanza agujas sobre papel rayado, cuenta los cruces y estima pi. Mira cómo converge la estimación de Montecarlo en directo.",
    hilberthotel:
      "El hotel de Hilbert explicado: un hotel lleno con infinitas habitaciones siempre admite más huéspedes, incluso infinitos. Una entrada amena al infinito.",
    gabrielshorn:
      "El cuerno de Gabriel explicado: al girar y = 1/x surge un cuerpo de volumen finito π y superficie infinita, la paradoja del pintor. Explóralo en vivo.",
    cantor:
      "El argumento diagonal de Cantor explicado: por qué los números reales no son numerables y hay infinitos de distintos tamaños. Paso a paso y con ejemplos.",
    boids:
      "El algoritmo Boids explicado: las tres reglas de Craig Reynolds (separación, alineación y cohesión) forman bandadas y bancos de peces. Simúlalo en vivo.",
    dla: "La agregación limitada por difusión (DLA) explicada: caminantes aleatorios se pegan a un cúmulo y forman fractales como corales y rayos. Haz crecer uno.",
    langton:
      "La hormiga de Langton explicada: dos reglas dan unos diez mil pasos de caos y luego una autopista periódica que nadie ha demostrado que deba aparecer siempre.",
    pascalmod:
      "El triángulo de Pascal módulo n: colorea cada coeficiente binomial por su resto y aparecen fractales como el de Sierpiński. Con el teorema de Kummer.",
    sternbrocot:
      "El árbol de Stern-Brocot explicado: inserta medianas entre fracciones vecinas y cada racional positivo aparece una sola vez. Con fracciones continuas.",
    ulam: "La espiral de Ulam explicada: escribe los enteros en espiral, marca los primos y verás que se alinean en diagonales ligadas a polinomios cuadráticos.",
    aizawa:
      "El atractor de Aizawa explicado: tres ecuaciones acopladas enrollan una trayectoria en un toro atravesado por una espiga. Gíralo en 3D y cambia sus parámetros.",
    cardioid:
      "La cardioide del café explicada: la luz reflejada en una taza dibuja una curva en forma de corazón, la misma del bulbo principal del conjunto de Mandelbrot.",
    galton:
      "El tablero de Galton explicado: bolas que rebotan a izquierda o derecha forman siempre una campana. La distribución normal y el teorema central del límite.",
    magpendulum:
      "El péndulo magnético explicado: un péndulo de hierro sobre tres imanes es determinista pero impredecible. Colorea cada inicio por su imán y verás un fractal.",
    godel:
      "Los teoremas de incompletitud de Gödel explicados: todo sistema consistente con suficiente aritmética contiene verdades que no puede demostrar.",
    halting:
      "El problema de la parada explicado: la prueba de Alan Turing de 1936 de que ningún programa puede decidir siempre si otro se detiene. Con el truco diagonal.",
    pvsnp:
      "P frente a NP explicado: si una respuesta se comprueba rápido, ¿también se encuentra rápido? La gran pregunta abierta de la informática y Problema del Milenio.",
    rsa: "El cifrado RSA explicado: multiplicar dos primos es fácil, factorizar el producto es difícil. Cifra y descifra un mensaje paso a paso con clave pública.",
    mobius:
      "La cinta de Möbius y la botella de Klein explicadas: superficies de una sola cara que una hormiga recorre entera sin cruzar ningún borde. Gíralas en 3D.",
    eulerchar:
      "La característica de Euler explicada: vértices menos aristas más caras da 2 en todo poliedro sin agujeros, y cada agujero la cambia. Topología en una línea.",
    konigsberg:
      "Los siete puentes de Königsberg explicados: cómo Euler demostró en 1736 que ningún paseo los cruza todos una sola vez y dio origen a la teoría de grafos.",
    fourcolor:
      "El teorema de los cuatro colores explicado: todo mapa plano se colorea con cuatro colores sin que dos vecinos coincidan. La primera gran prueba por ordenador.",
    smallworld:
      "Los seis grados de separación explicados: el experimento de Milgram y las redes de mundo pequeño de Watts y Strogatz, donde unos pocos atajos acercan a todos.",
    backprop:
      "La retropropagación explicada: cómo aprenden las redes neuronales con la regla de la cadena y el descenso de gradiente. Entrena una red pequeña en vivo.",
    diffusion:
      "Los modelos de difusión explicados: cómo generadores como Stable Diffusion aprenden a invertir el ruido paso a paso hasta convertirlo en imágenes.",
    riemann:
      "La hipótesis de Riemann explicada: ¿están todos los ceros no triviales de la función zeta en la recta crítica? Qué revela sobre los números primos.",
  },
  fr: {
    home: "Atlas interactif de curiosités mathématiques : fractales, chaos, logique et calcul. Explore l'ensemble de Mandelbrot, le Jeu de la vie, Lorenz et Fourier.",
    mandelbrot:
      "L'ensemble de Mandelbrot expliqué : on répète z² + c et on garde les points qui restent bornés. Zoome dans son bord infini avec un explorateur interactif.",
    life: "Le Jeu de la vie de Conway expliqué : quelques règles sur une grille créent des planeurs, des oscillateurs et même une machine de Turing. À essayer en direct.",
    nand: "Pourquoi la porte NAND (barre de Sheffer) est fonctionnellement complète : ET, OU, NON et XOR se construisent avec elle seule. Assemble tes propres circuits.",
    sat: "La satisfaisabilité booléenne (SAT) expliquée : le premier problème prouvé NP-complet, pourquoi tant d'autres s'y ramènent et comment cherche un solveur DPLL.",
    iota: "Le combinateur Iota expliqué : un seul symbole qui redonne S et K, et avec eux toute fonction calculable. Un langage Turing-complet en un signe.",
    rule110:
      "La règle 110 expliquée : un automate cellulaire élémentaire à règle de huit bits, prouvé Turing-complet par Matthew Cook. À observer dans le simulateur.",
    logistic:
      "La suite logistique expliquée : une formule de population dont le doublement de période mène au chaos. Explore le diagramme de bifurcation et Feigenbaum.",
    lorenz:
      "L'attracteur de Lorenz expliqué : trois équations différentielles d'un modèle d'atmosphère tracent le papillon de la théorie du chaos. À explorer en direct.",
    fourier:
      "La transformée de Fourier expliquée : tout signal est une somme de sinusoïdes. Construis des ondes et comprends pourquoi MP3, JPEG et l'IRM s'en servent.",
    euler:
      "L'identité d'Euler, e^iπ + 1 = 0, expliquée : comment e, i, π, 0 et 1 se rejoignent sur le cercle unité à partir des séries de Taylor. Avec explorateur.",
    banach:
      "Le paradoxe de Banach-Tarski expliqué : avec l'axiome du choix, une boule est découpée en un nombre fini de morceaux qui forment deux boules identiques.",
    lsystem:
      "Les systèmes L (systèmes de Lindenmayer) expliqués : des règles de réécriture et une tortue graphique font pousser des plantes fractales. Essaie tes règles.",
    wang: "Les tuiles de Wang expliquées : des carrés aux bords colorés qui simulent toute machine de Turing et forcent des pavages qui ne se répètent jamais.",
    collatz:
      "La conjecture de Collatz (problème 3n + 1) expliquée : divise les pairs par deux, triple les impairs et ajoute un. Arrive-t-on toujours à 1 ? Trace les suites.",
    doublependulum:
      "Le pendule double expliqué : deux pendules reliés, deux angles et un chaos total. Regarde deux départs presque identiques diverger en direct.",
    bzr: "La réaction de Belousov-Zhabotinsky expliquée : une réaction chimique oscillante qui forme des ondes spirales. Simule le motif dans ton navigateur.",
    turingpattern:
      "Les motifs de Turing expliqués : la théorie de réaction-diffusion de 1952 sur la naissance des taches et des rayures du pelage. À faire pousser en direct.",
    sierpinski:
      "Le triangle de Sierpiński expliqué : une fractale, trois chemins, la subdivision récursive, le jeu du chaos et le triangle de Pascal modulo 2. À dessiner.",
    chaosgame:
      "Le jeu du chaos expliqué : choisis un sommet au hasard, avance de moitié, recommence. Du hasard naissent le triangle de Sierpiński et la fougère de Barnsley.",
    penrose:
      "Les pavages de Penrose expliqués : deux formes couvrent le plan avec une symétrie d'ordre cinq sans jamais se répéter, liées au nombre d'or.",
    apollonian:
      "L'empilement d'Apollonius expliqué : des cercles comblent sans fin les vides entre cercles tangents, reliés par le théorème de Descartes. À explorer.",
    phi: "Le nombre d'or et la suite de Fibonacci expliqués : pourquoi les rapports tendent vers 1,618 et comment les tournesols utilisent ce nombre. À explorer.",
    buffon:
      "L'aiguille de Buffon expliquée : lance des aiguilles sur du papier ligné, compte les croisements et estime pi. Observe l'estimation de Monte-Carlo converger.",
    hilberthotel:
      "L'hôtel de Hilbert expliqué : un hôtel complet aux chambres infinies peut encore accueillir des clients, même une infinité. Une entrée ludique dans l'infini.",
    gabrielshorn:
      "La trompette de Gabriel expliquée : en faisant tourner y = 1/x, on obtient un volume fini π et une surface infinie, le paradoxe du peintre. À explorer.",
    cantor:
      "L'argument diagonal de Cantor expliqué : pourquoi les nombres réels ne sont pas dénombrables et pourquoi il existe des infinis de tailles différentes.",
    boids:
      "L'algorithme des Boids expliqué : les trois règles de Craig Reynolds (séparation, alignement, cohésion) créent des nuées et des bancs de poissons. À simuler.",
    dla: "L'agrégation limitée par diffusion (DLA) expliquée : des marcheurs aléatoires collent à un amas et forment des fractales, comme le corail ou la foudre.",
    langton:
      "La fourmi de Langton expliquée : deux règles donnent environ dix mille pas de chaos, puis une autoroute dont personne n'a prouvé qu'elle apparaît toujours.",
    pascalmod:
      "Le triangle de Pascal modulo n : colore chaque coefficient binomial selon son reste et des fractales comme Sierpiński apparaissent. Avec le théorème de Kummer.",
    sternbrocot:
      "L'arbre de Stern-Brocot expliqué : on insère des médiantes entre fractions voisines et chaque rationnel positif apparaît une seule fois. À explorer.",
    ulam: "La spirale d'Ulam expliquée : écris les entiers en spirale, marque les nombres premiers et ils s'alignent sur des diagonales liées à des polynômes quadratiques.",
    aizawa:
      "L'attracteur d'Aizawa expliqué : trois équations couplées enroulent une trajectoire en un tore traversé d'une pointe. Fais-le tourner en 3D et règle-le.",
    cardioid:
      "La cardioïde du café expliquée : la lumière réfléchie dans une tasse dessine une courbe en cœur, celle du bulbe principal de l'ensemble de Mandelbrot.",
    galton:
      "La planche de Galton expliquée : des billes qui rebondissent à gauche ou à droite forment toujours une cloche. Loi normale et théorème central limite.",
    magpendulum:
      "Le pendule magnétique expliqué : un pendule de fer au-dessus de trois aimants est déterministe mais imprévisible. Coloré par aimant, il révèle une fractale.",
    godel:
      "Les théorèmes d'incomplétude de Gödel expliqués : tout système cohérent assez riche pour l'arithmétique contient des vérités qu'il ne peut pas démontrer.",
    halting:
      "Le problème de l'arrêt expliqué : la preuve d'Alan Turing de 1936 qu'aucun programme ne peut toujours décider si un autre s'arrête. Avec l'argument diagonal.",
    pvsnp:
      "P contre NP expliqué : si une réponse se vérifie vite, se trouve-t-elle aussi vite ? La grande question ouverte de l'informatique, un problème du millénaire.",
    rsa: "Le chiffrement RSA expliqué : multiplier deux nombres premiers est facile, factoriser le produit est difficile. Chiffre un message étape par étape.",
    mobius:
      "Le ruban de Möbius et la bouteille de Klein expliqués : des surfaces à une seule face, qu'une fourmi parcourt sans franchir de bord. À faire tourner en 3D.",
    eulerchar:
      "La caractéristique d'Euler expliquée : sommets moins arêtes plus faces donne 2 pour tout polyèdre sans trou, et chaque trou la modifie. À explorer.",
    konigsberg:
      "Les sept ponts de Königsberg expliqués : comment Euler prouva en 1736 qu'aucune promenade ne les traverse tous une seule fois et fonda la théorie des graphes.",
    fourcolor:
      "Le théorème des quatre couleurs expliqué : toute carte plane se colorie avec quatre couleurs sans voisins identiques. La première grande preuve par ordinateur.",
    smallworld:
      "Les six degrés de séparation expliqués : l'expérience de Milgram et les réseaux petit monde de Watts et Strogatz, où quelques raccourcis rapprochent chacun.",
    backprop:
      "La rétropropagation expliquée : comment les réseaux de neurones apprennent avec la dérivation en chaîne et la descente de gradient. Entraîne un petit réseau.",
    diffusion:
      "Les modèles de diffusion expliqués : comment des générateurs comme Stable Diffusion apprennent à inverser le bruit pas à pas pour en faire des images.",
    riemann:
      "L'hypothèse de Riemann expliquée : tous les zéros non triviaux de la fonction zêta sont-ils sur la droite critique ? Et ce que cela dit des nombres premiers.",
  },
  it: {
    home: "Atlante interattivo di curiosità matematiche: frattali, caos, logica e calcolo. Esplora l'insieme di Mandelbrot, il Gioco della Vita, Lorenz e Fourier.",
    mandelbrot:
      "L'insieme di Mandelbrot spiegato: ripeti z² + c e tieni i punti che restano limitati. Ingrandisci il suo bordo infinito con un esploratore interattivo.",
    life: "Il Gioco della Vita di Conway spiegato: poche regole su una griglia creano alianti, oscillatori e perfino una macchina di Turing. Provalo dal vivo.",
    nand: "Perché la porta NAND (barra di Sheffer) è funzionalmente completa: AND, OR, NOT e XOR si costruiscono solo con NAND. Monta i tuoi circuiti logici.",
    sat: "La soddisfacibilità booleana (SAT) spiegata: il primo problema dimostrato NP-completo, perché tanti altri vi si riducono e come cerca un solver DPLL.",
    iota: "Il combinatore Iota spiegato: un solo simbolo che ricostruisce S e K e, con loro, ogni funzione calcolabile. Un linguaggio Turing-completo in un segno.",
    rule110:
      "La regola 110 spiegata: un automa cellulare elementare con una regola a otto bit, che Matthew Cook dimostrò Turing-completo. Guardalo nel simulatore.",
    logistic:
      "La mappa logistica spiegata: una formula di popolazione il cui raddoppio di periodo porta al caos. Esplora il diagramma di biforcazione e Feigenbaum.",
    lorenz:
      "L'attrattore di Lorenz spiegato: tre equazioni differenziali di un modello atmosferico disegnano la farfalla della teoria del caos. Esploralo dal vivo.",
    fourier:
      "La trasformata di Fourier spiegata: ogni segnale è una somma di onde sinusoidali. Costruisci onde e scopri perché la usano MP3, JPEG e risonanza magnetica.",
    euler:
      "L'identità di Eulero, e^iπ + 1 = 0, spiegata: come e, i, π, 0 e 1 si incontrano sul cerchio unitario a partire dalle serie di Taylor. Con esploratore.",
    banach:
      "Il paradosso di Banach-Tarski spiegato: con l'assioma della scelta una palla si taglia in un numero finito di pezzi e si ricompone in due palle uguali.",
    lsystem:
      "I sistemi L (sistemi di Lindenmayer) spiegati: semplici regole di riscrittura e grafica della tartaruga fanno crescere piante frattali. Prova le tue regole.",
    wang: "I tasselli di Wang spiegati: quadrati dai bordi colorati che simulano ogni macchina di Turing e impongono tassellature che non si ripetono mai.",
    collatz:
      "La congettura di Collatz (problema 3n + 1) spiegata: dimezza i pari, triplica i dispari e aggiungi uno. Si arriva sempre a 1? Disegna le successioni.",
    doublependulum:
      "Il pendolo doppio spiegato: due pendoli collegati, due angoli e caos totale. Guarda due partenze quasi identiche divergere in una simulazione dal vivo.",
    bzr: "La reazione di Belousov-Zhabotinsky spiegata: una reazione chimica oscillante che forma onde a spirale rotanti. Simula il motivo nel browser.",
    turingpattern:
      "I motivi di Turing spiegati: la teoria di reazione e diffusione del 1952 su come nascono macchie e strisce nel manto degli animali. Falli crescere dal vivo.",
    sierpinski:
      "Il triangolo di Sierpiński spiegato: un frattale, tre strade, la suddivisione ricorsiva, il gioco del caos e il triangolo di Pascal modulo 2. Disegnalo.",
    chaosgame:
      "Il gioco del caos spiegato: scegli un vertice a caso, avanza di metà e ripeti. Dal puro caso nascono il triangolo di Sierpiński e la felce di Barnsley.",
    penrose:
      "Le tassellature di Penrose spiegate: due forme coprono il piano con simmetria quintupla senza ripetersi mai, legate alla sezione aurea e ai quasicristalli.",
    apollonian:
      "L'impacchettamento di Apollonio spiegato: cerchi che riempiono senza fine i vuoti tra cerchi tangenti, legati dal teorema di Cartesio. Esploralo dal vivo.",
    phi: "La sezione aurea e la successione di Fibonacci spiegate: perché i rapporti tendono a 1,618 e come i girasoli usano lo stesso numero. Esplora dal vivo.",
    buffon:
      "L'ago di Buffon spiegato: lancia aghi su carta a righe, conta gli incroci e stima pi greco. Guarda convergere la stima Monte Carlo in tempo reale.",
    hilberthotel:
      "L'hotel di Hilbert spiegato: un hotel pieno con infinite stanze accoglie ancora ospiti, perfino infiniti. Un ingresso giocoso nel mondo dell'infinito.",
    gabrielshorn:
      "Il corno di Gabriele spiegato: ruotando y = 1/x si ottiene un solido di volume finito π e superficie infinita, il paradosso del pittore. Esploralo.",
    cantor:
      "L'argomento diagonale di Cantor spiegato: perché i numeri reali non sono numerabili ed esistono infiniti di grandezza diversa. Passo dopo passo.",
    boids:
      "L'algoritmo Boids spiegato: le tre regole di Craig Reynolds (separazione, allineamento, coesione) formano stormi e banchi di pesci. Simulalo dal vivo.",
    dla: "L'aggregazione limitata dalla diffusione (DLA) spiegata: camminatori casuali aderiscono a un ammasso e formano frattali come coralli e fulmini.",
    langton:
      "La formica di Langton spiegata: due regole danno circa diecimila passi di caos, poi un'autostrada che nessuno ha dimostrato debba apparire sempre.",
    pascalmod:
      "Il triangolo di Pascal modulo n: colora ogni coefficiente binomiale secondo il resto e appaiono frattali come quello di Sierpiński. Con il teorema di Kummer.",
    sternbrocot:
      "L'albero di Stern-Brocot spiegato: inserisci medianti tra frazioni vicine e ogni razionale positivo appare una sola volta. Con le frazioni continue.",
    ulam: "La spirale di Ulam spiegata: scrivi gli interi a spirale, segna i numeri primi e li vedi allinearsi su diagonali legate a polinomi quadratici.",
    aizawa:
      "L'attrattore di Aizawa spiegato: tre equazioni accoppiate avvolgono una traiettoria in un toro attraversato da una punta. Ruotalo in 3D e regolalo.",
    cardioid:
      "La cardioide del caffè spiegata: la luce riflessa in una tazza disegna una curva a cuore, la stessa del bulbo principale dell'insieme di Mandelbrot.",
    galton:
      "La macchina di Galton spiegata: palline che rimbalzano a destra o a sinistra formano sempre una campana. Distribuzione normale e teorema del limite centrale.",
    magpendulum:
      "Il pendolo magnetico spiegato: un pendolo di ferro sopra tre magneti è deterministico ma imprevedibile. Colorato per magnete, rivela un frattale.",
    godel:
      "I teoremi di incompletezza di Gödel spiegati: ogni sistema coerente con abbastanza aritmetica contiene verità che non può dimostrare. Ecco il trucco.",
    halting:
      "Il problema dell'arresto spiegato: la prova di Alan Turing del 1936 che nessun programma può sempre decidere se un altro si ferma. Con il trucco diagonale.",
    pvsnp:
      "P contro NP spiegato: se una risposta si verifica in fretta, si trova anche in fretta? La grande domanda aperta dell'informatica, Problema del Millennio.",
    rsa: "La crittografia RSA spiegata: moltiplicare due primi è facile, fattorizzare il prodotto è difficile. Cifra e decifra un messaggio passo dopo passo.",
    mobius:
      "Il nastro di Möbius e la bottiglia di Klein spiegati: superfici con una sola faccia, che una formica percorre senza attraversare bordi. Ruotali in 3D.",
    eulerchar:
      "La caratteristica di Eulero spiegata: vertici meno spigoli più facce dà 2 per ogni poliedro senza buchi, e ogni buco la cambia. Topologia in una riga.",
    konigsberg:
      "I sette ponti di Königsberg spiegati: come Eulero dimostrò nel 1736 che nessuna passeggiata li attraversa tutti una volta sola e fondò la teoria dei grafi.",
    fourcolor:
      "Il teorema dei quattro colori spiegato: ogni mappa piana si colora con quattro colori senza vicini uguali. La prima grande dimostrazione al computer.",
    smallworld:
      "I sei gradi di separazione spiegati: l'esperimento di Milgram e le reti di piccolo mondo di Watts e Strogatz, dove poche scorciatoie avvicinano tutti.",
    backprop:
      "La retropropagazione spiegata: come le reti neurali imparano con la regola della catena e la discesa del gradiente. Addestra una piccola rete dal vivo.",
    diffusion:
      "I modelli di diffusione spiegati: come generatori quali Stable Diffusion imparano a invertire il rumore passo dopo passo e a trasformarlo in immagini.",
    riemann:
      "L'ipotesi di Riemann spiegata: tutti gli zeri non banali della funzione zeta stanno sulla retta critica? E che cosa rivela sui numeri primi.",
  },
  pt: {
    home: "Atlas interativo de curiosidades matemáticas: fractais, caos, lógica e computação. Explora o conjunto de Mandelbrot, o Jogo da Vida, Lorenz e Fourier.",
    mandelbrot:
      "O conjunto de Mandelbrot explicado: repete z² + c e guarda os pontos que ficam limitados. Amplia a sua fronteira infinita num explorador interativo.",
    life: "O Jogo da Vida de Conway explicado: poucas regras numa grelha criam planadores, osciladores e até uma máquina de Turing. Experimenta ao vivo.",
    nand: "Porque é que a porta NAND (traço de Sheffer) é funcionalmente completa: E, OU, NÃO e XOR constroem-se só com NAND. Monta os teus circuitos lógicos.",
    sat: "A satisfazibilidade booleana (SAT) explicada: o primeiro problema provado NP-completo, porque tantos se reduzem a ele e como procura um solver DPLL.",
    iota: "O combinador Iota explicado: um único símbolo que recupera S e K e, com eles, qualquer função computável. Uma linguagem Turing-completa num só sinal.",
    rule110:
      "A regra 110 explicada: um autómato celular elementar com uma regra de oito bits que Matthew Cook provou ser Turing-completo. Vê-o no simulador.",
    logistic:
      "A aplicação logística explicada: uma fórmula de população cuja duplicação de período acaba em caos. Explora o diagrama de bifurcação e Feigenbaum.",
    lorenz:
      "O atrator de Lorenz explicado: três equações diferenciais de um modelo da atmosfera desenham a borboleta da teoria do caos. Explora-o ao vivo.",
    fourier:
      "A transformada de Fourier explicada: todo o sinal é uma soma de ondas sinusoidais. Constrói ondas e descobre porque a usam MP3, JPEG e a ressonância.",
    euler:
      "A identidade de Euler, e^iπ + 1 = 0, explicada: como e, i, π, 0 e 1 se encontram no círculo unitário a partir das séries de Taylor. Com explorador.",
    banach:
      "O paradoxo de Banach-Tarski explicado: com o axioma da escolha, uma bola é cortada num número finito de peças que formam duas bolas iguais.",
    lsystem:
      "Os sistemas L (sistemas de Lindenmayer) explicados: regras simples de reescrita e gráficos de tartaruga fazem crescer plantas fractais. Testa as tuas regras.",
    wang: "Os ladrilhos de Wang explicados: quadrados de bordas coloridas que simulam qualquer máquina de Turing e forçam pavimentações que nunca se repetem.",
    collatz:
      "A conjetura de Collatz (problema 3n + 1) explicada: divide os pares por dois, triplica os ímpares e soma um. Chega-se sempre a 1? Desenha as sequências.",
    doublependulum:
      "O pêndulo duplo explicado: dois pêndulos ligados, dois ângulos e caos total. Vê dois arranques quase idênticos separarem-se numa simulação ao vivo.",
    bzr: "A reação de Belousov-Zhabotinsky explicada: uma reação química oscilante que forma ondas espirais em rotação. Simula o padrão no navegador.",
    turingpattern:
      "Os padrões de Turing explicados: a teoria de reação e difusão de 1952 sobre como surgem manchas e riscas na pele dos animais. Fá-los crescer ao vivo.",
    sierpinski:
      "O triângulo de Sierpiński explicado: um fractal, três caminhos, a subdivisão recursiva, o jogo do caos e o triângulo de Pascal módulo 2. Desenha-o.",
    chaosgame:
      "O jogo do caos explicado: escolhe um vértice ao acaso, avança metade e repete. Do puro acaso nascem o triângulo de Sierpiński e o feto de Barnsley.",
    penrose:
      "As pavimentações de Penrose explicadas: duas formas cobrem o plano com simetria quíntupla sem nunca se repetirem, ligadas à razão áurea e aos quasicristais.",
    apollonian:
      "O empacotamento de Apolónio explicado: círculos que preenchem sem fim os espaços entre círculos tangentes, ligados pelo teorema de Descartes.",
    phi: "A razão áurea e a sucessão de Fibonacci explicadas: porque é que os quocientes tendem para 1,618 e como os girassóis usam o mesmo número. Explora ao vivo.",
    buffon:
      "A agulha de Buffon explicada: lança agulhas sobre papel pautado, conta os cruzamentos e estima pi. Vê a estimativa de Monte Carlo a convergir.",
    hilberthotel:
      "O hotel de Hilbert explicado: um hotel cheio com infinitos quartos ainda recebe hóspedes, até infinitos. Uma entrada divertida no mundo do infinito.",
    gabrielshorn:
      "A trombeta de Gabriel explicada: ao rodar y = 1/x surge um sólido de volume finito π e superfície infinita, o paradoxo do pintor. Explora-o ao vivo.",
    cantor:
      "O argumento diagonal de Cantor explicado: porque é que os números reais não são numeráveis e há infinitos de tamanhos diferentes. Passo a passo.",
    boids:
      "O algoritmo Boids explicado: as três regras de Craig Reynolds (separação, alinhamento e coesão) formam bandos e cardumes. Simula-o ao vivo.",
    dla: "A agregação limitada por difusão (DLA) explicada: caminhantes aleatórios colam-se a um aglomerado e formam fractais como corais e relâmpagos.",
    langton:
      "A formiga de Langton explicada: duas regras dão cerca de dez mil passos de caos e depois uma autoestrada que ninguém provou ter de aparecer sempre.",
    pascalmod:
      "O triângulo de Pascal módulo n: colore cada coeficiente binomial pelo resto e surgem fractais como o de Sierpiński. Com o teorema de Kummer.",
    sternbrocot:
      "A árvore de Stern-Brocot explicada: insere mediantes entre frações vizinhas e cada racional positivo aparece uma única vez. Com frações contínuas.",
    ulam: "A espiral de Ulam explicada: escreve os inteiros em espiral, marca os primos e vê-los alinharem-se em diagonais ligadas a polinómios quadráticos.",
    aizawa:
      "O atrator de Aizawa explicado: três equações acopladas enrolam uma trajetória num toro atravessado por uma espiga. Roda-o em 3D e ajusta-o.",
    cardioid:
      "A cardioide do café explicada: a luz refletida numa chávena desenha uma curva em forma de coração, a mesma do bulbo principal do conjunto de Mandelbrot.",
    galton:
      "A placa de Galton explicada: bolas que ressaltam para a esquerda ou direita formam sempre um sino. Distribuição normal e teorema do limite central.",
    magpendulum:
      "O pêndulo magnético explicado: um pêndulo de ferro sobre três ímanes é determinista mas imprevisível. Colorido por íman, revela um fractal.",
    godel:
      "Os teoremas da incompletude de Gödel explicados: todo o sistema consistente com aritmética suficiente contém verdades que não consegue demonstrar.",
    halting:
      "O problema da paragem explicado: a prova de Alan Turing de 1936 de que nenhum programa decide sempre se outro para. Com o truque da diagonal.",
    pvsnp:
      "P vs NP explicado: se uma resposta se verifica depressa, também se encontra depressa? A grande questão em aberto da informática e Problema do Milénio.",
    rsa: "A cifra RSA explicada: multiplicar dois primos é fácil, fatorizar o produto é difícil. Cifra e decifra uma mensagem passo a passo com chave pública.",
    mobius:
      "A fita de Möbius e a garrafa de Klein explicadas: superfícies com um só lado, que uma formiga percorre sem atravessar nenhuma borda. Roda-as em 3D.",
    eulerchar:
      "A característica de Euler explicada: vértices menos arestas mais faces dá 2 em todo o poliedro sem buracos, e cada buraco altera-a. Topologia numa linha.",
    konigsberg:
      "As sete pontes de Königsberg explicadas: como Euler provou em 1736 que nenhum passeio as atravessa todas uma só vez e fundou a teoria dos grafos.",
    fourcolor:
      "O teorema das quatro cores explicado: todo o mapa plano se colore com quatro cores sem vizinhos iguais. A primeira grande prova feita por computador.",
    smallworld:
      "Os seis graus de separação explicados: a experiência de Milgram e as redes de mundo pequeno de Watts e Strogatz, onde poucos atalhos aproximam todos.",
    backprop:
      "A retropropagação explicada: como as redes neuronais aprendem com a regra da cadeia e a descida do gradiente. Treina uma pequena rede ao vivo.",
    diffusion:
      "Os modelos de difusão explicados: como geradores como o Stable Diffusion aprendem a inverter o ruído passo a passo até o transformarem em imagens.",
    riemann:
      "A hipótese de Riemann explicada: estão todos os zeros não triviais da função zeta na reta crítica? E o que isso revela sobre os números primos.",
  },
  sv: {
    home: "Interaktiv atlas över matematiska kuriositeter: fraktaler, kaos, logik och beräkning. Utforska Mandelbrotmängden, Game of Life, Lorenz och Fourier.",
    mandelbrot:
      "Mandelbrotmängden förklarad: upprepa z² + c och behåll punkterna som förblir begränsade. Zooma in i den oändliga randen med en interaktiv utforskare.",
    life: "Conways Game of Life förklarat: några få regler på ett rutnät ger glidare, oscillatorer och till och med en Turingmaskin. Prova själv i sandlådan.",
    nand: "Varför NAND-grinden (Sheffer-strecket) är funktionellt fullständig: AND, OR, NOT och XOR kan byggas av enbart NAND. Koppla dina egna kretsar.",
    sat: "Boolesk satisfierbarhet (SAT) förklarad: det första problemet som bevisades NP-fullständigt, varför så många reduceras till det och hur DPLL söker.",
    iota: "Iota-kombinatorn förklarad: en enda symbol som återskapar S och K och därmed varje beräkningsbar funktion. Ett Turingfullständigt språk i ett tecken.",
    rule110:
      "Regel 110 förklarad: en elementär cellulär automat med en åttabitarsregel som Matthew Cook bevisade vara Turingfullständig. Se den i simulatorn.",
    logistic:
      "Den logistiska avbildningen förklarad: en populationsformel där periodfördubbling leder till kaos. Utforska bifurkationsdiagrammet och Feigenbaum.",
    lorenz:
      "Lorenz-attraktorn förklarad: tre differentialekvationer från en modell av atmosfären ritar kaosteorins fjäril. Utforska fjärilseffekten live.",
    fourier:
      "Fouriertransformen förklarad: varje signal är en summa av sinusvågor. Bygg egna vågor och se varför MP3, JPEG och magnetkamera bygger på den.",
    euler:
      "Eulers identitet, e^iπ + 1 = 0, förklarad: hur e, i, π, 0 och 1 möts på enhetscirkeln, härlett med Taylorserier. Med interaktiv utforskare.",
    banach:
      "Banach-Tarskis paradox förklarad: med urvalsaxiomet delas en boll i ändligt många bitar som sätts ihop till två bollar av samma storlek.",
    lsystem:
      "L-system (Lindenmayersystem) förklarade: enkla omskrivningsregler och sköldpaddsgrafik får fraktala växter att gro. Skriv dina egna regler live.",
    wang: "Wang-plattor förklarade: kvadrater med färgade kanter som kan simulera varje Turingmaskin och tvinga fram mönster som aldrig upprepas. Prova själv.",
    collatz:
      "Collatz-förmodan (3n + 1-problemet) förklarad: halvera jämna tal, tredubbla udda och lägg till ett. Når man alltid 1? Rita talföljderna själv.",
    doublependulum:
      "Dubbelpendeln förklarad: två sammanlänkade pendlar, två vinklar och fullständigt kaos. Se nästan identiska starter glida isär i en livesimulering.",
    bzr: "Belousov-Zhabotinsky-reaktionen förklarad: en oscillerande kemisk reaktion som bildar roterande spiralvågor. Simulera mönstret i webbläsaren.",
    turingpattern:
      "Turingmönster förklarade: Alan Turings reaktions-diffusionsteori från 1952 om hur fläckar och ränder uppstår i djurpälsar. Låt dem växa fram live.",
    sierpinski:
      "Sierpiński-triangeln förklarad: en fraktal, tre vägar dit, rekursiv uppdelning, kaosspelet och Pascals triangel modulo 2. Rita den själv.",
    chaosgame:
      "Kaosspelet förklarat: välj ett slumpmässigt hörn, gå halva vägen, upprepa. Ur ren slump växer Sierpiński-triangeln och Barnsleys ormbunke fram.",
    penrose:
      "Penroses parkettering förklarad: två plattformer täcker planet med femfaldig symmetri utan att upprepas, med koppling till gyllene snittet.",
    apollonian:
      "Apolloniansk cirkelpackning förklarad: cirklar fyller i all oändlighet luckorna mellan tangerande cirklar, sammanlänkade av Descartes sats.",
    phi: "Gyllene snittet och Fibonaccis talföljd förklarade: varför kvoterna går mot 1,618 och hur solrosor använder samma tal. Utforska interaktivt.",
    buffon:
      "Buffons nål förklarad: släpp nålar på linjerat papper, räkna korsningarna och uppskatta pi. Se Monte Carlo-uppskattningen konvergera live.",
    hilberthotel:
      "Hilberts hotell förklarat: ett fullbokat hotell med oändligt många rum har ändå plats, till och med för oändligt många gäster. En lekfull start.",
    gabrielshorn:
      "Gabriels horn förklarat: rotera y = 1/x så uppstår en kropp med ändlig volym π men oändlig yta, målarens paradox. Utforska den interaktivt.",
    cantor:
      "Cantors diagonalargument förklarat: varför de reella talen är överuppräkneliga och varför oändligheter har olika storlek. Steg för steg.",
    boids:
      "Boids-algoritmen förklarad: Craig Reynolds tre regler (separation, inriktning, sammanhållning) skapar fågelflockar och fiskstim. Simulera live.",
    dla: "Diffusionsbegränsad aggregation (DLA) förklarad: slumpvandrare fastnar på ett kluster och bildar fraktaler som koraller och blixtar. Odla en själv.",
    langton:
      "Langtons myra förklarad: två regler ger omkring tio tusen steg av kaos och sedan en motorväg som ingen har bevisat alltid måste dyka upp.",
    pascalmod:
      "Pascals triangel modulo n: färga varje binomialkoefficient efter dess rest så framträder fraktaler som Sierpińskis. Med Kummers sats som förklaring.",
    sternbrocot:
      "Stern-Brocot-trädet förklarat: skjut in medianter mellan grannbråk så dyker varje positivt rationellt tal upp exakt en gång. Med kedjebråk.",
    ulam: "Ulam-spiralen förklarad: skriv heltalen i en spiral, markera primtalen och se dem rada upp sig på diagonaler kopplade till andragradspolynom.",
    aizawa:
      "Aizawa-attraktorn förklarad: tre kopplade ekvationer lindar en bana till en torus med en spets genom mitten. Vrid den i 3D och ändra parametrarna.",
    cardioid:
      "Kaffekoppens kardioid förklarad: reflekterat ljus i en kopp ritar en hjärtformad kurva, samma form som Mandelbrotmängdens huvudkropp.",
    galton:
      "Galtonbrädet förklarat: kulor som studsar åt vänster eller höger bildar alltid en klockkurva. Normalfördelningen och centrala gränsvärdessatsen.",
    magpendulum:
      "Den magnetiska pendeln förklarad: en järnpendel över tre magneter är deterministisk men oförutsägbar. Färgad efter magnet blir den en fraktal.",
    godel:
      "Gödels ofullständighetssatser förklarade: varje motsägelsefritt system med tillräcklig aritmetik har sanna påståenden som det inte kan bevisa.",
    halting:
      "Stoppproblemet förklarat: Alan Turings bevis från 1936 att inget program alltid kan avgöra om ett annat stannar. Med diagonaltricket steg för steg.",
    pvsnp:
      "P kontra NP förklarat: om ett svar är snabbt att kontrollera, är det då också snabbt att hitta? Datavetenskapens största öppna fråga.",
    rsa: "RSA-kryptering förklarad: att multiplicera två primtal är lätt, att faktorisera produkten är svårt. Kryptera ett meddelande steg för steg.",
    mobius:
      "Möbiusband och Kleinflaska förklarade: ytor med bara en sida, där en myra når överallt utan att korsa någon kant. Vrid och vänd på dem i 3D.",
    eulerchar:
      "Eulers karakteristik förklarad: hörn minus kanter plus sidor blir 2 för varje polyeder utan hål, och varje hål ändrar den. Topologi på en rad.",
    konigsberg:
      "Königsbergs sju broar förklarade: hur Euler 1736 bevisade att ingen promenad korsar varje bro exakt en gång och därmed grundade grafteorin.",
    fourcolor:
      "Fyrfärgssatsen förklarad: varje plan karta kan färgas med fyra färger så att grannar skiljer sig åt. Det första stora datorstödda beviset.",
    smallworld:
      "Sex grader av separation förklarade: Milgrams brevexperiment och Watts och Strogatz små världar, där några få genvägar för alla närmare varandra.",
    backprop:
      "Backpropagation förklarad: hur neurala nätverk lär sig med kedjeregeln och gradientnedstigning. Träna ett litet nät och se vikterna ändras.",
    diffusion:
      "Diffusionsmodeller förklarade: hur bildgeneratorer som Stable Diffusion lär sig att vända brus steg för steg och göra bilder av det.",
    riemann:
      "Riemannhypotesen förklarad: ligger alla icke-triviala nollställen till zetafunktionen på den kritiska linjen? Och vad det säger om primtalen.",
  },
  no: {
    home: "Interaktivt atlas over matematiske kuriositeter: fraktaler, kaos, logikk og beregning. Utforsk Mandelbrotmengden, Game of Life, Lorenz og Fourier.",
    mandelbrot:
      "Mandelbrotmengden forklart: Gjenta z² + c og behold punktene som forblir begrenset. Zoom inn i den uendelige randen med en interaktiv utforsker.",
    life: "Conways Game of Life forklart: Noen få regler på et rutenett gir glidere, oscillatorer og til og med en Turing-maskin. Prøv selv i sandkassen.",
    nand: "Hvorfor NAND-porten (Sheffer-streken) er funksjonelt komplett: AND, OR, NOT og XOR kan bygges av NAND alene. Koble dine egne logiske kretser.",
    sat: "Boolsk oppfyllbarhet (SAT) forklart: det første problemet som ble bevist NP-komplett, hvorfor så mange kan reduseres til det, og hvordan DPLL søker.",
    iota: "Iota-kombinatoren forklart: ett eneste symbol som gjenskaper S og K og dermed enhver beregnbar funksjon. Et Turing-komplett språk i ett tegn.",
    rule110:
      "Regel 110 forklart: en elementær cellulær automat med en åttebitsregel som Matthew Cook beviste er Turing-komplett. Se den i simulatoren.",
    logistic:
      "Den logistiske avbildningen forklart: en populasjonsformel der periodedobling ender i kaos. Utforsk bifurkasjonsdiagrammet og Feigenbaum.",
    lorenz:
      "Lorenz-attraktoren forklart: Tre differensialligninger fra en modell av atmosfæren tegner kaosteoriens sommerfugl. Utforsk den direkte.",
    fourier:
      "Fourier-transformasjonen forklart: Ethvert signal er en sum av sinusbølger. Bygg egne bølger og se hvorfor MP3, JPEG og MR er avhengig av den.",
    euler:
      "Eulers identitet, e^iπ + 1 = 0, forklart: hvordan e, i, π, 0 og 1 møtes på enhetssirkelen, utledet med Taylor-rekker. Med interaktiv utforsker.",
    banach:
      "Banach-Tarskis paradoks forklart: Med utvalgsaksiomet deles en kule i endelig mange biter som settes sammen til to kuler av samme størrelse.",
    lsystem:
      "L-systemer (Lindenmayer-systemer) forklart: Enkle omskrivingsregler og skilpaddegrafikk får fraktale planter til å gro. Skriv dine egne regler.",
    wang: "Wang-fliser forklart: kvadrater med fargede kanter som kan simulere enhver Turing-maskin og tvinge fram mønstre som aldri gjentar seg. Prøv selv.",
    collatz:
      "Collatz-formodningen (3n + 1-problemet) forklart: Halver partall, tredoble oddetall og legg til én. Når man alltid 1? Tegn tallfølgene selv.",
    doublependulum:
      "Dobbeltpendelen forklart: to sammenkoblede pendler, to vinkler og fullstendig kaos. Se nesten like starter gli fra hverandre i en direkte simulering.",
    bzr: "Belousov-Zhabotinsky-reaksjonen forklart: en oscillerende kjemisk reaksjon som danner roterende spiralbølger. Simuler mønsteret i nettleseren.",
    turingpattern:
      "Turing-mønstre forklart: Alan Turings reaksjons-diffusjonsteori fra 1952 om hvordan flekker og striper oppstår i dyrepels. La dem vokse fram selv.",
    sierpinski:
      "Sierpiński-trekanten forklart: én fraktal, tre veier dit, rekursiv oppdeling, kaosspillet og Pascals trekant modulo 2. Tegn den selv i utforskeren.",
    chaosgame:
      "Kaosspillet forklart: Velg et tilfeldig hjørne, gå halvveis, gjenta. Ut av ren tilfeldighet vokser Sierpiński-trekanten og Barnsleys bregne fram.",
    penrose:
      "Penroses flislegging forklart: To fliser dekker planet med femtallig symmetri uten å gjenta seg, knyttet til det gylne snitt og kvasikrystaller.",
    apollonian:
      "Apollonisk sirkelpakking forklart: Sirkler fyller i det uendelige hullene mellom sirkler som tangerer hverandre, knyttet sammen av Descartes' setning.",
    phi: "Det gylne snitt og Fibonacci-følgen forklart: hvorfor forholdene går mot 1,618, og hvordan solsikker bruker det samme tallet. Utforsk interaktivt.",
    buffon:
      "Buffons nål forklart: Slipp nåler på linjert papir, tell kryssingene og anslå pi. Se Monte Carlo-anslaget nærme seg svaret mens nålene faller.",
    hilberthotel:
      "Hilberts hotell forklart: Et fullt hotell med uendelig mange rom har likevel plass, til og med til uendelig mange gjester. En leken start på uendelighet.",
    gabrielshorn:
      "Gabriels horn forklart: Roter y = 1/x og få et legeme med endelig volum π, men uendelig overflate, malerens paradoks. Utforsk det interaktivt.",
    cantor:
      "Cantors diagonalargument forklart: hvorfor de reelle tallene er overtellbare, og hvorfor uendeligheter har ulik størrelse. Steg for steg.",
    boids:
      "Boids-algoritmen forklart: Craig Reynolds' tre regler (separasjon, innretting, samhold) skaper fugleflokker og fiskestimer. Simuler direkte.",
    dla: "Diffusjonsbegrenset aggregering (DLA) forklart: Tilfeldige vandrere fester seg til en klynge og danner fraktaler som koraller og lyn. Dyrk en selv.",
    langton:
      "Langtons maur forklart: To regler gir rundt ti tusen skritt med kaos og deretter en motorvei som ingen har bevist at alltid må dukke opp.",
    pascalmod:
      "Pascals trekant modulo n: Fargelegg hver binomialkoeffisient etter resten, og fraktaler som Sierpińskis trer fram. Forklart med Kummers setning.",
    sternbrocot:
      "Stern-Brocot-treet forklart: Sett inn medianter mellom nabobrøker, og hvert positive rasjonale tall dukker opp nøyaktig én gang. Med kjedebrøk.",
    ulam: "Ulam-spiralen forklart: Skriv heltallene i en spiral, marker primtallene og se dem stille seg opp på diagonaler knyttet til andregradspolynomer.",
    aizawa:
      "Aizawa-attraktoren forklart: Tre koblede ligninger vikler en bane til en torus med en spiss gjennom midten. Roter den i 3D og endre parameterne.",
    cardioid:
      "Kaffekoppens kardioide forklart: Reflektert lys i en kopp tegner en hjerteformet kurve, samme form som hovedknoppen i Mandelbrotmengden.",
    galton:
      "Galton-brettet forklart: Kuler som spretter til venstre eller høyre danner alltid en klokkekurve. Normalfordelingen og sentralgrenseteoremet.",
    magpendulum:
      "Den magnetiske pendelen forklart: En jernpendel over tre magneter er deterministisk, men uforutsigbar. Farget etter magnet blir den en fraktal.",
    godel:
      "Gödels ufullstendighetsteoremer forklart: Ethvert motsigelsesfritt system med nok aritmetikk har sanne utsagn som det ikke kan bevise selv.",
    halting:
      "Stoppeproblemet forklart: Alan Turings bevis fra 1936 for at intet program alltid kan avgjøre om et annet stopper. Med diagonaltrikset.",
    pvsnp:
      "P vs NP forklart: Hvis et svar er raskt å kontrollere, er det da også raskt å finne? Informatikkens største åpne spørsmål og et milleniumsproblem.",
    rsa: "RSA-kryptering forklart: Å gange sammen to primtall er lett, å faktorisere produktet er vanskelig. Krypter en melding steg for steg i nettleseren.",
    mobius:
      "Möbius-bånd og Klein-flaske forklart: flater med bare én side, der en maur kommer overalt uten å krysse noen kant. Roter dem selv i 3D.",
    eulerchar:
      "Euler-karakteristikken forklart: Hjørner minus kanter pluss flater blir 2 for hvert polyeder uten hull, og hvert hull endrer den. Topologi på én linje.",
    konigsberg:
      "De sju broene i Königsberg forklart: hvordan Euler i 1736 beviste at ingen spasertur krysser hver bro nøyaktig én gang og grunnla grafteorien.",
    fourcolor:
      "Firefargesetningen forklart: Ethvert plant kart kan fargelegges med fire farger slik at naboer er ulike. Det første store databeviset i matematikken.",
    smallworld:
      "Seks grader av avstand forklart: Milgrams breveksperiment og små verdener etter Watts og Strogatz, der noen få snarveier bringer alle nærmere.",
    backprop:
      "Backpropagation forklart: hvordan nevrale nettverk lærer med kjerneregelen og gradientnedstigning. Tren et lite nettverk og se vektene endre seg.",
    diffusion:
      "Diffusjonsmodeller forklart: hvordan bildegeneratorer som Stable Diffusion lærer å snu støy steg for steg og gjøre den om til bilder.",
    riemann:
      "Riemannhypotesen forklart: Ligger alle ikke-trivielle nullpunkter til zetafunksjonen på den kritiske linjen? Og hva det sier om primtallene.",
  },
};
