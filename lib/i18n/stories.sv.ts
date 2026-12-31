import type { StoriesDict } from "./stories";

export const sv: StoriesDict = {
  sectionLabels: {
    cathedral: "Katedral",
    atelier: "Atelier",
    resonance: "Resonans",
    story: "Berättelse",
    explorer: "Utforskare",
    sandbox: "Sandlåda",
    sound: "Ljud",
  },
  pages: {
    mandelbrot: {
      pretitle: "Tema II · Kaos",
      title: "Mandelbrotmängden",
      tagline: "Kvadrera och addera. För evigt.",
      intro:
        "Ett av matematikens mest fotograferade objekt är visualiseringen av en absurt enkel regel. Nedan: vad regeln är, vad vi egentligen tittar på, och en knapp rakt in i Utforskaren för när du vill flyga.",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · Regeln",
          title: "Välj ett komplext tal, iterera sedan",
          body: "Välj ett godtyckligt komplext tal c. Starta en följd vid z₀ = 0 och tillämpa zₙ₊₁ = zₙ² + c om och om igen. Det är hela regeln. Vi ställer sedan en enda ja/nej-fråga: förblir följden begränsad, eller försvinner den till slut mot oändligheten? Mängden av värden c för vilka följden förblir begränsad: det är Mandelbrotmängden. Allt annat, inklusive den berömda bilden, är bara ett färgrikt svar på den frågan.",
        },
        {
          pretitle: "Steg två · Att betrakta banan",
          title: "Tre punkter, tre öden",
          body: "Det hjälper att faktiskt se följden. För ett c djupt inne i mängden drar sig banan samman kring en liten ögla och lämnar den aldrig. För ett c precis utanför driver banan utåt och exploderar inom en handfull steg. För ett c precis på randen dansar banan för evigt, utan att någonsin stanna eller fly. De tre animerade panelerna nedan visar dessa tre regimer sida vid sida.",
        },
        {
          pretitle: "Steg tre · Varför bilden är oändlig",
          title: "Randen förenklas aldrig",
          body: "När du väl färgar varje c efter hur snabbt dess bana flyr, tänds randen upp. Det häpnadsväckande faktum, bevisat av Tan Lei och andra, är att randen är självlik i djup mening: varhelst du zoomar in finner du nya små kopior av hela formen, omgivna av filigran som aldrig upprepas. Det är därför Utforskaren går ända ner till 10¹⁰ zoom: det finns verkligen något nytt på varje skala.",
        },
        {
          pretitle: "Steg fyra · Fixpunkterna",
          title: "Var matematiken gömmer sig",
          body: "Inuti den stora kardioiden i mitten konvergerar iterationen till en enda fixpunkt. Inuti varje rund skiva som hänger på den konvergerar iterationen till en 2-cykel, sedan en 4-cykel, sedan 8: samma periodfördubblingskaskad som hos den logistiska avbildningen. Mandelbrotmängden är, i en precis mening, en karta över var den logistiska berättelsen är lugn och var den kantrar till kaos. Två berömda kaotiska system, en bild.",
        },
      ],
    },
    life: {
      pretitle: "Tema III · Beräkning",
      title: "Conways Game of Life",
      tagline: "Fyra regler. Universum följer.",
      intro:
        "Martin Gardner presenterade Conways regler i sin spalt i Scientific American i oktober 1970. Två tidskriftssidor, fyra regelrader, och en gemenskap av matematiker har tillbringat femtio år med att upptäcka vad som redan låg i dem. Sandlådan låter dig rita och köra vilket mönster som helst, men först, de fyra reglerna i aktion.",
      ctaInteractive: "→ Öppna Sandlådan",
      sections: [
        {
          pretitle: "Steg ett · Reglerna",
          title: "Födelse, överlevnad, död, och inget annat",
          body: "Rutnätet är oändligt, varje cell är antingen levande eller död, och varje cell tittar på sina åtta grannar. Om en död cell omges av exakt tre levande grannar tänds den; om en levande cell redan har två eller tre runt sig går den hel vidare till nästa steg. Varje annat fall (för få grannar, för många grannar, inga grannar) dödar cellen. De fyra animerade demonstrationerna nedan visar varje regel utlösas på ett fem-gånger-fem-rutnät.",
        },
        {
          pretitle: "Steg två · Från regler till rörelse",
          title: "Glidaren vandrar",
          body: "Ett mönster av fem celler, Glidaren, är den minsta rörliga saken i Life. Se den ta sina steg. Efter fyra generationer har den återgått till sin ursprungliga form men förflyttats en cell diagonalt. Så fungerar rörelse i en värld utan begrepp om rörelse: en form som efter några tillämpningar av reglerna är lika med sig själv någon annanstans.",
        },
        {
          pretitle: "Steg tre · Från rörelse till beräkning",
          title: "Glidare bär information",
          body: "Om en glidare rör sig kan den siktas. Om den kan siktas kan den kollidera med andra glidare. Från kollisioner kan du bygga AND, OR, NOT, och från dessa varje boolesk krets. Människor har byggt Turingmaskiner, Game of Life-simulatorer och hela programmerbara datorer enbart av noggrant arrangerade glidare. Sandlådan har Gosper-glidarkanonen som förinställning: ett mönster som avfyrar en glidare var trettionde generation, för evigt.",
        },
        {
          pretitle: "Steg fyra · Vad detta säger oss",
          title: "Komplexitet behöver inga komplexa regler",
          body: "Det djupare påståendet är filosofiskt. Life visar att utarbetad struktur (rörelse, replikation, beräkning, till och med medvetande, om man tror på de starka versionerna) kan rymmas inom en regel liten nog att skrivas på ett vykort. Det är samma lärdom som NAND erbjuder för logiken och Regel 110 för cellulära automater. En liten primitiv, tillämpad med disciplin, räcker.",
        },
      ],
    },
    nand: {
      pretitle: "Tema · Logik",
      title: "Sheffer-strecket",
      tagline: "En grind räcker för all digital logik.",
      intro:
        "NAND-grinden är den enklaste datormaskinvara du kan hålla i huvudet. Byggaren låter dig växla mellan grindar och se deras NAND-skelett uppdateras i realtid.",
      ctaInteractive: "→ Öppna Byggaren",
      sections: [
        {
          pretitle: "Steg ett · Grinden",
          title: "Fyra rader, fastslagna 1913",
          body: "Henry Sheffers streck (a ↑ b) är negationen av AND. Den ger 1 om inte båda ingångarna är 1. Sheffers artikel från 1913 visade att denna enda operator (tillsammans med konstanter och variabler) kan uttrycka vilken sats som helst i klassisk boolesk logik. Charles Sanders Peirce hade tyst noterat samma faktum i ett opublicerat manuskript trettio år tidigare; båda kom fram till resultatet oberoende av varandra.",
        },
        {
          pretitle: "Steg två · Bygga allt annat",
          title: "Samma sten, många former",
          body: "Knepet är sammansättning. Skicka NAND:s utgång tillbaka in i en annan NAND, ibland koppla en kopia av en ingång till sig själv, och de fyra klassiska grindarna faller nästan omedelbart ut. NOT är en NAND. AND är två. OR är tre. XOR är fyra. Varje annat booleskt uttryck kan sedan sättas samman av dessa.",
        },
        {
          pretitle: "Steg tre · Varför chip bryr sig",
          title: "Ett hav av NAND-grindar i kisel",
          body: "CMOS-transistorer implementerar NAND med fyra transistorer, färre än AND eller OR. Eftersom varje booleskt uttryck reduceras till NAND-grindar syntetiserar chipdesigner ofta en hel krets enbart av dem: en rad identiska NAND-celler, kopplade till adderare, multiplexrar, minne, så småningom en CPU. Varje modern dator är, fysiskt, Sheffer-strecket itererat några miljarder gånger.",
        },
        {
          pretitle: "Steg fyra · Den andra sidan",
          title: "NAND vann chippet, NOR vann Månen",
          body: "NOR (¬(a ∨ b)) är den andra funktionellt fullständiga ensamgrinden. Apollo Guidance Computer som landade människor på Månen var helt byggd av NOR-grindar. NAND vann konsumentchipsracet; NOR vann Månen. Två sätt att bygga ett universum: välj en sida.",
        },
      ],
    },
    iota: {
      pretitle: "Tema · Beräkning",
      title: "Iota-kombinatorn",
      tagline: "En symbol, Turing-fullständig.",
      intro:
        "Iota är den enklaste kända basen med en enda kombinator: en enda omskrivningsregel ur vilken varje beräkningsbar funktion följer. Reduceraren läser vilket SKI- eller Iota-uttryck som helst och skriver om det, steg för steg, till dess normalform.",
      ctaInteractive: "→ Öppna Reduceraren",
      sections: [
        {
          pretitle: "Steg ett · Kombinatorisk logik",
          title: "Två bokstäver som beräknar allt",
          body: "På 1920-talet visade Moses Schönfinkel och Haskell Curry att all beräkning kunde byggas från två små regler. Kalla dem S och K. De tar andra saker som indata och arrangerar om dem: inga variabler krävs. Tillsammans bildar de SKI-kombinatorkalkylen, som bevisligen är lika kraftfull som varje lambdakalkyl, varje programmeringsspråk, varje Turingmaskin.",
        },
        {
          pretitle: "Steg två · En symbol",
          title: "Chris Barkers Iota",
          body: "År 2001 fann Chris Barker en enda kombinator som innehåller både S och K. Han kallade den Iota (ι, ℩) och definierade den som ι x = x S K. Från den enda raden kan både S och K härledas på nytt. Tillämpa Iota på Iota i ett specifikt mönster och S faller ut. Ett annat mönster ger K. Med inget annat än symbolen ι och parenteser kan vilken beräkningsbar funktion som helst uttryckas.",
        },
        {
          pretitle: "Steg tre · Bevisets form",
          title: "Universalitet i en enda symbol",
          body: "Argumentet är kort. Iotas definition ger x S K när den tillämpas på x. Välj x smart (Iota igen, tillämpad på Iota, tillämpad på Iota) och uppvecklingen skalar av lager efter lager tills bara K återstår. Välj ett annat mönster och bara S återstår. Eftersom S och K tillsammans är Turing-fullständiga (Schönfinkel, 1924) och Iota producerar båda, måste Iota ensam också vara det.",
        },
        {
          pretitle: "Steg fyra · Varför det spelar roll",
          title: "Ett filosofiskt kvitto",
          body: "Iota producerar inte snabba eller läsbara program: den producerar existensbevis. Varje algoritm som kan skrivas i något språk kan kodas som ett Iota-uttryck. Reduceraren i nästa rum låter dig skriva ett uttryck och se det skrivas om, steg för steg, till sin normalform (när en sådan existerar). Det är beräkning i sin mest avskalade form: en enda symbol, en enda regel, hela matematiken.",
        },
      ],
    },
    rule110: {
      pretitle: "Tema · Beräkning",
      title: "Regel 110",
      tagline: "En åttabitarsregel, bevisligen universell.",
      intro:
        "En byte av regel, tillämpad på en rad av bitar, räcker för att koda vilken beräkning som helst. Simulatorn låter dig ändra regel, frö och hastighet i realtid.",
      ctaInteractive: "→ Öppna Simulatorn",
      sections: [
        {
          pretitle: "Steg ett · Uppställningen",
          title: "En rad celler, en regel, upprepa",
          body: "En elementär cellulär automat körs på en rad celler, var och en svart eller vit. Nästa generation ritas under: varje cell tittar på sig själv och sina två omedelbara grannar (tre celler) och avgör sin färg enligt en fast regel. Åtta möjliga grannskapsmönster; för var och en, ett en-bits svar. Åtta bitar = en byte = en av 256 möjliga regler. Stephen Wolfram numrerade dem 0 till 255 i binär form.",
        },
        {
          pretitle: "Steg två · Att läsa regel 110",
          title: "Åtta mönster, en byte",
          body: "Skriv ner de åtta tre-cells-mönstren i fallande binär ordning: 111, 110, 101, …, 000. Under varje mönster, skriv nästa-generations-värdet för mittcellen. Läs raden av svar som ett enda binärt tal: för regel 110 blir det 01101110, vilket är 110 i decimalform. Regeln är just den byten.",
        },
        {
          pretitle: "Steg tre · En pixel odlar ett universum",
          title: "Starta från en enda prick",
          body: "Sätt en enda svart cell på översta raden, allt annat vitt. Tillämpa regeln; rita nästa generation under. Upprepa under några hundra rader. Med regel 110 är resultatet varken det tråkiga helsvarta/helvita som regler som 0 eller 255 ger, eller den enkla Sierpiński som regel 90 ger: det är en permanent rörlig trafik av triangulära glidare mot en randig bakgrund, lagrad till något som genuint aldrig stannar.",
        },
        {
          pretitle: "Steg fyra · Cooks bevis",
          title: "Det är, bevisligen, en dator",
          body: "I slutet av 1990-talet visade Matthew Cook hur man arrangerar specifika glidarmönster i regel 110 så att deras kollisioner fungerar som logiska grindar, och sedan hur man monterar ett fungerande cykliskt taggsystem, som självt är Turing-fullständigt. Beviset är invecklat, men slutsatsen är ren: denna åttabitarsregel, tillämpad på en rad bitar, är universell. Vilken beräkning du än kan göra, kan du göra den i regel 110.",
        },
      ],
    },
    logistic: {
      pretitle: "Tema · Kaos",
      title: "Den logistiska avbildningen",
      tagline: "En oskyldig formel där ordning tippar över i kaos.",
      intro:
        "En fickformat modell för nästa års befolkning som, med ett enda reglage vridet, blir det mest studerade stycket kaos i matematiken. Utforskaren låter dig vrida det reglaget i realtid.",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · Formeln",
          title: "En formel för morgondagens befolkning",
          body: "Pierre-François Verhulsts logistiska ekvation från 1845, samplad i diskret tid, ger avbildningen xₙ₊₁ = r · xₙ · (1 − xₙ). Läs x som en bråkdel av bärkraften mellan 0 och 1; r som tillväxttakten. Termen (1 − x) är bromsen: för många individer svälter nästa generation. Med 0 ≤ r ≤ 4 förblir iterationen begränsad.",
        },
        {
          pretitle: "Steg två · Från fred till kaos",
          title: "Fördubbling, fördubbling, borta",
          body: "För r under 1 dör varje befolkning ut. Från 1 upp till 3 stabiliserar den sig kring en enda fixpunkt, en stadig befolkning. Vid r = 3 förlorar fixpunkten sin stabilitet och delas i en 2-cykel: i år upp, nästa år ner. Vid r ≈ 3.449 blir 2-cykeln en 4-cykel, vid r ≈ 3.544 en 8-cykel, och fördubblingarna staplas allt snabbare tills r ≈ 3.56995, där systemet slutligen faller i kaos.",
        },
        {
          pretitle: "Steg tre · Feigenbaums universella konstant",
          title: "Ett tal som färdas mellan system",
          body: "Mät förhållandet mellan längderna av två på varandra följande fördubblingsintervall. Talet som kommer ut är δ ≈ 4.66920…, Mitchell Feigenbaums konstant. Det häpnadsväckande faktumet är att samma konstant dyker upp i helt orelaterade system: Hénon-avbildningen, Duffing-oscillatorn, även experimentell vätskekonvektion. Periodfördubbling är en universell väg till kaos, och δ är dess fingeravtryck.",
        },
        {
          pretitle: "Steg fyra · Öar av ordning",
          title: "Där lugnet gömmer sig inuti kaoset",
          body: "Inuti den kaotiska regimen stabiliserar systemet sig plötsligt tillbaka till en stabil 3-cykel vid r ≈ 1 + √8 ≈ 3.8284. Därifrån fördubblas den igen (period 6, 12, 24) och åter in i kaos. Li-Yorke-satsen gör poängen rigorös: 'period tre implicerar kaos.' Robert Mays artikel från 1976, 'Simple mathematical models with very complicated dynamics', lade hela historien framför biologerna. Den har inte lämnat sedan dess.",
        },
      ],
    },
    lorenz: {
      pretitle: "Tema · Kaos",
      title: "Lorenz-attraktorn",
      tagline: "Tre rader kod, en fjäril.",
      intro:
        "En leksaksmodell av atmosfären som av en slump uppfann kaosteorin. Utforskaren integrerar ekvationerna i realtid och låter dig se banan vägra att upprepa sig.",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · En leksaksatmosfär",
          title: "Lorenz, 1963",
          body: "Edward Lorenz, meteorolog vid MIT, försökte simulera konvektion: luft som värms underifrån och kyls ovanifrån. Margaret Hamilton hade programmerat de tidigare väderkörningarna; Ellen Fetter körde beräkningarna bakom trekvationsmodellen. Han skar ner problemet till tre variabler och tre ekvationer. Artikeln från 1963, 'Deterministic Nonperiodic Flow', hävdade att även denna drastiska förenkling kunde bete sig oförutsägbart. Artikeln förblev till stor del oläst i ett decennium.",
        },
        {
          pretitle: "Steg två · De tre ekvationerna",
          title: "Tre kopplade rader",
          body: "dx/dt = σ(y − x). dy/dt = x(ρ − z) − y. dz/dt = xy − βz. σ är Prandtl-talet, ρ Rayleigh-talet, β det geometriska bildförhållandet. De berömda kaotiska värdena är σ = 10, ρ = 28, β = 8/3, fastslagna av Lorenz själv. Ändra ρ och systemet löper genom en lång katalog av beteenden (fixpunkter, periodiska banor, övergående kaos) innan det når den kanoniska fjärilen.",
        },
        {
          pretitle: "Steg tre · Fjärilen",
          title: "En attraktor i 3D",
          body: "Integrera framåt i tiden och banan slingrar sig kring två instabila jämviktslägen, hoppande mellan dem i en sekvens som aldrig upprepas. Formen, i tre dimensioner, ser ut som en fjärils vingar, därav namnet. Attraktorn är varken en kurva eller en yta; dess Hausdorff-dimension är cirka 2.06. Det är en sällsam attraktor: tät i sig själv, aldrig sluten, fraktal på varje skala.",
        },
        {
          pretitle: "Steg fyra · Känsligt beroende",
          title: "Varför väderprognoser har en horisont",
          body: "Ta två startpunkter som skiljer sig med en del på hundratusen. Efter en kort tid är de två banorna helt okorrelerade. Lorenz formaliserade detta som känsligt beroende av begynnelsevillkoren; den ledande Lyapunov-exponenten är positiv. I en föreläsning 1972 frågade han om 'en fjäril som slår med vingarna i Brasilien kan utlösa en tornado i Texas' och gav metaforen som definierade fältet. Anledningen till att väderprognoser förfaller efter ungefär två veckor är samma exponent, i den verkliga atmosfären.",
        },
      ],
    },
    fourier: {
      pretitle: "Tema · Analys",
      title: "Fouriertransformen",
      tagline: "Varje signal är en summa av sinusvågor.",
      intro:
        "Ett av de djupaste enskilda fakta i matematiken, och den tysta motorn bakom MP3, JPEG, Wi-Fi och MRT. Utforskaren låter dig lägga till övertoner en i taget och se en fyrkantvåg framträda ur rena sinusfunktioner.",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · Fouriers påstående",
          title: "Värmeledning, 1822",
          body: "Joseph Fourier publicerade sin 'Analytical Theory of Heat' 1822. För att lösa värmeledningsekvationen gjorde han ett uppseendeväckande påstående: vilken funktion som helst, kontinuerlig eller hoppig, kan skrivas som en summa av rena sinus- och cosinusfunktioner. Hans tids matematiker trodde honom inte. Det krävdes ett halvt århundrade av förfining (Dirichlet, Riemann, Lebesgue) innan påståendet stabiliserades till en sats.",
        },
        {
          pretitle: "Steg två · Receptet",
          title: "Summa av rena toner",
          body: "För en periodisk funktion: en Fourierserie, en summa över diskreta frekvenser. För en godtycklig integrerbar funktion: en Fouriertransform f̂(ξ) = ∫ f(t) e^(−2πi ξ t) dt, ett kontinuerligt spektrum. Båda säger samma sak på olika sätt: en signal i tid, hur komplicerad som helst, sönderfaller i rena svängningar. Ett ackord blir sina toner. Ett fotografi blir sina ränder.",
        },
        {
          pretitle: "Steg tre · Varför din telefon fungerar",
          title: "Gömd inuti MP3, JPEG, MRT, Wi-Fi",
          body: "Identifiera vilka frekvenser som är viktiga; kasta resten; komprimera. MP3 behåller de hörbara banden och kastar det örat inte kan höra. JPEG delar en bild i 8×8-block och behåller de dominerande rumsliga frekvenserna. MRT-skannrar mäter fysiskt sampel i frekvensrum och invers-Fouriertransformerar tillbaka till anatomi. Wi-Fi och 5G använder OFDM och packar data på tusentals bärfrekvenser parallellt. Cooley-Tukey-FFT:n (1965) gjorde allt detta tillräckligt snabbt för att vara praktiskt.",
        },
        {
          pretitle: "Steg fyra · Osäkerhetsavvägningen",
          title: "Skarpare i tid, suddigare i frekvens",
          body: "Klämma in en signal i ett smalt tidsfönster och dess Fouriertransform smetar nödvändigtvis ut sig över många frekvenser, och vice versa. Detta är inte teknik; det är matematik. Gaussfunktionen sitter vid avvägningens optimum: den är sin egen Fouriertransform. Samma olikhet blir, inom fysiken, Heisenbergs osäkerhetsprincip. Tid och frekvens är duala koordinater; du kan inte skärpa båda samtidigt.",
        },
      ],
    },
    godel: {
      pretitle: "Ämne · Paradox",
      title: "Gödels ofullständighet",
      tagline: "Matematiken kommer aldrig att bli fullständig.",
      intro:
        "Kurt Gödel, Wien, 1931. I varje konsistent formellt system rikt nog att uttrycka aritmetik finns det sanna utsagor som systemet självt inte kan bevisa. Utforskaren guidar dig genom Gödel-numrering och konstruktionen av den självrefererande satsen G som, i aritmetik, säger «jag är inte bevisbar».",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · Hilberts dröm",
          title: "Mekanisera all matematik",
          body: "Tidigt 1900-tal. Whitehead och Russells Principia Mathematica (1910-1913) försökte härleda varje aritmetisk sats från ett enda torn av logiska axiom. David Hilbert begärde, i sitt Parisprogram 1900 och sedan i sin formalistiska offensiv på 1920-talet, ett ändligt, mekaniskt system där varje sann utsaga kunde bevisas och vars konsistens kunde bevisas inifrån. En fullständig, konsistent, avgörbar formell matematik. Vem som helst med papper och tålamod kunde, i princip, avgöra varje matematisk fråga. Det var drömmen.",
        },
        {
          pretitle: "Steg två · Gödel-numrering",
          title: "Aritmetik som talar om sig själv",
          body: "Gödels första drag var ett kodningstrick. Tilldela varje symbol i det formella språket ett nummer: ¬ → 1, ∨ → 2, ∀ → 3, =, +, ·, parenteser, variabler och så vidare. Koda sedan en hel formel (s₁, s₂, …, sₖ) som det enda naturliga talet 2^s₁ · 3^s₂ · 5^s₃ · … med på varandra följande primtal. Genom primfaktoriseringens entydighet är kodningen reversibel. Bevis, sekvenser av formler, får också nummer. Plötsligt blir egenskaper som «x är ett bevis för y» aritmetiska predikat Prov(x, y) som det formella systemet kan uttrycka om sina egna utsagor.",
        },
        {
          pretitle: "Steg tre · Diagonaltricket",
          title: "G säger: «G är inte bevisbar»",
          body: "Med hjälp av diagonallemmat, direkt nedärvt från Cantors diagonalargument 1891, konstruerade Gödel en sats G vars Gödel-nummer är ⌜G⌝, och som är aritmetiskt ekvivalent med ¬∃x Prov(x, ⌜G⌝): «inget tal x är ett bevis för formeln med Gödel-nummer ⌜G⌝». På klarspråk: G säger «jag är inte bevisbar i detta system». Nu kommer kniven. Om G är bevisbar, så bevisar systemet en falsk utsaga och är inkonsistent. Om G är obevisbar, så är det G påstår exakt sant, men systemet kan inte bevisa det. Hur som helst kollapsar Hilberts dröm om en fullständig konsistent aritmetik. Den andra ofullständighetssatsen följer nästan omedelbart: ett sådant system kan inte bevisa sin egen konsistens, för om det kunde, skulle det också bevisa G, vilket motsäger den första.",
        },
        {
          pretitle: "Steg fyra · Vart det spred sig",
          title: "Tarski, Turing, Church och varje bevisassistent sedan dess",
          body: "Samma diagonaltrick fortsätter att dyka upp. Alfred Tarski (1933) bevisade att sanning i aritmetik inte är definierbar inom aritmetik: sanningens odefinierbarhet. Alan Turing (1936) visade att stoppproblemet är oavgörbart genom att diagonalisera över Turingmaskiner. Alonzo Church (1936) bevisade att första ordningens logik själv är oavgörbar. Varje resultat är, strukturellt, en kusin till Gödels: ett system rikt nog att beskriva sig själv innehåller en fråga som det inte kan besvara om sig själv. Moderna bevisassistenter (Coq, Lean, Isabelle, HOL) verkar under Gödels gränser: de kan mekanisera enorma mängder matematik, men kan inte bevisa sin egen konsistens, och det finns konkreta talteoretiska utsagor (Goodsteins sats, Paris-Harrington) som är sanna och bevisligen obevisbara i Peano-aritmetik. Drömmen är borta; byggnaden är större än någonsin.",
        },
      ],
    },
    halting: {
      pretitle: "Ämne · Beräkning",
      title: "Stoppproblemet",
      tagline: "Inget program kan förutsäga varje annat program.",
      intro:
        "Alan Turing, 1936. Givet ett program P och en indata x, kan vi alltid avgöra om P stannar på x? Turing sade nej, och bevisade det med ett självrefererande diagonaltrick som ingen maskin kan undvika. Utforskaren kör en handfull leksaksprogram på ett litet band så att du kan se några avslutas, andra köra för evigt, och ett program, diagonalen D, vrida sig till den motsägelse som Turing skrev ned.",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · Frågan",
          title: "Stannar P på x?",
          body: "Givet källkoden för ett program P och en indata x, avgör om P till slut avslutas eller om det kör för evigt. Det låter som något en tillräckligt klyftig analysator alltid borde kunna avgöra: program är trots allt ändliga teckensträngar, och en dator kan simulera dem. David Hilbert frågade, i sitt Entscheidungsproblem 1928, efter exakt en sådan universell beslutsprocedur. I mitten av 1930-talet närmade sig Alonzo Church (via λ-kalkylen) och Alan Turing (via det vi nu kallar Turingmaskiner) samma svar från motsatta håll.",
        },
        {
          pretitle: "Steg två · Turings motsägelse",
          title: "Antag halts(P, x), bygg sedan D",
          body: "Antag, för motsägelse, att det existerar en total beräkningsbar funktion halts(P, x) som returnerar ⊤ när P stannar på indata x och ⊥ annars. Då kan vi skriva ett nytt program D(P): beräkna halts(P, P); om det returnerar ⊤, loopa för evigt; om det returnerar ⊥, stanna omedelbart. D är tillåtet: varje steg är beräkningsbart enligt antagandet. Fråga nu: vad returnerar halts(D, D)? Om halts(D, D) = ⊤, så loopar D enligt sin definition på indata D, alltså stannar D inte på D, vilket motsäger ⊤. Om halts(D, D) = ⊥, så stannar D på D, vilket motsäger ⊥. Vilket svar som helst bryter definitionen, så inget sådant halts kan existera. (Turing 1936, ‘On Computable Numbers, with an Application to the Entscheidungsproblem’.)",
        },
        {
          pretitle: "Steg tre · Diagonalisering i förklädnad",
          title: "Cantor, Gödel, Turing: samma drag",
          body: "Samma trick driver Cantors diagonal (bygg ett reellt tal som skiljer sig från det n-te listade reella talet i den n-te siffran), Gödels första ofullständighetssats (bygg en sats som säger ‘jag är inte bevisbar’) och Turings stoppargument (bygg ett program som gör motsatsen av vad avgöraren säger). Varje konstruktion lägger kandidaterna i en lista och läser nerför diagonalen för att smida ett objekt listan inte kan innehålla. Stoppproblemet var det första konkreta beslutsproblemet som bevisades vara oavgörbart: ögonblicket då beräkningens gränser blev en sats.",
        },
        {
          pretitle: "Steg fyra · Varför det spelar roll idag",
          title: "Rices sats och de praktiska följderna",
          body: "Rices sats (Henry Gordon Rice, 1953) generaliserar Turing: varje icke-trivial semantisk egenskap hos program (‘returnerar det någonsin noll?’, ‘läcker det minne?’, ‘är det skadligt?’) är oavgörbar. Statiska analysatorer måste därför approximera: de överrapporterar (falska positiva) eller underrapporterar (missade buggar), aldrig både rena och kompletta. Kompilatorer slår av med timeout vid optimering och vägrar inlina bortom en heuristik. Antivirusmotorer kan aldrig fånga all skadlig kod i allmänhet. Molnets autoskalare kan inte lova att ett inlämnat jobb stannar; de sätter ett tak på CPU-tid istället. Stoppproblemet är ingen kuriositet: det är väggen som varje program-om-program till slut springer in i.",
        },
      ],
    },
    pvsnp: {
      pretitle: "Ämne · Beräkning",
      title: "P kontra NP",
      tagline: "Datavetenskapens största öppna fråga.",
      intro:
        "Vissa problem är lätta att lösa. Andra är lätta att kontrollera när någon räcker dig svaret. P kontra NP frågar om dessa två klasser i hemlighet är desamma, och ett ja skulle krossa modern kryptografi. Utforskaren är en liten 3-SAT-lösare som låter dig se varför verifiering är trivial men sökning brutal: släpp in en formel, följ sedan DPLL nerför backtracking-trädet medan den prövar tilldelningar och beskär hela grenar med en enda motsägelse.",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · Två klasser av problem",
          title: "Snabbt lösbara mot snabbt verifierbara",
          body: "P är klassen av beslutsproblem som en deterministisk maskin kan lösa i polynomiell tid: multiplicera två tal, sortera en lista, kontrollera om en graf är sammanhängande. NP är klassen där en polynomiell-tidsmaskin, givet en kandidatlösning, kan verifiera att svaret är korrekt. De två är inte uppenbart desamma. Sudoku är skolboksexemplet: att fylla i ett 9×9-rutnät är genuint svårt, men om en vän räcker dig ett färdigt rutnät kan du bekräfta varje rad, kolumn och box med ett enda linjärt svep. Det svåra är att hitta lösningen; det lätta är att kontrollera den.",
        },
        {
          pretitle: "Steg två · NP-fullständighet",
          title: "Cook 1971, Karp 1972, Levin oberoende",
          body: "År 1971 bevisade Stephen Cook Cook-Levins sats: varje problem i NP reduceras i polynomiell tid till boolesk satisfierbarhet (SAT). Leonid Levin publicerade samma resultat oberoende i Sovjetunionen. Ett år senare visade Richard Karp att 21 klassiska problem (3-SAT, Hamiltonsk väg, klick, delmängdssumma, beslutsversionen av handelsresande) alla är polynomiellt-tids ömsesidigt reducerbara. Idag löper listan ut i tusental: N×N-sudoku, Tetris, generaliserad minröjare, även gittermodeller för proteinveckning tillhör samma ekvivalensklass. Lös ett effektivt och du har löst dem alla. Cook-Karp-Levin-reduktioner förvandlade en fråga om ett problem till en fråga om varje intressant sökproblem på en gång.",
        },
        {
          pretitle: "Steg tre · Tänk om P = NP?",
          title: "Kryptografin faller, biologin böjer sig, universum blir tråkigt",
          body: "En polynomiell-tidsalgoritm för 3-SAT skulle, sammansatt med Karp-reduktioner, knäcka RSA (faktorisering blir görbar), bryta elliptisk-kurv-kryptografi, dekryptera varje TLS-session som någonsin spelats in, och förfalska varje digital signatur. Proteinveckning skulle kollapsa till en polynomiell-tidsuppslagning. Optimal schemaläggning, optimal kompilatorregistertilldelning, optimal ruttplanering: alla NP-svåra problem som ingenjörer för närvarande approximerar skulle ha exakta polynomiella lösningar. De flesta datavetare satsar emot: Scott Aaronsons enkät i fältet ger >80 % på P ≠ NP. Men varken ett bevis eller en motbevisning finns. Klassinnehållet vi känner till är P ⊆ NP ⊆ PSPACE ⊆ EXP, med P ⊊ EXP bevisat av tidshierarkisatsen, så minst en av dessa inklusioner är strikt, men ingen vet vilken.",
        },
        {
          pretitle: "Steg fyra · Miljondollarpriset",
          title: "Clays millennieproblem, 2000",
          body: "Clay Mathematics Institute utsåg P kontra NP till ett av de sju millennieprisproblemen i maj 2000, med en belöning på 1 000 000 dollar för en korrekt lösning åt vilket håll som helst. Det är det enda av de sju som direkt berör vardagsteknik. Dussintals falska bevis cirkulerar varje år: Vinay Deolalikars tillkännagivande 2010 var det mest framträdande färska försöket och föll samman inom veckor. Den gemensamma förväntan är att svaret är P ≠ NP. Den olösta frågan är inte vad svaret är, utan varför, och vilket fragment av matematiken som visar sig innehålla den rätta nedre-gränstekniken. Fyrtio plus år av barriärer (relativisering, naturliga bevis, algebrisering) säger att det inte kommer från någon metod vi för närvarande känner.",
        },
      ],
    },
    rsa: {
      pretitle: "Ämne · Beräkning",
      title: "RSA och envägsfunktioner",
      tagline: "Att multiplicera är lätt. Att faktorisera är omöjligt.",
      intro:
        "Rivest, Shamir och Adleman, 1977: det första publicerade publika nyckelkryptosystemet och, nästan ett halvt sekel senare, fortfarande det som säkrar större delen av det fungerande internet. Utforskaren går igenom en komplett RSA-nyckelgenerering, kryptering och dekryptering på små tal så att du kan se varje steg: välj primtal, härled de publika och privata exponenterna, kryptera sedan ett meddelande och se hur samma matematik skalar av det igen.",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · Asymmetrin",
          title: "Envägsfunktioner: lätt framåt, svår bakåt",
          body: "Att multiplicera två enorma primtal p och q är snabbt: några millisekunder på en telefon. Att återvinna p och q ur deras produkt n = p · q är det inte: den bästa kända klassiska algoritmen (det allmänna talkroppssållet) körs i subexponentiell men superpolynomiell tid, och ett 2048-bitars n ligger bekvämt utom räckhåll för varje maskin som någonsin byggts. Denna envägsegenskap (billig framåt, ruinerande dyr bakåt) är grunden för publik-nyckelkryptografi. RSA klär upp asymmetrin så att en publik nyckel kan delas ut till vem som helst och endast innehavaren av den matchande privata nyckeln kan läsa vad som skrevs tillbaka.",
        },
        {
          pretitle: "Steg två · Nyckelgenerering",
          title: "Välj e, härled d via utökade Euklides",
          body: "Beräkna φ(n) = (p − 1)(q − 1), Eulers totientfunktion, antalet heltal i [1, n] som är relativt prima med n. Välj en liten publik exponent e relativt prim med φ(n); 65537 är det kanoniska valet eftersom det är prim, har endast två bitar satta och överlever varje känd lågexponentattack. Beräkna sedan den privata exponenten d = e⁻¹ mod φ(n) med den utökade Euklidiska algoritmen: den returnerar Bézout-koefficienter (x, y) med e·x + φ(n)·y = 1, och reducering av x mod φ(n) ger d. Den publika nyckeln är paret (n, e); den privata nyckeln är (n, d). Kasta bort p och q när d är i hand.",
        },
        {
          pretitle: "Steg tre · Kryptera och dekryptera",
          title: "c = m^e mod n,   m = c^d mod n",
          body: "Behandla klartexten m som ett heltal i [0, n). Chiffertexten är c = m^e mod n; dekryptering är m = c^d mod n. Anledningen till att det fungerar kommer direkt från Euler och Fermat: eftersom ed ≡ 1 mod φ(n) har vi m^(ed) = m^(1 + kφ(n)) ≡ m mod n för varje m relativt prim med n (Eulers sats), och ett kort argument med kinesiska restsatsen utökar identiteten till varje m i [0, n). Kvadrera-och-multiplicera förvandlar de enorma exponenterna till några tusen modulära multiplikationer: snabbt i praktiken, matematiskt exakt.",
        },
        {
          pretitle: "Steg fyra · Var det står idag",
          title: "Från TLS till postkvantmigrationen",
          body: "RSA är matematiken under varje TLS-handslag din webbläsare fortfarande förhandlar med ett RSA-certifikat, under SSH-värdnycklar, under kodsigneringskedjorna som autentiserar appar från Apple och Google, under elektroniska pass och de tidiga generationerna av blockkedjor. Men 1994 skrev Peter Shor ner en kvantalgoritm som faktoriserar heltal i polynomiell tid: givet en tillräckligt stor feltolerant kvantdator bryts RSA. Ingen sådan finns ännu, men tidslinjen är osäker nog att NIST har standardiserat postkvant-ersättningar (CRYSTALS-Kyber för nyckelutbyte 2024, CRYSTALS-Dilithium för signaturer) och den globala migrationen är redan i gång.",
        },
      ],
    },
    mobius: {
      pretitle: "Ämne · Geometri",
      title: "Möbiusband och Kleinflaska",
      tagline: "Ytor med bara en sida.",
      intro:
        "Ta en pappersremsa, ge den en halv vridning, limma ihop ändarna, och du har en yta med en sida och en kant. Utforskaren renderar ett roterande 3-D Möbiusband som du kan skära längs olika förhållanden för att se vad som faller ut: skär längs mitten och det förblir i ett stycke; skär längs tredjedelen och du får två ihopflätade ringar. En knapp växlar till Kleinflaskan, den slutna analogen som behöver fyra dimensioner för att leva utan att korsa sig själv.",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · Halvvridningen",
          title: "Limma ändarna med en vändning",
          body: "Ta en rektangulär pappersremsa. Ge den ena änden en halv vridning (180°) innan du limmar fast den i den andra. Resultatet har en kant och en sida. Vandra längs den med en penna och du täcker vad som ser ut som båda 'sidorna' utan att någonsin korsa randen; spåra kanten och du återvänder dit du började efter att ha gått runt två varv. Upptäckt oberoende av August Ferdinand Möbius och Johann Benedict Listing 1858: den första icke-orienterbara ytan som någonsin explicit skrevs ned. Dess Euler-karakteristik är χ = 0.",
        },
        {
          pretitle: "Steg två · Saxöverraskningar",
          title: "Vad saxen avslöjar om topologin",
          body: "Skär Möbiusbandet längs mitten. Det faller inte isär: du får ett längre band med två fulla vridningar (fyra halvvridningar), och avgörande nog är det bandet tvåsidigt igen. Skär ett Möbiusband en tredjedel in från ena kanten, och håll snittet parallellt med kanten hela vägen runt, och saxen färdas två varv innan slingan sluts. Ut kommer två sammanflätade ringar: ett smalare, färskt Möbiusband (fortfarande med en halv vridning) och en längre tvåsidig ring med två halva vridningar (inte längre ett Möbiusband), länkade genom varandra. Topologin är full av sådana överraskningar: den globala vridningen gömd av lokal planhet.",
        },
        {
          pretitle: "Steg tre · Kleinflaskan",
          title: "Felix Klein, 1882",
          body: "Ta nu ett rör och limma ena änden mot den andra efter att ha trätt den genom rörets vägg, så att cirklarna matchas med motsatt orientering. I fyrdimensionellt rum är detta en helt slät, sluten, icke-orienterbar yta: ingen rand, ingen insida, ingen utsida. Felix Klein beskrev den 1882. I tre dimensioner tvingar trädningen röret att passera genom sig självt, så varje glas-Kleinflaska du någonsin sett är en immersion, inte en äkta inbäddning. Limma ihop två Möbiusband längs deras enda kanter och resultatet är exakt en Kleinflaska.",
        },
        {
          pretitle: "Steg fyra · Var de lever",
          title: "Från remdrifter till kemi",
          body: "Möbiusband dyker upp som transportband och skrivarremmar (slitaget fördelas över hela ytan, dubbel livslängd), som Max Bills Endless Ribbon-skulpturer, som Möbiusmotstånd som upphäver sin egen självinduktans, som supraledande mikrovågs-Möbiusvågledare, och, sedan 2003, som Möbius-aromatiska molekyler syntetiserade av Rainer Herges. Den välbekanta återvinningstriangeln är, strängt taget, ett Möbiusband med tre halva vridningar, fortfarande ensidigt, men mer vridet än det klassiska bandet med en halv vridning. Framför allt är Möbiusbandet och Kleinflaskan ingångarna till klassificeringen av ytor: satsen att varje sluten yta är bestämd upp till homeomorfi av kön, orienterbarhet och ett enda heltal χ.",
        },
      ],
    },
    eulerchar: {
      pretitle: "Ämne · Geometri",
      title: "Eulers karakteristik",
      tagline: "V − E + F = 2, oavsett form.",
      intro:
        "Descartes skrev ned det 1639 och Euler återupptäckte det ett sekel senare: räkna hörnen, kanterna och sidorna på vilken konvex polyeder som helst och V − E + F är alltid 2. Utforskaren bläddrar genom de platonska och arkimediska kropparna och räknar V, E, F i realtid: du ser formeln hålla över kub, dodekaeder och fotboll. Böj sedan ytan runt en munk och se konstanten ändras.",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · Räkna hörn, kanter, sidor",
          title: "Konstanten som vägrar röra sig",
          body: "Ta en kub: 8 hörn, 12 kanter, 6 sidor. Subtrahera och addera: 8 − 12 + 6 = 2. Pröva en tetraeder: 4 − 6 + 4 = 2. Fotbollen (en stympad ikosaeder, tolv femhörningar och tjugo sexhörningar sydda längs sina kanter) har 60 hörn, 90 kanter, 32 sidor, och 60 − 90 + 32 = 2 igen. Bläddra genom varje platonsk och arkimedisk kropp grekerna någonsin ritade, och svaret är detsamma. Konstanten är inget sammanträffande.",
        },
        {
          pretitle: "Steg två · Topologi, inte geometri",
          title: "Pressa ihop kuben till en sfär",
          body: "Blås upp kuben tills den buktar ut till en perfekt sfär. Hörnen rundas av, de raka kanterna kröks, de plana sidorna puffar utåt: V − E + F är fortfarande 2. Detsamma gäller om du kramar den till en pannkaka, vrider den till ett ägg eller drar den till vilken form du vill, så länge du inte river, limmar eller slår ett hål. Talet beror endast på topologin. χ = 2 för varje form som topologiskt är ekvivalent med en sfär: för ytan av varje konvex polyeder, varje slät ovoid, varje potatis.",
        },
        {
          pretitle: "Steg tre · Hål sänker det",
          title: "Varje handtag kostar dig två",
          body: "Vira nu ytan runt en munk. Triangulera torusen hur du vill: V − E + F sjunker till 0. En dubbel torus, två munkar limmade sida vid sida, ger χ = −2. Regeln är χ = 2 − 2g, där g är antalet hål (könet). Varje handtag du syr på kostar dig 2. Eulers karakteristik mäter topologin i ett enda heltal: den talar om hur många hål en sluten yta har, oavsett hur den ritas eller sträcks.",
        },
        {
          pretitle: "Steg fyra · Varför det spelar roll",
          title: "Från fotbollar till Fieldsmedaljen",
          body: "Buckybollkemin tvingas av χ: varje fullerenbur byggd av femhörningar och sexhörningar måste innehålla exakt 12 femhörningar, eftersom sfärens Euler-karakteristik är 2. Buckminster Fullers geodetiska kupoler följer samma regel. 3D-utskriftens slicers använder V − E + F för att validera att ett nät är slutet och utskrivbart. Gauss-Bonnet relaterar den totala krökningen av en slät yta till 2π·χ, vilket binder samman geometri och topologi i en enda ekvation. Atiyah-Singers indexsats (Fieldsmedaljen 1966) är den moderna ättlingen till samma idé, och Lakatos Proofs and Refutations spårar de två sekel av specialfall som nästan bröt V − E + F = 2 och sedan stärkte den.",
        },
      ],
    },
    konigsberg: {
      pretitle: "Ämne · Analys",
      title: "Königsbergs broar",
      tagline: "Sju broar, en omöjlig promenad.",
      intro:
        "Kunde du gå genom Königsberg, korsa varje bro exakt en gång och hamna där du började? Utforskaren låter dig pröva promenaden själv, se paritetsargumentet leva när du korsar varje bro, och lägga till eller ta bort broar för att göra promenaden möjlig.",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · Pusslet",
          title: "En promenad ingen kunde hitta",
          body: "Königsberg sträckte sig över floden Pregel med två öar och två flodbanker (fyra landmassor totalt) förbundna med sju broar. Stadsborna ställde en söndagspromenadfråga: kunde man ta en promenad genom staden som korsade varje bro exakt en gång och slutade där den började? Alla försökte. Alla misslyckades. Ingen kunde bevisa att det var omöjligt.",
        },
        {
          pretitle: "Steg två · Eulers reduktion",
          title: "Geometri blir topologi",
          body: "År 1736 gjorde Leonhard Euler något ingen hade gjort förut. Han ignorerade avstånd. Han ignorerade vinklar. Han ignorerade vilken bro som låg uppströms vilken. Han ritade de fyra landmassorna som fyra prickar och de sju broarna som sju kanter. Kartan blev en graf. Lägets problem (geometria situs) föddes, och med det både grafteorin och topologin.",
        },
        {
          pretitle: "Steg tre · Paritetsargumentet",
          title: "Varje landmassa behöver ett jämnt antal",
          body: "Varje gång du går in på en landmassa använder du en bro; när du går ut använder du en annan. Så varje landmassa behöver ett jämnt antal broar incident till sig, utom möjligen promenadens början och slut. Königsberg hade fyra landmassor, alla med ett udda antal broar. Fyra hörn av udda grad är två för många. Omöjligt.",
        },
        {
          pretitle: "Steg fyra · Grafteorins födelse",
          title: "Från en söndagspromenad till den moderna världen",
          body: "Samma paritetsargument driver nu GPS-routing, det kinesiska brevbärarproblemet (används för att optimera rutter för snöplogar, sopbilar och brevbärare) och DNA-assemblering: varje modern genomassembler vandrar en Eulersk väg genom en de Bruijn-graf. Andra världskriget förstörde två av Königsbergs broar; endast fem av de ursprungliga sju återstår. Den nuvarande grafen har exakt två hörn av udda grad, så idag är promenaden äntligen möjlig, men Euler är inte längre där för att ta den.",
        },
      ],
    },
    fourcolor: {
      pretitle: "Ämne · Analys",
      title: "Fyrfärgssatsen",
      tagline: "Varje plan karta behöver högst fyra färger.",
      intro:
        "Varje karta ritad i planet kan färgläggas med högst fyra färger så att inga två regioner som delar en gräns får samma färg. Utforskaren låter dig bygga kartor och se en backtracking-färgläggningsalgoritm tilldela högst fyra färger, region för region, med det minsta giltiga valet varje gång.",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · Förmodan",
          title: "Francis Guthrie, 1852",
          body: "När han färglade en karta över Englands grevskap märkte den unge Francis Guthrie att fyra färger alltid tycktes räcka. Han frågade sin bror Frederick, som frågade deras lärare Augustus De Morgan, som frågade alla. Förmodan såg harmlös ut, men tröttade ut matematiker i 124 år. Flera publicerade bevis (Kempe 1879, Tait 1880) visade sig innehålla subtila luckor som ingen upptäckte på över ett decennium.",
        },
        {
          pretitle: "Steg två · Varför tre inte räcker, fem är för många",
          title: "Fyra är den skarpa gränsen",
          body: "Tre färger räcker bevisligen inte: fyra ömsesidigt angränsande regioner kan redan ritas i planet (tänk på tre länder som möts vid ett hörn med ett fjärde som omringar dem). Femfärgssatsen, av Heawood 1890, är bevisbar på en sida med Eulers formel V − E + F = 2 och ett noggrant gradargument. Att stänga gapet från fem ner till fyra är vad som tog ytterligare åttiosex år.",
        },
        {
          pretitle: "Steg tre · Appel-Hakens bevis, 1976",
          title: "Den första satsen bevisad av dator",
          body: 'Kenneth Appel och Wolfgang Haken vid University of Illinois reducerade problemet till en ändlig lista av 1834 "oundvikliga konfigurationer" och visade sedan att var och en är reducibel. Deras bevis kördes på en IBM 370 i cirka 1200 timmar. Många matematiker vägrade godta det: ett bevis som en människa inte kan läsa i sin helhet, argumenterade de, är inget bevis. University of Illinois matematikinstitutions utgående post frankerades med "Four Colors Suffice" i åratal.',
        },
        {
          pretitle: "Steg fyra · Var det står",
          title: "Robertson-Sanders-Seymour-Thomas, Gonthier och därbortom",
          body: "År 1996 förenklade Robertson, Sanders, Seymour och Thomas beviset till 633 konfigurationer och ett renare urladdningsargument. År 2005 mekaniserade Georges Gonthier hela beviset inuti bevisassistenten Coq: varje logiskt steg, inklusive fallanalysen, maskinverifierat från början till slut. Satsen driver nu frekvenstilldelning i mobilnät, registertilldelning i kompilatorer, och schemaläggnings- och tidtabellsproblem varhelst konflikter bildar en plan graf.",
        },
      ],
    },
    smallworld: {
      pretitle: "Ämne · Analys",
      title: "Sex grader och små världar",
      tagline: "Vilka två människor som helst, sex handskakningar isär.",
      intro:
        "Stanley Milgram skickade brev till främlingar och fann att, i genomsnitt, sex vidarebefordringar fick dem tvärs över Amerika. Fyrtio år senare visade Watts och Strogatz varför: ett stänk slumpmässiga genvägar på ett annars regelbundet nätverk kollapsar den genomsnittliga väglängden utan att röra lokal klustring. Utforskaren låter dig ställa in Watts-Strogatz omkopplingssannolikhet p och se den genomsnittliga väglängden L kollapsa i realtid.",
      ctaInteractive: "→ Öppna Utforskaren",
      sections: [
        {
          pretitle: "Steg ett · Brevexperimentet",
          title: "Milgram, 1967",
          body: "Stanley Milgram, då vid Harvard, skickade brev till slumpmässiga människor i Omaha och Wichita och bad dem att vidarebefordra brevet, hand till hand, till en målbörsmäklare i Boston, men endast via någon de personligen kände på förnamn. De flesta breven kom aldrig fram. De som gjorde det hade i snitt ungefär sex länkar från avsändare till mål. Popkulturfrasen «sex grader av separation» föddes. Genvägen: samhället har nav, och naven sköter större delen av rutningen.",
        },
        {
          pretitle: "Steg två · Watts och Strogatz, 1998",
          title: "Omkoppling med sannolikhet p",
          body: "Börja med ett ringgitter: N noder på en cirkel, var och en kopplad till sina k närmaste grannar på vardera sida. Grafen har hög klustring C (dina vänner är varandras vänner) men en lång genomsnittlig väglängd L av storleken N/k. Koppla nu om varje kant med sannolikhet p till en slumpmässig destination. När p stiger från 0 kollapsar L logaritmiskt medan C knappt rör sig. Några få slumpmässiga genvägar krymper världen. Sweet spot, runt p ≈ 0,01 till 0,1, är smal-världs-regimen: hög C som ett gitter, låg L som en slumpgraf.",
        },
        {
          pretitle: "Steg tre · Var världen verkligen är liten",
          title: "Filmer, hjärnor, elnät, webben",
          body: "Akademiska samarbetsgrafer gav oss Erdős-talet; Hollywood gav oss Bacon-talet (spelet «Six Degrees of Kevin Bacon»). Masken C. elegans har en perfekt kartlagd 302-neuron-hjärna med smal-världs-konnektivitet; mänskliga konnektom uppvisar samma signatur i mycket större skala. Elnät, Internet, citeringsnätverk, Wikipedias länkgraf, proteininteraktionsnätverk: smal-världs-regimen dyker ständigt upp varhelst någon bryr sig om att mäta L och C. Världen är liten, strukturellt, nästan överallt.",
        },
        {
          pretitle: "Steg fyra · Konsekvenser",
          title: "Snabb spridning, smart sökning, sjuka hjärnor",
          body: "I smal-världs-nätverk når virus, rykten och idéer alla snabbt: underbart för innovationsdiffusion, fruktansvärt under en pandemi. Kleinberg (2000) bevisade att decentraliserad girig sökning lyckas på små världar endast när genvägsfördelningen har rätt exponent, vilket förklarar varför Milgrams brevvidarebefordrare faktiskt kunde hitta målet. Och klinisk neurovetenskap använder nu smal-världs-koefficienter (σ, ω) som biomarkörer: Alzheimers och schizofreni uppvisar båda mätbara avvikelser från den friska smal-världs-signaturen.",
        },
      ],
    },
  },
  storyLabels: {
    nowTryIt: "Prova nu.",
    readyToFly: "Redo att flyga?",
    yourTurn: "Din tur.",
    stepIntoIt: "Stig in.",
    buildWithOne: "Bygg med en enda sten.",
  },
};
