import type { AtlasDict } from "./atlas";
import { EN_PLACEHOLDERS } from "./placeholders";

export const it: AtlasDict = {
  landing: {
    pretitle: "Un atlante di curiosità matematiche",
    title1: "Da quasi nulla",
    title2: "tutto",
    subtitle: "Idee in cui una sola regola si dispiega in un intero universo.",
    hook: "Un operatore. Una regola. Un'equazione. E all'improvviso: logica, vita, caos. Universi da quasi nulla: la matematica nel momento in cui smette di essere compito e inizia ad assomigliare all'arte.",
    intro1:
      "Ogni stanza inizia da quasi nulla (un operatore, una regola, un'equazione) e cammina finché l'immagine non si addensa. Ogni stanza è completamente allestita; puoi girare ogni manopola, riavviare ogni iterazione, ingrandire ogni immagine fino all'ultima cifra.",
    intro2:
      "Tocca una mattonella per entrare. Due minuti di lettura, dieci di gioco. Nessun trucco. Sono i piccoli enunciati ai quali i matematici tornano sempre, presentati perché tu li veda.",
    forWhomLabel: "Per chi è questo",
    forWhom:
      "Per chiunque si sia mai fermato perché una formula era bella. Studenti, sviluppatori, insegnanti, artisti, curiosi, e per chiunque sospetti che la parte più bella della matematica non sia mai finita nei libri di testo.",
    motivationLabel: "Perché esiste",
    motivation:
      "Perché il bello di una dimostrazione raramente è la dimostrazione stessa: è l'istante in cui una regola minuscola produce per la prima volta qualcosa che nessuno si aspettava. I manuali passano oltre quell'istante. Foldscape è il mio tentativo di metterlo nelle tue mani.",
    browseLabel: "Sfoglia l'atlante",
    statusInteractive: "Interattivo",
    statusStub: "In sviluppo",
    categoryLogic: "Logica",
    categoryComputation: "Calcolo",
    categoryChaos: "Caos",
    categoryGeometry: "Geometria",
    categoryAnalysis: "Analisi",
    categoryParadox: "Paradosso",
    enterTopic: "Entra →",
    inDevelopment:
      "La sala interattiva è ancora in costruzione. Sotto trovi l'idea stessa, in parole semplici.",
    authoredByPrefix: "A cura di",
    authoredByName: "Simon Franzen",
    authoredByOrg: "zauberware",
  },
  nav: { atlas: "Atlante" },
  footer: { author: "A cura di Simon Franzen · zauberware" },
  comingSoon: {
    title: "In arrivo",
    body: "Una sala interattiva per questa curiosità è in lavorazione. Il testo seguente è l'idea in linguaggio semplice: corretta, ma non ancora giocabile.",
    back: "← Torna all'atlante",
  },
  topics: {
    ...EN_PLACEHOLDERS,
    boids: {
      title: "Boids: uno stormo da tre regole",
      tagline: "Separazione, allineamento, coesione. E uno stormo prende il volo.",
      body: "Nel 1986 Craig Reynolds diede a ogni uccello simulato tre istinti locali: allontanarsi dai vicini troppo prossimi (separazione), orientarsi secondo la direzione media dei compagni vicini (allineamento) e dirigersi verso la loro posizione media (coesione). Nessun capo, nessun piano, nessuna visione globale. Da questi tre piccoli impulsi emergono stormi compatti, flussi che si dividono e ricongiungimenti vorticosi: la stessa coreografia dei veri storni, dei banchi di pesci e degli sciami di locuste.",
    },
    dla: {
      title: "Aggregazione limitata dalla diffusione",
      tagline: "Cammini casuali che si bloccano e fanno crescere coralli",
      body: "Pianta un solo pixel come seme. Libera le particelle una alla volta, ciascuna in un cammino casuale; appena una particella vagante tocca l'ammasso, si congela lì. Ripeti diecimila volte e dal seme cresce una struttura ramificata, dendritica: la stessa forma frattale che prende il rame nella galvanostegia, il lichene su un muro o il fulmine sulla pelle. Witten e Sander mostrarono nel 1981 che il risultato ha dimensione frattale ≈ 1,71 in due dimensioni, qualunque sia il seme.",
    },
    langton: {
      title: "La formica di Langton",
      tagline: "Due regole, diecimila passi, un'autostrada",
      body: "Una formica sta su una casella bianca di una griglia infinita. Regola: sul bianco, inverti il colore, gira a destra, avanza. Sul nero, inverti il colore, gira a sinistra, avanza. Per circa diecimila passi la traccia sembra caos. Poi, senza preavviso, la formica comincia a tracciare un motivo perfettamente periodico di 104 passi che si allontana verso l'infinito. Nessuno ha dimostrato che l'autostrada appaia sempre, solo che finora è sempre apparsa. Due regole, un miracolo emergente irrisolto.",
    },
    pascalmod: {
      title: "Il triangolo di Pascal (mod n)",
      tagline: "Colora per divisibilità e ne esce un frattale",
      body: "Scrivi il triangolo di Pascal. Ora colora ogni voce secondo il suo resto modulo un primo p. Per p = 2 (dispari in nero, pari in bianco) il risultato è il triangolo di Sierpiński: esatto, infinito, generato contando. Per p = 3, 5, 7 ottieni ogni volta un'altra figura autosimile. Il teorema alla base (Kummer, 1852) dice che C(n, k) è divisibile per p esattamente quando la somma k + (n − k) in base p ha almeno un riporto: il frattale è quindi, in segreto, un ritratto dei riporti.",
    },
    sternbrocot: {
      title: "L'albero di Stern-Brocot",
      tagline: "Ogni frazione, una sola volta, sommando male",
      body: "Parti da 0/1 e 1/0. Ogni volta che due frazioni sono vicine, inserisci tra loro la mediante (a + c)/(b + d). Continua per sempre. Nell'albero infinito che cresce, ogni frazione ridotta p/q con p, q > 0 occupa un solo nodo (nessuna manca, nessuna si ripete) e il percorso sinistra-destra verso una frazione codifica il suo sviluppo in frazione continua. Lo stesso albero dà le migliori approssimazioni razionali degli irrazionali: la strada verso π e φ passa di qui.",
    },
    ulam: {
      title: "La spirale di Ulam",
      tagline: "Numeri primi che si allineano su diagonali misteriose",
      body: "Stanisław Ulam, annoiato a una conferenza nel 1963, scarabocchiò gli interi in una spirale quadrata e cerchiò i primi. I primi non si sparpagliarono: si addensarono lungo diagonali visibili. Molte corrispondono a polinomi quadratici ricchi di primi, come n² − n + 41 di Eulero, primo per ogni n da 0 a 40. Perché i primi preferiscano certe forme quadratiche ad altre appartiene alla zona irrisolta più profonda della teoria dei numeri. Ulam lo vide su un tovagliolo.",
    },
    aizawa: {
      title: "L'attrattore di Aizawa",
      tagline: "Il cugino più strano e bizzarro di Lorenz",
      body: "Come Lorenz, Aizawa è fatto di tre equazioni differenziali accoppiate che trascinano un punto nello spazio 3D. A differenza della farfalla di Lorenz, qui la traiettoria si ripiega in un toro annodato a forma di cesto, con una punta verticale al centro, una figura così caratteristica da essere uno degli attrattori strani più ritratti della teoria del caos. Minimi cambiamenti nei parametri rimodellano tutta la geometria: una sola manopola trasforma il cesto in un fiore, poi in un vaso, poi in caos.",
    },
    cardioid: {
      title: "La cardioide del caffè",
      tagline: "La curva di luce nella tua tazza è il cuore di Mandelbrot",
      body: "Metti una piccola sorgente di luce puntiforme (un LED) sul bordo di una tazza da caffè cilindrica. I riflessi sulla parete interna non tornano in un punto: avvolgono una curva luminosa a forma di cuore sulla superficie del caffè. Quella curva è una cardioide: r = 2a(1 − cos θ) in coordinate polari. La stessa equazione descrive il bulbo principale dell'insieme di Mandelbrot. Ogni mattina, in ogni bar, la forma più famosa della dinamica viene disegnata con la luce.",
    },
    galton: {
      title: "La macchina di Galton",
      tagline: "Palline che rimbalzano disegnano sempre la stessa campana",
      body: "Il quinconce di Francis Galton è un triangolo di chiodi. Lascia cadere una pallina dall'alto: a ogni chiodo devia a sinistra o a destra a testa o croce, finché la gravità la deposita in una delle vaschette sul fondo. Lascia cadere diecimila palline e le vaschette si riempiono, sempre, nella forma della distribuzione normale. La campana non è un caso: è il teorema del limite centrale reso tangibile. La somma di tante piccole spinte casuali indipendenti converge a una gaussiana, qualunque sia l'aspetto delle singole spinte.",
    },
    magpendulum: {
      title: "Il pendolo magnetico",
      tagline: "Colora per vincitore e trova un frattale",
      body: "Appendi un pendolo di ferro sopra tre magneti disposti a triangolo. Il moto è deterministico (le leggi di Newton più l'attrazione magnetica più un po' d'attrito) eppure la domanda «su quale magnete finisce?» non ha una risposta liscia. Colora ogni posizione di partenza secondo il vincitore finale e scopri un frattale di bacini di attrazione: regioni rosse, verdi e blu intrecciate a ogni scala, con ogni punto di confine che tocca tutti e tre i magneti insieme. Determinismo senza prevedibilità.",
    },
    sat: {
      title: "Soddisfacibilità booleana (SAT)",
      tagline: "Il problema a cui si riduce ogni problema difficile",
      body: "Data una formula logica di variabili unite da E, O e NON: puoi mettere ogni variabile a vero o falso così che il tutto risulti vero? Verificare un assegnamento proposto è banale; trovarne uno può essere brutale. Nel 1971 Stephen Cook (e, indipendentemente, Leonid Levin) dimostrò che SAT è NP-completo: ogni problema le cui risposte sono facili da verificare vi si riduce, quindi un solver SAT veloce li risolverebbe tutti in un colpo. Fu il primo problema mai dimostrato NP-completo e sta al cuore di P contro NP. Eppure i solver reali, con la ricerca DPLL e l'apprendimento di clausole guidato dai conflitti, risolvono di routine formule con milioni di variabili.",
    },
    diffusion: {
      title: "Modelli di diffusione",
      tagline: "Rumore disciolto in un'immagine, passo dopo passo",
      body: "Prendi una fotografia e cospargila di un po' di rumore gaussiano. Ripeti mille volte e l'immagine è solo fruscio. Ora impara l'inverso: dato il rumore puro, prevedi la versione un po' meno rumorosa. Impila mille passi del genere e generi immagini inedite dal puro caso. È tutta l'idea dietro Stable Diffusion, Midjourney e DALL·E: una catena di Markov addestrata a far girare l'equazione del calore al contrario.",
    },
    nand: {
      title: "Il tratto di Sheffer",
      tagline: "Una sola porta basta per tutta la logica digitale",
      body: "La porta NAND (a ↑ b = ¬(a ∧ b)) è funzionalmente completa da sola: ogni espressione booleana (AND, OR, NOT, XOR, tutto) si costruisce con soli NAND. Per questo interi chip sono realizzati fisicamente come un mare di NAND. Il risultato fu fissato da Henry Sheffer negli anni 1910.",
    },
    iota: {
      title: "Il combinatore Iota",
      tagline: "Un simbolo e, con esso, completezza di Turing",
      body: "Iota (℩) è un singolo combinatore definito da ℩x = xSK. Con sole Iota e parentesi si ricavano S e K, e da S e K si codifica ogni funzione calcolabile. Un intero linguaggio abita in un solo simbolo.",
    },
    life: {
      title: "Il gioco della vita di Conway",
      tagline: "Quattro regole. Navi, fabbriche, computer.",
      body: "Una cellula su una griglia nasce con esattamente tre vicine vive, sopravvive con due o tre, muore altrimenti. Da quelle quattro righe nascono alianti, cannoni di alianti, oscillatori, replicatori e una macchina di Turing pienamente funzionante. È stato costruito il gioco della vita dentro al gioco della vita.",
    },
    rule110: {
      title: "Regola 110",
      tagline: "Una regola a otto bit, dimostrata universale",
      body: "Ogni cellula guarda sé stessa e le due vicine e si aggiorna secondo la regola numerata 110 in binario (01101110). Il motivo che cresce da un singolo punto codifica calcoli: Matthew Cook ha dimostrato (congetturato da Wolfram) che questa sola regola è Turing-completa. La più semplice macchina universale nota, che entra in un tweet.",
    },
    logistic: {
      title: "La mappa logistica",
      tagline: "Una formula innocua dove l'ordine scivola nel caos",
      body: "Itera xₙ₊₁ = r · xₙ · (1 − xₙ) aumentando r. Il punto fisso si scinde in un ciclo 2, poi 4, poi 8: una cascata di raddoppi che finisce in caos pieno intorno a r ≈ 3,5699. Dentro quella cascata si nasconde la costante di Feigenbaum 4,6692…, lo stesso numero che governa sistemi caotici scorrelati nella fisica.",
    },
    mandelbrot: {
      title: "L'insieme di Mandelbrot",
      tagline: "Eleva al quadrato e somma. All'infinito.",
      body: "Per ogni numero complesso c, itera zₙ₊₁ = zₙ² + c partendo da 0 e chiediti se la successione resta limitata. La macchia nera dei punti che ci riescono è l'insieme di Mandelbrot, uno degli oggetti più intricati mai disegnati. Zooma in qualunque punto del suo bordo: la struttura non si semplifica mai.",
    },
    lorenz: {
      title: "L'attrattore di Lorenz",
      tagline: "Tre righe di codice, una farfalla",
      body: "Tre equazioni differenziali accoppiate che modellano una fetta di atmosfera. Tracciata nello spazio, la traiettoria si avvolge attorno a due centri in una forma esattamente a farfalla, la firma visiva della teoria del caos e origine dell'« effetto farfalla ».",
    },
    fourier: {
      title: "La trasformata di Fourier",
      tagline: "Ogni segnale è una somma di onde sinusoidali",
      body: "Ogni funzione ragionevole del tempo si decompone in una somma (eventualmente infinita) di seni e coseni puri, ciascuno con la propria frequenza e ampiezza. Questo unico fatto è il motivo per cui MP3, JPEG, le risonanze magnetiche, il tuo Wi-Fi e quasi ogni strumento audio moderno funzionano. Suono, immagine, segnale: tutti in segreto onde su onde.",
    },
    euler: {
      title: "L'identità di Eulero",
      tagline: "I cinque numeri più importanti, in una riga",
      body: "eⁱᵖⁱ + 1 = 0. Il numero e dalla crescita, π dai cerchi, i dall'immaginario, più 0 e 1: tutti legati da una sola uguaglianza. La maggior parte dei matematici la elegge formula più bella che conoscano; la dimostrazione è due righe di analisi e un balzo di identificazione.",
    },
    banach: {
      title: "Il paradosso di Banach-Tarski",
      tagline: "Taglia una palla, ottienine due della stessa misura",
      body: "Usando l'assioma della scelta puoi decomporre una palla solida nello spazio tridimensionale in un numero finito di pezzi e riassemblarli, senza stirare né deformare, in due palle solide identiche all'originale. È rigorosamente dimostrato e impossibile con qualsiasi cosa fisica. I « pezzi » non sono insiemi misurabili; lì abita la stranezza.",
    },
    lsystem: {
      title: "Sistemi L",
      tagline: "Riscritture lettera per lettera che crescono come piante",
      body: "Un sistema L (di Lindenmayer) parte da una stringa di lettere e da una manciata di regole di riscrittura. A ogni passo ogni lettera viene sostituita secondo le regole, simultaneamente. Interpreta la stringa risultante come comandi per una tartaruga grafica e ottieni felci frattali, coralli, rami d'albero: botanica ricavata da pochi caratteri.",
    },
    wang: {
      title: "Tessere di Wang",
      tagline: "Quadrati con bordi colorati, in segreto un computer",
      body: "Una tessera di Wang è un quadrato unitario i cui quattro bordi portano dei colori. Le tessere vanno poste in modo che i bordi adiacenti combacino; la rotazione è vietata. Con il giusto insieme finito si può simulare qualsiasi macchina di Turing e forzare il pavimento a non ripetersi mai. Calcolo e aperiodicità nascosti dietro un accordo di colori.",
    },
    collatz: {
      title: "La congettura di Collatz",
      tagline: "Dimezza se pari, triplica più uno se dispari",
      body: "Parti da un intero positivo qualsiasi. Se è pari, dimezzalo; se è dispari, moltiplica per tre e somma uno. La congettura: comunque parta, la successione finisce per raggiungere 1. Verificata al computer fino a 2⁶⁸, mai dimostrata. Tracciata a ritroso da 1, la catena di tutti gli interi forma un albero simile a un corallo.",
    },
    doublependulum: {
      title: "Il doppio pendolo",
      tagline: "Due pendoli incatenati, caos totale",
      body: "Appendi un secondo pendolo alla massa di un primo. Il sistema ha solo due angoli e due velocità, eppure il suo moto è notoriamente caotico: condizioni iniziali identiche all'occhio divergono violentemente in pochi secondi. Le orbite nello spazio delle fasi tracciano alcune delle curve più belle dei sistemi dinamici.",
    },
    bzr: {
      title: "La reazione di Belousov-Zhabotinsky",
      tagline: "Una reazione chimica che disegna spirali",
      body: "Mescola bromato, acido malonico e un catalizzatore nelle giuste proporzioni e la soluzione non si stabilizza: pulsa, cambia colore e si organizza spontaneamente in onde a spirale rotanti. La chimica è reale; la matematica dietro è un sistema di reazione-diffusione i cui motivi si possono riderivare in codice.",
    },
    turingpattern: {
      title: "Pattern di Turing",
      tagline: "Da dove vengono le macchie del leopardo",
      body: "Nel 1952 Alan Turing mostrò che due « sostanze chimiche » in interazione che diffondono a velocità diverse possono rompere spontaneamente la simmetria e formare pattern stabili: macchie, strisce, reti ramificate. Le stesse equazioni spiegano la pelliccia del leopardo, le strisce della zebra, la pelle del pesce angelo e parti dello sviluppo embrionale. Un piccolo sistema di reazione-diffusione, una portata sorprendente.",
    },
    sierpinski: {
      title: "Il triangolo di Sierpiński",
      tagline: "Un solo frattale, tre strade per arrivarci",
      body: "Lo stesso frattale a buco-nel-buco emerge da tre ricette del tutto diverse: suddivisione ricorsiva di un triangolo, gioco del caos con tre vertici e voci dispari del triangolo di Tartaglia. Il pattern è il punto fisso di tre processi indipendenti: prove convergenti che la struttura era inevitabile.",
    },
    chaosgame: {
      title: "Il gioco del caos",
      tagline: "Tira un dado, disegna un frattale",
      body: "Disponi tre punti a triangolo. Scegli un punto di partenza qualunque. Ripeti: pesca un vertice a caso, vai a metà strada verso di esso e marca il posto. In qualche migliaio di lanci, il rumore si condensa in un perfetto triangolo di Sierpiński: ordine emerso dal puro caso, senza altra istruzione che una bisezione.",
    },
    penrose: {
      title: "Tassellature di Penrose",
      tagline: "Tessere che riempiono il piano e mai si ripetono",
      body: "La tassellatura aquilone-e-dardo di Roger Penrose copre un piano infinito con sole due forme di tessera, ma nessun pezzo finito ricompare esattamente altrove. Le simmetrie sono di ordine cinque, vietate dalla cristallografia classica, e silenziosamente governate dalla sezione aurea. I quasicristalli in natura copiano il trucco.",
    },
    apollonian: {
      title: "Impacchettamento apolloniano",
      tagline: "Cerchi dentro cerchi dentro cerchi",
      body: "Parti da tre cerchi mutuamente tangenti. Se ne possono tracciare altri due tangenti a tutti e tre; riempi ogni interstizio con un altro cerchio così, ricorsivamente, all'infinito. Il teorema di Cartesio lega algebricamente le loro curvature, e in certe configurazioni iniziali ogni cerchio dell'impacchettamento ha curvatura intera. Geometria piena di aritmetica segreta.",
    },
    phi: {
      title: "Sezione aurea & Fibonacci",
      tagline: "1, 1, 2, 3, 5, 8 … e il rapporto che si nasconde ovunque",
      body: "Ogni termine della successione di Fibonacci è la somma dei due precedenti. Il rapporto tra termini consecutivi converge a φ = (1 + √5)/2 ≈ 1,618. Lo stesso φ compare nelle spirali dei semi del girasole, nelle pigne, nelle proporzioni dell'architettura e, meno affidabilmente, nei poster che ne parlano.",
    },
    buffon: {
      title: "Pi greco dall'ago di Buffon",
      tagline: "Lancia aghi su carta a righe, dividi, ottieni π",
      body: "Traccia rette parallele a distanza d. Lascia cadere a caso un ago di lunghezza ℓ ≤ d. La probabilità che l'ago attraversi una riga è esattamente 2ℓ/(πd). Quindi lanciando mille aghi e contando gli attraversamenti puoi stimare π: una costante dei cerchi che spunta da aghi dritti su carta dritta.",
    },
    hilberthotel: {
      title: "L'hotel di Hilbert",
      tagline: "Sempre una stanza in più, anche se è tutto pieno",
      body: "Immagina un hotel con infinite stanze, tutte occupate. Arriva un nuovo ospite; chiedi a tutti di spostarsi di una stanza in su, e la stanza 1 è libera. Arrivano infiniti nuovi ospiti; sposta ciascuno al doppio del proprio numero, liberando tutte le stanze dispari. L'infinito non si comporta come nulla di finito, e l'hotel di Hilbert è l'introduzione più allegra a questo fatto.",
    },
    gabrielshorn: {
      title: "Il corno di Gabriele",
      tagline: "Volume finito, superficie infinita",
      body: "Ruota la curva y = 1/x attorno all'asse x da x = 1 a infinito. Il corno risultante ha volume finito (π unità cubiche), ma superficie infinita. Potresti versarci dentro π unità cubiche di vernice; non potresti mai dipingerne l'esterno.",
    },
    cantor: {
      title: "L'argomento diagonale di Cantor",
      tagline: "Ci sono più reali che numeri per contarli",
      body: "Supponi che i reali tra 0 e 1 possano essere elencati in una successione. Cantor mostra come costruire, da qualsiasi elenco, un reale che ne manca: cambia la prima cifra del primo, la seconda del secondo, e così via lungo la diagonale. Il nuovo numero non può coincidere con nessuno della lista. I reali sono non numerabili, e l'infinito ha taglie.",
    },
    godel: {
      title: "Incompletezza di Gödel",
      tagline: "Esistono enunciati veri che nessun sistema può dimostrare",
      body: "Kurt Gödel, 1931. In ogni sistema formale coerente abbastanza ricco da esprimere l'aritmetica esiste un enunciato vero che il sistema stesso non può dimostrare. Il trucco: costruire una frase che, nel linguaggio del sistema, dice « io non sono dimostrabile ». Se potessi dimostrarla, sarebbe falsa; se non puoi, è esattamente ciò che afferma. La matematica non sarà mai completa come Hilbert sperava.",
    },
    halting: {
      title: "Il problema dell'arresto",
      tagline: "Nessun programma può prevedere ogni altro programma",
      body: "Alan Turing, 1936. Supponi una funzione magica si_ferma(P, x) che decide se il programma P si arresta sull'input x. Costruisci un nuovo programma H' che chiama si_ferma su sé stesso e poi fa l'opposto: fermarsi se si_ferma(H', H') dice ciclo, ciclare se dice fermarsi. Passa H' a sé stesso. Contraddizione. Quindi nessun simile decisore universale esiste. Il limite originario di ciò che i computer possono decidere.",
    },
    pvsnp: {
      title: "P vs NP",
      tagline: "La più grande questione aperta dell'informatica",
      body: "P è la classe dei problemi che un computer risolve in fretta. NP è la classe in cui, data una risposta, la si verifica in fretta. Ogni problema NP è segretamente in P? Decenni di ricerca, un premio Clay da un milione di dollari, nessuna dimostrazione in nessun verso. Se fosse P = NP, ogni cifrario crollerebbe e ogni problema di percorso minimo si scioglierebbe. La maggior parte scommette P ≠ NP, ma nessuno lo sa.",
    },
    rsa: {
      title: "RSA & funzioni a senso unico",
      tagline: "Moltiplicare è facile; fattorizzare è impossibile",
      body: "Rivest, Shamir, Adleman, 1977. Scegli due primi enormi p e q. Moltiplica: n = p · q. Chiunque sa moltiplicare, nessuno sa scomporre n senza un calcolo enorme. Da questa asimmetria nascono la crittografia a chiave pubblica, le firme digitali, l'home banking sicuro e la chat cifrata. La matematica sotto ogni handshake TLS.",
    },
    mobius: {
      title: "Nastro di Möbius & bottiglia di Klein",
      tagline: "Superfici con una sola faccia",
      body: "Dai mezzo giro a una striscia di carta e incolla i bordi. Il risultato ha un solo bordo e una sola faccia: una formica che cammina sulla superficie visita « entrambi i lati » senza mai attraversare il bordo. Nello spazio quadridimensionale, lo stesso trucco su un tubo dà la bottiglia di Klein: una superficie chiusa senza dentro né fuori. Giocattoli, arte e fondamenti della topologia.",
    },
    eulerchar: {
      title: "Caratteristica di Eulero",
      tagline: "V − S + F = 2 per ogni poliedro per bene",
      body: "Conta i vertici, sottrai gli spigoli, aggiungi le facce. Per qualsiasi poliedro senza buchi la risposta è sempre 2: cubo, dodecaedro, pallone da calcio, casa tua. Il numero è un invariante topologico: deforma la forma come vuoi, la risposta non cambia. Aggiungi un buco e scende a 0. La topologia in un'equazione.",
    },
    konigsberg: {
      title: "I ponti di Königsberg",
      tagline: "Sette ponti, una passeggiata impossibile",
      body: "Nel 1736 Leonhard Euler dimostrò che non c'è modo di attraversare i sette ponti di Königsberg esattamente una volta ciascuno. La prova: ridurre la mappa a un grafo; un cammino euleriano esiste solo se al massimo due masse di terra hanno un numero dispari di ponti. Königsberg ne aveva quattro con grado dispari. Con quell'argomento, Euler inventò la teoria dei grafi.",
    },
    fourcolor: {
      title: "Il teorema dei quattro colori",
      tagline: "Ogni mappa piana si colora con al più quattro colori",
      body: "Enunciato nel 1852, dimostrato nel 1976 da Kenneth Appel e Wolfgang Haken. Ogni suddivisione del piano in regioni si può colorare con al massimo quattro colori senza che due regioni vicine condividano il colore. Fu il primo grande teorema verificato dal computer: riduce il problema a 1834 configurazioni inevitabili e le controlla una per una. Per anni si è discusso se la dimostrazione « contasse davvero ».",
    },
    smallworld: {
      title: "Sei gradi & piccoli mondi",
      tagline: "Due persone qualsiasi, a sei strette di mano di distanza",
      body: "L'esperimento di Stanley Milgram del 1967 spediva lettere attraverso gli Stati Uniti tramite contatti personali. La catena media era lunga circa sei anelli. Nel 1998 Duncan Watts e Steven Strogatz mostrarono che basta aggiungere pochi collegamenti casuali a una rete regolare per far crollare la lunghezza media del cammino a circa log(N), mantenendo alto il clustering locale. Reti sociali, cervelli, reti elettriche e Internet vivono tutti in questo regime di piccolo mondo.",
    },
    riemann: {
      title: "L'ipotesi di Riemann",
      tagline: "Ogni zero non banale di ζ giace sulla retta critica",
      body: "La funzione zeta di Riemann ζ(s) = 1 + 1/2ˢ + 1/3ˢ + 1/4ˢ + … si estende a tutto il piano complesso. Gli zeri che non si trovano agli interi pari negativi sembrano stare tutti su un'unica retta verticale: parte reale esattamente 1/2. Bernhard Riemann lo congetturò nel 1859 e nessuno l'ha dimostrato né confutato da allora. Una dimostrazione fisserebbe la distribuzione dei numeri primi; uno dei sette Problemi del Millennio, premio di 1 milione di dollari.",
    },
    backprop: {
      title: "Retropropagazione",
      tagline: "Discesa del gradiente su una regola della catena",
      body: "La retropropagazione è l'algoritmo che permette a una rete neurale di imparare dai propri errori. Manda un input in avanti attraverso gli strati, confronta l'uscita con il bersaglio, poi percorri all'indietro la regola della catena per scoprire, peso per peso, di quanto ciascuno deve cambiare per rendere la risposta più vicina la prossima volta. L'intero boom moderno dell'IA poggia su questa idea: nient'altro che analisi multivariabile più molte GPU. Scoperta più volte in modo indipendente; resa popolare da Rumelhart, Hinton e Williams nel 1986.",
    },
  },
};
