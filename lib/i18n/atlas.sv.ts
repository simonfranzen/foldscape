import type { AtlasDict } from "./atlas";
import { EN_PLACEHOLDERS } from "./placeholders";

export const sv: AtlasDict = {
  landing: {
    pretitle: "En atlas över matematiska kuriosa",
    title1: "Från nästan ingenting",
    title2: "allt",
    subtitle: "Idéer där en enda regel viker ut sig till ett helt universum.",
    hook: "En operator. En regel. En ekvation. Och plötsligt: logik, liv, kaos. Universum ur nästan ingenting: matematiken i det ögonblick då den slutar vara läxa och börjar se ut som konst.",
    intro1:
      "Varje rum börjar med nästan ingenting (en operator, en regel, en ekvation) och går tills bilden är tät. Varje rum är helt utbyggt; du får vrida på varje ratt, starta om varje iteration, zooma varje bild till sista siffran.",
    intro2:
      "Klicka på en bricka för att gå in. Två minuters läsning, tio minuters lek. Inga trick. Det är de små utsagor som matematiker återkommer till, framlagda så att du ser dem.",
    forWhomLabel: "Vem detta är för",
    forWhom:
      "För alla som någon gång stannat upp för att en formel var vacker. Elever, studenter, utvecklare, lärare, konstnärer, nyfikna, och alla som anar att den vackraste delen av matematiken aldrig nådde läroboken.",
    motivationLabel: "Varför detta finns",
    motivation:
      "För att det vackraste med ett bevis sällan är beviset självt: det är ögonblicket när en pytteliten regel för första gången frambringar något ingen hade väntat sig. Läroböckerna far förbi det ögonblicket. Foldscape är mitt försök att lägga det i din hand.",
    browseLabel: "Botanisera i atlasen",
    statusInteractive: "Interaktiv",
    statusStub: "Under utveckling",
    categoryLogic: "Logik",
    categoryComputation: "Beräkning",
    categoryChaos: "Kaos",
    categoryGeometry: "Geometri",
    categoryAnalysis: "Analys",
    categoryParadox: "Paradox",
    enterTopic: "Gå in →",
    inDevelopment:
      "Det interaktiva rummet håller på att byggas. Här nedan står själva idén, i enkel form.",
    authoredByPrefix: "Kurerat av",
    authoredByName: "Simon Franzen",
    authoredByOrg: "zauberware",
  },
  nav: { atlas: "Atlas" },
  footer: { author: "Kurerat av Simon Franzen · zauberware" },
  comingSoon: {
    title: "Kommer snart",
    body: "Ett interaktivt rum för denna kuriositet är under arbete. Texten nedan är idén i enkelt språk: korrekt, men ännu inte spelbar.",
    back: "← Tillbaka till atlasen",
  },
  topics: {
    ...EN_PLACEHOLDERS,
    boids: {
      title: "Boids: en flock ur tre regler",
      tagline: "Separation, inriktning, sammanhållning. Och en flock lyfter.",
      body: "År 1986 gav Craig Reynolds varje simulerad fågel tre lokala instinkter: styr bort från grannar som är för nära (separation), sväng mot flockkamraternas genomsnittliga riktning (inriktning) och styr mot deras genomsnittliga position (sammanhållning). Ingen ledare, ingen plan, ingen överblick. Ur dessa tre små drifter växer täta flockar, strömmar som delar sig och virvlande återföreningar: samma koreografi som hos riktiga starar, fiskstim och gräshoppssvärmar.",
    },
    dla: {
      title: "Diffusionsbegränsad aggregation",
      tagline: "Slumpvandringar som fastnar och odlar koraller",
      body: "Plantera en enda pixel som frö. Släpp partiklar en i taget, var och en på slumpvandring; i samma ögonblick som en vandrande partikel rör vid klustret fryser den fast. Upprepa tio tusen gånger så växer en förgrenad, dendritisk struktur ut ur fröet: samma fraktalform som koppar får vid elektroplätering, som lavar får på en mur och som blixten lämnar på bar hud. Witten och Sander visade 1981 att resultatet har fraktaldimension ≈ 1,71 i två dimensioner, oavsett frö.",
    },
    langton: {
      title: "Langtons myra",
      tagline: "Två regler, tio tusen steg, en motorväg",
      body: "En myra står på en vit ruta i ett oändligt rutnät. Regel: på vitt, byt färg, sväng höger, gå ett steg. På svart, byt färg, sväng vänster, gå ett steg. I ungefär tio tusen steg ser spåret ut som kaos. Sedan, utan förvarning, börjar myran lägga ut ett perfekt periodiskt mönster på 104 steg som driver bort mot oändligheten. Ingen har bevisat att motorvägen alltid dyker upp, bara att den alltid har gjort det hittills. Två regler, ett olöst emergent mirakel.",
    },
    pascalmod: {
      title: "Pascals triangel (mod n)",
      tagline: "Färga efter delbarhet, och en fraktal faller ut",
      body: "Skriv upp Pascals triangel. Färga sedan varje tal efter dess rest modulo ett primtal p. För p = 2 (udda svarta, jämna vita) blir resultatet Sierpiński-triangeln: exakt, oändlig, skapad genom att räkna. För p = 3, 5, 7 får du varje gång en ny självlik figur. Satsen bakom (Kummer, 1852) säger att C(n, k) är delbart med p precis när additionen k + (n − k) i bas p har minst en minnessiffra, så fraktalen är i hemlighet en bild av när minnessiffror uppstår.",
    },
    sternbrocot: {
      title: "Stern-Brocot-trädet",
      tagline: "Varje bråk, en enda gång, byggt genom att addera fel",
      body: "Börja med 0/1 och 1/0. När två bråk står bredvid varandra skjuter du in medianten (a + c)/(b + d) emellan. Fortsätt i all oändlighet. I det oändliga träd som växer fram hamnar varje förkortat bråk p/q med p, q > 0 i exakt en nod (inget saknas, inget upprepas) och vägen av vänster och höger till ett bråk kodar dess kedjebråksutveckling. Samma träd ger de bästa rationella approximationerna av irrationella tal: vägen till π och φ går genom det.",
    },
    ulam: {
      title: "Ulam-spiralen",
      tagline: "Primtal som radar upp sig på mystiska diagonaler",
      body: "Stanisław Ulam, uttråkad under en föreläsning 1963, klottrade heltalen i en kvadratisk spiral och ringade in primtalen. De spreds inte ut: de trängdes längs synliga diagonaler. Många av dem motsvarar andragradspolynom som är rika på primtal, som Eulers n² − n + 41, som ger ett primtal för varje n från 0 till 40. Varför primtal föredrar vissa kvadratiska former framför andra hör till talteorins djupaste olösta område. Ulam såg det på en servett.",
    },
    aizawa: {
      title: "Aizawa-attraktorn",
      tagline: "Lorenz märkligare och underligare kusin",
      body: "Precis som Lorenz består Aizawa av tre kopplade differentialekvationer som drar en punkt genom 3D-rymden. Till skillnad från Lorenz fjäril viker sig banan här till en knuten, korgliknande torus med en lodrät spets genom mitten, en form så karakteristisk att den hör till kaosteorins mest avbildade sällsamma attraktorer. Små ändringar av parametrarna formar om hela geometrin: en enda ratt gör korgen till en blomma, sedan till en vas, sedan till kaos.",
    },
    cardioid: {
      title: "Kaffekoppens kardioid",
      tagline: "Ljuskurvan i din kopp är Mandelbrots hjärta",
      body: "Sätt en liten punktformad ljuskälla (en lysdiod) på kanten av en cylindrisk kaffekopp. Reflexerna från innerväggen samlas inte i en punkt igen: de omsluter en lysande, hjärtformad kurva på kaffets yta. Kurvan är en kardioid: r = 2a(1 − cos θ) i polära koordinater. Samma ekvation beskriver Mandelbrotmängdens huvudkropp. Varje morgon, på varje kafé, ritas dynamikens mest berömda form i ljus.",
    },
    galton: {
      title: "Galtonbrädet",
      tagline: "Studsande kulor ritar alltid samma klocka",
      body: "Francis Galtons quincunx är en triangel av pinnar. Släpp en kula längst upp: vid varje pinne går den åt vänster eller höger som vid en slantsingling, tills tyngdkraften lägger den i ett av facken längst ner. Släpp tio tusen kulor så fylls facken, alltid, till normalfördelningens form. Klockan är ingen slump: den är centrala gränsvärdessatsen i greppbar form. Summan av många små oberoende slumpknuffar går mot en normalfördelning, hur de enskilda knuffarna än ser ut.",
    },
    magpendulum: {
      title: "Den magnetiska pendeln",
      tagline: "Färga efter vinnare och hitta en fraktal",
      body: "Häng en järnpendel över tre magneter i en triangel. Rörelsen är deterministisk (Newtons lagar plus magnetisk dragning plus lite friktion) och ändå har frågan ”över vilken magnet hamnar den?” inget slätt svar. Färga varje startläge efter dess slutliga vinnare så framträder en fraktal av attraktionsbassänger: röda, gröna och blå områden som flätas samman i varje skala, där varje gränspunkt rör vid alla tre magneterna på en gång. Determinism utan förutsägbarhet.",
    },
    sat: {
      title: "Boolesk satisfierbarhet (SAT)",
      tagline: "Problemet som varje svårt problem reduceras till",
      body: "Givet en logisk formel av variabler sammanfogade med OCH, ELLER och ICKE: kan du sätta varje variabel till sann eller falsk så att helheten blir sann? Att kontrollera en föreslagen tilldelning är trivialt; att hitta en kan vara brutalt. År 1971 bevisade Stephen Cook (och oberoende Leonid Levin) att SAT är NP-fullständigt: varje problem vars svar är lätta att verifiera reduceras till det, så en snabb SAT-lösare skulle knäcka dem alla på en gång. Det var det första problem som någonsin bevisats NP-fullständigt och ligger i hjärtat av P mot NP. Ändå avgör verkliga lösare, med DPLL-sökning och konfliktdriven klausulinlärning, rutinmässigt formler med miljoner variabler.",
    },
    diffusion: {
      title: "Diffusionsmodeller",
      tagline: "Brus upplöst i en bild, steg för steg",
      body: "Ta vilket fotografi som helst och strö i lite gaussiskt brus. Upprepa tusen gånger och bilden är rent brus. Lär dig nu omvändningen: givet rent brus, förutsäg den något mindre brusiga versionen. Stapla tusen sådana steg och du kan generera helt nya bilder ur ren slump. Det är hela idén bakom Stable Diffusion, Midjourney och DALL·E: en Markovkedja tränad att köra värmeekvationen baklänges.",
    },
    nand: {
      title: "Sheffer-strecket",
      tagline: "En enda grind räcker för all digital logik",
      body: "NAND-grinden (a ↑ b = ¬(a ∧ b)) är funktionellt fullständig i sig själv: varje booleskt uttryck (AND, OR, NOT, XOR, alltihop) kan byggas av enbart NAND. Det är därför hela chip fysiskt realiseras som ett hav av NAND-grindar. Resultatet slogs fast av Henry Sheffer på 1910-talet.",
    },
    iota: {
      title: "Iota-kombinatorn",
      tagline: "En symbol, och med den Turing-fullständighet",
      body: "Iota (℩) är en enda kombinator definierad som ℩x = xSK. Med bara Iota och parenteser kan du återskapa S och K, och från S och K koda varje beräkningsbar funktion. Ett helt programmeringsspråk bor i en enda symbol.",
    },
    life: {
      title: "Conways Game of Life",
      tagline: "Fyra regler. Rymdskepp, fabriker, datorer.",
      body: "En cell på ett rutnät föds om den har exakt tre levande grannar, överlever med två eller tre, dör annars. Ur dessa fyra rader växer glidare, glidarkanoner, oscillatorer, replikatorer och en fullt fungerande Turing-maskin. Man har byggt Game of Life inuti Game of Life.",
    },
    rule110: {
      title: "Regel 110",
      tagline: "En åttabitsregel, bevisat universell",
      body: "Varje cell tittar på sig själv och sina två grannar och uppdateras enligt regeln med binärnumret 110 (01101110). Mönstret som växer ur en enda punkt kodar beräkningar: Matthew Cook bevisade (förmodat av Wolfram) att denna enda regel är Turing-fullständig. Den enklaste kända universella maskinen, som ryms i en tweet.",
    },
    logistic: {
      title: "Den logistiska avbildningen",
      tagline: "En oskyldig formel där ordningen tippar över i kaos",
      body: "Itera xₙ₊₁ = r · xₙ · (1 − xₙ) och öka r. Fixpunkten delas i en 2-cykel, sedan 4, sedan 8: en kaskad av fördubblingar som mynnar i fullt kaos kring r ≈ 3,5699. Inuti kaskaden gömmer sig Feigenbaums konstant 4,6692…, samma tal som styr orelaterade kaotiska system i fysiken.",
    },
    mandelbrot: {
      title: "Mandelbrotmängden",
      tagline: "Kvadrera och addera. För evigt.",
      body: "För varje komplext tal c, itera zₙ₊₁ = zₙ² + c med start i 0 och fråga om följden förblir begränsad. Den svarta klumpen av punkter där så sker är Mandelbrotmängden, ett av de mest invecklade objekt som någonsin ritats. Zooma var som helst längs randen, strukturen blir aldrig enklare.",
    },
    lorenz: {
      title: "Lorenzattraktorn",
      tagline: "Tre rader kod, en fjäril",
      body: "Tre kopplade differentialekvationer som modellerar en bit av atmosfären. Ritad i rummet slingrar sig banan kring två centra i en form som är exakt en fjäril, kaosteorins visuella signatur och ursprunget till uttrycket « fjärilseffekten ».",
    },
    fourier: {
      title: "Fouriertransformen",
      tagline: "Varje signal är en summa av sinusvågor",
      body: "Varje rimlig tidsfunktion kan delas upp i en (möjligen oändlig) summa av rena sinus- och cosinusvågor, var och en med sin frekvens och amplitud. Detta enda faktum förklarar varför MP3, JPEG, magnetröntgen, ditt Wi-Fi och nästan varje modernt ljudverktyg fungerar. Ljud, bild, signal: alla i hemlighet vågor på vågor.",
    },
    euler: {
      title: "Eulers identitet",
      tagline: "De fem viktigaste talen, på en rad",
      body: "eⁱᵖⁱ + 1 = 0. Talet e från tillväxten, π från cirkeln, i från det imaginära, plus 0 och 1: alla bundna i en enda likhet. De flesta matematiker röstar fram den som den vackraste formeln; beviset är två rader analys och ett identifikationssprång.",
    },
    banach: {
      title: "Banach-Tarskis paradox",
      tagline: "Skär en boll, få två lika stora",
      body: "Med urvalsaxiomet kan du dela en solid boll i tredimensionellt rum i ändligt många bitar och sätta ihop dem, utan att tänja eller deformera, till två solida bollar identiska med originalet. Det är strängt bevisat och omöjligt med något fysiskt. « Bitarna » är inte mätbara mängder; där bor det märkliga.",
    },
    lsystem: {
      title: "L-system",
      tagline: "Bokstavsvisa omskrivningar som växer till växter",
      body: "Ett L-system (Lindenmayer-system) börjar med en sträng av bokstäver och en handfull omskrivningsregler. I varje steg byts varje bokstav samtidigt enligt reglerna. Tolka den färdiga strängen som kommandon till en sköldpaddsritare och du får fraktala ormbunkar, koraller, trädgrenar: botanik ur några få tecken.",
    },
    wang: {
      title: "Wang-plattor",
      tagline: "Kvadrater med färgade kanter, i hemlighet en dator",
      body: "En Wang-platta är en enhetskvadrat vars fyra kanter bär färger. Plattorna måste läggas så att angränsande kanter matchar; rotation är förbjuden. Med rätt ändlig uppsättning kan vilken Turing-maskin som helst simuleras och mönstret tvingas att aldrig upprepa sig. Beräkning och aperiodicitet, gömda i en färgmatchning.",
    },
    collatz: {
      title: "Collatz förmodan",
      tagline: "Halvera om jämnt, tredubbla plus ett om udda",
      body: "Börja med ett godtyckligt positivt heltal. Är det jämnt, halvera; är det udda, multiplicera med tre och addera ett. Förmodan: oavsett start når följden så småningom 1. Verifierat av dator för varje tal upp till 2⁶⁸, aldrig bevisat. Kartlagd bakåt från 1 bildar kedjan av alla heltal ett korallikt träd.",
    },
    doublependulum: {
      title: "Dubbelpendeln",
      tagline: "Två pendlar i kedja, totalt kaos",
      body: "Häng en andra pendel i loden på en första. Systemet har bara två vinklar och två hastigheter, och ändå är dess rörelse berömt kaotisk: starter som ser identiska ut driver isär våldsamt på några sekunder. Banorna i fasrummet ritar några av de vackraste kurvorna i hela den dynamiska systemvärlden.",
    },
    bzr: {
      title: "Belousov-Zjabotinskij-reaktionen",
      tagline: "En kemisk reaktion som ritar spiraler",
      body: "Blanda bromat, malonsyra och en katalysator i rätt proportioner och lösningen lägger sig inte: den pulserar, byter färg och organiserar sig spontant i roterande spiralvågor. Kemin är riktig; matematiken bakom är ett reaktions-diffusionssystem vars mönster kan återskapas i kod.",
    },
    turingpattern: {
      title: "Turingmönster",
      tagline: "Varifrån leopardens fläckar kommer",
      body: "År 1952 visade Alan Turing att två « kemikalier » som växelverkar och diffunderar olika snabbt spontant kan bryta symmetrin och bilda stabila mönster: fläckar, ränder, förgrenade nätverk. Samma ekvationer förklarar leopardpäls, sebraränder, kejsarfiskhud och delar av fosterutvecklingen. Ett litet reaktions-diffusionssystem, en häpnadsväckande räckvidd.",
    },
    sierpinski: {
      title: "Sierpińskitriangeln",
      tagline: "En fraktal, tre vägar in",
      body: "Samma triangulära hål-i-hål-fraktal dyker upp ur tre helt olika recept: rekursiv triangeluppdelning, kaosspelet med tre hörn och de udda posterna i Pascals triangel. Mönstret är fixpunkten för tre oberoende processer: konvergenta bevis för att strukturen var oundviklig.",
    },
    chaosgame: {
      title: "Kaosspelet",
      tagline: "Slå en tärning, rita en fraktal",
      body: "Sätt ut tre punkter i en triangel. Välj en godtycklig startpunkt. Upprepa: dra ett hörn slumpvis, gå halva vägen dit och markera platsen. Inom några tusen drag förtätar sig bruset till en perfekt Sierpińskitriangel: ordning ur rent slumpmässighet, utan annan instruktion än ett halveringssteg.",
    },
    penrose: {
      title: "Penrose-mosaiker",
      tagline: "Plattor som fyller planet och aldrig upprepar sig",
      body: "Roger Penroses drake-och-pil-mosaik täcker ett oändligt plan med bara två plattformer, men ingen ändlig del återkommer exakt någon annanstans. Symmetrierna är femfaldiga, förbjudna av klassisk kristallografi, och tyst styrda av gyllene snittet. Naturens kvasikristaller härmar tricket.",
    },
    apollonian: {
      title: "Apollonisk cirkelpackning",
      tagline: "Cirklar i cirklar i cirklar",
      body: "Börja med tre cirklar som tangerar varandra. Två till kan ritas tangentiella till alla tre; fyll varje mellanrum med ytterligare en sådan cirkel, rekursivt, för evigt. Descartes sats binder ihop deras krökningar algebraiskt, och i vissa startkonfigurationer har varje cirkel i hela packningen heltalskrökning. Geometri full av hemlig aritmetik.",
    },
    phi: {
      title: "Gyllene snittet & Fibonacci",
      tagline: "1, 1, 2, 3, 5, 8 … och förhållandet som gömmer sig överallt",
      body: "Varje term i Fibonaccis följd är summan av de två föregående. Kvoten av konsekutiva termer konvergerar mot φ = (1 + √5)/2 ≈ 1,618. Samma φ dyker upp i solroskärnornas spiraler, i kottar, i arkitekturens proportioner och, mindre tillförlitligt, i affischer om det.",
    },
    buffon: {
      title: "Pi ur Buffons nål",
      tagline: "Släpp nålar på linjerat papper, dela, få π",
      body: "Dra parallella linjer på avståndet d. Släpp slumpvis en nål av längd ℓ ≤ d. Sannolikheten att nålen korsar en linje är exakt 2ℓ/(πd). Så släpper du tusen nålar och räknar korsningarna kan du uppskatta π: en konstant från cirklar som dyker upp ur raka nålar på rakt papper.",
    },
    hilberthotel: {
      title: "Hilberts hotell",
      tagline: "Alltid ett rum till, även när det är fullt",
      body: "Tänk dig ett hotell med oändligt många rum, alla upptagna. En ny gäst kommer; be alla flytta ett rum uppåt, och rum 1 blir ledigt. Oändligt många nya gäster kommer; flytta var och en till sitt dubblerade rumsnummer och alla udda rum blir lediga. Oändligheten beter sig inte som något ändligt, och Hilberts hotell är den gladaste introduktionen till det.",
    },
    gabrielshorn: {
      title: "Gabriels horn",
      tagline: "Ändlig volym, oändlig yta",
      body: "Rotera kurvan y = 1/x kring x-axeln från x = 1 till oändligheten. Det resulterande hornet har ändlig volym (π kubikenheter), men oändlig yta. Du skulle kunna hälla π kubikenheter färg i det; du skulle aldrig kunna måla utsidan.",
    },
    cantor: {
      title: "Cantors diagonalargument",
      tagline: "Det finns fler reella tal än räknetal",
      body: "Anta att de reella talen mellan 0 och 1 kunde radas upp i en följd. Cantor visade hur man från varje sådan lista konstruerar ett reellt tal som saknas: ändra första siffran i första talet, andra i andra, och så vidare längs diagonalen. Det nya talet kan inte vara något av dem i listan. De reella talen är oräkneliga, och oändligheten finns i storlekar.",
    },
    godel: {
      title: "Gödels ofullständighet",
      tagline: "Det finns sanna påståenden inget system kan bevisa",
      body: "Kurt Gödel, 1931. I varje motsägelsefritt formellt system rikt nog att uttrycka aritmetik finns ett sant påstående som systemet självt inte kan bevisa. Tricket: bygg en mening som på systemets eget språk säger « jag är inte bevisbar ». Kunde du bevisa den vore den falsk; kan du det inte är den precis vad den påstår. Matematiken blir aldrig komplett som Hilbert hoppades.",
    },
    halting: {
      title: "Stopproblemet",
      tagline: "Inget program kan förutsäga alla andra",
      body: "Alan Turing, 1936. Anta en magisk funktion stannar(P, x) som avgör om programmet P stannar på indata x. Bygg ett nytt program H' som anropar stannar på sig självt och sedan gör motsatsen: stanna om stannar(H', H') säger loop, loopa om den säger stanna. Mata H' med sig självt. Motsägelse. Alltså finns ingen sådan universell avgörare. Den ursprungliga gränsen för vad datorer kan avgöra.",
    },
    pvsnp: {
      title: "P kontra NP",
      tagline: "Datavetenskapens största öppna fråga",
      body: "P är klassen problem en dator löser snabbt. NP är klassen där, givet ett svar, det går att verifiera snabbt. Är varje NP-problem i hemlighet i P? Decenniers forskning, ett Clay-pris på en miljon dollar, inget bevis åt något håll. Vore P = NP skulle varje kryptosystem falla och varje kortaste-väg-problem smälta. De flesta gissar P ≠ NP, men ingen vet.",
    },
    rsa: {
      title: "RSA & envägsfunktioner",
      tagline: "Att multiplicera är lätt; att faktorisera är omöjligt",
      body: "Rivest, Shamir, Adleman, 1977. Välj två gigantiska primtal p och q. Multiplicera: n = p · q. Vem som helst kan multiplicera, ingen kan dela tillbaka n utan enormt mycket räknande. Ur den asymmetrin kommer publik nyckel-kryptografi, digitala signaturer, säker bankhantering och krypterad chatt. Matematiken under varje TLS-handskakning.",
    },
    mobius: {
      title: "Möbiusband & Kleinflaska",
      tagline: "Ytor med bara en sida",
      body: "Ge en pappersremsa en halv vridning och limma ihop ändarna. Resultatet har en kant och en sida: en myra som går på ytan besöker « båda sidorna » utan att korsa kanten. I fyra dimensioner ger samma trick på ett rör Kleinflaskan: en sluten yta utan in- eller utsida. Leksaker, konst och topologins grund.",
    },
    eulerchar: {
      title: "Eulerkarakteristiken",
      tagline: "H − K + S = 2 för varje snäll polyeder",
      body: "Räkna hörn, dra bort kanter, lägg till sidor. För varje polyeder utan hål är svaret alltid 2: kub, dodekaeder, fotboll, ditt hus. Talet är en topologisk invariant: töj formen hur du vill, svaret står fast. Lägg till ett hål och det faller till 0. Topologi i en ekvation.",
    },
    konigsberg: {
      title: "Königsbergs broar",
      tagline: "Sju broar, en omöjlig promenad",
      body: "År 1736 bevisade Leonhard Euler att det inte går att korsa alla sju broar i Königsberg exakt en gång var. Beviset: reducera kartan till en graf; en eulerväg finns bara om högst två landmassor har udda antal broar. Königsberg hade fyra med udda grad. Med det argumentet uppfann Euler grafteorin.",
    },
    fourcolor: {
      title: "Fyrfärgssatsen",
      tagline: "Varje plan karta klarar sig med högst fyra färger",
      body: "Formulerad 1852, bevisad 1976 av Kenneth Appel och Wolfgang Haken. Varje uppdelning av planet i regioner kan färgas med högst fyra färger så att inga två grannregioner delar färg. Det var den första stora satsen verifierad med dator: den reducerar problemet till 1834 oundvikliga konfigurationer och kontrollerar var och en. I åratal stred matematiker om huruvida beviset « räknades på riktigt ».",
    },
    smallworld: {
      title: "Sex grader & små världar",
      tagline: "Vilka två personer som helst, sex handslag bort",
      body: "Stanley Milgrams experiment 1967 skickade brev tvärs över USA via personliga kontakter. Den genomsnittliga kedjan var ungefär sex länkar lång. År 1998 visade Duncan Watts och Steven Strogatz att det räcker att lägga in några slumpmässiga genvägar i ett regelbundet nätverk för att medellängden ska kollapsa till ungefär log(N) medan den lokala klustringen förblir hög. Sociala nätverk, hjärnor, elnät och internet lever alla i denna small-world-regim.",
    },
    riemann: {
      title: "Riemannhypotesen",
      tagline: "Varje icke-trivialt nollställe till ζ ligger på den kritiska linjen",
      body: "Riemanns zetafunktion ζ(s) = 1 + 1/2ˢ + 1/3ˢ + 1/4ˢ + … utvidgas till hela det komplexa planet. Nollställena som inte ligger vid de negativa jämna heltalen tycks alla sitta på en enda lodrät linje: realdel precis 1/2. Bernhard Riemann förmodade detta 1859 och ingen har bevisat eller motbevisat det sedan dess. Ett bevis skulle låsa fast primtalens fördelning; ett av de sju millennieproblemen, en miljon dollar i belöning.",
    },
    backprop: {
      title: "Backpropagation",
      tagline: "Gradientnedstigning på en kedjeregel",
      body: "Backpropagation är algoritmen som låter ett neuralt nätverk lära sig av sina misstag. Mata en ingång framåt genom lagren, jämför utgången med målet och gå sedan kedjeregeln baklänges för att, vikt för vikt, ta reda på hur mycket var och en ska ändras för att svaret ska bli närmare nästa gång. Hela den moderna AI-explosionen vilar på denna idé: bara multivariabel kalkyl plus en massa GPU:er. Upptäckt oberoende flera gånger; populariserad av Rumelhart, Hinton och Williams 1986.",
    },
  },
};
