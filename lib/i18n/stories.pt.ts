import type { StoriesDict } from "./stories";

export const pt: StoriesDict = {
  sectionLabels: {
    cathedral: "Catedral",
    atelier: "Atelier",
    resonance: "Ressonância",
    story: "História",
    explorer: "Explorador",
    sandbox: "Sandbox",
    sound: "Som",
  },
  pages: {
    mandelbrot: {
      pretitle: "Tópico II · Caos",
      title: "O Conjunto de Mandelbrot",
      tagline: "Eleva ao quadrado e soma. Para sempre.",
      intro:
        "Um dos objetos mais fotografados da matemática é a visualização de uma regra absurdamente simples. Em baixo: qual é a regra, o que estamos realmente a ver, e um botão direto para o Explorador para quando quiseres voar.",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · A regra",
          title: "Escolhe um número complexo, depois itera",
          body: "Escolhe qualquer número complexo c. Começa uma sequência em z₀ = 0 e continua a aplicar zₙ₊₁ = zₙ² + c. Esta é a regra inteira. Depois fazemos uma única pergunta de sim/não: a sequência mantém-se limitada, ou acaba por escapar para o infinito? O conjunto dos valores de c para os quais a sequência se mantém limitada: esse é o conjunto de Mandelbrot. Tudo o resto, incluindo a imagem famosa, é apenas uma resposta colorida a essa pergunta.",
        },
        {
          pretitle: "Passo dois · Observar a órbita",
          title: "Três pontos, três destinos",
          body: "Ajuda ver realmente a sequência a evoluir. Para um c bem dentro do conjunto, a órbita aperta-se em torno de um pequeno laço e nunca sai dele. Para um c logo a seguir ao limite, a órbita afasta-se e explode em poucos passos. Para um c mesmo sobre a fronteira, a órbita dança eternamente, sem nunca assentar nem escapar. Os três painéis animados em baixo mostram esses três regimes lado a lado.",
        },
        {
          pretitle: "Passo três · Porque a imagem é infinita",
          title: "A fronteira nunca se simplifica",
          body: "Quando coloras cada c segundo a rapidez com que a sua órbita escapa, a fronteira ilumina-se. O facto espantoso, demonstrado por Tan Lei e outros, é que a fronteira é autossemelhante num sentido profundo: onde quer que faças zoom, encontras novas cópias minúsculas da forma inteira, rodeadas por filigranas que nunca se repetem. É por isso que o Explorador desce até 10¹⁰ de zoom: há genuinamente algo novo em cada escala.",
        },
        {
          pretitle: "Passo quatro · Os pontos fixos",
          title: "Onde a matemática se esconde",
          body: "Dentro da grande cardioide central, a iteração converge para um único ponto fixo. Dentro de cada disco redondo agarrado a ela, a iteração converge para um 2-ciclo, depois um 4-ciclo, depois um de 8: a mesma cascata de duplicação de período que a aplicação logística. O conjunto de Mandelbrot é, num sentido preciso, um mapa de onde a história logística está calma e de onde mergulha no caos. Dois sistemas caóticos célebres, uma só imagem.",
        },
      ],
    },
    life: {
      pretitle: "Tópico III · Computação",
      title: "O Jogo da Vida de Conway",
      tagline: "Quatro regras. Universos seguem.",
      intro:
        "Martin Gardner apresentou as regras de Conway na sua coluna da Scientific American de outubro de 1970. Duas páginas de revista, quatro linhas de regra, e uma comunidade de matemáticos passou cinquenta anos a descobrir o que já estava lá dentro. A Sandbox permite-te desenhar e correr qualquer padrão, mas primeiro, as quatro regras em ação.",
      ctaInteractive: "→ Abrir a Sandbox",
      sections: [
        {
          pretitle: "Passo um · As regras",
          title: "Nascimento, sobrevivência, morte, e mais nada",
          body: "A grelha é infinita, cada célula está viva ou morta, e cada célula olha para os seus oito vizinhos. Se uma célula morta estiver rodeada por exatamente três vizinhos vivos, acende-se; se uma célula viva já tiver dois ou três à volta, transita inteira para o passo seguinte. Qualquer outro caso (vizinhos a menos, vizinhos a mais, vizinhos nenhuns) mata a célula. As quatro demonstrações animadas em baixo mostram cada regra a disparar numa grelha cinco por cinco.",
        },
        {
          pretitle: "Passo dois · Das regras ao movimento",
          title: "O Planador caminha",
          body: "Um padrão de cinco células, o Planador, é a coisa móvel mais pequena em Life. Observa-o avançar. Após quatro gerações regressou à sua forma original, mas deslocado uma célula na diagonal. É assim que o movimento funciona num mundo sem conceito de movimento: uma forma que, após algumas aplicações das regras, é igual a si própria noutro sítio.",
        },
        {
          pretitle: "Passo três · Do movimento à computação",
          title: "Planadores transportam informação",
          body: "Se um planador se move, pode ser apontado. Se pode ser apontado, pode colidir com outros planadores. A partir de colisões podes construir AND, OR, NOT, e a partir desses, qualquer circuito booleano. Foram construídas máquinas de Turing, simuladores do próprio Game of Life e computadores programáveis inteiros, apenas com planadores cuidadosamente arranjados. A Sandbox traz o preset Gosper Glider Gun: um padrão que dispara um planador a cada trinta gerações, para sempre.",
        },
        {
          pretitle: "Passo quatro · O que isto nos diz",
          title: "Complexidade não exige regras complexas",
          body: "A afirmação mais profunda é filosófica. Life mostra que estrutura elaborada (movimento, replicação, computação, até consciência, se acreditares nas versões fortes) pode caber dentro de uma regra suficientemente pequena para se escrever num postal. É a mesma lição que NAND oferece à lógica e que a Regra 110 oferece aos autómatos celulares. Uma primitiva pequena, aplicada com disciplina, é suficiente.",
        },
      ],
    },
    nand: {
      pretitle: "Tópico · Lógica",
      title: "O Traço de Sheffer",
      tagline: "Uma porta basta para toda a lógica digital.",
      intro:
        "A porta NAND é o hardware de computador mais simples que cabe na tua cabeça. O Construtor permite-te alternar entre portas e ver o seu esqueleto em NAND atualizar em tempo real.",
      ctaInteractive: "→ Abrir o Construtor",
      sections: [
        {
          pretitle: "Passo um · A porta",
          title: "Quatro linhas, assentes em 1913",
          body: "O traço de Henry Sheffer (a ↑ b) é a negação do AND. Devolve 1 a menos que ambas as entradas sejam 1. O artigo de Sheffer de 1913 mostrou que este único operador (em conjunto com constantes e variáveis) consegue exprimir qualquer proposição da lógica booleana clássica. Charles Sanders Peirce já tinha notado discretamente o mesmo facto num manuscrito não publicado trinta anos antes; ambos chegaram ao resultado independentemente.",
        },
        {
          pretitle: "Passo dois · Construir tudo o resto",
          title: "A mesma pedra, muitas formas",
          body: "O truque é a composição. Alimenta a saída de um NAND para outro NAND, por vezes ligando uma cópia de uma entrada a si mesma, e as quatro portas clássicas caem quase imediatamente. NOT é um NAND. AND são dois. OR são três. XOR são quatro. Qualquer outra expressão booleana pode então ser montada a partir destas.",
        },
        {
          pretitle: "Passo três · Porque os chips se importam",
          title: "Um mar de NANDs em silício",
          body: "Os transístores CMOS implementam NAND com quatro transístores, menos do que AND ou OR. Como qualquer expressão booleana se reduz a NANDs, os projetistas de chips sintetizam frequentemente um circuito inteiro só com isto: uma fila de células NAND idênticas, ligadas em somadores, multiplexadores, memória, e por fim numa CPU. Todo o computador moderno é, fisicamente, o traço de Sheffer iterado uns biliões de vezes.",
        },
        {
          pretitle: "Passo quatro · O outro lado",
          title: "NAND ganhou o chip, NOR ganhou a Lua",
          body: "NOR (¬(a ∨ b)) é a outra porta única funcionalmente completa. O Apollo Guidance Computer que levou humanos à Lua foi construído inteiramente com portas NOR. NAND ganhou a corrida dos chips de consumo; NOR ganhou a Lua. Duas maneiras de construir um universo: escolhe um lado.",
        },
      ],
    },
    iota: {
      pretitle: "Tópico · Computação",
      title: "O Combinador Iota",
      tagline: "Um símbolo, Turing-completo.",
      intro:
        "Iota é a base de combinador único mais simples conhecida: uma única regra de reescrita a partir da qual toda função computável segue. O Redutor lê qualquer expressão SKI ou Iota e reescreve-a, passo a passo, até à sua forma normal.",
      ctaInteractive: "→ Abrir o Redutor",
      sections: [
        {
          pretitle: "Passo um · Lógica combinatória",
          title: "Duas letras que computam tudo",
          body: "Na década de 1920, Moses Schönfinkel e Haskell Curry mostraram que toda a computação podia ser construída a partir de duas pequenas regras. Chama-lhes S e K. Recebem outras coisas como entrada e rearranjam-nas: sem necessidade de variáveis. Em conjunto formam o cálculo combinatório SKI, demonstravelmente tão poderoso quanto qualquer cálculo lambda, qualquer linguagem de programação, qualquer máquina de Turing.",
        },
        {
          pretitle: "Passo dois · Um símbolo",
          title: "O Iota de Chris Barker",
          body: "Em 2001, Chris Barker descobriu um único combinador que contém tanto S como K. Chamou-lhe Iota (ι, ℩) e definiu-o como ι x = x S K. A partir dessa única linha, S e K podem ser ambos rederivados. Aplica Iota a Iota num padrão específico e S cai. Um padrão diferente dá K. Sem mais nada além do símbolo ι e parênteses, qualquer função computável pode ser expressa.",
        },
        {
          pretitle: "Passo três · A forma de uma demonstração",
          title: "Universalidade num único símbolo",
          body: "O argumento é curto. A definição de Iota dá x S K quando aplicada a x. Escolhe x com astúcia (Iota outra vez, aplicado a Iota, aplicado a Iota) e o desenrolar retira camadas até restar apenas K. Outro padrão, e resta apenas S. Como S e K em conjunto são Turing-completos (Schönfinkel, 1924), e Iota produz ambos, Iota sozinho também tem de ser.",
        },
        {
          pretitle: "Passo quatro · Porque importa",
          title: "Um recibo filosófico",
          body: "Iota não produz programas rápidos nem legíveis: produz provas de existência. Qualquer algoritmo que possa ser escrito em qualquer linguagem pode ser codificado como expressão Iota. O Redutor na sala ao lado deixa-te escrever uma expressão e ver-la reescrever, passo a passo, até à sua forma normal (quando existe). É a computação na sua forma mais despida: um único símbolo, uma única regra, toda a matemática.",
        },
      ],
    },
    rule110: {
      pretitle: "Tópico · Computação",
      title: "Regra 110",
      tagline: "Uma regra de oito bits, demonstravelmente universal.",
      intro:
        "Um byte de regra, aplicado a uma fila de bits, basta para codificar qualquer computação. O Simulador permite-te alterar a regra, a semente e a velocidade em tempo real.",
      ctaInteractive: "→ Abrir o Simulador",
      sections: [
        {
          pretitle: "Passo um · O cenário",
          title: "Uma fila de células, uma regra, repetir",
          body: "Um autómato celular elementar corre numa fila de células, cada uma preta ou branca. A geração seguinte é desenhada por baixo: cada célula olha para si própria e para os seus dois vizinhos imediatos (três células) e decide a sua cor segundo uma regra fixa. Oito padrões possíveis de vizinhança; para cada um, uma resposta de um bit. Oito bits = um byte = uma de 256 regras possíveis. Stephen Wolfram numerou-as de 0 a 255 em binário.",
        },
        {
          pretitle: "Passo dois · Ler a regra 110",
          title: "Oito padrões, um byte",
          body: "Escreve os oito padrões de três células em ordem binária decrescente: 111, 110, 101, …, 000. Por baixo de cada padrão, escreve o valor da geração seguinte para a célula do meio. Lê a fila de respostas como um único número binário: para a regra 110 dá 01101110, que é 110 em decimal. A regra é precisamente esse byte.",
        },
        {
          pretitle: "Passo três · Um pixel cria um universo",
          title: "Começa com um único ponto",
          body: "Inicia a linha de topo com uma única célula preta, e tudo o resto branco. Aplica a regra; desenha a geração seguinte por baixo. Repete por algumas centenas de linhas. Com a regra 110 o resultado não é o aborrecido tudo-preto/tudo-branco de regras como 0 ou 255, nem o Sierpiński simples da regra 90: é um tráfego permanente de planadores triangulares contra um fundo às riscas, estratificado em algo que genuinamente nunca assenta.",
        },
        {
          pretitle: "Passo quatro · A prova de Cook",
          title: "É, demonstravelmente, um computador",
          body: "No final da década de 1990, Matthew Cook mostrou como organizar padrões específicos de planadores na regra 110 para que as suas colisões funcionem como portas lógicas, e depois como montar um sistema de tag cíclico funcional, que é por si só Turing-completo. A prova é intrincada, mas a consequência é limpa: esta regra de oito bits, aplicada a uma fila de bits, é universal. Qualquer computação que possas fazer, podes fazê-la na regra 110.",
        },
      ],
    },
    logistic: {
      pretitle: "Tópico · Caos",
      title: "A Aplicação Logística",
      tagline: "Uma fórmula inocente onde a ordem tomba no caos.",
      intro:
        "Um modelo de bolso para a população do próximo ano que, com um único botão a rodar, se torna na peça de caos mais estudada da matemática. O Explorador deixa-te rodar esse botão em tempo real.",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · A fórmula",
          title: "Uma fórmula para a população de amanhã",
          body: "A equação logística de 1845 de Pierre-François Verhulst, amostrada em tempo discreto, dá a aplicação xₙ₊₁ = r · xₙ · (1 − xₙ). Lê x como uma fração da capacidade de suporte entre 0 e 1; r como a taxa de crescimento. O termo (1 − x) é o travão: demasiados indivíduos fazem a geração seguinte passar fome. Com 0 ≤ r ≤ 4 a iteração permanece limitada.",
        },
        {
          pretitle: "Passo dois · Da paz ao caos",
          title: "Duplicar, duplicar, sumir",
          body: "Para r abaixo de 1, toda a população se extingue. De 1 até 3 assenta num único ponto fixo, uma população estável. Em r = 3, o ponto fixo perde estabilidade e divide-se num 2-ciclo: este ano para cima, próximo para baixo. Em r ≈ 3,449 o 2-ciclo torna-se um 4-ciclo, em r ≈ 3,544 um 8-ciclo, e as duplicações empilham-se cada vez mais depressa até que em r ≈ 3,56995 o sistema cai finalmente no caos.",
        },
        {
          pretitle: "Passo três · A constante universal de Feigenbaum",
          title: "Um número que viaja entre sistemas",
          body: "Mede a razão entre os comprimentos de dois intervalos sucessivos de duplicação. O número que sai é δ ≈ 4,66920…, a constante de Mitchell Feigenbaum. O facto espantoso é que a mesma constante aparece em sistemas completamente alheios: a aplicação de Hénon, o oscilador de Duffing, até em convecção fluida experimental. A duplicação de período é um caminho universal para o caos, e δ é a sua impressão digital.",
        },
        {
          pretitle: "Passo quatro · Ilhas de ordem",
          title: "Onde a calma se esconde dentro do caos",
          body: "Dentro do regime caótico, o sistema assenta subitamente num 3-ciclo estável em r ≈ 1 + √8 ≈ 3,8284. A partir daí duplica de novo (período 6, 12, 24) e volta a entrar no caos. O teorema de Li-Yorke torna o desfecho rigoroso: 'período três implica caos.' O artigo de Robert May de 1976, 'Simple mathematical models with very complicated dynamics', pôs toda a história à frente dos biólogos. Não os largou desde então.",
        },
      ],
    },
    lorenz: {
      pretitle: "Tópico · Caos",
      title: "O Atrator de Lorenz",
      tagline: "Três linhas de código, uma borboleta.",
      intro:
        "Um modelo de brincar da atmosfera que acidentalmente inventou a teoria do caos. O Explorador integra as equações em tempo real e deixa-te ver a trajetória recusar-se a repetir.",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · Uma atmosfera de brincar",
          title: "Lorenz, 1963",
          body: "Edward Lorenz, meteorologista do MIT, tentava simular convecção: ar aquecido por baixo, arrefecido por cima. Margaret Hamilton tinha programado as corridas meteorológicas anteriores; Ellen Fetter realizou os cálculos por trás do modelo de três equações. Reduziu o problema a três variáveis e três equações. O artigo de 1963, 'Deterministic Nonperiodic Flow', defendia que mesmo esta simplificação drástica podia comportar-se de forma imprevisível. O artigo passou em grande parte despercebido durante uma década.",
        },
        {
          pretitle: "Passo dois · As três equações",
          title: "Três linhas acopladas",
          body: "dx/dt = σ(y − x). dy/dt = x(ρ − z) − y. dz/dt = xy − βz. σ é o número de Prandtl, ρ o número de Rayleigh, β a razão geométrica de aspeto. Os valores caóticos célebres são σ = 10, ρ = 28, β = 8/3, fixados pelo próprio Lorenz. Muda ρ e o sistema percorre um longo catálogo de comportamentos (pontos fixos, órbitas periódicas, caos transitório) antes de atingir a borboleta canónica.",
        },
        {
          pretitle: "Passo três · A borboleta",
          title: "Um atrator em 3D",
          body: "Integra para a frente no tempo e a trajetória dá voltas em torno de dois equilíbrios instáveis, saltando entre eles numa sequência que nunca se repete. A forma, em três dimensões, parece as asas de uma borboleta, daí o nome. O atrator não é uma curva nem uma superfície; a sua dimensão de Hausdorff é cerca de 2,06. É um atrator estranho: denso em si próprio, nunca fechado, fractal em qualquer escala.",
        },
        {
          pretitle: "Passo quatro · Dependência sensível",
          title: "Porque as previsões do tempo têm um horizonte",
          body: "Toma dois pontos de partida que diferem numa parte em cem mil. Após pouco tempo, as duas trajetórias estão completamente descorrelacionadas. Lorenz formalizou isto como dependência sensível das condições iniciais; o expoente de Lyapunov principal é positivo. Numa palestra de 1972 perguntou se 'uma borboleta a bater as asas no Brasil poderia desencadear um tornado no Texas' e deu a metáfora que definiu a área. A razão por que as previsões do tempo se desfazem ao fim de cerca de duas semanas é o mesmo expoente, na atmosfera real.",
        },
      ],
    },
    fourier: {
      pretitle: "Tópico · Análise",
      title: "A Transformada de Fourier",
      tagline: "Todo sinal é uma soma de ondas sinusoidais.",
      intro:
        "Um dos factos isolados mais profundos da matemática, e o motor silencioso de MP3, JPEG, Wi-Fi e RMN. O Explorador deixa-te somar harmónicas uma a uma e ver uma onda quadrada surgir de senos puros.",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · A afirmação de Fourier",
          title: "Condução do calor, 1822",
          body: "Joseph Fourier publicou a sua 'Teoria Analítica do Calor' em 1822. Para resolver a equação do calor fez uma afirmação que soava ultrajante: qualquer função, contínua ou aos saltos, pode ser escrita como soma de senos e cossenos puros. Os matemáticos do seu tempo não acreditaram. Foi precisa meio século de afinação (Dirichlet, Riemann, Lebesgue) para a afirmação se firmar como teorema.",
        },
        {
          pretitle: "Passo dois · A receita",
          title: "Soma de tons puros",
          body: "Para uma função periódica: uma série de Fourier, uma soma sobre frequências discretas. Para uma função integrável arbitrária: uma transformada de Fourier f̂(ξ) = ∫ f(t) e^(−2πi ξ t) dt, um espectro contínuo. Ambas dizem o mesmo de maneiras diferentes: um sinal no tempo, por mais complicado que seja, decompõe-se em oscilações puras. Um acorde torna-se as suas notas. Uma fotografia torna-se as suas riscas.",
        },
        {
          pretitle: "Passo três · Porque o teu telemóvel funciona",
          title: "Escondido em MP3, JPEG, RMN, Wi-Fi",
          body: "Identifica que frequências importam; deita fora as outras; comprime. O MP3 guarda as bandas audíveis e descarta o que o ouvido não consegue ouvir. O JPEG divide uma imagem em blocos 8×8 e guarda as frequências espaciais dominantes. Os aparelhos de RMN medem fisicamente amostras no espaço das frequências e fazem a transformada inversa de Fourier de volta à anatomia. Wi-Fi e 5G usam OFDM, empacotando dados em milhares de frequências portadoras em paralelo. A FFT de Cooley-Tukey (1965) tornou tudo isto rápido o suficiente para ser prático.",
        },
        {
          pretitle: "Passo quatro · O compromisso da incerteza",
          title: "Mais nítido no tempo, mais turvo na frequência",
          body: "Aperta um sinal numa janela temporal estreita e a sua transformada de Fourier necessariamente se espalha por muitas frequências, e vice-versa. Isto não é engenharia; é matemática. A função Gaussiana fica no ótimo deste compromisso: é a sua própria transformada de Fourier. A mesma desigualdade, na física, torna-se o princípio da incerteza de Heisenberg. Tempo e frequência são coordenadas duais; não se podem aguçar as duas ao mesmo tempo.",
        },
      ],
    },
    godel: {
      pretitle: "Tema · Paradoxo",
      title: "A incompletude de Gödel",
      tagline: "A matemática nunca será completa.",
      intro:
        "Kurt Gödel, Viena, 1931. Em qualquer sistema formal consistente suficientemente rico para exprimir a aritmética, há afirmações verdadeiras que o próprio sistema não consegue demonstrar. O Explorador guia-te pela numeração de Gödel e pela construção da frase autorreferencial G que diz, em aritmética, «não sou demonstrável».",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · O sonho de Hilbert",
          title: "Mecanizar toda a matemática",
          body: "Início do século XX. A Principia Mathematica de Whitehead e Russell (1910-1913) tentou derivar todos os teoremas da aritmética a partir de uma única torre de axiomas lógicos. David Hilbert, no seu programa de Paris de 1900 e depois no impulso formalista dos anos 20, pediu um sistema finito e mecânico a partir do qual qualquer afirmação verdadeira pudesse ser demonstrada, e cuja consistência pudesse ser demonstrada por dentro. Uma matemática formal completa, consistente e decidível. Qualquer pessoa, com papel e paciência, poderia, em princípio, resolver qualquer questão matemática. Esse era o sonho.",
        },
        {
          pretitle: "Passo dois · Numeração de Gödel",
          title: "Aritmética que fala de si própria",
          body: "A primeira jogada de Gödel foi um truque de codificação. Atribuir a cada símbolo da linguagem formal um número: ¬ → 1, ∨ → 2, ∀ → 3, =, +, ·, parênteses, variáveis, e por aí adiante. Depois codificar uma fórmula inteira (s₁, s₂, …, sₖ) como o único número natural 2^s₁ · 3^s₂ · 5^s₃ · … usando primos consecutivos. Pela unicidade da factorização em primos, a codificação é reversível. As demonstrações, sequências de fórmulas, também recebem números. De repente, propriedades como «x é uma demonstração de y» tornam-se predicados aritméticos Prov(x, y) que o próprio sistema formal consegue exprimir sobre as suas próprias afirmações.",
        },
        {
          pretitle: "Passo três · O truque diagonal",
          title: "G diz: «G não é demonstrável»",
          body: "Usando o lema diagonal, descendente directo do argumento diagonal de Cantor de 1891, Gödel construiu uma frase G cujo número de Gödel é ⌜G⌝, e que é aritmeticamente equivalente a ¬∃x Prov(x, ⌜G⌝): «nenhum número x é uma demonstração da fórmula com número de Gödel ⌜G⌝». Em linguagem comum: G diz «não sou demonstrável neste sistema». E agora o aperto. Se G for demonstrável, o sistema demonstra uma afirmação falsa e é inconsistente. Se G for indemonstrável, então o que G afirma é exactamente verdadeiro, mas o sistema não o consegue demonstrar. De qualquer maneira, o sonho de Hilbert de uma aritmética completa e consistente desaba. O Segundo Teorema da Incompletude segue-se quase imediatamente: um tal sistema não consegue demonstrar a sua própria consistência, pois se conseguisse, demonstraria também G, contradizendo o Primeiro.",
        },
        {
          pretitle: "Passo quatro · Onde se espalhou",
          title: "Tarski, Turing, Church e todos os assistentes de prova desde então",
          body: "O mesmo truque diagonal volta a aparecer sem parar. Alfred Tarski (1933) provou que a verdade na aritmética não é definível dentro da aritmética: a indefinibilidade da verdade. Alan Turing (1936) mostrou que o problema da paragem é indecidível diagonalizando sobre máquinas de Turing. Alonzo Church (1936) provou que a própria lógica de primeira ordem é indecidível. Cada resultado é, estruturalmente, um primo do de Gödel: um sistema suficientemente rico para se descrever a si mesmo contém uma questão que não consegue responder sobre si próprio. Os assistentes de prova modernos (Coq, Lean, Isabelle, HOL) operam dentro dos limites de Gödel: conseguem mecanizar uma quantidade enorme de matemática, mas não conseguem demonstrar a sua própria consistência, e há afirmações concretas da teoria dos números (o teorema de Goodstein, Paris-Harrington) que são verdadeiras e demonstravelmente indemonstráveis na aritmética de Peano. O sonho desapareceu; o edifício é maior do que nunca.",
        },
      ],
    },
    halting: {
      pretitle: "Tema · Computação",
      title: "O problema da paragem",
      tagline: "Nenhum programa consegue prever todos os outros programas.",
      intro:
        "Alan Turing, 1936. Dado um programa P e uma entrada x, podemos sempre decidir se P pára em x? Turing disse que não, e provou-o com um truque diagonal autorreferencial que nenhuma máquina consegue esquivar. O Explorador corre alguns programas-brinquedo numa fita pequena para veres alguns a terminar, outros a correr para sempre, e um programa, o diagonal D, a torcer-se na contradição que Turing escreveu.",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · A pergunta",
          title: "P pára em x?",
          body: "Dado o código-fonte de um programa P e uma entrada x, decide se P acaba por terminar ou se corre para sempre. Soa a algo que um analisador suficientemente esperto devia sempre conseguir determinar: afinal, os programas são cadeias finitas de símbolos, e um computador consegue simulá-los. David Hilbert, no seu Entscheidungsproblem de 1928, pediu exactamente um procedimento universal de decisão deste tipo. Em meados da década de 1930, Alonzo Church (via o λ-cálculo) e Alan Turing (via aquilo a que hoje chamamos máquinas de Turing) estavam a aproximar-se da mesma resposta por direcções opostas.",
        },
        {
          pretitle: "Passo dois · A contradição de Turing",
          title: "Assume halts(P, x), depois constrói D",
          body: "Suponha-se, por contradição, que existe uma função computável total halts(P, x) que devolve ⊤ quando P pára na entrada x e ⊥ caso contrário. Então podemos escrever um novo programa D(P): calcula halts(P, P); se devolver ⊤, faz um ciclo infinito; se devolver ⊥, pára imediatamente. D é permitido: por hipótese, cada passo seu é computável. Pergunta agora: o que devolve halts(D, D)? Se halts(D, D) = ⊤, então, pela definição de D, o programa D entra em ciclo na entrada D, logo D não pára em D, contradizendo ⊤. Se halts(D, D) = ⊥, então D pára em D, contradizendo ⊥. Qualquer das respostas quebra a definição, portanto não pode existir tal halts. (Turing 1936, ‘On Computable Numbers, with an Application to the Entscheidungsproblem’.)",
        },
        {
          pretitle: "Passo três · Diagonalização disfarçada",
          title: "Cantor, Gödel, Turing: o mesmo movimento",
          body: "O mesmo truque alimenta a diagonal de Cantor (construir um real que difere do n-ésimo real listado no n-ésimo dígito), o primeiro teorema da incompletude de Gödel (construir uma frase que diz ‘não sou demonstrável’) e o argumento da paragem de Turing (construir um programa que faz o oposto do que o decisor diz). Cada construção alinha os candidatos numa lista e lê pela diagonal para forjar um objecto que a lista não pode conter. O problema da paragem foi o primeiro problema concreto de decisão a ser provado indecidível: o momento em que os limites da computação se tornaram um teorema.",
        },
        {
          pretitle: "Passo quatro · Porque importa hoje",
          title: "O teorema de Rice e as consequências práticas",
          body: "O teorema de Rice (Henry Gordon Rice, 1953) generaliza Turing: qualquer propriedade semântica não trivial dos programas (‘alguma vez devolve zero?’, ‘tem fugas de memória?’, ‘é malicioso?’) é indecidível. Os analisadores estáticos têm portanto de aproximar: reportam a mais (falsos positivos) ou a menos (bugs perdidos), nunca limpos e completos ao mesmo tempo. Os compiladores esgotam o tempo ao optimizar, recusando-se a fazer inline para lá de uma heurística. Os motores de antivírus nunca conseguem apanhar todo o malware no caso geral. Os autoscalers da cloud não podem prometer que um trabalho submetido vai parar; limitam o tempo de CPU em vez disso. O problema da paragem não é uma curiosidade: é o muro contra o qual todo o programa-sobre-programas acaba por embater.",
        },
      ],
    },
    pvsnp: {
      pretitle: "Tema · Computação",
      title: "P vs NP",
      tagline: "A maior questão em aberto da ciência da computação.",
      intro:
        "Alguns problemas são fáceis de resolver. Outros são fáceis de verificar depois de alguém te entregar a resposta. P vs NP pergunta se essas duas classes são, no fundo, a mesma, e um sim faria estilhaçar a criptografia moderna. O Explorador é um pequeno solucionador de 3-SAT que te deixa ver porque é que a verificação é trivial mas a procura é brutal: largas uma fórmula e segues o DPLL pela árvore de backtracking enquanto este tenta atribuições e poda ramos inteiros com uma única contradição.",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · Duas classes de problemas",
          title: "Rapidamente resolúvel vs rapidamente verificável",
          body: "P é a classe dos problemas de decisão que uma máquina determinística consegue resolver em tempo polinomial: multiplicar dois números, ordenar uma lista, verificar se um grafo é conexo. NP é a classe em que, dada uma solução candidata, uma máquina em tempo polinomial consegue verificar se a resposta está correcta. As duas não são obviamente iguais. O Sudoku é o exemplo de manual: preencher uma grelha 9×9 é genuinamente difícil, mas se um amigo te entregar uma grelha completa consegues confirmar cada linha, coluna e caixa numa única passagem linear. A parte difícil é encontrar a solução; a parte fácil é verificá-la.",
        },
        {
          pretitle: "Passo dois · NP-completude",
          title: "Cook 1971, Karp 1972, Levin independentemente",
          body: "Em 1971 Stephen Cook provou o teorema de Cook-Levin: qualquer problema em NP reduz-se em tempo polinomial à satisfazibilidade booleana (SAT). Leonid Levin publicou o mesmo resultado independentemente na União Soviética. Um ano depois, Richard Karp mostrou que 21 problemas clássicos (3-SAT, Caminho Hamiltoniano, Clique, Subset Sum, a versão de decisão do Caixeiro-Viajante) são todos inter-redutíveis em tempo polinomial. Hoje a lista vai aos milhares: Sudoku N×N, Tetris, Campo Minado generalizado, até modelos reticulares de dobramento de proteínas pertencem todos à mesma classe de equivalência. Resolve um eficientemente e resolveste-os todos. As reduções de Cook-Karp-Levin transformaram uma questão sobre um problema numa questão sobre todos os problemas de procura interessantes de uma vez.",
        },
        {
          pretitle: "Passo três · E se P = NP?",
          title: "A criptografia cai, a biologia verga-se, o universo torna-se aborrecido",
          body: "Um algoritmo em tempo polinomial para 3-SAT, composto com as reduções de Karp, partiria o RSA (a factorização torna-se viável), quebraria a criptografia de curva elíptica, decifraria todas as sessões TLS alguma vez registadas, e forjaria todas as assinaturas digitais. O dobramento de proteínas colapsaria numa consulta em tempo polinomial. Escalonamento óptimo, alocação óptima de registos em compiladores, planeamento óptimo de rotas: todos os problemas NP-difíceis que os engenheiros hoje aproximam teriam soluções polinomiais exactas. A maioria dos cientistas da computação aposta contra: o inquérito ao campo feito por Scott Aaronson coloca >80% em P ≠ NP. Mas nem prova nem refutação existem. As inclusões de classes que conhecemos são P ⊆ NP ⊆ PSPACE ⊆ EXP, com P ⊊ EXP provado pelo teorema da hierarquia de tempo, pelo que pelo menos uma destas inclusões é estrita, mas ninguém sabe qual.",
        },
        {
          pretitle: "Passo quatro · O prémio de 1 milhão de dólares",
          title: "Problema do Milénio do Clay, 2000",
          body: "O Clay Mathematics Institute nomeou P vs NP como um dos sete Problemas do Prémio do Milénio em Maio de 2000, com um prémio de 1 000 000 de dólares para uma resolução correcta em qualquer dos sentidos. É o único dos sete que toca directamente na tecnologia do dia-a-dia. Dezenas de demonstrações falsas circulam todos os anos: o anúncio de Vinay Deolalikar em 2010 foi a tentativa recente mais notada e desfez-se em semanas. A expectativa da comunidade é de que a resposta seja P ≠ NP. A questão por resolver não é qual é a resposta, mas porquê, e qual o fragmento da matemática que conterá a técnica certa de minoração. Mais de quarenta anos de barreiras (relativização, provas naturais, algebrização) dizem que não virá de nenhum método que conheçamos hoje.",
        },
      ],
    },
    rsa: {
      pretitle: "Tema · Computação",
      title: "RSA e funções de mão única",
      tagline: "Multiplicar é fácil. Factorizar é impossível.",
      intro:
        "Rivest, Shamir e Adleman, 1977: o primeiro criptossistema de chave pública publicado e ainda, quase meio século depois, aquele que protege a maior parte da internet em funcionamento. O Explorador percorre uma geração de chaves RSA completa, cifra e decifra com números pequenos para veres cada passo: escolher primos, derivar os expoentes público e privado, depois cifrar uma mensagem e ver a mesma matemática a abri-la de novo.",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · A assimetria",
          title: "Funções de mão única: fáceis para a frente, difíceis para trás",
          body: "Multiplicar dois primos enormes p e q é rápido: uns milissegundos num telemóvel. Recuperar p e q a partir do seu produto n = p · q não é: o melhor algoritmo clássico conhecido (o crivo geral do corpo de números) corre em tempo sub-exponencial mas super-polinomial, e um n de 2048 bits está confortavelmente fora do alcance de qualquer máquina alguma vez construída. Esta propriedade de mão única (barata para a frente, ruinosamente cara para trás) é o fundamento da criptografia de chave pública. O RSA veste esta assimetria de modo a que uma chave pública possa ser entregue a qualquer pessoa e só o detentor da chave privada correspondente consiga ler o que foi escrito de volta.",
        },
        {
          pretitle: "Passo dois · Geração de chaves",
          title: "Escolhe e, deriva d pelo Euclides estendido",
          body: "Calcula φ(n) = (p − 1)(q − 1), a totiente de Euler, o número de inteiros em [1, n] coprimos com n. Escolhe um pequeno expoente público e coprimo com φ(n); 65537 é a escolha canónica porque é primo, tem apenas dois bits a 1, e resiste a todos os ataques conhecidos de expoente baixo. Calcula depois o expoente privado d = e⁻¹ mod φ(n) usando o algoritmo de Euclides estendido: ele devolve coeficientes de Bézout (x, y) com e·x + φ(n)·y = 1, e reduzir x mod φ(n) dá d. A chave pública é o par (n, e); a chave privada é (n, d). Deita fora p e q assim que tiveres d na mão.",
        },
        {
          pretitle: "Passo três · Cifrar e decifrar",
          title: "c = m^e mod n,   m = c^d mod n",
          body: "Trata o texto-claro m como um inteiro em [0, n). O criptograma é c = m^e mod n; a decifração é m = c^d mod n. A razão por que funciona vem directamente de Euler e Fermat: como ed ≡ 1 mod φ(n), temos m^(ed) = m^(1 + kφ(n)) ≡ m mod n para todo o m coprimo com n (teorema de Euler), e um pequeno argumento com o teorema chinês dos restos estende a identidade a todo o m em [0, n). Square-and-multiply transforma os expoentes gigantescos em alguns milhares de multiplicações modulares: rápido na prática, matematicamente exacto.",
        },
        {
          pretitle: "Passo quatro · Onde está hoje",
          title: "Do TLS à migração pós-quântica",
          body: "O RSA é a matemática por baixo de cada aperto de mão TLS que o teu browser ainda negoceia com um certificado RSA, por baixo das chaves de host SSH, por baixo das cadeias de assinatura de código que autenticam apps da Apple e da Google, por baixo dos passaportes electrónicos e das primeiras gerações de blockchain. Mas em 1994 Peter Shor escreveu um algoritmo quântico que factoriza inteiros em tempo polinomial: dado um computador quântico tolerante a falhas suficientemente grande, o RSA quebra. Ainda não existe nenhum, mas o calendário é incerto o bastante para que o NIST tenha padronizado substituições pós-quânticas (CRYSTALS-Kyber para troca de chaves em 2024, CRYSTALS-Dilithium para assinaturas) e a migração global já esteja em curso.",
        },
      ],
    },
    mobius: {
      pretitle: "Tema · Geometria",
      title: "Fita de Möbius e garrafa de Klein",
      tagline: "Superfícies com um único lado.",
      intro:
        "Pega numa tira de papel, dá-lhe meia volta, cola as pontas, e tens uma superfície com um lado e uma aresta. O Explorador desenha uma fita de Möbius em 3D a rodar que podes cortar em diferentes proporções para ver o que cai: corta a meio e fica numa peça só; corta a um terço e ficas com dois anéis entrelaçados. Um botão alterna para a garrafa de Klein, o análogo fechado que precisa de quatro dimensões para viver sem se cruzar a si mesmo.",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · A meia volta",
          title: "Cola as pontas com um giro",
          body: "Pega numa tira de papel rectangular. Dá meia volta (180°) a uma das pontas antes de a colar à outra. O resultado tem uma aresta e um lado. Anda ao longo dela com uma caneta e cobres aquilo que parecem ‘os dois lados’ sem nunca cruzar a fronteira; segue o bordo e voltas ao ponto de partida depois de ir à volta duas vezes. Descoberta independentemente por August Ferdinand Möbius e Johann Benedict Listing em 1858: a primeira superfície não-orientável alguma vez escrita explicitamente. A sua característica de Euler é χ = 0.",
        },
        {
          pretitle: "Passo dois · Surpresas com tesoura",
          title: "O que as tesouras revelam sobre topologia",
          body: "Corta a fita de Möbius a meio. Não se parte: obténs uma fita mais comprida com duas voltas completas (quatro meias voltas), e crucialmente essa fita volta a ter dois lados. Corta uma fita de Möbius a um terço da distância a uma das arestas, mantendo o corte paralelo à aresta ao longo de toda a volta, e a tesoura percorre o caminho duas vezes antes de fechar o ciclo: saem dois anéis entrelaçados, uma nova fita de Möbius mais estreita (ainda com uma só meia volta) e um anel mais comprido de dois lados com duas meias voltas (que já não é uma fita de Möbius), enlaçados um no outro. A topologia está cheia destas surpresas: o giro global escondido pela planura local.",
        },
        {
          pretitle: "Passo três · A garrafa de Klein",
          title: "Felix Klein, 1882",
          body: "Agora pega num tubo e cola uma extremidade à outra depois de o passar através da parede do tubo, fazendo coincidir os círculos com orientações opostas. Num espaço a quatro dimensões isto é uma superfície perfeitamente lisa, fechada e não-orientável: sem fronteira, sem interior, sem exterior. Felix Klein descreveu-a em 1882. Em três dimensões a passagem pela parede obriga o tubo a atravessar-se a si mesmo, pelo que toda a garrafa de Klein em vidro que alguma vez viste é uma imersão, não um verdadeiro mergulho. Cola duas fitas de Möbius pelas suas únicas arestas e o resultado é exactamente uma garrafa de Klein.",
        },
        {
          pretitle: "Passo quatro · Onde vivem",
          title: "Das correias de transmissão à química",
          body: "As fitas de Möbius aparecem como correias transportadoras e correias de impressoras (o desgaste distribui-se por toda a superfície, duplicando a vida útil), como as esculturas Endless Ribbon de Max Bill, como resistências de Möbius que cancelam a sua própria auto-indutância, como guias de onda supercondutores de micro-ondas em forma de Möbius, e, desde 2003, como moléculas aromáticas de Möbius sintetizadas por Rainer Herges. O familiar triângulo da reciclagem é, em rigor, uma fita de Möbius com três meias voltas, ainda só com um lado, mas mais torcida que a clássica fita de uma só meia volta. Acima de tudo, a fita de Möbius e a garrafa de Klein são as portas de entrada para a classificação das superfícies: o teorema que diz que toda a superfície fechada está determinada, a menos de homeomorfismo, pelo género, pela orientabilidade e por um único inteiro χ.",
        },
      ],
    },
    eulerchar: {
      pretitle: "Tema · Geometria",
      title: "Característica de Euler",
      tagline: "V − E + F = 2, seja qual for a forma.",
      intro:
        "Descartes escreveu-a em 1639 e Euler redescobriu-a um século mais tarde: conta os vértices, arestas e faces de qualquer poliedro convexo e V − E + F dá sempre 2. O Explorador percorre os sólidos platónicos e arquimedianos e contabiliza V, E, F ao vivo: vês a fórmula a manter-se no cubo, no dodecaedro e na bola de futebol. Depois dobra a superfície à volta de um donut e vê a constante mudar.",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · Conta vértices, arestas, faces",
          title: "A constante que se recusa a mexer",
          body: "Pega num cubo: 8 vértices, 12 arestas, 6 faces. Subtrai e soma: 8 − 12 + 6 = 2. Tenta um tetraedro: 4 − 6 + 4 = 2. A bola de futebol (um icosaedro truncado, doze pentágonos e vinte hexágonos cosidos pelas arestas) tem 60 vértices, 90 arestas, 32 faces, e 60 − 90 + 32 = 2 outra vez. Percorre todos os sólidos platónicos e arquimedianos que os gregos alguma vez desenharam, e a resposta é a mesma. A constante não é coincidência.",
        },
        {
          pretitle: "Passo dois · Topologia, não geometria",
          title: "Aperta o cubo para dentro de uma esfera",
          body: "Insufla o cubo até inchar numa esfera perfeita. Os cantos arredondam-se, as arestas direitas curvam, as faces planas estufam para fora: V − E + F continua a ser 2. O mesmo é verdade se o esmagares em panqueca, o torceres em ovo, ou o esticares para qualquer forma que quiseres, desde que não rasgues, coles ou abras um buraco. O número depende apenas da topologia. χ = 2 para qualquer forma topologicamente equivalente a uma esfera: para a superfície de qualquer poliedro convexo, qualquer ovóide liso, qualquer batata.",
        },
        {
          pretitle: "Passo três · Os buracos fazem-na baixar",
          title: "Cada alça custa-te dois",
          body: "Agora envolve a superfície à volta de um donut. Triangula o toro como quiseres: V − E + F cai para 0. Um toro duplo, dois donuts colados lado a lado, dá χ = −2. A regra é χ = 2 − 2g, em que g é o número de buracos (o género). Cada alça que coses custa-te 2. A característica de Euler mede a topologia num único inteiro: diz-te quantos buracos tem uma superfície fechada, independentemente de como esteja desenhada ou esticada.",
        },
        {
          pretitle: "Passo quatro · Porque importa",
          title: "Das bolas de futebol à Medalha Fields",
          body: "A química dos buckyballs é forçada por χ: cada gaiola de fulereno construída a partir de pentágonos e hexágonos tem de conter exactamente 12 pentágonos, porque a característica de Euler de uma esfera é 2. As cúpulas geodésicas de Buckminster Fuller seguem a mesma regra. Os fatiadores de impressão 3D usam V − E + F para validar que uma malha é fechada e imprimível. Gauss-Bonnet relaciona a curvatura total de uma superfície lisa com 2π·χ, ligando geometria a topologia numa única equação. O teorema do índice de Atiyah-Singer (Medalha Fields 1966) é o descendente moderno da mesma ideia, e Proofs and Refutations de Lakatos traça os dois séculos de casos-limite que quase partiram V − E + F = 2 e depois o reforçaram.",
        },
      ],
    },
    konigsberg: {
      pretitle: "Tema · Análise",
      title: "As pontes de Königsberg",
      tagline: "Sete pontes, um passeio impossível.",
      intro:
        "Conseguirias atravessar Königsberg, cruzar cada ponte exactamente uma vez, e voltar ao ponto de partida? O Explorador deixa-te tentar o passeio, ver o argumento de paridade ao vivo à medida que atravessas cada ponte, e adicionar ou remover pontes para tornar o passeio possível.",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · O enigma",
          title: "Um passeio que ninguém conseguia encontrar",
          body: "Königsberg atravessava o rio Pregel com duas ilhas e duas margens (quatro massas de terra ao todo) ligadas por sete pontes. Os habitantes faziam uma pergunta de passeio de domingo: conseguirias dar uma volta pela cidade que cruzasse cada ponte exactamente uma vez e terminasse onde tinhas começado? Toda a gente tentou. Toda a gente falhou. Ninguém conseguia provar que era impossível.",
        },
        {
          pretitle: "Passo dois · A redução de Euler",
          title: "A geometria torna-se topologia",
          body: "Em 1736 Leonhard Euler fez algo que ninguém tinha feito antes. Ignorou distâncias. Ignorou ângulos. Ignorou qual ponte estava a montante de qual. Desenhou as quatro massas de terra como quatro pontos e as sete pontes como sete arestas. O mapa tornou-se um grafo. O problema da posição (geometria situs) nasceu, e com ele a teoria dos grafos e a topologia.",
        },
        {
          pretitle: "Passo três · O argumento de paridade",
          title: "Cada massa de terra precisa de uma contagem par",
          body: "Cada vez que entras numa massa de terra, usas uma ponte; quando sais, usas outra. Logo, cada massa de terra precisa de um número par de pontes incidentes, excepto, possivelmente, o início e o fim do passeio. Königsberg tinha quatro massas de terra, todas com um número ímpar de pontes. Quatro vértices de grau ímpar são dois a mais. Impossível.",
        },
        {
          pretitle: "Passo quatro · O nascimento da teoria dos grafos",
          title: "De um passeio de domingo ao mundo moderno",
          body: "O mesmo argumento de paridade alimenta hoje o encaminhamento por GPS, o Problema do Carteiro Chinês (usado para optimizar rotas de limpa-neves, camiões do lixo e carteiros), e a montagem de ADN: todo o moderno montador de genomas percorre um caminho euleriano num grafo de de Bruijn. A Segunda Guerra Mundial destruiu duas das pontes de Königsberg; apenas cinco das sete originais restam. O grafo actual tem exactamente dois vértices de grau ímpar, pelo que hoje o passeio é finalmente possível, embora Euler já cá não esteja para o fazer.",
        },
      ],
    },
    fourcolor: {
      pretitle: "Tema · Análise",
      title: "O teorema das quatro cores",
      tagline: "Qualquer mapa plano precisa, no máximo, de quatro cores.",
      intro:
        "Qualquer mapa desenhado no plano pode ser colorido com, no máximo, quatro cores, de tal forma que duas regiões que partilham fronteira nunca recebem a mesma cor. O Explorador deixa-te construir mapas e ver um algoritmo de coloração com backtracking atribuir no máximo quatro cores, região a região, sempre com a menor escolha válida.",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · A conjectura",
          title: "Francis Guthrie, 1852",
          body: "Enquanto coloria um mapa dos condados de Inglaterra, o jovem Francis Guthrie reparou que quatro cores pareciam chegar sempre. Perguntou ao seu irmão Frederick, que perguntou ao seu professor Augustus De Morgan, que perguntou a toda a gente. A conjectura parecia inofensiva, e atrapalhou os matemáticos durante 124 anos. Várias demonstrações publicadas (Kempe 1879, Tait 1880) revelaram-se conter falhas subtis que ninguém detectou durante mais de uma década.",
        },
        {
          pretitle: "Passo dois · Porque é que três não chegam e cinco são demais",
          title: "Quatro é o limite exacto",
          body: "Três cores demonstravelmente não chegam: quatro regiões mutuamente adjacentes já podem ser desenhadas no plano (pensa em três países a encontrarem-se num canto com um quarto a envolvê-los). O teorema das cinco cores, devido a Heawood em 1890, demonstra-se numa página usando a fórmula de Euler V − E + F = 2 e um cuidadoso argumento de graus. Fechar a lacuna de cinco para quatro foi o que demorou mais oitenta e seis anos.",
        },
        {
          pretitle: "Passo três · A demonstração de Appel-Haken, 1976",
          title: "O primeiro teorema demonstrado por computador",
          body: 'Kenneth Appel e Wolfgang Haken, na Universidade do Illinois, reduziram o problema a uma lista finita de 1834 "configurações inevitáveis" e mostraram depois que cada uma é redutível. A sua demonstração correu num IBM 370 durante cerca de 1200 horas. Muitos matemáticos recusaram-se a aceitá-la: uma demonstração que um humano não consegue ler na íntegra, argumentaram, não é uma demonstração. A correspondência de saída do departamento de matemática da Universidade do Illinois levou durante anos o carimbo "Four Colors Suffice".',
        },
        {
          pretitle: "Passo quatro · Onde está hoje",
          title: "Robertson-Sanders-Seymour-Thomas, Gonthier, e mais além",
          body: "Em 1996 Robertson, Sanders, Seymour e Thomas simplificaram a demonstração para 633 configurações e um argumento de descarga mais limpo. Em 2005 Georges Gonthier mecanizou a demonstração inteira dentro do assistente de prova Coq: todo o passo lógico, incluindo a análise de casos, verificado pela máquina de ponta a ponta. O teorema alimenta hoje a atribuição de frequências em redes celulares, a alocação de registos em compiladores, e problemas de escalonamento e de horários sempre que os conflitos formam um grafo planar.",
        },
      ],
    },
    smallworld: {
      pretitle: "Tema · Análise",
      title: "Seis graus e mundos pequenos",
      tagline: "Duas pessoas quaisquer, a seis apertos de mão de distância.",
      intro:
        "Stanley Milgram enviou cartas a desconhecidos e descobriu que, em média, seis reenvios as faziam atravessar a América. Quarenta anos depois, Watts e Strogatz mostraram porquê: uma pitada de atalhos aleatórios numa rede de resto regular colapsa o comprimento médio dos caminhos sem tocar no clustering local. O Explorador deixa-te ajustar a probabilidade de re-ligação de Watts-Strogatz p e ver o comprimento médio dos caminhos L colapsar em tempo real.",
      ctaInteractive: "→ Abrir o Explorador",
      sections: [
        {
          pretitle: "Passo um · A experiência das cartas",
          title: "Milgram, 1967",
          body: "Stanley Milgram, então em Harvard, enviou cartas a pessoas aleatórias em Omaha e em Wichita e pediu-lhes que reencaminhassem a carta, mão a mão, para um corretor da bolsa em Boston, mas apenas através de alguém que conhecessem pessoalmente, em termos de primeiro nome. A maioria das cartas nunca chegou. As que chegaram precisaram, em média, de cerca de seis elos entre remetente e destino. Nasceu a expressão da cultura pop «seis graus de separação». O atalho: a sociedade tem hubs, e os hubs fazem a maior parte do encaminhamento.",
        },
        {
          pretitle: "Passo dois · Watts e Strogatz, 1998",
          title: "Re-ligar com probabilidade p",
          body: "Começa por uma rede em anel: N nós num círculo, cada um ligado aos seus k vizinhos mais próximos de cada lado. O grafo tem clustering C alto (os teus amigos são amigos uns dos outros), mas um comprimento médio de caminho L longo, da ordem de N/k. Agora re-liga cada aresta com probabilidade p a um destino aleatório. À medida que p sobe a partir de 0, L colapsa logaritmicamente enquanto C mal se mexe. Uns quantos atalhos aleatórios encolhem o mundo. O ponto certo, à volta de p ≈ 0,01 a 0,1, é o regime de mundo pequeno: C alto como uma rede regular, L baixo como um grafo aleatório.",
        },
        {
          pretitle: "Passo três · Onde o mundo é mesmo pequeno",
          title: "Filmes, cérebros, redes, a web",
          body: "Os grafos de colaboração académica deram-nos o número de Erdős; Hollywood deu-nos o número de Bacon (o jogo «Seis Graus de Kevin Bacon»). O verme C. elegans tem um cérebro de 302 neurónios perfeitamente mapeado com conectividade de mundo pequeno; os conectomas humanos mostram a mesma assinatura a uma escala muito maior. Redes eléctricas, a Internet, redes de citações, o grafo de ligações da Wikipédia, redes de interacção de proteínas: o regime de mundo pequeno continua a aparecer onde quer que alguém se dê ao trabalho de medir L e C. O mundo é pequeno, estruturalmente, em quase todo o lado.",
        },
        {
          pretitle: "Passo quatro · Consequências",
          title: "Propagação rápida, procura inteligente, cérebros doentes",
          body: "Em redes de mundo pequeno, vírus, rumores e ideias chegam a toda a gente depressa: maravilhoso para a difusão de inovação, terrível durante uma pandemia. Kleinberg (2000) provou que a procura gulosa descentralizada só tem sucesso em mundos pequenos quando a distribuição dos atalhos tem o expoente certo, explicando porque é que os reenviadores de Milgram conseguiam efectivamente encontrar o destinatário. E a neurociência clínica usa hoje coeficientes de mundo pequeno (σ, ω) como biomarcadores: tanto a doença de Alzheimer como a esquizofrenia mostram desvios mensuráveis face à assinatura saudável de mundo pequeno.",
        },
      ],
    },
  },
  storyLabels: {
    nowTryIt: "Agora experimenta.",
    readyToFly: "Pronto para voar?",
    yourTurn: "É a tua vez.",
    stepIntoIt: "Entra.",
    buildWithOne: "Constrói com uma só pedra.",
  },
};
