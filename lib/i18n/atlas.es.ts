import type { AtlasDict } from "./atlas";
import { EN_PLACEHOLDERS } from "./placeholders";

export const es: AtlasDict = {
  landing: {
    pretitle: "Un atlas de curiosidades matemáticas",
    title1: "Desde casi nada",
    title2: "todo",
    subtitle: "Ideas en que una sola regla se despliega en un universo entero.",
    hook: "Un operador. Una regla. Una ecuación. Y de pronto: lógica, vida, caos. Universos a partir de casi nada: la matemática justo cuando deja de ser tarea y empieza a parecer arte.",
    intro1:
      "Cada sala empieza con casi nada (un operador, una regla, una ecuación) y avanza hasta que la imagen se densifica. Todas las salas están totalmente montadas; puedes girar cada perilla, reiniciar cada iteración, hacer zoom en cada imagen hasta el último dígito.",
    intro2:
      "Pulsa una baldosa para entrar. Dos minutos leyendo, diez jugando. Sin trucos. Son los pequeños enunciados a los que los matemáticos vuelven una y otra vez, presentados para que los veas.",
    forWhomLabel: "Para quién es esto",
    forWhom:
      "Para cualquiera que alguna vez se haya detenido porque una fórmula era hermosa. Estudiantes, programadores, profesores, artistas, curiosos, y para todos los que sospechan que la parte más bonita de la matemática nunca llegó al libro de texto.",
    motivationLabel: "Por qué existe",
    motivation:
      "Porque lo más bello de una demostración rara vez es la demostración en sí: es el instante en que una regla minúscula produce por primera vez algo que nadie esperaba. Los libros de texto pasan ese instante de largo. Foldscape es mi intento de ponerlo en tus manos.",
    browseLabel: "Recorrer el atlas",
    statusInteractive: "Interactivo",
    statusStub: "En preparación",
    categoryLogic: "Lógica",
    categoryComputation: "Computación",
    categoryChaos: "Caos",
    categoryGeometry: "Geometría",
    categoryAnalysis: "Análisis",
    categoryParadox: "Paradoja",
    enterTopic: "Entrar →",
    inDevelopment:
      "La sala interactiva todavía se está construyendo. Abajo está la idea misma, en lenguaje sencillo.",
    authoredByPrefix: "Comisariado por",
    authoredByName: "Simon Franzen",
    authoredByOrg: "zauberware",
  },
  nav: { atlas: "Atlas" },
  footer: { author: "Comisariado por Simon Franzen · zauberware" },
  comingSoon: {
    title: "Próximamente",
    body: "Una sala interactiva para esta curiosidad está en preparación. El texto siguiente es la idea en lenguaje sencillo: precisa, pero aún no jugable.",
    back: "← Volver al atlas",
  },
  topics: {
    ...EN_PLACEHOLDERS,
    boids: {
      title: "Boids: bandadas a partir de tres reglas",
      tagline: "Separación, alineación, cohesión. Y sale volando una bandada.",
      body: "En 1986 Craig Reynolds dio a cada pájaro simulado tres instintos locales: alejarse de los vecinos demasiado cercanos (separación), girar hacia el rumbo medio de los compañeros próximos (alineación) y dirigirse a su posición media (cohesión). Sin líder, sin plan, sin visión global. De esos tres pequeños impulsos emergen bandadas compactas, corrientes que se dividen y reencuentros en remolino: la misma coreografía de los estorninos, los bancos de peces y las nubes de langostas reales.",
    },
    dla: {
      title: "Agregación limitada por difusión",
      tagline: "Paseos aleatorios que se quedan pegados y hacen crecer corales",
      body: "Planta un único píxel semilla. Suelta partículas de una en una, cada una en un paseo aleatorio; en cuanto una partícula errante toca el cúmulo, se congela allí. Repítelo diez mil veces y de la semilla crece una estructura ramificada y dendrítica: la misma forma fractal que toma el cobre en la galvanoplastia, el liquen en un muro o el rayo sobre la piel. Witten y Sander mostraron en 1981 que el resultado tiene dimensión fractal ≈ 1,71 en dos dimensiones, sea cual sea la semilla.",
    },
    langton: {
      title: "La hormiga de Langton",
      tagline: "Dos reglas, diez mil pasos, una autopista",
      body: "Una hormiga está en una casilla blanca de una cuadrícula infinita. Regla: en blanco, cambia el color, gira a la derecha y avanza. En negro, cambia el color, gira a la izquierda y avanza. Durante unos diez mil pasos el rastro parece caos. Entonces, sin previo aviso, la hormiga empieza a trazar un patrón perfectamente periódico de 104 pasos que se aleja hacia el infinito. Nadie ha demostrado que la autopista aparezca siempre, solo que hasta ahora siempre lo ha hecho. Dos reglas, un milagro emergente sin resolver.",
    },
    pascalmod: {
      title: "El triángulo de Pascal (mod n)",
      tagline: "Colorea por divisibilidad, y sale un fractal",
      body: "Escribe el triángulo de Pascal. Ahora colorea cada entrada según su resto módulo un primo p. Para p = 2 (impares en negro, pares en blanco) el resultado es el triángulo de Sierpiński: exacto, infinito, generado contando. Para p = 3, 5, 7 obtienes cada vez otra figura autosemejante. El teorema que hay detrás (Kummer, 1852) dice que C(n, k) es divisible por p exactamente cuando la suma k + (n − k) en base p tiene al menos un acarreo, así que el fractal es, en secreto, un retrato de cuándo hay acarreos.",
    },
    sternbrocot: {
      title: "El árbol de Stern-Brocot",
      tagline: "Cada fracción, una sola vez, sumando mal",
      body: "Empieza con 0/1 y 1/0. Cuando dos fracciones estén una al lado de la otra, inserta entre ellas la mediante (a + c)/(b + d). Sigue para siempre. En el árbol infinito que crece, cada fracción irreducible p/q con p, q > 0 cae en un único nodo (no falta ninguna, no se repite ninguna) y el camino izquierda-derecha hasta una fracción codifica su desarrollo en fracción continua. El mismo árbol da las mejores aproximaciones racionales a los irracionales: el camino hacia π y φ pasa por él.",
    },
    ulam: {
      title: "La espiral de Ulam",
      tagline: "Primos que se alinean en diagonales misteriosas",
      body: "Stanisław Ulam, aburrido en una conferencia de 1963, garabateó los enteros en una espiral cuadrada y rodeó los primos. Los primos no se dispersaron: se apiñaron en diagonales visibles. Muchas de ellas corresponden a polinomios cuadráticos ricos en primos, como n² − n + 41 de Euler, que es primo para todo n de 0 a 40. Por qué los primos prefieren unas formas cuadráticas a otras pertenece a la zona sin resolver más profunda de la teoría de números. Ulam lo vio en una servilleta.",
    },
    aizawa: {
      title: "El atractor de Aizawa",
      tagline: "El primo más raro y extraño de Lorenz",
      body: "Como Lorenz, Aizawa son tres ecuaciones diferenciales acopladas que arrastran un punto por el espacio 3D. A diferencia de la mariposa de Lorenz, aquí la trayectoria se pliega en un toro anudado, con forma de cesta y una espiga vertical en el centro, una figura tan característica que es uno de los atractores extraños más retratados de la teoría del caos. Pequeños cambios en los parámetros transforman toda la geometría: un solo dial convierte la cesta en flor, luego en jarrón, luego en caos.",
    },
    cardioid: {
      title: "La cardioide del café",
      tagline: "La curva de luz en tu taza es el corazón de Mandelbrot",
      body: "Coloca una pequeña fuente de luz puntual (un LED) en el borde de una taza de café cilíndrica. Los reflejos en la pared interior no vuelven a un punto: envuelven una curva luminosa en forma de corazón sobre la superficie del café. Esa curva es una cardioide: r = 2a(1 − cos θ) en coordenadas polares. La misma ecuación describe el bulbo principal del conjunto de Mandelbrot. Cada mañana, en cada cafetería, la forma más famosa de la dinámica se dibuja con luz.",
    },
    galton: {
      title: "El tablero de Galton",
      tagline: "Bolas que rebotan dibujan siempre la misma campana",
      body: "El quincunce de Francis Galton es un triángulo de clavos. Suelta una canica arriba: en cada clavo se desvía a izquierda o derecha a cara o cruz, hasta que la gravedad la deja en una de las casillas del fondo. Suelta diez mil canicas y las casillas se llenan, siempre, con la forma de la distribución normal. La campana no es casualidad: es el teorema central del límite hecho tangible. La suma de muchos pequeños empujones aleatorios independientes converge a una gaussiana, sea cual sea el aspecto de cada empujón.",
    },
    magpendulum: {
      title: "El péndulo magnético",
      tagline: "Colorea por ganador y encuentra un fractal",
      body: "Cuelga un péndulo de hierro sobre tres imanes en triángulo. El movimiento es determinista (las leyes de Newton más la atracción magnética más un poco de fricción) y aun así la pregunta «¿sobre qué imán acaba?» no tiene una respuesta suave. Colorea cada posición inicial según su ganador final y descubres un fractal de cuencas de atracción: regiones rojas, verdes y azules entrelazadas a toda escala, con cada punto de la frontera tocando los tres imanes a la vez. Determinismo sin predictibilidad.",
    },
    sat: {
      title: "Satisfacibilidad booleana (SAT)",
      tagline: "El problema al que se reduce todo problema difícil",
      body: "Dada una fórmula lógica de variables unidas por Y, O y NO: ¿puedes poner cada variable en verdadero o falso para que el conjunto resulte verdadero? Comprobar una asignación propuesta es trivial; encontrarla puede ser brutal. En 1971 Stephen Cook (e, independientemente, Leonid Levin) demostró que SAT es NP-completo: todo problema cuyas respuestas son fáciles de verificar se reduce a él, así que un solver de SAT rápido los resolvería todos de golpe. Fue el primer problema demostrado NP-completo y está en el corazón de P frente a NP. Y aun así los solvers reales, con la búsqueda DPLL y el aprendizaje de cláusulas por conflicto, resuelven de rutina fórmulas con millones de variables.",
    },
    diffusion: {
      title: "Modelos de difusión",
      tagline: "Ruido disuelto en una imagen, paso a paso",
      body: "Toma cualquier foto y espolvorea un poco de ruido gaussiano. Repítelo mil veces y la imagen se vuelve estática pura. Ahora aprende lo inverso: dado ruido puro, predice la versión un poco menos ruidosa. Apila mil pasos así y puedes generar imágenes nuevas a partir de puro azar. Esa es toda la idea detrás de Stable Diffusion, Midjourney y DALL·E: una cadena de Markov entrenada para hacer correr la ecuación del calor hacia atrás.",
    },
    nand: {
      title: "La barra de Sheffer",
      tagline: "Una sola puerta basta para toda la lógica digital",
      body: "La puerta NAND (a ↑ b = ¬(a ∧ b)) es funcionalmente completa por sí sola: toda expresión booleana (AND, OR, NOT, XOR, lo que sea) se construye sólo con NANDs. Por eso chips enteros se realizan físicamente como un mar de NANDs. El resultado lo estableció Henry Sheffer en los años 1910.",
    },
    iota: {
      title: "El combinador Iota",
      tagline: "Un símbolo y, con él, completitud de Turing",
      body: "Iota (℩) es un solo combinador definido como ℩x = xSK. Con sólo Iota y paréntesis se derivan S y K, y a partir de S y K se codifica toda función computable. Todo un lenguaje habita en un único símbolo.",
    },
    life: {
      title: "El juego de la vida de Conway",
      tagline: "Cuatro reglas. Naves, fábricas, ordenadores.",
      body: "Una célula en una cuadrícula nace si tiene exactamente tres vecinas vivas, sobrevive con dos o tres, muere en otro caso. De esas cuatro líneas surgen planeadores, cañones de planeadores, osciladores, replicadores y una máquina de Turing en pleno funcionamiento. Se ha construido el juego de la vida dentro del juego de la vida.",
    },
    rule110: {
      title: "Regla 110",
      tagline: "Una regla de ocho bits, demostradamente universal",
      body: "Cada célula mira a sí misma y a sus dos vecinas y se actualiza según la regla número 110 en binario (01101110). El patrón que crece a partir de un solo punto codifica computaciones: Matthew Cook demostró (conjeturado por Wolfram) que esta sola regla es Turing-completa. La máquina universal más simple conocida, que cabe en un tuit.",
    },
    logistic: {
      title: "El mapa logístico",
      tagline: "Una fórmula inocente donde el orden cae en caos",
      body: "Itera xₙ₊₁ = r · xₙ · (1 − xₙ) e incrementa r. El punto fijo se divide en un ciclo de 2, luego 4, luego 8: una cascada de duplicaciones que acaba en caos total alrededor de r ≈ 3,5699. Dentro de esa cascada se esconde la constante de Feigenbaum 4,6692…, el mismo número que rige sistemas caóticos sin relación entre sí en la física.",
    },
    mandelbrot: {
      title: "El conjunto de Mandelbrot",
      tagline: "Eleva al cuadrado y suma. Para siempre.",
      body: "Para cada número complejo c, itera zₙ₊₁ = zₙ² + c empezando en 0 y pregunta si la sucesión queda acotada. La mancha negra de puntos que sí lo hacen es el conjunto de Mandelbrot, uno de los objetos más intrincados jamás dibujados. Haz zoom en cualquier lugar de su borde y la estructura nunca se simplifica.",
    },
    lorenz: {
      title: "El atractor de Lorenz",
      tagline: "Tres líneas de código, una mariposa",
      body: "Tres ecuaciones diferenciales acopladas que modelan un trozo de atmósfera. Trazada en el espacio, la trayectoria gira alrededor de dos centros con una forma exactamente de mariposa, el emblema visual de la teoría del caos y origen de la expresión «efecto mariposa».",
    },
    fourier: {
      title: "La transformada de Fourier",
      tagline: "Toda señal es una suma de ondas senoidales",
      body: "Cualquier función razonable del tiempo puede descomponerse en una suma (posiblemente infinita) de senos y cosenos puros, cada uno con su frecuencia y amplitud. Este único hecho explica por qué MP3, JPEG, los escáneres MRI, tu Wi-Fi y casi toda herramienta de audio moderna funcionan. Sonido, imagen, señal: todos en secreto son ondas sobre ondas.",
    },
    euler: {
      title: "La identidad de Euler",
      tagline: "Los cinco números más importantes en una sola línea",
      body: "eⁱᵖⁱ + 1 = 0. El número e del crecimiento, π de los círculos, i de lo imaginario, más 0 y 1: todos unidos por una sola igualdad. La mayoría de matemáticos la votan como la fórmula más bella; su demostración son dos líneas de cálculo y un salto de identificación.",
    },
    banach: {
      title: "La paradoja de Banach-Tarski",
      tagline: "Corta una bola y queda con dos del mismo tamaño",
      body: "Usando el axioma de elección puedes descomponer una bola sólida en el espacio tridimensional en un número finito de piezas y reensamblarlas, sin estirar ni deformar, en dos bolas sólidas idénticas a la original. Está rigurosamente probado e imposible con nada físico. Las «piezas» no son conjuntos medibles; allí vive lo extraño.",
    },
    lsystem: {
      title: "Sistemas L",
      tagline: "Reescrituras letra a letra que crecen como plantas",
      body: "Un sistema L (de Lindenmayer) parte de una cadena de letras y un puñado de reglas de reescritura. En cada paso, cada letra se sustituye según las reglas, todas a la vez. Interpreta la cadena resultante como órdenes para una tortuga gráfica y obtienes helechos fractales, corales, ramas de árbol: botánica derivada de unos pocos caracteres.",
    },
    wang: {
      title: "Baldosas de Wang",
      tagline: "Cuadrados con bordes de color, en secreto un ordenador",
      body: "Una baldosa de Wang es un cuadrado unidad cuyos cuatro bordes llevan colores. Las baldosas deben colocarse de modo que los bordes contiguos coincidan; se prohíbe la rotación. Con el conjunto finito adecuado se puede simular cualquier máquina de Turing y forzar que el embaldosado no se repita nunca. Computación y aperiodicidad escondidas en una coincidencia de colores.",
    },
    collatz: {
      title: "La conjetura de Collatz",
      tagline: "Si es par, divide; si es impar, triplica y suma uno",
      body: "Empieza con cualquier entero positivo. Si es par, divídelo entre dos; si es impar, multiplícalo por tres y suma uno. La conjetura: empieces donde empieces, la sucesión acaba llegando a 1. Verificada por ordenador hasta 2⁶⁸, jamás demostrada. Trazada hacia atrás desde 1, la cadena de todos los enteros forma un árbol parecido a un coral.",
    },
    doublependulum: {
      title: "El péndulo doble",
      tagline: "Dos péndulos en serie, caos total",
      body: "Cuelga un segundo péndulo de la masa de un primero. El sistema tiene apenas dos ángulos y dos velocidades, pero su movimiento es célebremente caótico: arranques idénticos a la vista divergen salvajemente en segundos. Las órbitas en el espacio de fases trazan algunas de las curvas más bellas de los sistemas dinámicos.",
    },
    bzr: {
      title: "La reacción de Belousov-Zhabotinsky",
      tagline: "Una reacción química que dibuja espirales",
      body: "Mezcla bromato, ácido malónico y un catalizador en la proporción adecuada y la disolución no se asienta: late, cambia de color y se organiza espontáneamente en ondas espirales rotantes. La química es real; la matemática detrás es un sistema de reacción-difusión cuyos patrones pueden rederivarse en código.",
    },
    turingpattern: {
      title: "Patrones de Turing",
      tagline: "De dónde vienen las manchas del leopardo",
      body: "En 1952 Alan Turing demostró que dos «sustancias químicas» en interacción que difunden a ritmos distintos pueden romper espontáneamente la simetría y formar patrones estables: manchas, rayas, redes ramificadas. Las mismas ecuaciones explican el pelaje del leopardo, las rayas de la cebra, la piel del pez ángel y parte del desarrollo embrionario. Un pequeño sistema de reacción-difusión, un alcance asombroso.",
    },
    sierpinski: {
      title: "El triángulo de Sierpiński",
      tagline: "Un fractal, tres caminos para llegar a él",
      body: "El mismo fractal de agujero-dentro-de-agujero aparece desde tres recetas completamente distintas: subdivisión recursiva de un triángulo, el juego del caos con tres vértices y las entradas impares del triángulo de Pascal. El patrón es el punto fijo de tres procesos independientes: evidencia convergente de que la estructura era inevitable.",
    },
    chaosgame: {
      title: "El juego del caos",
      tagline: "Lanza un dado, dibuja un fractal",
      body: "Coloca tres puntos formando un triángulo. Elige un punto inicial cualquiera. Repite: elige un vértice al azar, avanza la mitad del camino hacia él y marca el lugar. En unos pocos miles de pasos, el ruido se condensa en un triángulo de Sierpiński perfecto: orden surgido del puro azar, sin más instrucción que un paso a la mitad.",
    },
    penrose: {
      title: "Embaldosados de Penrose",
      tagline: "Baldosas que llenan el plano y nunca se repiten",
      body: "El embaldosado de cometa y dardo de Roger Penrose cubre un plano infinito con sólo dos formas de baldosa, pero ninguna sección finita reaparece exactamente en ningún otro sitio. Las simetrías son de orden cinco, prohibidas por la cristalografía clásica, y gobernadas en silencio por la razón áurea. Los cuasicristales en la naturaleza copian el truco.",
    },
    apollonian: {
      title: "Empaquetado apolíneo de círculos",
      tagline: "Círculos dentro de círculos dentro de círculos",
      body: "Parte de tres círculos mutuamente tangentes. Pueden trazarse dos más tangentes a los tres; rellena cada hueco con otro círculo así, recursivamente, para siempre. El teorema de Descartes liga sus curvaturas algebraicamente, y en algunas configuraciones iniciales todo círculo del empaquetado tiene curvatura entera. Geometría llena de aritmética secreta.",
    },
    phi: {
      title: "Razón áurea y Fibonacci",
      tagline: "1, 1, 2, 3, 5, 8 … y la proporción que se esconde en todas partes",
      body: "Cada término de la sucesión de Fibonacci es la suma de los dos anteriores. La razón de términos consecutivos converge a φ = (1 + √5)/2 ≈ 1,618. El mismo φ aparece en las espirales de las semillas de girasol, en las piñas, en las proporciones de la arquitectura y, con menos fiabilidad, en los pósteres que lo proclaman.",
    },
    buffon: {
      title: "Pi a partir de la aguja de Buffon",
      tagline: "Tira agujas sobre papel rayado, divide, obtén π",
      body: "Traza líneas paralelas separadas una distancia d. Deja caer al azar una aguja de longitud ℓ ≤ d. La probabilidad de que la aguja cruce una línea es exactamente 2ℓ/(πd). Así, si dejas caer mil agujas y cuentas los cruces, puedes estimar π: una constante de círculos surgida de agujas rectas sobre papel recto.",
    },
    hilberthotel: {
      title: "El hotel de Hilbert",
      tagline: "Siempre una habitación más, aunque esté lleno",
      body: "Imagina un hotel con infinitas habitaciones, todas ocupadas. Llega un nuevo huésped; pide a todos que se muden una habitación más arriba y la 1 queda libre. Llegan infinitos huéspedes nuevos; mueve a cada cual al doble de su número y todas las impares quedan libres. El infinito no se comporta como nada finito, y el hotel de Hilbert es la introducción más alegre a ese hecho.",
    },
    gabrielshorn: {
      title: "El cuerno de Gabriel",
      tagline: "Volumen finito, superficie infinita",
      body: "Gira la curva y = 1/x alrededor del eje x desde x = 1 hasta infinito. El cuerno resultante tiene volumen finito (π unidades cúbicas), pero área superficial infinita. Podrías verter π unidades cúbicas de pintura en su interior; nunca podrías pintar su exterior.",
    },
    cantor: {
      title: "El argumento diagonal de Cantor",
      tagline: "Hay más reales que números para contar",
      body: "Supón que los números reales entre 0 y 1 pudieran listarse en una sucesión. Cantor mostró cómo construir, a partir de cualquier lista, un real que falta en ella: cambia la primera cifra del primer número, la segunda del segundo, y así por la diagonal. El nuevo número no puede coincidir con ninguno de la lista. Los reales son incontables, y el infinito tiene tallas.",
    },
    godel: {
      title: "La incompletitud de Gödel",
      tagline: "Hay enunciados verdaderos que ningún sistema puede probar",
      body: "Kurt Gödel, 1931. En todo sistema formal consistente lo bastante rico para expresar la aritmética existe un enunciado verdadero que el sistema no puede demostrar. El truco: construir una sentencia que diga, en el propio lenguaje del sistema, «no soy demostrable». Si pudieras demostrarla, sería falsa; si no puedes, es exactamente lo que afirma. La matemática nunca será completa como Hilbert esperaba.",
    },
    halting: {
      title: "El problema de la parada",
      tagline: "Ningún programa puede predecir a todos los demás",
      body: "Alan Turing, 1936. Supón una función mágica para(P, x) que decide si el programa P se detiene con entrada x. Construye un nuevo programa H' que llame a para sobre sí mismo y haga lo contrario: detenerse si para(H', H') dice bucle, hacer bucle si para dice detenerse. Aliméntalo consigo mismo. Contradicción. Luego no existe tal decisor universal. El límite original de lo que los ordenadores pueden decidir.",
    },
    pvsnp: {
      title: "P frente a NP",
      tagline: "La mayor pregunta abierta de la informática",
      body: "P es la clase de problemas que un ordenador resuelve deprisa. NP es la clase en la que, dada una respuesta, se puede verificar deprisa. ¿Está todo problema NP secretamente en P? Décadas de investigación, un premio Clay de un millón de dólares, ningún resultado en ningún sentido. Si P = NP, todo sistema criptográfico se rompería y todo problema de ruta más corta se desharía. La mayoría apuesta P ≠ NP, pero nadie lo sabe.",
    },
    rsa: {
      title: "RSA y funciones de un solo sentido",
      tagline: "Multiplicar es fácil; factorizar es imposible",
      body: "Rivest, Shamir, Adleman, 1977. Toma dos primos enormes p y q. Multiplica: n = p · q. Cualquiera multiplica, nadie revierte n sin un cálculo descomunal. De esa asimetría salen la criptografía de clave pública, las firmas digitales, la banca segura y los chats cifrados. La matemática bajo cada apretón de manos TLS.",
    },
    mobius: {
      title: "Banda de Möbius y botella de Klein",
      tagline: "Superficies con una sola cara",
      body: "Da media vuelta a una tira de papel y pega los extremos. El resultado tiene un solo borde y una sola cara: una hormiga que recorre la superficie visita «ambos lados» sin cruzar nunca el borde. En el espacio cuatridimensional, el mismo truco aplicado a un tubo da la botella de Klein: una superficie cerrada sin interior ni exterior. Juguetes, arte y los cimientos de la topología.",
    },
    eulerchar: {
      title: "Característica de Euler",
      tagline: "V − E + F = 2 para todo poliedro decente",
      body: "Cuenta vértices, resta aristas, suma caras. Para cualquier poliedro sin agujeros la respuesta es siempre 2: cubo, dodecaedro, balón de fútbol, tu casa. El número es un invariante topológico: estira la forma como quieras, la respuesta no cambia. Añade un agujero y cae a 0. La topología en una sola ecuación.",
    },
    konigsberg: {
      title: "Los puentes de Königsberg",
      tagline: "Siete puentes, un paseo imposible",
      body: "En 1736 Leonhard Euler demostró que no hay manera de cruzar los siete puentes de Königsberg exactamente una vez. La prueba: reduce el mapa a un grafo; un camino euleriano existe sólo si a lo sumo dos masas de tierra tienen un número impar de puentes. Königsberg tenía cuatro con grado impar. Con ese argumento, Euler inventó la teoría de grafos.",
    },
    fourcolor: {
      title: "El teorema de los cuatro colores",
      tagline: "Todo mapa plano necesita a lo sumo cuatro colores",
      body: "Enunciado en 1852, probado en 1976 por Kenneth Appel y Wolfgang Haken. Cualquier subdivisión del plano en regiones puede colorearse con no más de cuatro colores sin que dos regiones vecinas compartan color. Fue el primer gran teorema verificado por ordenador: reduce el problema a 1834 configuraciones inevitables y comprueba cada una. Hubo años de discusión sobre si la prueba «contaba de verdad».",
    },
    smallworld: {
      title: "Seis grados y mundos pequeños",
      tagline: "Dos personas cualesquiera, a seis apretones de mano",
      body: "El experimento de Stanley Milgram de 1967 envió cartas a través de Estados Unidos por contactos personales. La cadena media tenía unos seis eslabones. En 1998 Duncan Watts y Steven Strogatz mostraron que basta añadir unos pocos atajos aleatorios a una red regular para que la longitud media de camino caiga a casi log(N), conservando el clustering local. Redes sociales, cerebros, redes eléctricas e Internet viven en este régimen de mundo pequeño.",
    },
    riemann: {
      title: "La hipótesis de Riemann",
      tagline: "Todo cero no trivial de ζ está en la línea crítica",
      body: "La función zeta de Riemann ζ(s) = 1 + 1/2ˢ + 1/3ˢ + 1/4ˢ + … se extiende a todo el plano complejo. Los ceros que no están en los enteros pares negativos parecen estar todos en una única línea vertical: parte real exactamente 1/2. Bernhard Riemann lo conjeturó en 1859 y nadie lo ha probado ni refutado desde entonces. Una prueba fijaría la distribución de los primos; uno de los siete Problemas del Milenio, recompensa de 1 millón de dólares.",
    },
    backprop: {
      title: "Retropropagación",
      tagline: "Descenso de gradiente sobre la regla de la cadena",
      body: "La retropropagación es el algoritmo que permite a una red neuronal aprender de sus errores. Pasa una entrada hacia adelante por las capas, compara la salida con el objetivo y luego recorre la regla de la cadena hacia atrás para saber, peso a peso, cuánto debe cambiar cada uno para acercar la respuesta la próxima vez. Todo el auge moderno de la IA descansa en esta idea: solo cálculo multivariable más muchas GPUs. Descubierta varias veces de forma independiente; popularizada por Rumelhart, Hinton y Williams en 1986.",
    },
  },
};
