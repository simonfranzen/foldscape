import type { StoriesDict } from "./stories";

export const es: StoriesDict = {
  sectionLabels: {
    cathedral: "Catedral",
    atelier: "Taller",
    resonance: "Resonancia",
    story: "Historia",
    explorer: "Explorador",
    sandbox: "Espacio de pruebas",
    sound: "Sonido",
  },
  pages: {
    mandelbrot: {
      pretitle: "Tema II · Caos",
      title: "El conjunto de Mandelbrot",
      tagline: "Eleva al cuadrado y suma. Para siempre.",
      intro:
        "Uno de los objetos más fotografiados de la matemática es la visualización de una regla absurdamente simple. Abajo: cuál es la regla, qué estamos mirando en realidad y un botón directo al Explorador para cuando quieras volar.",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · La regla",
          title: "Elige un número complejo y, luego, itera",
          body: "Elige cualquier número complejo c. Empieza una sucesión en z₀ = 0 y aplica una y otra vez zₙ₊₁ = zₙ² + c. Esa es toda la regla. Después hacemos una única pregunta de sí o no: ¿la sucesión permanece acotada, o termina escapando al infinito? El conjunto de valores de c para los que la sucesión permanece acotada es el conjunto de Mandelbrot. Todo lo demás, incluida la famosa imagen, no es más que una respuesta colorida a esa pregunta.",
        },
        {
          pretitle: "Paso dos · Observar la órbita",
          title: "Tres puntos, tres destinos",
          body: "Ayuda ver la sucesión en acción. Para un c en lo profundo del conjunto, la órbita se cierra sobre un pequeño bucle y no lo abandona nunca. Para un c justo fuera, la órbita se aleja y explota en unos pocos pasos. Para un c sobre la frontera, la órbita baila eternamente, sin asentarse y sin escapar. Los tres paneles animados de abajo muestran esos tres regímenes en paralelo.",
        },
        {
          pretitle: "Paso tres · Por qué la imagen es infinita",
          title: "La frontera nunca se simplifica",
          body: "En cuanto coloreas cada c según la rapidez con que su órbita escapa, la frontera se enciende. Lo asombroso, demostrado por Tan Lei y otros, es que la frontera es autosemejante en un sentido profundo: dondequiera que hagas zoom encontrarás nuevas copias minúsculas de la forma entera, rodeadas de filigrana que nunca se repite. Por eso el Explorador llega hasta un zoom de 10¹⁰: realmente hay algo nuevo a cada escala.",
        },
        {
          pretitle: "Paso cuatro · Los puntos fijos",
          title: "Donde se esconde la matemática",
          body: "Dentro de la gran cardioide central, la iteración converge a un único punto fijo. Dentro de cada disco redondo pegado a ella converge a un 2-ciclo, luego a un 4-ciclo, luego a 8: la misma cascada de duplicación de período que la del mapa logístico. El conjunto de Mandelbrot es, en un sentido preciso, un mapa de dónde la historia logística es tranquila y dónde se vuelve caótica. Dos famosos sistemas caóticos, una sola imagen.",
        },
      ],
    },
    life: {
      pretitle: "Tema III · Computación",
      title: "El Juego de la Vida de Conway",
      tagline: "Cuatro reglas. Y siguen universos.",
      intro:
        "Martin Gardner presentó las reglas de Conway en su columna de Scientific American de octubre de 1970. Dos páginas de revista, cuatro líneas de regla, y una comunidad de matemáticos ha pasado cincuenta años descubriendo lo que ya estaba dentro. El Espacio de pruebas te deja dibujar y ejecutar cualquier patrón, pero primero: las cuatro reglas en acción.",
      ctaInteractive: "→ Abrir el Espacio de pruebas",
      sections: [
        {
          pretitle: "Paso uno · Las reglas",
          title: "Nacimiento, supervivencia, muerte, y nada más",
          body: "La cuadrícula es infinita, cada célula está viva o muerta, y cada una observa a sus ocho vecinas. Si una célula muerta se encuentra rodeada por exactamente tres vecinas vivas, se enciende; si una célula viva ya cuenta con dos o tres vecinas vivas, pasa entera al siguiente paso. Cualquier otro caso (muy pocas vecinas, demasiadas, ninguna) la mata. Las cuatro demos animadas de abajo muestran cómo cada regla se dispara en una cuadrícula de cinco por cinco.",
        },
        {
          pretitle: "Paso dos · De las reglas al movimiento",
          title: "El Planeador camina",
          body: "Un patrón de cinco células, el Planeador, es el objeto en movimiento más pequeño de Life. Mira cómo avanza. Tras cuatro generaciones ha vuelto a su forma original, pero desplazado una célula en diagonal. Así funciona el movimiento en un mundo que no tiene noción de movimiento: una forma que, tras unas cuantas aplicaciones de las reglas, se iguala a sí misma en otro sitio.",
        },
        {
          pretitle: "Paso tres · Del movimiento a la computación",
          title: "Los planeadores transportan información",
          body: "Si un planeador se mueve, puede apuntarse. Si puede apuntarse, puede colisionar con otros planeadores. A partir de las colisiones se construyen Y, O, NO, y de ahí, cualquier circuito booleano. Se han construido máquinas de Turing, simuladores del propio Game of Life e incluso computadoras programables completas únicamente a base de planeadores cuidadosamente dispuestos. El Espacio de pruebas incluye el preajuste del Cañón de Planeadores de Gosper: un patrón que dispara un planeador cada treinta generaciones, para siempre.",
        },
        {
          pretitle: "Paso cuatro · Lo que esto nos enseña",
          title: "La complejidad no necesita reglas complejas",
          body: "La afirmación más profunda es filosófica. Life muestra que una estructura sofisticada (movimiento, replicación, computación, incluso conciencia, si crees las versiones fuertes) puede caber en una regla lo bastante pequeña para escribirla en una postal. Es la misma lección que ofrece NAND para la lógica y la Regla 110 para los autómatas celulares. Un primitivo pequeño, aplicado con disciplina, basta.",
        },
      ],
    },
    nand: {
      pretitle: "Tema · Lógica",
      title: "La barra de Sheffer",
      tagline: "Una sola puerta basta para toda la lógica digital.",
      intro:
        "La puerta NAND es el hardware más simple que puedes tener en la cabeza. El Constructor te deja alternar entre puertas y ver cómo su esqueleto de NAND se actualiza en tiempo real.",
      ctaInteractive: "→ Abrir el Constructor",
      sections: [
        {
          pretitle: "Paso uno · La puerta",
          title: "Cuatro líneas, fijadas en 1913",
          body: "La barra de Henry Sheffer (a ↑ b) es la negación del AND. Devuelve 1 salvo cuando ambas entradas son 1. El artículo de Sheffer de 1913 demostró que este único operador (junto con constantes y variables) puede expresar cualquier proposición de la lógica booleana clásica. Charles Sanders Peirce había anotado discretamente el mismo hecho en un manuscrito inédito treinta años antes; ambos llegaron al resultado de forma independiente.",
        },
        {
          pretitle: "Paso dos · Construir todo lo demás",
          title: "La misma piedra, muchas formas",
          body: "El truco es la composición. Realimenta la salida de un NAND a otro NAND, conectando a veces una copia de una entrada consigo misma, y las cuatro puertas clásicas aparecen casi enseguida. NOT es un NAND. AND son dos. OR son tres. XOR son cuatro. Cualquier otra expresión booleana puede ensamblarse a partir de esas.",
        },
        {
          pretitle: "Paso tres · Por qué los chips lo aprovechan",
          title: "Un mar de NAND en el silicio",
          body: "Los transistores CMOS implementan NAND con cuatro transistores, menos que AND u OR. Como toda expresión booleana se reduce a NANDs, los diseñadores de chips suelen sintetizar circuitos enteros con nada más: una fila de celdas NAND idénticas, conectadas en sumadores, multiplexores, memoria y, al final, una CPU. Cualquier computador moderno es, físicamente, la barra de Sheffer iterada unos cuantos miles de millones de veces.",
        },
        {
          pretitle: "Paso cuatro · El otro lado",
          title: "NAND ganó el chip, NOR ganó la Luna",
          body: "NOR (¬(a ∨ b)) es la otra puerta única funcionalmente completa. El Apollo Guidance Computer que llevó humanos a la Luna estaba construido íntegramente con puertas NOR. NAND ganó la carrera del chip de consumo; NOR ganó la Luna. Dos maneras de construir un universo: elige tu bando.",
        },
      ],
    },
    iota: {
      pretitle: "Tema · Computación",
      title: "El combinador Iota",
      tagline: "Un símbolo, Turing-completo.",
      intro:
        "Iota es la base de un solo combinador más simple que se conoce: una única regla de reescritura de la que se sigue toda función computable. El Reductor lee cualquier expresión SKI o Iota y la reescribe, paso a paso, hasta su forma normal.",
      ctaInteractive: "→ Abrir el Reductor",
      sections: [
        {
          pretitle: "Paso uno · Lógica combinatoria",
          title: "Dos letras que lo computan todo",
          body: "En la década de 1920 Moses Schönfinkel y Haskell Curry demostraron que toda la computación podía construirse con dos reglas minúsculas. Llámalas S y K. Toman otras cosas como entrada y las reordenan: sin variables. Juntas forman el cálculo combinatorio SKI, que es demostrablemente tan potente como cualquier cálculo lambda, cualquier lenguaje de programación, cualquier máquina de Turing.",
        },
        {
          pretitle: "Paso dos · Un solo símbolo",
          title: "El Iota de Chris Barker",
          body: "En 2001, Chris Barker encontró un único combinador que contiene tanto S como K. Lo llamó Iota (ι, ℩) y lo definió como ι x = x S K. A partir de esa única línea, S y K pueden re-derivarse. Aplica Iota a Iota en un patrón concreto y sale S. Otro patrón da K. Con nada más que el símbolo ι y paréntesis, cualquier función computable puede expresarse.",
        },
        {
          pretitle: "Paso tres · La forma de una demostración",
          title: "Universalidad en un único símbolo",
          body: "El argumento es breve. La definición de Iota da x S K cuando se aplica a x. Elige x con astucia (Iota de nuevo, aplicado a Iota, aplicado a Iota) y el desarrollo va pelando capas hasta dejar solo K. Otro patrón distinto deja solo S. Como S y K juntos son Turing-completos (Schönfinkel, 1924) e Iota produce ambos, Iota por sí solo también debe serlo.",
        },
        {
          pretitle: "Paso cuatro · Por qué importa",
          title: "Un recibo filosófico",
          body: "Iota no produce programas rápidos ni legibles: produce demostraciones de existencia. Cualquier algoritmo que pueda escribirse en cualquier lenguaje puede codificarse como una expresión Iota. El Reductor de la sala de al lado te permite teclear una expresión y verla reescribirse, paso a paso, hasta su forma normal (cuando existe). Es la computación en su forma más pelada: un único símbolo, una única regla, toda la matemática.",
        },
      ],
    },
    rule110: {
      pretitle: "Tema · Computación",
      title: "Regla 110",
      tagline: "Una regla de ocho bits, demostrablemente universal.",
      intro:
        "Un byte de regla, aplicado a una fila de bits, basta para codificar cualquier computación. El Simulador te deja cambiar la regla, la semilla y la velocidad en vivo.",
      ctaInteractive: "→ Abrir el Simulador",
      sections: [
        {
          pretitle: "Paso uno · El planteamiento",
          title: "Una fila de células, una regla, repetir",
          body: "Un autómata celular elemental corre sobre una fila de células, cada una negra o blanca. La siguiente generación se dibuja debajo: cada célula se mira a sí misma y a sus dos vecinas inmediatas (tres células) y decide su color según una regla fija. Ocho patrones posibles de vecindad; para cada uno, una respuesta de un solo bit. Ocho bits = un byte = una de 256 reglas posibles. Stephen Wolfram las numeró del 0 al 255 en binario.",
        },
        {
          pretitle: "Paso dos · Leer la regla 110",
          title: "Ocho patrones, un byte",
          body: "Escribe los ocho patrones de tres células en orden binario descendente: 111, 110, 101, …, 000. Debajo de cada patrón anota el valor de la siguiente generación para la célula central. Lee la fila de respuestas como un solo número binario: para la regla 110 sale 01101110, que es 110 en decimal. La regla es justamente ese byte.",
        },
        {
          pretitle: "Paso tres · Un píxel hace nacer un universo",
          title: "Empieza con un único punto",
          body: "Siembra la fila superior con una sola célula negra, todo lo demás blanco. Aplica la regla; dibuja la siguiente generación debajo. Repite durante unos cientos de filas. Con la regla 110 el resultado no es ni el aburrido todo-negro/todo-blanco de reglas como la 0 o la 255, ni el simple Sierpiński de la regla 90: es un tráfico permanente y en movimiento de planeadores triangulares sobre un fondo rayado, apilado en algo que de verdad nunca se asienta.",
        },
        {
          pretitle: "Paso cuatro · La demostración de Cook",
          title: "Es, demostrablemente, una computadora",
          body: "A finales de los noventa, Matthew Cook mostró cómo disponer patrones de planeadores concretos en la regla 110 para que sus colisiones funcionaran como puertas lógicas, y luego cómo ensamblar un sistema de etiquetas cíclico, que ya es Turing-completo. La demostración es intrincada, pero la consecuencia es limpia: esta regla de ocho bits, aplicada a una fila de bits, es universal. Cualquier cómputo que puedas hacer, puedes hacerlo con la regla 110.",
        },
      ],
    },
    logistic: {
      pretitle: "Tema · Caos",
      title: "El mapa logístico",
      tagline: "Una fórmula inocente donde el orden cae al caos.",
      intro:
        "Un modelo de bolsillo para la población del año que viene que, con girar un solo dial, se convierte en el trozo de caos más estudiado de la matemática. El Explorador te deja girar ese dial en tiempo real.",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · La fórmula",
          title: "Una fórmula para la población de mañana",
          body: "La ecuación logística de 1845 de Pierre-François Verhulst, muestreada en tiempo discreto, da el mapa xₙ₊₁ = r · xₙ · (1 − xₙ). Lee x como una fracción de la capacidad de carga, entre 0 y 1; r como la tasa de crecimiento. El término (1 − x) es el freno: demasiados individuos hacen pasar hambre a la siguiente generación. Con 0 ≤ r ≤ 4, la iteración permanece acotada.",
        },
        {
          pretitle: "Paso dos · De la paz al caos",
          title: "Duplicar, duplicar, desaparecer",
          body: "Para r por debajo de 1 toda población se extingue. De 1 a 3 se asienta en un único punto fijo, una población estable. En r = 3 el punto fijo pierde la estabilidad y se desdobla en un 2-ciclo: este año arriba, el próximo abajo. En r ≈ 3,449 el 2-ciclo pasa a 4-ciclo, en r ≈ 3,544 a 8-ciclo, y las duplicaciones se acumulan cada vez más rápido hasta que, en r ≈ 3,56995, el sistema cae por fin al caos.",
        },
        {
          pretitle: "Paso tres · La constante universal de Feigenbaum",
          title: "Un número que viaja entre sistemas",
          body: "Mide la razón entre las longitudes de dos intervalos sucesivos de duplicación. El número que sale es δ ≈ 4,66920…, la constante de Mitchell Feigenbaum. Lo asombroso es que la misma constante aparece en sistemas totalmente sin relación: el mapa de Hénon, el oscilador de Duffing, incluso experimentos de convección de fluidos. La duplicación de período es una ruta universal al caos, y δ es su huella dactilar.",
        },
        {
          pretitle: "Paso cuatro · Islas de orden",
          title: "Dónde se esconde la calma dentro del caos",
          body: "Dentro del régimen caótico, el sistema vuelve de pronto a un 3-ciclo estable en r ≈ 1 + √8 ≈ 3,8284. Desde allí vuelve a duplicarse (periodo 6, 12, 24) y reentra en el caos. El teorema de Li-Yorke deja la moraleja en términos rigurosos: 'periodo tres implica caos'. El artículo de Robert May de 1976, 'Simple mathematical models with very complicated dynamics', puso la historia entera delante de los biólogos. No se ha ido desde entonces.",
        },
      ],
    },
    lorenz: {
      pretitle: "Tema · Caos",
      title: "El atractor de Lorenz",
      tagline: "Tres líneas de código, una mariposa.",
      intro:
        "Un modelo de juguete de la atmósfera que inventó por accidente la teoría del caos. El Explorador integra las ecuaciones en vivo y te deja mirar cómo la trayectoria se niega a repetirse.",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · Una atmósfera de juguete",
          title: "Lorenz, 1963",
          body: "Edward Lorenz, meteorólogo del MIT, intentaba simular la convección: aire calentado por abajo y enfriado por arriba. Margaret Hamilton había programado las corridas meteorológicas anteriores; Ellen Fetter realizó los cálculos tras el modelo de tres ecuaciones. Redujo el problema a tres variables y tres ecuaciones. El artículo de 1963, 'Deterministic Nonperiodic Flow', argumentaba que incluso esta simplificación drástica podía comportarse de forma imprevisible. El artículo quedó prácticamente sin leer durante una década.",
        },
        {
          pretitle: "Paso dos · Las tres ecuaciones",
          title: "Tres líneas acopladas",
          body: "dx/dt = σ(y − x). dy/dt = x(ρ − z) − y. dz/dt = xy − βz. σ es el número de Prandtl, ρ el número de Rayleigh, β la razón de aspecto geométrica. Los valores caóticos famosos son σ = 10, ρ = 28, β = 8/3, fijados por el propio Lorenz. Cambia ρ y el sistema recorre un largo catálogo de comportamientos (puntos fijos, órbitas periódicas, caos transitorio) antes de llegar a la mariposa canónica.",
        },
        {
          pretitle: "Paso tres · La mariposa",
          title: "Un atractor en 3D",
          body: "Integra hacia delante en el tiempo y la trayectoria gira alrededor de dos equilibrios inestables, saltando entre ellos en una secuencia que nunca se repite. La forma, en tres dimensiones, se parece a las alas de una mariposa, de ahí el nombre. El atractor no es una curva ni una superficie; su dimensión de Hausdorff ronda 2,06. Es un atractor extraño: denso en sí mismo, nunca cerrado, fractal a cualquier escala.",
        },
        {
          pretitle: "Paso cuatro · Dependencia sensible",
          title: "Por qué las previsiones del tiempo tienen un horizonte",
          body: "Toma dos puntos de partida que difieren en una parte por cien mil. Tras un breve lapso, las dos trayectorias están totalmente descorrelacionadas. Lorenz formalizó esto como la dependencia sensible a las condiciones iniciales; el exponente de Lyapunov dominante es positivo. En una conferencia de 1972 preguntó si 'el aleteo de una mariposa en Brasil podría desencadenar un tornado en Texas' y entregó la metáfora que definió el campo. El motivo por el que las previsiones del tiempo decaen tras unas dos semanas es ese mismo exponente, en la atmósfera real.",
        },
      ],
    },
    fourier: {
      pretitle: "Tema · Análisis",
      title: "La transformada de Fourier",
      tagline: "Toda señal es una suma de ondas sinusoidales.",
      intro:
        "Uno de los hechos individuales más profundos de la matemática, y el motor silencioso de MP3, JPEG, Wi-Fi y RMN. El Explorador te deja añadir armónicos uno a uno y ver cómo una onda cuadrada aparece a partir de senos puros.",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · La afirmación de Fourier",
          title: "Conducción del calor, 1822",
          body: "Joseph Fourier publicó su 'Teoría Analítica del Calor' en 1822. Para resolver la ecuación del calor lanzó una afirmación que sonaba escandalosa: cualquier función, continua o con saltos, puede escribirse como una suma de senos y cosenos puros. Los matemáticos de su tiempo no le creyeron. Hizo falta medio siglo de refinamientos (Dirichlet, Riemann, Lebesgue) para que la afirmación se asentara como teorema.",
        },
        {
          pretitle: "Paso dos · La receta",
          title: "Suma de tonos puros",
          body: "Para una función periódica: una serie de Fourier, una suma sobre frecuencias discretas. Para una función integrable cualquiera: una transformada de Fourier f̂(ξ) = ∫ f(t) e^(−2πi ξ t) dt, un espectro continuo. Ambas dicen lo mismo de modos distintos: una señal en el tiempo, por complicada que sea, se descompone en oscilaciones puras. Un acorde se vuelve sus notas. Una fotografía se vuelve sus rayas.",
        },
        {
          pretitle: "Paso tres · Por qué funciona tu móvil",
          title: "Escondida dentro de MP3, JPEG, RMN, Wi-Fi",
          body: "Identifica qué frecuencias importan; tira el resto; comprime. MP3 conserva las bandas audibles y descarta lo que el oído no oye. JPEG divide una imagen en bloques de 8×8 y conserva las frecuencias espaciales dominantes. Las máquinas de RMN miden físicamente muestras en el espacio de frecuencias y aplican la transformada de Fourier inversa para volver a la anatomía. El Wi-Fi y el 5G usan OFDM, repartiendo datos en paralelo sobre miles de portadoras. La FFT de Cooley-Tukey (1965) hizo todo esto lo bastante rápido para ser práctico.",
        },
        {
          pretitle: "Paso cuatro · El compromiso de la incertidumbre",
          title: "Más nítido en el tiempo, más borroso en la frecuencia",
          body: "Aprieta una señal en una ventana temporal estrecha y su transformada de Fourier se esparcirá por fuerza sobre muchas frecuencias, y al revés. Esto no es ingeniería; es matemática. La función gaussiana se sienta en el óptimo de ese compromiso: es su propia transformada de Fourier. La misma desigualdad, en física, se convierte en el principio de incertidumbre de Heisenberg. Tiempo y frecuencia son coordenadas duales; no puedes afinar las dos a la vez.",
        },
      ],
    },
    godel: {
      pretitle: "Tema · Paradoja",
      title: "La incompletitud de Gödel",
      tagline: "Las matemáticas nunca estarán completas.",
      intro:
        "Kurt Gödel, Viena, 1931. En cualquier sistema formal consistente lo bastante rico como para expresar la aritmética existen enunciados verdaderos que el sistema mismo no puede demostrar. El Explorador te guía por la numeración de Gödel y por la construcción de la frase autorreferencial G que dice, en aritmética, «no soy demostrable».",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · El sueño de Hilbert",
          title: "Mecanizar todas las matemáticas",
          body: "Principios del siglo XX. Los Principia Mathematica de Whitehead y Russell (1910-1913) intentaron derivar cada teorema de la aritmética desde una sola torre de axiomas lógicos. David Hilbert, primero en su programa de París de 1900 y luego en su empuje formalista de los años veinte, pidió un sistema finito y mecánico desde el cual pudiera demostrarse todo enunciado verdadero y cuya consistencia pudiera demostrarse desde dentro. Una matemática formal completa, consistente y decidible. Cualquiera con papel y paciencia podría, en principio, zanjar cualquier cuestión matemática. Ese era el sueño.",
        },
        {
          pretitle: "Paso dos · Numeración de Gödel",
          title: "Una aritmética que habla de sí misma",
          body: "El primer movimiento de Gödel fue un truco de codificación. Asigna a cada símbolo del lenguaje formal un número: ¬ → 1, ∨ → 2, ∀ → 3, =, +, ·, paréntesis, variables, etcétera. Después codifica una fórmula entera (s₁, s₂, …, sₖ) como el único número natural 2^s₁ · 3^s₂ · 5^s₃ · … usando primos consecutivos. Por la unicidad de la factorización en primos, la codificación es reversible. Las demostraciones, sucesiones de fórmulas, también reciben número. De repente propiedades como «x es una demostración de y» se vuelven predicados aritméticos Prov(x, y) que el sistema formal puede expresar sobre sus propios enunciados.",
        },
        {
          pretitle: "Paso tres · El truco de la diagonal",
          title: "G dice: «G no es demostrable»",
          body: "Usando el lema diagonal, descendiente directo del argumento diagonal de Cantor de 1891, Gödel construyó una sentencia G cuyo número de Gödel es ⌜G⌝ y que es aritméticamente equivalente a ¬∃x Prov(x, ⌜G⌝): «ningún número x es una demostración de la fórmula con número de Gödel ⌜G⌝». En lenguaje llano: G dice «no soy demostrable en este sistema». Ahora la encerrona. Si G es demostrable, el sistema demuestra un enunciado falso y es inconsistente. Si G no es demostrable, entonces lo que G afirma es exactamente cierto, pero el sistema no puede demostrarlo. En ambos casos el sueño de Hilbert de una aritmética completa y consistente se derrumba. El segundo teorema de incompletitud se sigue casi de inmediato: tal sistema no puede demostrar su propia consistencia, porque si pudiera también demostraría G, contradiciendo el primero.",
        },
        {
          pretitle: "Paso cuatro · Hasta dónde llegó",
          title: "Tarski, Turing, Church y todo asistente de demostración posterior",
          body: "El mismo truco diagonal reaparece una y otra vez. Alfred Tarski (1933) demostró que la verdad en aritmética no es definible dentro de la aritmética: indefinibilidad de la verdad. Alan Turing (1936) mostró que el problema de la parada es indecidible diagonalizando sobre las máquinas de Turing. Alonzo Church (1936) demostró que la propia lógica de primer orden es indecidible. Cada resultado es, estructuralmente, un primo del de Gödel: un sistema lo bastante rico como para describirse a sí mismo contiene una pregunta sobre sí mismo que no puede responder. Los asistentes de demostración modernos (Coq, Lean, Isabelle, HOL) operan bajo los límites de Gödel: pueden mecanizar una cantidad enorme de matemáticas, pero no pueden demostrar su propia consistencia, y existen enunciados concretos de teoría de números (el teorema de Goodstein, Paris-Harrington) que son verdaderos y demostrablemente indemostrables en la aritmética de Peano. El sueño se ha ido; el edificio es más grande que nunca.",
        },
      ],
    },
    halting: {
      pretitle: "Tema · Computación",
      title: "El problema de la parada",
      tagline: "Ningún programa puede predecir a todos los demás programas.",
      intro:
        "Alan Turing, 1936. Dado un programa P y una entrada x, ¿podemos siempre decidir si P se detiene con x? Turing dijo que no, y lo demostró con un truco diagonal autorreferencial que ninguna máquina puede esquivar. El Explorador ejecuta unos cuantos programas de juguete sobre una cinta pequeña para que veas cómo algunos terminan, otros corren para siempre y uno, el diagonal D, se retuerce hasta caer en la contradicción que Turing puso por escrito.",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · La pregunta",
          title: "¿Se detiene P con x?",
          body: "Dado el código fuente de un programa P y una entrada x, decide si P termina alguna vez o si corre para siempre. Suena a algo que un analizador suficientemente listo debería siempre poder determinar: al fin y al cabo, los programas son cadenas finitas de símbolos, y una computadora puede simularlos. David Hilbert, en su Entscheidungsproblem de 1928, pedía exactamente ese procedimiento de decisión universal. Hacia mediados de los años treinta, Alonzo Church (vía el λ-cálculo) y Alan Turing (vía lo que hoy llamamos máquinas de Turing) se acercaban a la misma respuesta desde direcciones opuestas.",
        },
        {
          pretitle: "Paso dos · La contradicción de Turing",
          title: "Supón halts(P, x), luego construye D",
          body: "Supón, por contradicción, que existe una función computable total halts(P, x) que devuelve ⊤ cuando P se detiene con la entrada x y ⊥ en caso contrario. Entonces podemos escribir un nuevo programa D(P): calcula halts(P, P); si devuelve ⊤, entra en un bucle infinito; si devuelve ⊥, se detiene inmediatamente. D está permitido: por hipótesis cada uno de sus pasos es computable. Ahora pregunta: ¿qué devuelve halts(D, D)? Si halts(D, D) = ⊤, entonces por la definición de D el programa D entra en bucle con la entrada D, así que D no se detiene con D, contradiciendo ⊤. Si halts(D, D) = ⊥, entonces D se detiene con D, contradiciendo ⊥. Cualquier respuesta rompe la definición, así que no existe tal halts. (Turing 1936, «On Computable Numbers, with an Application to the Entscheidungsproblem».)",
        },
        {
          pretitle: "Paso tres · Diagonalización disfrazada",
          title: "Cantor, Gödel, Turing: el mismo movimiento",
          body: "El mismo truco impulsa la diagonal de Cantor (construir un real que difiera del n-ésimo real listado en el n-ésimo dígito), el primer teorema de incompletitud de Gödel (construir una sentencia que diga «no soy demostrable») y el argumento de la parada de Turing (construir un programa que haga lo contrario de lo que dice el decisor). Cada construcción dispone los candidatos en una lista y lee por la diagonal para forjar un objeto que la lista no puede contener. El problema de la parada fue el primer problema de decisión concreto que se demostró indecidible: el momento en que los límites de la computación se volvieron un teorema.",
        },
        {
          pretitle: "Paso cuatro · Por qué importa hoy",
          title: "El teorema de Rice y las consecuencias prácticas",
          body: "El teorema de Rice (Henry Gordon Rice, 1953) generaliza a Turing: cualquier propiedad semántica no trivial de los programas («¿devuelve alguna vez cero?», «¿tiene fugas de memoria?», «¿es malicioso?») es indecidible. Los analizadores estáticos, por tanto, deben aproximar: o sobre-reportan (falsos positivos) o sub-reportan (errores no detectados), nunca limpios y completos a la vez. Los compiladores tienen tiempos límite al optimizar, negándose a hacer inlining más allá de una heurística. Los motores antivirus no pueden, en general, atrapar todo el malware. Los autoescaladores en la nube no pueden prometer que un trabajo enviado se detendrá; en su lugar limitan el tiempo de CPU. El problema de la parada no es una curiosidad: es el muro contra el que choca, tarde o temprano, todo programa que habla de programas.",
        },
      ],
    },
    pvsnp: {
      pretitle: "Tema · Computación",
      title: "P frente a NP",
      tagline: "La mayor pregunta abierta de las ciencias de la computación.",
      intro:
        "Algunos problemas son fáciles de resolver. Otros son fáciles de comprobar una vez que alguien te da la respuesta. P frente a NP pregunta si esas dos clases son, en secreto, la misma, y un sí haría añicos la criptografía moderna. El Explorador es un pequeño solucionador de 3-SAT que te deja ver por qué la verificación es trivial pero la búsqueda es brutal: introduce una fórmula y sigue al algoritmo DPLL bajando por el árbol de backtracking mientras prueba asignaciones y poda ramas enteras con una sola contradicción.",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · Dos clases de problemas",
          title: "Resolver rápido frente a verificar rápido",
          body: "P es la clase de problemas de decisión que una máquina determinista puede resolver en tiempo polinómico: multiplicar dos números, ordenar una lista, comprobar si un grafo está conectado. NP es la clase en la que, dada una solución candidata, una máquina en tiempo polinómico puede verificar que la respuesta es correcta. No es evidente que sean la misma. El sudoku es el ejemplo de libro: rellenar una cuadrícula 9×9 es genuinamente difícil, pero si un amigo te da una cuadrícula completa puedes confirmar cada fila, columna y caja en un único barrido lineal. La parte difícil es encontrar la solución; la fácil es comprobarla.",
        },
        {
          pretitle: "Paso dos · NP-completitud",
          title: "Cook 1971, Karp 1972, Levin de forma independiente",
          body: "En 1971 Stephen Cook demostró el teorema de Cook-Levin: todo problema en NP se reduce en tiempo polinómico a la satisfacibilidad booleana (SAT). Leonid Levin publicó el mismo resultado de forma independiente en la Unión Soviética. Un año después Richard Karp demostró que 21 problemas clásicos (3-SAT, camino hamiltoniano, clique, suma de subconjuntos, la versión de decisión del problema del viajante) son todos interreducibles en tiempo polinómico. Hoy la lista llega a los miles: sudoku N×N, Tetris, el buscaminas generalizado e incluso modelos reticulares del plegamiento de proteínas pertenecen todos a la misma clase de equivalencia. Resuelve uno eficientemente y los habrás resuelto todos. Las reducciones de Cook-Karp-Levin convirtieron una pregunta sobre un problema en una pregunta sobre todo problema de búsqueda interesante a la vez.",
        },
        {
          pretitle: "Paso tres · ¿Y si P = NP?",
          title: "Cae la criptografía, se dobla la biología, el universo se vuelve aburrido",
          body: "Un algoritmo en tiempo polinómico para 3-SAT, compuesto con las reducciones de Karp, romperia RSA (factorizar se vuelve factible), quebraría la criptografía de curva elíptica, descifraría cada sesión TLS jamás grabada y falsificaría cualquier firma digital. El plegamiento de proteínas se colapsaría en una búsqueda polinómica. La planificación óptima, la asignación óptima de registros en el compilador, la planificación óptima de rutas: todos los problemas NP-duros que los ingenieros aproximan hoy tendrían soluciones polinómicas exactas. La mayoría de los informáticos apuestan en contra: una encuesta de Scott Aaronson al campo sitúa más del 80 % en P ≠ NP. Pero no existe ni demostración ni refutación. Las inclusiones de clases que conocemos son P ⊆ NP ⊆ PSPACE ⊆ EXP, con P ⊊ EXP demostrado por el teorema de jerarquía en tiempo, así que al menos una de esas inclusiones es estricta, pero nadie sabe cuál.",
        },
        {
          pretitle: "Paso cuatro · El premio de un millón de dólares",
          title: "Problema del Milenio de Clay, 2000",
          body: "El Clay Mathematics Institute nombró P frente a NP uno de los siete Problemas del Premio del Milenio en mayo de 2000, con una recompensa de 1 000 000 $ por una resolución correcta en cualquier sentido. Es el único de los siete que afecta directamente a la tecnología cotidiana. Cada año circulan decenas de demostraciones falsas: el anuncio de Vinay Deolalikar en 2010 fue el intento reciente más prominente y se desmoronó en semanas. La expectativa generalizada en la comunidad es que la respuesta es P ≠ NP. La pregunta no resuelta no es cuál es la respuesta, sino por qué, y qué fragmento de las matemáticas contendrá la técnica correcta de cota inferior. Más de cuarenta años de barreras (relativización, demostraciones naturales, algebrización) dicen que no llegará por ningún método que conozcamos hoy.",
        },
      ],
    },
    rsa: {
      pretitle: "Tema · Computación",
      title: "RSA y funciones unidireccionales",
      tagline: "Multiplicar es fácil. Factorizar es imposible.",
      intro:
        "Rivest, Shamir y Adleman, 1977: el primer criptosistema de clave pública publicado y, casi medio siglo después, el que aún protege la mayor parte de internet en funcionamiento. El Explorador recorre una generación de claves RSA completa, con cifrado y descifrado sobre números pequeños, para que veas cada paso: elige los primos, deriva los exponentes público y privado, luego cifra un mensaje y observa cómo la misma matemática lo vuelve a abrir.",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · La asimetría",
          title: "Funciones unidireccionales: fáciles hacia adelante, duras hacia atrás",
          body: "Multiplicar dos primos enormes p y q es rápido: unos milisegundos en un teléfono. Recuperar p y q a partir de su producto n = p · q no lo es: el mejor algoritmo clásico conocido (la criba general del cuerpo de números) corre en tiempo subexponencial pero superpolinómico, y un n de 2048 bits queda cómodamente fuera del alcance de cualquier máquina jamás construida. Esta propiedad unidireccional (barata hacia adelante, ruinosamente cara hacia atrás) es el cimiento de la criptografía de clave pública. RSA viste esa asimetría de modo que una clave pública se puede entregar a cualquiera y solo quien tenga la clave privada correspondiente puede leer lo que se escribió de vuelta.",
        },
        {
          pretitle: "Paso dos · Generación de claves",
          title: "Elige e, deriva d con Euclides extendido",
          body: "Calcula φ(n) = (p − 1)(q − 1), el totiente de Euler, el número de enteros en [1, n] coprimos con n. Elige un exponente público pequeño e coprimo con φ(n); 65537 es la opción canónica porque es primo, tiene solo dos bits a 1 y sobrevive a todo ataque de exponente bajo conocido. Después calcula el exponente privado d = e⁻¹ mod φ(n) usando el algoritmo extendido de Euclides: devuelve coeficientes de Bézout (x, y) con e·x + φ(n)·y = 1, y reduciendo x mod φ(n) se obtiene d. La clave pública es el par (n, e); la privada es (n, d). Una vez que tienes d, tira p y q.",
        },
        {
          pretitle: "Paso tres · Cifrar y descifrar",
          title: "c = m^e mod n,   m = c^d mod n",
          body: "Trata el texto claro m como un entero en [0, n). El texto cifrado es c = m^e mod n; el descifrado, m = c^d mod n. La razón de que funcione viene directamente de Euler y Fermat: como ed ≡ 1 mod φ(n), tenemos m^(ed) = m^(1 + kφ(n)) ≡ m mod n para todo m coprimo con n (teorema de Euler), y un breve argumento con el teorema chino del resto extiende la identidad a todo m en [0, n). El método de cuadrado y multiplicación convierte esos exponentes gigantescos en unos pocos miles de multiplicaciones modulares: rápido en la práctica, matemáticamente exacto.",
        },
        {
          pretitle: "Paso cuatro · Dónde está hoy",
          title: "De TLS a la migración poscuántica",
          body: "RSA es la matemática bajo cada handshake de TLS que tu navegador aún negocia con un certificado RSA, bajo las claves de host SSH, bajo las cadenas de firma de código que autentican las aplicaciones de Apple y Google, bajo los pasaportes electrónicos y las primeras generaciones de blockchain. Pero en 1994 Peter Shor escribió un algoritmo cuántico que factoriza enteros en tiempo polinómico: dada una computadora cuántica tolerante a fallos lo bastante grande, RSA se rompe. Aún no existe, pero el plazo es lo bastante incierto como para que el NIST haya estandarizado reemplazos poscuánticos (CRYSTALS-Kyber para intercambio de claves en 2024, CRYSTALS-Dilithium para firmas) y la migración global ya esté en marcha.",
        },
      ],
    },
    mobius: {
      pretitle: "Tema · Geometría",
      title: "Cinta de Möbius y botella de Klein",
      tagline: "Superficies con una sola cara.",
      intro:
        "Toma una tira de papel, dale media vuelta, pega los extremos, y tendrás una superficie con una sola cara y un solo borde. El Explorador dibuja una cinta de Möbius en 3D que gira y que puedes cortar por distintas proporciones para ver qué sale: corta por el medio y se mantiene en una pieza; corta por el tercio y obtienes dos anillos entrelazados. Un botón cambia a la botella de Klein, el análogo cerrado que necesita cuatro dimensiones para vivir sin cruzarse consigo misma.",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · La media vuelta",
          title: "Pega los extremos con un giro",
          body: "Toma una tira rectangular de papel. Da a uno de sus extremos media vuelta (180°) antes de pegarlo al otro. El resultado tiene un solo borde y una sola cara. Recórrela con un bolígrafo y cubrirás lo que parecen ser ambas «caras» sin cruzar nunca la frontera; sigue el borde y volverás al punto de partida tras dar dos vueltas. Descubierta de forma independiente por August Ferdinand Möbius y Johann Benedict Listing en 1858: la primera superficie no orientable jamás escrita explícitamente. Su característica de Euler es χ = 0.",
        },
        {
          pretitle: "Paso dos · Sorpresas con las tijeras",
          title: "Lo que las tijeras revelan sobre la topología",
          body: "Corta la cinta de Möbius por el medio. No se cae a pedazos: obtienes una tira más larga con dos vueltas completas (cuatro medias vueltas) y, lo crucial, esa tira vuelve a tener dos caras. Corta una cinta de Möbius a un tercio de uno de sus bordes, manteniendo el corte paralelo al borde a lo largo de toda la vuelta, y las tijeras recorren dos vueltas antes de cerrar el lazo: salen dos anillos entrelazados, una nueva cinta de Möbius más estrecha (aún con una sola media vuelta) y un anillo de dos caras más largo con dos medias vueltas (que ya no es una cinta de Möbius), enlazados entre sí. La topología está llena de estas sorpresas: la torsión global oculta tras la planitud local.",
        },
        {
          pretitle: "Paso tres · La botella de Klein",
          title: "Felix Klein, 1882",
          body: "Ahora toma un tubo y pega uno de sus extremos al otro tras pasarlo a través de la pared del tubo, haciendo coincidir los círculos con orientaciones opuestas. En el espacio de cuatro dimensiones esto es una superficie perfectamente lisa, cerrada y no orientable: sin frontera, sin interior, sin exterior. Felix Klein la describió en 1882. En tres dimensiones el cruce obliga al tubo a atravesarse a sí mismo, así que toda botella de Klein de vidrio que hayas visto es una inmersión, no un encaje verdadero. Pega dos cintas de Möbius por sus únicos bordes y el resultado es exactamente una botella de Klein.",
        },
        {
          pretitle: "Paso cuatro · Dónde viven",
          title: "De las correas de transmisión a la química",
          body: "Las cintas de Möbius aparecen como correas transportadoras y cintas de impresora (el desgaste se reparte por toda la superficie y duplica la vida útil), como las esculturas Endless Ribbon de Max Bill, como resistencias de Möbius que cancelan su propia autoinducción, como guías de onda Möbius superconductoras para microondas, y, desde 2003, como moléculas aromáticas de Möbius sintetizadas por Rainer Herges. El famoso triángulo del reciclaje es, en rigor, una cinta de Möbius con tres medias vueltas; sigue siendo de una sola cara, pero más retorcida que la clásica banda de una sola media vuelta. Sobre todo, la cinta de Möbius y la botella de Klein son las puertas de entrada a la clasificación de superficies: el teorema que afirma que toda superficie cerrada queda determinada, salvo homeomorfismo, por el género, la orientabilidad y un único entero χ.",
        },
      ],
    },
    eulerchar: {
      pretitle: "Tema · Geometría",
      title: "Característica de Euler",
      tagline: "V − E + F = 2, sea cual sea la forma.",
      intro:
        "Descartes la escribió en 1639 y Euler la redescubrió un siglo después: cuenta los vértices, las aristas y las caras de cualquier poliedro convexo y V − E + F vale siempre 2. El Explorador recorre los sólidos platónicos y arquimedianos contando V, E, F en directo: ves la fórmula sostenerse en el cubo, en el dodecaedro y en el balón de fútbol. Después curva la superficie alrededor de una rosquilla y observa cómo cambia la constante.",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · Cuenta vértices, aristas, caras",
          title: "La constante que no se mueve",
          body: "Toma un cubo: 8 vértices, 12 aristas, 6 caras. Resta y suma: 8 − 12 + 6 = 2. Prueba un tetraedro: 4 − 6 + 4 = 2. El balón de fútbol (un icosaedro truncado, doce pentágonos y veinte hexágonos cosidos por sus aristas) tiene 60 vértices, 90 aristas y 32 caras, y 60 − 90 + 32 = 2 de nuevo. Recorre todos los sólidos platónicos y arquimedianos que dibujaron los griegos y la respuesta es la misma. La constante no es una coincidencia.",
        },
        {
          pretitle: "Paso dos · Topología, no geometría",
          title: "Aplasta el cubo hasta volverlo una esfera",
          body: "Infla el cubo hasta que se abombe en una esfera perfecta. Las esquinas se redondean, las aristas rectas se curvan, las caras planas se hinchan hacia afuera: V − E + F sigue siendo 2. Lo mismo ocurre si lo aplastas hasta volverlo una tortita, lo retuerces hasta darle forma de huevo o lo estiras en cualquier forma que quieras, siempre que no lo rompas, no lo pegues ni le abras un agujero. El número depende solo de la topología. χ = 2 para cualquier forma topológicamente equivalente a una esfera: para la superficie de todo poliedro convexo, todo ovoide liso, toda patata.",
        },
        {
          pretitle: "Paso tres · Los agujeros la bajan",
          title: "Cada asa te cuesta dos",
          body: "Ahora envuelve la superficie alrededor de una rosquilla. Triangula el toro como quieras: V − E + F cae a 0. Un doble toro, dos rosquillas pegadas lado a lado, da χ = −2. La regla es χ = 2 − 2g, donde g es el número de agujeros (el género). Cada asa que coses te cuesta 2. La característica de Euler mide la topología en un único entero: te dice cuántos agujeros tiene una superficie cerrada, sin importar cómo se dibuje o se estire.",
        },
        {
          pretitle: "Paso cuatro · Por qué importa",
          title: "De los balones de fútbol a la Medalla Fields",
          body: "La química de los buckybolas está forzada por χ: toda jaula de fullereno construida con pentágonos y hexágonos debe contener exactamente 12 pentágonos, porque la característica de Euler de una esfera es 2. Las cúpulas geodésicas de Buckminster Fuller siguen la misma regla. Los slicers de impresión 3D usan V − E + F para validar que una malla es cerrada e imprimible. Gauss-Bonnet relaciona la curvatura total de una superficie lisa con 2π·χ, atando geometría y topología en una sola ecuación. El teorema del índice de Atiyah-Singer (Medalla Fields 1966) es el descendiente moderno de la misma idea, y Pruebas y refutaciones de Lakatos recorre los dos siglos de casos límite que casi rompen V − E + F = 2 y luego la refuerzan.",
        },
      ],
    },
    konigsberg: {
      pretitle: "Tema · Análisis",
      title: "Los puentes de Königsberg",
      tagline: "Siete puentes, un paseo imposible.",
      intro:
        "¿Podrías recorrer Königsberg, cruzar cada puente exactamente una vez y acabar donde empezaste? El Explorador te deja intentar el paseo, ver el argumento de paridad en vivo según cruzas cada puente y añadir o quitar puentes para hacer posible el recorrido.",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · El acertijo",
          title: "Un paseo que nadie encontraba",
          body: "Königsberg se asentaba sobre el río Pregel con dos islas y dos orillas (cuatro masas de tierra en total) unidas por siete puentes. Los vecinos planteaban una pregunta de paseo dominical: ¿podías hacer una ruta por la ciudad que cruzara cada puente exactamente una vez y acabara donde habías empezado? Todo el mundo lo intentó. Todo el mundo fracasó. Nadie sabía demostrar que fuera imposible.",
        },
        {
          pretitle: "Paso dos · La reducción de Euler",
          title: "La geometría se vuelve topología",
          body: "En 1736 Leonhard Euler hizo algo que nadie había hecho antes. Ignoró las distancias. Ignoró los ángulos. Ignoró qué puente estaba aguas arriba de cuál. Dibujó las cuatro masas de tierra como cuatro puntos y los siete puentes como siete aristas. El mapa se convirtió en un grafo. Nació el problema de la posición (geometria situs) y, con él, tanto la teoría de grafos como la topología.",
        },
        {
          pretitle: "Paso tres · El argumento de paridad",
          title: "Cada masa de tierra necesita una cuenta par",
          body: "Cada vez que entras en una masa de tierra usas un puente; cuando te vas, usas otro. Así que cada masa necesita un número par de puentes incidentes, salvo, quizás, el inicio y el final del paseo. Königsberg tenía cuatro masas de tierra, todas con un número impar de puentes. Cuatro vértices de grado impar son dos de más. Imposible.",
        },
        {
          pretitle: "Paso cuatro · El nacimiento de la teoría de grafos",
          title: "De un paseo dominical al mundo moderno",
          body: "El mismo argumento de paridad alimenta hoy el enrutamiento por GPS, el problema del cartero chino (usado para optimizar rutas de quitanieves, camiones de basura y carteros) y el ensamblaje de ADN: todo ensamblador moderno de genomas recorre un camino euleriano en un grafo de de Bruijn. La Segunda Guerra Mundial destruyó dos de los puentes de Königsberg; solo quedan cinco de los siete originales. El grafo actual tiene exactamente dos vértices de grado impar, así que hoy el paseo es por fin posible, aunque Euler ya no está para hacerlo.",
        },
      ],
    },
    fourcolor: {
      pretitle: "Tema · Análisis",
      title: "El teorema de los cuatro colores",
      tagline: "Todo mapa plano necesita como mucho cuatro colores.",
      intro:
        "Cualquier mapa dibujado en el plano se puede colorear con a lo sumo cuatro colores de modo que dos regiones que comparten frontera nunca reciban el mismo color. El Explorador te deja construir mapas y observar a un algoritmo de coloreado con retroceso asignar como mucho cuatro colores, región a región, eligiendo siempre la opción válida más pequeña.",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · La conjetura",
          title: "Francis Guthrie, 1852",
          body: "Mientras coloreaba un mapa de los condados de Inglaterra, el joven Francis Guthrie notó que cuatro colores siempre parecían bastar. Se lo preguntó a su hermano Frederick, quien se lo preguntó a su maestro Augustus De Morgan, quien se lo preguntó a todo el mundo. La conjetura parecía inofensiva, y dejó perplejos a los matemáticos durante 124 años. Varias demostraciones publicadas (Kempe 1879, Tait 1880) resultaron contener huecos sutiles que nadie detectó durante más de una década.",
        },
        {
          pretitle: "Paso dos · Por qué tres no bastan y cinco sobran",
          title: "Cuatro es la cota exacta",
          body: "Tres colores claramente no bastan: ya se pueden dibujar cuatro regiones mutuamente adyacentes en el plano (piensa en tres países que se tocan en una esquina con un cuarto rodeándolos). El teorema de los cinco colores, debido a Heawood en 1890, se demuestra en una página usando la fórmula de Euler V − E + F = 2 y un argumento cuidadoso de grados. Cerrar el hueco de cinco a cuatro fue lo que requirió otros ochenta y seis años.",
        },
        {
          pretitle: "Paso tres · La demostración de Appel-Haken, 1976",
          title: "El primer teorema demostrado por computadora",
          body: "Kenneth Appel y Wolfgang Haken, en la Universidad de Illinois, redujeron el problema a una lista finita de 1834 «configuraciones inevitables» y luego mostraron que cada una de ellas es reducible. Su demostración corrió en una IBM 370 durante unas 1200 horas. Muchos matemáticos se negaron a aceptarla: una demostración que un humano no puede leer en su totalidad, argumentaban, no es una demostración. Durante años, el correo saliente del departamento de matemáticas de la Universidad de Illinois llevaba el sello «Four Colors Suffice».",
        },
        {
          pretitle: "Paso cuatro · Dónde está hoy",
          title: "Robertson-Sanders-Seymour-Thomas, Gonthier y más allá",
          body: "En 1996 Robertson, Sanders, Seymour y Thomas simplificaron la demostración a 633 configuraciones y un argumento de descarga más limpio. En 2005 Georges Gonthier mecanizó la demostración entera dentro del asistente de demostración Coq: cada paso lógico, incluido el análisis de casos, verificado por máquina de extremo a extremo. El teorema alimenta hoy la asignación de frecuencias en redes celulares, la asignación de registros en compiladores y los problemas de planificación y horarios siempre que los conflictos forman un grafo planar.",
        },
      ],
    },
    smallworld: {
      pretitle: "Tema · Análisis",
      title: "Seis grados y mundos pequeños",
      tagline: "Dos personas cualesquiera, a seis apretones de manos.",
      intro:
        "Stanley Milgram envió cartas a desconocidos y descubrió que, en promedio, bastaban seis reenvíos para cruzarlas de un extremo a otro de Estados Unidos. Cuarenta años después Watts y Strogatz mostraron por qué: una pizca de atajos aleatorios en una red por lo demás regular colapsa la longitud media de camino sin tocar el agrupamiento local. El Explorador te deja ajustar la probabilidad de recableado p de Watts-Strogatz y ver cómo se hunde la longitud media de camino L en tiempo real.",
      ctaInteractive: "→ Abrir el Explorador",
      sections: [
        {
          pretitle: "Paso uno · El experimento de las cartas",
          title: "Milgram, 1967",
          body: "Stanley Milgram, entonces en Harvard, envió cartas a personas al azar en Omaha y Wichita y les pidió que reenviaran la carta, mano a mano, a un agente de bolsa objetivo en Boston, pero solo a través de alguien a quien conocieran personalmente, por su nombre de pila. La mayoría de las cartas no llegaron nunca. Las que sí lo hicieron promediaron unos seis eslabones entre remitente y destinatario. Nació la frase de cultura popular «seis grados de separación». El atajo: la sociedad tiene nodos centrales, y son los nodos centrales los que hacen la mayor parte del enrutamiento.",
        },
        {
          pretitle: "Paso dos · Watts y Strogatz, 1998",
          title: "Recablear con probabilidad p",
          body: "Empieza con una red anular: N nodos en un círculo, cada uno conectado a sus k vecinos más cercanos a ambos lados. El grafo tiene un alto agrupamiento C (tus amigos son amigos entre sí) pero una larga longitud media de camino L del orden de N/k. Ahora recablea cada arista con probabilidad p hacia un destino aleatorio. Al subir p desde 0, L se desploma logarítmicamente mientras que C apenas se mueve. Unos pocos atajos aleatorios encogen el mundo. El punto dulce, en torno a p ≈ 0,01 a 0,1, es el régimen de mundo pequeño: C alto como en una red, L bajo como en un grafo aleatorio.",
        },
        {
          pretitle: "Paso tres · Dónde el mundo es realmente pequeño",
          title: "Películas, cerebros, redes eléctricas, la web",
          body: "Los grafos de colaboración académica nos dieron el número de Erdős; Hollywood nos dio el número de Bacon (el juego de los «seis grados de Kevin Bacon»). El gusano C. elegans tiene un cerebro de 302 neuronas perfectamente mapeado con conectividad de mundo pequeño; los conectomas humanos muestran la misma firma a escala mucho mayor. Redes eléctricas, internet, redes de citaciones, el grafo de enlaces de Wikipedia, redes de interacción de proteínas: el régimen de mundo pequeño aparece allí donde alguien se molesta en medir L y C. El mundo es pequeño, estructuralmente, en casi todas partes.",
        },
        {
          pretitle: "Paso cuatro · Consecuencias",
          title: "Difusión rápida, búsqueda inteligente, cerebros enfermos",
          body: "En las redes de mundo pequeño, los virus, los rumores y las ideas llegan a todos rápidamente: maravilloso para la difusión de la innovación, terrible durante una pandemia. Kleinberg (2000) demostró que la búsqueda voraz descentralizada solo tiene éxito en mundos pequeños cuando la distribución de los atajos tiene el exponente correcto, lo que explica por qué los reenviadores de cartas de Milgram podían realmente encontrar al destinatario. Y la neurociencia clínica usa hoy los coeficientes de mundo pequeño (σ, ω) como biomarcadores: el Alzheimer y la esquizofrenia muestran ambos desviaciones medibles respecto a la firma sana de mundo pequeño.",
        },
      ],
    },
  },
  storyLabels: {
    nowTryIt: "Ahora pruébalo.",
    readyToFly: "¿Listo para volar?",
    yourTurn: "Te toca.",
    stepIntoIt: "Entra.",
    buildWithOne: "Construye con una sola piedra.",
  },
};
