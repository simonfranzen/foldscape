import type { TopicApplications } from "../topicApplications";

export const applications: TopicApplications = {
  sat: [
    {
      domain: "Verificación de hardware y chips",
      description:
        "Antes de fabricar un chip, las comprobaciones de equivalencia y de propiedades se compilan en instancias de SAT/SMT; Intel, AMD y Apple las ejecutan millones de veces al día. Un error no detectado en un juego de máscaras de varios millones de dólares es catastrófico, por eso la verificación acotada de modelos basada en SAT es hoy práctica estándar en EDA.",
    },
    {
      domain: "Verificación de software y análisis de programas",
      description:
        "Z3 de Microsoft (un solver SMT construido sobre un núcleo SAT) verifica controladores, encuentra fallos de seguridad y comprueba que las optimizaciones del compilador preservan el significado. SAT/SMT sustenta la ejecución simbólica y buena parte del análisis estático moderno.",
    },
    {
      domain: "Planificación, horarios y configuración",
      description:
        "Los planificadores de IA, la elaboración de horarios y los configuradores de productos (¿qué opciones de coche son compatibles entre sí?) codifican sus restricciones como cláusulas booleanas y se las pasan a un solver de SAT, a menudo más rápido que un algoritmo a medida.",
    },
    {
      domain: "Criptoanálisis",
      description:
        "Codificar la lógica de un cifrado como fórmula FNC permite a un solver de SAT buscar claves o colisiones; los ataques con SAT han analizado versiones con rondas reducidas de funciones hash y cifrados de flujo.",
    },
  ],
  mandelbrot: [
    {
      domain: "Arte generativo y motion graphics",
      description:
        "Cineastas y artistas digitales hacen zoom dentro del conjunto de Mandelbrot para crear fondos de todo tipo, desde videoclips hasta secuencias de apertura de las keynotes de Apple.",
    },
    {
      domain: "Antenas fractales",
      description:
        "Bordes de tipo Mandelbrot/Julia se usan en algunas antenas multibanda compactas (por ejemplo en los primeros módulos Bluetooth) porque la forma autosemejante resuena en muchas frecuencias.",
    },
    {
      domain: "Educación",
      description:
        "Ejemplo universitario clásico de dinámica compleja, caos determinista y la frontera entre orden y caos.",
    },
    {
      domain: "Analogías naturales",
      description:
        "Costas, crestas montañosas, hojas de helecho y floretes de brócoli muestran la misma estructura de frontera autosemejante: ese era precisamente el mensaje de Mandelbrot sobre la geometría fractal.",
    },
  ],
  life: [
    {
      domain: "Docencia en informática",
      description:
        "Todo plan de estudios, desde el MIT 6.001 hasta los clubes de instituto, usa el Life de Conway para enseñar emergencia, autómatas celulares y completitud de Turing en una sola tarde.",
    },
    {
      domain: "Arte generativo",
      description:
        "Las personas que diseñan visuales usan Life y sus variantes (HighLife, Day & Night…) para generar imágenes en constante cambio en videoclips, instalaciones y salvapantallas.",
    },
    {
      domain: "Modelado de biología discreta",
      description:
        "Demografía, dinámica depredador-presa y propagación de epidemias se prototipan a veces sobre rejillas tipo Life antes de pasar a modelos más ricos basados en agentes.",
    },
    {
      domain: "Cacharreo electrónico",
      description:
        "Proyectos con FPGA y microcontroladores renderizan Life sobre matrices LED como «hola mundo» del hardware celular paralelo.",
    },
  ],
  nand: [
    {
      domain: "Dentro de cada chip",
      description:
        "Desde el silicio de la serie M de Apple hasta los microcontroladores industriales, cada minuto se graban miles de millones de puertas NAND en silicio. Muchos ASIC digitales se sintetizan exclusivamente a partir de NAND.",
    },
    {
      domain: "Memoria flash",
      description:
        "La memoria flash NAND (lápices USB, SSD, móviles) debe su nombre y su arquitectura a las puertas NAND dispuestas en matrices de transistores de puerta flotante.",
    },
    {
      domain: "Cursos de hardware",
      description:
        "El curso nand2tetris construye un ordenador completo partiendo de un único chip NAND, y se imparte en más de 100 universidades.",
    },
    {
      domain: "Lógica embebida",
      description:
        "Circuitos integrados 74HC00 con cuatro puertas NAND discretas se siguen vendiendo hoy para lógica auxiliar simple, adaptadores de nivel y osciladores en placas caseras.",
    },
  ],
  iota: [
    {
      domain: "Intérpretes de combinadores",
      description:
        "Compiladores de lenguajes funcionales (por ejemplo Lazy K) traducen programas en cálculo lambda a expresiones puras de combinadores, al estilo Iota, durante la generación de código.",
    },
    {
      domain: "Lenguajes esotéricos",
      description:
        "Iota y su hermano Jot son lenguajes de programación minimalistas usados para estudiar la sintaxis Turing-completa más pequeña posible.",
    },
    {
      domain: "Enseñanza del cálculo lambda",
      description:
        "Las universidades usan Iota para demostrar que basta con un único combinador, separando así sintaxis y poder computacional.",
    },
  ],
  rule110: [
    {
      domain: "Wolfram Physics Project",
      description:
        "El programa de Stephen Wolfram para encontrar la regla subyacente del universo cita expresamente la Regla 110 como prueba de que reglas diminutas pueden ser computacionalmente universales.",
    },
    {
      domain: "Docencia en computación formal",
      description:
        "Se cita en toda introducción moderna a los autómatas celulares como el sistema universal más simple conocido: una máquina de Turing del tamaño de un tuit.",
    },
    {
      domain: "Ruido procedural de texturas",
      description:
        "Algunas bibliotecas de shaders usan la Regla 110 (y la 30) como fuente barata de ruido 1D complejo para gráficos generativos con estilo.",
    },
  ],
  logistic: [
    {
      domain: "Biología de poblaciones",
      description:
        "La ecuación logística continua modela poblaciones acotadas de bacterias, levaduras e incluso algunos mamíferos; el mapa discreto se enseña en todo curso de ecología cuantitativa.",
    },
    {
      domain: "Epidemiología",
      description:
        "El crecimiento epidémico acotado (con capacidad de carga = bolsa de susceptibles) sigue curvas logísticas: las curvas acumuladas de casos de COVID-19 fueron un ejemplo de manual.",
    },
    {
      domain: "Aprendizaje automático",
      description:
        "Los planificadores de tasa de aprendizaje en deep learning caen a veces en el mismo caos por duplicación de período cuando la tasa es demasiado grande; el mapa logístico da la intuición.",
    },
    {
      domain: "Neurociencia",
      description:
        "Los modelos de tasa de disparo neuronal a corrientes de entrada altas bifurcan igual que el mapa logístico y predicen la aparición de disparos irregulares.",
    },
    {
      domain: "Clima y meteorología",
      description:
        "La duplicación de período al estilo Feigenbaum se reprodujo experimentalmente en celdas de convección de fluidos, mostrando la misma ruta universal hacia la turbulencia.",
    },
  ],
  lorenz: [
    {
      domain: "Predicción meteorológica",
      description:
        "Los servicios operativos de predicción usan métodos de ensemble porque la atmósfera comparte la sensibilidad de Lorenz a las condiciones iniciales: la predictibilidad se colapsa al cabo de unos 14 días.",
    },
    {
      domain: "Modelización climática",
      description:
        "El artículo de Lorenz de 1963 dio origen a la teoría moderna del caos y moldea cómo leemos los límites de predictibilidad de las simulaciones climáticas a largo plazo.",
    },
    {
      domain: "Docencia",
      description:
        "Cualquier curso de pregrado de sistemas dinámicos visualiza el atractor de Lorenz como el atractor extraño canónico.",
    },
    {
      domain: "Comunicación segura",
      description:
        "Algunos esquemas de cifrado basados en caos han usado sincronización tipo Lorenz para ocultar señales: un nicho, pero real (Cuomo y Oppenheim, 1993).",
    },
  ],
  fourier: [
    {
      domain: "MP3, AAC, Opus",
      description:
        "Todos los códecs de audio con pérdida modernos transforman ventanas cortas de sonido al dominio de la frecuencia, descartan las componentes inaudibles y transforman de vuelta.",
    },
    {
      domain: "JPEG y HEIC",
      description:
        "Cada bloque de 8×8 píxeles de un JPEG se almacena como coeficientes de la transformada discreta del coseno: por eso el ringing de JPEG tiene patrones horizontales y verticales.",
    },
    {
      domain: "Resonancia magnética",
      description:
        "Una máquina de resonancia magnética mide literalmente coeficientes de Fourier (el espacio k) de tus tejidos y los transforma de vuelta en la imagen que ves en la consulta.",
    },
    {
      domain: "Wi-Fi, 5G, DSL",
      description:
        "La transmisión inalámbrica y por cable modernas usan OFDM, que reparte los datos sobre miles de portadoras sinusoidales cuidadosamente espaciadas: pura ingeniería de Fourier.",
    },
    {
      domain: "Voz y aprendizaje automático",
      description:
        "Los rasgos mel-espectrograma (audio transformado por Fourier) son la entrada de casi todos los modelos de reconocimiento de voz y asistentes vocales.",
    },
  ],
  euler: [
    {
      domain: "Procesado de señales",
      description:
        "Todo libro de DSP usa e^{iωt} como sinusoide compleja canónica; la FFT, la transformada Z y el diseño de filtros viven sobre la fórmula de Euler.",
    },
    {
      domain: "Mecánica cuántica",
      description:
        "Las funciones de onda son exponenciales complejas; los factores de fase e^{iθ} transportan los patrones de interferencia que hacen cuántica a la mecánica cuántica.",
    },
    {
      domain: "Análisis de circuitos de corriente alterna",
      description:
        "Las ingenierías eléctricas modelan tensiones y corrientes alternas como exponenciales complejas: la aritmética de impedancias mediante fasores es aplicación directa de la fórmula de Euler.",
    },
    {
      domain: "Teoría de control",
      description:
        "La estabilidad de los sistemas realimentados se lee en la posición de los polos en el plano complejo: la fórmula de Euler es el puente entre tiempo y frecuencia.",
    },
  ],
  banach: [
    {
      domain: "Docencia en teoría de conjuntos",
      description:
        "Banach-Tarski es el ejemplo de manual de por qué el Axioma de Elección resulta controvertido: aparece en todo curso de posgrado en análisis real.",
    },
    {
      domain: "Fundamentos de la matemática",
      description:
        "Motivó el trabajo del siglo XX sobre fundamentos alternativos de la teoría de conjuntos (constructivismo, intuicionismo) e influyó en las demostraciones verificadas por ordenador.",
    },
    {
      domain: "Filosofía de la matemática",
      description:
        "Se invoca con frecuencia en debates sobre realismo matemático, el significado de «infinito» y los límites de la intuición.",
    },
  ],
  lsystem: [
    {
      domain: "Plantas procedurales en cine y videojuegos",
      description:
        "Árboles, helechos y hierba en títulos como El Rey León (1994), Avatar (2009) y multitud de juegos modernos se generan con sistemas L mediante SpeedTree y middleware similar.",
    },
    {
      domain: "Arquitectura y CAD",
      description:
        "Las herramientas de arquitectura generativa (Grasshopper para Rhino) emplean sistemas L para hacer crecer estructuras ramificadas, fachadas y redes viarias.",
    },
    {
      domain: "Investigación en biología vegetal",
      description:
        "Quienes investigan en biología vegetal ajustan sistemas L a especies reales (por ejemplo la topología del manzano) para estudiar dinámica de crecimiento, competencia por la luz y optimización de cosecha.",
    },
    {
      domain: "Composición musical",
      description:
        "Quienes componen mapean cadenas de un sistema L a eventos MIDI para hacer crecer algorítmicamente temas que desarrollan autosemejanza fractal con el tiempo.",
    },
  ],
  wang: [
    {
      domain: "Gráficos en tiempo real",
      description:
        "Los conjuntos de teselas de Wang permiten empaquetar texturas no repetitivas (hierba, ladrillo, arena) en atlas muy pequeños: importante en dispositivos con memoria limitada como las GPU móviles.",
    },
    {
      domain: "Diseño procedural de niveles",
      description:
        "Motores de juego (Houdini, motores roguelike a medida) usan teselas de Wang para ensamblar grandes mapas de mazmorras y mundos a partir de piezas modulares pequeñas sin costuras visibles.",
    },
    {
      domain: "Materiales y cuasicristales",
      description:
        "La teoría de teselas de Wang se solapa parcialmente con la matemática de los cuasicristales: ambas producen arreglos infinitos aperiódicos.",
    },
  ],
  collatz: [
    {
      domain: "Problema abierto de matemática pura",
      description:
        "Figura entre los problemas abiertos más famosos de la teoría elemental de números; verificado por ordenador hasta 2,95×10²⁰ en 2024.",
    },
    {
      domain: "Computación distribuida",
      description:
        "El proyecto BOINC / collatzconjecture.org busca un contraejemplo de forma colaborativa aprovechando tiempo de GPU donado por voluntarios.",
    },
    {
      domain: "Pedagogía",
      description:
        "Se usa en demostraciones de «trucos numéricos» en secundaria y en trabajos de investigación de grado sobre sucesiones enteras.",
    },
  ],
  doublependulum: [
    {
      domain: "Robótica",
      description:
        "Los brazos robóticos de dos eslabones son matemáticamente péndulos dobles; comprender su acoplamiento no lineal es esencial para un control estable de los manipuladores industriales.",
    },
    {
      domain: "Biomecánica",
      description:
        "Las extremidades humanas durante la marcha, los lanzamientos y los gestos gimnásticos se modelan como sistemas multi-péndulo para la investigación en rehabilitación y prótesis.",
    },
    {
      domain: "Museos de ciencia",
      description:
        "Las exposiciones de péndulo doble en museos (por ejemplo Exploratorium, Deutsches Museum) muestran físicamente el efecto mariposa al público.",
    },
    {
      domain: "Acrobacia y rigging",
      description:
        "Cirque du Soleil y quienes hacen rigging teatral deben entender la dinámica de péndulo sobre péndulo para coreografías seguras de trapecio y telas aéreas.",
    },
  ],
  bzr: [
    {
      domain: "Arritmias cardíacas",
      description:
        "Patrones de onda espiral muy parecidos a las espirales BZR se observan en la superficie del corazón durante la fibrilación: clave para el diseño y la investigación de desfibriladores.",
    },
    {
      domain: "Neurociencia",
      description:
        "La depresión cortical propagada (una onda de despolarización neural ligada a las migrañas) se modela como medio excitable de tipo BZR.",
    },
    {
      domain: "Enseñanza de química",
      description:
        "BZR es la demostración más vistosa de «química viva» que puede mostrar el profesorado de química en bachillerato: oscilación visible en un matraz.",
    },
    {
      domain: "Teoría con Nobel",
      description:
        "Ilya Prigogine ganó el Premio Nobel de 1977 por la teoría de las estructuras disipativas, fundamentada en sistemas como BZR.",
    },
  ],
  turingpattern: [
    {
      domain: "Biología del desarrollo",
      description:
        "Las rayas del pez cebra, el espaciado de los folículos pilosos en ratón, la formación de huellas dactilares y el patrón de los dedos en embriones de vertebrados siguen, según las mediciones, dinámicas de Turing.",
    },
    {
      domain: "Filotaxis vegetal",
      description:
        "Los arreglos espirales de las semillas del girasol, las escamas de las piñas y las brácteas del ananá emergen de reacción-difusión más ángulo áureo: química de Turing sobre una superficie en crecimiento.",
    },
    {
      domain: "Arte generativo y gráficos",
      description:
        "Los patrones de reacción-difusión se usan mucho como ruido procedural de textura (piel, corteza, coral) en herramientas 3D como Substance Designer y Houdini.",
    },
    {
      domain: "Liberación de fármacos y materiales",
      description:
        "Las microestructuras autoorganizadas en membranas poliméricas y recubrimientos de liberación de fármacos se diseñan aprovechando inestabilidades de tipo Turing.",
    },
  ],
  sierpinski: [
    {
      domain: "Antenas fractales",
      description:
        "Las antenas con triángulo de Sierpiński son productos comerciales: móviles, routers Wi-Fi y receptores GPS usan parches fractales multibanda que resuenan en muchas frecuencias en muy poco espacio.",
    },
    {
      domain: "Intercambiadores de calor",
      description:
        "Canales ramificados al estilo Sierpiński aparecen en placas de refrigeración impresas para LED de alta potencia y refrigeración de chips, maximizando la superficie.",
    },
    {
      domain: "Compresión y gráficos",
      description:
        "Los sistemas de funciones iteradas (IFS al estilo Sierpiński) están detrás de los algoritmos de compresión fractal de imágenes, aún usados en codificadores de nicho para imágenes aéreas.",
    },
    {
      domain: "Redes",
      description:
        "El enrutamiento IP jerárquico y las topologías en árbol heredan propiedades fractales de escalado al estilo Sierpiński para el balanceo de carga.",
    },
  ],
  chaosgame: [
    {
      domain: "Bioinformática",
      description:
        "La Chaos Game Representation (CGR) es una forma estándar de visualizar secuencias de ADN: cada nucleótido dirige un punto hacia una de las cuatro esquinas de un cuadrado, y las especies se agrupan en firmas fractales reconocibles.",
    },
    {
      domain: "Compresión fractal",
      description:
        "La compresión fractal de imágenes de Barnsley codifica imágenes como un conjunto pequeño de aplicaciones contractivas que se recuperan mediante el juego del caos.",
    },
    {
      domain: "Texturizado procedural",
      description:
        "Las salidas del juego del caos (variantes del helecho de Barnsley) se usan mucho para follaje procedural y pinceladas estilizadas.",
    },
  ],
  penrose: [
    {
      domain: "Cuasicristales",
      description:
        "El descubrimiento por Dan Shechtman en 1982 de cuasicristales metálicos (Nobel 2011) se entendió gracias a los mosaicos de Penrose: la misma matemática de simetría quíntuple gobierna ambos.",
    },
    {
      domain: "Arquitectura",
      description:
        "La fachada de la Storey Hall en Melbourne y varios patrones matemático-islámicos en el Palacio de Topkapı usan geometría aperiódica al estilo Penrose.",
    },
    {
      domain: "Ciencia de materiales",
      description:
        "Hoy existen recubrimientos cuasicristalinos comerciales (por ejemplo en sartenes antiadherentes Sjöbo) que aprovechan arreglos atómicos al estilo de los mosaicos de Penrose.",
    },
    {
      domain: "Criptografía",
      description:
        "Se han propuesto recientemente generadores pseudoaleatorios que usan secuencias de mosaicos aperiódicos para muestreo de baja discrepancia.",
    },
  ],
  apollonian: [
    {
      domain: "Empaquetamiento granular",
      description:
        "Cómo llenan los contenedores la arena, la grava y los polvos farmacéuticos se modela con empaquetamientos esféricos al estilo apoloniano: clave en hormigón, comprimidos y metalurgia de polvos.",
    },
    {
      domain: "Teoría de números",
      description:
        "Los empaquetamientos apolonianos enteros son estudiados por la teoría analítica de números: trabajos de Sarnak, Bourgain y Kontorovich han dado nuevos resultados sobre curvaturas primas.",
    },
    {
      domain: "Física de espumas y emulsiones",
      description:
        "Las estructuras de espuma (espuma de cerveza, emulsiones alimentarias, alvéolos pulmonares) heredan, al formarse, restricciones de empaquetamiento al estilo apoloniano.",
    },
    {
      domain: "Diseño gráfico",
      description:
        "Logos, carteles y diseños de tatuajes usan empaquetamientos apolonianos para crear una geometría radial muy llamativa.",
    },
  ],
  phi: [
    {
      domain: "Filotaxis vegetal",
      description:
        "Las espirales de semillas del girasol, las escamas de las piñas y la disposición de las hojas en la mayoría de las plantas convergen al ángulo áureo: verificado en miles de especies.",
    },
    {
      domain: "Fracciones continuas",
      description:
        "φ tiene el desarrollo en fracción continua más simple, [1;1,1,…], lo que lo convierte en el número «más irracional»: concepto clave para la teoría KAM en mecánica clásica.",
    },
    {
      domain: "Cuasicristales y Penrose",
      description:
        "Las razones de las longitudes de lado en los mosaicos de Penrose (y el factor de inflación) son exactamente φ; la misma razón aparece en cuasicristales reales descubiertos en la naturaleza en 2009.",
    },
    {
      domain: "Teoría de números",
      description:
        "Los números de Fibonacci subyacen al teorema de Zeckendorf y a representaciones enteras eficientes usadas en algunos algoritmos de compresión y estructuras de datos.",
    },
    {
      domain: "Escepticismo honesto",
      description:
        "Las afirmaciones de que φ aparece en el Partenón, la Mona Lisa, la concha de nautilo o las proporciones del cuerpo humano son en su mayoría mitos: George Markowsky (1992) y otros los han desmontado.",
    },
  ],
  buffon: [
    {
      domain: "Integración de Monte Carlo",
      description:
        "La aguja de Buffon es la semilla histórica de los métodos de Monte Carlo: hoy se usan por todas partes, desde la valoración financiera (Black-Scholes) hasta la simulación de física de partículas (Geant4) y el rendering (path tracing).",
    },
    {
      domain: "Simulación física",
      description:
        "El muestreo aleatorio de integrales de alta dimensión en QCD reticular, ingeniería nuclear y diseño de reactores extiende la lógica de Buffon a millones de dimensiones.",
    },
    {
      domain: "Gráficos por ordenador",
      description:
        "El muestreo estratificado de rayos de luz en los modernos path tracers (Pixar, Cycles, Unreal Lumen) desciende cuidadosamente de la aguja de Buffon.",
    },
    {
      domain: "Docencia de estadística",
      description:
        "Demostración introductoria estándar de probabilidad; aún se hace en prácticas de estadística de grado por todo el mundo.",
    },
  ],
  hilberthotel: [
    {
      domain: "Teoría de conjuntos y docencia",
      description:
        "Es la analogía canónica para entender la aritmética cardinal y la diferencia entre infinitos numerables y no numerables.",
    },
    {
      domain: "Programación con estructuras infinitas",
      description:
        "Las listas perezosas infinitas en Haskell, los generadores en Python y los streams en Scala recuerdan las reordenaciones del hotel de Hilbert sobre el infinito numerable.",
    },
    {
      domain: "Divulgación científica",
      description:
        "Vídeo de TED-Ed, Vsauce, PBS Infinite Series: la explicación moderna del infinito más compartida.",
    },
  ],
  gabrielshorn: [
    {
      domain: "Docencia de cálculo",
      description:
        "Ejemplo estándar del primer cálculo de una integral impropia contraintuitiva; aparece en cualquier libro de cálculo de segundo.",
    },
    {
      domain: "Filosofía de la matemática",
      description:
        "Se cita en debates sobre el sentido de las paradojas geométricas y los límites de la intuición física: un experimento mental fundacional.",
    },
    {
      domain: "Microfluídica",
      description:
        "Análogos reales con flujo capilar hacia canales cada vez más estrechos (dispositivos microfluídicos) se enfrentan a los casos límite que el cuerno de Gabriel formaliza.",
    },
  ],
  cantor: [
    {
      domain: "Teoría de la computabilidad",
      description:
        "La diagonal de Cantor da directamente la prueba del problema de la parada de Turing y los teoremas de incompletitud de Gödel: las piedras angulares de la informática teórica.",
    },
    {
      domain: "Teoría de lenguajes de programación",
      description:
        "Se usa para demostrar que no existe un sistema de tipos «universal» que decida la verificación de tipos para todos los programas (teorema de Rice).",
    },
    {
      domain: "Criptografía y complejidad",
      description:
        "Los argumentos de diagonalización están en la base de los resultados modernos de teoría de la complejidad: separaciones entre P, NP, EXP.",
    },
    {
      domain: "Filosofía de la matemática",
      description:
        "El argumento de Cantor dio la vuelta a las visiones aristotélica y kantiana del infinito, moldeando la lógica y la filosofía analítica del siglo XX.",
    },
  ],
  boids: [
    {
      domain: "Efectos visuales en cine",
      description:
        "Batman Returns (enjambre de murciélagos de 1992), El Rey León (estampida de ñus de 1994) y un sinfín de películas modernas usan Boids, normalmente vía Massive o Houdini.",
    },
    {
      domain: "Enjambres de drones",
      description:
        "Los shows de drones que baten récords de Intel (Olimpiadas de PyeongChang 2018, Olimpiadas de París 2024) usan reglas derivadas de Boids a gran escala.",
    },
    {
      domain: "Simulación de multitudes",
      description:
        "Los estudios de arquitectura simulan evacuaciones de estadios y flujos en centros comerciales con agentes al estilo Boids: en uso para planificación de estadios desde la década de 2000.",
    },
    {
      domain: "Enjambres robóticos",
      description:
        "Los laboratorios de investigación usan reglas tipo Boids para enjambres robóticos autónomos en búsqueda y rescate y en monitorización agrícola.",
    },
    {
      domain: "Naturaleza real",
      description:
        "Los estudios empíricos de bandadas de estorninos (Cavagna et al., 2010), bancos de peces y rebaños de mamíferos confirman reglas muy próximas a los Boids originales.",
    },
  ],
  aizawa: [
    {
      domain: "Investigación en sistemas dinámicos",
      description:
        "Aizawa es uno de una familia de atractores extraños 3D usados para probar integradores numéricos, algoritmos de visualización y métodos de detección de caos.",
    },
    {
      domain: "Arte matemático",
      description:
        "El arte generativo renderiza los atractores de Aizawa, Thomas y Halvorsen como gráficos, impresiones y animaciones, que se venden en Etsy y en ferias de arte.",
    },
    {
      domain: "Docencia",
      description:
        "Cada vez más usado junto con Lorenz en los cursos de posgrado de sistemas dinámicos para mostrar un zoológico más amplio de formas caóticas.",
    },
  ],
  dla: [
    {
      domain: "Electroquímica",
      description:
        "Los depósitos de zinc, cobre y otros metales obtenidos en celdas electrolíticas forman dendritas tipo DLA: directamente relevante para electrodeposición, diseño de baterías (dendritas de litio) y corrosión.",
    },
    {
      domain: "Crecimiento de cristales",
      description:
        "La formación de copos de nieve, la escarcha en las ventanas y las dendritas minerales en las rocas exhiben todas leyes de escalado de DLA.",
    },
    {
      domain: "Biología",
      description:
        "Los frentes de colonias bacterianas en placas de agar, los conos de crecimiento neuronal y la frontera de algunos tumores siguen reglas tipo DLA.",
    },
    {
      domain: "Física de los rayos",
      description:
        "La ramificación de los rayos y los patrones de ruptura dieléctrica se modelan bien con DLA.",
    },
  ],
  langton: [
    {
      domain: "Vida artificial",
      description:
        "La hormiga de Langton es un ejemplo fundacional del campo de la vida artificial que él ayudó a fundar en el Santa Fe Institute.",
    },
    {
      domain: "Informática teórica",
      description:
        "Se usa como ejemplo mínimo de computación universal en máquinas de Turing 2D; aún se cita en artículos fundacionales de complejidad.",
    },
    {
      domain: "Docencia",
      description:
        "Ejemplo introductorio favorito en cursos de autómatas celulares: la fase «autopista» es uno de los fenómenos emergentes más accesibles de la informática.",
    },
  ],
  pascalmod: [
    {
      domain: "Teoría de números",
      description:
        "El teorema de Lucas (1878) da pie directamente a algoritmos eficientes para coeficientes binomiales módulo primo: en criptografía, combinatoria sobre palabras y programación competitiva.",
    },
    {
      domain: "Teoría de códigos",
      description:
        "Los códigos correctores Reed-Muller y BCH se apoyan en la maquinaria de coeficientes binomiales módulo p: están en los códigos QR, en sondas al espacio profundo (Mariner 9, Voyager) y en la TV digital DVB-T.",
    },
    {
      domain: "Arte visual",
      description:
        "Pascal mod 2 es el origen algebraico del triángulo de Sierpiński: se vende como póster, se teje en alfombras y se usa en instalaciones de galería.",
    },
  ],
  sternbrocot: [
    {
      domain: "Música por ordenador y afinación",
      description:
        "Quienes componen música microtonal usan Stern-Brocot para hallar aproximaciones temperadas a razones de entonación justa: clave para la música xenarmónica.",
    },
    {
      domain: "Diseño de engranajes en robótica",
      description:
        "Las búsquedas de la mejor aproximación racional para relaciones de transmisión recorren el árbol de Stern-Brocot para encontrar reducciones mecánicas eficientes.",
    },
    {
      domain: "Sistemas de calendario",
      description:
        "Las reglas de año bisiesto basadas en fracciones continuas (calendario persa, correcciones gregorianas propuestas) se derivan de las medianas de Stern-Brocot.",
    },
    {
      domain: "Renderizado de imagen",
      description:
        "El muestreo subpíxel y la rasterización moderna de fuentes usan medianas al estilo Stern-Brocot para elegir razones de cobertura de píxel.",
    },
  ],
  ulam: [
    {
      domain: "Teoría pura de números",
      description:
        "Visualizar los primos mediante espirales al estilo de Ulam sigue inspirando nuevas conjeturas sobre densidades de primos polinómicos (Hardy-Littlewood, Sato-Tate).",
    },
    {
      domain: "Docencia",
      description:
        "Exposición habitual en museos de matemáticas y exploración introductoria en cursos de teoría de números.",
    },
    {
      domain: "Arte generativo",
      description:
        "Obras derivadas de la espiral de Ulam aparecen en exposiciones (Roman Verostko, Tristan Perich).",
    },
  ],
  cardioid: [
    {
      domain: "Ingeniería de audio",
      description:
        "Los micrófonos cardioides (los que usa cualquier podcaster o profesional de radiodifusión) deben su nombre al patrón de captación cardioide: son sensibles delante y sordos detrás.",
    },
    {
      domain: "Diseño de antenas",
      description:
        "Algunos patrones de directividad de antenas son cardioides; comunes en VHF marino y equipos de radiogoniometría.",
    },
    {
      domain: "Arquitectura e iluminación",
      description:
        "Los reflectores cardioides se usan en iluminación teatral clásica (PAR cans) para proyectar haces asimétricos.",
    },
    {
      domain: "Conexión con Mandelbrot",
      description:
        "El bulbo principal del conjunto de Mandelbrot es exactamente una cardioide; entender la forma ilumina el diagrama de bifurcación de Mandelbrot.",
    },
  ],
  galton: [
    {
      domain: "Docencia de estadística",
      description:
        "El tablero de Galton es la demostración canónica del teorema central del límite: presente en casi todos los museos de ciencia (Deutsches Museum, Boston Museum of Science, MOSS Toronto).",
    },
    {
      domain: "Quincunce en genética",
      description:
        "Galton construyó el tablero original para hacer visible la estadística hereditaria a un público victoriano; sentó las bases de la biometría y la genética estadística.",
    },
    {
      domain: "Plinko y diseño de juegos",
      description:
        "Los tableros de Galton inspiraron el juego televisivo Plinko y los modernos juegos móviles de pachinko y tragaperras, tanto físicos como digitales.",
    },
    {
      domain: "Análisis de tolerancias industriales",
      description:
        "Los cálculos estadísticos de cadenas de tolerancia en ingeniería mecánica recurren directamente a la lógica del teorema central del límite que el tablero de Galton visualiza.",
    },
  ],
  magpendulum: [
    {
      domain: "Demostraciones de caos",
      description:
        "El juguete de escritorio «péndulo de tres imanes» es la demostración física más popular de las cuencas de atracción fractales: lo venden ThinkGeek, Nikola Labs y multitud de tiendas de regalos científicos.",
    },
    {
      domain: "Investigación en levitación magnética",
      description:
        "La dinámica de los péndulos de imán permanente está detrás de los trenes maglev, los rodamientos magnéticos y los amortiguadores magnetorreológicos.",
    },
    {
      domain: "Docencia",
      description:
        "Demostración estándar de dinámica no lineal en física de grado; sirve para enseñar espacio de fases, disipación y sensibilidad al estado final.",
    },
  ],
  godel: [
    {
      domain: "Fundamentos de la matemática",
      description:
        "Gödel puso fin al programa de Hilbert de mecanizar las matemáticas y transformó lo que el gremio matemático cree demostrable en principio.",
    },
    {
      domain: "Informática",
      description:
        "La indefinibilidad de la verdad de Tarski, el problema de la parada de Turing y el teorema de Rice son descendientes directos: presentes en todo curso de grado de lógica y computabilidad.",
    },
    {
      domain: "Filosofía de la mente",
      description:
        "El argumento de Penrose de que la mente humana no es puramente algorítmica (La nueva mente del emperador, 1989) se apoya mucho en Gödel: polémico, pero influyente.",
    },
    {
      domain: "Software verificado",
      description:
        "Los asistentes modernos de demostración (Coq, Lean, Isabelle) se topan a diario con los límites de Gödel; toda su utilidad reside en formalizar lo demostrable dentro de un sistema explícito.",
    },
  ],
  halting: [
    {
      domain: "Compiladores y análisis estático",
      description:
        "Los analizadores estáticos modernos (Coverity, Infer, el borrow checker de Rust) tienen que renunciar a la precisión perfecta porque las propiedades no triviales de los programas son indecidibles: consecuencia directa del problema de la parada (teorema de Rice).",
    },
    {
      domain: "Antivirus",
      description:
        "Por qué ningún antivirus atrapa todo el malware: detectar perfectamente los programas hostiles resolvería una variante del problema de la parada.",
    },
    {
      domain: "Nubes de cómputo",
      description:
        "Los autoescaladores en la nube nunca pueden garantizar que «este trabajo del usuario terminará»: imponen tiempos límite porque decidir la parada es imposible.",
    },
    {
      domain: "Docencia",
      description:
        "La introducción canónica a la indecidibilidad en todo curso de teoría de la computación del planeta.",
    },
  ],
  pvsnp: [
    {
      domain: "Criptografía",
      description:
        "Si P = NP, RSA, AES, todo el tráfico de blockchain y de TLS quedaría roto de la noche a la mañana: todo secreto digital moderno depende de que P ≠ NP sea efectivamente cierto.",
    },
    {
      domain: "Optimización",
      description:
        "La logística (rutas de UPS), el diseño de chips (place-and-route) y la búsqueda de hiperparámetros en aprendizaje automático abordan problemas NP-difíciles con heurísticas porque las soluciones exactas son intratables.",
    },
    {
      domain: "IA y solvers SAT",
      description:
        "Los solvers SAT/SMT modernos (Z3, MiniSat) resuelven habitualmente instancias NP-difíciles con millones de variables gracias a heurísticas ingeniosas, aunque la complejidad en el peor caso sea exponencial.",
    },
    {
      domain: "Bioinformática",
      description:
        "El plegamiento de proteínas, el ensamblaje de genomas y la reconstrucción de árboles filogenéticos son todos NP-difíciles: empujan al campo a inventar algoritmos de aproximación y métodos de IA (AlphaFold).",
    },
    {
      domain: "Premio abierto",
      description:
        "Uno de los siete problemas del milenio del Clay, con un premio de 1.000.000 de dólares por demostración o refutación.",
    },
  ],
  rsa: [
    {
      domain: "TLS / HTTPS",
      description:
        "Cada candado de tu navegador implica RSA o su primo en curva elíptica (ECDSA) en el apretón de manos inicial: miles de millones de veces por segundo.",
    },
    {
      domain: "Firmas digitales",
      description:
        "La App Store de Apple, Google Play y Microsoft Update firman cada lanzamiento con criptografía de clave pública al estilo RSA; si se falsificara, el malware se propagaría sin freno.",
    },
    {
      domain: "Banca y blockchain",
      description:
        "Los mensajes SWIFT, las transacciones con chip y la mayoría de las carteras blockchain dependen de hipótesis de dureza de factorización o de logaritmo discreto, equivalentes a RSA.",
    },
    {
      domain: "Documentos de identidad",
      description:
        "Los pasaportes modernos (ICAO 9303) contienen datos biométricos firmados con RSA; el control de fronteras verifica la firma contra las CA nacionales.",
    },
    {
      domain: "Pánico postcuántico",
      description:
        "El algoritmo de Shor rompe RSA en un ordenador cuántico suficientemente grande; el NIST está estandarizando sustitutos postcuánticos (Kyber, Dilithium).",
    },
  ],
  mobius: [
    {
      domain: "Cintas transportadoras industriales",
      description:
        "Las correas de transmisión en forma de banda de Möbius se desgastan de modo uniforme por ambas «caras» (¡solo hay una!): usadas en viejas imprentas, cintas modernas de grabación y algunos sistemas de cinta VHS.",
    },
    {
      domain: "Ingeniería mecánica",
      description:
        "Se han patentado engranajes de Möbius y resistencias con forma de Möbius para reducir a la mitad el desgaste y la inductancia, respectivamente.",
    },
    {
      domain: "Investigación en topología",
      description:
        "La banda de Möbius es la superficie no orientable más simple: puerta de entrada a un vasto campo que clasifica todas las superficies, usado en cosmología y teoría de cuerdas.",
    },
    {
      domain: "Arte y arquitectura",
      description:
        "La Cinta sin fin de Max Bill, el triángulo del símbolo de reciclaje y arquitectos desde México hasta Astaná usan la topología de Möbius en instalaciones llamativas.",
    },
    {
      domain: "Química",
      description:
        "Las moléculas aromáticas de Möbius (Heilbronner 1964; sintetizadas por primera vez en 2003) tienen un semitwist de π en sus electrones y muestran propiedades electrónicas que ningún anillo plano puede tener.",
    },
  ],
  eulerchar: [
    {
      domain: "Gráficos por ordenador",
      description:
        "La validación de mallas (Blender, Maya) comprueba V−A+C frente al χ esperado para detectar agujeros o geometría duplicada antes de la impresión 3D.",
    },
    {
      domain: "Topología de datos",
      description:
        "Los pipelines de homología persistente usan características de Euler para resumir la forma de nubes de puntos de alta dimensión: se aplican en genómica, redes de sensores y cosmología.",
    },
    {
      domain: "Arquitectura",
      description:
        "Las cúpulas geodésicas de Buckminster Fuller (Spaceship Earth de Epcot, Biosphère de Montreal) se diseñan de modo que V−A+C=2 fuerza exactamente 12 pentágonos entre los hexágonos.",
    },
    {
      domain: "Diseño del balón de fútbol",
      description:
        "El clásico balón con forma de icosaedro truncado tiene 12 pentágonos y 20 hexágonos; la fórmula de Euler explica por qué son exactamente 12, ni uno menos.",
    },
    {
      domain: "Física de partículas",
      description:
        "El teorema del índice de Atiyah-Singer, fundamental en la teoría gauge moderna, generaliza la fórmula de Euler y conecta la topología con las ecuaciones diferenciales.",
    },
  ],
  konigsberg: [
    {
      domain: "Nacimiento de la teoría de grafos",
      description:
        "Königsberg lanzó todo el campo: hoy la teoría de grafos subyace al PageRank de Google, al análisis de redes sociales, al trazado de chips y a la planificación de rutas.",
    },
    {
      domain: "Secuenciación de ADN",
      description:
        "Los algoritmos de camino euleriano inspirados en Königsberg son los caballos de tiro del ensamblaje moderno de genomas (Pevzner y Tang, 2001; usados en SPAdes, Velvet, megahit).",
    },
    {
      domain: "Optimización de rutas",
      description:
        "Cartería, camiones de basura y quitanieves resuelven el problema del cartero chino: descendiente directo de los puentes de Königsberg.",
    },
    {
      domain: "Turismo",
      description:
        "Kaliningrado (la actual Königsberg) explota turísticamente los puentes; el público intenta el paseo aunque solo cinco de los siete originales sobrevivieron a la Segunda Guerra Mundial.",
    },
  ],
  fourcolor: [
    {
      domain: "Diseño de mapas",
      description:
        "Cartografía y SIG aplican de hecho algoritmos de coloreado a cuatro colores en mapas políticos, atlas por países y visualización del tiempo.",
    },
    {
      domain: "Redes móviles",
      description:
        "La asignación de frecuencias entre torres de telefonía móvil se reduce a coloreado de grafos: el teorema de los cuatro colores marca el caso límite para ciertas disposiciones planas.",
    },
    {
      domain: "Planificación de horarios",
      description:
        "Los calendarios de exámenes universitarios, la asignación de salas de congresos y los calendarios deportivos son todos problemas de coloreado de grafos; las variantes planas heredan la cota de los cuatro colores.",
    },
    {
      domain: "Matemática verificada por ordenador",
      description:
        "Junto con la conjetura de Kepler, el teorema de los cuatro colores fue un hito de la demostración asistida por ordenador: la cultura de los asistentes de prueba (Coq, Lean) reclama su legitimidad de aquí.",
    },
  ],
  smallworld: [
    {
      domain: "Redes sociales",
      description:
        "La función de «contactos de segundo grado» de LinkedIn, las cascadas de retuits de Twitter y la sugerencia de «personas que quizá conozcas» de Facebook explotan la estructura de mundo pequeño para encontrar relevancia.",
    },
    {
      domain: "Modelos epidémicos",
      description:
        "La modelización de la propagación de COVID-19, las apps de rastreo de contactos y las estrategias de vacunación usan modelos de red de mundo pequeño para predecir la dinámica de brotes.",
    },
    {
      domain: "Investigación cerebral",
      description:
        "Los estudios de resonancia magnética funcional muestran que el conectoma humano es una red de mundo pequeño: el coeficiente de mundo pequeño es hoy un biomarcador estándar en la investigación sobre Alzheimer y esquizofrenia.",
    },
    {
      domain: "Enrutamiento en Internet",
      description:
        "El grafo de sistemas autónomos de Internet tiene propiedades de mundo pequeño; BGP y los CDN modernos (Cloudflare, Fastly) aprovechan las distancias cortas en saltos.",
    },
    {
      domain: "Six Degrees of Kevin Bacon",
      description:
        "El juego cinematográfico de 1994 y la web del número de Bacon son artefactos populares de la teoría del mundo pequeño; quienes hacen matemáticas compiten por números de Erdős bajos.",
    },
  ],
  diffusion: [
    {
      domain: "Generación de imágenes",
      description:
        "Stable Diffusion, Midjourney, DALL·E 3 e Imagen son modelos de difusión latente. Escribe un prompt y el modelo recorre ruido gaussiano hasta una imagen coherente con el texto.",
    },
    {
      domain: "Generación de vídeo",
      description:
        "Sora, Veo y Runway llevan la misma matemática de difusión a tres dimensiones (alto × ancho × tiempo) para que el denoiser aprenda coherencia espacio-temporal junto con el aspecto.",
    },
    {
      domain: "Diseño de fármacos y proteínas",
      description:
        "RFdiffusion (laboratorio Baker) y Chroma generan nuevos esqueletos proteicos eliminando ruido sobre coordenadas 3D en vez de píxeles; candidatos publicados han sido sintetizados y se pliegan correctamente.",
    },
    {
      domain: "Audio y habla",
      description:
        "AudioLDM, Riffusion y la línea de síntesis vocal ElevenLabs/Vall-E usan difusión 1D sobre formas de onda o espectrogramas para generar música y voces naturales a partir de texto.",
    },
    {
      domain: "Física y termodinámica",
      description:
        "El proceso directo es literalmente dinámica de Langevin: el calendario de ruido refleja un sistema relajándose hacia el equilibrio térmico. El artículo original de Sohl-Dickstein (2015) se planteó como termodinámica de no equilibrio.",
    },
  ],
  riemann: [
    {
      domain: "Teorema de los números primos",
      description:
        "El término de error en el recuento de primos por debajo de N está controlado por los ceros de ζ; la hipótesis de Riemann equivale a la cota más fina posible sobre cuán irregularmente se distribuyen los primos.",
    },
    {
      domain: "Criptografía",
      description:
        "RSA, la criptografía de curva elíptica y la dureza de la factorización dependen de hipótesis sobre la distribución de los primos; enunciados RH-equivalentes alimentan las mejores cotas conocidas sobre la seguridad criptográfica.",
    },
    {
      domain: "Caos cuántico",
      description:
        "La estadística de los espaciados entre ceros de zeta coincide con la estadística de los autovalores de matrices hermíticas aleatorias, las mismas con que se modelan los niveles de energía de núcleos pesados. La conjetura de Montgomery-Dyson (1972) es una de las pasarelas más sorprendentes de la matemática.",
    },
    {
      domain: "Numéricos verificados por ordenador",
      description:
        "Se ha comprobado que los primeros 10^13 ceros no triviales están sobre la línea crítica (Xavier Gourdon, 2004 y posteriores). Ninguna campaña de verificación ha encontrado un contraejemplo a RH.",
    },
    {
      domain: "Divulgación y prestigio de problemas abiertos",
      description:
        "Riemann es el problema sin resolver más famoso fuera de Fermat: un Premio Clay del Milenio (1 M$), apariciones recurrentes en la ficción (A Beautiful Mind, La música de los primos) y un goteo constante de «pruebas» que no sobreviven al peer review.",
    },
  ],
  backprop: [
    {
      domain: "Aprendizaje profundo",
      description:
        "Toda red neuronal moderna (clasificadores de imágenes, modelos de lenguaje, recomendadores) se entrena por retropropagación. PyTorch y JAX la implementan como su núcleo de diferenciación (autograd).",
    },
    {
      domain: "Visión por computador",
      description:
        "Las redes convolucionales para imagen médica, conducción autónoma e identificación biométrica aprenden sus núcleos de filtro directamente de datos etiquetados con backprop; los gradientes fluyen hacia atrás por convoluciones y pooling.",
    },
    {
      domain: "Modelos de lenguaje",
      description:
        "GPT, Claude, Llama y cualquier transformer se entrenan retropropagando la entropía cruzada a través de billones de parámetros. El único algoritmo que escala de una neurona a un billón.",
    },
    {
      domain: "Robótica y control",
      description:
        "Los métodos de gradiente de política en aprendizaje por refuerzo usan backprop para actualizar controladores neuronales a partir de señales de recompensa; los robots modernos de marcha bípeda y manipulación diestra lo usan.",
    },
    {
      domain: "Problemas inversos en ciencia",
      description:
        "Los físicos invierten experimentos montando el modelo directo en PyTorch/JAX y retropropagando a través de él, empleado en diseño de proteínas (AlphaFold), renderizado diferenciable y diseño experimental basado en gradientes.",
    },
  ],
};
