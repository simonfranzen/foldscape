import type { TopicApplications } from "../topicApplications";

export const applications: TopicApplications = {
  sat: [
    {
      domain: "Verifica di hardware e chip",
      description:
        "Prima che un chip sia fabbricato, i controlli di equivalenza e di proprietà vengono compilati in istanze SAT/SMT; Intel, AMD e Apple li eseguono milioni di volte al giorno. Un bug sfuggito su un set di maschere da diversi milioni di dollari è catastrofico, perciò il bounded model checking basato su SAT è oggi prassi standard nell'EDA.",
    },
    {
      domain: "Verifica del software e analisi dei programmi",
      description:
        "Z3 di Microsoft (un solver SMT costruito su un nucleo SAT) verifica driver, trova bug di sicurezza e controlla che le ottimizzazioni del compilatore preservino il significato. SAT/SMT sostiene l'esecuzione simbolica e gran parte dell'analisi statica moderna.",
    },
    {
      domain: "Pianificazione, scheduling e configurazione",
      description:
        "I pianificatori IA, la creazione di orari e i configuratori di prodotto (quali optional dell'auto sono compatibili tra loro?) codificano i loro vincoli come clausole booleane e li passano a un solver SAT, spesso più veloce di un algoritmo su misura.",
    },
    {
      domain: "Crittoanalisi",
      description:
        "Codificare la logica di un cifrario come formula FNC permette a un solver SAT di cercare chiavi o collisioni; attacchi SAT hanno analizzato versioni a round ridotti di funzioni hash e cifrari a flusso.",
    },
  ],
  mandelbrot: [
    {
      domain: "Arte generativa e motion graphics",
      description:
        "Registi e artisti digitali fanno zoom nell'insieme di Mandelbrot per produrre sfondi che vanno dai videoclip alle sequenze d'apertura delle keynote Apple.",
    },
    {
      domain: "Antenne frattali",
      description:
        "Bordi modellati alla Mandelbrot/Julia sono usati in alcune antenne multibanda compatte (per esempio nei primi moduli Bluetooth), perché la forma autosimile risuona su molte frequenze.",
    },
    {
      domain: "Didattica",
      description:
        "Esempio universitario standard per dinamica complessa, caos deterministico e confine fra ordine e caos.",
    },
    {
      domain: "Analoghi naturali",
      description:
        "Coste, creste montuose, fronde di felce e cimette di broccolo mostrano la stessa struttura di bordo autosimile: era esattamente il punto di Mandelbrot sulla geometria frattale.",
    },
  ],
  life: [
    {
      domain: "Didattica dell'informatica",
      description:
        "Ogni curriculum di informatica, dal MIT 6.001 ai club liceali, usa Life di Conway per insegnare emergenza, automi cellulari e Turing-completezza in un pomeriggio.",
    },
    {
      domain: "Arte generativa",
      description:
        "I designer usano Life e le sue varianti (HighLife, Day & Night…) per generare visual in continuo cambiamento per videoclip, installazioni e screensaver.",
    },
    {
      domain: "Modellare biologia discreta",
      description:
        "Demografia, dinamiche preda-predatore e diffusione epidemica vengono talvolta prototipate su griglie tipo Life prima di passare a modelli ad agenti più ricchi.",
    },
    {
      domain: "Smanettamento hardware",
      description:
        "I progetti FPGA e su microcontrollore renderizzano spesso Life su matrici LED come «hello world» dell'hardware cellulare parallelo.",
    },
  ],
  nand: [
    {
      domain: "Dentro ogni chip",
      description:
        "Dal silicio Apple della serie M ai microcontrollori industriali, ogni minuto vengono incise nel silicio miliardi di porte NAND. Molti ASIC digitali sono sintetizzati esclusivamente in NAND.",
    },
    {
      domain: "Memoria flash",
      description:
        "La memoria flash NAND (chiavette USB, SSD, smartphone) deve nome e architettura alle porte NAND disposte in array di transistor a gate flottante.",
    },
    {
      domain: "Corsi di hardware",
      description:
        "Il corso nand2tetris costruisce un computer completo partendo da un singolo chip NAND, usato in oltre 100 università.",
    },
    {
      domain: "Logica embedded",
      description:
        "Singoli circuiti integrati 74HC00 con quattro porte NAND discrete sono ancora oggi prodotti per glue logic semplice, traslatori di livello e oscillatori su PCB hobbistici.",
    },
  ],
  iota: [
    {
      domain: "Interpreti di combinatori",
      description:
        "I compilatori di linguaggi funzionali (per esempio Lazy K) traducono programmi in lambda-calcolo in espressioni di soli combinatori (in stile Iota) durante la generazione di codice.",
    },
    {
      domain: "Linguaggi esoterici",
      description:
        "Iota e il suo gemello Jot sono linguaggi di programmazione minimalisti, usati per studiare la più piccola sintassi Turing-completa possibile.",
    },
    {
      domain: "Didattica del lambda-calcolo",
      description:
        "Le università usano Iota per dimostrare che un singolo combinatore basta, separando così sintassi e potenza computazionale.",
    },
  ],
  rule110: [
    {
      domain: "Wolfram Physics Project",
      description:
        "Il programma di Stephen Wolfram, che cerca la regola fondante dell'universo, cita esplicitamente la Regola 110 come prova che regole minuscole possono essere universalmente computazionali.",
    },
    {
      domain: "Didattica del calcolo formale",
      description:
        "Citata in ogni introduzione moderna agli automi cellulari come il più semplice sistema universale noto: una macchina di Turing in formato tweet.",
    },
    {
      domain: "Rumore procedurale per texture",
      description:
        "Alcune librerie di shader usano la Regola 110 (e la 30) come fonte economica di rumore 1D complesso per grafica generativa stilizzata.",
    },
  ],
  logistic: [
    {
      domain: "Biologia delle popolazioni",
      description:
        "L'equazione logistica continua modella popolazioni strettamente limitate di batteri, lieviti e perfino alcuni mammiferi; la mappa discreta è insegnata in ogni corso di ecologia quantitativa.",
    },
    {
      domain: "Epidemiologia",
      description:
        "La crescita epidemica limitata (con capacità portante = pool dei suscettibili) segue curve logistiche; le curve cumulate dei casi di COVID-19 ne sono un esempio da manuale.",
    },
    {
      domain: "Apprendimento automatico",
      description:
        "I planner del learning rate nel deep learning finiscono talvolta nello stesso caos da raddoppiamento di periodo quando il rate è troppo grande; la mappa logistica ne dà l'intuizione.",
    },
    {
      domain: "Neuroscienze",
      description:
        "I modelli del tasso di scarica neuronale a correnti d'ingresso alte biforcano esattamente come la mappa logistica, prevedendo l'insorgere di scariche irregolari.",
    },
    {
      domain: "Clima e meteo",
      description:
        "Il raddoppiamento di periodo alla Feigenbaum è stato riprodotto sperimentalmente in celle di convezione, mostrando la stessa via universale verso la turbolenza.",
    },
  ],
  lorenz: [
    {
      domain: "Previsioni meteorologiche",
      description:
        "I servizi operativi di previsione usano metodi d'ensemble perché l'atmosfera condivide la sensibilità di Lorenz alle condizioni iniziali: la prevedibilità crolla dopo circa 14 giorni.",
    },
    {
      domain: "Modellistica climatica",
      description:
        "L'articolo di Lorenz del 1963 ha dato vita alla teoria moderna del caos e plasma il modo in cui leggiamo i limiti di prevedibilità delle simulazioni climatiche di lungo periodo.",
    },
    {
      domain: "Didattica",
      description:
        "Ogni corso universitario di sistemi dinamici visualizza l'attrattore di Lorenz come l'attrattore strano per antonomasia.",
    },
    {
      domain: "Comunicazione sicura",
      description:
        "Alcuni schemi di cifratura basati sul caos hanno usato la sincronizzazione alla Lorenz per mascherare segnali: nicchia, ma reale (Cuomo e Oppenheim, 1993).",
    },
  ],
  fourier: [
    {
      domain: "MP3, AAC, Opus",
      description:
        "Tutti i moderni codec audio con perdita trasformano brevi finestre di suono nel dominio della frequenza, scartano le componenti inudibili e trasformano all'indietro.",
    },
    {
      domain: "JPEG e HEIC",
      description:
        "Ogni blocco 8×8 pixel di un JPEG è memorizzato come coefficienti della trasformata discreta del coseno; per questo il ringing JPEG mostra pattern orizzontali e verticali.",
    },
    {
      domain: "Risonanza magnetica",
      description:
        "Una macchina di risonanza magnetica misura letteralmente coefficienti di Fourier (lo spazio k) dei tuoi tessuti e li trasforma all'indietro nell'immagine che vedi dal medico.",
    },
    {
      domain: "Wi-Fi, 5G, DSL",
      description:
        "Le moderne trasmissioni senza filo e via cavo usano OFDM, che dispone i dati su migliaia di portanti sinusoidali accuratamente spaziate: ingegneria di Fourier allo stato puro.",
    },
    {
      domain: "Parlato e ML",
      description:
        "Le feature mel-spettrogramma (audio trasformato secondo Fourier) sono l'input di quasi ogni modello di riconoscimento vocale e di assistente vocale.",
    },
  ],
  euler: [
    {
      domain: "Elaborazione dei segnali",
      description:
        "Ogni libro di DSP usa e^{iωt} come sinusoide complessa canonica; FFT, trasformata Z e progetto di filtri vivono sulla formula di Eulero.",
    },
    {
      domain: "Meccanica quantistica",
      description:
        "Le funzioni d'onda sono esponenziali complesse; i fattori di fase e^{iθ} portano i pattern di interferenza che rendono quantistica la meccanica quantistica.",
    },
    {
      domain: "Analisi dei circuiti in corrente alternata",
      description:
        "Le ingegnerie elettriche modellano tensioni e correnti alternate come esponenziali complesse; l'aritmetica delle impedenze tramite fasori è applicazione diretta della formula di Eulero.",
    },
    {
      domain: "Teoria del controllo",
      description:
        "La stabilità dei sistemi a controreazione si legge dalla posizione dei poli nel piano complesso; la formula di Eulero è il ponte fra tempo e frequenza.",
    },
  ],
  banach: [
    {
      domain: "Didattica della teoria degli insiemi",
      description:
        "Banach-Tarski è l'esempio da manuale del perché l'Assioma della Scelta sia controverso, presente in ogni corso di analisi reale di livello magistrale.",
    },
    {
      domain: "Fondamenti della matematica",
      description:
        "Ha motivato nel Novecento il lavoro su fondamenti insiemistici alternativi (costruttivismo, intuizionismo) e ha influenzato le dimostrazioni verificate al calcolatore.",
    },
    {
      domain: "Filosofia della matematica",
      description:
        "Spesso invocato nei dibattiti su realismo matematico, sul significato di «infinito» e sui limiti dell'intuizione.",
    },
  ],
  lsystem: [
    {
      domain: "Piante procedurali in giochi e film",
      description:
        "Alberi, felci ed erba in titoli come Il Re Leone (1994), Avatar (2009) e innumerevoli giochi moderni sono generati da L-system tramite SpeedTree e middleware simili.",
    },
    {
      domain: "Architettura e CAD",
      description:
        "Gli strumenti di architettura generativa (Grasshopper per Rhino) usano gli L-system per far crescere strutture ramificate, facciate e reti stradali.",
    },
    {
      domain: "Ricerca in biologia vegetale",
      description:
        "Chi studia biologia vegetale adatta gli L-system a specie reali (per esempio la topologia del melo) per analizzare dinamiche di crescita, competizione per la luce e ottimizzazione della resa.",
    },
    {
      domain: "Composizione musicale",
      description:
        "Chi compone mappa stringhe di L-system su eventi MIDI per far crescere algoritmicamente temi che sviluppano autosimilarità frattale nel tempo.",
    },
  ],
  wang: [
    {
      domain: "Grafica in tempo reale",
      description:
        "I tileset di Wang permettono di impacchettare texture non ripetitive (erba, mattoni, sabbia) in atlanti molto piccoli, importante su dispositivi a memoria limitata come le GPU mobili.",
    },
    {
      domain: "Level design procedurale",
      description:
        "I motori di gioco (Houdini, motori roguelike su misura) usano le tessere di Wang per assemblare grandi mappe di dungeon e di mondo a partire da piccoli blocchi modulari, senza giunzioni visibili.",
    },
    {
      domain: "Materiali e quasicristalli",
      description:
        "La teoria delle tessere di Wang si sovrappone in parte alla matematica dei quasicristalli: entrambe producono disposizioni infinite aperiodiche.",
    },
  ],
  collatz: [
    {
      domain: "Problema aperto di matematica pura",
      description:
        "È annoverato fra i problemi aperti più celebri della teoria elementare dei numeri; verificato al calcolatore fino a 2,95×10²⁰ al 2024.",
    },
    {
      domain: "Calcolo distribuito",
      description:
        "Il progetto BOINC / collatzconjecture.org effettua in crowdsourcing la ricerca di un controesempio sfruttando tempo GPU di volontari.",
    },
    {
      domain: "Pedagogia",
      description:
        "Usato nelle dimostrazioni di «trucchi con i numeri» alle scuole medie e in progetti di ricerca della laurea triennale sulle successioni intere.",
    },
  ],
  doublependulum: [
    {
      domain: "Robotica",
      description:
        "I bracci robotici a due maglie sono matematicamente dei pendoli doppi; capire il loro accoppiamento non lineare è essenziale per il controllo stabile dei manipolatori industriali.",
    },
    {
      domain: "Biomeccanica",
      description:
        "Gli arti umani durante camminata, lancio e movimenti ginnici sono modellati come sistemi a pendolo multiplo per la ricerca su riabilitazione e protesi.",
    },
    {
      domain: "Musei della scienza",
      description:
        "Le esposizioni di pendolo doppio nei musei (per esempio Exploratorium, Deutsches Museum) mostrano fisicamente al pubblico l'effetto farfalla.",
    },
    {
      domain: "Acrobazia e rigging",
      description:
        "Il Cirque du Soleil e i rigger teatrali devono comprendere la dinamica pendolo-su-pendolo per coreografie sicure di trapezio e tessuti aerei.",
    },
  ],
  bzr: [
    {
      domain: "Aritmie cardiache",
      description:
        "Pattern di onde a spirale molto simili alle spirali BZR sono osservati sulla superficie del cuore durante la fibrillazione, centrali per la progettazione e la ricerca sui defibrillatori.",
    },
    {
      domain: "Neuroscienze",
      description:
        "La depressione corticale propagata (un'onda di depolarizzazione neurale legata all'emicrania) è modellata come un mezzo eccitabile in stile BZR.",
    },
    {
      domain: "Didattica della chimica",
      description:
        "BZR è la più suggestiva dimostrazione di «chimica viva» che un insegnante di chimica del liceo possa mostrare: oscillazione visibile in una beuta.",
    },
    {
      domain: "Teoria da Nobel",
      description:
        "Ilya Prigogine ha vinto il Nobel del 1977 per la teoria delle strutture dissipative, fondata su sistemi come BZR.",
    },
  ],
  turingpattern: [
    {
      domain: "Biologia dello sviluppo",
      description:
        "Strisce dei pesci zebra, spaziatura dei follicoli piliferi nei topi, formazione delle impronte digitali e pattern delle dita negli embrioni di vertebrati sono stati misurati seguire dinamiche di Turing.",
    },
    {
      domain: "Fillotassi vegetale",
      description:
        "Le disposizioni a spirale dei semi di girasole, delle squame delle pigne e degli ananas emergono da reazione-diffusione più angolo aureo: chimica di Turing su una superficie in crescita.",
    },
    {
      domain: "Arte generativa e grafica",
      description:
        "I pattern di reazione-diffusione sono molto usati come rumore procedurale per texture (pelle, corteccia, corallo) in strumenti 3D come Substance Designer e Houdini.",
    },
    {
      domain: "Rilascio di farmaci e materiali",
      description:
        "Microstrutture auto-organizzate in membrane polimeriche e rivestimenti a rilascio di farmaci sono progettate sfruttando instabilità di tipo Turing.",
    },
  ],
  sierpinski: [
    {
      domain: "Antenne frattali",
      description:
        "Le antenne con triangolo di Sierpiński sono prodotti commerciali: cellulari, router Wi-Fi e dispositivi GPS usano patch frattali multibanda che risuonano a molte frequenze su un'area ridotta.",
    },
    {
      domain: "Scambiatori di calore",
      description:
        "Canali ramificati in stile Sierpiński compaiono in piastre di raffreddamento stampate per LED ad alta potenza e per il raffreddamento dei chip, massimizzando la superficie.",
    },
    {
      domain: "Compressione e grafica",
      description:
        "I sistemi di funzioni iterate (IFS in stile Sierpiński) sono alla base degli algoritmi di compressione frattale delle immagini, ancora usati in codificatori di nicchia per immagini aeree.",
    },
    {
      domain: "Reti",
      description:
        "L'instradamento IP gerarchico e le topologie ad albero ereditano proprietà di scaling frattale alla Sierpiński utili al bilanciamento del carico.",
    },
  ],
  chaosgame: [
    {
      domain: "Bioinformatica",
      description:
        "La Chaos Game Representation (CGR) è un modo standard di visualizzare sequenze di DNA: ogni nucleotide spinge un punto verso uno dei quattro angoli di un quadrato; le specie si raggruppano in firme frattali riconoscibili.",
    },
    {
      domain: "Compressione frattale",
      description:
        "La compressione frattale delle immagini di Barnsley codifica le immagini come un piccolo insieme di mappe contrattive recuperate tramite il gioco del caos.",
    },
    {
      domain: "Texturizzazione procedurale",
      description:
        "Le uscite del gioco del caos (varianti della felce di Barnsley) sono ampiamente usate per fogliame procedurale e pennellate stilizzate.",
    },
  ],
  penrose: [
    {
      domain: "Quasicristalli",
      description:
        "La scoperta di Dan Shechtman nel 1982 dei quasicristalli metallici (Nobel 2011) è stata compresa grazie alle tassellature di Penrose: la stessa matematica a simmetria quintupla governa entrambi.",
    },
    {
      domain: "Architettura",
      description:
        "La facciata della Storey Hall a Melbourne e diversi pattern matematico-islamici del palazzo Topkapı usano geometria aperiodica in stile Penrose.",
    },
    {
      domain: "Scienza dei materiali",
      description:
        "Esistono oggi rivestimenti quasicristallini commerciali (per esempio sulle padelle antiaderenti Sjöbo), che sfruttano disposizioni atomiche in stile Penrose.",
    },
    {
      domain: "Crittografia",
      description:
        "Sono stati proposti di recente generatori pseudocasuali che usano sequenze di tassellature aperiodiche per campionamento a bassa discrepanza.",
    },
  ],
  apollonian: [
    {
      domain: "Impacchettamento granulare",
      description:
        "Il modo in cui sabbia, ghiaia e polveri farmaceutiche riempiono i contenitori è modellato con impacchettamenti di sfere in stile apolloniano, importante per calcestruzzo, compresse e metallurgia delle polveri.",
    },
    {
      domain: "Teoria dei numeri",
      description:
        "Gli impacchettamenti apolloniani interi sono studiati dalla teoria analitica dei numeri: lavori di Sarnak, Bourgain e Kontorovich hanno fornito nuovi risultati sulle curvature prime.",
    },
    {
      domain: "Fisica di schiume ed emulsioni",
      description:
        "Le strutture di schiuma (schiuma di birra, emulsioni alimentari, alveoli polmonari) ereditano nella loro formazione vincoli di impacchettamento alla apolloniana.",
    },
    {
      domain: "Design grafico",
      description:
        "Loghi, manifesti e disegni per tatuaggi usano i ricoprimenti apolloniani per una geometria radiale d'impatto.",
    },
  ],
  phi: [
    {
      domain: "Fillotassi vegetale",
      description:
        "Le spirali dei semi di girasole, le squame delle pigne e la disposizione delle foglie nella maggior parte delle piante convergono all'angolo aureo, verificato su migliaia di specie.",
    },
    {
      domain: "Frazioni continue",
      description:
        "φ ha lo sviluppo in frazione continua più semplice [1;1,1,…], il che lo rende il numero «più irrazionale», concetto chiave per la teoria KAM in meccanica classica.",
    },
    {
      domain: "Quasicristalli e Penrose",
      description:
        "I rapporti fra lati nelle tassellature di Penrose (e il fattore di inflazione) valgono esattamente φ; lo stesso rapporto compare in quasicristalli reali scoperti in natura nel 2009.",
    },
    {
      domain: "Teoria dei numeri",
      description:
        "I numeri di Fibonacci sono alla base del teorema di Zeckendorf e di rappresentazioni intere efficienti usate in alcuni algoritmi di compressione e strutture dati.",
    },
    {
      domain: "Scetticismo onesto",
      description:
        "Le affermazioni che φ comparirebbe nel Partenone, nella Gioconda, nella conchiglia del nautilus o nelle proporzioni del corpo umano sono in larga parte miti, smentiti fra gli altri da George Markowsky (1992).",
    },
  ],
  buffon: [
    {
      domain: "Integrazione Monte Carlo",
      description:
        "L'ago di Buffon è il seme storico dei metodi Monte Carlo, oggi usati ovunque, dalla valutazione finanziaria (Black-Scholes) alla simulazione di fisica delle particelle (Geant4), fino al rendering (path tracing).",
    },
    {
      domain: "Simulazione fisica",
      description:
        "Il campionamento casuale di integrali ad alta dimensionalità in QCD reticolare, ingegneria nucleare e progettazione di reattori estende la logica di Buffon a milioni di dimensioni.",
    },
    {
      domain: "Grafica computerizzata",
      description:
        "Il campionamento stratificato dei raggi luminosi nei moderni path tracer (Pixar, Cycles, Unreal Lumen) discende in linea diretta dall'ago di Buffon.",
    },
    {
      domain: "Didattica della statistica",
      description:
        "Dimostrazione introduttiva standard di probabilità; ancora oggi proposta nei laboratori di statistica di base in tutto il mondo.",
    },
  ],
  hilberthotel: [
    {
      domain: "Teoria degli insiemi e didattica",
      description:
        "Analogia canonica per capire l'aritmetica cardinale e la differenza fra infiniti numerabili e non numerabili.",
    },
    {
      domain: "Programmare strutture infinite",
      description:
        "Le liste pigre infinite in Haskell, i generatori in Python e gli stream in Scala fanno eco ai rimescolamenti in stile hotel di Hilbert dell'infinito numerabile.",
    },
    {
      domain: "Divulgazione scientifica",
      description:
        "Video di TED-Ed, Vsauce, PBS Infinite Series: la spiegazione moderna dell'infinito più condivisa.",
    },
  ],
  gabrielshorn: [
    {
      domain: "Didattica dell'analisi",
      description:
        "Esempio standard di inizio analisi di un integrale improprio controintuitivo, presente in ogni libro di analisi del secondo anno.",
    },
    {
      domain: "Filosofia della matematica",
      description:
        "Citato nei dibattiti sul significato dei paradossi geometrici e sui limiti dell'intuizione fisica, esperimento mentale fondante.",
    },
    {
      domain: "Microfluidica",
      description:
        "Analoghi reali con flusso capillare in canali sempre più stretti (dispositivi microfluidici) si scontrano con i casi limite formalizzati dal corno di Gabriele.",
    },
  ],
  cantor: [
    {
      domain: "Teoria della calcolabilità",
      description:
        "La diagonale di Cantor produce direttamente la prova del problema della fermata di Turing e i teoremi di incompletezza di Gödel, pietre angolari dell'informatica teorica.",
    },
    {
      domain: "Teoria dei linguaggi di programmazione",
      description:
        "Usata per dimostrare che non esiste un sistema di tipi «universale» che decida il type-checking per tutti i programmi (teorema di Rice).",
    },
    {
      domain: "Crittografia e complessità",
      description:
        "Gli argomenti di diagonalizzazione sono alla base dei risultati moderni di teoria della complessità: separazioni fra P, NP, EXP.",
    },
    {
      domain: "Filosofia della matematica",
      description:
        "L'argomento di Cantor ha rovesciato le visioni aristoteliche e kantiane dell'infinito, plasmando la logica e la filosofia analitica del Novecento.",
    },
  ],
  boids: [
    {
      domain: "Effetti visivi al cinema",
      description:
        "Batman: Il ritorno (sciame di pipistrelli del 1992), Il Re Leone (stampede di gnu del 1994) e innumerevoli film moderni usano i Boids, di solito tramite Massive o Houdini.",
    },
    {
      domain: "Sciami di droni",
      description:
        "Gli show di droni da record di Intel (Olimpiadi di PyeongChang 2018, Olimpiadi di Parigi 2024) usano regole derivate dai Boids su grande scala.",
    },
    {
      domain: "Simulazione di folle",
      description:
        "Gli studi di architettura simulano evacuazioni di stadi e flussi nei centri commerciali con agenti in stile Boids, usati nella progettazione degli stadi dagli anni 2000.",
    },
    {
      domain: "Sciami robotici",
      description:
        "I laboratori di ricerca usano regole in stile Boids per sciami robotici autonomi nella ricerca e soccorso e nel monitoraggio agricolo.",
    },
    {
      domain: "Natura reale",
      description:
        "Studi empirici sulle mormorazioni degli storni (Cavagna et al., 2010), sui banchi di pesci e sui branchi di mammiferi confermano regole molto vicine ai Boids originali.",
    },
  ],
  aizawa: [
    {
      domain: "Ricerca sui sistemi dinamici",
      description:
        "Aizawa appartiene a una famiglia di attrattori strani 3D usati per testare integratori numerici, algoritmi di visualizzazione e metodi di rilevamento del caos.",
    },
    {
      domain: "Arte matematica",
      description:
        "Gli artisti generativi rendono gli attrattori di Aizawa, Thomas e Halvorsen come plot, stampe e animazioni venduti su Etsy e nelle fiere d'arte.",
    },
    {
      domain: "Didattica",
      description:
        "Sempre più usato accanto a Lorenz nei corsi di sistemi dinamici della laurea magistrale per mostrare un repertorio più ampio di forme caotiche.",
    },
  ],
  dla: [
    {
      domain: "Elettrochimica",
      description:
        "Depositi di zinco, rame e altri metalli ottenuti in celle elettrolitiche formano dendriti di tipo DLA, direttamente rilevanti per galvanica, progettazione delle batterie (dendriti di litio) e corrosione.",
    },
    {
      domain: "Crescita dei cristalli",
      description:
        "La formazione dei fiocchi di neve, la brina sulle finestre, le dendriti minerali nelle rocce: tutte esibiscono leggi di scaling DLA.",
    },
    {
      domain: "Biologia",
      description:
        "I fronti di colonie batteriche su piastre di agar, i coni di crescita neuronali e il bordo di alcuni tumori seguono regole in stile DLA.",
    },
    {
      domain: "Fisica dei fulmini",
      description:
        "La ramificazione dei fulmini e i pattern di rottura dielettrica sono ben modellati dalla DLA.",
    },
  ],
  langton: [
    {
      domain: "Vita artificiale",
      description:
        "La formica di Langton è un esempio fondante del campo della vita artificiale che lui contribuì a fondare al Santa Fe Institute.",
    },
    {
      domain: "Informatica teorica",
      description:
        "Usata come esempio minimo di calcolo universale per macchine di Turing 2D; ancora citata negli articoli fondativi di complessità.",
    },
    {
      domain: "Didattica",
      description:
        "Esempio introduttivo prediletto nei corsi sugli automi cellulari: la fase «autostrada» è uno dei fenomeni emergenti più accessibili dell'informatica.",
    },
  ],
  pascalmod: [
    {
      domain: "Teoria dei numeri",
      description:
        "Il teorema di Lucas (1878) alimenta direttamente algoritmi efficienti per coefficienti binomiali modulo primo, usati in crittografia, combinatoria sulle parole e programmazione competitiva.",
    },
    {
      domain: "Teoria dei codici",
      description:
        "I codici a correzione di errore Reed-Muller e BCH si basano sulla macchineria dei coefficienti binomiali modulo p; sono nei codici QR, nelle sonde di spazio profondo (Mariner 9, Voyager) e nella TV digitale DVB-T.",
    },
    {
      domain: "Arti visive",
      description:
        "Pascal mod 2 è l'origine algebrica del triangolo di Sierpiński, venduto come poster, tessuto in tappeti, usato in installazioni in galleria.",
    },
  ],
  sternbrocot: [
    {
      domain: "Musica al computer e accordature",
      description:
        "I compositori microtonali usano Stern-Brocot per trovare approssimazioni temperate ai rapporti dell'intonazione naturale, centrale per la musica xenarmonica.",
    },
    {
      domain: "Progettazione di ingranaggi in robotica",
      description:
        "Le ricerche della migliore approssimazione razionale per rapporti di trasmissione attraversano l'albero di Stern-Brocot per trovare riduzioni meccaniche efficienti.",
    },
    {
      domain: "Calendari",
      description:
        "Le regole degli anni bisestili basate su frazioni continue (calendario persiano, correzioni gregoriane proposte) derivano dalle mediane di Stern-Brocot.",
    },
    {
      domain: "Rendering di immagini",
      description:
        "Il campionamento subpixel e la moderna rasterizzazione dei caratteri usano mediane in stile Stern-Brocot per scegliere i rapporti di copertura del pixel.",
    },
  ],
  ulam: [
    {
      domain: "Teoria dei numeri pura",
      description:
        "Visualizzare i numeri primi tramite spirali in stile Ulam continua a ispirare nuove congetture sulle densità di primi polinomiali (Hardy-Littlewood, Sato-Tate).",
    },
    {
      domain: "Didattica",
      description:
        "Esposizione standard nei musei di matematica ed esplorazione introduttiva nei corsi di teoria dei numeri.",
    },
    {
      domain: "Arte generativa",
      description:
        "Opere derivate dalla spirale di Ulam compaiono nelle mostre di artisti (Roman Verostko, Tristan Perich).",
    },
  ],
  cardioid: [
    {
      domain: "Ingegneria audio",
      description:
        "I microfoni cardioidi (quelli usati da ogni podcaster e da chi lavora nel broadcasting) devono il nome al diagramma di ripresa cardioide: sensibili davanti e sordi dietro.",
    },
    {
      domain: "Progettazione di antenne",
      description:
        "Alcuni diagrammi di direttività di antenne sono cardioidi; comuni in VHF marino e negli apparati di radiogoniometria.",
    },
    {
      domain: "Architettura e illuminotecnica",
      description:
        "I riflettori cardioidi sono usati nell'illuminazione teatrale classica (PAR cans) per proiettare fasci asimmetrici.",
    },
    {
      domain: "Collegamento con Mandelbrot",
      description:
        "Il bulbo principale dell'insieme di Mandelbrot è esattamente una cardioide; comprenderne la forma illumina il diagramma di biforcazione di Mandelbrot.",
    },
  ],
  galton: [
    {
      domain: "Didattica della statistica",
      description:
        "La macchina di Galton è la dimostrazione canonica del teorema del limite centrale, presente in quasi ogni museo della scienza (Deutsches Museum, Boston Museum of Science, MOSS Toronto).",
    },
    {
      domain: "Quinconce in genetica",
      description:
        "Galton costruì la macchina originale per rendere visibile la statistica ereditaria al pubblico vittoriano; pose le basi della biometria e della genetica statistica.",
    },
    {
      domain: "Plinko e game design",
      description:
        "Le macchine di Galton hanno ispirato il gioco TV Plinko e i moderni giochi mobili di pachinko e slot, sia fisici sia digitali.",
    },
    {
      domain: "Analisi delle tolleranze produttive",
      description:
        "I calcoli statistici di catene di tolleranze in ingegneria meccanica richiamano direttamente la logica del teorema del limite centrale visualizzata dalla macchina di Galton.",
    },
  ],
  magpendulum: [
    {
      domain: "Dimostrazioni di caos",
      description:
        "Il gioco da scrivania «pendolo a tre magneti» è la più popolare dimostrazione fisica dei bacini d'attrazione frattali, venduto da ThinkGeek, Nikola Labs e da molti negozi di regali scientifici.",
    },
    {
      domain: "Ricerca sulla levitazione magnetica",
      description:
        "Le dinamiche dei pendoli a magnete permanente sono alla base dei treni maglev, dei cuscinetti magnetici e degli ammortizzatori magnetoreologici.",
    },
    {
      domain: "Didattica",
      description:
        "Dimostrazione standard di dinamica non lineare nella laurea triennale in fisica; serve a insegnare spazio delle fasi, dissipazione e sensibilità allo stato finale.",
    },
  ],
  godel: [
    {
      domain: "Fondamenti della matematica",
      description:
        "Gödel ha chiuso il programma di Hilbert di meccanizzazione della matematica; ha rimodellato ciò che il mondo matematico crede dimostrabile in linea di principio.",
    },
    {
      domain: "Informatica",
      description:
        "L'indefinibilità della verità di Tarski, il problema della fermata di Turing e il teorema di Rice ne sono discendenti diretti, presenti in ogni corso di logica e calcolabilità della laurea triennale.",
    },
    {
      domain: "Filosofia della mente",
      description:
        "L'argomento di Penrose secondo cui la mente umana non è puramente algoritmica (La mente nuova dell'imperatore, 1989) si appoggia molto a Gödel (controverso ma influente).",
    },
    {
      domain: "Software verificato",
      description:
        "I moderni assistenti di prova (Coq, Lean, Isabelle) si scontrano ogni giorno con i limiti di Gödel; tutta la loro utilità sta nel formalizzare ciò che è dimostrabile dentro un sistema esplicito.",
    },
  ],
  halting: [
    {
      domain: "Compilatori e analisi statica",
      description:
        "I moderni analizzatori statici (Coverity, Infer, il borrow checker di Rust) devono rinunciare a una precisione perfetta perché le proprietà non triviali dei programmi sono indecidibili: conseguenza diretta del problema della fermata (teorema di Rice).",
    },
    {
      domain: "Antivirus",
      description:
        "Perché nessun antivirus prende tutti i malware: rilevare perfettamente i programmi ostili equivarrebbe a risolvere una variante del problema della fermata.",
    },
    {
      domain: "Cloud di calcolo",
      description:
        "Gli autoscaler in cloud non possono mai garantire che «questo job utente terminerà»; impongono timeout perché decidere la fermata è impossibile.",
    },
    {
      domain: "Didattica",
      description:
        "Introduzione canonica all'indecidibilità in ogni corso di teoria della calcolabilità del pianeta.",
    },
  ],
  pvsnp: [
    {
      domain: "Crittografia",
      description:
        "Se P = NP, RSA, AES, ogni blockchain e tutto il traffico protetto da TLS sarebbero rotti dall'oggi al domani: ogni segreto digitale moderno dipende dal fatto che P ≠ NP valga effettivamente.",
    },
    {
      domain: "Ottimizzazione",
      description:
        "Logistica (instradamento UPS), progettazione dei chip (place-and-route) e ricerca degli iperparametri nel machine learning affrontano problemi NP-difficili con euristiche perché le soluzioni esatte sono intrattabili.",
    },
    {
      domain: "IA e solver SAT",
      description:
        "I moderni solver SAT/SMT (Z3, MiniSat) risolvono di routine istanze NP-difficili con milioni di variabili grazie a euristiche ingegnose, anche se la complessità nel caso pessimo è esponenziale.",
    },
    {
      domain: "Bioinformatica",
      description:
        "Folding proteico, assemblaggio di genomi e ricostruzione di alberi filogenetici sono tutti NP-difficili; questo spinge il campo a inventare algoritmi di approssimazione e metodi di IA (AlphaFold).",
    },
    {
      domain: "Premio aperto",
      description:
        "Uno dei sette problemi del millennio del Clay, con un premio da 1.000.000 di dollari per una dimostrazione o una confutazione.",
    },
  ],
  rsa: [
    {
      domain: "TLS / HTTPS",
      description:
        "Ogni icona a lucchetto nel browser coinvolge, nell'handshake iniziale, RSA o il suo cugino su curve ellittiche (ECDSA), miliardi di volte al secondo.",
    },
    {
      domain: "Firme digitali",
      description:
        "L'App Store di Apple, Google Play e Microsoft Update firmano ogni release con crittografia a chiave pubblica in stile RSA; se falsificabile, il malware si diffonderebbe senza ostacoli.",
    },
    {
      domain: "Banche e blockchain",
      description:
        "I messaggi SWIFT, le transazioni con chip e la maggior parte dei wallet blockchain si basano su ipotesi di difficoltà della fattorizzazione o del logaritmo discreto equivalenti a RSA.",
    },
    {
      domain: "Documenti d'identità",
      description:
        "I passaporti moderni (ICAO 9303) contengono dati biometrici firmati con RSA; il controllo di frontiera verifica la firma contro le CA nazionali.",
    },
    {
      domain: "Panico post-quantistico",
      description:
        "L'algoritmo di Shor rompe RSA su un computer quantistico sufficientemente grande; il NIST sta standardizzando i successori post-quantistici (Kyber, Dilithium).",
    },
  ],
  mobius: [
    {
      domain: "Nastri trasportatori industriali",
      description:
        "Le cinghie di trasmissione a nastro di Möbius si usurano in modo uniforme su entrambi i «lati» (ce n'è uno solo!), usate nelle vecchie macchine da stampa, nei moderni nastri di registrazione e in alcuni sistemi di nastri VHS.",
    },
    {
      domain: "Ingegneria meccanica",
      description:
        "Ingranaggi di Möbius e resistori a forma di Möbius sono stati brevettati per dimezzare rispettivamente usura e induttanza.",
    },
    {
      domain: "Ricerca topologica",
      description:
        "Il nastro di Möbius è la più semplice superficie non orientabile, porta d'ingresso a un vasto campo che classifica tutte le superfici, usato in cosmologia e teoria delle stringhe.",
    },
    {
      domain: "Arte e architettura",
      description:
        "Il Nastro infinito di Max Bill, il triangolo del simbolo del riciclo e architetti dal Messico ad Astana usano la topologia di Möbius per installazioni d'effetto.",
    },
    {
      domain: "Chimica",
      description:
        "Le molecole aromatiche di Möbius (Heilbronner 1964; prima sintesi nel 2003) portano un semi-twist degli elettroni π e mostrano proprietà elettroniche che nessun anello piatto può avere.",
    },
  ],
  eulerchar: [
    {
      domain: "Grafica computerizzata",
      description:
        "La validazione delle mesh (Blender, Maya) controlla V−S+F rispetto al χ atteso per rilevare buchi o geometria duplicata prima della stampa 3D.",
    },
    {
      domain: "Topologia dei dati",
      description:
        "Le pipeline di omologia persistente usano le caratteristiche di Eulero per sintetizzare la forma di nuvole di punti ad alta dimensionalità, applicata in genomica, reti di sensori e cosmologia.",
    },
    {
      domain: "Architettura",
      description:
        "Le cupole geodetiche di Buckminster Fuller (Spaceship Earth a Epcot, Biosphère di Montréal) sono progettate in modo che V−S+F=2 forzi esattamente 12 pentagoni fra gli esagoni.",
    },
    {
      domain: "Progettazione del pallone da calcio",
      description:
        "Il classico pallone a icosaedro troncato ha 12 pentagoni e 20 esagoni; la formula di Eulero spiega perché siano esattamente 12, non uno di meno.",
    },
    {
      domain: "Fisica delle particelle",
      description:
        "Il teorema dell'indice di Atiyah-Singer, fondamentale per la teoria di gauge moderna, generalizza la formula di Eulero e collega topologia ed equazioni differenziali.",
    },
  ],
  konigsberg: [
    {
      domain: "Nascita della teoria dei grafi",
      description:
        "Königsberg ha dato il via all'intero campo: oggi la teoria dei grafi è alla base del PageRank di Google, dell'analisi delle reti sociali, del layout dei chip e della pianificazione delle rotte.",
    },
    {
      domain: "Sequenziamento del DNA",
      description:
        "Gli algoritmi di cammino euleriano ispirati a Königsberg sono il cavallo da tiro dell'assemblaggio moderno dei genomi (Pevzner e Tang, 2001; usati in SPAdes, Velvet, megahit).",
    },
    {
      domain: "Ottimizzazione di percorsi",
      description:
        "Postini, camion della spazzatura e spazzaneve risolvono il problema del postino cinese, discendente diretto dei ponti di Königsberg.",
    },
    {
      domain: "Turismo",
      description:
        "Kaliningrad (la Königsberg moderna) sfrutta i ponti turisticamente; i visitatori tentano la passeggiata anche se solo cinque dei sette originari sono sopravvissuti alla Seconda guerra mondiale.",
    },
  ],
  fourcolor: [
    {
      domain: "Cartografia",
      description:
        "Cartografi e ingegneri GIS usano effettivamente algoritmi di colorazione a quattro colori per mappe politiche, atlanti per paese e visualizzazioni meteo.",
    },
    {
      domain: "Reti mobili",
      description:
        "L'assegnazione di frequenze fra antenne cellulari si riconduce a una colorazione di grafi; il teorema dei quattro colori è il caso limite per alcuni layout planari.",
    },
    {
      domain: "Pianificazione",
      description:
        "Calendari di esami universitari, sale conferenze e calendari sportivi sono tutti problemi di colorazione di grafi; le varianti planari ereditano il limite dei quattro colori.",
    },
    {
      domain: "Matematica verificata al computer",
      description:
        "Insieme alla congettura di Keplero, il teorema dei quattro colori è stato una pietra miliare della dimostrazione assistita al computer: la cultura degli assistenti di prova (Coq, Lean) trae da qui la propria legittimità.",
    },
  ],
  smallworld: [
    {
      domain: "Reti sociali",
      description:
        "La funzionalità «contatti di 2º grado» di LinkedIn, le cascate di retweet di Twitter e i «persone che potresti conoscere» di Facebook sfruttano la struttura a piccolo mondo per la rilevanza.",
    },
    {
      domain: "Modelli epidemici",
      description:
        "La modellistica della diffusione di COVID-19, le app di contact tracing e le strategie vaccinali usano modelli di rete a piccolo mondo per prevedere la dinamica dei focolai.",
    },
    {
      domain: "Ricerca sul cervello",
      description:
        "Studi di risonanza magnetica funzionale mostrano che il connettoma umano è una rete a piccolo mondo; il coefficiente di piccolo mondo è oggi un biomarcatore standard nella ricerca su Alzheimer e schizofrenia.",
    },
    {
      domain: "Routing su Internet",
      description:
        "Il grafo dei sistemi autonomi di Internet ha proprietà di piccolo mondo; BGP e i CDN moderni (Cloudflare, Fastly) sfruttano le brevi distanze in hop.",
    },
    {
      domain: "Six Degrees of Kevin Bacon",
      description:
        "Il gioco cinefilo del 1994 e il sito Bacon Number sono artefatti pop della teoria del piccolo mondo; il mondo matematico si contende numeri di Erdős bassi.",
    },
  ],
  diffusion: [
    {
      domain: "Generazione di immagini",
      description:
        "Stable Diffusion, Midjourney, DALL·E 3 e Imagen sono tutti modelli di diffusione latente. Digiti un prompt e il modello riporta rumore gaussiano a un'immagine coerente con il testo.",
    },
    {
      domain: "Generazione video",
      description:
        "Sora, Veo e Runway estendono la stessa matematica della diffusione a tre dimensioni (altezza × larghezza × tempo), così il denoiser impara coerenza spazio-temporale oltre all'aspetto.",
    },
    {
      domain: "Progettazione di farmaci e proteine",
      description:
        "RFdiffusion (laboratorio Baker) e Chroma generano nuovi scheletri proteici denoising di coordinate 3D al posto dei pixel; candidati pubblicati sono stati sintetizzati e si ripiegano correttamente.",
    },
    {
      domain: "Audio e parlato",
      description:
        "AudioLDM, Riffusion e la linea di sintesi vocale ElevenLabs/Vall-E usano diffusione 1D su forme d'onda o spettrogrammi per generare musica e voci naturali a partire da testo.",
    },
    {
      domain: "Fisica e termodinamica",
      description:
        "Il processo diretto è letteralmente dinamica di Langevin: il calendario di rumore rispecchia un sistema che rilassa verso l'equilibrio termico. L'articolo originale di Sohl-Dickstein (2015) era formulato come termodinamica fuori equilibrio.",
    },
  ],
  riemann: [
    {
      domain: "Teorema dei numeri primi",
      description:
        "Il termine d'errore nel conteggio dei primi sotto N è controllato dagli zeri di ζ; l'ipotesi di Riemann equivale al limite più stretto possibile su quanto irregolarmente i primi siano distribuiti.",
    },
    {
      domain: "Crittografia",
      description:
        "RSA, la crittografia ellittica e la durezza della fattorizzazione dipendono da ipotesi sulla distribuzione dei primi; enunciati RH-equivalenti alimentano i migliori limiti noti sulla sicurezza crittografica.",
    },
    {
      domain: "Caos quantistico",
      description:
        "La statistica delle distanze tra zeri di zeta coincide con quella degli autovalori di grandi matrici hermitiane casuali, le stesse usate per modellare i livelli di energia dei nuclei pesanti. La congettura di Montgomery-Dyson (1972) è uno dei ponti più sorprendenti della matematica.",
    },
    {
      domain: "Numerica verificata al computer",
      description:
        "I primi 10^13 zeri non banali sono stati calcolati sulla retta critica (Xavier Gourdon, 2004 e successori). Nessuna campagna di verifica ha mai trovato un controesempio a RH.",
    },
    {
      domain: "Divulgazione e prestigio dei problemi aperti",
      description:
        "Riemann è il problema irrisolto più famoso al di fuori di Fermat: un Clay Millennium Prize (1 M$), apparizioni ricorrenti nella narrativa (A Beautiful Mind, La musica dei numeri primi) e un flusso costante di «dimostrazioni» che non sopravvivono al peer review.",
    },
  ],
  backprop: [
    {
      domain: "Deep learning",
      description:
        "Ogni rete neurale moderna (classificatori di immagini, modelli di linguaggio, raccomandatori) è allenata con la retropropagazione. PyTorch e JAX la implementano come nucleo di differenziazione (autograd).",
    },
    {
      domain: "Visione artificiale",
      description:
        "Le reti convoluzionali per imaging medico, guida autonoma e identificazione biometrica apprendono i kernel di filtro direttamente da dati etichettati con backprop; i gradienti scorrono indietro attraverso convoluzioni e pooling.",
    },
    {
      domain: "Modelli linguistici",
      description:
        "GPT, Claude, Llama e ogni transformer si allenano retropropagando la cross-entropy attraverso migliaia di miliardi di parametri. L'unico algoritmo che scala da un neurone a mille miliardi.",
    },
    {
      domain: "Robotica e controllo",
      description:
        "I metodi policy-gradient nell'apprendimento per rinforzo usano backprop per aggiornare controllori neurali a partire da segnali di ricompensa; i moderni robot bipedi e di manipolazione destra lo usano tutti.",
    },
    {
      domain: "Problemi inversi nelle scienze",
      description:
        "I fisici invertono esperimenti costruendo il modello in avanti in PyTorch/JAX e retropropagando attraverso di esso, usato nel design di proteine (AlphaFold), nel rendering differenziabile e nel design sperimentale gradient-based.",
    },
  ],
};
