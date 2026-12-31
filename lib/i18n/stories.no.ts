import type { StoriesDict } from "./stories";

export const no: StoriesDict = {
  sectionLabels: {
    cathedral: "Katedral",
    atelier: "Atelier",
    resonance: "Resonans",
    story: "Fortelling",
    explorer: "Utforsker",
    sandbox: "Sandkasse",
    sound: "Lyd",
  },
  pages: {
    mandelbrot: {
      pretitle: "Tema II · Kaos",
      title: "Mandelbrotmengden",
      tagline: "Kvadrer og legg til. For alltid.",
      intro:
        "Et av de mest fotograferte objektene i matematikken er visualiseringen av en absurd enkel regel. Nedenfor: hva regelen er, hva vi egentlig ser på, og en knapp rett inn i Utforskeren for når du vil fly.",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · Regelen",
          title: "Velg et komplekst tall, og iterer",
          body: "Velg et hvilket som helst komplekst tall c. Start en følge ved z₀ = 0 og fortsett å anvende zₙ₊₁ = zₙ² + c. Det er hele regelen. Så stiller vi ett ja/nei-spørsmål: Holder følgen seg begrenset, eller stikker den til slutt av mot uendelig? Mengden av c-verdier der følgen holder seg begrenset: Det er Mandelbrotmengden. Alt annet, inkludert det berømte bildet, er bare et fargerikt svar på det spørsmålet.",
        },
        {
          pretitle: "Trinn to · Å følge banen",
          title: "Tre punkter, tre skjebner",
          body: "Det hjelper å faktisk se på følgen. For en c dypt inne i mengden strammer banen seg rundt en liten løkke og forlater den aldri. For en c rett utenfor driver banen utover og eksploderer i løpet av en håndfull skritt. For en c rett på grensen danser banen i evighet, uten å roe seg ned og uten å rømme. De tre animerte feltene nedenfor viser disse tre regimene side om side.",
        },
        {
          pretitle: "Trinn tre · Hvorfor bildet er uendelig",
          title: "Grensen blir aldri enklere",
          body: "Når du først fargelegger hver c etter hvor raskt banen rømmer, lyser grensen opp. Det forbløffende faktum, bevist av Tan Lei og andre, er at grensen er selvlik i en dyp forstand: Hvor du enn zoomer, finner du nye bittesmå kopier av hele formen, omgitt av filigran som aldri gjentar seg. Det er derfor Utforskeren går ned til 10¹⁰ zoom: Det er virkelig noe nytt på hver skala.",
        },
        {
          pretitle: "Trinn fire · Fikspunktene",
          title: "Der matematikken gjemmer seg",
          body: "Inne i den store kardioiden i midten konvergerer iterasjonen mot ett enkelt fikspunkt. Inne i hver runde skive som henger på den, konvergerer iterasjonen mot en 2-syklus, så en 4-syklus, så 8: den samme periodedoblingskaskaden som den logistiske avbildningen. Mandelbrotmengden er, i en presis forstand, et kart over hvor den logistiske historien er rolig og hvor den blir kaotisk. To berømte kaotiske systemer, ett bilde.",
        },
      ],
    },
    life: {
      pretitle: "Tema III · Beregning",
      title: "Conways Game of Life",
      tagline: "Fire regler. Universer følger.",
      intro:
        "Martin Gardner presenterte Conways regler i sin spalte i Scientific American i oktober 1970. To magasinsider, fire linjer med regler, og et fellesskap av matematikere har brukt femti år på å oppdage det som allerede lå i dem. Sandkassen lar deg tegne og kjøre hvilket som helst mønster. Men først, de fire reglene i aksjon.",
      ctaInteractive: "→ Åpne Sandkassen",
      sections: [
        {
          pretitle: "Trinn én · Reglene",
          title: "Fødsel, overlevelse, død, og ingenting annet",
          body: "Rutenettet er uendelig, hver celle er enten levende eller død, og hver celle ser på sine åtte naboer. Om en død celle er omgitt av nøyaktig tre levende naboer, tennes den; har en levende celle allerede to eller tre rundt seg, går den hel videre til neste trinn. Ethvert annet tilfelle (for få naboer, for mange naboer, ingen naboer) dreper cellen. De fire animerte demoene nedenfor viser hver regel utløst på et fem-ganger-fem-rutenett.",
        },
        {
          pretitle: "Trinn to · Fra regler til bevegelse",
          title: "Glideren går",
          body: "Et mønster på fem celler, Glideren, er det minste bevegelige objektet i Life. Se den ta skritt. Etter fire generasjoner har den vendt tilbake til sin opprinnelige form, men forskjøvet én celle diagonalt. Slik fungerer bevegelse i en verden uten begrep om bevegelse: en form som, etter noen få anvendelser av reglene, er lik seg selv et annet sted.",
        },
        {
          pretitle: "Trinn tre · Fra bevegelse til beregning",
          title: "Glidere bærer informasjon",
          body: "Hvis en glider beveger seg, kan den siktes. Hvis den kan siktes, kan den kollidere med andre glidere. Fra kollisjoner kan du bygge AND, OR, NOT, og fra disse hver eneste boolsk krets. Folk har bygget Turing-maskiner, Game of Life-simulatorer og hele programmerbare datamaskiner utelukkende av nøye plasserte glidere. Sandkassen inneholder Gosper-gliderkanonen som forhåndsinnstilling: et mønster som fyrer av en glider hver trettiende generasjon, for alltid.",
        },
        {
          pretitle: "Trinn fire · Hva dette forteller oss",
          title: "Kompleksitet trenger ikke komplekse regler",
          body: "Den dypere påstanden er filosofisk. Life viser at intrikat struktur (bevegelse, replikasjon, beregning, til og med bevissthet, hvis du tror på de sterke versjonene) kan ligge inne i en regel som er liten nok til å skrives på et postkort. Det er den samme lærdommen NAND gir for logikken og Regel 110 for cellulære automater. Et lite primitiv, anvendt med disiplin, er nok.",
        },
      ],
    },
    nand: {
      pretitle: "Tema · Logikk",
      title: "Sheffer-streken",
      tagline: "Én port er nok for all digital logikk.",
      intro:
        "NAND-porten er den enkleste datamaskinmaskinvaren du kan holde i hodet. Byggeren lar deg veksle mellom porter og se NAND-skjelettet deres oppdateres i sanntid.",
      ctaInteractive: "→ Åpne Byggeren",
      sections: [
        {
          pretitle: "Trinn én · Porten",
          title: "Fire linjer, fastsatt i 1913",
          body: "Henry Sheffers strek (a ↑ b) er negasjonen av AND. Den gir ut 1 med mindre begge inngangene er 1. Sheffers artikkel fra 1913 viste at denne ene operatoren (sammen med konstanter og variabler) kan uttrykke ethvert utsagn i klassisk boolsk logikk. Charles Sanders Peirce hadde stilltiende notert det samme faktum i et upublisert manuskript tretti år tidligere; begge kom frem til resultatet uavhengig av hverandre.",
        },
        {
          pretitle: "Trinn to · Bygge alt annet",
          title: "Samme stein, mange former",
          body: "Trikset er komposisjon. Mat utgangen fra NAND tilbake inn i en annen NAND, kable av og til en kopi av en inngang til seg selv, og de fire klassiske portene faller ut nesten umiddelbart. NOT er én NAND. AND er to. OR er tre. XOR er fire. Ethvert annet boolsk uttrykk kan så settes sammen fra disse.",
        },
        {
          pretitle: "Trinn tre · Hvorfor brikker bryr seg",
          title: "Et hav av NAND-er i silisium",
          body: "CMOS-transistorer realiserer NAND med fire transistorer, færre enn AND eller OR. Fordi ethvert boolsk uttrykk reduserer til NAND-er, syntetiserer brikkedesignere ofte en hel krets fra ingenting annet: en rad med identiske NAND-celler, kablet inn i addere, multipleksere, minne, til slutt en CPU. Hver moderne datamaskin er, fysisk sett, Sheffer-streken iterert noen milliarder ganger.",
        },
        {
          pretitle: "Trinn fire · Den andre siden",
          title: "NAND vant brikken, NOR vant Månen",
          body: "NOR (¬(a ∨ b)) er den andre funksjonelt komplette enkeltporten. Apollo Guidance Computer som landet mennesker på Månen, var bygget utelukkende av NOR-porter. NAND vant kappløpet om forbrukerbrikker; NOR vant Månen. To måter å bygge et univers på: Velg en side.",
        },
      ],
    },
    iota: {
      pretitle: "Tema · Beregning",
      title: "Iota-kombinatoren",
      tagline: "Ett symbol, Turing-komplett.",
      intro:
        "Iota er den enkleste kjente basisen med én kombinator: en enkelt omskrivingsregel som enhver beregnbar funksjon følger fra. Redusereren leser ethvert SKI- eller Iota-uttrykk og skriver det om, trinn for trinn, til normalformen.",
      ctaInteractive: "→ Åpne Redusereren",
      sections: [
        {
          pretitle: "Trinn én · Kombinatorisk logikk",
          title: "To bokstaver som beregner alt",
          body: "På 1920-tallet viste Moses Schönfinkel og Haskell Curry at all beregning kunne bygges fra to bittesmå regler. Kall dem S og K. De tar andre ting som input og omorganiserer dem: ingen variabler nødvendig. Sammen danner de SKI-kombinatorkalkylen, som beviselig er like kraftig som hvilken som helst lambdakalkyle, hvilket som helst programmeringsspråk, hvilken som helst Turing-maskin.",
        },
        {
          pretitle: "Trinn to · Ett symbol",
          title: "Chris Barkers Iota",
          body: "I 2001 fant Chris Barker en enkelt kombinator som inneholder både S og K. Han kalte den Iota (ι, ℩) og definerte den som ι x = x S K. Fra den ene linjen kan både S og K utledes på nytt. Anvend Iota på Iota i et bestemt mønster, og S faller ut. Et annet mønster gir K. Med ingenting annet enn symbolet ι og parenteser kan hvilken som helst beregnbar funksjon uttrykkes.",
        },
        {
          pretitle: "Trinn tre · Formen på et bevis",
          title: "Universalitet i ett enkelt symbol",
          body: "Argumentet er kort. Iotas definisjon gir x S K når den anvendes på x. Velg x lurt (Iota igjen, anvendt på Iota, anvendt på Iota) og utfoldingen skreller av lag inntil bare K gjenstår. Velg et annet mønster, og bare S gjenstår. Siden S og K sammen er Turing-komplette (Schönfinkel, 1924), og Iota produserer begge, må Iota alene også være det.",
        },
        {
          pretitle: "Trinn fire · Hvorfor det betyr noe",
          title: "En filosofisk kvittering",
          body: "Iota produserer ikke raske eller lesbare programmer; den produserer eksistensbevis. Enhver algoritme som kan skrives i hvilket som helst språk, kan kodes som et Iota-uttrykk. Redusereren i naborommet lar deg skrive et uttrykk og se det omskrives, trinn for trinn, til normalformen (når en finnes). Det er beregning i sin mest avkledde form: ett enkelt symbol, én enkelt regel, hele matematikken.",
        },
      ],
    },
    rule110: {
      pretitle: "Tema · Beregning",
      title: "Regel 110",
      tagline: "En åttebits regel, beviselig universell.",
      intro:
        "Én byte med regel, anvendt på en rad med biter, er nok til å kode hvilken som helst beregning. Simulatoren lar deg endre regel, frø og hastighet live.",
      ctaInteractive: "→ Åpne Simulatoren",
      sections: [
        {
          pretitle: "Trinn én · Oppsettet",
          title: "En rad med celler, én regel, gjenta",
          body: "En elementær cellulær automat kjører på en rad med celler, hver av dem svart eller hvit. Neste generasjon tegnes under: Hver celle ser på seg selv og sine to umiddelbare naboer (tre celler) og bestemmer fargen sin etter en fast regel. Åtte mulige nabolagsmønstre; for hvert et enbits-svar. Åtte biter = én byte = én av 256 mulige regler. Stephen Wolfram nummererte dem 0 til 255 i binær.",
        },
        {
          pretitle: "Trinn to · Lese regel 110",
          title: "Åtte mønstre, én byte",
          body: "Skriv de åtte trecellemønstrene i synkende binær rekkefølge: 111, 110, 101, …, 000. Under hvert mønster, skriv neste generasjons verdi for den midtre cellen. Les raden med svar som ett enkelt binært tall: For regel 110 staver det 01101110, som er 110 i desimal. Regelen er bare den byten.",
        },
        {
          pretitle: "Trinn tre · Én piksel vokser til et univers",
          title: "Start fra én enkelt prikk",
          body: "Så øverste rad med én svart celle, alt annet hvitt. Anvend regelen; tegn neste generasjon under. Gjenta i noen hundre rader. Med regel 110 er resultatet verken den kjedelige helsvart/helhvit av regler som 0 eller 255, eller den enkle Sierpiński av regel 90: Det er en permanent bevegelig trafikk av trekantede glidere mot en stripete bakgrunn, lagdelt til noe som virkelig aldri roer seg.",
        },
        {
          pretitle: "Trinn fire · Cook-beviset",
          title: "Den er, beviselig, en datamaskin",
          body: "På slutten av 1990-tallet viste Matthew Cook hvordan man kan ordne bestemte glidermønstre i regel 110 slik at kollisjonene deres virker som logiske porter, og deretter hvordan man kan sette sammen et fungerende syklisk tag-system, som i seg selv er Turing-komplett. Beviset er intrikat, men konsekvensen er ren: Denne åttebits-regelen, anvendt på en rad med biter, er universell. Hva enn beregning du kan gjøre, kan du gjøre i regel 110.",
        },
      ],
    },
    logistic: {
      pretitle: "Tema · Kaos",
      title: "Den logistiske avbildningen",
      tagline: "En uskyldig formel der orden vipper over i kaos.",
      intro:
        "En lommemodell for neste års befolkning som, med én knapp vridd, blir det mest studerte stykket kaos i matematikken. Utforskeren lar deg vri den knappen i sanntid.",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · Formelen",
          title: "En formel for morgendagens befolkning",
          body: "Pierre-François Verhulsts logistiske ligning fra 1845, samplet i diskret tid, gir avbildningen xₙ₊₁ = r · xₙ · (1 − xₙ). Les x som en brøkdel av bæreevnen mellom 0 og 1; r som vekstraten. Leddet (1 − x) er bremsen: For mange individer sulter ut neste generasjon. Med 0 ≤ r ≤ 4 holder iterasjonen seg begrenset.",
        },
        {
          pretitle: "Trinn to · Fra fred til kaos",
          title: "Dobling, dobling, borte",
          body: "For r under 1 dør hver befolkning ut. Fra 1 opp til 3 stabiliserer den seg ved ett enkelt fikspunkt, en jevn befolkning. Ved r = 3 mister fikspunktet stabilitet og spaltes i en 2-syklus: i år opp, neste år ned. Ved r ≈ 3,449 blir 2-syklusen en 4-syklus, ved r ≈ 3,544 en 8-syklus, og doblingene hoper seg opp raskere og raskere inntil r ≈ 3,56995, der systemet endelig faller inn i kaos.",
        },
        {
          pretitle: "Trinn tre · Feigenbaums universelle konstant",
          title: "Et tall som reiser mellom systemer",
          body: "Mål forholdet mellom lengdene av to påfølgende doblingsintervaller. Tallet som kommer ut er δ ≈ 4,66920…, Mitchell Feigenbaums konstant. Det forbløffende faktum er at den samme konstanten dukker opp i fullstendig urelaterte systemer: Hénon-avbildningen, Duffing-oscillatoren, til og med eksperimentell væskekonveksjon. Periodedobling er en universell vei inn i kaos, og δ er dens fingeravtrykk.",
        },
        {
          pretitle: "Trinn fire · Øyer av orden",
          title: "Der roen gjemmer seg inne i kaoset",
          body: "Inne i det kaotiske regimet faller systemet plutselig tilbake til en stabil 3-syklus ved r ≈ 1 + √8 ≈ 3,8284. Derfra dobler det seg igjen (periode 6, 12, 24) og går inn i kaos på nytt. Li-Yorke-teoremet gjør poenget strengt: 'Periode tre impliserer kaos.' Robert Mays artikkel fra 1976, 'Simple mathematical models with very complicated dynamics', satte hele historien foran biologene. Den har ikke gått igjen siden.",
        },
      ],
    },
    lorenz: {
      pretitle: "Tema · Kaos",
      title: "Lorenz-attraktoren",
      tagline: "Tre linjer kode, én sommerfugl.",
      intro:
        "En leketøysmodell av atmosfæren som ved en tilfeldighet oppfant kaosteorien. Utforskeren integrerer ligningene live og lar deg se banen nekte å gjenta seg.",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · En leketøysatmosfære",
          title: "Lorenz, 1963",
          body: "Edward Lorenz, MIT-meteorolog, prøvde å simulere konveksjon: luft varmet opp nedenfra, avkjølt ovenfra. Margaret Hamilton hadde programmert de tidligere værkjøringene; Ellen Fetter utførte beregningene bak trelignings-modellen. Han skar problemet ned til tre variabler og tre ligninger. Artikkelen fra 1963, 'Deterministic Nonperiodic Flow', hevdet at selv denne drastiske forenklingen kunne oppføre seg uforutsigbart. Artikkelen ble stort sett ulest i et tiår.",
        },
        {
          pretitle: "Trinn to · De tre ligningene",
          title: "Tre koblede linjer",
          body: "dx/dt = σ(y − x). dy/dt = x(ρ − z) − y. dz/dt = xy − βz. σ er Prandtl-tallet, ρ Rayleigh-tallet, β det geometriske sideforholdet. De berømte kaotiske verdiene er σ = 10, ρ = 28, β = 8/3, fastsatt av Lorenz selv. Endre ρ og systemet løper gjennom en lang katalog av oppførsler (fikspunkter, periodiske baner, transient kaos) før det når den kanoniske sommerfuglen.",
        },
        {
          pretitle: "Trinn tre · Sommerfuglen",
          title: "En attraktor i 3D",
          body: "Integrer fremover i tid, og banen sløyfer rundt to ustabile likevekter, hopper mellom dem i en sekvens som aldri gjentar seg. Formen ser, i tre dimensjoner, ut som vingene på en sommerfugl, derav navnet. Attraktoren er hverken en kurve eller en flate; Hausdorff-dimensjonen er omkring 2,06. Det er en merkelig attraktor: tett i seg selv, aldri lukket, fraktal på enhver skala.",
        },
        {
          pretitle: "Trinn fire · Sensitiv avhengighet",
          title: "Hvorfor værvarsler har en horisont",
          body: "Ta to startpunkter som skiller seg med én del på hundre tusen. Etter kort tid er de to banene fullstendig ukorrelerte. Lorenz formaliserte dette som sensitiv avhengighet av startbetingelser; den ledende Lyapunov-eksponenten er positiv. I et foredrag i 1972 spurte han om 'en sommerfugl som slår med vingene i Brasil kan utløse en tornado i Texas', og ga metaforen som definerte feltet. Grunnen til at værvarsler forfaller etter omtrent to uker er den samme eksponenten, i den virkelige atmosfæren.",
        },
      ],
    },
    fourier: {
      pretitle: "Tema · Analyse",
      title: "Fourier-transformasjonen",
      tagline: "Hvert signal er en sum av sinusbølger.",
      intro:
        "Et av de dypeste enkeltfaktene i matematikken, og den stille motoren bak MP3, JPEG, Wi-Fi og MR. Utforskeren lar deg legge til harmoniske én om gangen og se en firkantbølge dukke opp av rene sinuser.",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · Fouriers påstand",
          title: "Varmeledning, 1822",
          body: "Joseph Fourier publiserte sin 'Analytiske teori om varme' i 1822. For å løse varmeligningen kom han med en skandaløst klingende påstand: Enhver funksjon, kontinuerlig eller hoppete, kan skrives som en sum av rene sinuser og cosinuser. Datidens matematikere trodde ham ikke. Det tok et halvt århundre med foredling (Dirichlet, Riemann, Lebesgue) før påstanden festet seg som et teorem.",
        },
        {
          pretitle: "Trinn to · Oppskriften",
          title: "Sum av rene toner",
          body: "For en periodisk funksjon: en Fourier-rekke, en sum over diskrete frekvenser. For en vilkårlig integrerbar funksjon: en Fourier-transformasjon f̂(ξ) = ∫ f(t) e^(−2πi ξ t) dt, et kontinuerlig spektrum. Begge sier det samme på forskjellige måter: Et signal i tid, uansett hvor komplisert, dekomponeres til rene oscillasjoner. En akkord blir sine noter. Et fotografi blir sine striper.",
        },
        {
          pretitle: "Trinn tre · Hvorfor telefonen din fungerer",
          title: "Skjult inne i MP3, JPEG, MR, Wi-Fi",
          body: "Identifiser hvilke frekvenser som betyr noe; kast resten; komprimer. MP3 beholder de hørbare båndene og forkaster det øret ikke kan høre. JPEG deler et bilde i 8×8-blokker og beholder de dominerende romlige frekvensene. MR-skannere måler fysisk samples i frekvensrommet og invers-Fourier-transformerer tilbake til anatomi. Wi-Fi og 5G bruker OFDM, som pakker data inn på tusenvis av bærefrekvenser parallelt. Cooley-Tukey-FFT-en (1965) gjorde alt dette raskt nok til å være praktisk.",
        },
        {
          pretitle: "Trinn fire · Usikkerhetsbyttet",
          title: "Skarpere i tid, uskarpere i frekvens",
          body: "Press et signal inn i et smalt tidsvindu, og Fourier-transformasjonen smører seg nødvendigvis ut over mange frekvenser, og omvendt. Dette er ikke ingeniørkunst; det er matematikk. Gauss-funksjonen sitter på byttets optimum: Den er sin egen Fourier-transformasjon. Den samme ulikheten, i fysikken, blir Heisenbergs usikkerhetsprinsipp. Tid og frekvens er duale koordinater; du kan ikke skarpstille begge samtidig.",
        },
      ],
    },
    godel: {
      pretitle: "Tema · Paradoks",
      title: "Gödels ufullstendighet",
      tagline: "Matematikken vil aldri bli komplett.",
      intro:
        "Kurt Gödel, Wien, 1931. I ethvert konsistent formelt system rikt nok til å uttrykke aritmetikk finnes det sanne utsagn som systemet selv ikke kan bevise. Utforskeren tar deg gjennom Gödel-nummerering og konstruksjonen av den selvrefererende setningen G som, oversatt til aritmetikk, sier «jeg er ikke bevisbar».",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · Hilberts drøm",
          title: "Mekaniser hele matematikken",
          body: "Tidlig nittenhundretall. Whitehead og Russells Principia Mathematica (1910-1913) forsøkte å utlede ethvert teorem i aritmetikken fra ett enkelt tårn av logiske aksiomer. David Hilbert, i Paris-programmet sitt fra 1900 og i den formalistiske offensiven på 1920-tallet, ba om et endelig, mekanisk system der ethvert sant utsagn kunne bevises, og hvis konsistens kunne bevises innenfra. En komplett, konsistent, avgjørbar formell matematikk. Hvem som helst med papir og tålmodighet kunne, i prinsippet, avgjøre ethvert matematisk spørsmål. Det var drømmen.",
        },
        {
          pretitle: "Trinn to · Gödel-nummerering",
          title: "Aritmetikk som snakker om seg selv",
          body: "Gödels første trekk var et kodingstriks. Tildel hvert symbol i det formelle språket et tall: ¬ → 1, ∨ → 2, ∀ → 3, =, +, ·, parenteser, variabler, og så videre. Kod deretter en hel formel (s₁, s₂, …, sₖ) som det enkelte naturlige tallet 2^s₁ · 3^s₂ · 5^s₃ · … ved hjelp av påfølgende primtall. Ved entydigheten av primtallsfaktorisering er kodingen reversibel. Bevis (sekvenser av formler) får også tall. Plutselig blir egenskaper som «x er et bevis for y» aritmetiske predikater Prov(x, y) som det formelle systemet kan uttrykke om sine egne utsagn.",
        },
        {
          pretitle: "Trinn tre · Det diagonale trikset",
          title: "G sier: «G er ikke bevisbar»",
          body: "Ved hjelp av diagonal-lemmaet (i rett nedstigende linje fra Cantors diagonalargument fra 1891) konstruerte Gödel en setning G hvis Gödel-nummer er ⌜G⌝, og som er aritmetisk ekvivalent med ¬∃x Prov(x, ⌜G⌝): «Intet tall x er et bevis for formelen med Gödel-nummer ⌜G⌝». På vanlig norsk: G sier «jeg er ikke bevisbar i dette systemet». Nå strammer sløyfen seg. Hvis G er bevisbar, beviser systemet et usant utsagn og er inkonsistent. Hvis G er ubevisbar, er det G påstår nøyaktig sant, men systemet kan ikke bevise det. Uansett kollapser Hilberts drøm om en komplett konsistent aritmetikk. Det andre ufullstendighetsteoremet følger nesten umiddelbart: Et slikt system kan ikke bevise sin egen konsistens, for om det kunne, ville det også bevise G, i strid med det første.",
        },
        {
          pretitle: "Trinn fire · Hvor det spredte seg",
          title: "Tarski, Turing, Church, og hver bevisassistent siden",
          body: "Det samme diagonale trikset dukker opp igjen og igjen. Alfred Tarski (1933) beviste at sannhet i aritmetikken ikke kan defineres inne i aritmetikken: sannhetens udefinerbarhet. Alan Turing (1936) viste at stoppeproblemet er uavgjørbart ved å diagonalisere over Turing-maskiner. Alonzo Church (1936) beviste at førsteordens logikk i seg selv er uavgjørbar. Hvert resultat er, strukturelt, en søskenbarn av Gödels: Et system rikt nok til å beskrive seg selv inneholder et spørsmål det ikke kan besvare om seg selv. Moderne bevisassistenter (Coq, Lean, Isabelle, HOL) opererer innenfor Gödels grenser: De kan mekanisere enorme mengder matematikk, men de kan ikke bevise sin egen konsistens, og det finnes konkrete tallteoretiske utsagn (Goodsteins teorem, Paris-Harrington) som er sanne og beviselig ubevisbare i Peano-aritmetikk. Drømmen er borte; bygningen er større enn noensinne.",
        },
      ],
    },
    halting: {
      pretitle: "Tema · Beregning",
      title: "Stoppeproblemet",
      tagline: "Ingen program kan forutsi hvert annet program.",
      intro:
        "Alan Turing, 1936. Gitt et program P og en input x, kan vi alltid avgjøre om P stopper på x? Turing sa nei, og beviste det med et selvrefererende diagonalt triks ingen maskin kan vri seg unna. Utforskeren kjører en håndfull lekeprogrammer på et lite bånd så du kan se noen terminere, andre løpe for alltid, og ett program, diagonalen D, vri seg inn i selvmotsigelsen Turing skrev ned.",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · Spørsmålet",
          title: "Stopper P på x?",
          body: "Gitt kildekoden til et program P og en input x, avgjør om P til slutt blir ferdig eller om det løper for alltid. Det høres ut som noe en tilstrekkelig dyktig analysator alltid burde kunne avgjøre: Programmer er tross alt endelige strenger av symboler, og en datamaskin kan simulere dem. David Hilbert, i sitt Entscheidungsproblem fra 1928, ba om akkurat en slik universell avgjørelsesprosedyre. Mot midten av 1930-tallet nærmet Alonzo Church (via λ-kalkylen) og Alan Turing (via det vi nå kaller Turing-maskiner) seg det samme svaret fra hver sin kant.",
        },
        {
          pretitle: "Trinn to · Turings selvmotsigelse",
          title: "Anta halts(P, x), bygg så D",
          body: "Anta, for selvmotsigelse, at det finnes en total beregnbar funksjon halts(P, x) som returnerer ⊤ når P stopper på input x og ⊥ ellers. Da kan vi skrive et nytt program D(P): Beregn halts(P, P); hvis det returnerer ⊤, gå i evig løkke; hvis det returnerer ⊥, stopp umiddelbart. D er tillatt: Hvert trinn er beregnbart per antakelse. Spør nå: Hva returnerer halts(D, D)? Hvis halts(D, D) = ⊤, så løper D for alltid på input D etter definisjonen av D, så D stopper ikke på D, i strid med ⊤. Hvis halts(D, D) = ⊥, så stopper D på D, i strid med ⊥. Begge svar bryter definisjonen, så ingen slik halts kan eksistere. (Turing 1936, «On Computable Numbers, with an Application to the Entscheidungsproblem».)",
        },
        {
          pretitle: "Trinn tre · Diagonalisering i forkledning",
          title: "Cantor, Gödel, Turing: samme trekk",
          body: "Det samme trikset driver Cantors diagonal (bygg et reelt tall som er uenig med det n-te listede reelle tallet i n-te siffer), Gödels første ufullstendighetsteorem (bygg en setning som sier «jeg er ikke bevisbar»), og Turings stoppeargument (bygg et program som gjør det motsatte av hva avgjøreren sier). Hver konstruksjon legger kandidatene ut i en liste og leser nedover diagonalen for å smi et objekt listen ikke kan inneholde. Stoppeproblemet var det første konkrete avgjørelsesproblemet som ble bevist uavgjørbart, øyeblikket beregningens grenser ble et teorem.",
        },
        {
          pretitle: "Trinn fire · Hvorfor det betyr noe i dag",
          title: "Rices teorem og det praktiske nedfallet",
          body: "Rices teorem (Henry Gordon Rice, 1953) generaliserer Turing: Enhver ikke-triviell semantisk egenskap ved programmer («returnerer det noen gang null?», «lekker det minne?», «er det ondsinnet?») er uavgjørbar. Statiske analysatorer må derfor tilnærme: De overrapporterer (falske positive) eller underrapporterer (utelatte feil), aldri både fullstendige og rene. Kompilatorer går ut på tid under optimalisering og nekter å inline forbi en heuristikk. Antivirusmotorer kan generelt aldri fange all skadevare. Cloud-autoskalerere kan ikke love at en innsendt jobb vil stoppe; de setter i stedet et tak på CPU-tid. Stoppeproblemet er ingen kuriositet; det er veggen ethvert program-om-programmer til slutt treffer.",
        },
      ],
    },
    pvsnp: {
      pretitle: "Tema · Beregning",
      title: "P vs NP",
      tagline: "Det største åpne spørsmålet i informatikken.",
      intro:
        "Noen problemer er lette å løse. Andre er lette å sjekke når noen rekker deg svaret. P vs NP spør om de to klassene i hemmelighet er de samme, og et ja ville knust moderne kryptografi. Utforskeren er en liten 3-SAT-løser som lar deg se hvorfor verifisering er triviell, men søk brutalt: Slipp inn en formel, og følg DPLL ned i tilbaketrekkings­treet mens den prøver tilordninger og kapper hele grener med én eneste selvmotsigelse.",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · To klasser problemer",
          title: "Raskt løsbart vs raskt verifiserbart",
          body: "P er klassen av avgjørelsesproblemer en deterministisk maskin kan løse i polynomisk tid: multiplisere to tall, sortere en liste, sjekke om en graf er sammenhengende. NP er klassen der en polynom-tids-maskin, gitt en kandidatløsning, kan verifisere at svaret er korrekt. De to er ikke åpenbart de samme. Sudoku er lærebokeksemplet: Å fylle ut et 9×9-rutenett er genuint vanskelig, men hvis en venn rekker deg et fullført rutenett, kan du bekrefte hver rad, kolonne og boks i ett lineært sveip. Den vanskelige delen er å finne løsningen; den lette delen er å sjekke den.",
        },
        {
          pretitle: "Trinn to · NP-fullstendighet",
          title: "Cook 1971, Karp 1972, Levin uavhengig",
          body: "I 1971 beviste Stephen Cook Cook-Levin-teoremet: Ethvert problem i NP reduserer i polynomisk tid til boolsk satisfierbarhet (SAT). Leonid Levin publiserte samme resultat uavhengig i Sovjetunionen. Et år senere viste Richard Karp at 21 klassiske problemer (3-SAT, Hamilton-sti, Klikk, Delmengdesum, avgjørelses­versjonen av Handelsreisende) alle er innbyrdes polynom-tids-reduserbare. I dag teller listen tusenvis: Sudoku N×N, Tetris, generalisert Minesveiper, til og med gittermodeller for proteinfolding tilhører alle samme ekvivalensklasse. Løs én effektivt, og du har løst dem alle. Cook-Karp-Levin-reduksjoner gjorde et spørsmål om ett problem til et spørsmål om hvert interessant søkeproblem på én gang.",
        },
        {
          pretitle: "Trinn tre · Hva om P = NP?",
          title: "Kryptografien faller, biologien bøyer seg, universet blir kjedelig",
          body: "En polynom-tids-algoritme for 3-SAT ville sammen med Karp-reduksjoner knekke RSA (faktorisering blir gjennomførbart), bryte elliptisk-kurve-kryptografi, dekryptere hver TLS-sesjon som noensinne er tatt opp, og forfalske hver digital signatur. Proteinfolding ville kollapse til et polynom-tids-oppslag. Optimal planlegging, optimal registerallokering i kompilatorer, optimal ruteplanlegging (alle NP-harde problemer ingeniører i dag tilnærmer) ville fått eksakte polynomiske løsninger. De fleste informatikere satser imot: Scott Aaronsons rundspørring i feltet plasserer >80 % på P ≠ NP. Men verken et bevis eller en motbevis finnes. Klasseinklusjonen vi kjenner, er P ⊆ NP ⊆ PSPACE ⊆ EXP, med P ⊊ EXP bevist av tidshierarkiteoremet, så minst én av inklusjonene er streng, men ingen vet hvilken.",
        },
        {
          pretitle: "Trinn fire · Premien på én million dollar",
          title: "Clay Millennium-problemet, 2000",
          body: "Clay Mathematics Institute utnevnte P vs NP til ett av de syv Millennium-problemene i mai 2000, med en premie på 1 000 000 dollar for en korrekt avgjørelse uansett retning. Det er det eneste av de syv som direkte berører hverdagsteknologi. Dusinvis av falske bevis sirkulerer hvert år; Vinay Deolalikars kunngjøring i 2010 var det mest profilerte nylige forsøket og falt fra hverandre i løpet av uker. Den brede forventningen i miljøet er at svaret er P ≠ NP. Det uløste spørsmålet er ikke hva svaret er, men hvorfor, og hvilken del av matematikken som vil vise seg å inneholde den riktige nedre-grense-teknikken. Mer enn førti år med barrierer (relativisering, naturlige bevis, algebrisering) sier at det ikke vil komme fra noen metode vi kjenner i dag.",
        },
      ],
    },
    rsa: {
      pretitle: "Tema · Beregning",
      title: "RSA og enveis-funksjoner",
      tagline: "Å multiplisere er lett. Å faktorisere er umulig.",
      intro:
        "Rivest, Shamir og Adleman, 1977: det første publiserte offentlig-nøkkel-kryptosystemet og fortsatt, nesten et halvt århundre senere, det som sikrer mesteparten av det fungerende internett. Utforskeren tar deg gjennom en hel RSA-nøkkelgenerering, kryptering og dekryptering på små tall slik at du ser hvert trinn: Velg primtall, utled offentlig og privat eksponent, krypter så en melding og se den samme matematikken pirke den opp igjen.",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · Asymmetrien",
          title: "Enveis-funksjoner: lett fremover, hardt tilbake",
          body: "Å multiplisere to enorme primtall p og q er raskt: noen millisekunder på en telefon. Å gjenvinne p og q fra produktet n = p · q er det ikke: Den beste klassiske algoritmen vi kjenner (det generelle tallkroppsilet) løper i sub-eksponentiell, men super-polynomisk tid, og en 2048-bits n er godt utenfor rekkevidde for hver maskin som noensinne er bygget. Denne enveis-egenskapen (billig fremover, ruinerende dyr tilbake) er fundamentet for offentlig-nøkkel-kryptografi. RSA kler asymmetrien slik at en offentlig nøkkel kan rekkes til hvem som helst, og bare den som holder den tilhørende private nøkkelen kan lese det som ble skrevet tilbake.",
        },
        {
          pretitle: "Trinn to · Nøkkelgenerering",
          title: "Velg e, utled d via utvidet Euklid",
          body: "Beregn φ(n) = (p − 1)(q − 1), Eulers totient, antallet heltall i [1, n] som er innbyrdes primiske med n. Velg en liten offentlig eksponent e innbyrdes primisk med φ(n); 65537 er det kanoniske valget fordi det er primtall, har bare to bits satt, og overlever hvert kjent lav-eksponent-angrep. Beregn så den private eksponenten d = e⁻¹ mod φ(n) ved hjelp av den utvidede Euklids algoritme: Den returnerer Bézout-koeffisienter (x, y) med e·x + φ(n)·y = 1, og x redusert mod φ(n) gir d. Den offentlige nøkkelen er paret (n, e); den private nøkkelen er (n, d). Kast p og q når d først er i hånden.",
        },
        {
          pretitle: "Trinn tre · Krypter og dekrypter",
          title: "c = m^e mod n,   m = c^d mod n",
          body: "Behandle klarteksten m som et heltall i [0, n). Chifferteksten er c = m^e mod n; dekryptering er m = c^d mod n. Grunnen til at det virker kommer rett fra Euler og Fermat: Fordi ed ≡ 1 mod φ(n), har vi m^(ed) = m^(1 + kφ(n)) ≡ m mod n for hver m innbyrdes primisk med n (Eulers teorem), og et kort argument med den kinesiske restklasse­teoremet utvider identiteten til hver m i [0, n). Kvadrer-og-multipliser gjør de gigantiske eksponentene om til noen få tusen modulære multiplikasjoner: raskt i praksis, matematisk eksakt.",
        },
        {
          pretitle: "Trinn fire · Hvor det står i dag",
          title: "Fra TLS til post-kvante-migrasjonen",
          body: "RSA er matematikken under hvert TLS-håndtrykk nettleseren din fortsatt forhandler med et RSA-sertifikat, under SSH-vertsnøkler, under kodesigneringskjedene som autentiserer apper fra Apple og Google, under elektroniske pass og de tidlige generasjonene av blockchain. Men i 1994 skrev Peter Shor ned en kvantealgoritme som faktoriserer heltall i polynomisk tid: Gitt en tilstrekkelig stor feilkorrigerende kvantedatamaskin, brytes RSA. Ingen slik finnes ennå, men tidshorisonten er usikker nok til at NIST har standardisert post-kvante-erstatninger (CRYSTALS-Kyber for nøkkelutveksling i 2024, CRYSTALS-Dilithium for signaturer), og den globale migrasjonen er allerede i gang.",
        },
      ],
    },
    mobius: {
      pretitle: "Tema · Geometri",
      title: "Möbius-bånd og Klein-flaske",
      tagline: "Flater med bare én side.",
      intro:
        "Ta en papirstrimmel, gi den en halv vridning, lim endene sammen, og du har en flate med én side og én kant. Utforskeren tegner et roterende 3D-Möbius-bånd du kan skjære langs ulike forhold for å se hva som faller ut: Skjær gjennom midten, og det blir i ett stykke; skjær langs en tredjedel, og du får to sammenkoblede ringer. En knapp veksler til Klein-flasken, den lukkede analogen som trenger fire dimensjoner for å leve uten å krysse seg selv.",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · Halvvridningen",
          title: "Lim endene med et vipp",
          body: "Ta en rektangulær papirstrimmel. Gi den ene enden en halv vridning (180°) før du limer den til den andre. Resultatet har én kant og én side. Gå langs den med en penn, og du dekker det som ser ut som begge «sider» uten noen gang å krysse grensen; følg kanten, og du er tilbake der du startet etter å ha gått rundt to ganger. Oppdaget uavhengig av August Ferdinand Möbius og Johann Benedict Listing i 1858, den første ikke-orienterbare flaten som noensinne ble eksplisitt nedskrevet. Euler-karakteristikken er χ = 0.",
        },
        {
          pretitle: "Trinn to · Overraskelser med saks",
          title: "Hva saksen avslører om topologi",
          body: "Skjær Möbius-båndet gjennom midten. Det faller ikke fra hverandre; du får én lengre strimmel med to fulle vridninger (fire halvvridninger), og avgjørende: Den strimmelen er nå tosidig igjen. Skjær et Möbius-bånd en tredjedel inn fra én kant, med snittet parallelt med kanten hele veien rundt, og saksen reiser to ganger rundt før løkken lukkes: Ut faller to sammenkoblede ringer, et smalere, ferskt Möbius-bånd (fortsatt med én halv vridning) og en lengre tosidig ring med to halve vridninger (ikke lenger et Möbius-bånd), hektet i hverandre. Topologien er full av slike overraskelser: den globale vridningen skjult bak lokal flathet.",
        },
        {
          pretitle: "Trinn tre · Klein-flasken",
          title: "Felix Klein, 1882",
          body: "Ta nå et rør og lim den ene enden til den andre etter å ha tredd det gjennom veggen på røret, slik at sirklene matcher med motsatt orientering. I firedimensjonalt rom er dette en fullstendig glatt, lukket, ikke-orienterbar flate: ingen rand, ingen innside, ingen utside. Felix Klein beskrev den i 1882. I tre dimensjoner tvinger trædingen røret til å passere gjennom seg selv, så hver glassklein-flaske du noensinne har sett er en immersjon, ikke en ekte innleiring. Lim to Möbius-bånd sammen langs sine ene kanter, og resultatet er nøyaktig en Klein-flaske.",
        },
        {
          pretitle: "Trinn fire · Der de bor",
          title: "Fra transportbånd til kjemi",
          body: "Möbius-bånd dukker opp som transport- og skriverbånd (slitasjen fordeler seg over hele flaten, og levetiden dobles), som Max Bills Endless Ribbon-skulpturer, som Möbius-motstander som kansellerer sin egen selvinduktans, som superledende mikrobølge-Möbius-bølgeledere, og, siden 2003, som Möbius-aromatiske molekyler syntetisert av Rainer Herges. Den velkjente resirkulerings­trekanten er, strengt tatt, et Möbius-bånd med tre halve vridninger, fortsatt ensidig, men mer vridd enn det klassiske båndet med én halv vridning. Fremfor alt er Möbius-båndet og Klein-flasken inngangene til klassifikasjonen av flater, teoremet om at hver lukket flate er bestemt opp til homeomorfi av genus, orienterbarhet og ett enkelt heltall χ.",
        },
      ],
    },
    eulerchar: {
      pretitle: "Tema · Geometri",
      title: "Euler-karakteristikken",
      tagline: "V − E + F = 2, uansett form.",
      intro:
        "Descartes skrev det ned i 1639 og Euler gjenoppdaget det et århundre senere: Tell hjørnene, kantene og flatene i ethvert konvekst polyeder, og V − E + F er alltid lik 2. Utforskeren går gjennom de platonske og arkimediske legemene og teller V, E, F live: Du ser formelen holde tvers gjennom kube, dodekaeder og fotball. Bøy så flaten rundt en smultring og se konstanten endre seg.",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · Tell hjørner, kanter, flater",
          title: "Konstanten som nekter å røre seg",
          body: "Ta en kube: 8 hjørner, 12 kanter, 6 flater. Trekk fra og legg til: 8 − 12 + 6 = 2. Prøv et tetraeder: 4 − 6 + 4 = 2. Fotballen (et avstumpet ikosaeder, tolv femkanter og tjue sekskanter sydd sammen langs kantene) har 60 hjørner, 90 kanter, 32 flater, og 60 − 90 + 32 = 2 igjen. Gå gjennom hvert platonsk og arkimedisk legeme grekerne noensinne tegnet, og svaret er det samme. Konstanten er ingen tilfeldighet.",
        },
        {
          pretitle: "Trinn to · Topologi, ikke geometri",
          title: "Klem kuben til en kule",
          body: "Blås opp kuben til den buler ut til en perfekt kule. Hjørnene rundes av, de rette kantene krummer, de flate sidene puster utover: V − E + F er fortsatt 2. Det samme gjelder om du klemmer den til en pannekake, vrir den til et egg, eller drar den i hvilken som helst form, så lenge du ikke river, limer eller stanser ut et hull. Tallet avhenger bare av topologien. χ = 2 for hver form som er topologisk ekvivalent med en kule: for overflaten av hvert konvekst polyeder, hver glatt ovoid, hver potet.",
        },
        {
          pretitle: "Trinn tre · Hull senker det",
          title: "Hvert håndtak koster deg to",
          body: "Pakk nå flaten rundt en smultring. Triangulér torusen som du vil: V − E + F faller til 0. En dobbel torus, to smultringer limt side om side, gir χ = −2. Regelen er χ = 2 − 2g, der g er antallet hull (genus). Hvert håndtak du syr på koster deg 2. Euler-karakteristikken måler topologi i ett enkelt heltall: Den forteller deg hvor mange hull en lukket flate har, uansett hvordan den tegnes eller strekkes.",
        },
        {
          pretitle: "Trinn fire · Hvorfor det betyr noe",
          title: "Fra fotballer til Fields-medaljen",
          body: "Buckyball-kjemien tvinges av χ: Hvert fulleren-bur bygget av femkanter og sekskanter må inneholde nøyaktig 12 femkanter, fordi Euler-karakteristikken til en kule er 2. Buckminster Fullers geodetiske kupler følger samme regel. 3D-printer-slicere bruker V − E + F til å validere at et mesh er lukket og printbart. Gauss-Bonnet knytter den totale krumningen til en glatt flate til 2π·χ, og binder geometri til topologi i én ligning. Atiyah-Singer-indeksteoremet (Fields-medaljen 1966) er den moderne etterkommeren av samme idé, og Lakatos' Proofs and Refutations sporer de to århundrene av grensetilfeller som nesten brøt V − E + F = 2 og deretter styrket det.",
        },
      ],
    },
    konigsberg: {
      pretitle: "Tema · Analyse",
      title: "Broene i Königsberg",
      tagline: "Syv broer, én umulig tur.",
      intro:
        "Kunne du gå gjennom Königsberg, krysse hver bro nøyaktig én gang, og ende der du startet? Utforskeren lar deg prøve turen selv, se paritetsargumentet live mens du krysser hver bro, og legge til eller fjerne broer for å gjøre turen mulig.",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · Oppgaven",
          title: "En tur ingen kunne finne",
          body: "Königsberg strakk seg over Pregel-elven med to øyer og to elvebredder, fire landmasser til sammen, forbundet med syv broer. Byens innbyggere stilte et søndagsspørsmål: Kunne man ta en tur gjennom byen som krysset hver bro nøyaktig én gang og endte der man startet? Alle prøvde. Alle mislyktes. Ingen kunne bevise at det var umulig.",
        },
        {
          pretitle: "Trinn to · Eulers reduksjon",
          title: "Geometri blir topologi",
          body: "I 1736 gjorde Leonhard Euler noe ingen hadde gjort før. Han ignorerte avstander. Han ignorerte vinkler. Han ignorerte hvilken bro som lå oppstrøms for hvilken. Han tegnet de fire landmassene som fire prikker og de syv broene som syv kanter. Kartet ble en graf. Posisjonens problem (geometria situs) ble født, og med det både grafteori og topologi.",
        },
        {
          pretitle: "Trinn tre · Paritetsargumentet",
          title: "Hver landmasse trenger et jevnt antall",
          body: "Hver gang du går inn på en landmasse, bruker du én bro; når du går ut, bruker du en annen. Så hver landmasse trenger et jevnt antall broer ut fra seg, bortsett fra, muligens, start og slutt på turen. Königsberg hadde fire landmasser, alle med et oddetall broer. Fire oddegrads-noder er to for mange. Umulig.",
        },
        {
          pretitle: "Trinn fire · Grafteoriens fødsel",
          title: "Fra en søndagstur til den moderne verden",
          body: "Det samme paritetsargumentet driver nå GPS-ruting, den kinesiske postmanns-problemet (brukt til å optimalisere ruter for snøploger, søppelbiler og postbud), og DNA-assemblering: Hver moderne genom-assembler vandrer en Euler-sti gjennom en de Bruijn-graf. Andre verdenskrig ødela to av Königsbergs broer; bare fem av de opprinnelige syv står igjen. Den nåværende grafen har nøyaktig to noder av odde grad, så i dag er turen endelig mulig, selv om Euler ikke lenger er der til å ta den.",
        },
      ],
    },
    fourcolor: {
      pretitle: "Tema · Analyse",
      title: "Firefargesetningen",
      tagline: "Hvert flate kart trenger høyst fire farger.",
      intro:
        "Ethvert kart tegnet i planet kan farges med høyst fire farger slik at ingen to regioner som deler en grense får samme farge. Utforskeren lar deg bygge kart og se en tilbaketrekkings-fargingsalgoritme tildele høyst fire farger, region for region, med det minste gyldige valget hver gang.",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · Formodningen",
          title: "Francis Guthrie, 1852",
          body: "Mens han fargela et kart over grevskapene i England, la den unge Francis Guthrie merke til at fire farger alltid syntes å være nok. Han spurte broren Frederick, som spurte læreren sin Augustus De Morgan, som spurte alle. Formodningen så ufarlig ut, men holdt matematikere i sjakk i 124 år. Flere publiserte bevis (Kempe 1879, Tait 1880) viste seg å inneholde subtile huller ingen oppdaget på over et tiår.",
        },
        {
          pretitle: "Trinn to · Hvorfor tre ikke er nok, fem for mange",
          title: "Fire er den skarpe grensen",
          body: "Tre farger holder beviselig ikke: Fire innbyrdes naboregioner kan allerede tegnes i planet (tenk på tre land som møtes i ett hjørne med et fjerde rundt). Femfargesetningen, fra Heawood i 1890, er bevisbar på én side ved hjelp av Eulers formel V − E + F = 2 og et nøye gradargument. Å lukke gapet fra fem ned til fire er det som tok ytterligere åttiseks år.",
        },
        {
          pretitle: "Trinn tre · Appel-Haken-beviset, 1976",
          title: "Det første teoremet bevist av en datamaskin",
          body: "Kenneth Appel og Wolfgang Haken ved University of Illinois reduserte problemet til en endelig liste på 1834 «uunngåelige konfigurasjoner», og viste deretter at hver enkelt er reduserbar. Beviset deres kjørte på en IBM 370 i omkring 1200 timer. Mange matematikere nektet å akseptere det: Et bevis et menneske ikke kan lese i sin helhet, hevdet de, er ikke et bevis. Utgående post fra matematikkavdelingen ved University of Illinois ble frankert med «Four Colors Suffice» i årevis.",
        },
        {
          pretitle: "Trinn fire · Hvor det står",
          title: "Robertson-Sanders-Seymour-Thomas, Gonthier, og videre",
          body: "I 1996 forenklet Robertson, Sanders, Seymour og Thomas beviset til 633 konfigurasjoner og et renere utladningsargument. I 2005 mekaniserte Georges Gonthier hele beviset inne i bevisassistenten Coq: hvert logiske trinn, inkludert kasusanalysen, maskinverifisert ende til ende. Teoremet driver nå frekvenstildeling i mobilnett, registerallokering i kompilatorer, og planleggings- og timeplan­problemer overalt der konflikter danner en planar graf.",
        },
      ],
    },
    smallworld: {
      pretitle: "Tema · Analyse",
      title: "Seks grader og små verdener",
      tagline: "To hvilke som helst mennesker, seks håndtrykk fra hverandre.",
      intro:
        "Stanley Milgram sendte brev til fremmede og fant at, i snitt, seks videresendinger fikk dem tvers over Amerika. Førti år senere viste Watts og Strogatz hvorfor: Et drys av tilfeldige snarveier på et ellers regulært nettverk kollapser den gjennomsnittlige stilengden uten å røre den lokale klyngingen. Utforskeren lar deg justere Watts-Strogatz' omkoblingssannsynlighet p og se den gjennomsnittlige stilengden L kollapse i sanntid.",
      ctaInteractive: "→ Åpne Utforskeren",
      sections: [
        {
          pretitle: "Trinn én · Breveksperimentet",
          title: "Milgram, 1967",
          body: "Stanley Milgram, den gang ved Harvard, sendte brev til tilfeldige folk i Omaha og Wichita og ba dem videresende brevet, hånd til hånd, til en målaksjemegler i Boston, men bare via noen de personlig kjente ved fornavn. De fleste brevene kom aldri frem. De som gjorde det, brukte i snitt omtrent seks ledd fra avsender til mål. Folkemunne-uttrykket «seks grader av separasjon» var født. Snarveien: Samfunnet har knutepunkter, og knutepunktene står for mesteparten av rutingen.",
        },
        {
          pretitle: "Trinn to · Watts og Strogatz, 1998",
          title: "Omkobling med sannsynlighet p",
          body: "Start med et ringgitter: N noder på en sirkel, hver koblet til sine k nærmeste naboer på hver side. Grafen har høy klynging C (vennene dine er hverandres venner), men en lang gjennomsnittlig stilengde L av størrelsesorden N/k. Koble nå om hver kant med sannsynlighet p til et tilfeldig mål. Når p klatrer fra 0, kollapser L logaritmisk mens C knapt rører seg. Noen få tilfeldige snarveier krymper verden. Det søte punktet, rundt p ≈ 0,01 til 0,1, er smaverdensregimet: høy C som et gitter, lav L som en tilfeldig graf.",
        },
        {
          pretitle: "Trinn tre · Der verden faktisk er liten",
          title: "Filmer, hjerner, strømnett, nettet",
          body: "Akademiske samarbeidsgrafer ga oss Erdős-tallet; Hollywood ga oss Bacon-tallet («Six Degrees of Kevin Bacon»-leken). Rundormen C. elegans har en fullstendig kartlagt 302-nevroners hjerne med smaverdens-konnektivitet; menneskelige konnektomer viser samme signatur på langt større skala. Strømnett, internett, sitteringsnettverk, Wikipedias lenkegraf, protein-interaksjonsnettverk: Smaverdensregimet dukker opp overalt der noen tar bryet med å måle L og C. Verden er liten, strukturelt, nesten overalt.",
        },
        {
          pretitle: "Trinn fire · Konsekvenser",
          title: "Rask spredning, smart søk, syke hjerner",
          body: "I smaverdens-nettverk når virus, rykter og ideer alle fort: fantastisk for innovasjonsspredning, forferdelig under en pandemi. Kleinberg (2000) beviste at desentralisert grådig søk lykkes i små verdener bare når snarvei-fordelingen har den riktige eksponenten, og forklarte hvorfor Milgrams brev-videresendere faktisk kunne finne målet. Og klinisk nevrovitenskap bruker nå smaverdens-koeffisienter (σ, ω) som biomarkører: Alzheimer og schizofreni viser begge målbare avvik fra den friske smaverdens-signaturen.",
        },
      ],
    },
  },
  storyLabels: {
    nowTryIt: "Prøv det nå.",
    readyToFly: "Klar til å fly?",
    yourTurn: "Din tur.",
    stepIntoIt: "Tre inn.",
    buildWithOne: "Bygg med én eneste stein.",
  },
};
