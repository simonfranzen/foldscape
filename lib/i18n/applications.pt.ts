import type { TopicApplications } from "../topicApplications";

export const applications: TopicApplications = {
  sat: [
    {
      domain: "Verificação de hardware e chips",
      description:
        "Antes de um chip ser fabricado, as verificações de equivalência e de propriedades são compiladas em instâncias SAT/SMT; a Intel, a AMD e a Apple executam-nas milhões de vezes por dia. Um erro não detectado num conjunto de máscaras de vários milhões de dólares é catastrófico, por isso a verificação limitada de modelos baseada em SAT é hoje prática padrão em EDA.",
    },
    {
      domain: "Verificação de software e análise de programas",
      description:
        "O Z3 da Microsoft (um solver SMT construído sobre um núcleo SAT) verifica controladores, encontra falhas de segurança e confirma que as otimizações do compilador preservam o significado. SAT/SMT sustenta a execução simbólica e grande parte da análise estática moderna.",
    },
    {
      domain: "Planeamento, escalonamento e configuração",
      description:
        "Os planeadores de IA, a criação de horários e os configuradores de produtos (que opções de carro são compatíveis entre si?) codificam as suas restrições como cláusulas booleanas e entregam-nas a um solver de SAT, muitas vezes mais rápido que um algoritmo à medida.",
    },
    {
      domain: "Criptanálise",
      description:
        "Codificar a lógica de uma cifra como fórmula FNC permite a um solver de SAT procurar chaves ou colisões; ataques SAT já analisaram versões com rondas reduzidas de funções de hash e cifras de fluxo.",
    },
  ],
  mandelbrot: [
    {
      domain: "Arte generativa e motion graphics",
      description:
        "Cineastas e artistas digitais fazem zoom dentro do conjunto de Mandelbrot para produzir fundos para tudo, desde videoclipes até sequências de abertura das keynotes da Apple.",
    },
    {
      domain: "Antenas fractais",
      description:
        "Bordos do tipo Mandelbrot/Julia são usados em algumas antenas multibanda compactas (por exemplo nos primeiros módulos Bluetooth), porque a forma autossemelhante ressoa em muitas frequências.",
    },
    {
      domain: "Ensino",
      description:
        "Exemplo universitário padrão para dinâmica complexa, caos determinístico e a fronteira entre ordem e caos.",
    },
    {
      domain: "Análogos naturais",
      description:
        "Linhas de costa, cumeadas montanhosas, folhas de feto e floretes de brócolos mostram a mesma estrutura de bordo autossemelhante: era exactamente o ponto de Mandelbrot acerca da geometria fractal.",
    },
  ],
  life: [
    {
      domain: "Ensino de informática",
      description:
        "Qualquer currículo de informática, do MIT 6.001 aos clubes do secundário, usa o Life de Conway para ensinar emergência, autómatos celulares e completude de Turing numa única tarde.",
    },
    {
      domain: "Arte generativa",
      description:
        "Designers usam o Life e as suas variantes (HighLife, Day & Night…) para gerar visuais em permanente mudança para videoclipes, instalações e protectores de ecrã.",
    },
    {
      domain: "Modelação de biologia discreta",
      description:
        "Demografia, dinâmica presa-predador e propagação epidémica são por vezes prototipadas em grelhas tipo Life antes de passar a modelos baseados em agentes mais ricos.",
    },
    {
      domain: "Bricolagem de hardware",
      description:
        "Projectos em FPGA e microcontrolador renderizam frequentemente o Life em matrizes LED como «olá mundo» do hardware celular paralelo.",
    },
  ],
  nand: [
    {
      domain: "Dentro de cada chip",
      description:
        "Desde o silício Apple série M até aos microcontroladores industriais, todos os minutos são gravados no silício milhares de milhões de portas NAND. Muitos ASIC digitais são sintetizados apenas em NAND.",
    },
    {
      domain: "Memória flash",
      description:
        "A memória flash NAND (pens USB, SSD, smartphones) deve o nome e a arquitectura às portas NAND organizadas em matrizes de transístores de porta flutuante.",
    },
    {
      domain: "Cursos de hardware",
      description:
        "O curso nand2tetris constrói um computador completo a partir de um único chip NAND, utilizado em mais de 100 universidades.",
    },
    {
      domain: "Lógica embebida",
      description:
        "Os circuitos integrados 74HC00 com quatro portas NAND discretas ainda hoje são produzidos para glue logic simples, deslocadores de nível e osciladores em PCB amadoras.",
    },
  ],
  iota: [
    {
      domain: "Interpretadores de combinadores",
      description:
        "Os compiladores de linguagens funcionais (por exemplo o Lazy K) compilam programas em cálculo lambda para expressões puras de combinadores (ao estilo Iota) durante a geração de código.",
    },
    {
      domain: "Linguagens esotéricas",
      description:
        "O Iota e o seu irmão Jot são linguagens de programação minimalistas usadas para estudar a menor sintaxe Turing-completa possível.",
    },
    {
      domain: "Ensino do cálculo lambda",
      description:
        "As universidades usam o Iota para mostrar que basta um único combinador, separando assim sintaxe e poder computacional.",
    },
  ],
  rule110: [
    {
      domain: "Wolfram Physics Project",
      description:
        "O programa de Stephen Wolfram para encontrar a regra subjacente do universo cita explicitamente a Regra 110 como prova de que regras minúsculas podem ser universalmente computacionais.",
    },
    {
      domain: "Ensino da computação formal",
      description:
        "Citada em qualquer introdução moderna aos autómatos celulares como o mais simples sistema universal conhecido: uma máquina de Turing em formato de tweet.",
    },
    {
      domain: "Ruído procedural de texturas",
      description:
        "Algumas bibliotecas de shaders usam a Regra 110 (e a 30) como fonte barata de ruído 1D complexo para gráficos generativos estilizados.",
    },
  ],
  logistic: [
    {
      domain: "Biologia das populações",
      description:
        "A equação logística contínua modela populações estreitamente limitadas de bactérias, leveduras e até alguns mamíferos; o mapa discreto é ensinado em todos os cursos de ecologia quantitativa.",
    },
    {
      domain: "Epidemiologia",
      description:
        "O crescimento epidémico limitado (com capacidade de suporte = pool de susceptíveis) segue curvas logísticas; as curvas acumuladas de casos de COVID-19 foram um exemplo de manual.",
    },
    {
      domain: "Aprendizagem automática",
      description:
        "Os escalonadores de taxa de aprendizagem em deep learning caem por vezes no mesmo caos por duplicação de período quando a taxa é demasiado grande; o mapa logístico dá a intuição.",
    },
    {
      domain: "Neurociência",
      description:
        "Os modelos de taxa de disparo neuronal com correntes de entrada elevadas bifurcam exactamente como o mapa logístico, prevendo o aparecimento de disparos irregulares.",
    },
    {
      domain: "Clima e meteorologia",
      description:
        "A duplicação de período ao estilo Feigenbaum foi reproduzida experimentalmente em células de convecção, mostrando o mesmo caminho universal para a turbulência.",
    },
  ],
  lorenz: [
    {
      domain: "Previsão meteorológica",
      description:
        "Os serviços operacionais de previsão recorrem a métodos de ensemble porque a atmosfera partilha a sensibilidade de Lorenz às condições iniciais: a previsibilidade colapsa ao fim de cerca de 14 dias.",
    },
    {
      domain: "Modelação climática",
      description:
        "O artigo de Lorenz de 1963 deu origem à teoria moderna do caos e molda a forma como lemos os limites de previsibilidade das simulações climáticas de longo prazo.",
    },
    {
      domain: "Ensino",
      description:
        "Qualquer cadeira de licenciatura em sistemas dinâmicos visualiza o atractor de Lorenz como o atractor estranho canónico.",
    },
    {
      domain: "Comunicação segura",
      description:
        "Esquemas de cifragem baseados em caos usaram sincronização ao estilo Lorenz para ocultar sinais: nicho, mas real (Cuomo e Oppenheim, 1993).",
    },
  ],
  fourier: [
    {
      domain: "MP3, AAC, Opus",
      description:
        "Todos os codecs modernos de áudio com perdas transformam janelas curtas de som para o domínio da frequência, descartam as componentes inaudíveis e transformam de novo.",
    },
    {
      domain: "JPEG e HEIC",
      description:
        "Cada bloco de 8×8 pixels de um JPEG é guardado como coeficientes da transformada discreta do cosseno, daí os padrões horizontais e verticais do ringing JPEG.",
    },
    {
      domain: "Ressonância magnética",
      description:
        "Uma máquina de ressonância magnética mede literalmente coeficientes de Fourier (o espaço k) dos teus tecidos e transforma-os de volta na imagem que vês na consulta.",
    },
    {
      domain: "Wi-Fi, 5G, DSL",
      description:
        "As transmissões sem fios e por cabo modernas usam OFDM, que distribui os dados por milhares de portadoras sinusoidais cuidadosamente espaçadas: engenharia de Fourier no estado puro.",
    },
    {
      domain: "Voz e ML",
      description:
        "As features mel-espectrograma (áudio transformado por Fourier) são a entrada de quase todos os modelos de reconhecimento de voz e de assistentes vocais.",
    },
  ],
  euler: [
    {
      domain: "Processamento de sinal",
      description:
        "Qualquer manual de DSP usa e^{iωt} como sinusoide complexa canónica; a FFT, a transformada Z e o projecto de filtros vivem todos sobre a fórmula de Euler.",
    },
    {
      domain: "Mecânica quântica",
      description:
        "As funções de onda são exponenciais complexas; os factores de fase e^{iθ} transportam os padrões de interferência que tornam quântica a mecânica quântica.",
    },
    {
      domain: "Análise de circuitos em corrente alternada",
      description:
        "As engenharias eléctricas modelam tensões e correntes alternadas como exponenciais complexas; a aritmética de impedâncias com fasores é aplicação directa da fórmula de Euler.",
    },
    {
      domain: "Teoria do controlo",
      description:
        "A estabilidade dos sistemas com realimentação lê-se na posição dos pólos no plano complexo; a fórmula de Euler é a ponte entre tempo e frequência.",
    },
  ],
  banach: [
    {
      domain: "Ensino da teoria de conjuntos",
      description:
        "Banach-Tarski é o exemplo de manual de por que o Axioma da Escolha é controverso, usado em todos os cursos de mestrado em análise real.",
    },
    {
      domain: "Fundamentos da matemática",
      description:
        "Motivou no século XX o trabalho sobre fundamentos alternativos da teoria de conjuntos (construtivismo, intuicionismo) e influenciou as demonstrações verificadas por computador.",
    },
    {
      domain: "Filosofia da matemática",
      description:
        "Invocado com frequência em debates sobre o realismo matemático, o significado de «infinito» e os limites da intuição.",
    },
  ],
  lsystem: [
    {
      domain: "Plantas procedurais em jogos e cinema",
      description:
        "Árvores, fetos e relva em títulos como O Rei Leão (1994), Avatar (2009) e inúmeros jogos modernos são gerados a partir de L-systems através do SpeedTree e middleware semelhante.",
    },
    {
      domain: "Arquitectura e CAD",
      description:
        "As ferramentas de arquitectura generativa (Grasshopper para Rhino) usam L-systems para fazer crescer estruturas ramificadas, fachadas e redes de ruas.",
    },
    {
      domain: "Investigação em biologia vegetal",
      description:
        "Quem investiga biologia vegetal ajusta L-systems a espécies reais (por exemplo a topologia da macieira) para estudar dinâmica de crescimento, competição pela luz e optimização de rendimento.",
    },
    {
      domain: "Composição musical",
      description:
        "Quem compõe mapeia cadeias de um L-system para eventos MIDI, fazendo crescer algoritmicamente temas que desenvolvem autossemelhança fractal ao longo do tempo.",
    },
  ],
  wang: [
    {
      domain: "Gráficos em tempo real",
      description:
        "Os conjuntos de mosaicos de Wang permitem empacotar texturas não repetitivas (relva, tijolo, areia) em atlas muito pequenos, importante em dispositivos com pouca memória, como GPU móveis.",
    },
    {
      domain: "Design procedural de níveis",
      description:
        "Os motores de jogo (Houdini, motores roguelike feitos por medida) usam mosaicos de Wang para montar grandes mapas de masmorras e mundos a partir de pequenas peças modulares, sem costuras visíveis.",
    },
    {
      domain: "Materiais e quasicristais",
      description:
        "A teoria dos mosaicos de Wang sobrepõe-se em parte à matemática dos quasicristais: ambas produzem arranjos infinitos aperiódicos.",
    },
  ],
  collatz: [
    {
      domain: "Problema em aberto da matemática pura",
      description:
        "Figura entre os problemas em aberto mais famosos da teoria elementar dos números; verificado por computador até 2,95×10²⁰ em 2024.",
    },
    {
      domain: "Computação distribuída",
      description:
        "O projecto BOINC / collatzconjecture.org procura um contraexemplo em crowdsourcing usando tempo de GPU doado por voluntários.",
    },
    {
      domain: "Pedagogia",
      description:
        "Usado em demonstrações de «truques numéricos» no ensino básico e em projectos de investigação de licenciatura sobre sucessões inteiras.",
    },
  ],
  doublependulum: [
    {
      domain: "Robótica",
      description:
        "Os braços robóticos de dois elos são matematicamente pêndulos duplos; compreender o seu acoplamento não linear é essencial para o controlo estável dos manipuladores industriais.",
    },
    {
      domain: "Biomecânica",
      description:
        "Os membros humanos durante a marcha, o lançamento e os gestos ginásticos são modelados como sistemas multi-pêndulo para investigação em reabilitação e próteses.",
    },
    {
      domain: "Museus de ciência",
      description:
        "As exposições de pêndulo duplo nos museus (por exemplo Exploratorium, Deutsches Museum) mostram fisicamente o efeito borboleta ao público.",
    },
    {
      domain: "Acrobacia e rigging",
      description:
        "O Cirque du Soleil e quem faz rigging teatral precisa de entender a dinâmica de pêndulo-sobre-pêndulo para coreografias seguras de trapézio e tecidos aéreos.",
    },
  ],
  bzr: [
    {
      domain: "Arritmias cardíacas",
      description:
        "Padrões de ondas em espiral muito semelhantes às espirais BZR observam-se à superfície do coração durante a fibrilhação, centrais para a investigação e o projecto de desfibrilhadores.",
    },
    {
      domain: "Neurociência",
      description:
        "A depressão alastrante cortical (uma onda de despolarização neural ligada à enxaqueca) é modelada como meio excitável do tipo BZR.",
    },
    {
      domain: "Ensino da química",
      description:
        "A BZR é a mais impressionante demonstração de «química viva» que um professor de química do secundário pode mostrar: oscilação visível dentro de um balão.",
    },
    {
      domain: "Teoria com Nobel",
      description:
        "Ilya Prigogine ganhou o Nobel de 1977 pela teoria das estruturas dissipativas, alicerçada em sistemas como a BZR.",
    },
  ],
  turingpattern: [
    {
      domain: "Biologia do desenvolvimento",
      description:
        "As riscas do peixe-zebra, o espaçamento dos folículos pilosos no ratinho, a formação das impressões digitais e o padrão dos dedos em embriões de vertebrados foram medidos e seguem dinâmicas de Turing.",
    },
    {
      domain: "Filotaxia vegetal",
      description:
        "As disposições em espiral das sementes do girassol, das escamas das pinhas e dos ananases emergem de reacção-difusão mais ângulo dourado: química de Turing numa superfície em crescimento.",
    },
    {
      domain: "Arte generativa e gráficos",
      description:
        "Os padrões de reacção-difusão são amplamente usados como ruído procedural de textura (pele, casca, coral) em ferramentas 3D como o Substance Designer e o Houdini.",
    },
    {
      domain: "Libertação de fármacos e materiais",
      description:
        "Microestruturas auto-organizadas em membranas poliméricas e revestimentos de libertação de fármacos são desenhadas a partir de instabilidades do tipo Turing.",
    },
  ],
  sierpinski: [
    {
      domain: "Antenas fractais",
      description:
        "As antenas com triângulo de Sierpiński são produtos comerciais: telemóveis, routers Wi-Fi e receptores GPS usam patches fractais multibanda que ressoam em muitas frequências num espaço reduzido.",
    },
    {
      domain: "Permutadores de calor",
      description:
        "Canais ramificados ao estilo Sierpiński aparecem em placas de arrefecimento impressas para LED de alta potência e arrefecimento de chips, maximizando a área de superfície.",
    },
    {
      domain: "Compressão e gráficos",
      description:
        "Os sistemas de funções iteradas (IFS ao estilo Sierpiński) estão na base dos algoritmos de compressão fractal de imagem, ainda em uso em codificadores de nicho para imagens aéreas.",
    },
    {
      domain: "Redes",
      description:
        "O encaminhamento IP hierárquico e as topologias em árvore herdam propriedades fractais de escala ao estilo Sierpiński para balanceamento de carga.",
    },
  ],
  chaosgame: [
    {
      domain: "Bioinformática",
      description:
        "A Chaos Game Representation (CGR) é uma forma padrão de visualizar sequências de ADN: cada nucleótido empurra um ponto para um dos quatro cantos de um quadrado; as espécies agrupam-se em assinaturas fractais reconhecíveis.",
    },
    {
      domain: "Compressão fractal",
      description:
        "A compressão fractal de imagem de Barnsley codifica as imagens como um pequeno conjunto de aplicações contractivas recuperadas através do jogo do caos.",
    },
    {
      domain: "Texturização procedural",
      description:
        "As saídas do jogo do caos (variantes do feto de Barnsley) são muito usadas para folhagem procedural e pinceladas estilizadas.",
    },
  ],
  penrose: [
    {
      domain: "Quasicristais",
      description:
        "A descoberta por Dan Shechtman em 1982 dos quasicristais metálicos (Nobel 2011) foi compreendida graças aos pavimentos de Penrose: a mesma matemática de simetria quíntupla governa ambos.",
    },
    {
      domain: "Arquitectura",
      description:
        "A fachada da Storey Hall em Melbourne e vários padrões matemático-islâmicos do Palácio de Topkapı usam geometria aperiódica ao estilo Penrose.",
    },
    {
      domain: "Ciência dos materiais",
      description:
        "Existem hoje revestimentos quasicristalinos comerciais (por exemplo em frigideiras antiaderentes Sjöbo) que tiram partido de arranjos atómicos ao estilo dos pavimentos de Penrose.",
    },
    {
      domain: "Criptografia",
      description:
        "Foram recentemente propostos geradores pseudoaleatórios que usam sequências de pavimentos aperiódicos para amostragem de baixa discrepância.",
    },
  ],
  apollonian: [
    {
      domain: "Empacotamento granular",
      description:
        "A forma como areia, gravilha e pós farmacêuticos enchem os recipientes é modelada com empacotamentos esféricos ao estilo apoloniano, chave em betão, comprimidos e metalurgia dos pós.",
    },
    {
      domain: "Teoria dos números",
      description:
        "Os empacotamentos apolonianos inteiros são estudados pela teoria analítica dos números: trabalhos de Sarnak, Bourgain e Kontorovich produziram novos resultados sobre curvaturas primas.",
    },
    {
      domain: "Física de espumas e emulsões",
      description:
        "As estruturas de espuma (espuma de cerveja, emulsões alimentares, alvéolos pulmonares) herdam, na sua formação, restrições de empacotamento ao estilo apoloniano.",
    },
    {
      domain: "Design gráfico",
      description:
        "Logótipos, cartazes e desenhos para tatuagens usam os crivos apolonianos para uma geometria radial marcante.",
    },
  ],
  phi: [
    {
      domain: "Filotaxia vegetal",
      description:
        "As espirais das sementes do girassol, as escamas das pinhas e a disposição das folhas na maioria das plantas convergem para o ângulo dourado, verificado em milhares de espécies.",
    },
    {
      domain: "Fracções contínuas",
      description:
        "φ tem o desenvolvimento em fracção contínua mais simples [1;1,1,…], o que o torna o número «mais irracional», conceito-chave para a teoria KAM em mecânica clássica.",
    },
    {
      domain: "Quasicristais e Penrose",
      description:
        "As razões entre lados nos pavimentos de Penrose (e o factor de inflação) são exactamente φ; a mesma razão aparece em quasicristais reais descobertos na natureza em 2009.",
    },
    {
      domain: "Teoria dos números",
      description:
        "Os números de Fibonacci estão na base do teorema de Zeckendorf e de representações inteiras eficientes usadas em alguns algoritmos de compressão e estruturas de dados.",
    },
    {
      domain: "Cepticismo honesto",
      description:
        "As afirmações de que φ aparece no Parténon, na Mona Lisa, na concha do náutilo ou nas proporções do corpo humano são em grande parte mitos, desmontados, entre outros, por George Markowsky (1992).",
    },
  ],
  buffon: [
    {
      domain: "Integração Monte Carlo",
      description:
        "A agulha de Buffon é a semente histórica dos métodos de Monte Carlo, hoje usados em todo o lado, desde a avaliação financeira (Black-Scholes) até à simulação em física de partículas (Geant4) e ao rendering (path tracing).",
    },
    {
      domain: "Simulação física",
      description:
        "A amostragem aleatória de integrais em dimensão elevada em QCD na rede, engenharia nuclear e projecto de reactores estende a lógica de Buffon a milhões de dimensões.",
    },
    {
      domain: "Computação gráfica",
      description:
        "A amostragem estratificada de raios de luz nos modernos path tracers (Pixar, Cycles, Unreal Lumen) descende em linha directa da agulha de Buffon.",
    },
    {
      domain: "Ensino da estatística",
      description:
        "Demonstração introdutória padrão de probabilidades; ainda hoje realizada em aulas práticas de estatística de licenciatura em todo o mundo.",
    },
  ],
  hilberthotel: [
    {
      domain: "Teoria de conjuntos e ensino",
      description:
        "Analogia canónica para compreender a aritmética cardinal e a diferença entre infinitos numeráveis e não numeráveis.",
    },
    {
      domain: "Programar estruturas infinitas",
      description:
        "As listas preguiçosas infinitas em Haskell, os geradores em Python e os streams em Scala ecoam os rearranjos ao estilo hotel de Hilbert do infinito numerável.",
    },
    {
      domain: "Divulgação científica",
      description:
        "Vídeo da TED-Ed, Vsauce, PBS Infinite Series: a explicação moderna do infinito mais partilhada.",
    },
  ],
  gabrielshorn: [
    {
      domain: "Ensino do cálculo",
      description:
        "Exemplo padrão do início do cálculo de um integral impróprio contraintuitivo, presente em qualquer manual de cálculo do segundo ano.",
    },
    {
      domain: "Filosofia da matemática",
      description:
        "Citado em debates sobre o significado dos paradoxos geométricos e os limites da intuição física, experiência mental fundadora.",
    },
    {
      domain: "Microfluídica",
      description:
        "Análogos reais com fluxo capilar para canais cada vez mais estreitos (dispositivos microfluídicos) defrontam-se com os casos limite que o corno de Gabriel formaliza.",
    },
  ],
  cantor: [
    {
      domain: "Teoria da computabilidade",
      description:
        "A diagonal de Cantor produz directamente a prova do problema da paragem de Turing e os teoremas de incompletude de Gödel, pedras angulares da informática teórica.",
    },
    {
      domain: "Teoria das linguagens de programação",
      description:
        "Usada para mostrar que não existe um sistema de tipos «universal» que decida a verificação de tipos para todos os programas (teorema de Rice).",
    },
    {
      domain: "Criptografia e complexidade",
      description:
        "Os argumentos de diagonalização estão na base dos resultados modernos da teoria da complexidade: separações entre P, NP, EXP.",
    },
    {
      domain: "Filosofia da matemática",
      description:
        "O argumento de Cantor virou do avesso as visões aristotélica e kantiana do infinito, moldando a lógica e a filosofia analítica do século XX.",
    },
  ],
  boids: [
    {
      domain: "Efeitos visuais no cinema",
      description:
        "Batman Returns (enxame de morcegos de 1992), O Rei Leão (debandada de gnus de 1994) e inúmeros filmes modernos usam Boids, normalmente via Massive ou Houdini.",
    },
    {
      domain: "Enxames de drones",
      description:
        "Os shows de drones recordistas da Intel (Olimpíadas de PyeongChang 2018, Olimpíadas de Paris 2024) usam regras derivadas dos Boids em grande escala.",
    },
    {
      domain: "Simulação de multidões",
      description:
        "Os ateliers de arquitectura simulam evacuações de estádios e fluxos em centros comerciais com agentes ao estilo Boids, em uso no planeamento de estádios desde os anos 2000.",
    },
    {
      domain: "Enxames robóticos",
      description:
        "Os laboratórios de investigação usam regras ao estilo Boids para enxames robóticos autónomos em busca e salvamento e em monitorização agrícola.",
    },
    {
      domain: "Natureza real",
      description:
        "Estudos empíricos sobre murmurações de estorninhos (Cavagna et al., 2010), cardumes e manadas confirmam regras muito próximas dos Boids originais.",
    },
  ],
  aizawa: [
    {
      domain: "Investigação em sistemas dinâmicos",
      description:
        "O Aizawa pertence a uma família de atractores estranhos 3D usados para testar integradores numéricos, algoritmos de visualização e métodos de detecção de caos.",
    },
    {
      domain: "Arte matemática",
      description:
        "Os artistas generativos renderizam os atractores de Aizawa, Thomas e Halvorsen como plots, gravuras e animações vendidos na Etsy e em feiras de arte.",
    },
    {
      domain: "Ensino",
      description:
        "Cada vez mais usado a par do Lorenz nos cursos de mestrado em sistemas dinâmicos para mostrar uma fauna mais ampla de formas caóticas.",
    },
  ],
  dla: [
    {
      domain: "Electroquímica",
      description:
        "Os depósitos de zinco, cobre e outros metais obtidos em células electrolíticas formam dendrites do tipo DLA, directamente relevantes para galvanização, projecto de baterias (dendrites de lítio) e corrosão.",
    },
    {
      domain: "Crescimento cristalino",
      description:
        "A formação de flocos de neve, o gelo nas janelas e as dendrites minerais nas rochas: todas exibem leis de escala DLA.",
    },
    {
      domain: "Biologia",
      description:
        "As frentes de colónias bacterianas em placas de ágar, os cones de crescimento neuronal e a fronteira de alguns tumores seguem regras do tipo DLA.",
    },
    {
      domain: "Física dos relâmpagos",
      description:
        "A ramificação dos relâmpagos e os padrões de ruptura dieléctrica são bem modelados pela DLA.",
    },
  ],
  langton: [
    {
      domain: "Vida artificial",
      description:
        "A formiga de Langton é um exemplo fundador do campo da vida artificial que ele ajudou a fundar no Santa Fe Institute.",
    },
    {
      domain: "Informática teórica",
      description:
        "Usada como exemplo mínimo de computação universal em máquinas de Turing 2D; ainda hoje citada em artigos fundadores de complexidade.",
    },
    {
      domain: "Ensino",
      description:
        "Exemplo introdutório favorito nos cursos de autómatos celulares: a fase «auto-estrada» é um dos fenómenos emergentes mais acessíveis da informática.",
    },
  ],
  pascalmod: [
    {
      domain: "Teoria dos números",
      description:
        "O teorema de Lucas (1878) alimenta directamente algoritmos eficientes para coeficientes binomiais módulo primo, usados em criptografia, combinatória de palavras e programação competitiva.",
    },
    {
      domain: "Teoria de códigos",
      description:
        "Os códigos correctores Reed-Muller e BCH apoiam-se na maquinaria dos coeficientes binomiais módulo p; estão nos códigos QR, nas sondas de espaço profundo (Mariner 9, Voyager) e na TV digital DVB-T.",
    },
    {
      domain: "Artes visuais",
      description:
        "Pascal mod 2 é a origem algébrica do triângulo de Sierpiński, vendido em poster, tecido em tapetes e usado em instalações de galeria.",
    },
  ],
  sternbrocot: [
    {
      domain: "Música por computador e afinação",
      description:
        "Quem compõe música microtonal usa Stern-Brocot para encontrar aproximações temperadas das razões da entoação justa, central para a música xenarmónica.",
    },
    {
      domain: "Projecto de engrenagens em robótica",
      description:
        "A procura das melhores aproximações racionais para razões de transmissão percorre a árvore de Stern-Brocot para encontrar reduções mecânicas eficientes.",
    },
    {
      domain: "Sistemas de calendário",
      description:
        "As regras de ano bissexto baseadas em fracções contínuas (calendário persa, correcções gregorianas propostas) derivam das medianas de Stern-Brocot.",
    },
    {
      domain: "Renderização de imagem",
      description:
        "A amostragem subpixel e a moderna rasterização de tipos de letra usam medianas ao estilo Stern-Brocot para escolher as razões de cobertura de pixel.",
    },
  ],
  ulam: [
    {
      domain: "Teoria dos números pura",
      description:
        "Visualizar os primos através de espirais ao estilo de Ulam continua a inspirar novas conjecturas sobre densidades de primos polinomiais (Hardy-Littlewood, Sato-Tate).",
    },
    {
      domain: "Ensino",
      description:
        "Exposição habitual em museus de matemática e exploração introdutória em cursos de teoria dos números.",
    },
    {
      domain: "Arte generativa",
      description:
        "Obras derivadas da espiral de Ulam aparecem em exposições de artistas (Roman Verostko, Tristan Perich).",
    },
  ],
  cardioid: [
    {
      domain: "Engenharia de áudio",
      description:
        "Os microfones cardióides (os usados por qualquer podcaster ou profissional de broadcasting) devem o nome ao padrão de captação cardióide: sensíveis à frente e surdos atrás.",
    },
    {
      domain: "Projecto de antenas",
      description:
        "Alguns padrões de directividade de antenas são cardióides; comuns em VHF marítimo e equipamento de radiogoniometria.",
    },
    {
      domain: "Arquitectura e iluminação",
      description:
        "Os reflectores cardióides são usados na iluminação clássica de teatro (PAR cans) para projectar feixes assimétricos.",
    },
    {
      domain: "Ligação com Mandelbrot",
      description:
        "O bolbo principal do conjunto de Mandelbrot é exactamente uma cardióide; compreender a forma ilumina o diagrama de bifurcação de Mandelbrot.",
    },
  ],
  galton: [
    {
      domain: "Ensino da estatística",
      description:
        "A tábua de Galton é a demonstração canónica do teorema do limite central, presente em quase todos os museus de ciência (Deutsches Museum, Boston Museum of Science, MOSS Toronto).",
    },
    {
      domain: "Quincunce em genética",
      description:
        "Galton construiu a tábua original para tornar visível a estatística hereditária ao público vitoriano; lançou as bases da biometria e da genética estatística.",
    },
    {
      domain: "Plinko e game design",
      description:
        "As tábuas de Galton inspiraram o jogo televisivo Plinko e os modernos jogos móveis de pachinko e de slot, tanto físicos como digitais.",
    },
    {
      domain: "Análise de tolerâncias na indústria",
      description:
        "Os cálculos estatísticos de cadeias de tolerâncias em engenharia mecânica invocam directamente a lógica do teorema do limite central visualizada pela tábua de Galton.",
    },
  ],
  magpendulum: [
    {
      domain: "Demonstrações de caos",
      description:
        "O brinquedo de secretária «pêndulo de três ímanes» é a mais popular demonstração física das bacias de atracção fractais, vendido pela ThinkGeek, Nikola Labs e por muitas lojas de presentes científicos.",
    },
    {
      domain: "Investigação em levitação magnética",
      description:
        "A dinâmica dos pêndulos com íman permanente está na base dos comboios maglev, dos rolamentos magnéticos e dos amortecedores magneto-reológicos.",
    },
    {
      domain: "Ensino",
      description:
        "Demonstração padrão de dinâmica não linear na licenciatura em física; serve para ensinar espaço de fases, dissipação e sensibilidade ao estado final.",
    },
  ],
  godel: [
    {
      domain: "Fundamentos da matemática",
      description:
        "Gödel pôs fim ao programa de Hilbert de mecanização da matemática; remodelou o que o mundo matemático acredita ser demonstrável em princípio.",
    },
    {
      domain: "Informática",
      description:
        "A indefinibilidade da verdade de Tarski, o problema da paragem de Turing e o teorema de Rice são descendentes directos, presentes em qualquer cadeira de licenciatura em lógica e computabilidade.",
    },
    {
      domain: "Filosofia da mente",
      description:
        "O argumento de Penrose de que a mente humana não é puramente algorítmica (A Nova Mente do Imperador, 1989) apoia-se fortemente em Gödel (controverso mas influente).",
    },
    {
      domain: "Software verificado",
      description:
        "Os assistentes de prova modernos (Coq, Lean, Isabelle) defrontam-se diariamente com os limites de Gödel; toda a sua utilidade reside em formalizar o que é demonstrável dentro de um sistema explícito.",
    },
  ],
  halting: [
    {
      domain: "Compiladores e análise estática",
      description:
        "Os analisadores estáticos modernos (Coverity, Infer, o borrow checker do Rust) têm de renunciar a uma precisão perfeita porque as propriedades não triviais dos programas são indecidíveis: consequência directa do problema da paragem (teorema de Rice).",
    },
    {
      domain: "Antivírus",
      description:
        "Porque é que nenhum antivírus apanha todo o malware: detectar perfeitamente os programas hostis resolveria uma variante do problema da paragem.",
    },
    {
      domain: "Nuvens de computação",
      description:
        "Os autoscalers de nuvem nunca podem garantir que «este trabalho do utilizador termina»; impõem timeouts porque decidir a paragem é impossível.",
    },
    {
      domain: "Ensino",
      description:
        "A introdução canónica à indecidibilidade em todos os cursos de teoria da computação do planeta.",
    },
  ],
  pvsnp: [
    {
      domain: "Criptografia",
      description:
        "Se P = NP, o RSA, o AES, toda a blockchain e o tráfego protegido por TLS seriam quebrados de um dia para o outro: qualquer segredo digital moderno depende de P ≠ NP ser efectivamente verdade.",
    },
    {
      domain: "Optimização",
      description:
        "A logística (encaminhamento da UPS), o projecto de chips (place-and-route) e a procura de hiperparâmetros em aprendizagem automática atacam problemas NP-difíceis com heurísticas porque as soluções exactas são intratáveis.",
    },
    {
      domain: "IA e solvers SAT",
      description:
        "Os modernos solvers SAT/SMT (Z3, MiniSat) resolvem por rotina instâncias NP-difíceis com milhões de variáveis graças a heurísticas engenhosas, mesmo com complexidade exponencial no pior caso.",
    },
    {
      domain: "Bioinformática",
      description:
        "Enovelamento de proteínas, montagem de genomas e reconstrução de árvores filogenéticas são todos NP-difíceis, o que empurra o campo a inventar algoritmos de aproximação e métodos de IA (AlphaFold).",
    },
    {
      domain: "Prémio em aberto",
      description:
        "Um dos sete Problemas do Milénio do Clay, com um prémio de 1.000.000 de dólares para uma prova ou refutação.",
    },
  ],
  rsa: [
    {
      domain: "TLS / HTTPS",
      description:
        "Cada ícone de cadeado no browser envolve, no handshake inicial, RSA ou o seu primo em curvas elípticas (ECDSA), milhares de milhões de vezes por segundo.",
    },
    {
      domain: "Assinaturas digitais",
      description:
        "A App Store da Apple, o Google Play e o Microsoft Update assinam cada lançamento com criptografia de chave pública ao estilo RSA; se fosse falsificável, o malware espalhar-se-ia livremente.",
    },
    {
      domain: "Banca e blockchain",
      description:
        "As mensagens SWIFT, as transacções com chip dos cartões e a maioria das carteiras blockchain assentam em hipóteses de dureza da factorização ou do logaritmo discreto equivalentes ao RSA.",
    },
    {
      domain: "Documentos de identificação",
      description:
        "Os passaportes modernos (ICAO 9303) contêm dados biométricos assinados com RSA; o controlo de fronteiras verifica a assinatura contra as CA nacionais.",
    },
    {
      domain: "Pânico pós-quântico",
      description:
        "O algoritmo de Shor quebra o RSA num computador quântico suficientemente grande; o NIST está em vias de padronizar sucessores pós-quânticos (Kyber, Dilithium).",
    },
  ],
  mobius: [
    {
      domain: "Tapetes industriais",
      description:
        "As correias de transmissão em fita de Möbius desgastam-se uniformemente em ambos os «lados» (só há um!), usadas em velhas tipografias, em fitas modernas de gravação e em alguns sistemas VHS.",
    },
    {
      domain: "Engenharia mecânica",
      description:
        "Foram patenteadas engrenagens de Möbius e resistências em forma de Möbius para reduzir para metade, respectivamente, o desgaste e a indutância.",
    },
    {
      domain: "Investigação em topologia",
      description:
        "A fita de Möbius é a mais simples superfície não orientável, porta de entrada para um vasto campo que classifica todas as superfícies, usado em cosmologia e teoria de cordas.",
    },
    {
      domain: "Arte e arquitectura",
      description:
        "A Fita sem fim de Max Bill, o triângulo do símbolo da reciclagem e arquitectos do México a Astana usam a topologia de Möbius para instalações marcantes.",
    },
    {
      domain: "Química",
      description:
        "As moléculas aromáticas de Möbius (Heilbronner 1964; primeira síntese em 2003) trazem uma meia-torção de π nos seus electrões e mostram propriedades electrónicas que nenhum anel plano consegue ter.",
    },
  ],
  eulerchar: [
    {
      domain: "Computação gráfica",
      description:
        "A validação de malhas (Blender, Maya) compara V−A+F com o χ esperado para detectar buracos ou geometria duplicada antes da impressão 3D.",
    },
    {
      domain: "Topologia dos dados",
      description:
        "As pipelines de homologia persistente usam características de Euler para sintetizar a forma de nuvens de pontos em alta dimensão, aplicado em genómica, redes de sensores e cosmologia.",
    },
    {
      domain: "Arquitectura",
      description:
        "As cúpulas geodésicas de Buckminster Fuller (Spaceship Earth em Epcot, Biosphère de Montreal) são desenhadas para que V−A+F=2 force exactamente 12 pentágonos entre os hexágonos.",
    },
    {
      domain: "Design da bola de futebol",
      description:
        "A clássica bola em icosaedro truncado tem 12 pentágonos e 20 hexágonos; a fórmula de Euler explica por que são exactamente 12, nem um a menos.",
    },
    {
      domain: "Física de partículas",
      description:
        "O teorema do índice de Atiyah-Singer, fundamental para a teoria de gauge moderna, generaliza a fórmula de Euler e liga topologia e equações diferenciais.",
    },
  ],
  konigsberg: [
    {
      domain: "Nascimento da teoria de grafos",
      description:
        "Königsberg deu o pontapé de saída a todo o campo: a teoria de grafos está hoje na base do PageRank do Google, da análise de redes sociais, do layout de chips e do planeamento de rotas.",
    },
    {
      domain: "Sequenciação de ADN",
      description:
        "Os algoritmos de caminho euleriano inspirados em Königsberg são o cavalo de tracção da montagem moderna de genomas (Pevzner e Tang, 2001; usados no SPAdes, Velvet, megahit).",
    },
    {
      domain: "Optimização de rotas",
      description:
        "Carteiros, camiões do lixo e limpa-neves resolvem o problema do carteiro chinês, descendente directo das pontes de Königsberg.",
    },
    {
      domain: "Turismo",
      description:
        "Caliningrado (a actual Königsberg) explora turisticamente as pontes; quem visita tenta o passeio, ainda que só cinco das sete originais tenham sobrevivido à Segunda Guerra Mundial.",
    },
  ],
  fourcolor: [
    {
      domain: "Desenho de mapas",
      description:
        "Cartógrafos e engenheiros SIG usam realmente algoritmos de coloração a quatro cores em mapas políticos, atlas por país e visualização meteorológica.",
    },
    {
      domain: "Redes móveis",
      description:
        "A atribuição de frequências entre torres de telemóvel reduz-se a uma coloração de grafos; o teorema das quatro cores marca o caso limite para certos arranjos planares.",
    },
    {
      domain: "Escalonamento",
      description:
        "Os calendários de exames universitários, a atribuição de salas de conferência e os calendários desportivos são todos problemas de coloração de grafos; as variantes planares herdam o limite das quatro cores.",
    },
    {
      domain: "Matemática verificada por computador",
      description:
        "Em conjunto com a conjectura de Kepler, o teorema das quatro cores foi um marco da prova assistida por computador: a cultura dos assistentes de prova (Coq, Lean) busca aqui a sua legitimidade.",
    },
  ],
  smallworld: [
    {
      domain: "Redes sociais",
      description:
        "A funcionalidade «contactos de 2.º grau» do LinkedIn, as cascatas de retweets do Twitter e os «pessoas que talvez conheças» do Facebook tiram partido da estrutura de mundo pequeno para encontrar relevância.",
    },
    {
      domain: "Modelos epidémicos",
      description:
        "A modelação da propagação da COVID-19, as apps de rastreio de contactos e as estratégias de vacinação usam modelos de rede de mundo pequeno para prever a dinâmica de surtos.",
    },
    {
      domain: "Investigação cerebral",
      description:
        "Estudos de ressonância magnética funcional mostram que o conectoma humano é uma rede de mundo pequeno; o coeficiente de mundo pequeno é hoje um biomarcador padrão na investigação sobre Alzheimer e esquizofrenia.",
    },
    {
      domain: "Encaminhamento da Internet",
      description:
        "O grafo dos sistemas autónomos da Internet tem propriedades de mundo pequeno; o BGP e os CDN modernos (Cloudflare, Fastly) tiram partido das curtas distâncias em saltos.",
    },
    {
      domain: "Six Degrees of Kevin Bacon",
      description:
        "O jogo cinéfilo de 1994 e o site do Bacon Number são artefactos pop da teoria do mundo pequeno; quem faz matemática disputa números de Erdős baixos.",
    },
  ],
  diffusion: [
    {
      domain: "Geração de imagens",
      description:
        "Stable Diffusion, Midjourney, DALL·E 3 e Imagen são todos modelos de difusão latente. Escreves um prompt e o modelo percorre ruído gaussiano até uma imagem consistente com o texto.",
    },
    {
      domain: "Geração de vídeo",
      description:
        "Sora, Veo e Runway estendem a mesma matemática de difusão a três dimensões (altura × largura × tempo), para que o denoiser aprenda coerência espácio-temporal além da aparência.",
    },
    {
      domain: "Conceção de fármacos e proteínas",
      description:
        "O RFdiffusion (laboratório Baker) e o Chroma geram novos esqueletos proteicos a remover ruído sobre coordenadas 3D em vez de píxeis; candidatos publicados foram sintetizados e dobram corretamente.",
    },
    {
      domain: "Áudio e voz",
      description:
        "AudioLDM, Riffusion e a linha de síntese vocal ElevenLabs/Vall-E usam difusão 1D sobre formas de onda ou espectrogramas para gerar música e vozes naturais a partir de texto.",
    },
    {
      domain: "Física e termodinâmica",
      description:
        "O processo direto é literalmente dinâmica de Langevin: o calendário de ruído reflete um sistema a relaxar para o equilíbrio térmico. O artigo original de Sohl-Dickstein (2015) foi formulado como termodinâmica fora do equilíbrio.",
    },
  ],
  riemann: [
    {
      domain: "Teorema dos números primos",
      description:
        "O termo de erro na contagem de primos abaixo de N é controlado pelos zeros de ζ; a hipótese de Riemann equivale ao limite mais apertado possível sobre quão irregularmente os primos estão distribuídos.",
    },
    {
      domain: "Criptografia",
      description:
        "RSA, a criptografia de curvas elípticas e a dureza da factorização dependem de hipóteses sobre a distribuição dos primos; enunciados RH-equivalentes alimentam os melhores limites conhecidos sobre a segurança criptográfica.",
    },
    {
      domain: "Caos quântico",
      description:
        "A estatística dos espaçamentos entre zeros de zeta coincide com a dos valores próprios de grandes matrizes hermíticas aleatórias, as mesmas usadas para modelar os níveis de energia de núcleos pesados. A conjectura de Montgomery-Dyson (1972) é uma das pontes mais surpreendentes da matemática.",
    },
    {
      domain: "Numérica verificada por computador",
      description:
        "Os primeiros 10^13 zeros não triviais foram calculados sobre a recta crítica (Xavier Gourdon, 2004 e sucessores). Nenhuma campanha de verificação alguma vez encontrou contraexemplo a RH.",
    },
    {
      domain: "Divulgação e prestígio dos problemas em aberto",
      description:
        "Riemann é o problema em aberto mais famoso fora de Fermat: um Clay Millennium Prize (1 M$), aparições recorrentes na ficção (Uma Mente Brilhante, A música dos primos) e um fluxo constante de «provas» que não sobrevivem à revisão por pares.",
    },
  ],
  backprop: [
    {
      domain: "Aprendizagem profunda",
      description:
        "Toda rede neuronal moderna (classificadores de imagens, modelos de linguagem, recomendadores) é treinada por retropropagação. PyTorch e JAX implementam-na como o núcleo de diferenciação (autograd).",
    },
    {
      domain: "Visão computacional",
      description:
        "As redes convolucionais para imagem médica, condução autónoma e identificação biométrica aprendem os seus kernels de filtro directamente a partir de dados rotulados com backprop; os gradientes correm para trás através das convoluções e do pooling.",
    },
    {
      domain: "Modelos de linguagem",
      description:
        "GPT, Claude, Llama e cada transformer treinam retropropagando a entropia cruzada por biliões de parâmetros. O único algoritmo que escala de um neurónio a um bilião.",
    },
    {
      domain: "Robótica e controlo",
      description:
        "Os métodos policy-gradient em aprendizagem por reforço usam backprop para actualizar controladores neuronais a partir de sinais de recompensa; os modernos robots bípedes e de manipulação destra usam-no todos.",
    },
    {
      domain: "Problemas inversos na ciência",
      description:
        "Os físicos invertem experiências montando o modelo directo em PyTorch/JAX e retropropagando através dele, usado em design de proteínas (AlphaFold), renderização diferenciável e design experimental baseado em gradientes.",
    },
  ],
};
