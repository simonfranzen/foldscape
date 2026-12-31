import type { AtlasDict } from "./atlas";
import { EN_PLACEHOLDERS } from "./placeholders";

export const no: AtlasDict = {
  landing: {
    pretitle: "Et atlas over matematiske kuriositeter",
    title1: "Fra nesten ingenting",
    title2: "alt",
    subtitle: "Idéer der én eneste regel folder seg ut til et helt univers.",
    hook: "Én operator. Én regel. Én likning. Og plutselig: logikk, liv, kaos. Univers fra nesten ingenting: matematikken i det øyeblikket den slutter å være lekse og begynner å se ut som kunst.",
    intro1:
      "Hvert rom starter med nesten ingenting (én operator, én regel, én likning) og går til bildet er tett. Hvert rom er ferdig bygd; du får vri på hver knapp, starte hver iterasjon på nytt, zoome hvert bilde til siste siffer.",
    intro2:
      "Klikk på en flis for å gå inn. To minutter lesing, ti minutter lek. Ingen triks. Det er de små utsagnene matematikere alltid vender tilbake til, satt frem så du ser dem.",
    forWhomLabel: "Hvem dette er for",
    forWhom:
      "For alle som noen gang har stoppet opp fordi en formel var vakker. Elever, studenter, utviklere, lærere, kunstnere, nysgjerrige, og for alle som aner at den vakreste delen av matematikken aldri kom inn i læreboka.",
    motivationLabel: "Hvorfor dette finnes",
    motivation:
      "Fordi det vakreste ved et bevis sjelden er beviset selv: Det er øyeblikket når en bitteliten regel for første gang frambringer noe ingen hadde forutsett. Lærebøker raser forbi det øyeblikket. Foldscape er mitt forsøk på å legge det i hånden din.",
    browseLabel: "Bla i atlaset",
    statusInteractive: "Interaktiv",
    statusStub: "Under utvikling",
    categoryLogic: "Logikk",
    categoryComputation: "Beregning",
    categoryChaos: "Kaos",
    categoryGeometry: "Geometri",
    categoryAnalysis: "Analyse",
    categoryParadox: "Paradoks",
    enterTopic: "Gå inn →",
    inDevelopment:
      "Det interaktive rommet bygges fortsatt. Under finner du selve idéen, i enkelt språk.",
    authoredByPrefix: "Kuratert av",
    authoredByName: "Simon Franzen",
    authoredByOrg: "zauberware",
  },
  nav: { atlas: "Atlas" },
  footer: { author: "Kuratert av Simon Franzen · zauberware" },
  comingSoon: {
    title: "Kommer snart",
    body: "Et interaktivt rom for denne kuriositeten er under arbeid. Teksten nedenfor er idéen i enkelt språk: korrekt, men ennå ikke spillbar.",
    back: "← Tilbake til atlaset",
  },
  topics: {
    ...EN_PLACEHOLDERS,
    boids: {
      title: "Boids: en flokk av tre regler",
      tagline: "Separasjon, innretting, samhold. Og en flokk tar av.",
      body: "I 1986 ga Craig Reynolds hver simulerte fugl tre lokale instinkter: Styr unna naboer som er for nær (separasjon), sving mot den gjennomsnittlige retningen til flokkmedlemmene rundt (innretting), og styr mot deres gjennomsnittlige posisjon (samhold). Ingen leder, ingen plan, ingen oversikt. Av disse tre små driftene vokser det fram tette flokker, strømmer som deler seg, og virvlende gjenforeninger: den samme koreografien som hos ekte stær, fiskestimer og gresshoppesvermer.",
    },
    dla: {
      title: "Diffusjonsbegrenset aggregering",
      tagline: "Tilfeldige vandringer som setter seg fast og dyrker koraller",
      body: "Plant én enkelt piksel som frø. Slipp partikler én om gangen, hver på en tilfeldig vandring; i det øyeblikket en vandrende partikkel berører klyngen, fryser den fast. Gjenta ti tusen ganger, og en forgrenet, dendrittisk struktur vokser ut av frøet: den samme fraktalformen som kobber får ved elektroplettering, som lav får på en mur, og som lynet etterlater på bar hud. Witten og Sander viste i 1981 at resultatet har fraktaldimensjon ≈ 1,71 i to dimensjoner, uansett frø.",
    },
    langton: {
      title: "Langtons maur",
      tagline: "To regler, ti tusen skritt, en motorvei",
      body: "En maur står på en hvit rute i et uendelig rutenett. Regel: På hvitt, bytt farge, sving til høyre, gå ett skritt. På svart, bytt farge, sving til venstre, gå ett skritt. I omtrent ti tusen skritt ser sporet ut som kaos. Så, uten forvarsel, begynner mauren å legge ut et perfekt periodisk mønster på 104 skritt som driver av gårde mot uendeligheten. Ingen har bevist at motorveien alltid dukker opp, bare at den alltid har gjort det hittil. To regler, et uløst emergent mirakel.",
    },
    pascalmod: {
      title: "Pascals trekant (mod n)",
      tagline: "Fargelegg etter delelighet, og en fraktal faller ut",
      body: "Skriv opp Pascals trekant. Fargelegg så hvert tall etter resten modulo et primtall p. For p = 2 (oddetall svarte, partall hvite) blir resultatet Sierpiński-trekanten: eksakt, uendelig, skapt ved å telle. For p = 3, 5, 7 får du hver gang en ny selvlik figur. Setningen bak (Kummer, 1852) sier at C(n, k) er delelig med p nøyaktig når addisjonen k + (n − k) i base p har minst én mente, så fraktalen er i hemmelighet et bilde av når menter oppstår.",
    },
    sternbrocot: {
      title: "Stern-Brocot-treet",
      tagline: "Hver brøk, én eneste gang, bygd ved å addere feil",
      body: "Start med 0/1 og 1/0. Når to brøker står ved siden av hverandre, setter du inn medianten (a + c)/(b + d) mellom dem. Fortsett i det uendelige. I det uendelige treet som vokser fram, havner hver forkortet brøk p/q med p, q > 0 i nøyaktig én node (ingen mangler, ingen gjentas), og veien av venstre og høyre til en brøk koder kjedebrøkutviklingen dens. Det samme treet gir de beste rasjonale tilnærmingene til irrasjonale tall: Veien til π og φ går gjennom det.",
    },
    ulam: {
      title: "Ulam-spiralen",
      tagline: "Primtall som stiller seg opp på mystiske diagonaler",
      body: "Stanisław Ulam kjedet seg på en forelesning i 1963, krotet heltallene i en kvadratisk spiral og ringet inn primtallene. De spredte seg ikke: De trengte seg sammen langs synlige diagonaler. Mange av dem svarer til andregradspolynomer som er rike på primtall, som Eulers n² − n + 41, som er primtall for hver n fra 0 til 40. Hvorfor primtall foretrekker noen kvadratiske former framfor andre, hører til tallteoriens dypeste uløste område. Ulam så det på en serviett.",
    },
    aizawa: {
      title: "Aizawa-attraktoren",
      tagline: "Lorenz' merkeligere og underligere fetter",
      body: "I likhet med Lorenz består Aizawa av tre koblede differensialligninger som drar et punkt gjennom 3D-rommet. I motsetning til sommerfuglen til Lorenz folder banen seg her til en knutete, kurvlignende torus med en loddrett spiss gjennom midten, en form så karakteristisk at den er blant kaosteoriens mest avbildede sære attraktorer. Små endringer i parameterne former om hele geometrien: Ett enkelt hjul gjør kurven til en blomst, så til en vase, så til kaos.",
    },
    cardioid: {
      title: "Kaffekoppens kardioide",
      tagline: "Lyskurven i koppen din er Mandelbrots hjerte",
      body: "Sett en liten punktformet lyskilde (en lysdiode) på kanten av en sylindrisk kaffekopp. Refleksene fra innerveggen samles ikke i ett punkt igjen: De omslutter en lysende, hjerteformet kurve på overflaten av kaffen. Kurven er en kardioide: r = 2a(1 − cos θ) i polarkoordinater. Den samme ligningen beskriver hovedknoppen i Mandelbrotmengden. Hver morgen, på hver kafé, tegnes dynamikkens mest berømte form i lys.",
    },
    galton: {
      title: "Galton-brettet",
      tagline: "Sprettende kuler tegner alltid den samme klokken",
      body: "Francis Galtons quincunx er en trekant av pinner. Slipp en kule på toppen: Ved hver pinne går den til venstre eller høyre som ved et myntkast, til tyngdekraften legger den i en av båsene nederst. Slipp ti tusen kuler, og båsene fylles, alltid, til formen av normalfordelingen. Klokken er ingen tilfeldighet: Den er sentralgrenseteoremet gjort håndgripelig. Summen av mange små uavhengige tilfeldige dytt går mot en normalfordeling, uansett hvordan de enkelte dyttene ser ut.",
    },
    magpendulum: {
      title: "Den magnetiske pendelen",
      tagline: "Fargelegg etter vinner og finn en fraktal",
      body: "Heng en jernpendel over tre magneter i en trekant. Bevegelsen er deterministisk (Newtons lover pluss magnetisk tiltrekning pluss litt friksjon), og likevel har spørsmålet «hvilken magnet ender den over?» ikke noe glatt svar. Fargelegg hver startposisjon etter den endelige vinneren, og du avdekker en fraktal av tiltrekningsbassenger: røde, grønne og blå områder flettet sammen på alle skalaer, der hvert grensepunkt berører alle tre magnetene samtidig. Determinisme uten forutsigbarhet.",
    },
    sat: {
      title: "Boolsk oppfyllbarhet (SAT)",
      tagline: "Problemet som ethvert vanskelig problem reduseres til",
      body: "Gitt en logisk formel av variabler bundet sammen med OG, ELLER og IKKE: Kan du sette hver variabel til sann eller usann slik at helheten blir sann? Å sjekke en foreslått tildeling er trivielt; å finne en kan være brutalt. I 1971 beviste Stephen Cook (og uavhengig Leonid Levin) at SAT er NP-fullstendig: Ethvert problem hvis svar er lette å verifisere reduseres til det, så en rask SAT-løser ville knekt dem alle på én gang. Det var det første problemet som noensinne ble bevist NP-fullstendig, og står i hjertet av P mot NP. Likevel avgjør virkelige løsere, med DPLL-søk og konfliktdrevet klausullæring, rutinemessig formler med millioner av variabler.",
    },
    diffusion: {
      title: "Diffusjonsmodeller",
      tagline: "Støy oppløst til et bilde, steg for steg",
      body: "Ta et hvilket som helst fotografi og strø på litt gaussisk støy. Gjenta tusen ganger og bildet er ren snø. Lær nå det motsatte: Gitt ren støy, forutsi den litt mindre støyete versjonen. Stable tusen slike steg og du kan generere helt nye bilder fra ren tilfeldighet. Det er hele idéen bak Stable Diffusion, Midjourney og DALL·E: en Markov-kjede trent til å kjøre varmelikningen baklengs.",
    },
    nand: {
      title: "Sheffer-streken",
      tagline: "Én port er nok for all digital logikk",
      body: "NAND-porten (a ↑ b = ¬(a ∧ b)) er funksjonelt fullstendig alene: Ethvert boolsk uttrykk (AND, OR, NOT, XOR, alt) kan bygges utelukkende av NAND. Det er derfor hele brikker fysisk realiseres som et hav av NAND-porter. Resultatet ble slått fast av Henry Sheffer på 1910-tallet.",
    },
    iota: {
      title: "Iota-kombinatoren",
      tagline: "Ett symbol, og med det Turing-fullstendighet",
      body: "Iota (℩) er én enkelt kombinator definert ved ℩x = xSK. Med kun Iota og parenteser gjenfinner du S og K, og fra S og K koder du enhver beregnelig funksjon. Et helt programmerings­språk bor i ett symbol.",
    },
    life: {
      title: "Conways Game of Life",
      tagline: "Fire regler. Romskip, fabrikker, datamaskiner.",
      body: "En celle på et rutenett fødes med nøyaktig tre levende naboer, overlever med to eller tre, dør ellers. Av disse fire linjene vokser glidere, glider­kanoner, oscillatorer, replikatorer og en fullt fungerende Turing-maskin. Man har bygget Game of Life inni Game of Life.",
    },
    rule110: {
      title: "Regel 110",
      tagline: "En åttebitsregel, bevist universell",
      body: "Hver celle ser på seg selv og sine to naboer og oppdateres etter regelen med binærnummeret 110 (01101110). Mønsteret som vokser fra ett enkelt punkt koder beregninger: Matthew Cook beviste (antatt av Wolfram) at denne ene regelen er Turing-fullstendig. Den enkleste kjente universelle maskinen, som får plass i en tweet.",
    },
    logistic: {
      title: "Den logistiske avbildningen",
      tagline: "En harmløs formel der orden kollapser i kaos",
      body: "Iterér xₙ₊₁ = r · xₙ · (1 − xₙ) og øk r. Fastpunktet splittes i en 2-syklus, så 4, så 8: en kaskade av doblinger som ender i fullt kaos rundt r ≈ 3,5699. I kaskaden gjemmer Feigenbaum-konstanten 4,6692… seg, det samme tallet som styrer urelaterte kaotiske systemer i fysikken.",
    },
    mandelbrot: {
      title: "Mandelbrotmengden",
      tagline: "Kvadrér og legg til. For alltid.",
      body: "For hvert komplekst tall c, iterér zₙ₊₁ = zₙ² + c med start i 0 og spør om følgen forblir begrenset. Den svarte klumpen av punkter der det skjer er Mandelbrotmengden, et av de mest sammenvevde objektene som er tegnet. Zoom hvor som helst på kanten; strukturen blir aldri enklere.",
    },
    lorenz: {
      title: "Lorenz-attraktoren",
      tagline: "Tre linjer kode, én sommerfugl",
      body: "Tre koblede differensiallikninger som modellerer en skive av atmosfæren. Tegnet i rommet snor banen seg rundt to sentre i en form som er nøyaktig en sommerfugl, kaosteoriens visuelle signatur og opphav til « sommerfugleffekten ».",
    },
    fourier: {
      title: "Fouriertransformasjonen",
      tagline: "Hvert signal er en sum av sinusbølger",
      body: "Enhver rimelig tidsfunksjon kan dekomponeres i en (eventuelt uendelig) sum av rene sinus- og cosinusbølger, hver med sin frekvens og amplitude. Dette ene faktumet forklarer hvorfor MP3, JPEG, MR-skannere, Wi-Fi-en din og nær sagt ethvert moderne lydverktøy fungerer. Lyd, bilde, signal: alle i det skjulte bølger på bølger.",
    },
    euler: {
      title: "Eulers identitet",
      tagline: "De fem viktigste tallene, på én linje",
      body: "eⁱᵖⁱ + 1 = 0. Tallet e fra veksten, π fra sirkelen, i fra det imaginære, pluss 0 og 1: alle bundet i én likhet. De fleste matematikere stemmer den frem som den vakreste formelen de kjenner; beviset er to linjer analyse og et identifiseringssprang.",
    },
    banach: {
      title: "Banach-Tarski-paradokset",
      tagline: "Del en kule, sitt igjen med to like store",
      body: "Med utvalgsaksiomet kan du dekomponere en solid kule i tredimensjonalt rom i et endelig antall biter og sette dem sammen igjen, uten å strekke eller forvrenge, til to solide kuler identiske med originalen. Det er strengt bevist og umulig med noe fysisk. « Bitene » er ikke målbare mengder; der bor det merkelige.",
    },
    lsystem: {
      title: "L-systemer",
      tagline: "Bokstavvise omskrivninger som vokser til planter",
      body: "Et L-system (Lindenmayer-system) starter med en streng av bokstaver og noen få omskrivingsregler. I hvert steg byttes hver bokstav ut samtidig etter reglene. Tolk den ferdige strengen som kommandoer til en skilpaddetegner og du får fraktale bregner, koraller, tregreiner: botanikk hentet ut av noen få tegn.",
    },
    wang: {
      title: "Wang-fliser",
      tagline: "Kvadrater med fargede kanter, i hemmelighet en datamaskin",
      body: "En Wang-flis er et enhetskvadrat hvis fire kanter bærer farger. Flisene må legges slik at tilstøtende kanter stemmer; rotasjon er forbudt. Med riktig endelig sett kan du simulere enhver Turing-maskin og tvinge flismønsteret til aldri å gjenta seg. Beregning og aperiodisitet, gjemt i en fargematch.",
    },
    collatz: {
      title: "Collatz-formodningen",
      tagline: "Halver hvis partall, tre ganger pluss én hvis oddetall",
      body: "Start med et hvilket som helst positivt heltall. Er det partall, halver det; er det oddetall, gang med tre og legg til én. Formodningen: Uansett start når følgen til slutt 1. Verifisert av datamaskin for hvert tall opp til 2⁶⁸, aldri bevist. Tegnet baklengs fra 1 danner kjeden av alle heltall et koralllignende tre.",
    },
    doublependulum: {
      title: "Dobbeltpendelen",
      tagline: "To pendler i kjede, totalt kaos",
      body: "Heng en andre pendel i loddet på en første. Systemet har bare to vinkler og to hastigheter, og likevel er bevegelsen berømt kaotisk: Tilsynelatende identiske starter driver fra hverandre på sekunder. Banene i faserommet tegner noen av de vakreste kurvene i hele den dynamiske systemverdenen.",
    },
    bzr: {
      title: "Belousov-Zjabotinskij-reaksjonen",
      tagline: "En kjemisk reaksjon som tegner spiraler",
      body: "Bland bromat, malonsyre og en katalysator i riktige forhold, og løsningen faller ikke til ro: Den pulserer, skifter farge og organiserer seg spontant i roterende spiralbølger. Kjemien er virkelig; matematikken bak er et reaksjons-diffusjonssystem hvis mønstre kan gjenskapes i kode.",
    },
    turingpattern: {
      title: "Turing-mønstre",
      tagline: "Der leopardflekkene kommer fra",
      body: "I 1952 viste Alan Turing at to « kjemikalier » i vekselvirkning som diffunderer ulikt raskt spontant kan bryte symmetri og danne stabile mønstre: flekker, striper, forgrenede nettverk. De samme ligningene forklarer leopardpels, sebrastriper, keiserfiskens hud og deler av fosterutviklingen. Et lite reaksjons-diffusjonssystem, en forbløffende rekkevidde.",
    },
    sierpinski: {
      title: "Sierpiński-trekanten",
      tagline: "Én fraktal, tre veier inn",
      body: "Den samme hull-i-hull-trekanten dukker opp fra tre helt ulike oppskrifter: rekursiv oppdeling av en trekant, kaosspillet med tre hjørner og de oddetallige verdiene i Pascals trekant. Mønsteret er fikspunktet for tre uavhengige prosesser: sammenfallende bevis på at strukturen var uunngåelig.",
    },
    chaosgame: {
      title: "Kaosspillet",
      tagline: "Kast en terning, tegn en fraktal",
      body: "Plasser tre punkter i en trekant. Velg et hvilket som helst startpunkt. Gjenta: Trekk et hjørne tilfeldig, gå halvveis dit og marker stedet. I løpet av noen tusen trekk fortettes støyen til en perfekt Sierpiński-trekant: orden ut av ren tilfeldighet, uten annen instruks enn et halveringssteg.",
    },
    penrose: {
      title: "Penrose-flislegging",
      tagline: "Fliser som dekker planet og aldri gjentar seg",
      body: "Roger Penroses drage-og-pil-flislegging dekker et uendelig plan med kun to flisformer, men ingen endelig del gjenoppstår eksakt noe annet sted. Symmetriene er femfoldige, forbudt av klassisk krystallografi, og stille styrt av det gylne snitt. Naturens kvasikrystaller hermer trikset.",
    },
    apollonian: {
      title: "Apollonisk sirkelpakking",
      tagline: "Sirkler i sirkler i sirkler",
      body: "Start med tre sirkler som tangerer hverandre. To til kan tegnes tangentielle til alle tre; fyll hvert mellomrom med enda en slik sirkel, rekursivt, i det uendelige. Descartes' sats binder krumningene sammen algebraisk, og i visse startkonfigurasjoner har hver sirkel i hele pakkingen heltallskrumning. Geometri full av hemmelig aritmetikk.",
    },
    phi: {
      title: "Det gylne snitt & Fibonacci",
      tagline: "1, 1, 2, 3, 5, 8 … og forholdet som gjemmer seg overalt",
      body: "Hvert ledd i Fibonacci-følgen er summen av de to foregående. Forholdet mellom etterfølgende ledd konvergerer mot φ = (1 + √5)/2 ≈ 1,618. Den samme φ dukker opp i solsikkefrøenes spiraler, i kongler, i arkitekturens proporsjoner og, mindre pålitelig, i plakater om det.",
    },
    buffon: {
      title: "Pi fra Buffons nål",
      tagline: "Slipp nåler på linjert papir, del, få π",
      body: "Tegn parallelle linjer i avstand d. Slipp tilfeldig en nål av lengde ℓ ≤ d. Sannsynligheten for at nålen krysser en linje er nøyaktig 2ℓ/(πd). Slipper du tusen nåler og teller krysningene, kan du estimere π: en konstant fra sirkler som dukker opp av rette nåler på rett papir.",
    },
    hilberthotel: {
      title: "Hilberts hotell",
      tagline: "Alltid ett rom til, selv når det er fullt",
      body: "Tenk deg et hotell med uendelig mange rom, alle opptatt. En ny gjest kommer; be alle flytte ett rom opp, og rom 1 er ledig. Uendelig mange nye gjester kommer; flytt hver enkelt til dobbelt så høyt romnummer, og alle oddetallsrom blir ledige. Uendeligheten oppfører seg ikke som noe endelig, og Hilberts hotell er den muntreste introduksjonen til det.",
    },
    gabrielshorn: {
      title: "Gabriels horn",
      tagline: "Endelig volum, uendelig overflate",
      body: "Roter kurven y = 1/x rundt x-aksen fra x = 1 til uendelig. Det resulterende hornet har endelig volum (π kubikkenheter), men uendelig overflateareal. Du kunne helle π kubikkenheter maling i det; du kunne aldri male det utenfra.",
    },
    cantor: {
      title: "Cantors diagonalargument",
      tagline: "Det finnes flere reelle tall enn telletall",
      body: "Anta at de reelle tallene mellom 0 og 1 kunne listes opp i en følge. Cantor viste hvordan man fra hvilken som helst slik liste konstruerer et reelt tall som mangler: Endre første siffer i det første, andre siffer i det andre, og så videre langs diagonalen. Det nye tallet kan ikke være lik noe i listen. De reelle er ikke tellbare, og uendeligheten kommer i størrelser.",
    },
    godel: {
      title: "Gödels ufullstendighet",
      tagline: "Det finnes sanne utsagn ingen system kan bevise",
      body: "Kurt Gödel, 1931. I ethvert konsistent formelt system rikt nok til å uttrykke aritmetikk finnes et sant utsagn som systemet selv ikke kan bevise. Trikset: Bygg en setning som på systemets eget språk sier « jeg er ikke bevisbar ». Kunne du bevise den, ville den være falsk; kan du det ikke, er den nøyaktig det den hevder. Matematikken blir aldri komplett slik Hilbert håpet.",
    },
    halting: {
      title: "Stoppe-problemet",
      tagline: "Ingen program kan forutsi alle andre",
      body: "Alan Turing, 1936. Anta en magisk funksjon stopper(P, x) som avgjør om programmet P stopper på inndata x. Bygg et nytt program H' som kaller stopper på seg selv og deretter gjør det motsatte: stoppe hvis stopper(H', H') sier løkke, løkke hvis den sier stoppe. Mat H' med seg selv. Motsigelse. Altså finnes ingen slik universell avgjører. Den opprinnelige grensen for hva datamaskiner kan avgjøre.",
    },
    pvsnp: {
      title: "P mot NP",
      tagline: "Informatikkens største åpne spørsmål",
      body: "P er klassen av problemer en datamaskin løser raskt. NP er klassen der man, gitt et svar, kan verifisere det raskt. Er hvert NP-problem i hemmelighet i P? Tiår med forskning, en Clay-premie på en million dollar, ingen bevis i noen retning. Var P = NP, ville hvert kryptosystem falle og hvert korteste-vei-problem smelte. De fleste tipper P ≠ NP, men ingen vet.",
    },
    rsa: {
      title: "RSA & enveisfunksjoner",
      tagline: "Å multiplisere er lett; å faktorisere er umulig",
      body: "Rivest, Shamir, Adleman, 1977. Velg to enorme primtall p og q. Multipliser: n = p · q. Hvem som helst kan multiplisere, ingen kan dele n tilbake uten enorm regning. Av denne asymmetrien kommer offentlig-nøkkel-kryptografi, digitale signaturer, sikker nettbank og kryptert chat. Matematikken under hvert TLS-håndtrykk.",
    },
    mobius: {
      title: "Möbius-bånd & Klein-flaske",
      tagline: "Flater med bare én side",
      body: "Gi en papirstrimmel en halv vridning og lim sammen endene. Resultatet har én kant og én side: En maur som går på flaten besøker « begge sider » uten noen gang å krysse kanten. I fire dimensjoner gir samme triks på et rør Klein-flasken: en lukket flate uten innside eller utside. Leketøy, kunst og topologiens grunnlag.",
    },
    eulerchar: {
      title: "Euler-karakteristikken",
      tagline: "H − K + F = 2 for hver snill polyeder",
      body: "Tell hjørner, trekk fra kanter, legg til flater. For enhver polyeder uten hull er svaret alltid 2: terning, dodekaeder, fotball, huset ditt. Tallet er en topologisk invariant: Dra formen som du vil, svaret står fast. Legg til ett hull og det faller til 0. Topologi i én ligning.",
    },
    konigsberg: {
      title: "Königsberg-broene",
      tagline: "Sju broer, en umulig spasertur",
      body: "I 1736 beviste Leonhard Euler at det ikke går an å krysse alle de sju broene i Königsberg nøyaktig én gang hver. Beviset: Reduser kartet til en graf; en Euler-vei finnes bare hvis høyst to landmasser har et oddetall antall broer. Königsberg hadde fire med oddetallsgrad. Med det argumentet fant Euler opp grafteorien.",
    },
    fourcolor: {
      title: "Firefargesatsen",
      tagline: "Hvert flatt kart greier seg med høyst fire farger",
      body: "Formulert 1852, bevist 1976 av Kenneth Appel og Wolfgang Haken. Enhver inndeling av planet i regioner kan farges med høyst fire farger uten at to naborregioner deler farge. Det var den første store satsen verifisert av datamaskin: Den reduserer problemet til 1834 uunngåelige konfigurasjoner og sjekker hver. Matematikere kranglet i årevis om hvorvidt beviset « virkelig telte ».",
    },
    smallworld: {
      title: "Seks grader & små verdener",
      tagline: "Hvilke som helst to mennesker, seks håndtrykk fra hverandre",
      body: "Stanley Milgrams eksperiment fra 1967 sendte brev tvers gjennom USA via personlige kontakter. Den gjennomsnittlige kjeden var om lag seks ledd lang. I 1998 viste Duncan Watts og Steven Strogatz at det holder å legge inn noen tilfeldige snarveier i et regelmessig nettverk for å få den gjennomsnittlige veilengden til å falle til omtrent log(N), samtidig som den lokale klyngingen holder seg høy. Sosiale nettverk, hjerner, strømnett og internett lever alle i dette small-world-regimet.",
    },
    riemann: {
      title: "Riemannhypotesen",
      tagline: "Hvert ikke-trivielt nullpunkt til ζ ligger på den kritiske linjen",
      body: "Riemanns zetafunksjon ζ(s) = 1 + 1/2ˢ + 1/3ˢ + 1/4ˢ + … utvides til hele det komplekse planet. Nullpunktene som ikke ligger ved de negative partallene ser ut til å sitte alle på én eneste loddrett linje: realdel nøyaktig 1/2. Bernhard Riemann formodet dette i 1859 og ingen har bevist eller motbevist det siden. Et bevis ville feste primtallenes fordeling; ett av de syv tusenårsproblemene, en million dollar i belønning.",
    },
    backprop: {
      title: "Backpropagation",
      tagline: "Gradientnedstigning på en kjerneregel",
      body: "Backpropagation er algoritmen som lar et nevralt nettverk lære av feilene sine. Send en inngang fremover gjennom lagene, sammenlign utgangen med målet, og gå deretter kjerneregelen baklengs for, vekt for vekt, å finne ut hvor mye hver enkelt må endres for at svaret skal bli nærmere neste gang. Hele den moderne AI-eksplosjonen hviler på denne ideen: bare multivariabel kalkulus pluss massevis av GPU-er. Oppdaget uavhengig flere ganger; gjort kjent av Rumelhart, Hinton og Williams i 1986.",
    },
  },
};
