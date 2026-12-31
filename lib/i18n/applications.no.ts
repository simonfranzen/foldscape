import type { TopicApplications } from "../topicApplications";

export const applications: TopicApplications = {
  sat: [
    {
      domain: "Maskinvare- og brikkeverifisering",
      description:
        "Før en brikke produseres, kompileres ekvivalens- og egenskapssjekker til SAT/SMT-instanser; Intel, AMD og Apple kjører dem millioner av ganger om dagen. En oversett feil på et maskesett til flere millioner dollar er katastrofal, så SAT-basert bounded model checking er nå standard i EDA.",
    },
    {
      domain: "Programvareverifisering og programanalyse",
      description:
        "Microsofts Z3 (en SMT-løser bygd på en SAT-kjerne) verifiserer drivere, finner sikkerhetsfeil og sjekker at kompilatoroptimaliseringer bevarer betydningen. SAT/SMT bærer symbolsk kjøring og store deler av moderne statisk analyse.",
    },
    {
      domain: "Planlegging, tidsplanlegging og konfigurasjon",
      description:
        "KI-planleggere, timeplanlegging og produktkonfiguratorer (hvilke biltilvalg er kompatible med hverandre?) koder vilkårene sine som boolske klausuler og gir dem til en SAT-løser, ofte raskere enn en skreddersydd algoritme.",
    },
    {
      domain: "Kryptoanalyse",
      description:
        "Å kode logikken i en chiffer som en KNF-formel lar en SAT-løser søke etter nøkler eller kollisjoner; SAT-angrep har analysert rundereduserte versjoner av hashfunksjoner og strømchiffer.",
    },
  ],
  mandelbrot: [
    {
      domain: "Generativ kunst og motion graphics",
      description:
        "Filmskapere og digitale kunstnere zoomer inn i Mandelbrotmengden for å lage bakgrunner til alt fra musikkvideoer til åpningssekvenser i Apples keynotes.",
    },
    {
      domain: "Fraktalantenner",
      description:
        "Mandelbrot-/Julia-formede kanter brukes i enkelte kompakte multibåndsantenner (for eksempel i tidlige Bluetooth-moduler) fordi den selvlike formen resonnerer over mange frekvenser.",
    },
    {
      domain: "Undervisning",
      description:
        "Standardeksempel i universitetsundervisning om kompleks dynamikk, deterministisk kaos og grensen mellom orden og kaos.",
    },
    {
      domain: "Analoger i naturen",
      description:
        "Kystlinjer, fjellrygger, bregneblad og brokkolibuketter viser den samme selvlike kantstrukturen: Det var akkurat Mandelbrots poeng med fraktal geometri.",
    },
  ],
  life: [
    {
      domain: "Informatikkundervisning",
      description:
        "Ethvert informatikkstudium, fra MIT 6.001 til gymnasklubber, bruker Conways Life for å lære bort emergens, cellulære automater og Turing-fullstendighet på en ettermiddag.",
    },
    {
      domain: "Generativ kunst",
      description:
        "Designere bruker Life og variantene (HighLife, Day & Night …) for å lage stadig skiftende visuelle uttrykk til musikkvideoer, installasjoner og skjermsparere.",
    },
    {
      domain: "Diskret biologisk modellering",
      description:
        "Demografi, byttedyr-rovdyrdynamikk og epidemispredning prototypes av og til på Life-lignende rutenett før man går videre til rikere agentbaserte modeller.",
    },
    {
      domain: "Maskinvarefikling",
      description:
        "FPGA- og mikrokontrollerprosjekter viser ofte Life på LED-matriser som «hello world» for parallell cellulær maskinvare.",
    },
  ],
  nand: [
    {
      domain: "Inni hver brikke",
      description:
        "Fra Apples M-serie til industrielle mikrokontrollere ætses det hvert minutt inn milliarder av NAND-porter i silisium. Mange digitale ASIC-er syntetiseres utelukkende med NAND.",
    },
    {
      domain: "Flashminne",
      description:
        "NAND-flashminne (USB-pinner, SSD-er, smarttelefoner) har fått navn og arkitektur fra NAND-porter ordnet i matriser av floating-gate-transistorer.",
    },
    {
      domain: "Maskinvarekurs",
      description:
        "Kurset nand2tetris bygger en komplett datamaskin med utgangspunkt i én eneste NAND-brikke og brukes ved over 100 universiteter.",
    },
    {
      domain: "Innebygd logikk",
      description:
        "Diskrete 74HC00-kretser med fire NAND-porter produseres fortsatt i dag for enkel glue logic, nivåtilpassere og oscillatorer på hobby-PCB-er.",
    },
  ],
  iota: [
    {
      domain: "Kombinatortolker",
      description:
        "Kompilatorer for funksjonelle språk (for eksempel Lazy K) oversetter lambdakalkylprogrammer til rene kombinatoruttrykk (i Iota-stil) under kodegenereringen.",
    },
    {
      domain: "Esoteriske språk",
      description:
        "Iota og søskenet Jot er minimalistiske programmeringsspråk som brukes til å studere den minst mulige Turing-fullstendige syntaksen.",
    },
    {
      domain: "Undervisning i lambdakalkyl",
      description:
        "Universiteter bruker Iota til å vise at én enkelt kombinator er nok, og dermed skille syntaks fra beregningskraft.",
    },
  ],
  rule110: [
    {
      domain: "Wolfram Physics Project",
      description:
        "Stephen Wolframs program for å finne universets underliggende regel henviser eksplisitt til Regel 110 som bevis på at svært små regler kan være universelt beregnende.",
    },
    {
      domain: "Undervisning i formell beregning",
      description:
        "Sitert i enhver moderne innføring i cellulære automater som det enkleste kjente universelle systemet: en Turing-maskin i tweet-format.",
    },
    {
      domain: "Prosedural teksturstøy",
      description:
        "Enkelte shader-biblioteker bruker Regel 110 (og 30) som en billig kilde til kompleks 1D-støy for stilisert generativ grafikk.",
    },
  ],
  logistic: [
    {
      domain: "Populasjonsbiologi",
      description:
        "Den kontinuerlige logistiske likningen modellerer strengt begrensede populasjoner av bakterier, gjær og til og med enkelte pattedyr; den diskrete avbildningen læres bort i ethvert kurs i kvantitativ økologi.",
    },
    {
      domain: "Epidemiologi",
      description:
        "Begrenset epidemivekst (med bæreevne = pool av mottakelige) følger logistiske kurver; de kumulative COVID-19-kurvene var et lærebokeksempel.",
    },
    {
      domain: "Maskinlæring",
      description:
        "Læringsratens skjemaer i dyp læring havner av og til i samme kaos via periodedobling når raten blir for stor; den logistiske avbildningen gir intuisjonen.",
    },
    {
      domain: "Nevrovitenskap",
      description:
        "Modeller for nevroners fyringsrate ved høye inngangsstrømmer bifurkerer akkurat som den logistiske avbildningen og forutsier oppstart av uregelmessig fyring.",
    },
    {
      domain: "Klima og vær",
      description:
        "Periodedobling i Feigenbaum-stil er reprodusert eksperimentelt i konveksjonsceller og viser den samme universelle veien til turbulens.",
    },
  ],
  lorenz: [
    {
      domain: "Værvarsling",
      description:
        "Operative værmeldere bruker ensemble-metoder fordi atmosfæren deler Lorenz' sensitivitet for startbetingelser: Forutsigbarheten kollapser etter omtrent 14 dager.",
    },
    {
      domain: "Klimamodellering",
      description:
        "Lorenz' artikkel fra 1963 grunnla moderne kaosteori og former hvordan vi leser grensene for forutsigbarhet i langsiktige klimasimuleringer.",
    },
    {
      domain: "Undervisning",
      description:
        "Ethvert bachelorkurs i dynamiske systemer visualiserer Lorenz-attraktoren som den kanoniske merkelige attraktoren.",
    },
    {
      domain: "Sikker kommunikasjon",
      description:
        "Kaosbaserte krypteringsmetoder har brukt synkronisering i Lorenz-stil for å skjule signaler: nisje, men reell (Cuomo og Oppenheim, 1993).",
    },
  ],
  fourier: [
    {
      domain: "MP3, AAC, Opus",
      description:
        "Alle moderne lydkodeker med tap transformerer korte lydvinduer til frekvensdomenet, kaster uhørbare komponenter og transformerer tilbake.",
    },
    {
      domain: "JPEG og HEIC",
      description:
        "Hver 8×8-piksels blokk i et JPEG-bilde lagres som koeffisienter til den diskrete cosinustransformen; derfor har JPEG-ringing horisontale og vertikale mønstre.",
    },
    {
      domain: "MR-skannere",
      description:
        "En MR-maskin måler bokstavelig talt Fourier-koeffisienter (k-rommet) av vevet ditt og transformerer dem tilbake til bildet du ser hos legen.",
    },
    {
      domain: "Wi-Fi, 5G, DSL",
      description:
        "Moderne trådløs og kabelbasert overføring bruker OFDM, som legger data på tusenvis av nøye plasserte sinusbærere: ren Fourier-ingeniørkunst.",
    },
    {
      domain: "Tale og ML",
      description:
        "Mel-spektrogram-egenskaper (Fourier-transformert lyd) er inngangen til nesten alle modeller for talegjenkjenning og taleassistenter.",
    },
  ],
  euler: [
    {
      domain: "Signalbehandling",
      description:
        "Enhver DSP-lærebok bruker e^{iωt} som kanonisk kompleks sinusbølge; FFT, Z-transform og filterdesign hviler alle på Eulers formel.",
    },
    {
      domain: "Kvantemekanikk",
      description:
        "Bølgefunksjoner er komplekse eksponensialer; fasefaktorene e^{iθ} bærer interferensmønstrene som gjør kvantemekanikken kvantemekanisk.",
    },
    {
      domain: "Vekselstrømsanalyse",
      description:
        "Elektroingeniører modellerer vekselspenninger og -strømmer som komplekse eksponensialer; impedansregning med fasorer er direkte anvendelse av Eulers formel.",
    },
    {
      domain: "Reguleringsteknikk",
      description:
        "Stabiliteten til tilbakekoblede systemer leses ut fra polenes plassering i det komplekse planet; Eulers formel er broen mellom tid og frekvens.",
    },
  ],
  banach: [
    {
      domain: "Undervisning i mengdeteori",
      description:
        "Banach-Tarski er lærebokeksemplet på hvorfor utvalgsaksiomet er kontroversielt, brukt i ethvert masterkurs i reell analyse.",
    },
    {
      domain: "Matematikkens grunnlag",
      description:
        "Det motiverte 1900-tallets arbeid med alternative mengdeteoretiske grunnlag (konstruktivisme, intuisjonisme) og påvirket datamaskinverifiserte bevis.",
    },
    {
      domain: "Matematikkens filosofi",
      description:
        "Hyppig påberopt i diskusjoner om matematisk realisme, betydningen av «uendelighet» og intuisjonens grenser.",
    },
  ],
  lsystem: [
    {
      domain: "Prosedurelle planter i spill og film",
      description:
        "Trær, bregner og gress i titler som Løvenes konge (1994), Avatar (2009) og utallige moderne spill genereres med L-systemer via SpeedTree og lignende mellomvare.",
    },
    {
      domain: "Arkitektur og CAD",
      description:
        "Generative arkitekturverktøy (Grasshopper for Rhino) bruker L-systemer for å la forgrenede strukturer, fasader og gatenett vokse fram.",
    },
    {
      domain: "Plantebiologisk forskning",
      description:
        "Plantebiologer tilpasser L-systemer til virkelige arter (for eksempel epletreets topologi) for å studere vekstdynamikk, lyskonkurranse og avlingsoptimering.",
    },
    {
      domain: "Musikkomposisjon",
      description:
        "Komponister kobler L-systemstrenger til MIDI-hendelser og lar temaer vokse algoritmisk, slik at de utvikler fraktal selvlikhet over tid.",
    },
  ],
  wang: [
    {
      domain: "Sanntidsgrafikk",
      description:
        "Wang-tile-sett brukes til å pakke ikke-repeterende teksturer (gress, murstein, sand) i svært små teksturatlas, viktig på enheter med begrenset minne, som mobil-GPU-er.",
    },
    {
      domain: "Prosedural leveldesign",
      description:
        "Spillmotorer (Houdini, egenutviklede roguelike-motorer) bruker Wang-fliser for å sette sammen store dungeon- og verdenskart fra små modulære byggeklosser uten synlige skjøter.",
    },
    {
      domain: "Materialer og kvasikrystaller",
      description:
        "Teorien om Wang-fliser overlapper delvis med kvasikrystallenes matematikk: Begge produserer aperiodiske, uendelige arrangementer.",
    },
  ],
  collatz: [
    {
      domain: "Åpent problem i ren matematikk",
      description:
        "Regnes blant de mest berømte åpne problemene i elementær tallteori; verifisert med datamaskin opp til 2,95×10²⁰ per 2024.",
    },
    {
      domain: "Distribuert databehandling",
      description:
        "Prosjektet BOINC / collatzconjecture.org crowdsourcer letingen etter et moteksempel ved hjelp av frivillig donert GPU-tid.",
    },
    {
      domain: "Pedagogikk",
      description:
        "Brukt i ungdomsskoledemonstrasjoner av «tall-triks» og i bachelor-forskningsprosjekter om heltallsfølger.",
    },
  ],
  doublependulum: [
    {
      domain: "Robotikk",
      description:
        "Robotarmer med to ledd er matematisk dobbeltpendler; å forstå deres ikke-lineære kobling er avgjørende for stabil styring av industrirobotter.",
    },
    {
      domain: "Biomekanikk",
      description:
        "Menneskets lemmer under gange, kast og gymnastiske bevegelser modelleres som multipendel-systemer i forskning på rehabilitering og proteser.",
    },
    {
      domain: "Vitenskapsmuseer",
      description:
        "Dobbeltpendel-installasjoner på museer (for eksempel Exploratorium, Deutsches Museum) viser sommerfugleffekten fysisk for publikum.",
    },
    {
      domain: "Akrobatikk og rigging",
      description:
        "Cirque du Soleil og teaterriggere må forstå pendel-på-pendel-dynamikk for trygge koreografier i trapes og luftakrobatikk.",
    },
  ],
  bzr: [
    {
      domain: "Hjerterytmeforstyrrelser",
      description:
        "Spiralbølgemønstre svært like BZR-spiralene observeres på hjertets overflate ved flimmer, sentralt for forskning på og design av defibrillatorer.",
    },
    {
      domain: "Nevrovitenskap",
      description:
        "Kortikal spredende depolarisering (en bølge av nevral depolarisering knyttet til migrene) modelleres som et BZR-lignende eksiterbart medium.",
    },
    {
      domain: "Kjemiundervisning",
      description:
        "BZR er den mest slående demonstrasjonen av «levende kjemi» en kjemilærer på videregående kan vise: synlig oscillasjon i en kolbe.",
    },
    {
      domain: "Nobelprisbelønt teori",
      description:
        "Ilya Prigogine fikk Nobelprisen i 1977 for teorien om dissipative strukturer, forankret i systemer som BZR.",
    },
  ],
  turingpattern: [
    {
      domain: "Utviklingsbiologi",
      description:
        "Striper hos sebrafisk, avstand mellom hårfollikler hos mus, dannelse av fingeravtrykk og fingermønster i virveldyrembryoer er alle målt til å følge Turing-dynamikk.",
    },
    {
      domain: "Plantefyllotaksi",
      description:
        "Spiralarrangementene i solsikkefrø, kongleskjell og ananasskjell oppstår fra reaksjon-diffusjon pluss den gylne vinkel: Turing-kjemi på en voksende flate.",
    },
    {
      domain: "Generativ kunst og grafikk",
      description:
        "Reaksjon-diffusjonsmønstre brukes bredt som prosedural teksturstøy (hud, bark, korall) i 3D-verktøy som Substance Designer og Houdini.",
    },
    {
      domain: "Legemiddelfrigjøring og materialer",
      description:
        "Selvorganiserende mikrostrukturer i polymermembraner og legemiddelfrigjørende belegg konstrueres ut fra instabiliteter av Turing-typen.",
    },
  ],
  sierpinski: [
    {
      domain: "Fraktalantenner",
      description:
        "Antenner med Sierpiński-trekant er kommersielle produkter: Mobiltelefoner, Wi-Fi-rutere og GPS-enheter bruker multibånds fraktal-patcher som resonnerer på mange frekvenser på liten plass.",
    },
    {
      domain: "Varmevekslere",
      description:
        "Forgrenede kanaler i Sierpiński-stil dukker opp i printede kjøleplater for høyeffekts-LED-er og brikkekjøling, der de maksimerer overflaten.",
    },
    {
      domain: "Kompresjon og grafikk",
      description:
        "Iterated Function Systems (IFS i Sierpiński-stil) ligger bak fraktal bildekompresjonsalgoritmer, fremdeles i bruk i nisjekodere for luftbilder.",
    },
    {
      domain: "Nettverk",
      description:
        "Hierarkisk IP-ruting og tre-topologier arver fraktale skaleringsegenskaper i Sierpiński-stil for lastbalansering.",
    },
  ],
  chaosgame: [
    {
      domain: "Bioinformatikk",
      description:
        "Chaos Game Representation (CGR) er en standardmåte å visualisere DNA-sekvenser på: Hvert nukleotid styrer et punkt mot ett av fire hjørner i et kvadrat, og artene klumper seg i gjenkjennelige fraktale signaturer.",
    },
    {
      domain: "Fraktal kompresjon",
      description:
        "Barnsleys fraktale bildekompresjon koder bilder som et lite sett av kontraherende avbildninger som gjenskapes via kaosspillet.",
    },
    {
      domain: "Prosedural teksturering",
      description:
        "Utdata fra kaosspillet (varianter av Barnsleys bregne) brukes bredt til prosedural vegetasjon og stiliserte penselstrøk.",
    },
  ],
  penrose: [
    {
      domain: "Kvasikrystaller",
      description:
        "Dan Shechtmans oppdagelse av metalliske kvasikrystaller i 1982 (Nobelpris 2011) ble forstått gjennom Penrose-mosaikker: Den samme femfoldige matematikken styrer begge.",
    },
    {
      domain: "Arkitektur",
      description:
        "Fasaden til Storey Hall i Melbourne og flere matematisk-islamske mønstre i Topkapı-palasset bruker aperiodisk geometri i Penrose-stil.",
    },
    {
      domain: "Materialvitenskap",
      description:
        "Kvasikrystallinske belegg (for eksempel på Sjøbo nonstick-panner) er kommersielle i dag og utnytter atomarrangementer i Penrose-mosaikkens stil.",
    },
    {
      domain: "Kryptografi",
      description:
        "Nylig foreslåtte pseudotilfeldige tallgeneratorer bruker sekvenser fra aperiodiske mosaikker for lavdiskrepant sampling.",
    },
  ],
  apollonian: [
    {
      domain: "Granulær pakking",
      description:
        "Hvordan sand, grus og farmasøytiske pulvere fyller beholdere modelleres med apolloniske kulepakninger, viktig for betong, tabletter og pulvermetallurgi.",
    },
    {
      domain: "Tallteori",
      description:
        "Heltallige apolloniske pakninger studeres av analytisk tallteori: Arbeider av Sarnak, Bourgain og Kontorovich har gitt nye resultater om primtallskrumninger.",
    },
    {
      domain: "Skum- og emulsjonsfysikk",
      description:
        "Skumstrukturer (ølskum, matemulsjoner, lungealveoler) arver under dannelsen pakningsvilkår i apolloniansk stil.",
    },
    {
      domain: "Grafisk design",
      description:
        "Logoer, plakater og tatoveringsdesign bruker apolloniske gaskets for slagkraftig radiell geometri.",
    },
  ],
  phi: [
    {
      domain: "Plantefyllotaksi",
      description:
        "Solsikkens frøspiraler, kongleskjell og bladplasseringen hos de fleste planter konvergerer mot den gylne vinkel, verifisert hos tusenvis av arter.",
    },
    {
      domain: "Kjedebrøker",
      description:
        "φ har den enkleste kjedebrøksutviklingen [1;1,1,…], noe som gjør det til det «mest irrasjonale» tallet, et nøkkelbegrep for KAM-teorien i klassisk mekanikk.",
    },
    {
      domain: "Kvasikrystaller og Penrose",
      description:
        "Forholdet mellom sidelengder i Penrose-mosaikker (og inflasjonsfaktoren) er nøyaktig φ; det samme forholdet dukker opp i virkelige kvasikrystaller oppdaget i naturen i 2009.",
    },
    {
      domain: "Tallteori",
      description:
        "Fibonacci-tallene ligger til grunn for Zeckendorfs teorem og effektive heltallsrepresentasjoner brukt i enkelte kompresjons- og datastrukturalgoritmer.",
    },
    {
      domain: "Ærlig skepsis",
      description:
        "Påstander om at φ skulle finnes i Parthenon, Mona Lisa, nautilusskallet eller menneskekroppens proporsjoner er stort sett myter, avlivet blant andre av George Markowsky (1992).",
    },
  ],
  buffon: [
    {
      domain: "Monte Carlo-integrasjon",
      description:
        "Buffons nål er det historiske frøet til Monte Carlo-metodene, i dag i bruk overalt, fra finansiell prising (Black-Scholes) til partikkelfysisksimulering (Geant4) og rendering (path tracing).",
    },
    {
      domain: "Fysikksimulering",
      description:
        "Tilfeldig sampling av høydimensjonale integraler i gitter-QCD, kjerneteknikk og reaktordesign utvider Buffons logikk til millioner av dimensjoner.",
    },
    {
      domain: "Datagrafikk",
      description:
        "Stratifisert sampling av lysstråler i moderne path tracere (Pixar, Cycles, Unreal Lumen) stammer i rett linje fra Buffons nål.",
    },
    {
      domain: "Statistikkundervisning",
      description:
        "Standard innledende demonstrasjon i sannsynlighet; fortsatt utført på bachelorlaboratorier i statistikk verden over.",
    },
  ],
  hilberthotel: [
    {
      domain: "Mengdeteori og undervisning",
      description:
        "Den kanoniske analogien for å forstå kardinalaritmetikk og forskjellen mellom tellbare og overtellbare uendeligheter.",
    },
    {
      domain: "Programmering med uendelige strukturer",
      description:
        "Late uendelige lister i Haskell, generatorer i Python og strømmer i Scala speiler omdisponeringene i Hilberts hotell på den tellbare uendeligheten.",
    },
    {
      domain: "Populærvitenskapelig formidling",
      description:
        "TED-Ed-video, Vsauce, PBS Infinite Series: den mest delte moderne forklaringen på uendelighet.",
    },
  ],
  gabrielshorn: [
    {
      domain: "Kalkulusundervisning",
      description:
        "Standardeksempelet i tidlig kalkulus på et kontraintuitivt uegentlig integral, til stede i enhver lærebok i kalkulus på andre året.",
    },
    {
      domain: "Matematikkens filosofi",
      description:
        "Sitert i debatter om betydningen av geometriske paradokser og fysisk intuisjons grenser, et grunnleggende tankeeksperiment.",
    },
    {
      domain: "Mikrofluidikk",
      description:
        "Virkelige analoger med kapillærdrevet strømning i stadig smalere kanaler (mikrofluidiske enheter) møter de grensetilfellene Gabriels horn formaliserer.",
    },
  ],
  cantor: [
    {
      domain: "Beregnbarhetsteori",
      description:
        "Cantors diagonal gir direkte Turings bevis for stoppeproblemet og Gödels ufullstendighetsteoremer, bærebjelker i teoretisk informatikk.",
    },
    {
      domain: "Teori for programmeringsspråk",
      description:
        "Brukes til å vise at det ikke finnes noe «universelt» typesystem som avgjør typesjekking for alle programmer (Rices teorem).",
    },
    {
      domain: "Kryptografi og kompleksitet",
      description:
        "Diagonaliseringsargumenter ligger bak moderne resultater i kompleksitetsteori: separasjoner mellom P, NP, EXP.",
    },
    {
      domain: "Matematikkens filosofi",
      description:
        "Cantors argument snudde aristoteliske og kantianske oppfatninger av uendelighet på hodet og formet 1900-tallets logikk og analytiske filosofi.",
    },
  ],
  boids: [
    {
      domain: "Visuelle effekter på film",
      description:
        "Batmans Tilbakekomst (flaggermussvermen i 1992), Løvenes konge (gnu-stampeden i 1994) og utallige moderne filmer bruker Boids, som regel via Massive eller Houdini.",
    },
    {
      domain: "Dronesvermer",
      description:
        "Intels rekordsettende droneshows (OL i Pyeongchang 2018, OL i Paris 2024) bruker regler avledet fra Boids i svært stor skala.",
    },
    {
      domain: "Folkemengdesimulering",
      description:
        "Arkitektkontorer simulerer arena-evakueringer og kjøpesenter-strømninger med Boids-lignende agenter, i bruk i arenaplanlegging siden 2000-tallet.",
    },
    {
      domain: "Robotsvermer",
      description:
        "Forskningslaboratorier bruker Boids-lignende regler for autonome robotsvermer i søk-og-redning og landbruksovervåking.",
    },
    {
      domain: "Virkelig natur",
      description:
        "Empiriske studier av stærsvermer (Cavagna m.fl., 2010), fiskestimer og pattedyrflokker bekrefter regler svært nær de opprinnelige Boids.",
    },
  ],
  aizawa: [
    {
      domain: "Forskning på dynamiske systemer",
      description:
        "Aizawa tilhører en familie av tredimensjonale merkelige attraktorer som brukes til å teste numeriske integratorer, visualiseringsalgoritmer og kaosdeteksjonsmetoder.",
    },
    {
      domain: "Matematisk kunst",
      description:
        "Generative kunstnere rendrer Aizawa-, Thomas- og Halvorsen-attraktorer som plottinger, trykk og animasjoner som selges på Etsy og kunstmesser.",
    },
    {
      domain: "Undervisning",
      description:
        "Brukes stadig oftere ved siden av Lorenz i mastergradskurs i dynamiske systemer for å vise et bredere mangfold av kaotiske former.",
    },
  ],
  dla: [
    {
      domain: "Elektrokjemi",
      description:
        "Avsetninger av sink, kobber og andre metaller dyrket i elektrolyseceller danner dendritter av DLA-typen, direkte relevant for galvanisering, batteridesign (litiumdendritter) og korrosjon.",
    },
    {
      domain: "Krystallvekst",
      description:
        "Dannelsen av snøfnugg, frost på vinduer og mineraldendritter i fjell: Alle viser DLA-skaleringslover.",
    },
    {
      domain: "Biologi",
      description:
        "Frontene til bakteriekolonier på agarskåler, nevrale vekstkjegler og kanten på enkelte svulster følger DLA-lignende regler.",
    },
    {
      domain: "Lynfysikk",
      description:
        "Forgreningen av lyn og mønstre for dielektrisk gjennomslag modelleres godt av DLA.",
    },
  ],
  langton: [
    {
      domain: "Kunstig liv",
      description:
        "Langtons maur er et grunnleggende eksempel innen feltet kunstig liv som han var med på å grunnlegge ved Santa Fe Institute.",
    },
    {
      domain: "Teoretisk informatikk",
      description:
        "Brukes som et minimalt eksempel på universell beregning i todimensjonale Turing-maskiner; siteres fortsatt i grunnleggende artikler om kompleksitet.",
    },
    {
      domain: "Undervisning",
      description:
        "Et yndet introduksjonseksempel i kurs om cellulære automater: «Motorvei»-fasen er et av de mest tilgjengelige emergente fenomenene i informatikken.",
    },
  ],
  pascalmod: [
    {
      domain: "Tallteori",
      description:
        "Lucas' teorem (1878) driver direkte effektive algoritmer for binomialkoeffisienter modulo primtall, brukt i kryptografi, ordkombinatorikk og konkurranseprogrammering.",
    },
    {
      domain: "Kodingsteori",
      description:
        "Reed-Muller- og BCH-feilrettende koder hviler på maskineriet rundt binomialkoeffisienter modulo p; de finnes i QR-koder, dypromsondesendinger (Mariner 9, Voyager) og digital-TV DVB-T.",
    },
    {
      domain: "Billedkunst",
      description:
        "Pascal mod 2 er den algebraiske kilden til Sierpiński-trekanten, som selges som plakat, veves inn i tepper og vises i galleriinstallasjoner.",
    },
  ],
  sternbrocot: [
    {
      domain: "Datamusikk og stemming",
      description:
        "Mikrotonale komponister bruker Stern-Brocot for å finne liksvevende tilnærminger til rene intervaller, sentralt for xenharmonisk musikk.",
    },
    {
      domain: "Tannhjulsdesign i robotikk",
      description:
        "Søk etter beste rasjonale tilnærminger for utvekslingsforhold vandrer gjennom Stern-Brocot-treet for å finne effektive mekaniske reduksjoner.",
    },
    {
      domain: "Kalendersystemer",
      description:
        "Skuddårsregler basert på kjedebrøker (persisk kalender, foreslåtte gregorianske justeringer) utledes fra Stern-Brocot-medianer.",
    },
    {
      domain: "Bilderendering",
      description:
        "Subpiksel-sampling og moderne fontrasterisering bruker medianer i Stern-Brocot-stil for å velge pikseldekningsforhold.",
    },
  ],
  ulam: [
    {
      domain: "Ren tallteori",
      description:
        "Å visualisere primtall via spiraler i Ulam-stil fortsetter å inspirere nye formodninger om polynomiske primtallstettheter (Hardy-Littlewood, Sato-Tate).",
    },
    {
      domain: "Undervisning",
      description:
        "Standardutstilling på matematikkmuseer og en innledende utforskning i tallteorikurs.",
    },
    {
      domain: "Generativ kunst",
      description:
        "Verk avledet av Ulam-spiralen dukker opp i kunstnerutstillinger (Roman Verostko, Tristan Perich).",
    },
  ],
  cardioid: [
    {
      domain: "Lydteknikk",
      description:
        "Nyremikrofoner (de som enhver podkaster og kringkaster bruker) har fått navnet sitt fra det nyreformede opptaksmønsteret: følsomme foran og døve bak.",
    },
    {
      domain: "Antennedesign",
      description:
        "Enkelte antenners direktivitetsmønstre er nyreformede; vanlige i marine VHF og radiogoniometriutstyr.",
    },
    {
      domain: "Arkitektur og belysning",
      description:
        "Nyreformede reflektorer brukes i klassisk teaterbelysning (PAR-kannene) for å projisere asymmetriske lyskjegler.",
    },
    {
      domain: "Kobling til Mandelbrot",
      description:
        "Hovedløkken i Mandelbrotmengden er nøyaktig en kardioide; å forstå formen belyser Mandelbrots bifurkasjonsdiagram.",
    },
  ],
  galton: [
    {
      domain: "Statistikkundervisning",
      description:
        "Galton-brettet er den kanoniske demonstrasjonen av den sentrale grensesetningen, til stede på nesten alle vitenskapsmuseer (Deutsches Museum, Boston Museum of Science, MOSS Toronto).",
    },
    {
      domain: "Quincunx i genetikk",
      description:
        "Galton bygde det opprinnelige brettet for å gjøre arvelighetsstatistikk synlig for viktoriansk publikum; det la grunnlaget for biometri og statistisk genetikk.",
    },
    {
      domain: "Plinko og spilldesign",
      description:
        "Galton-brettene inspirerte TV-spillet Plinko og moderne mobile pachinko- og spilleautomatspill, både fysisk og digitalt.",
    },
    {
      domain: "Toleranseanalyse i produksjon",
      description:
        "Statistiske toleransekjedeberegninger i maskinteknikk påberoper seg direkte logikken til den sentrale grensesetningen som Galton-brettet visualiserer.",
    },
  ],
  magpendulum: [
    {
      domain: "Kaosdemonstrasjoner",
      description:
        "Skrivebordsleken «tremagnetpendel» er den mest populære fysiske demonstrasjonen av fraktale tiltrekningsbasseng og selges av ThinkGeek, Nikola Labs og en mengde gavebutikker for vitenskap.",
    },
    {
      domain: "Forskning på magnetisk levitasjon",
      description:
        "Dynamikken til permanentmagnetpendler ligger bak maglev-tog, magnetlagre og magnetoreologiske dempere.",
    },
    {
      domain: "Undervisning",
      description:
        "Standarddemo i ikke-lineær dynamikk på bachelor i fysikk; brukes for å undervise i faserom, dissipasjon og følsomhet for slutt-tilstand.",
    },
  ],
  godel: [
    {
      domain: "Matematikkens grunnlag",
      description:
        "Gödel avsluttet Hilberts program for å mekanisere matematikken; han endret hva matematikkmiljøet anser som prinsipielt bevisbart.",
    },
    {
      domain: "Informatikk",
      description:
        "Tarskis udefinerbarhet av sannhet, Turings stoppeproblem og Rices teorem er direkte etterkommere, til stede i ethvert bachelorkurs i logikk og beregnbarhet.",
    },
    {
      domain: "Bevissthetsfilosofi",
      description:
        "Penroses argument om at menneskesinnet ikke er rent algoritmisk (The Emperor's New Mind, 1989) hviler sterkt på Gödel (kontroversielt, men innflytelsesrikt).",
    },
    {
      domain: "Verifisert programvare",
      description:
        "Moderne bevisassistenter (Coq, Lean, Isabelle) møter Gödels grenser daglig; hele nytten deres ligger i å formalisere det som er bevisbart innenfor et eksplisitt system.",
    },
  ],
  halting: [
    {
      domain: "Kompilatorer og statisk analyse",
      description:
        "Moderne statiske analyseverktøy (Coverity, Infer, Rusts borrow checker) må gi avkall på perfekt presisjon fordi ikke-trivielle programegenskaper er uavgjørbare: en direkte følge av stoppeproblemet (Rices teorem).",
    },
    {
      domain: "Antivirus",
      description:
        "Hvorfor ingen antivirus fanger all skadelig kode: Å oppdage fiendtlige programmer perfekt ville løse en variant av stoppeproblemet.",
    },
    {
      domain: "Skytjenester for beregning",
      description:
        "Skyens autoskalerere kan aldri garantere at «denne brukerjobben stopper»; de tvinger gjennom tidsavbrudd fordi det å avgjøre stopp er umulig.",
    },
    {
      domain: "Undervisning",
      description:
        "Den kanoniske introduksjonen til uavgjørbarhet i ethvert kurs i beregningsteori på kloden.",
    },
  ],
  pvsnp: [
    {
      domain: "Kryptografi",
      description:
        "Hvis P = NP, ville RSA, AES, all blokkjede- og TLS-beskyttet trafikk være knekt over natten: Enhver moderne digital hemmelighet hviler på at P ≠ NP i praksis.",
    },
    {
      domain: "Optimering",
      description:
        "Logistikk (UPS-ruting), brikkedesign (place-and-route) og hyperparametersøk i maskinlæring angriper NP-vanskelige problemer heuristisk fordi eksakte løsninger er uoverkommelige.",
    },
    {
      domain: "KI og SAT-løsere",
      description:
        "Moderne SAT/SMT-løsere (Z3, MiniSat) løser rutinemessig NP-vanskelige instanser med millioner av variabler takket være smarte heuristikker, selv om verstefallskompleksiteten er eksponentiell.",
    },
    {
      domain: "Bioinformatikk",
      description:
        "Proteinfolding, genommontering og rekonstruksjon av fylogenetiske trær er alle NP-vanskelige, noe som driver feltet til å oppfinne approksimasjonsalgoritmer og KI-metoder (AlphaFold).",
    },
    {
      domain: "Åpen premie",
      description:
        "Ett av sju Clay Millennium-problemer, med en premie på 1 000 000 dollar for bevis eller motbevis.",
    },
  ],
  rsa: [
    {
      domain: "TLS / HTTPS",
      description:
        "Hvert hengelåsikon i nettleseren bruker i den innledende håndtrykksfasen enten RSA eller dens fetter på elliptiske kurver (ECDSA), milliarder av ganger per sekund.",
    },
    {
      domain: "Digitale signaturer",
      description:
        "Apples App Store, Google Play og Microsoft Update signerer hver utgivelse med offentlig nøkkel-kryptografi i RSA-stil; om dette lot seg forfalske, ville skadelig kode spre seg uhindret.",
    },
    {
      domain: "Bank og blokkjede",
      description:
        "SWIFT-meldinger, chipkort-transaksjoner og de fleste blokkjedelommebøker hviler på antakelser om vanskelighet av faktorisering eller diskret logaritme, ekvivalente med RSA.",
    },
    {
      domain: "ID-dokumenter",
      description:
        "Moderne pass (ICAO 9303) inneholder RSA-signerte biometriske data; grensekontrollen verifiserer signaturen mot nasjonale CA-er.",
    },
    {
      domain: "Postkvantepanikk",
      description:
        "Shors algoritme knekker RSA på en tilstrekkelig stor kvantedatamaskin; NIST er i ferd med å standardisere postkvante-etterfølgere (Kyber, Dilithium).",
    },
  ],
  mobius: [
    {
      domain: "Industrielle transportbånd",
      description:
        "Drivremmer formet som et Möbius-bånd slites jevnt på begge «sidene» (det er bare én!), brukt i gamle trykkpresser, moderne opptaksbånd og enkelte VHS-bånsystemer.",
    },
    {
      domain: "Maskinteknikk",
      description:
        "Möbius-tannhjul og Möbius-formede motstander er patentert for å halvere henholdsvis slitasje og induktans.",
    },
    {
      domain: "Topologiforskning",
      description:
        "Möbius-båndet er den enkleste ikke-orienterbare flaten, inngangen til et vidstrakt felt som klassifiserer alle flater og som brukes i kosmologi og strengteori.",
    },
    {
      domain: "Kunst og arkitektur",
      description:
        "Max Bills Endeløse bånd, trekanten i resirkuleringssymbolet og arkitekter fra Mexico til Astana bruker Möbius-topologi til slagkraftige installasjoner.",
    },
    {
      domain: "Kjemi",
      description:
        "Möbius-aromatiske molekyler (Heilbronner 1964; først syntetisert i 2003) har en halv vridning av π-elektronene og viser elektroniske egenskaper ingen plan ring kan ha.",
    },
  ],
  eulerchar: [
    {
      domain: "Datagrafikk",
      description:
        "Mesh-validering (Blender, Maya) sjekker V−E+F mot forventet χ for å oppdage hull eller duplisert geometri før 3D-utskrift.",
    },
    {
      domain: "Datatopologi",
      description:
        "Pipelinene for persistent homologi bruker Euler-karakteristikker for å oppsummere formen til høydimensjonale punktskyer, brukt i genomikk, sensornettverk og kosmologi.",
    },
    {
      domain: "Arkitektur",
      description:
        "Buckminster Fullers geodetiske kupler (Spaceship Earth på Epcot, Biosphère i Montreal) er konstruert slik at V−E+F=2 tvinger fram nøyaktig 12 femkanter blant sekskantene.",
    },
    {
      domain: "Fotballdesign",
      description:
        "Den klassiske trunkerte ikosaeder-fotballen har 12 femkanter og 20 sekskanter; Eulers formel forklarer hvorfor det er nøyaktig 12, ikke færre.",
    },
    {
      domain: "Partikkelfysikk",
      description:
        "Atiyah-Singers indeksteorem, grunnleggende for moderne gaugeteori, generaliserer Eulers formel og knytter topologi til differensiallikninger.",
    },
  ],
  konigsberg: [
    {
      domain: "Grafteoriens fødsel",
      description:
        "Königsberg satte hele feltet i gang: Grafteori ligger i dag bak Googles PageRank, sosial nettverksanalyse, brikkelayout og ruteplanlegging.",
    },
    {
      domain: "DNA-sekvensering",
      description:
        "Eulervei-algoritmer inspirert av Königsberg er trekkdyrene bak moderne genommontering (Pevzner og Tang, 2001; brukt i SPAdes, Velvet, megahit).",
    },
    {
      domain: "Ruteoptimering",
      description:
        "Postbud, søppelbiler og brøytebiler løser det kinesiske postbudproblemet, en direkte etterkommer av broene i Königsberg.",
    },
    {
      domain: "Turisme",
      description:
        "Kaliningrad (dagens Königsberg) markedsfører broene; turister forsøker spaserturen selv om bare fem av de opprinnelige sju overlevde andre verdenskrig.",
    },
  ],
  fourcolor: [
    {
      domain: "Kartdesign",
      description:
        "Kartografer og GIS-ingeniører bruker faktisk firefargingsalgoritmer på politiske kart, atlas over land og værvisualisering.",
    },
    {
      domain: "Mobilnett",
      description:
        "Frekvenstildeling mellom mobilmaster reduseres til grafkoloring; firefarge-teoremet er grensetilfellet for visse plane oppsett.",
    },
    {
      domain: "Planlegging",
      description:
        "Universitetenes eksamensplaner, konferanseromsbestilling og idrettsligaer er alle grafkoloringsproblemer; plane varianter arver firefargegrensen.",
    },
    {
      domain: "Datamaskinverifisert matematikk",
      description:
        "Sammen med Keplers formodning var firefarge-teoremet en milepæl innen datamaskinassistert bevisførsel: Bevisassistentmiljøet (Coq, Lean) sporer sin legitimitet hit.",
    },
  ],
  smallworld: [
    {
      domain: "Sosiale nettverk",
      description:
        "LinkedIns funksjon for «annengradskontakter», Twitters retweet-kaskader og Facebooks «folk du kanskje kjenner» utnytter alle small-world-struktur for relevans.",
    },
    {
      domain: "Epidemimodeller",
      description:
        "Modellering av COVID-19-spredning, smittesporingsapper og vaksinasjonsstrategier bruker small-world-nettverksmodeller for å forutsi utbruddsdynamikk.",
    },
    {
      domain: "Hjerneforskning",
      description:
        "fMRI-studier viser at det menneskelige konnektomet er et small-world-nettverk; small-world-koeffisienten er i dag en standard biomarkør i forskning på Alzheimers og schizofreni.",
    },
    {
      domain: "Internett-ruting",
      description:
        "Internetts graf over autonome systemer har small-world-egenskaper; BGP og moderne CDN-er (Cloudflare, Fastly) utnytter de korte hop-avstandene.",
    },
    {
      domain: "Six Degrees of Kevin Bacon",
      description:
        "Filmleken fra 1994 og nettstedet for Bacon-tall er populærkulturelle avtrykk av small-world-teorien; matematikere konkurrerer om lave Erdős-tall.",
    },
  ],
  diffusion: [
    {
      domain: "Bildegenerering",
      description:
        "Stable Diffusion, Midjourney, DALL·E 3 og Imagen er alle latente diffusjonsmodeller. Skriv en prompt og modellen vandrer gaussisk støy tilbake til et bilde som passer teksten.",
    },
    {
      domain: "Videogenerering",
      description:
        "Sora, Veo og Runway utvider den samme diffusjonsmatematikken til tre dimensjoner (høyde × bredde × tid) slik at støyfjerneren lærer rom-tid-konsistens i tillegg til utseende.",
    },
    {
      domain: "Legemiddel- og proteindesign",
      description:
        "RFdiffusion (Baker-laboratoriet) og Chroma genererer nye proteinrygger ved å støyfjerne 3D-koordinater i stedet for piksler; publiserte kandidater har blitt syntetisert og folder seg korrekt.",
    },
    {
      domain: "Lyd og tale",
      description:
        "AudioLDM, Riffusion og talesyntese-linjen ElevenLabs/Vall-E bruker 1D-diffusjon over bølgeformer eller spektrogrammer for å generere musikk og naturlig klingende stemmer ut fra tekst.",
    },
    {
      domain: "Fysikk og termodynamikk",
      description:
        "Fremoverprosessen er bokstavelig talt Langevin-dynamikk: Støyplanen speiler et system som relakserer mot termisk likevekt. Sohl-Dicksteins originalartikkel fra 2015 var formulert som ikke-likevektstermodynamikk.",
    },
  ],
  riemann: [
    {
      domain: "Primtallssetningen",
      description:
        "Feilledd i tellingen av primtall under N styres av nullpunktene til ζ; Riemannhypotesen er ekvivalent med den skarpest mulige skranken på hvor uregelmessig primtallene er fordelt.",
    },
    {
      domain: "Kryptografi",
      description:
        "RSA, elliptisk-kurve-kryptografi og hardheten i faktorisering hviler på antakelser om primtallenes fordeling; RH-ekvivalente utsagn gir de beste kjente skrankene for kryptografisk sikkerhet.",
    },
    {
      domain: "Kvantekaos",
      description:
        "Statistikken over avstandene mellom zeta-nullpunkter faller sammen med egenverdistatistikken til store tilfeldige hermitiske matriser, de samme matrisene som modellerer energinivåer i tunge atomkjerner. Montgomery-Dyson-formodningen (1972) er en av matematikkens mest overraskende broer.",
    },
    {
      domain: "Datamaskinverifisert numerikk",
      description:
        "De første 10^13 ikke-trivielle nullpunktene er beregnet å ligge på den kritiske linjen (Xavier Gourdon, 2004 og senere). Ingen verifikasjonskampanje har noensinne funnet et moteksempel til RH.",
    },
    {
      domain: "Populærvitenskap og åpen-problem-prestisje",
      description:
        "Riemann er det mest kjente uløste problemet utenfor Fermat: en Clay Millennium-pris (1 M$), gjentatte opptredener i fiksjon (A Beautiful Mind, The Music of the Primes) og en jevn strøm av «bevis» som ikke overlever fagfellevurdering.",
    },
  ],
  backprop: [
    {
      domain: "Dyp læring",
      description:
        "Hvert moderne nevrale nettverk (bildeklassifikator, språkmodell, anbefaler) trenes med backpropagation. PyTorch og JAX implementerer den som sin differensieringskjerne (autograd).",
    },
    {
      domain: "Datamaskinsyn",
      description:
        "Konvolusjonsnett for medisinsk bildebehandling, autonom kjøring og biometrisk identifikasjon lærer filterkjerner direkte fra merket data med backprop; gradienter strømmer bakover gjennom konvolusjoner og pooling.",
    },
    {
      domain: "Språkmodeller",
      description:
        "GPT, Claude, Llama og hver transformer trenes ved å backpropagere kryssentropi gjennom billioner av parametre. Den ene algoritmen som skalerer fra ett nevron til én billion.",
    },
    {
      domain: "Robotikk og kontroll",
      description:
        "Policy-gradient-metoder i forsterkningslæring bruker backprop til å oppdatere nevrale kontrollere fra belønningssignaler; moderne tobeinte gå- og fingerferdige manipulasjonsroboter bruker den.",
    },
    {
      domain: "Inverse problemer i vitenskap",
      description:
        "Fysikere inverterer eksperimenter ved å bygge foroverbevegelses-modellen i PyTorch/JAX og backpropagere gjennom, brukt i proteindesign (AlphaFold), differensierbar rendering og gradientbasert eksperimentdesign.",
    },
  ],
};
