import type { StoriesDict } from "./stories";

export const it: StoriesDict = {
  sectionLabels: {
    cathedral: "Cattedrale",
    atelier: "Atelier",
    resonance: "Risonanza",
    story: "Storia",
    explorer: "Esploratore",
    sandbox: "Sandbox",
    sound: "Suono",
  },
  pages: {
    mandelbrot: {
      pretitle: "Tema II · Caos",
      title: "L'insieme di Mandelbrot",
      tagline: "Eleva al quadrato e somma. Per sempre.",
      intro:
        "Uno degli oggetti più fotografati della matematica è la visualizzazione di una regola assurdamente semplice. Qui sotto: qual è la regola, cosa stiamo davvero guardando e un pulsante diretto verso l'Esploratore per quando vuoi volare.",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · La regola",
          title: "Scegli un numero complesso, poi itera",
          body: "Scegli un numero complesso qualsiasi c. Avvia una successione a z₀ = 0 e continua ad applicare zₙ₊₁ = zₙ² + c. Questa è l'intera regola. Poi facciamo una sola domanda sì/no: la successione resta limitata o finisce per fuggire all'infinito? L'insieme dei valori di c per cui la successione resta limitata: quello è l'insieme di Mandelbrot. Tutto il resto, immagine famosa inclusa, è solo una risposta colorata a quella domanda.",
        },
        {
          pretitle: "Passo due · Osservare l'orbita",
          title: "Tre punti, tre destini",
          body: "Aiuta vedere davvero la successione. Per un c profondo dentro l'insieme, l'orbita si stringe attorno a un piccolo anello e non lo lascia mai. Per un c appena fuori, l'orbita deriva verso l'esterno e poi esplode in una manciata di passi. Per un c proprio sul confine, l'orbita danza per sempre, senza mai stabilizzarsi né fuggire. I tre pannelli animati qui sotto mostrano questi tre regimi fianco a fianco.",
        },
        {
          pretitle: "Passo tre · Perché l'immagine è infinita",
          title: "Il confine non si semplifica mai",
          body: "Quando colori ogni c in base a quanto rapidamente la sua orbita fugge, il confine si accende. Il fatto sorprendente, dimostrato da Tan Lei e altri, è che il confine è autosimile in senso profondo: ovunque tu zoomi, trovi nuove minuscole copie dell'intera forma, circondate da filigrane che non si ripetono mai. Per questo l'Esploratore scende fino a uno zoom di 10¹⁰: c'è genuinamente qualcosa di nuovo a ogni scala.",
        },
        {
          pretitle: "Passo quattro · I punti fissi",
          title: "Dove si nasconde la matematica",
          body: "All'interno della grande cardioide centrale, l'iterazione converge a un singolo punto fisso. All'interno di ogni disco rotondo attaccato ad essa, l'iterazione converge a un 2-ciclo, poi a un 4-ciclo, poi a 8: la stessa cascata di raddoppi di periodo della mappa logistica. L'insieme di Mandelbrot è, in senso preciso, una mappa di dove la storia della logistica è calma e dove diventa caotica. Due famosi sistemi caotici, un'unica immagine.",
        },
      ],
    },
    life: {
      pretitle: "Tema III · Computazione",
      title: "Il Gioco della Vita di Conway",
      tagline: "Quattro regole. Ne seguono universi.",
      intro:
        "Martin Gardner presentò le regole di Conway nella sua rubrica di Scientific American dell'ottobre 1970. Due pagine di rivista, quattro righe di regole, e una comunità di matematici ha passato cinquant'anni a scoprire ciò che già vi era contenuto. La Sandbox ti consente di disegnare ed eseguire qualsiasi schema. Ma prima, le quattro regole in azione.",
      ctaInteractive: "→ Apri la Sandbox",
      sections: [
        {
          pretitle: "Passo uno · Le regole",
          title: "Nascita, sopravvivenza, morte, e nient'altro",
          body: "La griglia è infinita, ogni cella è viva o morta, e ogni cella guarda i suoi otto vicini. Se una cella morta si trova circondata da esattamente tre vicini vivi, si accende; se una cella viva ne ha già due o tre attorno, passa intera al passo successivo. Ogni altro caso (troppo pochi vicini, troppi vicini, nessun vicino) uccide la cella. Le quattro demo animate qui sotto mostrano ciascuna regola in azione su una griglia cinque per cinque.",
        },
        {
          pretitle: "Passo due · Dalle regole al movimento",
          title: "L'Aliante cammina",
          body: "Uno schema di cinque celle, l'Aliante, è la cosa mobile più piccola in Life. Osservalo avanzare. Dopo quattro generazioni è tornato alla forma originaria, ma spostato di una cella in diagonale. Così funziona il movimento in un mondo che non ha il concetto di movimento: una forma che, dopo qualche applicazione delle regole, si ritrova uguale a se stessa altrove.",
        },
        {
          pretitle: "Passo tre · Dal movimento alla computazione",
          title: "Gli alianti trasportano informazione",
          body: "Se un aliante si muove, può essere indirizzato. Se può essere indirizzato, può collidere con altri alianti. Dalle collisioni si possono costruire AND, OR, NOT, e da quelli, ogni circuito booleano. Sono state costruite macchine di Turing, simulatori di Game of Life e interi calcolatori programmabili interamente da alianti accuratamente disposti. La Sandbox contiene il preset della Pistola di Alianti di Gosper: uno schema che spara un aliante ogni trenta generazioni, per sempre.",
        },
        {
          pretitle: "Passo quattro · Cosa ci dice questo",
          title: "La complessità non richiede regole complesse",
          body: "L'affermazione più profonda è filosofica. Life mostra che una struttura elaborata (movimento, replicazione, computazione, persino coscienza, se credi alle versioni forti) può risiedere dentro una regola abbastanza piccola da scrivere su una cartolina. È la stessa lezione che NAND offre alla logica e la Regola 110 agli automi cellulari. Una piccola primitiva, applicata con disciplina, basta.",
        },
      ],
    },
    nand: {
      pretitle: "Tema · Logica",
      title: "La barra di Sheffer",
      tagline: "Una sola porta basta per tutta la logica digitale.",
      intro:
        "La porta NAND è l'hardware di calcolatore più semplice che si possa tenere in mente. Il Costruttore ti consente di passare da una porta all'altra e di vedere il loro scheletro NAND aggiornarsi in tempo reale.",
      ctaInteractive: "→ Apri il Costruttore",
      sections: [
        {
          pretitle: "Passo uno · La porta",
          title: "Quattro righe, fissate nel 1913",
          body: "La barra di Henry Sheffer (a ↑ b) è la negazione dell'AND. Restituisce 1 a meno che entrambi gli ingressi siano 1. L'articolo di Sheffer del 1913 mostrò che questo unico operatore (insieme a costanti e variabili) può esprimere qualunque proposizione della logica booleana classica. Charles Sanders Peirce aveva silenziosamente annotato lo stesso fatto in un manoscritto inedito trent'anni prima; entrambi sono giunti al risultato indipendentemente.",
        },
        {
          pretitle: "Passo due · Costruire tutto il resto",
          title: "Stessa pietra, molte forme",
          body: "Il trucco è la composizione. Riporta l'uscita del NAND in un altro NAND, talvolta collegando una copia di un ingresso a se stesso, e le quattro porte classiche emergono quasi subito. NOT è un solo NAND. AND ne richiede due. OR tre. XOR quattro. Qualunque altra espressione booleana si può poi assemblare a partire da queste.",
        },
        {
          pretitle: "Passo tre · Perché ai chip importa",
          title: "Un mare di NAND nel silicio",
          body: "I transistor CMOS realizzano il NAND con quattro transistor, meno di quanti ne servano per AND o OR. Poiché ogni espressione booleana si riduce a NAND, i progettisti di chip spesso sintetizzano un intero circuito con nient'altro: una fila di celle NAND identiche, cablate in sommatori, multiplexer, memorie, fino a una CPU. Ogni calcolatore moderno è, fisicamente, la barra di Sheffer iterata qualche miliardo di volte.",
        },
        {
          pretitle: "Passo quattro · L'altro lato",
          title: "NAND ha vinto il chip, NOR ha vinto la Luna",
          body: "NOR (¬(a ∨ b)) è l'altra singola porta funzionalmente completa. L'Apollo Guidance Computer che portò gli umani sulla Luna fu costruito interamente con porte NOR. NAND vinse la corsa dei chip di consumo; NOR vinse la Luna. Due modi per costruire un universo: scegli una parte.",
        },
      ],
    },
    iota: {
      pretitle: "Tema · Computazione",
      title: "Il combinatore Iota",
      tagline: "Un solo simbolo, Turing-completo.",
      intro:
        "Iota è la più semplice base nota a un solo combinatore: una singola regola di riscrittura da cui discende ogni funzione calcolabile. Il Riduttore legge qualunque espressione SKI o Iota e la riscrive, passo dopo passo, fino alla sua forma normale.",
      ctaInteractive: "→ Apri il Riduttore",
      sections: [
        {
          pretitle: "Passo uno · Logica combinatoria",
          title: "Due lettere che calcolano tutto",
          body: "Negli anni Venti Moses Schönfinkel e Haskell Curry mostrarono che tutta la computazione poteva essere costruita a partire da due piccole regole. Chiamiamole S e K. Prendono altre cose come ingresso e le riarrangiano, nessuna variabile necessaria. Insieme formano il calcolo dei combinatori SKI, dimostrabilmente potente quanto qualunque lambda calcolo, qualunque linguaggio di programmazione, qualunque macchina di Turing.",
        },
        {
          pretitle: "Passo due · Un solo simbolo",
          title: "Iota di Chris Barker",
          body: "Nel 2001 Chris Barker trovò un singolo combinatore che contiene sia S sia K. Lo chiamò Iota (ι, ℩) e lo definì come ι x = x S K. Da quella singola riga, sia S sia K possono essere riderivati. Applica Iota a Iota in uno schema specifico, e ne esce S. Uno schema diverso restituisce K. Con nient'altro che il simbolo ι e parentesi, ogni funzione calcolabile può essere espressa.",
        },
        {
          pretitle: "Passo tre · La forma di una dimostrazione",
          title: "Universalità in un solo simbolo",
          body: "L'argomento è breve. La definizione di Iota dà x S K quando viene applicata a x. Scegli x con astuzia (Iota di nuovo, applicato a Iota, applicato a Iota) e lo srotolamento toglie strati finché resta solo K. Scegli un altro schema, e resta solo S. Poiché S e K insieme sono Turing-completi (Schönfinkel, 1924), e Iota produce entrambi, anche Iota da sola deve esserlo.",
        },
        {
          pretitle: "Passo quattro · Perché è importante",
          title: "Una ricevuta filosofica",
          body: "Iota non produce programmi veloci o leggibili; produce dimostrazioni di esistenza. Qualunque algoritmo scrivibile in qualunque linguaggio può essere codificato come espressione Iota. Il Riduttore nella stanza accanto ti consente di digitare un'espressione e di guardarla riscriversi, passo dopo passo, fino alla sua forma normale (quando ne esiste una). È la computazione nella sua forma più essenziale: un solo simbolo, una sola regola, l'intera matematica.",
        },
      ],
    },
    rule110: {
      pretitle: "Tema · Computazione",
      title: "Regola 110",
      tagline: "Una regola di otto bit, dimostrabilmente universale.",
      intro:
        "Un byte di regola, applicato a una fila di bit, basta a codificare qualunque computazione. Il Simulatore ti consente di cambiare regola, seme e velocità dal vivo.",
      ctaInteractive: "→ Apri il Simulatore",
      sections: [
        {
          pretitle: "Passo uno · L'impostazione",
          title: "Una fila di celle, una regola, ripeti",
          body: "Un automa cellulare elementare gira su una fila di celle, ciascuna delle quali è nera o bianca. La generazione successiva si disegna sotto: ogni cella guarda sé stessa e i suoi due vicini immediati (tre celle) e decide il proprio colore secondo una regola fissa. Otto possibili configurazioni di vicinato; per ciascuna, una risposta di un singolo bit. Otto bit = un byte = una delle 256 regole possibili. Stephen Wolfram le ha numerate da 0 a 255 in binario.",
        },
        {
          pretitle: "Passo due · Leggere la regola 110",
          title: "Otto schemi, un byte",
          body: "Scrivi gli otto schemi di tre celle in ordine binario decrescente: 111, 110, 101, …, 000. Sotto ciascuno scrivi il valore della cella centrale nella generazione successiva. Leggi la riga delle risposte come un singolo numero binario: per la regola 110 dà 01101110, cioè 110 in decimale. La regola è proprio quel byte.",
        },
        {
          pretitle: "Passo tre · Un solo pixel genera un universo",
          title: "Parti da un singolo punto",
          body: "Innesca la riga superiore con una singola cella nera, tutto il resto bianco. Applica la regola; disegna la generazione successiva sotto. Ripeti per qualche centinaio di righe. Con la regola 110 il risultato non è né il noioso tutto-nero/tutto-bianco di regole come la 0 o la 255, né il semplice Sierpiński della regola 90: è un traffico permanente e mobile di alianti triangolari su uno sfondo a strisce, stratificato in qualcosa che genuinamente non si stabilizza mai.",
        },
        {
          pretitle: "Passo quattro · La dimostrazione di Cook",
          title: "È, dimostrabilmente, un calcolatore",
          body: "Alla fine degli anni Novanta Matthew Cook mostrò come disporre schemi di alianti specifici nella regola 110 in modo che le loro collisioni agissero come porte logiche, e poi come assemblare un sistema a tag ciclico funzionante, che è esso stesso Turing-completo. La dimostrazione è intricata, ma la conseguenza è limpida: questa regola di otto bit, applicata a una fila di bit, è universale. Qualsiasi calcolo tu possa fare, lo puoi fare nella regola 110.",
        },
      ],
    },
    logistic: {
      pretitle: "Tema · Caos",
      title: "La mappa logistica",
      tagline: "Una formula innocente in cui l'ordine scivola nel caos.",
      intro:
        "Un modello tascabile per la popolazione del prossimo anno che, con una sola manopola ruotata, diventa il pezzo di caos più studiato della matematica. L'Esploratore ti consente di ruotare quella manopola in tempo reale.",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · La formula",
          title: "Una formula per la popolazione di domani",
          body: "L'equazione logistica del 1845 di Pierre-François Verhulst, campionata in tempo discreto, dà la mappa xₙ₊₁ = r · xₙ · (1 − xₙ). Leggi x come una frazione della capacità portante tra 0 e 1; r come il tasso di crescita. Il termine (1 − x) è il freno: troppi individui affamano la generazione successiva. Con 0 ≤ r ≤ 4 l'iterazione resta limitata.",
        },
        {
          pretitle: "Passo due · Dalla pace al caos",
          title: "Raddoppi, raddoppi, addio",
          body: "Per r sotto 1 ogni popolazione si estingue. Da 1 fino a 3 si assesta su un singolo punto fisso, una popolazione stabile. A r = 3 il punto fisso perde stabilità e si scinde in un 2-ciclo: quest'anno su, l'anno prossimo giù. A r ≈ 3.449 il 2-ciclo diventa un 4-ciclo, a r ≈ 3.544 un 8-ciclo, e i raddoppi si accumulano sempre più rapidamente fino a r ≈ 3.56995, dove il sistema cade infine nel caos.",
        },
        {
          pretitle: "Passo tre · La costante universale di Feigenbaum",
          title: "Un numero che viaggia tra sistemi",
          body: "Misura il rapporto tra le lunghezze di due intervalli di raddoppio successivi. Il numero che esce è δ ≈ 4.66920…, la costante di Mitchell Feigenbaum. Il fatto sorprendente è che la stessa costante compare in sistemi del tutto scorrelati: la mappa di Hénon, l'oscillatore di Duffing, persino nella convezione fluida sperimentale. Il raddoppio di periodo è una via universale al caos, e δ è la sua impronta digitale.",
        },
        {
          pretitle: "Passo quattro · Isole di ordine",
          title: "Dove la calma si nasconde dentro il caos",
          body: "All'interno del regime caotico il sistema improvvisamente torna a stabilizzarsi su un 3-ciclo stabile a r ≈ 1 + √8 ≈ 3.8284. Da lì raddoppia di nuovo (periodo 6, 12, 24) e rientra nel caos. Il teorema di Li-Yorke rende rigoroso il finale: «periodo tre implica caos». L'articolo di Robert May del 1976, «Simple mathematical models with very complicated dynamics», ha messo l'intera storia davanti ai biologi. Da allora non se n'è più andata.",
        },
      ],
    },
    lorenz: {
      pretitle: "Tema · Caos",
      title: "L'attrattore di Lorenz",
      tagline: "Tre righe di codice, una farfalla.",
      intro:
        "Un modello giocattolo dell'atmosfera che ha accidentalmente inventato la teoria del caos. L'Esploratore integra le equazioni dal vivo e ti consente di guardare la traiettoria rifiutarsi di ripetersi.",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · Un'atmosfera giocattolo",
          title: "Lorenz, 1963",
          body: "Edward Lorenz, meteorologo del MIT, stava cercando di simulare la convezione: aria scaldata dal basso, raffreddata dall'alto. Margaret Hamilton aveva programmato le precedenti simulazioni meteorologiche; Ellen Fetter eseguì i calcoli dietro il modello a tre equazioni. Ridusse il problema a tre variabili e tre equazioni. L'articolo del 1963, «Deterministic Nonperiodic Flow», sosteneva che anche questa drastica semplificazione potesse comportarsi in modo imprevedibile. L'articolo restò in larga parte non letto per un decennio.",
        },
        {
          pretitle: "Passo due · Le tre equazioni",
          title: "Tre righe accoppiate",
          body: "dx/dt = σ(y − x). dy/dt = x(ρ − z) − y. dz/dt = xy − βz. σ è il numero di Prandtl, ρ il numero di Rayleigh, β il rapporto di forma geometrica. I famosi valori caotici sono σ = 10, ρ = 28, β = 8/3, fissati dallo stesso Lorenz. Cambia ρ e il sistema percorre un lungo catalogo di comportamenti (punti fissi, orbite periodiche, caos transitorio) prima di raggiungere la farfalla canonica.",
        },
        {
          pretitle: "Passo tre · La farfalla",
          title: "Un attrattore in 3D",
          body: "Integra in avanti nel tempo e la traiettoria gira attorno a due equilibri instabili, saltando tra essi in una sequenza che non si ripete mai. La forma, in tre dimensioni, sembra le ali di una farfalla, da qui il nome. L'attrattore non è una curva né una superficie; la sua dimensione di Hausdorff è circa 2.06. È un attrattore strano: denso in sé stesso, mai chiuso, frattale a ogni scala.",
        },
        {
          pretitle: "Passo quattro · Dipendenza sensibile",
          title: "Perché le previsioni del tempo hanno un orizzonte",
          body: "Prendi due punti iniziali che differiscono di una parte su centomila. Dopo poco tempo le due traiettorie sono completamente scorrelate. Lorenz formalizzò ciò come dipendenza sensibile dalle condizioni iniziali; l'esponente di Lyapunov dominante è positivo. In una conferenza del 1972 si chiese se «una farfalla che batte le ali in Brasile possa scatenare un tornado in Texas», e diede la metafora che ha definito il campo. Il motivo per cui le previsioni meteorologiche decadono dopo circa due settimane è lo stesso esponente, nell'atmosfera reale.",
        },
      ],
    },
    fourier: {
      pretitle: "Tema · Analisi",
      title: "La trasformata di Fourier",
      tagline: "Ogni segnale è una somma di onde sinusoidali.",
      intro:
        "Uno dei fatti singoli più profondi della matematica, e il motore silenzioso di MP3, JPEG, Wi-Fi e MRI. L'Esploratore ti consente di aggiungere armoniche una alla volta e di vedere comparire un'onda quadra a partire da pure sinusoidi.",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · La pretesa di Fourier",
          title: "Conduzione del calore, 1822",
          body: "Joseph Fourier pubblicò la sua «Théorie analytique de la chaleur» nel 1822. Per risolvere l'equazione del calore avanzò una pretesa dal suono oltraggioso: qualunque funzione, continua o a salti, può essere scritta come somma di pure sinusoidi e coseni. I matematici del suo tempo non gli credettero. Ci volle mezzo secolo di raffinamento (Dirichlet, Riemann, Lebesgue) perché la pretesa si depositasse come teorema.",
        },
        {
          pretitle: "Passo due · La ricetta",
          title: "Somma di toni puri",
          body: "Per una funzione periodica: una serie di Fourier, una somma su frequenze discrete. Per una funzione integrabile arbitraria: una trasformata di Fourier f̂(ξ) = ∫ f(t) e^(−2πi ξ t) dt, uno spettro continuo. Entrambe dicono la stessa cosa in modi diversi: un segnale nel tempo, per quanto complicato, si decompone in pure oscillazioni. Un accordo diventa le sue note. Una fotografia diventa le sue strisce.",
        },
        {
          pretitle: "Passo tre · Perché il tuo telefono funziona",
          title: "Nascosta dentro MP3, JPEG, MRI, Wi-Fi",
          body: "Identifica quali frequenze contano; butta via le altre; comprimi. MP3 conserva le bande udibili e scarta ciò che l'orecchio non può sentire. JPEG divide un'immagine in blocchi 8×8 e conserva le frequenze spaziali dominanti. Gli scanner MRI misurano fisicamente campioni nello spazio delle frequenze e antitrasformano via Fourier verso l'anatomia. Wi-Fi e 5G usano OFDM, impacchettando dati in parallelo su migliaia di frequenze portanti. La FFT di Cooley-Tukey (1965) ha reso tutto ciò abbastanza veloce da essere pratico.",
        },
        {
          pretitle: "Passo quattro · Lo scambio di incertezza",
          title: "Più nitido nel tempo, più sfocato in frequenza",
          body: "Schiaccia un segnale in una stretta finestra temporale e la sua trasformata di Fourier necessariamente si spalma su molte frequenze, e viceversa. Questo non è ingegneria; è matematica. La funzione gaussiana sta nell'ottimo dello scambio: è trasformata di Fourier di se stessa. La stessa disuguaglianza, in fisica, diventa il principio di indeterminazione di Heisenberg. Tempo e frequenza sono coordinate duali; non puoi rendere nitide entrambe nello stesso istante.",
        },
      ],
    },
    godel: {
      pretitle: "Argomento · Paradosso",
      title: "L'incompletezza di Gödel",
      tagline: "La matematica non sarà mai completa.",
      intro:
        "Kurt Gödel, Vienna, 1931. In ogni sistema formale coerente abbastanza ricco da esprimere l'aritmetica esistono enunciati veri che il sistema stesso non può dimostrare. L'Esploratore ti guida attraverso la numerazione di Gödel e la costruzione della frase autoreferenziale G che dice, in aritmetica, «io non sono dimostrabile».",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · Il sogno di Hilbert",
          title: "Meccanizzare tutta la matematica",
          body: "Inizio del Novecento. I Principia Mathematica di Whitehead e Russell (1910-1913) tentavano di derivare ogni teorema dell'aritmetica da un'unica torre di assiomi logici. David Hilbert, nel suo programma di Parigi del 1900 e poi nella spinta formalista degli anni Venti, chiedeva un sistema finito e meccanico dal quale si potesse dimostrare ogni enunciato vero e la cui coerenza potesse essere dimostrata dall'interno. Una matematica formale completa, coerente, decidibile. Chiunque, con carta e pazienza, avrebbe potuto in linea di principio risolvere ogni questione matematica. Questo era il sogno.",
        },
        {
          pretitle: "Passo due · La numerazione di Gödel",
          title: "Aritmetica che parla di sé stessa",
          body: "La prima mossa di Gödel fu un trucco di codifica. Assegna a ciascun simbolo del linguaggio formale un numero: ¬ → 1, ∨ → 2, ∀ → 3, =, +, ·, parentesi, variabili, e così via. Poi codifica un'intera formula (s₁, s₂, …, sₖ) come il singolo numero naturale 2^s₁ · 3^s₂ · 5^s₃ · … usando primi consecutivi. Per l'unicità della fattorizzazione in primi la codifica è invertibile. Anche le dimostrazioni (successioni di formule) ricevono dei numeri. D'un tratto proprietà come «x è una dimostrazione di y» diventano predicati aritmetici Prov(x, y) che il sistema formale può esprimere sui propri stessi enunciati.",
        },
        {
          pretitle: "Passo tre · Il trucco diagonale",
          title: "G dice: «G non è dimostrabile»",
          body: "Usando il lemma diagonale (discendente diretto dell'argomento diagonale di Cantor del 1891) Gödel costruì una frase G il cui numero di Gödel è ⌜G⌝, e che è aritmeticamente equivalente a ¬∃x Prov(x, ⌜G⌝): «nessun numero x è una dimostrazione della formula di numero di Gödel ⌜G⌝». In linguaggio comune: G dice «io non sono dimostrabile in questo sistema». Ora la stretta. Se G è dimostrabile, il sistema dimostra un enunciato falso ed è incoerente. Se G è indimostrabile, allora ciò che G afferma è esattamente vero, ma il sistema non può dimostrarlo. In entrambi i casi il sogno di Hilbert di un'aritmetica completa e coerente crolla. Il Secondo Teorema di Incompletezza segue quasi subito: un tale sistema non può dimostrare la propria coerenza, perché se potesse dimostrerebbe anche G, contraddicendo il Primo.",
        },
        {
          pretitle: "Passo quattro · Dove si è diffuso",
          title: "Tarski, Turing, Church, e ogni proof assistant da allora",
          body: "Lo stesso trucco diagonale continua a ripresentarsi. Alfred Tarski (1933) dimostrò che la verità nell'aritmetica non è definibile all'interno dell'aritmetica: indefinibilità della verità. Alan Turing (1936) mostrò che il problema dell'arresto è indecidibile diagonalizzando sulle macchine di Turing. Alonzo Church (1936) dimostrò che la logica del primo ordine stessa è indecidibile. Ogni risultato è, strutturalmente, un cugino di quello di Gödel: un sistema abbastanza ricco da descrivere sé stesso contiene una domanda su sé stesso a cui non sa rispondere. I moderni proof assistant (Coq, Lean, Isabelle, HOL) operano sotto i limiti di Gödel: possono meccanizzare un'enorme quantità di matematica, ma non possono dimostrare la propria coerenza, ed esistono enunciati concreti di teoria dei numeri (teorema di Goodstein, Paris-Harrington) che sono veri e dimostrabilmente indimostrabili nell'aritmetica di Peano. Il sogno è finito; l'edificio è più grande che mai.",
        },
      ],
    },
    halting: {
      pretitle: "Argomento · Calcolo",
      title: "Il problema dell'arresto",
      tagline: "Nessun programma può predire ogni altro programma.",
      intro:
        "Alan Turing, 1936. Dato un programma P e un input x, possiamo sempre decidere se P si ferma su x? Turing disse di no, e lo dimostrò con un trucco diagonale autoreferenziale che nessuna macchina può schivare. L'Esploratore esegue una manciata di programmi giocattolo su un piccolo nastro così puoi vederne alcuni terminare, altri andare avanti per sempre, e un programma, il diagonale D, contorcersi nella contraddizione che Turing mise per iscritto.",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · La domanda",
          title: "P si ferma su x?",
          body: "Dato il codice sorgente di un programma P e un input x, decidi se P prima o poi termina oppure se gira per sempre. Sembra qualcosa che un analizzatore sufficientemente astuto dovrebbe sempre poter determinare: i programmi sono stringhe finite di simboli, in fondo, e un computer può simularli. David Hilbert, nel suo Entscheidungsproblem del 1928, chiedeva esattamente una tale procedura universale di decisione. A metà degli anni Trenta Alonzo Church (tramite il λ-calcolo) e Alan Turing (tramite ciò che oggi chiamiamo macchine di Turing) si stavano avvicinando alla stessa risposta da direzioni opposte.",
        },
        {
          pretitle: "Passo due · La contraddizione di Turing",
          title: "Assumi halts(P, x), poi costruisci D",
          body: "Supponi, per assurdo, che esista una funzione totale calcolabile halts(P, x) che restituisce ⊤ quando P si ferma sull'input x e ⊥ altrimenti. Possiamo allora scrivere un nuovo programma D(P): calcola halts(P, P); se restituisce ⊤, gira in loop per sempre; se restituisce ⊥, fermati subito. D è lecito: ogni suo passo è calcolabile per ipotesi. Ora chiediti: cosa restituisce halts(D, D)? Se halts(D, D) = ⊤, allora per definizione di D il programma D va in loop sull'input D, quindi D non si ferma su D, contraddicendo ⊤. Se halts(D, D) = ⊥, allora D si ferma su D, contraddicendo ⊥. In entrambi i casi la definizione si rompe, quindi non può esistere alcun halts del genere. (Turing 1936, ‘On Computable Numbers, with an Application to the Entscheidungsproblem’.)",
        },
        {
          pretitle: "Passo tre · Diagonalizzazione mascherata",
          title: "Cantor, Gödel, Turing: la stessa mossa",
          body: "Lo stesso trucco alimenta la diagonale di Cantor (costruisci un reale che differisce dall'n-esimo reale elencato nell'n-esima cifra), il primo teorema di incompletezza di Gödel (costruisci una frase che dice ‘io non sono dimostrabile’) e l'argomento dell'arresto di Turing (costruisci un programma che fa l'opposto di quanto dice il decisore). Ogni costruzione dispone i candidati in una lista e legge lungo la diagonale per forgiare un oggetto che la lista non può contenere. Il problema dell'arresto fu il primo problema di decisione concreto a essere dimostrato indecidibile, il momento in cui i limiti del calcolo divennero un teorema.",
        },
        {
          pretitle: "Passo quattro · Perché conta oggi",
          title: "Il teorema di Rice e le ricadute pratiche",
          body: "Il teorema di Rice (Henry Gordon Rice, 1953) generalizza Turing: qualunque proprietà semantica non banale dei programmi (‘restituisce mai zero?’, ‘perde memoria?’, ‘è malevolo?’) è indecidibile. Gli analizzatori statici devono quindi approssimare: o sovrasegnalano (falsi positivi) o sottosegnalano (bug mancati), mai contemporaneamente puliti e completi. I compilatori vanno in timeout quando ottimizzano, rifiutandosi di inlineare oltre un'euristica. Gli antivirus non possono in generale catturare tutto il malware. Gli autoscaler in cloud non possono garantire che un job inviato si fermi; mettono invece un tetto al tempo CPU. Il problema dell'arresto non è una curiosità; è il muro contro cui ogni programma-su-programmi finisce per sbattere.",
        },
      ],
    },
    pvsnp: {
      pretitle: "Argomento · Calcolo",
      title: "P contro NP",
      tagline: "La più grande domanda aperta dell'informatica.",
      intro:
        "Alcuni problemi sono facili da risolvere. Altri sono facili da verificare una volta che qualcuno ti porge la risposta. P contro NP chiede se queste due classi siano segretamente la stessa cosa, e un sì manderebbe in frantumi la crittografia moderna. L'Esploratore è un piccolo risolutore 3-SAT che ti consente di vedere perché la verifica è banale ma la ricerca è brutale: inserisci una formula, poi segui DPLL lungo l'albero di backtracking mentre prova assegnazioni e pota interi rami con una singola contraddizione.",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · Due classi di problemi",
          title: "Risolvibile in fretta vs verificabile in fretta",
          body: "P è la classe dei problemi di decisione che una macchina deterministica può risolvere in tempo polinomiale: moltiplicare due numeri, ordinare una lista, controllare se un grafo è connesso. NP è la classe in cui, data una soluzione candidata, una macchina in tempo polinomiale può verificare che la risposta sia corretta. Le due cose non sono ovviamente uguali. Il Sudoku è l'esempio da manuale: riempire una griglia 9×9 è davvero difficile, ma se un amico ti porge una griglia completata puoi confermare ogni riga, colonna e blocco con una singola passata lineare. La parte difficile è trovare la soluzione; quella facile è verificarla.",
        },
        {
          pretitle: "Passo due · NP-completezza",
          title: "Cook 1971, Karp 1972, Levin indipendentemente",
          body: "Nel 1971 Stephen Cook dimostrò il teorema di Cook-Levin: ogni problema in NP si riduce in tempo polinomiale alla soddisfacibilità booleana (SAT). Leonid Levin pubblicò lo stesso risultato indipendentemente in Unione Sovietica. Un anno dopo Richard Karp mostrò che 21 problemi classici (3-SAT, Cammino Hamiltoniano, Cricca, Somma di Sottoinsieme, la versione decisionale del commesso viaggiatore) sono tutti mutuamente riducibili in tempo polinomiale. Oggi la lista arriva a migliaia: Sudoku N×N, Tetris, Campo Minato generalizzato, persino modelli reticolari di folding proteico appartengono tutti alla stessa classe di equivalenza. Risolvine uno in modo efficiente e li hai risolti tutti. Le riduzioni di Cook-Karp-Levin trasformarono una domanda su un singolo problema in una domanda su ogni problema di ricerca interessante in un colpo solo.",
        },
        {
          pretitle: "Passo tre · E se P = NP?",
          title: "La crittografia cade, la biologia si piega, l'universo diventa noioso",
          body: "Un algoritmo polinomiale per 3-SAT, composto con le riduzioni di Karp, romperebbe RSA (la fattorizzazione diventerebbe fattibile), spezzerebbe la crittografia a curve ellittiche, decifrerebbe ogni sessione TLS mai registrata e falsificherebbe ogni firma digitale. Il folding proteico collasserebbe in una consultazione polinomiale. Lo scheduling ottimo, l'allocazione ottima dei registri nei compilatori, la pianificazione ottima dei percorsi (tutti i problemi NP-difficili che gli ingegneri oggi approssimano) avrebbero soluzioni polinomiali esatte. La maggior parte degli informatici scommette contro: il sondaggio di Scott Aaronson nel campo mette >80% su P ≠ NP. Ma non esiste né una dimostrazione né una confutazione. L'inclusione di classi che sappiamo è P ⊆ NP ⊆ PSPACE ⊆ EXP, con P ⊊ EXP dimostrata dal teorema di gerarchia temporale, quindi almeno una di quelle inclusioni è stretta, ma nessuno sa quale.",
        },
        {
          pretitle: "Passo quattro · Il premio da 1 milione di dollari",
          title: "Problema del Millennio Clay, 2000",
          body: "Il Clay Mathematics Institute nominò P contro NP uno dei sette Problemi del Millennio nel maggio 2000, con un premio di 1 000 000 di dollari per una risoluzione corretta in un senso o nell'altro. È l'unico dei sette che tocca direttamente la tecnologia quotidiana. Decine di false dimostrazioni circolano ogni anno; l'annuncio di Vinay Deolalikar del 2010 è stato il tentativo recente più prominente e si sgretolò in poche settimane. L'attesa diffusa nella comunità è che la risposta sia P ≠ NP. La questione aperta non è quale sia la risposta, ma perché, e quale frammento di matematica conterrà la tecnica di limite inferiore giusta. Oltre quarant'anni di barriere (relativizzazione, dimostrazioni naturali, algebrizzazione) dicono che non verrà da alcun metodo che oggi conosciamo.",
        },
      ],
    },
    rsa: {
      pretitle: "Argomento · Calcolo",
      title: "RSA e funzioni unidirezionali",
      tagline: "Moltiplicare è facile. Fattorizzare è impossibile.",
      intro:
        "Rivest, Shamir e Adleman, 1977: il primo crittosistema a chiave pubblica pubblicato e tuttora, quasi mezzo secolo dopo, quello che protegge la maggior parte di internet funzionante. L'Esploratore ti accompagna attraverso una generazione di chiavi, cifratura e decifratura RSA complete su numeri piccoli per farti vedere ogni passo: scegli i primi, ricava gli esponenti pubblico e privato, poi cifra un messaggio e guarda la stessa matematica riaprirlo.",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · L'asimmetria",
          title: "Funzioni unidirezionali: facili in avanti, dure all'indietro",
          body: "Moltiplicare due primi enormi p e q è veloce: pochi millisecondi su un telefono. Recuperare p e q dal loro prodotto n = p · q non lo è: il miglior algoritmo classico noto (il setaccio del campo numerico generale) gira in tempo sub-esponenziale ma super-polinomiale, e un n a 2048 bit è comodamente fuori portata per ogni macchina mai costruita. Questa proprietà unidirezionale (economica in avanti, rovinosamente costosa all'indietro) è la fondazione della crittografia a chiave pubblica. RSA veste l'asimmetria in modo che una chiave pubblica possa essere consegnata a chiunque e solo chi possiede la chiave privata corrispondente possa leggere ciò che è stato scritto in risposta.",
        },
        {
          pretitle: "Passo due · Generazione delle chiavi",
          title: "Scegli e, ricava d con l'algoritmo di Euclide esteso",
          body: "Calcola φ(n) = (p − 1)(q − 1), la funzione totiente di Eulero, il numero di interi in [1, n] coprimi con n. Scegli un piccolo esponente pubblico e coprimo con φ(n); 65537 è la scelta canonica perché è primo, ha solo due bit settati e sopravvive a ogni attacco noto a esponente basso. Poi calcola l'esponente privato d = e⁻¹ mod φ(n) usando l'algoritmo di Euclide esteso: restituisce i coefficienti di Bézout (x, y) con e·x + φ(n)·y = 1, e ridurre x mod φ(n) dà d. La chiave pubblica è la coppia (n, e); la chiave privata è (n, d). Butta via p e q una volta che hai d in mano.",
        },
        {
          pretitle: "Passo tre · Cifrare e decifrare",
          title: "c = m^e mod n,   m = c^d mod n",
          body: "Tratta il testo in chiaro m come un intero in [0, n). Il testo cifrato è c = m^e mod n; la decifratura è m = c^d mod n. Il motivo per cui funziona viene dritto da Eulero e Fermat: poiché ed ≡ 1 mod φ(n), abbiamo m^(ed) = m^(1 + kφ(n)) ≡ m mod n per ogni m coprimo con n (teorema di Eulero), e un breve argomento con il teorema cinese del resto estende l'identità a ogni m in [0, n). L'esponenziazione binaria (square-and-multiply) trasforma gli esponenti giganti in qualche migliaio di moltiplicazioni modulari: veloce in pratica, matematicamente esatta.",
        },
        {
          pretitle: "Passo quattro · Dove sta oggi",
          title: "Da TLS alla migrazione post-quantistica",
          body: "RSA è la matematica sotto ogni handshake TLS che il tuo browser ancora negozia con un certificato RSA, sotto le chiavi host SSH, sotto le catene di firma del codice che autenticano le app di Apple e Google, sotto i passaporti elettronici e le prime generazioni di blockchain. Ma nel 1994 Peter Shor scrisse un algoritmo quantistico che fattorizza gli interi in tempo polinomiale: dato un computer quantistico fault-tolerant sufficientemente grande, RSA si rompe. Non ne esiste ancora uno, ma la tempistica è incerta abbastanza che il NIST ha standardizzato i sostituti post-quantistici (CRYSTALS-Kyber per lo scambio di chiavi nel 2024, CRYSTALS-Dilithium per le firme) e la migrazione globale è già in corso.",
        },
      ],
    },
    mobius: {
      pretitle: "Argomento · Geometria",
      title: "Nastro di Möbius e bottiglia di Klein",
      tagline: "Superfici con un solo lato.",
      intro:
        "Prendi una striscia di carta, dalle mezzo giro di torsione, incolla gli estremi, e hai una superficie con un solo lato e un solo bordo. L'Esploratore mostra un nastro di Möbius 3D rotante che puoi tagliare lungo rapporti diversi per vedere cosa ne esce: taglialo a metà e resta in un solo pezzo; taglialo a un terzo e ottieni due anelli concatenati. Un pulsante passa alla bottiglia di Klein, l'analogo chiuso che ha bisogno di quattro dimensioni per vivere senza intersecarsi.",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · Il mezzo giro",
          title: "Incolla gli estremi con un capovolgimento",
          body: "Prendi una striscia di carta rettangolare. Dai a un estremo un mezzo giro (180°) prima di incollarlo all'altro. Il risultato ha un solo bordo e un solo lato. Percorrila con una penna e coprirai ciò che sembrano entrambi i ‘lati’ senza mai attraversare il confine; segui il bordo e tornerai al punto di partenza dopo averlo percorso due volte. Scoperto indipendentemente da August Ferdinand Möbius e Johann Benedict Listing nel 1858: la prima superficie non orientabile mai scritta esplicitamente. La sua caratteristica di Eulero è χ = 0.",
        },
        {
          pretitle: "Passo due · Sorprese al taglio",
          title: "Quello che le forbici rivelano sulla topologia",
          body: "Taglia il nastro di Möbius lungo la metà. Non si spezza: ottieni una striscia più lunga con due torsioni complete (quattro mezzi giri), e crucialmente quella striscia è di nuovo a due lati. Taglia un nastro di Möbius a un terzo da un bordo, mantenendo il taglio parallelo al bordo per tutto il giro, e le forbici percorrono due volte l'anello prima di chiudere il loop: ne escono due anelli concatenati, un nuovo nastro di Möbius più stretto (ancora con un solo mezzo giro) e un anello più lungo a due lati con due mezzi giri (che non è più un nastro di Möbius), intrecciati l'uno con l'altro. La topologia è piena di queste sorprese: la torsione globale nascosta dietro la planarità locale.",
        },
        {
          pretitle: "Passo tre · La bottiglia di Klein",
          title: "Felix Klein, 1882",
          body: "Ora prendi un tubo e incolla un'estremità all'altra dopo averla fatta passare attraverso la parete del tubo, facendo combaciare i cerchi con orientamento opposto. Nello spazio quadridimensionale questa è una superficie perfettamente liscia, chiusa, non orientabile: senza bordo, senza interno, senza esterno. Felix Klein la descrisse nel 1882. In tre dimensioni il passaggio costringe il tubo ad attraversare sé stesso, quindi ogni bottiglia di Klein di vetro che hai mai visto è un'immersione, non un vero embedding. Incolla due nastri di Möbius lungo i loro unici bordi e il risultato è esattamente una bottiglia di Klein.",
        },
        {
          pretitle: "Passo quattro · Dove vivono",
          title: "Dalle cinghie di trasmissione alla chimica",
          body: "I nastri di Möbius compaiono come cinghie di trasporto e di stampante (l'usura si distribuisce sull'intera superficie, raddoppiando la durata), come le sculture Endless Ribbon di Max Bill, come resistori di Möbius che cancellano la propria autoinduttanza, come guide d'onda a microonde superconduttrici di Möbius, e, dal 2003, come molecole aromatiche di Möbius sintetizzate da Rainer Herges. Il familiare triangolo del riciclo è, a rigore, un nastro di Möbius con tre mezzi giri, ancora a un solo lato, ma più ritorto del classico nastro a un solo mezzo giro. Soprattutto, il nastro di Möbius e la bottiglia di Klein sono le porte d'accesso alla classificazione delle superfici, il teorema secondo cui ogni superficie chiusa è determinata a meno di omeomorfismo dal genere, dall'orientabilità e da un singolo intero χ.",
        },
      ],
    },
    eulerchar: {
      pretitle: "Argomento · Geometria",
      title: "La caratteristica di Eulero",
      tagline: "V − E + F = 2, qualunque sia la forma.",
      intro:
        "Descartes la scrisse nel 1639 ed Eulero la riscoprì un secolo dopo: conta i vertici, gli spigoli e le facce di qualsiasi poliedro convesso e V − E + F è sempre uguale a 2. L'Esploratore passa in rassegna i solidi platonici e archimedei e conteggia V, E, F dal vivo: vedi la formula reggere per cubo, dodecaedro e pallone da calcio. Poi piega la superficie attorno a una ciambella e guarda la costante cambiare.",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · Conta vertici, spigoli, facce",
          title: "La costante che rifiuta di muoversi",
          body: "Prendi un cubo: 8 vertici, 12 spigoli, 6 facce. Sottrai e somma: 8 − 12 + 6 = 2. Prova un tetraedro: 4 − 6 + 4 = 2. Il pallone da calcio (un icosaedro troncato, dodici pentagoni e venti esagoni cuciti lungo i loro spigoli) ha 60 vertici, 90 spigoli, 32 facce, e 60 − 90 + 32 = 2 di nuovo. Passa in rassegna ogni solido platonico e archimedeo che i Greci abbiano mai disegnato, e la risposta è la stessa. La costante non è una coincidenza.",
        },
        {
          pretitle: "Passo due · Topologia, non geometria",
          title: "Schiaccia il cubo in una sfera",
          body: "Gonfia il cubo finché si gonfia in una sfera perfetta. Gli angoli si arrotondano, gli spigoli dritti si curvano, le facce piatte si gonfiano verso l'esterno: V − E + F resta 2. Lo stesso vale se lo schiacci in un pancake, lo torci in un uovo o lo tiri in qualunque forma tu voglia, purché tu non strappi, incolli o pratichi un foro. Il numero dipende solo dalla topologia. χ = 2 per qualsiasi forma topologicamente equivalente a una sfera: per la superficie di ogni poliedro convesso, di ogni ovoide liscio, di ogni patata.",
        },
        {
          pretitle: "Passo tre · I buchi la abbassano",
          title: "Ogni manico ti costa due",
          body: "Ora avvolgi la superficie attorno a una ciambella. Triangola il toro come vuoi: V − E + F scende a 0. Un doppio toro, due ciambelle incollate fianco a fianco, dà χ = −2. La regola è χ = 2 − 2g, dove g è il numero di buchi (il genere). Ogni manico che cuci ti costa 2. La caratteristica di Eulero misura la topologia in un singolo intero: ti dice quanti buchi ha una superficie chiusa, indipendentemente da come è disegnata o stirata.",
        },
        {
          pretitle: "Passo quattro · Perché conta",
          title: "Dai palloni da calcio alla medaglia Fields",
          body: "La chimica dei buckyball è imposta da χ: ogni gabbia di fullerene costruita con pentagoni ed esagoni deve contenere esattamente 12 pentagoni, perché la caratteristica di Eulero di una sfera è 2. Le cupole geodetiche di Buckminster Fuller seguono la stessa regola. Gli slicer per stampa 3D usano V − E + F per validare che una mesh sia chiusa e stampabile. Gauss-Bonnet lega la curvatura totale di una superficie liscia a 2π·χ, intrecciando geometria e topologia in una sola equazione. Il teorema dell'indice di Atiyah-Singer (medaglia Fields 1966) è il discendente moderno della stessa idea, e Dimostrazioni e confutazioni di Lakatos traccia i due secoli di casi limite che hanno quasi rotto V − E + F = 2 per poi rafforzarla.",
        },
      ],
    },
    konigsberg: {
      pretitle: "Argomento · Analisi",
      title: "I ponti di Königsberg",
      tagline: "Sette ponti, una passeggiata impossibile.",
      intro:
        "Si poteva attraversare Königsberg, percorrere ogni ponte esattamente una volta e tornare al punto di partenza? L'Esploratore ti consente di provare la passeggiata da solo, vedere dal vivo l'argomento di parità mentre attraversi ogni ponte, e aggiungere o togliere ponti per rendere la passeggiata possibile.",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · L'enigma",
          title: "Una passeggiata che nessuno trovava",
          body: "Königsberg si estendeva a cavallo del fiume Pregel con due isole e due sponde, quattro masse di terra in totale, collegate da sette ponti. I cittadini si ponevano una domanda da passeggiata domenicale: si poteva fare una camminata per la città che attraversasse ogni ponte esattamente una volta e terminasse al punto di partenza? Tutti ci provavano. Tutti fallivano. Nessuno riusciva a dimostrare che fosse impossibile.",
        },
        {
          pretitle: "Passo due · La riduzione di Eulero",
          title: "La geometria diventa topologia",
          body: "Nel 1736 Leonhard Euler fece qualcosa che nessuno aveva fatto prima. Ignorò le distanze. Ignorò gli angoli. Ignorò quale ponte fosse a monte di quale. Disegnò le quattro masse di terra come quattro punti e i sette ponti come sette spigoli. La mappa divenne un grafo. Il problema della posizione (geometria situs) era nato, e con esso sia la teoria dei grafi sia la topologia.",
        },
        {
          pretitle: "Passo tre · L'argomento di parità",
          title: "Ogni massa di terra ha bisogno di un conteggio pari",
          body: "Ogni volta che entri in una massa di terra usi un ponte; quando esci ne usi un altro. Quindi ogni massa di terra ha bisogno di un numero pari di ponti incidenti, tranne, eventualmente, l'inizio e la fine della passeggiata. Königsberg aveva quattro masse di terra, tutte con un numero dispari di ponti. Quattro vertici di grado dispari sono due di troppo. Impossibile.",
        },
        {
          pretitle: "Passo quattro · La nascita della teoria dei grafi",
          title: "Da una passeggiata domenicale al mondo moderno",
          body: "Lo stesso argomento di parità oggi alimenta il routing GPS, il Problema del Postino Cinese (usato per ottimizzare i percorsi di spazzaneve, camion della spazzatura e postini) e l'assemblaggio del DNA: ogni assemblatore moderno di genoma percorre un cammino euleriano in un grafo di de Bruijn. La seconda guerra mondiale distrusse due dei ponti di Königsberg; solo cinque dei sette originali restano. Il grafo attuale ha esattamente due vertici di grado dispari, quindi oggi la passeggiata è finalmente possibile, anche se Eulero non è più qui per farla.",
        },
      ],
    },
    fourcolor: {
      pretitle: "Argomento · Analisi",
      title: "Il teorema dei quattro colori",
      tagline: "Ogni mappa piana basta colorarla con quattro colori.",
      intro:
        "Qualunque mappa disegnata sul piano può essere colorata con al più quattro colori in modo che due regioni che condividono un confine non ricevano lo stesso colore. L'Esploratore ti consente di costruire mappe e vedere un algoritmo di colorazione con backtracking assegnare al più quattro colori, regione per regione, scegliendo ogni volta la più piccola scelta valida.",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · La congettura",
          title: "Francis Guthrie, 1852",
          body: "Mentre colorava una mappa delle contee d'Inghilterra, il giovane Francis Guthrie notò che quattro colori sembravano sempre bastare. Lo chiese al fratello Frederick, che lo chiese al loro insegnante Augustus De Morgan, che lo chiese a chiunque. La congettura sembrava innocua, e mise in scacco i matematici per 124 anni. Diverse dimostrazioni pubblicate (Kempe 1879, Tait 1880) si rivelarono contenere lacune sottili che nessuno individuò per oltre un decennio.",
        },
        {
          pretitle: "Passo due · Perché tre non bastano, cinque sono troppi",
          title: "Quattro è il limite preciso",
          body: "Tre colori non bastano dimostrabilmente: quattro regioni mutuamente adiacenti possono già essere disegnate nel piano (pensa a tre paesi che si incontrano in un angolo con un quarto che li circonda). Il teorema dei cinque colori, dovuto a Heawood nel 1890, è dimostrabile in una pagina usando la formula di Eulero V − E + F = 2 e un attento argomento sui gradi. Chiudere il divario da cinque a quattro è ciò che ha richiesto altri ottantasei anni.",
        },
        {
          pretitle: "Passo tre · La dimostrazione di Appel-Haken, 1976",
          title: "Il primo teorema dimostrato al computer",
          body: "Kenneth Appel e Wolfgang Haken all'Università dell'Illinois ridussero il problema a una lista finita di 1834 \"configurazioni inevitabili\", e poi mostrarono che ciascuna è riducibile. La loro dimostrazione girò su un IBM 370 per circa 1200 ore. Molti matematici rifiutarono di accettarla: una dimostrazione che un umano non può leggere per intero, sostenevano, non è una dimostrazione. La posta in uscita del dipartimento di matematica dell'Università dell'Illinois venne affrancata con \"Four Colors Suffice\" per anni.",
        },
        {
          pretitle: "Passo quattro · Dove sta",
          title: "Robertson-Sanders-Seymour-Thomas, Gonthier, e oltre",
          body: "Nel 1996 Robertson, Sanders, Seymour e Thomas semplificarono la dimostrazione a 633 configurazioni e a un argomento di discharging più pulito. Nel 2005 Georges Gonthier meccanizzò l'intera dimostrazione dentro il proof assistant Coq: ogni passo logico, inclusa l'analisi per casi, verificato dalla macchina da cima a fondo. Il teorema oggi alimenta l'assegnazione delle frequenze nelle reti cellulari, l'allocazione dei registri nei compilatori e problemi di scheduling e timetabling ovunque i conflitti formino un grafo planare.",
        },
      ],
    },
    smallworld: {
      pretitle: "Argomento · Analisi",
      title: "Sei gradi e piccoli mondi",
      tagline: "Due persone qualsiasi, a sei strette di mano di distanza.",
      intro:
        "Stanley Milgram inviò lettere a sconconosciuti e scoprì che, in media, sei inoltri le portavano attraverso l'America. Quarant'anni dopo Watts e Strogatz mostrarono perché: un pizzico di scorciatoie casuali in una rete altrimenti regolare fa collassare la lunghezza media dei cammini senza toccare il clustering locale. L'Esploratore ti consente di regolare la probabilità di ricablaggio p di Watts-Strogatz e guardare la lunghezza media dei cammini L crollare in tempo reale.",
      ctaInteractive: "→ Apri l'Esploratore",
      sections: [
        {
          pretitle: "Passo uno · L'esperimento delle lettere",
          title: "Milgram, 1967",
          body: "Stanley Milgram, allora a Harvard, spedì lettere a persone scelte a caso a Omaha e Wichita chiedendo loro di inoltrare la lettera, di mano in mano, a un agente di borsa bersaglio a Boston, ma solo tramite qualcuno che conoscessero personalmente, a nome di battesimo. La maggior parte delle lettere non arrivò mai. Quelle che arrivarono richiesero in media circa sei passaggi dal mittente al bersaglio. Nacque la frase da cultura pop «sei gradi di separazione». La scorciatoia: la società ha hub, e gli hub fanno la maggior parte dello smistamento.",
        },
        {
          pretitle: "Passo due · Watts e Strogatz, 1998",
          title: "Ricablare con probabilità p",
          body: "Parti da un reticolo ad anello: N nodi su un cerchio, ciascuno connesso ai suoi k vicini più prossimi su entrambi i lati. Il grafo ha alto clustering C (i tuoi amici sono amici tra loro), ma una lunga lunghezza media dei cammini L dell'ordine di N/k. Ora ricabla ciascuno spigolo con probabilità p verso una destinazione casuale. Man mano che p sale da 0, L collassa logaritmicamente mentre C si muove appena. Poche scorciatoie casuali rimpiccioliscono il mondo. La zona ideale, attorno a p ≈ 0.01 fino a 0.1, è il regime small-world: alto C come in un reticolo, basso L come in un grafo casuale.",
        },
        {
          pretitle: "Passo tre · Dove il mondo è davvero piccolo",
          title: "Film, cervelli, reti elettriche, il web",
          body: "I grafi di collaborazione accademica ci hanno dato il numero di Erdős; Hollywood ci ha dato il numero di Bacon (il gioco «Sei gradi di Kevin Bacon»). Il verme C. elegans ha un cervello da 302 neuroni perfettamente mappato con connettività small-world; i connettomi umani mostrano la stessa firma a scala molto maggiore. Reti elettriche, Internet, reti di citazioni, il grafo dei link di Wikipedia, le reti di interazione tra proteine: il regime small-world continua a spuntare ovunque qualcuno si prenda la briga di misurare L e C. Il mondo è piccolo, strutturalmente, quasi ovunque.",
        },
        {
          pretitle: "Passo quattro · Conseguenze",
          title: "Diffusione veloce, ricerca intelligente, cervelli malati",
          body: "Sulle reti small-world, virus, voci e idee raggiungono tutti in fretta: meraviglioso per la diffusione delle innovazioni, terribile durante una pandemia. Kleinberg (2000) dimostrò che la ricerca greedy decentralizzata riesce sui piccoli mondi solo quando la distribuzione delle scorciatoie ha l'esponente giusto, spiegando perché gli inoltratori di lettere di Milgram potevano effettivamente trovare il bersaglio. E la neuroscienza clinica oggi usa i coefficienti small-world (σ, ω) come biomarcatori: Alzheimer e schizofrenia mostrano entrambi scostamenti misurabili dalla firma small-world sana.",
        },
      ],
    },
  },
  storyLabels: {
    nowTryIt: "Provalo ora.",
    readyToFly: "Pronto a volare?",
    yourTurn: "Tocca a te.",
    stepIntoIt: "Entra.",
    buildWithOne: "Costruisci con una sola pietra.",
  },
};
