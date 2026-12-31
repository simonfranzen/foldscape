import type { AtlasDict } from "./atlas";
import { EN_PLACEHOLDERS } from "./placeholders";

export const pt: AtlasDict = {
  landing: {
    pretitle: "Um atlas de curiosidades matemáticas",
    title1: "De quase nada",
    title2: "tudo",
    subtitle: "Ideias em que uma única regra se desdobra num universo inteiro.",
    hook: "Um operador. Uma regra. Uma equação. E de repente: lógica, vida, caos. Universos a partir de quase nada: matemática no momento em que deixa de ser trabalho de casa e começa a parecer arte.",
    intro1:
      "Cada sala começa com quase nada (um operador, uma regra, uma equação) e caminha até a imagem ficar densa. Cada sala está totalmente montada; podes girar cada botão, reiniciar cada iteração, fazer zoom em cada imagem até ao último dígito.",
    intro2:
      "Carrega num azulejo para entrar. Dois minutos a ler, dez a brincar. Sem truques. São os pequenos enunciados aos quais os matemáticos voltam sempre, postos à mostra para que os vejas.",
    forWhomLabel: "Para quem é isto",
    forWhom:
      "Para quem já parou porque uma fórmula era bonita. Alunos, programadores, professores, artistas, curiosos, e para quem suspeita que a parte mais bonita da matemática nunca chegou ao livro de texto.",
    motivationLabel: "Porque existe",
    motivation:
      "Porque o mais belo numa demonstração raramente é a demonstração em si: é o instante em que uma regra minúscula produz pela primeira vez algo que ninguém esperava. Os manuais passam ao lado desse instante. Foldscape é a minha tentativa de o colocar nas tuas mãos.",
    browseLabel: "Percorrer o atlas",
    statusInteractive: "Interativo",
    statusStub: "Em desenvolvimento",
    categoryLogic: "Lógica",
    categoryComputation: "Computação",
    categoryChaos: "Caos",
    categoryGeometry: "Geometria",
    categoryAnalysis: "Análise",
    categoryParadox: "Paradoxo",
    enterTopic: "Entrar →",
    inDevelopment:
      "A sala interativa ainda está a ser construída. Abaixo está a ideia mesma, em linguagem simples.",
    authoredByPrefix: "Curado por",
    authoredByName: "Simon Franzen",
    authoredByOrg: "zauberware",
  },
  nav: { atlas: "Atlas" },
  footer: { author: "Curado por Simon Franzen · zauberware" },
  comingSoon: {
    title: "Em breve",
    body: "Uma sala interativa para esta curiosidade está em preparação. O texto seguinte é a ideia em linguagem simples: correta, mas ainda não jogável.",
    back: "← Voltar ao atlas",
  },
  topics: {
    ...EN_PLACEHOLDERS,
    boids: {
      title: "Boids: um bando a partir de três regras",
      tagline: "Separação, alinhamento, coesão. E um bando levanta voo.",
      body: "Em 1986, Craig Reynolds deu a cada pássaro simulado três instintos locais: afastar-se dos vizinhos demasiado próximos (separação), virar para o rumo médio dos companheiros próximos (alinhamento) e dirigir-se à sua posição média (coesão). Sem líder, sem plano, sem visão global. Desses três pequenos impulsos emergem bandos compactos, correntes que se dividem e reencontros em turbilhão: a mesma coreografia dos estorninhos, dos cardumes e das nuvens de gafanhotos reais.",
    },
    dla: {
      title: "Agregação limitada por difusão",
      tagline: "Passeios aleatórios que ficam presos e fazem crescer corais",
      body: "Planta um único píxel como semente. Larga partículas uma a uma, cada uma num passeio aleatório; no instante em que uma partícula errante toca no aglomerado, congela ali. Repete dez mil vezes e da semente cresce uma estrutura ramificada, dendrítica: a mesma forma fractal que o cobre toma na galvanoplastia, o líquen num muro ou o relâmpago na pele. Witten e Sander mostraram em 1981 que o resultado tem dimensão fractal ≈ 1,71 em duas dimensões, seja qual for a semente.",
    },
    langton: {
      title: "A formiga de Langton",
      tagline: "Duas regras, dez mil passos, uma autoestrada",
      body: "Uma formiga está numa casa branca de uma grelha infinita. Regra: no branco, inverte a cor, vira à direita, avança. No preto, inverte a cor, vira à esquerda, avança. Durante cerca de dez mil passos o rasto parece caos. Depois, sem aviso, a formiga começa a desenhar um padrão perfeitamente periódico de 104 passos que se afasta para o infinito. Ninguém provou que a autoestrada aparece sempre, apenas que até agora sempre apareceu. Duas regras, um milagre emergente por resolver.",
    },
    pascalmod: {
      title: "O triângulo de Pascal (mod n)",
      tagline: "Colore por divisibilidade e surge um fractal",
      body: "Escreve o triângulo de Pascal. Agora colore cada entrada pelo seu resto módulo um primo p. Para p = 2 (ímpares a preto, pares a branco) o resultado é o triângulo de Sierpiński: exato, infinito, gerado a contar. Para p = 3, 5, 7 obténs de cada vez outra figura autossemelhante. O teorema por trás (Kummer, 1852) diz que C(n, k) é divisível por p exatamente quando a soma k + (n − k) em base p tem pelo menos um transporte: o fractal é, em segredo, um retrato dos transportes.",
    },
    sternbrocot: {
      title: "A árvore de Stern-Brocot",
      tagline: "Cada fração, uma só vez, somando mal",
      body: "Começa com 0/1 e 1/0. Sempre que duas frações estejam lado a lado, insere entre elas a mediante (a + c)/(b + d). Continua para sempre. Na árvore infinita que cresce, cada fração irredutível p/q com p, q > 0 ocupa um único nó (nenhuma falta, nenhuma se repete) e o caminho esquerda-direita até uma fração codifica o seu desenvolvimento em fração contínua. A mesma árvore dá as melhores aproximações racionais dos irracionais: o caminho para π e φ passa por ela.",
    },
    ulam: {
      title: "A espiral de Ulam",
      tagline: "Primos que se alinham em diagonais misteriosas",
      body: "Stanisław Ulam, entediado numa conferência em 1963, rabiscou os inteiros numa espiral quadrada e circundou os primos. Os primos não se dispersaram: apinharam-se em diagonais visíveis. Muitas correspondem a polinómios quadráticos ricos em primos, como n² − n + 41 de Euler, primo para todo o n de 0 a 40. Porque é que os primos preferem certas formas quadráticas a outras pertence à zona por resolver mais profunda da teoria dos números. Ulam viu-o num guardanapo.",
    },
    aizawa: {
      title: "O atrator de Aizawa",
      tagline: "O primo mais estranho e bizarro de Lorenz",
      body: "Tal como Lorenz, Aizawa são três equações diferenciais acopladas que arrastam um ponto pelo espaço 3D. Ao contrário da borboleta de Lorenz, aqui a trajetória dobra-se num toro com nós, em forma de cesto e com uma espiga vertical no centro, uma figura tão característica que é um dos atratores estranhos mais retratados da teoria do caos. Pequenas mudanças nos parâmetros remodelam toda a geometria: um único botão transforma o cesto em flor, depois em vaso, depois em caos.",
    },
    cardioid: {
      title: "A cardioide do café",
      tagline: "A curva de luz na tua chávena é o coração de Mandelbrot",
      body: "Põe uma pequena fonte de luz pontual (um LED) na borda de uma chávena de café cilíndrica. Os reflexos na parede interior não voltam a um ponto: envolvem uma curva luminosa em forma de coração na superfície do café. Essa curva é uma cardioide: r = 2a(1 − cos θ) em coordenadas polares. A mesma equação descreve o bulbo principal do conjunto de Mandelbrot. Todas as manhãs, em todos os cafés, a forma mais famosa da dinâmica é desenhada em luz.",
    },
    galton: {
      title: "A placa de Galton",
      tagline: "Bolas que ressaltam desenham sempre o mesmo sino",
      body: "O quincunce de Francis Galton é um triângulo de pinos. Larga um berlinde no topo: em cada pino desvia-se para a esquerda ou para a direita, a cara ou coroa, até a gravidade o deixar numa das casas do fundo. Larga dez mil berlindes e as casas enchem-se, sempre, na forma da distribuição normal. O sino não é coincidência: é o teorema do limite central tornado tangível. A soma de muitos pequenos empurrões aleatórios independentes converge para uma gaussiana, seja qual for o aspeto de cada um.",
    },
    magpendulum: {
      title: "O pêndulo magnético",
      tagline: "Colore pelo vencedor e encontra um fractal",
      body: "Pendura um pêndulo de ferro sobre três ímanes em triângulo. O movimento é determinista (as leis de Newton mais a atração magnética mais um pouco de atrito) e, ainda assim, a pergunta «sobre que íman acaba?» não tem uma resposta lisa. Colore cada posição inicial pelo seu vencedor final e descobres um fractal de bacias de atração: regiões vermelhas, verdes e azuis entrelaçadas em todas as escalas, com cada ponto da fronteira a tocar nos três ímanes ao mesmo tempo. Determinismo sem previsibilidade.",
    },
    sat: {
      title: "Satisfazibilidade booleana (SAT)",
      tagline: "O problema a que todo problema difícil se reduz",
      body: "Dada uma fórmula lógica de variáveis ligadas por E, OU e NÃO: consegues pôr cada variável em verdadeiro ou falso para que o conjunto fique verdadeiro? Verificar uma atribuição proposta é trivial; encontrar uma pode ser brutal. Em 1971 Stephen Cook (e, independentemente, Leonid Levin) provou que SAT é NP-completo: todo problema cujas respostas são fáceis de verificar reduz-se a ele, logo um solver de SAT rápido resolvê-los-ia todos de uma vez. Foi o primeiro problema alguma vez provado NP-completo e está no coração de P contra NP. E ainda assim os solvers reais, com a busca DPLL e a aprendizagem de cláusulas guiada por conflitos, resolvem por rotina fórmulas com milhões de variáveis.",
    },
    diffusion: {
      title: "Modelos de difusão",
      tagline: "Ruído dissolvido numa imagem, passo a passo",
      body: "Pega numa fotografia e polvilha-lhe um pouco de ruído gaussiano. Repete mil vezes e a imagem é só chuvisco. Aprende agora o inverso: dado ruído puro, prevê a versão um pouco menos ruidosa. Empilha mil passos destes e geras imagens inéditas a partir de puro acaso. É toda a ideia por trás do Stable Diffusion, Midjourney e DALL·E: uma cadeia de Markov treinada para fazer correr a equação do calor ao contrário.",
    },
    nand: {
      title: "O traço de Sheffer",
      tagline: "Uma só porta basta para toda a lógica digital",
      body: "A porta NAND (a ↑ b = ¬(a ∧ b)) é por si só funcionalmente completa: toda expressão booleana (AND, OR, NOT, XOR, tudo) constrói-se só com NANDs. Por isso chips inteiros são realizados fisicamente como um mar de NANDs. O resultado foi estabelecido por Henry Sheffer nos anos 1910.",
    },
    iota: {
      title: "O combinador Iota",
      tagline: "Um símbolo e, com ele, completude de Turing",
      body: "Iota (℩) é um único combinador definido por ℩x = xSK. Com apenas Iota e parênteses recuperas S e K, e a partir de S e K codificas qualquer função computável. Uma linguagem inteira mora num só símbolo.",
    },
    life: {
      title: "O jogo da vida de Conway",
      tagline: "Quatro regras. Naves, fábricas, computadores.",
      body: "Uma célula numa grelha nasce se tiver exatamente três vizinhas vivas, sobrevive com duas ou três, morre caso contrário. Dessas quatro linhas nascem planadores, canhões de planadores, osciladores, replicadores e uma máquina de Turing em pleno funcionamento. Já se construiu o jogo da vida dentro do jogo da vida.",
    },
    rule110: {
      title: "Regra 110",
      tagline: "Uma regra de oito bits, comprovadamente universal",
      body: "Cada célula olha para si e para as duas vizinhas e atualiza-se pela regra numerada 110 em binário (01101110). O padrão que cresce a partir de um único ponto codifica computações: Matthew Cook provou (conjeturado por Wolfram) que esta regra única é Turing-completa. A máquina universal mais simples conhecida, cabe num tweet.",
    },
    logistic: {
      title: "O mapa logístico",
      tagline: "Uma fórmula inofensiva onde a ordem cai no caos",
      body: "Itera xₙ₊₁ = r · xₙ · (1 − xₙ) e aumenta r. O ponto fixo divide-se num ciclo 2, depois 4, depois 8: uma cascata de duplicações que termina em caos pleno em torno de r ≈ 3,5699. Dentro dessa cascata esconde-se a constante de Feigenbaum 4,6692…, o mesmo número que rege sistemas caóticos sem relação na física.",
    },
    mandelbrot: {
      title: "O conjunto de Mandelbrot",
      tagline: "Eleva ao quadrado e soma. Para sempre.",
      body: "Para cada número complexo c, itera zₙ₊₁ = zₙ² + c começando em 0 e pergunta se a sucessão fica limitada. A mancha negra dos pontos que ficam é o conjunto de Mandelbrot, um dos objetos mais intrincados já desenhados. Faz zoom em qualquer ponto do seu bordo: a estrutura nunca simplifica.",
    },
    lorenz: {
      title: "O atrator de Lorenz",
      tagline: "Três linhas de código, uma borboleta",
      body: "Três equações diferenciais acopladas a modelar uma fatia de atmosfera. Traçada no espaço, a trajetória enrola-se em torno de dois centros numa forma exatamente de borboleta, a assinatura visual da teoria do caos e origem da expressão « efeito borboleta ».",
    },
    fourier: {
      title: "A transformada de Fourier",
      tagline: "Todo sinal é uma soma de ondas senoidais",
      body: "Qualquer função razoável do tempo decompõe-se numa soma (possivelmente infinita) de senos e cossenos puros, cada um com a sua frequência e amplitude. Este único facto explica por que o MP3, o JPEG, os scanners de ressonância, o teu Wi-Fi e quase toda ferramenta moderna de áudio funcionam. Som, imagem, sinal: todos em segredo ondas sobre ondas.",
    },
    euler: {
      title: "A identidade de Euler",
      tagline: "Os cinco números mais importantes, numa linha",
      body: "eⁱᵖⁱ + 1 = 0. O número e do crescimento, π dos círculos, i do imaginário, mais 0 e 1: todos amarrados por uma única igualdade. A maioria dos matemáticos elege-a a fórmula mais bela que conhece; a prova são duas linhas de análise e um salto de identificação.",
    },
    banach: {
      title: "O paradoxo de Banach-Tarski",
      tagline: "Corta uma bola e obténs duas do mesmo tamanho",
      body: "Usando o axioma da escolha podes decompor uma bola sólida no espaço tridimensional num número finito de peças e remontá-las, sem esticar nem deformar, em duas bolas sólidas idênticas à original. É rigorosamente demonstrado e impossível com qualquer coisa física. As « peças » não são conjuntos mensuráveis; é aí que vive a estranheza.",
    },
    lsystem: {
      title: "Sistemas L",
      tagline: "Reescritas letra a letra que crescem como plantas",
      body: "Um sistema L (de Lindenmayer) parte de uma cadeia de letras e de um punhado de regras de reescrita. A cada passo cada letra é substituída segundo as regras, em simultâneo. Interpreta a cadeia resultante como comandos para uma tartaruga gráfica e obténs fetos fractais, corais, ramos de árvore: botânica tirada de uns poucos caracteres.",
    },
    wang: {
      title: "Azulejos de Wang",
      tagline: "Quadrados com bordos coloridos, em segredo um computador",
      body: "Um azulejo de Wang é um quadrado unitário cujos quatro bordos têm cores. Os azulejos têm de ser colocados de modo que bordos adjacentes coincidam; rodar é proibido. Com o conjunto finito certo podes simular qualquer máquina de Turing e forçar o padrão a nunca se repetir. Computação e aperiodicidade escondidas num jogo de cores.",
    },
    collatz: {
      title: "A conjetura de Collatz",
      tagline: "Se é par, divide; se é ímpar, triplica e soma um",
      body: "Começa com qualquer inteiro positivo. Se é par, divide por dois; se é ímpar, multiplica por três e soma um. A conjetura: comeces por onde começares, a sucessão acaba por chegar a 1. Verificada por computador até 2⁶⁸, nunca demonstrada. Traçada de trás para a frente a partir de 1, a cadeia de todos os inteiros forma uma árvore parecida com um coral.",
    },
    doublependulum: {
      title: "O pêndulo duplo",
      tagline: "Dois pêndulos em série, caos total",
      body: "Pendura um segundo pêndulo na massa de um primeiro. O sistema tem apenas dois ângulos e duas velocidades, mas o seu movimento é célebre pelo caos: arranques idênticos à vista divergem violentamente em segundos. As órbitas no espaço de fases traçam algumas das curvas mais belas de toda a dinâmica.",
    },
    bzr: {
      title: "A reação de Belousov-Zhabotinsky",
      tagline: "Uma reação química que desenha espirais",
      body: "Mistura bromato, ácido malónico e um catalisador nas proporções certas e a solução não assenta: pulsa, muda de cor e organiza-se espontaneamente em ondas espirais rotativas. A química é real; a matemática por trás é um sistema de reação-difusão cujos padrões se podem refazer em código.",
    },
    turingpattern: {
      title: "Padrões de Turing",
      tagline: "De onde vêm as manchas do leopardo",
      body: "Em 1952 Alan Turing mostrou que duas « substâncias químicas » em interação que difundem a ritmos diferentes podem quebrar espontaneamente a simetria e formar padrões estáveis: manchas, riscas, redes ramificadas. As mesmas equações explicam a pelagem do leopardo, as riscas da zebra, a pele do peixe-anjo e partes do desenvolvimento embrionário. Um pequeno sistema de reação-difusão, um alcance espantoso.",
    },
    sierpinski: {
      title: "O triângulo de Sierpiński",
      tagline: "Um fractal, três caminhos para lá chegar",
      body: "O mesmo fractal de buraco-dentro-de-buraco surge de três receitas inteiramente distintas: subdivisão recursiva de um triângulo, jogo do caos com três vértices e as entradas ímpares do triângulo de Pascal. O padrão é o ponto fixo de três processos independentes: provas convergentes de que a estrutura era inevitável.",
    },
    chaosgame: {
      title: "O jogo do caos",
      tagline: "Lança um dado, desenha um fractal",
      body: "Coloca três pontos em triângulo. Escolhe um ponto inicial qualquer. Repete: escolhe um vértice ao acaso, anda metade do caminho até ele e marca o lugar. Em poucos milhares de jogadas, o ruído condensa-se num triângulo de Sierpiński perfeito: ordem nascida do puro acaso, sem mais instrução que um passo de bissecção.",
    },
    penrose: {
      title: "Pavimentações de Penrose",
      tagline: "Peças que cobrem o plano e nunca se repetem",
      body: "A pavimentação papagaio-e-seta de Roger Penrose cobre um plano infinito com apenas duas formas de peça, mas nenhuma secção finita reaparece exactamente noutro sítio. As simetrias são de ordem cinco, proibidas pela cristalografia clássica, e regidas em silêncio pela razão áurea. Os quasicristais na natureza copiam o truque.",
    },
    apollonian: {
      title: "Empacotamento apoloniano",
      tagline: "Círculos dentro de círculos dentro de círculos",
      body: "Começa com três círculos mutuamente tangentes. Podem traçar-se dois mais, tangentes aos três; preenche cada intervalo com mais um círculo assim, recursivamente, para sempre. O teorema de Descartes liga algebricamente as suas curvaturas, e em certas configurações iniciais todo o círculo do empacotamento tem curvatura inteira. Geometria cheia de aritmética secreta.",
    },
    phi: {
      title: "Razão áurea & Fibonacci",
      tagline: "1, 1, 2, 3, 5, 8 … e a razão que se esconde em todo o lado",
      body: "Cada termo da sucessão de Fibonacci é a soma dos dois anteriores. A razão entre termos consecutivos converge para φ = (1 + √5)/2 ≈ 1,618. O mesmo φ aparece nas espirais das sementes de girassol, nas pinhas, nas proporções da arquitetura e, com menos confiança, nos cartazes a propósito.",
    },
    buffon: {
      title: "Pi pela agulha de Buffon",
      tagline: "Deixa cair agulhas em papel pautado, divide, obténs π",
      body: "Traça retas paralelas a distância d. Deixa cair ao acaso uma agulha de comprimento ℓ ≤ d. A probabilidade de a agulha cruzar uma reta é exactamente 2ℓ/(πd). Logo, deixando cair mil agulhas e contando os cruzamentos, podes estimar π: uma constante dos círculos vinda de agulhas retas sobre papel reto.",
    },
    hilberthotel: {
      title: "O hotel de Hilbert",
      tagline: "Há sempre mais um quarto, mesmo cheio",
      body: "Imagina um hotel com infinitos quartos, todos ocupados. Chega um hóspede novo; pede a todos que avancem um quarto e o quarto 1 fica livre. Chegam infinitos hóspedes novos; manda cada um para o dobro do seu número e todos os quartos ímpares ficam livres. O infinito não se comporta como nada de finito, e o hotel de Hilbert é a introdução mais alegre a este facto.",
    },
    gabrielshorn: {
      title: "A trombeta de Gabriel",
      tagline: "Volume finito, superfície infinita",
      body: "Roda a curva y = 1/x à volta do eixo x para x ≥ 1. A trombeta resultante tem volume finito (π unidades cúbicas), mas área de superfície infinita. Podias deitar-lhe π unidades cúbicas de tinta dentro; nunca poderias pintar o seu exterior.",
    },
    cantor: {
      title: "O argumento diagonal de Cantor",
      tagline: "Há mais reais do que números para contar",
      body: "Supõe que os reais entre 0 e 1 podiam ser listados numa sucessão. Cantor mostrou como construir, a partir de qualquer lista, um real que dela falta: muda o primeiro dígito do primeiro número, o segundo do segundo, e assim por diante na diagonal. O novo número não pode coincidir com nenhum da lista. Os reais são não numeráveis, e o infinito tem tamanhos.",
    },
    godel: {
      title: "A incompletude de Gödel",
      tagline: "Há afirmações verdadeiras que nenhum sistema consegue provar",
      body: "Kurt Gödel, 1931. Em qualquer sistema formal consistente suficientemente rico para exprimir a aritmética existe uma afirmação verdadeira que o próprio sistema não consegue provar. O truque: construir uma frase que, na linguagem do sistema, diz « não sou demonstrável ». Se a pudesses provar, seria falsa; se não consegues, é exactamente o que afirma. A matemática nunca será completa como Hilbert esperou.",
    },
    halting: {
      title: "O problema da paragem",
      tagline: "Nenhum programa consegue prever todos os outros",
      body: "Alan Turing, 1936. Supõe uma função mágica para(P, x) que decide se o programa P pára na entrada x. Constrói um novo programa H' que chama para sobre si próprio e depois faz o oposto: parar se para(H', H') disser ciclar, ciclar se disser parar. Dá H' a si próprio. Contradição. Logo nenhum decisor universal desses pode existir. O limite original do que os computadores podem decidir.",
    },
    pvsnp: {
      title: "P vs NP",
      tagline: "A maior questão em aberto da informática",
      body: "P é a classe dos problemas que um computador resolve depressa. NP é a classe em que, dada uma resposta, se pode verificar depressa. Estará todo o problema NP secretamente em P? Décadas de investigação, um prémio Clay de um milhão de dólares, nenhuma prova em qualquer dos sentidos. Se P = NP, cada sistema criptográfico cairia e cada problema de caminho mais curto derreteria. A maioria aposta P ≠ NP, mas ninguém sabe.",
    },
    rsa: {
      title: "RSA & funções de sentido único",
      tagline: "Multiplicar é fácil; fatorizar é impossível",
      body: "Rivest, Shamir, Adleman, 1977. Escolhe dois primos enormes p e q. Multiplica: n = p · q. Qualquer um multiplica, ninguém volta a partir n sem cálculo imenso. Desta assimetria surgem a criptografia de chave pública, as assinaturas digitais, a banca segura e os chats cifrados. A matemática sob cada aperto de mão TLS.",
    },
    mobius: {
      title: "Banda de Möbius & garrafa de Klein",
      tagline: "Superfícies com um só lado",
      body: "Dá meia volta a uma tira de papel e cola as pontas. O resultado tem uma só margem e um só lado: uma formiga a passear pela superfície visita « ambos os lados » sem nunca atravessar a margem. No espaço tetradimensional, o mesmo truque aplicado a um tubo dá a garrafa de Klein: uma superfície fechada sem interior nem exterior. Brinquedos, arte e os alicerces da topologia.",
    },
    eulerchar: {
      title: "Característica de Euler",
      tagline: "V − A + F = 2 para todo o poliedro bem-comportado",
      body: "Conta vértices, subtrai arestas, soma faces. Para qualquer poliedro sem buracos a resposta é sempre 2: cubo, dodecaedro, bola de futebol, a tua casa. O número é um invariante topológico: estica a forma como quiseres, a resposta não muda. Acrescenta um buraco e cai para 0. Topologia numa equação.",
    },
    konigsberg: {
      title: "As pontes de Königsberg",
      tagline: "Sete pontes, um passeio impossível",
      body: "Em 1736 Leonhard Euler provou que não há maneira de atravessar as sete pontes de Königsberg exactamente uma vez. A prova: reduzir o mapa a um grafo; um caminho euleriano existe apenas se no máximo duas massas de terra tiverem um número ímpar de pontes. Königsberg tinha quatro com grau ímpar. Com esse argumento, Euler inventou a teoria dos grafos.",
    },
    fourcolor: {
      title: "O teorema das quatro cores",
      tagline: "Todo o mapa plano basta com quatro cores",
      body: "Enunciado em 1852, provado em 1976 por Kenneth Appel e Wolfgang Haken. Qualquer divisão do plano em regiões pode ser colorida com no máximo quatro cores sem que duas regiões vizinhas partilhem cor. Foi o primeiro grande teorema verificado por computador: reduz o problema a 1834 configurações inevitáveis e verifica cada uma. Durante anos discutiu-se se a prova « contava mesmo ».",
    },
    smallworld: {
      title: "Seis graus & mundos pequenos",
      tagline: "Duas pessoas quaisquer, a seis apertos de mão de distância",
      body: "A experiência de Stanley Milgram (1967) enviou cartas pelos Estados Unidos por contactos pessoais. A cadeia média tinha cerca de seis elos. Em 1998 Duncan Watts e Steven Strogatz mostraram que basta acrescentar uns poucos atalhos aleatórios a uma rede regular para o comprimento médio dos caminhos colapsar para cerca de log(N), mantendo alto o clustering local. Redes sociais, cérebros, redes eléctricas e a Internet vivem todos neste regime de mundo pequeno.",
    },
    riemann: {
      title: "A hipótese de Riemann",
      tagline: "Todo zero não trivial de ζ está na recta crítica",
      body: "A função zeta de Riemann ζ(s) = 1 + 1/2ˢ + 1/3ˢ + 1/4ˢ + … estende-se a todo o plano complexo. Os zeros que não estão nos inteiros pares negativos parecem estar todos numa única recta vertical: parte real exactamente 1/2. Bernhard Riemann conjecturou-o em 1859 e ninguém o provou ou refutou desde então. Uma demonstração fixaria a distribuição dos primos; um dos sete Problemas do Milénio, prémio de 1 milhão de dólares.",
    },
    backprop: {
      title: "Retropropagação",
      tagline: "Descida do gradiente sobre a regra da cadeia",
      body: "A retropropagação é o algoritmo que permite a uma rede neuronal aprender com os seus erros. Empurra uma entrada para a frente pelas camadas, compara a saída com o alvo e depois percorre a regra da cadeia para trás para descobrir, peso a peso, quanto cada um deve mudar para que a resposta fique mais perto da próxima vez. Todo o boom moderno da IA assenta nesta ideia: apenas cálculo multivariável mais muitas GPUs. Descoberta várias vezes de forma independente; popularizada por Rumelhart, Hinton e Williams em 1986.",
    },
  },
};
