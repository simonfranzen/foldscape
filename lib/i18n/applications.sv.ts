import type { TopicApplications } from "../topicApplications";

export const applications: TopicApplications = {
  sat: [
    {
      domain: "Hårdvaru- och chipverifiering",
      description:
        "Innan ett chip tillverkas kompileras ekvivalens- och egenskapskontroller till SAT/SMT-instanser; Intel, AMD och Apple kör dem miljontals gånger om dagen. En missad bugg på en masksats för flera miljoner dollar är katastrofal, så SAT-baserad bounded model checking är numera standard inom EDA.",
    },
    {
      domain: "Mjukvaruverifiering och programanalys",
      description:
        "Microsofts Z3 (en SMT-lösare byggd på en SAT-kärna) verifierar drivrutiner, hittar säkerhetsbuggar och kontrollerar att kompilatoroptimeringar bevarar betydelsen. SAT/SMT bär symbolisk exekvering och stora delar av modern statisk analys.",
    },
    {
      domain: "Planering, schemaläggning och konfiguration",
      description:
        "AI-planerare, schemaläggning och produktkonfiguratorer (vilka biltillval är förenliga med varandra?) kodar sina villkor som booleska klausuler och lämnar dem till en SAT-lösare, ofta snabbare än en skräddarsydd algoritm.",
    },
    {
      domain: "Kryptoanalys",
      description:
        "Att koda en chiffers logik som en KNF-formel låter en SAT-lösare söka efter nycklar eller kollisioner; SAT-attacker har analyserat rundreducerade versioner av hashfunktioner och strömchiffer.",
    },
  ],
  mandelbrot: [
    {
      domain: "Generativ konst och motion graphics",
      description:
        "Filmskapare och digitala konstnärer zoomar in i Mandelbrotmängden för att skapa bakgrunder till allt från musikvideor till öppningssekvenser i Apples keynotes.",
    },
    {
      domain: "Fraktala antenner",
      description:
        "Mandelbrot-/Julia-formade gränser används i vissa kompakta multibandsantenner (till exempel i tidiga Bluetooth-moduler) eftersom den självlika formen resonerar över många frekvenser.",
    },
    {
      domain: "Undervisning",
      description:
        "Standardexempel i universitetsundervisning om komplex dynamik, deterministiskt kaos och gränsen mellan ordning och kaos.",
    },
    {
      domain: "Naturanaloger",
      description:
        "Kustlinjer, bergskammar, ormbunksblad och broccolibuketter uppvisar samma självlika gränsstruktur: det var precis Mandelbrots poäng med den fraktala geometrin.",
    },
  ],
  life: [
    {
      domain: "Datavetenskaplig undervisning",
      description:
        "Varje datavetenskapligt program, från MIT 6.001 till gymnasieklubbar, använder Conways Life för att lära ut emergens, cellulära automater och Turing-fullständighet på en eftermiddag.",
    },
    {
      domain: "Generativ konst",
      description:
        "Designers använder Life och dess varianter (HighLife, Day & Night …) för att skapa ständigt föränderlig grafik till musikvideor, installationer och skärmsläckare.",
    },
    {
      domain: "Modellering av diskret biologi",
      description:
        "Demografi, byte-rovdjursdynamik och epidemispridning prototypas ibland på Life-liknande rutnät innan man går vidare till rikare agentbaserade modeller.",
    },
    {
      domain: "Hårdvarumeck",
      description:
        "FPGA- och mikrokontrollerprojekt visar ofta Life på LED-matriser som «hello world» för parallell cellulär hårdvara.",
    },
  ],
  nand: [
    {
      domain: "I varje chip",
      description:
        "Från Apples M-serie till industriella mikrokontroller etsas miljarder NAND-grindar in i kisel varje minut. Många digitala ASIC syntetiseras enbart med NAND.",
    },
    {
      domain: "Flashminne",
      description:
        "NAND-flashminne (USB-minnen, SSD, smarttelefoner) har fått namn och arkitektur från NAND-grindar arrangerade i matriser av floating-gate-transistorer.",
    },
    {
      domain: "Hårdvarukurser",
      description:
        "Kursen nand2tetris bygger en komplett dator utgående från ett enda NAND-chip och används vid över 100 universitet.",
    },
    {
      domain: "Inbäddad logik",
      description:
        "Diskreta 74HC00-kretsar med fyra NAND-grindar tillverkas än idag för enkel glue logic, nivåomvandlare och oscillatorer på hobby-PCB.",
    },
  ],
  iota: [
    {
      domain: "Kombinator-tolkar",
      description:
        "Kompilatorer för funktionella språk (till exempel Lazy K) översätter lambdakalkylprogram till rena kombinatoruttryck (i Iota-stil) som en del av kodgenereringen.",
    },
    {
      domain: "Esoteriska språk",
      description:
        "Iota och dess syskon Jot är minimalistiska programmeringsspråk som används för att studera den minsta möjliga Turing-fullständiga syntaxen.",
    },
    {
      domain: "Undervisning i lambdakalkyl",
      description:
        "Universitet använder Iota för att visa att en enda kombinator räcker, och därigenom skilja syntax från beräkningskraft.",
    },
  ],
  rule110: [
    {
      domain: "Wolfram Physics Project",
      description:
        "Stephen Wolframs program för att finna universums underliggande regel åberopar uttryckligen Regel 110 som bevis på att mycket små regler kan vara universellt beräknande.",
    },
    {
      domain: "Undervisning i formell beräkning",
      description:
        "Citeras i varje modern introduktion till cellulära automater som det enklaste kända universella systemet: en Turing-maskin i tweet-format.",
    },
    {
      domain: "Procedurellt texturbrus",
      description:
        "Vissa shader-bibliotek använder Regel 110 (och 30) som billig källa till komplext 1D-brus för stiliserad generativ grafik.",
    },
  ],
  logistic: [
    {
      domain: "Populationsbiologi",
      description:
        "Den kontinuerliga logistiska ekvationen modellerar strikt begränsade populationer av bakterier, jäst och även vissa däggdjur; den diskreta avbildningen lärs ut i varje kurs i kvantitativ ekologi.",
    },
    {
      domain: "Epidemiologi",
      description:
        "Begränsad epidemisk tillväxt (med bärförmåga = mottaglig population) följer logistiska kurvor; de kumulativa COVID-19-kurvorna var ett läroboksexempel.",
    },
    {
      domain: "Maskininlärning",
      description:
        "Inlärningsfrekvensens scheman i djupinlärning hamnar ibland i samma kaos via period­dubbling när hastigheten blir för stor; den logistiska avbildningen ger intuitionen.",
    },
    {
      domain: "Neurovetenskap",
      description:
        "Modeller för neuroners fyrfrekvens vid höga ingångsströmmar bifurkerar precis som den logistiska avbildningen och förutsäger uppkomsten av oregelbundna spikar.",
    },
    {
      domain: "Klimat och väder",
      description:
        "Period­dubbling i Feigenbaum-stil har återskapats experimentellt i konvektionsceller och visar samma universella väg till turbulens.",
    },
  ],
  lorenz: [
    {
      domain: "Väderprognos",
      description:
        "Operativa prognosmakare använder ensemble-metoder eftersom atmosfären delar Lorenz känslighet för begynnelsevillkor: förutsägbarheten kollapsar efter ungefär 14 dagar.",
    },
    {
      domain: "Klimatmodellering",
      description:
        "Lorenz artikel från 1963 grundlade den moderna kaosteorin och formar hur vi läser förutsägbarhetsgränser för långsiktiga klimatsimuleringar.",
    },
    {
      domain: "Undervisning",
      description:
        "Varje grundkurs i dynamiska system visualiserar Lorenz-attraktorn som den kanoniska konstiga attraktorn.",
    },
    {
      domain: "Säker kommunikation",
      description:
        "Kaosbaserade krypteringsmetoder har använt synkronisering i Lorenz-stil för att dölja signaler: nisch men verklig (Cuomo och Oppenheim, 1993).",
    },
  ],
  fourier: [
    {
      domain: "MP3, AAC, Opus",
      description:
        "Alla moderna förlustbenägna ljudkodek transformerar korta ljudfönster till frekvensdomänen, kastar ohörbara komponenter och transformerar tillbaka.",
    },
    {
      domain: "JPEG och HEIC",
      description:
        "Varje 8×8 pixlars block i en JPEG lagras som koefficienter för den diskreta cosinustransformen; därför har JPEG-ringning horisontella och vertikala mönster.",
    },
    {
      domain: "MRI-skannrar",
      description:
        "En MRI-maskin mäter bokstavligen Fourier-koefficienter (k-rummet) av dina vävnader och transformerar tillbaka dem till bilden du ser hos läkaren.",
    },
    {
      domain: "Wi-Fi, 5G, DSL",
      description:
        "Modern trådlös och trådbunden överföring använder OFDM, som lägger data på tusentals noggrant placerade sinusbärare: ren Fourier-ingenjörskonst.",
    },
    {
      domain: "Tal och ML",
      description:
        "Mel-spektrogram-features (Fourier-transformerat ljud) är indata till nästan varje modell för taligenkänning och röstassistent.",
    },
  ],
  euler: [
    {
      domain: "Signalbehandling",
      description:
        "Varje DSP-lärobok använder e^{iωt} som kanonisk komplex sinusvåg; FFT, Z-transform och filterdesign lever på Eulers formel.",
    },
    {
      domain: "Kvantmekanik",
      description:
        "Vågfunktioner är komplexa exponentialfunktioner; fasfaktorerna e^{iθ} bär de interferensmönster som gör kvantmekaniken kvantmekanisk.",
    },
    {
      domain: "Växelströmsanalys",
      description:
        "Elektroingenjörer modellerar växelspänningar och -strömmar som komplexa exponentialfunktioner; impedansräkning med fasorer är en direkt tillämpning av Eulers formel.",
    },
    {
      domain: "Reglerteknik",
      description:
        "Stabiliteten hos återkopplade system avläses i polernas läge i det komplexa planet; Eulers formel är bron mellan tid och frekvens.",
    },
  ],
  banach: [
    {
      domain: "Mängdteoretisk undervisning",
      description:
        "Banach-Tarski är läroboksexemplet på varför urvalsaxiomet är kontroversiellt; det dyker upp i varje fördjupningskurs i reell analys.",
    },
    {
      domain: "Matematikens grundvalar",
      description:
        "Det motiverade 1900-talets arbete med alternativa mängdteoretiska grundvalar (konstruktivism, intuitionism) och påverkade datorverifierade bevis.",
    },
    {
      domain: "Matematikens filosofi",
      description:
        "Åberopas ofta i diskussioner om matematisk realism, betydelsen av «oändlighet» och intuitionens gränser.",
    },
  ],
  lsystem: [
    {
      domain: "Procedurella växter i spel och film",
      description:
        "Träd, ormbunkar och gräs i titlar som Lejonkungen (1994), Avatar (2009) och otaliga moderna spel genereras med L-system via SpeedTree och liknande mellanvara.",
    },
    {
      domain: "Arkitektur och CAD",
      description:
        "Generativa arkitekturverktyg (Grasshopper för Rhino) använder L-system för att låta förgrenade strukturer, fasader och gatunät växa fram.",
    },
    {
      domain: "Växtbiologisk forskning",
      description:
        "Växtbiologer anpassar L-system till verkliga arter (till exempel äppelträdets topologi) för att studera tillväxtdynamik, ljuskonkurrens och avkastningsoptimering.",
    },
    {
      domain: "Musikkomposition",
      description:
        "Kompositörer mappar L-system-strängar till MIDI-händelser för att algoritmiskt odla teman som utvecklar fraktal självlikhet över tid.",
    },
  ],
  wang: [
    {
      domain: "Realtidsgrafik",
      description:
        "Wang-tile-uppsättningar används för att packa icke-repeterande texturer (gräs, tegel, sand) i mycket små texturatlas, viktigt på minnesbegränsade enheter som mobil-GPU:er.",
    },
    {
      domain: "Procedurell leveldesign",
      description:
        "Spelmotorer (Houdini, egenbyggda roguelike-motorer) använder Wang-plattor för att sätta ihop stora dungeon- och världskartor från små modulära byggstenar utan synliga skarvar.",
    },
    {
      domain: "Material och kvasikristaller",
      description:
        "Teorin om Wang-plattor överlappar delvis med kvasikristallernas matematik: båda producerar aperiodiska oändliga arrangemang.",
    },
  ],
  collatz: [
    {
      domain: "Öppet problem inom ren matematik",
      description:
        "Räknas till de mest berömda öppna problemen inom elementär talteori; verifierat med dator upp till 2,95×10²⁰ per 2024.",
    },
    {
      domain: "Distribuerad beräkning",
      description:
        "Projektet BOINC / collatzconjecture.org crowdsourcar sökandet efter ett motexempel med hjälp av frivilligt skänkt GPU-tid.",
    },
    {
      domain: "Pedagogik",
      description:
        "Används i högstadiedemonstrationer av «taltrick» och i kandidatprojekt om heltalsföljder.",
    },
  ],
  doublependulum: [
    {
      domain: "Robotik",
      description:
        "Robotarmar med två länkar är matematiskt dubbelpendlar; att förstå deras icke-linjära koppling är avgörande för stabil styrning av industrirobotar.",
    },
    {
      domain: "Biomekanik",
      description:
        "Människans lemmar under gång, kast och gymnastiska rörelser modelleras som multipendel-system inom forskning kring rehabilitering och proteser.",
    },
    {
      domain: "Vetenskapsmuseer",
      description:
        "Dubbelpendel-utställningar på museer (till exempel Exploratorium, Deutsches Museum) demonstrerar fysiskt fjärilseffekten för besökare.",
    },
    {
      domain: "Akrobatik och rigging",
      description:
        "Cirque du Soleil och scenens riggare måste förstå pendel-på-pendel-dynamik för säkra koreografier i trapets och luftakrobatik.",
    },
  ],
  bzr: [
    {
      domain: "Hjärtrytmrubbningar",
      description:
        "Spiralvågmönster mycket lika BZR-spiralerna observeras på hjärtats yta vid flimmer, centralt för forskning kring och design av defibrillatorer.",
    },
    {
      domain: "Neurovetenskap",
      description:
        "Kortikal spridande depolarisering (en våg av neuronal depolarisering kopplad till migrän) modelleras som ett BZR-liknande exciterbart medium.",
    },
    {
      domain: "Kemiundervisning",
      description:
        "BZR är den mest slående demonstrationen av «levande kemi» en kemilärare på gymnasiet kan visa: synlig oscillation i en kolv.",
    },
    {
      domain: "Nobelprisbelönt teori",
      description:
        "Ilya Prigogine fick Nobelpriset 1977 för teorin om dissipativa strukturer, grundad i system som BZR.",
    },
  ],
  turingpattern: [
    {
      domain: "Utvecklingsbiologi",
      description:
        "Ränder på zebrafiskar, mellanrum mellan hårfolliklar hos möss, bildning av fingeravtryck och fingermönster hos ryggradsdjursembryon har alla uppmätts följa Turing-dynamik.",
    },
    {
      domain: "Växtfyllotaxi",
      description:
        "Spiralarrangemangen av solrosfrön, kottefjäll och ananasfjäll uppstår ur reaktion-diffusion plus den gyllene vinkeln: Turing-kemi på en växande yta.",
    },
    {
      domain: "Generativ konst och grafik",
      description:
        "Reaktion-diffusion-mönster används brett som procedurellt texturbrus (hud, bark, korall) i 3D-verktyg som Substance Designer och Houdini.",
    },
    {
      domain: "Läkemedelsfrisättning och material",
      description:
        "Självorganiserande mikrostrukturer i polymermembran och läkemedelsfrisättande beläggningar designas utifrån instabiliteter av Turing-typ.",
    },
  ],
  sierpinski: [
    {
      domain: "Fraktala antenner",
      description:
        "Sierpiński-triangelantenner är kommersiella produkter: mobiltelefoner, Wi-Fi-routrar och GPS-enheter använder multibands fraktal-patchar som resonerar vid många frekvenser på liten yta.",
    },
    {
      domain: "Värmeväxlare",
      description:
        "Förgrenade kanaler i Sierpiński-stil förekommer i tryckta kylplattor för högeffekts-LED och chip-kylning, där de maximerar ytan.",
    },
    {
      domain: "Kompression och grafik",
      description:
        "Iterated Function Systems (IFS i Sierpiński-stil) ligger bakom fraktal bildkompressionsalgoritmer, fortfarande i bruk i nischade kodare för flygbilder.",
    },
    {
      domain: "Nätverk",
      description:
        "Hierarkisk IP-routning och trädtopologier ärver fraktala skalningsegenskaper i Sierpiński-stil för lastbalansering.",
    },
  ],
  chaosgame: [
    {
      domain: "Bioinformatik",
      description:
        "Chaos Game Representation (CGR) är ett standardsätt att visualisera DNA-sekvenser: varje nukleotid styr en punkt mot ett av fyra hörn i en kvadrat, och arter klustrar i igenkännbara fraktala signaturer.",
    },
    {
      domain: "Fraktal kompression",
      description:
        "Barnsleys fraktala bildkompression kodar bilder som en liten uppsättning kontraherande avbildningar som återskapas via kaosspelet.",
    },
    {
      domain: "Procedurell texturering",
      description:
        "Utdata från kaosspelet (varianter av Barnsleys ormbunke) används brett för procedurellt lövverk och stiliserade penseldrag.",
    },
  ],
  penrose: [
    {
      domain: "Kvasikristaller",
      description:
        "Dan Shechtmans upptäckt 1982 av metalliska kvasikristaller (Nobelpriset 2011) förstods via Penrose-mosaiker: samma femfaldiga matematik styr båda.",
    },
    {
      domain: "Arkitektur",
      description:
        "Fasaden på Storey Hall i Melbourne och flera matematisk-islamiska mönster i Topkapı-palatset använder aperiodisk geometri i Penrose-stil.",
    },
    {
      domain: "Materialvetenskap",
      description:
        "Kvasikristallina beläggningar (till exempel på Sjöbos nonstick-pannor) är kommersiella idag och utnyttjar atomarrangemang i Penrose-mosaikens stil.",
    },
    {
      domain: "Kryptografi",
      description:
        "Nyligen föreslagna pseudoslumptalsgeneratorer använder sekvenser från aperiodiska mosaiker för lågdiskrepant sampling.",
    },
  ],
  apollonian: [
    {
      domain: "Granulär packning",
      description:
        "Hur sand, grus och farmaceutiska pulver fyller kärl modelleras med apolloniska sfärpackningar, viktigt för betong, tabletter och pulvermetallurgi.",
    },
    {
      domain: "Talteori",
      description:
        "Heltalsmässiga apolloniska packningar studeras av analytisk talteori: arbeten av Sarnak, Bourgain och Kontorovich gav nya resultat om primtalskrökningar.",
    },
    {
      domain: "Skum- och emulsionsfysik",
      description:
        "Skumstrukturer (ölskum, livsmedelsemulsioner, lungalveoler) ärver vid sin bildning packningsvillkor i apolloniansk stil.",
    },
    {
      domain: "Grafisk design",
      description:
        "Logotyper, affischer och tatueringsdesign använder apolloniska gasketter för slagkraftig radiell geometri.",
    },
  ],
  phi: [
    {
      domain: "Växtfyllotaxi",
      description:
        "Solrosens frönspiraler, kottefjäll och bladplaceringen hos de flesta växter konvergerar mot den gyllene vinkeln, verifierat hos tusentals arter.",
    },
    {
      domain: "Kedjebråk",
      description:
        "φ har den enklaste kedjebråksutvecklingen [1;1,1,…], vilket gör den till det «mest irrationella» talet, ett nyckelbegrepp för KAM-teorin i klassisk mekanik.",
    },
    {
      domain: "Kvasikristaller och Penrose",
      description:
        "Sidlängdsförhållandena i Penrose-mosaiker (och inflationsfaktorn) är exakt φ; samma förhållande dyker upp i verkliga kvasikristaller som upptäcktes i naturen 2009.",
    },
    {
      domain: "Talteori",
      description:
        "Fibonacci-talen ligger bakom Zeckendorfs sats och effektiva heltalsrepresentationer som används i vissa kompressions- och datastruktur-algoritmer.",
    },
    {
      domain: "Ärlig skepsis",
      description:
        "Påståenden om att φ skulle finnas i Parthenon, Mona Lisa, nautilusskalet eller människans kroppsproportioner är till stor del myter, avlivade bland annat av George Markowsky (1992).",
    },
  ],
  buffon: [
    {
      domain: "Monte Carlo-integration",
      description:
        "Buffons nål är det historiska fröet till Monte Carlo-metoderna, idag i bruk överallt, från finansiell prissättning (Black-Scholes) till partikelfysiksimulering (Geant4) och rendering (path tracing).",
    },
    {
      domain: "Fysiksimulering",
      description:
        "Slumpmässig sampling av högdimensionella integraler i gitter-QCD, kärnteknik och reaktordesign utökar Buffons logik till miljontals dimensioner.",
    },
    {
      domain: "Datorgrafik",
      description:
        "Stratifierad sampling av ljusstrålar i moderna path tracers (Pixar, Cycles, Unreal Lumen) härstammar i rakt nedstigande led från Buffons nål.",
    },
    {
      domain: "Statistikundervisning",
      description:
        "Standard-introduktion till sannolikhetslära; utförs fortfarande i grundlabb i statistik världen över.",
    },
  ],
  hilberthotel: [
    {
      domain: "Mängdteori och undervisning",
      description:
        "Den kanoniska analogin för att förstå kardinalaritmetik och skillnaden mellan uppräkneliga och icke-uppräkneliga oändligheter.",
    },
    {
      domain: "Programmering av oändliga strukturer",
      description:
        "Lata oändliga listor i Haskell, generatorer i Python och strömmar i Scala ekar Hilberts hotellets omdisponeringar av den uppräkneliga oändligheten.",
    },
    {
      domain: "Populärvetenskaplig kommunikation",
      description:
        "TED-Ed-video, Vsauce, PBS Infinite Series: den modernaste och mest spridda förklaringen av oändlighet.",
    },
  ],
  gabrielshorn: [
    {
      domain: "Analysundervisning",
      description:
        "Standardexemplet i tidig analys på en kontraintuitiv generaliserad integral, i varje lärobok i andra årets analys.",
    },
    {
      domain: "Matematikens filosofi",
      description:
        "Citeras i debatter om innebörden av geometriska paradoxer och fysisk intuitions gränser, ett grundläggande tankeexperiment.",
    },
    {
      domain: "Mikrofluidik",
      description:
        "Verkliga analoger med kapillärdrivet flöde i allt smalare kanaler (mikrofluidiska enheter) ställs inför de gränsfall som Gabriels horn formaliserar.",
    },
  ],
  cantor: [
    {
      domain: "Beräkningsbarhetsteori",
      description:
        "Cantors diagonal ger direkt Turings bevis för stopproblemet och Gödels ofullständighetssatser, grundpelarna i teoretisk datavetenskap.",
    },
    {
      domain: "Programspråksteori",
      description:
        "Används för att visa att det inte finns något «universellt» typsystem som avgör typkontroll för alla program (Rices sats).",
    },
    {
      domain: "Kryptografi och komplexitet",
      description:
        "Diagonaliseringsargument ligger bakom moderna resultat i komplexitetsteori: separationer mellan P, NP, EXP.",
    },
    {
      domain: "Matematikens filosofi",
      description:
        "Cantors argument vände upp och ner på aristoteliska och kantianska syner på oändligheten och formade 1900-talets logik och analytiska filosofi.",
    },
  ],
  boids: [
    {
      domain: "Visuella effekter på film",
      description:
        "Batman: återkomsten (fladdermussvärmen 1992), Lejonkungen (gnu-stampedjen 1994) och otaliga moderna filmer använder Boids, oftast via Massive eller Houdini.",
    },
    {
      domain: "Drönarsvärmar",
      description:
        "Intels rekordsättande drönarshow-er (OS i Pyeongchang 2018, OS i Paris 2024) använder regler härledda från Boids i mycket stor skala.",
    },
    {
      domain: "Folkmassesimulering",
      description:
        "Arkitektkontor simulerar arenautrymningar och flöden i köpcentrum med Boids-liknande agenter, i bruk i arenaplanering sedan 2000-talet.",
    },
    {
      domain: "Robotsvärmar",
      description:
        "Forskningslabb använder Boids-liknande regler för autonoma robotsvärmar inom sök-och-räddning och jordbruksövervakning.",
    },
    {
      domain: "Verklig natur",
      description:
        "Empiriska studier av starmurmurationer (Cavagna m.fl., 2010), fiskstim och flockande däggdjur bekräftar regler som ligger mycket nära de ursprungliga Boids.",
    },
  ],
  aizawa: [
    {
      domain: "Forskning om dynamiska system",
      description:
        "Aizawa tillhör en familj av tredimensionella konstiga attraktorer som används för att testa numeriska integratorer, visualiseringsalgoritmer och kaosdetektionsmetoder.",
    },
    {
      domain: "Matematisk konst",
      description:
        "Generativa konstnärer renderar Aizawa-, Thomas- och Halvorsen-attraktorer som plottar, tryck och animationer som säljs på Etsy och konstmässor.",
    },
    {
      domain: "Undervisning",
      description:
        "Används allt oftare jämsides med Lorenz i forskarutbildningskurser i dynamiska system för att visa en bredare flora av kaotiska former.",
    },
  ],
  dla: [
    {
      domain: "Elektrokemi",
      description:
        "Zink-, koppar- och andra metallavlagringar i elektrolysceller bildar DLA-typ-dendriter, direkt relevant för plätering, batteridesign (litiumdendriter) och korrosion.",
    },
    {
      domain: "Kristalltillväxt",
      description:
        "Snöflingebildning, frost på fönster, mineraliska dendriter i berg: alla uppvisar DLA-skalningslagar.",
    },
    {
      domain: "Biologi",
      description:
        "Bakteriekolonier på agarplattor, neurala tillväxtkonor och kanten av vissa tumörer följer DLA-liknande regler.",
    },
    {
      domain: "Blixtfysik",
      description:
        "Förgreningen av blixtar och dielektriska genomslagsmönster beskrivs väl av DLA.",
    },
  ],
  langton: [
    {
      domain: "Artificiellt liv",
      description:
        "Langtons myra är ett grundexempel inom det fält artificiellt liv som han var med och grundade vid Santa Fe Institute.",
    },
    {
      domain: "Teoretisk datavetenskap",
      description:
        "Används som minimalt exempel på universell beräkning i tvådimensionella Turing-maskiner; citeras än idag i grundläggande komplexitetsartiklar.",
    },
    {
      domain: "Undervisning",
      description:
        "Favoritintroduktion i kurser om cellulära automater: «motorvägs»-fasen är ett av de mest tillgängliga emergenta fenomenen i datavetenskapen.",
    },
  ],
  pascalmod: [
    {
      domain: "Talteori",
      description:
        "Lucas sats (1878) driver direkt effektiva algoritmer för binomialkoefficienter modulo primtal, som används i kryptografi, ordkombinatorik och tävlingsprogrammering.",
    },
    {
      domain: "Kodteori",
      description:
        "Reed-Muller- och BCH-felrättande koder bygger på maskineri kring binomialkoefficienter modulo p; de sitter i QR-koder, sändningar från rymdsonder i yttre rymden (Mariner 9, Voyager) och DVB-T digital-tv.",
    },
    {
      domain: "Bildkonst",
      description:
        "Pascal mod 2 är den algebraiska källan till Sierpiński-triangeln, som säljs som affisch, vävs in i mattor och visas i galleriinstallationer.",
    },
  ],
  sternbrocot: [
    {
      domain: "Datormusik och stämning",
      description:
        "Mikrotonala kompositörer använder Stern-Brocot för att hitta liksvävande approximationer till rena intervall, centralt för xenharmonisk musik.",
    },
    {
      domain: "Robotik och kugghjulsdesign",
      description:
        "Sökandet efter bästa rationella approximationer för utväxlingsförhållanden vandrar genom Stern-Brocot-trädet för att hitta effektiva mekaniska reduktioner.",
    },
    {
      domain: "Kalendersystem",
      description:
        "Skottårsregler baserade på kedjebråk (persisk kalender, föreslagna gregorianska justeringar) härleds från Stern-Brocot-medianter.",
    },
    {
      domain: "Bildrendering",
      description:
        "Subpixelsampling och modern typsnittsrastrering använder medianter i Stern-Brocot-stil för att välja täckningsförhållanden per pixel.",
    },
  ],
  ulam: [
    {
      domain: "Ren talteori",
      description:
        "Att visualisera primtal via spiraler i Ulam-stil fortsätter att inspirera nya förmodanden om polynomiala primtalstätheter (Hardy-Littlewood, Sato-Tate).",
    },
    {
      domain: "Undervisning",
      description:
        "Standardutställning på matematikmuseer och introducerande utforskning i talteorikurser.",
    },
    {
      domain: "Generativ konst",
      description:
        "Verk härledda från Ulam-spiralen dyker upp i konstnärsutställningar (Roman Verostko, Tristan Perich).",
    },
  ],
  cardioid: [
    {
      domain: "Ljudteknik",
      description:
        "Njurmikrofoner (de som varje podcastare och radioarbetare använder) har fått sitt namn från det njurformade upptagningsmönstret: känsliga framåt, döva bakåt.",
    },
    {
      domain: "Antenndesign",
      description:
        "Vissa antenners riktverkan är njurformad; vanligt i marin VHF och radiogoniometri.",
    },
    {
      domain: "Arkitektur och belysning",
      description:
        "Njurformade reflektorer används i klassisk teaterbelysning (PAR-strålkastare) för att projicera asymmetriska ljuskäglor.",
    },
    {
      domain: "Mandelbrot-koppling",
      description:
        "Mandelbrotmängdens huvudlob är exakt en kardioid; att förstå formen belyser Mandelbrots bifurkationsdiagram.",
    },
  ],
  galton: [
    {
      domain: "Statistikundervisning",
      description:
        "Galtonbrädan är den kanoniska demonstrationen av centrala gränsvärdessatsen, närvarande på nästan alla vetenskapsmuseer (Deutsches Museum, Boston Museum of Science, MOSS Toronto).",
    },
    {
      domain: "Quincunx inom genetik",
      description:
        "Galton byggde den ursprungliga brädan för att göra ärftlighetsstatistik synlig för viktoriansk publik; den la grunden för biometri och statistisk genetik.",
    },
    {
      domain: "Plinko och speldesign",
      description:
        "Galtonbrädor inspirerade tv-spelet Plinko och moderna mobilspel inom pachinko och slots, både fysiska och digitala.",
    },
    {
      domain: "Toleransanalys i tillverkning",
      description:
        "Statistiska toleransstackberäkningar inom maskinteknik åberopar direkt centrala gränsvärdessatsens logik, visualiserad av Galtons bräda.",
    },
  ],
  magpendulum: [
    {
      domain: "Kaosdemonstrationer",
      description:
        "Skrivbordsleksaken «trekassemagnetpendeln» är den populäraste fysiska demonstrationen av fraktala attraktionsbassänger och säljs av ThinkGeek, Nikola Labs och många science-gift-shoppar.",
    },
    {
      domain: "Forskning om magnetisk levitation",
      description:
        "Dynamiken hos permanentmagnetpendlar ligger bakom maglevtåg, magnetlager och magnetoreologiska dämpare.",
    },
    {
      domain: "Undervisning",
      description:
        "Standarddemo i icke-linjär dynamik på grundutbildning i fysik; används för att lära ut fasrum, dissipation och känslighet mot sluttillstånd.",
    },
  ],
  godel: [
    {
      domain: "Matematikens grundvalar",
      description:
        "Gödel satte stopp för Hilberts program att mekanisera matematiken; det omformade vad matematiker tror är bevisbart i princip.",
    },
    {
      domain: "Datavetenskap",
      description:
        "Tarskis odefinierbarhet av sanning, Turings stopproblem och Rices sats är direkta avkomlingar, närvarande i varje grundkurs i logik och beräkningsbarhet.",
    },
    {
      domain: "Sinnesfilosofi",
      description:
        "Penroses argument att människans sinne inte är rent algoritmiskt (The Emperor's New Mind, 1989) lutar sig tungt mot Gödel (kontroversiellt men inflytelserikt).",
    },
    {
      domain: "Verifierad mjukvara",
      description:
        "Moderna bevisassistenter (Coq, Lean, Isabelle) brottas dagligen med Gödels gränser; hela deras nytta ligger i att formalisera det som är bevisbart inom ett explicit system.",
    },
  ],
  halting: [
    {
      domain: "Kompilatorer och statisk analys",
      description:
        "Moderna statiska analysverktyg (Coverity, Infer, Rusts borrow checker) måste avstå från perfekt precision eftersom icke-triviala programegenskaper är oavgörbara: en direkt följd av stopproblemet (Rices sats).",
    },
    {
      domain: "Antivirus",
      description:
        "Varför inget antivirus fångar allt skadlig kod: att perfekt upptäcka fientliga program skulle lösa en variant av stopproblemet.",
    },
    {
      domain: "Datormoln",
      description:
        "Molnens autoskalrar kan aldrig garantera att «det här användarjobbet kommer att stoppa»; de tvingar fram timeouts eftersom att avgöra stopp är omöjligt.",
    },
    {
      domain: "Undervisning",
      description:
        "Den kanoniska introduktionen till oavgörbarhet i varje kurs i beräkningsteori på jorden.",
    },
  ],
  pvsnp: [
    {
      domain: "Kryptografi",
      description:
        "Om P = NP skulle RSA, AES, all blockkedje- och TLS-skyddad trafik vara knäckta över en natt: varje modern digital hemlighet hänger på att P ≠ NP gäller i praktiken.",
    },
    {
      domain: "Optimering",
      description:
        "Logistik (UPS-routning), chipdesign (place-and-route) och hyperparametersökning i maskininlärning förlitar sig på heuristiker mot NP-svåra problem eftersom exakta lösningar är ohanterliga.",
    },
    {
      domain: "AI och SAT-lösare",
      description:
        "Moderna SAT/SMT-lösare (Z3, MiniSat) löser rutinmässigt NP-svåra instanser med miljontals variabler tack vare smarta heuristiker, även om värstafallskomplexiteten är exponentiell.",
    },
    {
      domain: "Bioinformatik",
      description:
        "Proteinveckning, genommontering och fylogenetisk träduppbyggnad är alla NP-svåra, vilket driver fältet att uppfinna approximationsalgoritmer och AI-metoder (AlphaFold).",
    },
    {
      domain: "Öppet pris",
      description:
        "Ett av sju Clay Millennium-problem med ett pris på 1 000 000 dollar för bevis eller motbevis.",
    },
  ],
  rsa: [
    {
      domain: "TLS / HTTPS",
      description:
        "Varje hänglåsikon i webbläsaren använder i den inledande handskakningen antingen RSA eller dess släkting på elliptiska kurvor (ECDSA), miljarder gånger per sekund.",
    },
    {
      domain: "Digitala signaturer",
      description:
        "Apples App Store, Google Play och Microsoft Update signerar varje release med RSA-baserad offentlig nyckel-kryptografi; om det gick att förfalska skulle skadlig kod spridas fritt.",
    },
    {
      domain: "Bank och blockkedja",
      description:
        "SWIFT-meddelanden, chipkortstransaktioner och de flesta blockkedjeplånböcker bygger på antaganden om svårighet av faktorisering eller diskret logaritm som är ekvivalenta med RSA.",
    },
    {
      domain: "Id-handlingar",
      description:
        "Moderna pass (ICAO 9303) innehåller RSA-signerade biometriska data; gränskontrollen verifierar signaturen mot nationella CA.",
    },
    {
      domain: "Postkvantpanik",
      description:
        "Shors algoritm knäcker RSA på en tillräckligt stor kvantdator; NIST håller på att standardisera postkvant-efterträdare (Kyber, Dilithium).",
    },
  ],
  mobius: [
    {
      domain: "Industriella transportband",
      description:
        "Drivremmar i form av en Möbius-band slits jämnt på båda «sidorna» (det finns ju bara en!) och används i gamla tryckpressar, moderna inspelningsband och vissa VHS-bandsystem.",
    },
    {
      domain: "Maskinteknik",
      description:
        "Möbius-kugghjul och Möbius-formade motstånd har patenterats för att halvera slitage respektive induktans.",
    },
    {
      domain: "Topologiforskning",
      description:
        "Möbius-bandet är den enklaste icke-orienterbara ytan, ingången till ett vidsträckt fält som klassificerar alla ytor och som används inom kosmologi och strängteori.",
    },
    {
      domain: "Konst och arkitektur",
      description:
        "Max Bills Oändlig slinga, återvinningssymbolens triangel och arkitekter från Mexiko till Astana använder Möbius-topologi för slagkraftiga installationer.",
    },
    {
      domain: "Kemi",
      description:
        "Möbius-aromatiska molekyler (Heilbronner 1964; först syntetiserade 2003) har en halvvridning av π-elektronerna och uppvisar elektroniska egenskaper som ingen platt ring kan ha.",
    },
  ],
  eulerchar: [
    {
      domain: "Datorgrafik",
      description:
        "Meshvalidering (Blender, Maya) kontrollerar V−E+F mot förväntad χ för att upptäcka hål eller dubblerad geometri före 3D-utskrift.",
    },
    {
      domain: "Datatopologi",
      description:
        "Pipelines för persistent homologi använder Euler-karakteristik för att sammanfatta formen hos högdimensionella punktmoln, tillämpat inom genomik, sensornätverk och kosmologi.",
    },
    {
      domain: "Arkitektur",
      description:
        "Buckminster Fullers geodetiska kupoler (Spaceship Earth på Epcot, Biosphère i Montreal) är konstruerade så att V−E+F=2 tvingar fram exakt 12 femhörningar bland sexhörningarna.",
    },
    {
      domain: "Fotbollsdesign",
      description:
        "Den klassiska trunkerade ikosaederfotbollen har 12 femhörningar och 20 sexhörningar; Eulers formel förklarar varför det är exakt 12, inte färre.",
    },
    {
      domain: "Partikelfysik",
      description:
        "Atiyah-Singers indexsats, grundläggande för modern gaugeteori, generaliserar Eulers formel och knyter samman topologi och differentialekvationer.",
    },
  ],
  konigsberg: [
    {
      domain: "Grafteorins födelse",
      description:
        "Königsberg startade hela fältet: grafteori ligger idag bakom Googles PageRank, sociala nätverksanalys, chip-layout och ruttplanering.",
    },
    {
      domain: "DNA-sekvensering",
      description:
        "Eulervägsalgoritmer inspirerade av Königsberg är dragdjuren bakom modern genommontering (Pevzner och Tang, 2001; används i SPAdes, Velvet, megahit).",
    },
    {
      domain: "Ruttoptimering",
      description:
        "Brevbärare, sopbilar och snöplogar löser det kinesiska brevbärarproblemet, en direkt ättling till Königsbergs broar.",
    },
    {
      domain: "Turism",
      description:
        "Kaliningrad (dagens Königsberg) marknadsför broarna; turister försöker promenaden, även om bara fem av de ursprungliga sju överlevde andra världskriget.",
    },
  ],
  fourcolor: [
    {
      domain: "Kartdesign",
      description:
        "Kartografer och GIS-ingenjörer använder faktiskt fyrfärgningsalgoritmer för politiska kartor, landatlaser och vädervisualisering.",
    },
    {
      domain: "Mobilnät",
      description:
        "Frekvenstilldelning mellan mobilmaster avbildas på grafkoloering; fyrfärgsatsen är gränsfallet för vissa plana layouter.",
    },
    {
      domain: "Schemaläggning",
      description:
        "Universitetstentamensscheman, konferensrumsbokning och idrottsligor är alla grafkoloeringsproblem; plana varianter ärver fyrfärgsgränsen.",
    },
    {
      domain: "Datorverifierad matematik",
      description:
        "Tillsammans med Keplerförmodan var fyrfärgsatsen en milstolpe inom datorassisterad bevisföring: bevisassistentkulturen (Coq, Lean) spårar sin legitimitet hit.",
    },
  ],
  smallworld: [
    {
      domain: "Sociala nätverk",
      description:
        "LinkedIns funktion för «andragradskontakter», Twitters retweet-kaskader och Facebooks «personer du kanske känner» utnyttjar alla small-world-struktur för relevans.",
    },
    {
      domain: "Epidemimodeller",
      description:
        "Modellering av COVID-19-spridning, smittspårningsappar och vaccinationsstrategier använder small-world-nätverksmodeller för att förutsäga utbrottsdynamik.",
    },
    {
      domain: "Hjärnforskning",
      description:
        "fMRI-studier visar att människans konnektom är ett small-world-nätverk; small-world-koefficienten är idag en standardbiomarkör i forskning om Alzheimers och schizofreni.",
    },
    {
      domain: "Internetdirigering",
      description:
        "Internets graf över autonoma system har small-world-egenskaper; BGP och moderna CDN (Cloudflare, Fastly) utnyttjar de korta hop-avstånden.",
    },
    {
      domain: "Six Degrees of Kevin Bacon",
      description:
        "Filmleken från 1994 och webbplatsen för Bacon-talet är populärkulturella artefakter av small-world-teorin; matematiker tävlar om låga Erdős-tal.",
    },
  ],
  diffusion: [
    {
      domain: "Bildgenerering",
      description:
        "Stable Diffusion, Midjourney, DALL·E 3 och Imagen är alla latenta diffusionsmodeller. Skriv en prompt och modellen vandrar gaussiskt brus tillbaka till en bild som matchar texten.",
    },
    {
      domain: "Videogenerering",
      description:
        "Sora, Veo och Runway utvidgar samma diffusionsmatematik till tre dimensioner (höjd × bredd × tid) så att brusborttagaren lär sig rum-tid-konsistens utöver utseendet.",
    },
    {
      domain: "Läkemedels- och proteindesign",
      description:
        "RFdiffusion (Baker-laboratoriet) och Chroma genererar nya proteinryggar genom att brusrensa 3D-koordinater i stället för pixlar; publicerade kandidater har syntetiserats och visat sig vecka sig korrekt.",
    },
    {
      domain: "Ljud och tal",
      description:
        "AudioLDM, Riffusion och röstsyntes-linjen ElevenLabs/Vall-E använder 1D-diffusion över vågformer eller spektrogram för att generera musik och naturligt klingande röster ur text.",
    },
    {
      domain: "Fysik och termodynamik",
      description:
        "Framåtprocessen är bokstavligen Langevin-dynamik: brusschemat speglar ett system som relaxerar mot termisk jämvikt. Sohl-Dicksteins originalartikel från 2015 formulerades som icke-jämviktstermodynamik.",
    },
  ],
  riemann: [
    {
      domain: "Primtalssatsen",
      description:
        "Felledet i räkningen av primtal under N styrs av nollställena till ζ; Riemannhypotesen är ekvivalent med den skarpast möjliga skrankan på hur oregelbundet primtalen är fördelade.",
    },
    {
      domain: "Kryptografi",
      description:
        "RSA, elliptisk-kurva-kryptografi och hårdheten i faktorisering vilar på antaganden om primtalsfördelning; RH-ekvivalenta påståenden ger de bästa kända skrankorna för kryptografisk säkerhet.",
    },
    {
      domain: "Kvantkaos",
      description:
        "Statistiken över avstånden mellan zeta-nollställen sammanfaller med egenvärdesstatistiken hos stora slumpmässiga hermitiska matriser, samma matriser som modellerar energinivåer i tunga atomkärnor. Montgomery-Dyson-förmodan (1972) är en av matematikens mest överraskande broar.",
    },
    {
      domain: "Datorverifierad numerik",
      description:
        "De första 10^13 icke-triviala nollställena har beräknats ligga på den kritiska linjen (Xavier Gourdon, 2004 och senare). Inget motexempel till RH har någonsin hittats i någon verifikationskampanj.",
    },
    {
      domain: "Populärvetenskap och öppen-problem-prestige",
      description:
        "Riemann är det mest kända olösta problemet utanför Fermat: ett Clay Millennium-pris (1 M$), återkommande gestaltningar i fiktion (A Beautiful Mind, The Music of the Primes) och en stadig ström av «bevis» som inte överlever peer review.",
    },
  ],
  backprop: [
    {
      domain: "Djupinlärning",
      description:
        "Varje modernt neuralt nätverk (bildklassificerare, språkmodell, rekommenderare) tränas med backpropagation. PyTorch och JAX implementerar den som sin differentieringskärna (autograd).",
    },
    {
      domain: "Datorseende",
      description:
        "Faltningsnätverk för medicinsk bildbehandling, självkörande fordon och biometrisk identifiering lär sig sina filterkärnor direkt från märkt data med backprop; gradienter flödar baklänges genom faltningar och pooling.",
    },
    {
      domain: "Språkmodeller",
      description:
        "GPT, Claude, Llama och varje transformer tränas genom att backpropagera korsentropiförlust genom biljoner parametrar. Den enda algoritmen som skalar från en neuron till en biljon.",
    },
    {
      domain: "Robotik & reglering",
      description:
        "Policy-gradient-metoder i förstärkningsinlärning använder backprop för att uppdatera neurala styrenheter från belöningssignaler; moderna tvåbenta gående och fingerfärdiga manipulationsrobotar använder den.",
    },
    {
      domain: "Inversa problem i naturvetenskap",
      description:
        "Fysiker inverterar experiment genom att bygga den framåtriktade modellen i PyTorch/JAX och backpropagera igenom, något som används i proteindesign (AlphaFold), differentierbar rendering och gradientbaserad experimentdesign.",
    },
  ],
};
