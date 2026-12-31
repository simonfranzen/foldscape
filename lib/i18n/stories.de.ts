import type { StoriesDict } from "./stories";

export const de: StoriesDict = {
  sectionLabels: {
    cathedral: "Kathedrale",
    atelier: "Atelier",
    resonance: "Resonanz",
    story: "Story",
    explorer: "Explorer",
    sandbox: "Sandbox",
    sound: "Klang",
  },
  pages: {
    mandelbrot: {
      pretitle: "Thema II · Chaos",
      title: "Die Mandelbrot-Menge",
      tagline: "Quadrieren und addieren. Immer wieder.",
      intro:
        "Eines der meistfotografierten Objekte der Mathematik ist die Visualisierung einer absurd einfachen Regel. Unten: was die Regel ist, was wir eigentlich anschauen, und ein Knopf direkt in den Explorer, wenn du fliegen willst.",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Die Regel",
          title: "Wähle eine komplexe Zahl, dann iteriere",
          body: "Wähle eine beliebige komplexe Zahl c. Starte eine Folge bei z₀ = 0 und wende immer wieder zₙ₊₁ = zₙ² + c an. Das ist die ganze Regel. Wir stellen dann eine einzige Ja/Nein-Frage: Bleibt die Folge beschränkt oder wandert sie irgendwann ins Unendliche? Die Menge der c, für die die Folge beschränkt bleibt, ist die Mandelbrot-Menge. Alles weitere, auch das berühmte Bild, ist nur eine bunte Antwort auf diese Frage.",
        },
        {
          pretitle: "Schritt zwei · Die Bahn beobachten",
          title: "Drei Punkte, drei Schicksale",
          body: "Es hilft, die Folge tatsächlich zu sehen. Für ein c tief im Inneren der Menge zieht sich die Bahn auf eine kleine Schleife zusammen und verlässt sie nie. Für ein c knapp außerhalb wandert die Bahn nach außen und explodiert binnen weniger Schritte. Für ein c direkt am Rand tanzt die Bahn ewig, ohne sich je zu beruhigen oder zu entkommen. Die drei animierten Felder unten zeigen diese drei Regime nebeneinander.",
        },
        {
          pretitle: "Schritt drei · Warum das Bild unendlich ist",
          title: "Der Rand wird nie einfacher",
          body: "Sobald du jedes c danach einfärbst, wie schnell seine Bahn entkommt, leuchtet der Rand auf. Die erstaunliche Tatsache, bewiesen unter anderem von Tan Lei, ist: Der Rand ist in einem tiefen Sinn selbstähnlich; wo immer du hineinzoomst, findest du neue winzige Kopien der ganzen Form, umgeben von Filigran, das sich nie wiederholt. Deshalb geht der Explorer bis zu 10¹⁰ Zoom: Es gibt auf jeder Skala wirklich etwas Neues.",
        },
        {
          pretitle: "Schritt vier · Die Fixpunkte",
          title: "Wo die Mathematik sich versteckt",
          body: "Innerhalb der großen Kardioide in der Mitte konvergiert die Iteration zu einem einzigen Fixpunkt. Innerhalb jeder runden Scheibe, die daran hängt, zu einem 2-Zyklus, dann 4, dann 8: dieselbe Verdoppelungs-Kaskade wie bei der logistischen Abbildung. Die Mandelbrot-Menge ist in präzisem Sinn eine Karte davon, wo die logistische Geschichte ruhig ist und wo sie ins Chaos kippt. Zwei berühmte chaotische Systeme, ein Bild.",
        },
      ],
    },
    life: {
      pretitle: "Thema III · Berechnung",
      title: "Conways Game of Life",
      tagline: "Vier Regeln. Universen folgen.",
      intro:
        "Martin Gardner stellte Conways Regeln im Oktober 1970 in seiner Kolumne im Scientific American vor. Zwei Magazinseiten, vier Regelzeilen, und eine Gemeinschaft von Mathematiker:innen hat seither fünfzig Jahre damit verbracht zu entdecken, was schon darin steckte. Die Sandbox erlaubt dir, jedes Muster zu zeichnen und laufen zu lassen. Vorher: die vier Regeln in Aktion.",
      ctaInteractive: "→ Sandbox öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Die Regeln",
          title: "Geburt, Überleben, Tod, und sonst nichts",
          body: "Das Gitter ist unendlich, jede Zelle ist entweder lebendig oder tot, und jede Zelle schaut auf ihre acht Nachbarn. Findet eine tote Zelle ringsum genau drei lebende Nachbarn, geht sie an; hat eine lebende Zelle zwei oder drei lebende Nachbarn, hält sie sich bis zur nächsten Runde. Jeder andere Fall (zu wenige Nachbarn, zu viele Nachbarn, keine Nachbarn) tötet die Zelle. Die vier animierten Demos unten zeigen, wie jede Regel auf einem 5×5-Gitter zündet.",
        },
        {
          pretitle: "Schritt zwei · Von Regeln zur Bewegung",
          title: "Der Gleiter wandert",
          body: "Ein Muster aus fünf Zellen, der Gleiter, ist das kleinste bewegliche Ding in Life. Beobachte seine Schritte. Nach vier Generationen ist er wieder in seiner ursprünglichen Form, aber um eine Zelle diagonal verschoben. So funktioniert Bewegung in einer Welt, die den Begriff Bewegung nicht kennt: eine Form, die nach wenigen Regel-Anwendungen sich selbst woanders gleicht.",
        },
        {
          pretitle: "Schritt drei · Von Bewegung zu Berechnung",
          title: "Gleiter tragen Information",
          body: "Wenn ein Gleiter sich bewegt, kann er gezielt geschickt werden. Wenn er gezielt geschickt werden kann, kann er mit anderen Gleitern kollidieren. Aus Kollisionen lassen sich UND, ODER, NICHT bauen, und daraus jeder boolesche Schaltkreis. Es sind Turing-Maschinen, Game-of-Life-Simulatoren und ganze programmierbare Computer ausschließlich aus sorgfältig angeordneten Gleitern gebaut worden. Die Sandbox enthält die Gosper-Gleiter-Kanone als Preset: ein Muster, das alle dreißig Generationen einen Gleiter abfeuert, für immer.",
        },
        {
          pretitle: "Schritt vier · Was uns das sagt",
          title: "Komplexität braucht keine komplexen Regeln",
          body: "Die tiefere Aussage ist philosophisch. Life zeigt, dass aufwendige Struktur (Bewegung, Replikation, Berechnung, ja in den starken Varianten sogar Bewusstsein) in einer Regel sitzen kann, die auf eine Postkarte passt. Es ist dieselbe Lektion, die NAND für die Logik liefert und Regel 110 für Zellularautomaten. Ein kleiner Baustein, mit Disziplin angewendet, reicht.",
        },
      ],
    },
    nand: {
      pretitle: "Thema · Logik",
      title: "NAND-Gatter und Sheffer-Strich",
      tagline: "Ein Gatter genügt für die gesamte digitale Logik.",
      intro:
        "Das NAND-Gatter ist die einfachste Computerhardware, die du dir vorstellen kannst. Im Builder wechselst du zwischen Gattern und siehst live, wie ihr NAND-Skelett darunter aktualisiert.",
      ctaInteractive: "→ Builder öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Das Gatter",
          title: "Vier Zeilen, festgelegt 1913",
          body: "Henry Sheffers Strich (a ↑ b) ist die Negation von UND. Er liefert 1, außer wenn beide Eingänge 1 sind. Sheffers Arbeit von 1913 zeigte, dass dieser eine Operator (zusammen mit Konstanten und Variablen) jeden Satz der klassischen booleschen Logik ausdrücken kann. Charles Sanders Peirce hatte die duale Tatsache für NOR (↓) bereits dreißig Jahre zuvor in einem unveröffentlichten Manuskript notiert; sowohl NAND als auch NOR sind funktional vollständig, und beide gelangten unabhängig voneinander zu ihrem Ergebnis.",
        },
        {
          pretitle: "Schritt zwei · Alles andere bauen",
          title: "Derselbe Stein, viele Formen",
          body: "Der Trick ist Komposition. Speise den Ausgang eines NAND in ein weiteres NAND, manchmal mit einer Kopie der Eingabe an sich selbst verdrahtet, und die vier klassischen Gatter fallen fast unmittelbar heraus. NICHT ist ein NAND. UND sind zwei. ODER sind drei. XOR sind vier. Jeder weitere boolesche Ausdruck lässt sich daraus zusammensetzen.",
        },
        {
          pretitle: "Schritt drei · Warum Chips das nutzen",
          title: "Ein Meer aus NANDs im Silizium",
          body: "CMOS-Transistoren realisieren NAND mit vier Transistoren, weniger als UND oder ODER. Da sich jeder boolesche Ausdruck auf NANDs reduzieren lässt, synthetisieren Chipdesigner ganze Schaltungen oft aus nichts anderem: eine Reihe identischer NAND-Zellen, verdrahtet zu Addierern, Multiplexern, Speicher, schließlich einer CPU. Jeder moderne Computer ist physikalisch der Sheffer-Strich, ein paar Milliarden Mal iteriert.",
        },
        {
          pretitle: "Schritt vier · Die andere Seite",
          title: "NAND gewann den Chip, NOR gewann den Mond",
          body: "NOR (¬(a ∨ b)) ist das andere funktional vollständige Einzelgatter. Der Apollo Guidance Computer, der Menschen auf dem Mond landete, war ausschließlich aus NOR-Gattern gebaut. NAND gewann das Rennen um Consumer-Chips; NOR gewann den Mond. Zwei Wege, ein Universum zu bauen: Such dir eine Seite aus.",
        },
      ],
    },
    iota: {
      pretitle: "Thema · Berechnung",
      title: "Der Iota-Kombinator",
      tagline: "Ein Symbol, Turing-vollständig.",
      intro:
        "Iota ist die einfachste bekannte Ein-Kombinator-Basis: eine einzelne Umschreibungsregel, aus der jede berechenbare Funktion folgt. Der Reducer liest jeden SKI- oder Iota-Ausdruck und schreibt ihn Schritt für Schritt zu seiner Normalform um.",
      ctaInteractive: "→ Reducer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Kombinatorische Logik",
          title: "Zwei Buchstaben, die alles berechnen",
          body: "In den 1920er Jahren zeigten Moses Schönfinkel und Haskell Curry, dass sich die gesamte Berechnung aus zwei winzigen Regeln aufbauen lässt. Nenn sie S und K. Sie nehmen andere Dinge als Eingabe und ordnen sie um, keine Variablen nötig. Zusammen bilden sie den SKI-Kalkül, der nachweislich so mächtig ist wie jeder Lambda-Kalkül, jede Programmiersprache, jede Turing-Maschine.",
        },
        {
          pretitle: "Schritt zwei · Ein Symbol",
          title: "Chris Barkers Iota",
          body: "2001 fand Chris Barker einen einzelnen Kombinator, der sowohl S als auch K enthält. Er nannte ihn Iota (ι, ℩) und definierte ihn als ι x = x S K. Aus dieser einen Zeile lassen sich S und K wiederherstellen. Wende Iota in einem bestimmten Muster auf Iota an, und S fällt heraus. Ein anderes Muster gibt K. Mit nichts als dem Symbol ι und Klammern lässt sich jede berechenbare Funktion ausdrücken.",
        },
        {
          pretitle: "Schritt drei · Form des Beweises",
          title: "Universalität in einem einzigen Symbol",
          body: "Das Argument ist kurz. Iotas Definition liefert x S K, wenn Iota auf x angewendet wird. Wähle x geschickt (wieder Iota, angewendet auf Iota, angewendet auf Iota) und das Auseinanderfalten schält die Schichten ab, bis nur K übrig bleibt. Ein anderes Muster, und nur S bleibt übrig. Da S und K zusammen Turing-vollständig sind (Schönfinkel, 1924) und Iota beide produziert, muss Iota es allein auch sein.",
        },
        {
          pretitle: "Schritt vier · Warum das wichtig ist",
          title: "Eine philosophische Quittung",
          body: "Iota produziert keine schnellen oder lesbaren Programme; es liefert Existenzbeweise. Jeder Algorithmus, der in irgendeiner Sprache geschrieben werden kann, lässt sich als Iota-Ausdruck kodieren. Der Reducer im nächsten Raum erlaubt dir, einen Ausdruck einzutippen und Schritt für Schritt zuzuschauen, wie er sich auf die Normalform zubewegt (sofern eine existiert). Berechnung in ihrer minimalsten Form: ein einziges Symbol, eine einzige Regel, die ganze Mathematik.",
        },
      ],
    },
    rule110: {
      pretitle: "Thema · Berechnung",
      title: "Regel 110",
      tagline: "Eine Achtbit-Regel, nachweislich universell.",
      intro:
        "Ein Byte an Regel, angewendet auf eine Reihe Bits, reicht, um jede Berechnung zu kodieren. Der Simulator erlaubt dir, Regel, Saat und Geschwindigkeit live zu verändern.",
      ctaInteractive: "→ Simulator öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Der Aufbau",
          title: "Eine Reihe Zellen, eine Regel, wiederholen",
          body: "Ein elementarer Zellularautomat läuft auf einer Reihe von Zellen, die jeweils schwarz oder weiß sind. Die nächste Generation wird darunter gezeichnet: Jede Zelle schaut sich selbst und ihre zwei direkten Nachbarn an (drei Zellen) und entscheidet ihre Farbe nach einer festen Regel. Acht mögliche Nachbarschaftsmuster; für jedes eine 1-Bit-Antwort. Acht Bit = ein Byte = eine von 256 möglichen Regeln. Stephen Wolfram nummerierte sie von 0 bis 255 in Binärdarstellung.",
        },
        {
          pretitle: "Schritt zwei · Regel 110 lesen",
          title: "Acht Muster, ein Byte",
          body: "Schreibe die acht Drei-Zellen-Muster in absteigender Binärreihenfolge: 111, 110, 101, …, 000. Unter jedes Muster schreibst du den Wert der nächsten Generation für die mittlere Zelle. Lies die Antwortreihe als eine einzige Binärzahl: Bei Regel 110 ergibt das 01101110, also 110 in Dezimal. Die Regel ist genau dieses Byte.",
        },
        {
          pretitle: "Schritt drei · Ein Pixel wächst zu einem Universum",
          title: "Starte mit einem einzigen Punkt",
          body: "Setze die obere Reihe mit einer einzigen schwarzen Zelle, alles andere weiß. Wende die Regel an; zeichne die nächste Generation darunter. Wiederhole das für einige hundert Reihen. Bei Regel 110 ist das Ergebnis weder das langweilige Komplett-Schwarz/Weiß von Regeln wie 0 oder 255, noch das schlichte Sierpiński von Regel 90: Es ist ein permanenter Verkehr aus dreieckigen Gleitern vor einem gestreiften Hintergrund, geschichtet zu etwas, das wirklich nie zur Ruhe kommt.",
        },
        {
          pretitle: "Schritt vier · Der Beweis von Cook",
          title: "Es ist, beweisbar, ein Computer",
          body: "In den späten 1990ern zeigte Matthew Cook, wie sich bestimmte Gleitermuster in Regel 110 so anordnen lassen, dass ihre Kollisionen als Logikgatter wirken, und wie sich daraus ein funktionierendes zyklisches Tag-System zusammensetzen lässt, das selbst Turing-vollständig ist. Der Beweis ist verschachtelt, aber die Konsequenz ist sauber: Diese Achtbit-Regel, angewendet auf eine Reihe Bits, ist universell. Was auch immer du berechnen kannst, kannst du in Regel 110 tun.",
        },
      ],
    },
    logistic: {
      pretitle: "Thema · Chaos",
      title: "Die logistische Abbildung",
      tagline: "Eine harmlose Formel, in der Ordnung in Chaos kippt.",
      intro:
        "Ein Spielzeugmodell für die Bevölkerung von morgen, das mit einer einzigen Stellschraube zum meistuntersuchten Stück Chaos der Mathematik wird. Der Explorer lässt dich genau diese Schraube live drehen.",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Die Formel",
          title: "Eine Formel für die Bevölkerung von morgen",
          body: "Die logistische Gleichung von Pierre-François Verhulst aus dem Jahr 1845, in diskreter Zeit abgetastet, ergibt die Abbildung xₙ₊₁ = r · xₙ · (1 − xₙ). Lies x als Anteil der Kapazitätsgrenze zwischen 0 und 1; r als Wachstumsrate. Der Term (1 − x) ist die Bremse: Zu viele Individuen lassen die nächste Generation verhungern. Mit 0 ≤ r ≤ 4 bleibt die Iteration beschränkt.",
        },
        {
          pretitle: "Schritt zwei · Vom Frieden ins Chaos",
          title: "Verdoppeln, verdoppeln, weg",
          body: "Für r unter 1 stirbt jede Population aus. Von 1 bis 3 stellt sich ein einzelner Fixpunkt ein, eine stabile Bevölkerung. Bei r = 3 verliert der Fixpunkt seine Stabilität und spaltet sich in einen 2-Zyklus auf: dieses Jahr hoch, nächstes Jahr runter. Bei r ≈ 3,449 wird daraus ein 4-Zyklus, bei r ≈ 3,544 ein 8-Zyklus, und die Verdoppelungen häufen sich immer schneller, bis das System bei r ≈ 3,56995 endgültig ins Chaos fällt.",
        },
        {
          pretitle: "Schritt drei · Feigenbaums universelle Konstante",
          title: "Eine Zahl, die zwischen Systemen reist",
          body: "Miss das Verhältnis der Längen zweier aufeinanderfolgender Verdoppelungs-Intervalle. Heraus kommt δ ≈ 4,66920…, Mitchell Feigenbaums Konstante. Das Erstaunliche: Dieselbe Konstante taucht in völlig unzusammenhängenden Systemen auf, etwa der Hénon-Abbildung, dem Duffing-Oszillator, sogar in experimentellen Strömungsversuchen. Periodenverdopplung ist ein universeller Weg ins Chaos, und δ ist ihr Fingerabdruck.",
        },
        {
          pretitle: "Schritt vier · Inseln der Ordnung",
          title: "Wo sich Ruhe im Chaos versteckt",
          body: "Mitten im chaotischen Regime fällt das System plötzlich in einen stabilen 3-Zyklus zurück, bei r ≈ 1 + √8 ≈ 3,8284. Von dort verdoppelt es sich erneut (Periode 6, 12, 24) und betritt das Chaos wieder. Das Li-Yorke-Theorem macht die Pointe streng: 'Periode drei impliziert Chaos.' Robert Mays Aufsatz von 1976, 'Simple mathematical models with very complicated dynamics', stellte die ganze Geschichte den Biologen vor die Tür. Seither ist sie nicht wieder gegangen.",
        },
      ],
    },
    lorenz: {
      pretitle: "Thema · Chaos",
      title: "Der Lorenz-Attraktor",
      tagline: "Drei Zeilen Code, ein Schmetterling.",
      intro:
        "Ein Spielzeugmodell der Atmosphäre, das versehentlich die Chaostheorie erfand. Der Explorer integriert die Gleichungen live und lässt dich zusehen, wie die Bahn sich weigert, sich zu wiederholen.",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Eine Spielzeug-Atmosphäre",
          title: "Lorenz, 1963",
          body: "Edward Lorenz, Meteorologe am MIT, wollte Konvektion simulieren: Luft, die unten erwärmt und oben gekühlt wird. Margaret Hamilton hatte die früheren Wetterläufe programmiert; Ellen Fetter führte die Berechnungen hinter dem Drei-Gleichungen-Modell aus. Er reduzierte das Problem auf drei Variablen und drei Gleichungen. Sein Paper von 1963, 'Deterministic Nonperiodic Flow', argumentierte, dass selbst diese radikale Vereinfachung sich unvorhersehbar verhalten kann. Es blieb über ein Jahrzehnt weitgehend ungelesen.",
        },
        {
          pretitle: "Schritt zwei · Die drei Gleichungen",
          title: "Drei gekoppelte Zeilen",
          body: "dx/dt = σ(y − x). dy/dt = x(ρ − z) − y. dz/dt = xy − βz. σ ist die Prandtl-Zahl, ρ die Rayleigh-Zahl, β das geometrische Seitenverhältnis. Die berühmten chaotischen Werte sind σ = 10, ρ = 28, β = 8/3, von Lorenz selbst festgelegt. Verändere ρ und das System durchläuft einen langen Katalog von Verhalten (Fixpunkte, periodische Bahnen, transientes Chaos), bevor es den kanonischen Schmetterling erreicht.",
        },
        {
          pretitle: "Schritt drei · Der Schmetterling",
          title: "Ein Attraktor in 3D",
          body: "Integriere vorwärts in der Zeit, und die Bahn windet sich um zwei instabile Gleichgewichte, springt zwischen ihnen hin und her in einer Folge, die sich nie wiederholt. Die Form sieht in drei Dimensionen aus wie die Flügel eines Schmetterlings, daher der Name. Der Attraktor ist weder Kurve noch Fläche; seine Hausdorff-Dimension liegt bei etwa 2,06. Es ist ein seltsamer Attraktor: dicht in sich, niemals geschlossen, fraktal auf jeder Skala.",
        },
        {
          pretitle: "Schritt vier · Sensitive Abhängigkeit",
          title: "Warum Wettervorhersagen ein Horizont haben",
          body: "Nimm zwei Startpunkte, die sich um den Faktor 10⁻⁵ unterscheiden. Nach kurzer Zeit sind die beiden Bahnen vollständig unkorreliert. Lorenz formalisierte das als sensitive Abhängigkeit von den Anfangsbedingungen; der größte Lyapunov-Exponent ist positiv. In einem Vortrag von 1972 fragte er, ob 'der Flügelschlag eines Schmetterlings in Brasilien einen Tornado in Texas auslösen könnte', und gab der Disziplin damit ihr Bild. Genau dieser Exponent ist es, der jede Wettervorhersage nach etwa zwei Wochen zerlaufen lässt.",
        },
      ],
    },
    fourier: {
      pretitle: "Thema · Analysis",
      title: "Die Fourier-Transformation",
      tagline: "Jedes Signal ist eine Summe von Sinuswellen.",
      intro:
        "Eine der tiefsten einzelnen Tatsachen der Mathematik und der leise Motor von MP3, JPEG, WLAN und MRT. Der Explorer lässt dich Harmonische nacheinander hinzufügen und zusehen, wie eine Rechteckwelle aus reinen Sinüssen entsteht.",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Fouriers Behauptung",
          title: "Wärmeleitung, 1822",
          body: "Joseph Fourier veröffentlichte 1822 seine 'Analytische Theorie der Wärme'. Um die Wärmegleichung zu lösen, stellte er eine ungeheuerliche Behauptung auf: Jede Funktion, stetig oder springend, lässt sich als Summe reiner Sinus- und Cosinuswellen schreiben. Die Mathematiker:innen seiner Zeit glaubten ihm nicht. Es dauerte ein halbes Jahrhundert (Dirichlet, Riemann, Lebesgue), bis aus der Behauptung ein Theorem wurde.",
        },
        {
          pretitle: "Schritt zwei · Das Rezept",
          title: "Summe reiner Töne",
          body: "Für eine periodische Funktion: eine Fourier-Reihe, eine Summe über diskrete Frequenzen. Für eine beliebige integrierbare Funktion: eine Fourier-Transformierte f̂(ξ) = ∫ f(t) e^(−2πi ξ t) dt, ein kontinuierliches Spektrum. Beide sagen auf unterschiedliche Weise dasselbe: Ein Signal in der Zeit, wie kompliziert auch immer, zerfällt in reine Schwingungen. Ein Akkord wird zu seinen Tönen. Ein Foto wird zu seinen Streifen.",
        },
        {
          pretitle: "Schritt drei · Warum dein Handy funktioniert",
          title: "Versteckt in MP3, JPEG, MRT, WLAN",
          body: "Bestimme die wichtigen Frequenzen; wirf den Rest weg; komprimiere. MP3 behält die hörbaren Bänder und verwirft, was das Ohr nicht hört. JPEG zerlegt ein Bild in 8×8-Blöcke und behält die dominanten räumlichen Frequenzen. MRT-Scanner messen physikalisch Stichproben im Frequenzraum und transformieren rückwärts auf die Anatomie. WLAN und 5G nutzen OFDM und verteilen Daten parallel auf Tausende von Trägerfrequenzen. Die Cooley-Tukey-FFT (1965) machte all das schnell genug, um praktisch zu sein.",
        },
        {
          pretitle: "Schritt vier · Der Unschärfe-Handel",
          title: "Schärfer in der Zeit, unschärfer in der Frequenz",
          body: "Pferche ein Signal in ein schmales Zeitfenster, und seine Fourier-Transformierte verteilt sich zwangsläufig auf viele Frequenzen, und umgekehrt. Das ist keine Ingenieurstatsache; das ist Mathematik. Die Gauß-Funktion sitzt am Optimum dieses Handels: Sie ist ihre eigene Fourier-Transformierte. Dieselbe Ungleichung wird in der Physik zu Heisenbergs Unschärferelation. Zeit und Frequenz sind duale Koordinaten; man kann sie nicht beide zugleich scharfstellen.",
        },
      ],
    },
    godel: {
      pretitle: "Thema · Paradoxon",
      title: "Gödels Unvollständigkeit",
      tagline: "Die Mathematik wird nie vollständig sein.",
      intro:
        "Kurt Gödel, Wien, 1931. In jedem widerspruchsfreien formalen System, das reich genug ist, um die Arithmetik auszudrücken, gibt es wahre Aussagen, die das System selbst nicht beweisen kann. Der Explorer führt dich durch die Gödel-Nummerierung und die Konstruktion des selbstbezüglichen Satzes G, der in der Sprache der Arithmetik sagt: «Ich bin nicht beweisbar».",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Hilberts Traum",
          title: "Die ganze Mathematik mechanisieren",
          body: "Frühes zwanzigstes Jahrhundert. Whitehead und Russells Principia Mathematica (1910-1913) versuchten, jeden Satz der Arithmetik aus einem einzigen Turm logischer Axiome herzuleiten. David Hilbert verlangte in seinem Pariser Programm von 1900 und dann in seinem formalistischen Vorstoß der 1920er Jahre ein endliches, mechanisches System, aus dem sich jede wahre Aussage beweisen lässt und dessen Widerspruchsfreiheit von innen nachweisbar ist. Eine vollständige, widerspruchsfreie, entscheidbare formale Mathematik. Alle mit Papier und Geduld könnten im Prinzip jede mathematische Frage klären. Das war der Traum.",
        },
        {
          pretitle: "Schritt zwei · Die Gödel-Nummerierung",
          title: "Arithmetik, die über sich selbst spricht",
          body: "Gödels erster Schritt war ein Kodierungs-Trick. Weise jedem Symbol der formalen Sprache eine Zahl zu: ¬ → 1, ∨ → 2, ∀ → 3, =, +, ·, Klammern, Variablen und so weiter. Eine ganze Formel (s₁, s₂, …, sₖ) wird dann als die einzelne natürliche Zahl 2^s₁ · 3^s₂ · 5^s₃ · … aufeinanderfolgender Primzahlen kodiert. Wegen der Eindeutigkeit der Primfaktorzerlegung ist die Kodierung umkehrbar. Auch Beweise, also Folgen von Formeln, bekommen Zahlen. Plötzlich werden Eigenschaften wie «x ist ein Beweis von y» zu arithmetischen Prädikaten Prov(x, y), die das formale System über seine eigenen Aussagen ausdrücken kann.",
        },
        {
          pretitle: "Schritt drei · Der Diagonal-Trick",
          title: "G sagt: «G ist nicht beweisbar»",
          body: "Mit dem Diagonal-Lemma (ein direkter Nachfahre von Cantors Diagonalargument von 1891) konstruierte Gödel einen Satz G, dessen Gödel-Nummer ⌜G⌝ ist und der arithmetisch äquivalent zu ¬∃x Prov(x, ⌜G⌝) ist: «Keine Zahl x ist ein Beweis der Formel mit der Gödel-Nummer ⌜G⌝». In Klartext: G sagt «Ich bin in diesem System nicht beweisbar». Jetzt die Zange. Wenn G beweisbar ist, beweist das System eine falsche Aussage und ist widersprüchlich. Wenn G unbeweisbar ist, dann ist genau das, was G behauptet, wahr, aber das System kann es nicht beweisen. So oder so kollabiert Hilberts Traum einer vollständigen widerspruchsfreien Arithmetik. Der Zweite Unvollständigkeitssatz folgt fast unmittelbar: Ein solches System kann seine eigene Widerspruchsfreiheit nicht beweisen, denn könnte es das, würde es auch G beweisen und damit dem Ersten widersprechen.",
        },
        {
          pretitle: "Schritt vier · Wo es weiterwirkt",
          title: "Tarski, Turing, Church und jeder Beweisassistent seither",
          body: "Derselbe Diagonal-Trick taucht immer wieder auf. Alfred Tarski (1933) bewies, dass die Wahrheit in der Arithmetik innerhalb der Arithmetik nicht definierbar ist: die Undefinierbarkeit der Wahrheit. Alan Turing (1936) zeigte, dass das Halteproblem unentscheidbar ist, indem er über Turing-Maschinen diagonalisierte. Alonzo Church (1936) bewies, dass die Logik erster Stufe selbst unentscheidbar ist. Jedes dieser Ergebnisse ist strukturell ein Cousin von Gödels Satz: Ein System, das reich genug ist, sich selbst zu beschreiben, enthält eine Frage über sich, die es nicht beantworten kann. Moderne Beweisassistenten (Coq, Lean, Isabelle, HOL) operieren innerhalb von Gödels Grenzen: Sie können enorm viel Mathematik mechanisieren, aber sie können ihre eigene Widerspruchsfreiheit nicht beweisen, und es gibt konkrete zahlentheoretische Aussagen (Goodsteins Theorem, Paris-Harrington), die wahr und in der Peano-Arithmetik nachweislich unbeweisbar sind. Der Traum ist vorbei; das Gebäude ist größer denn je.",
        },
      ],
    },
    halting: {
      pretitle: "Thema · Berechnung",
      title: "Das Halteproblem",
      tagline: "Kein Programm kann jedes andere Programm vorhersagen.",
      intro:
        "Alan Turing, 1936. Lässt sich für ein Programm P und eine Eingabe x stets entscheiden, ob P auf x hält? Turing sagte Nein und bewies es mit einem selbstbezüglichen Diagonal-Trick, dem keine Maschine entkommen kann. Der Explorer lässt eine Handvoll Spielzeug-Programme auf einem kleinen Band laufen, damit du zuschauen kannst, wie einige terminieren, andere ewig laufen, und ein Programm, die Diagonale D, sich in genau den Widerspruch verdreht, den Turing aufgeschrieben hat.",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Die Frage",
          title: "Hält P auf x?",
          body: "Gegeben der Quellcode eines Programms P und eine Eingabe x: Entscheide, ob P irgendwann fertig wird oder ob es ewig läuft. Es klingt nach etwas, das ein hinreichend kluger Analysierer immer entscheiden können müsste: Programme sind schließlich endliche Zeichenketten, und ein Computer kann sie simulieren. David Hilbert verlangte 1928 in seinem Entscheidungsproblem genau ein solches universelles Entscheidungsverfahren. Mitte der 1930er Jahre näherten sich Alonzo Church (über den λ-Kalkül) und Alan Turing (über das, was wir heute Turing-Maschinen nennen) derselben Antwort von entgegengesetzten Seiten.",
        },
        {
          pretitle: "Schritt zwei · Turings Widerspruch",
          title: "Nimm halts(P, x) an, dann baue D",
          body: "Angenommen, zum Widerspruch, es gäbe eine totale berechenbare Funktion halts(P, x), die ⊤ liefert, wenn P auf der Eingabe x hält, und sonst ⊥. Dann können wir ein neues Programm D(P) schreiben: Berechne halts(P, P); liefert es ⊤, gehe in eine Endlosschleife; liefert es ⊥, halte sofort an. D ist erlaubt: Jeder seiner Schritte ist nach Annahme berechenbar. Nun frage: Was liefert halts(D, D)? Wenn halts(D, D) = ⊤, dann läuft D nach Definition auf der Eingabe D in eine Schleife, also hält D nicht auf D, im Widerspruch zu ⊤. Wenn halts(D, D) = ⊥, dann hält D auf D, im Widerspruch zu ⊥. Jede Antwort sprengt die Definition, also kann ein solches halts nicht existieren. (Turing 1936, ‚On Computable Numbers, with an Application to the Entscheidungsproblem'.)",
        },
        {
          pretitle: "Schritt drei · Diagonalisierung in Verkleidung",
          title: "Cantor, Gödel, Turing: derselbe Zug",
          body: "Derselbe Trick treibt Cantors Diagonale an (konstruiere eine reelle Zahl, die mit der n-ten Zahl der Liste in der n-ten Stelle nicht übereinstimmt), Gödels ersten Unvollständigkeitssatz (konstruiere einen Satz, der sagt ‚Ich bin nicht beweisbar') und Turings Halte-Argument (konstruiere ein Programm, das das Gegenteil dessen tut, was der Entscheider sagt). Jede Konstruktion legt die Kandidaten in einer Liste aus und liest entlang der Diagonale ein Objekt zusammen, das die Liste nicht enthalten kann. Das Halteproblem war das erste konkrete Entscheidungsproblem, von dem die Unentscheidbarkeit bewiesen wurde, der Moment, in dem die Grenzen der Berechenbarkeit zum Theorem wurden.",
        },
        {
          pretitle: "Schritt vier · Warum es heute zählt",
          title: "Rices Satz und die praktischen Folgen",
          body: "Rices Satz (Henry Gordon Rice, 1953) verallgemeinert Turing: Jede nicht-triviale semantische Eigenschaft von Programmen (‚gibt es jemals null zurück?', ‚leckt es Speicher?', ‚ist es bösartig?') ist unentscheidbar. Statische Analysierer müssen daher approximieren: Sie melden zu viel (Falsch-Positive) oder zu wenig (übersehene Fehler), nie beides sauber und vollständig. Compiler brechen beim Optimieren ab und weigern sich, jenseits einer Heuristik weiter zu inlinen. Antivirus-Engines können generell nie alle Schadsoftware fangen. Cloud-Autoscaler können nicht versprechen, dass ein abgegebener Job hält; sie deckeln stattdessen die CPU-Zeit. Das Halteproblem ist keine Kuriosität; es ist die Wand, an die jedes Programm-über-Programme irgendwann stößt.",
        },
      ],
    },
    pvsnp: {
      pretitle: "Thema · Berechnung",
      title: "P vs NP",
      tagline: "Die größte offene Frage der Informatik.",
      intro:
        "Manche Probleme sind leicht zu lösen. Andere sind leicht zu prüfen, sobald jemand dir die Antwort reicht. P vs NP fragt, ob diese beiden Klassen heimlich dasselbe sind, und ein Ja würde die moderne Kryptographie zertrümmern. Der Explorer ist ein kleiner 3-SAT-Solver, mit dem du sehen kannst, warum Verifikation trivial, Suche aber brutal ist: Wirf eine Formel hinein und folge DPLL den Backtracking-Baum hinunter, während es Belegungen probiert und ganze Zweige mit einem einzigen Widerspruch abschneidet.",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Zwei Klassen von Problemen",
          title: "Schnell lösbar vs. schnell verifizierbar",
          body: "P ist die Klasse der Entscheidungsprobleme, die eine deterministische Maschine in Polynomzeit lösen kann: zwei Zahlen multiplizieren, eine Liste sortieren, prüfen, ob ein Graph zusammenhängend ist. NP ist die Klasse, in der eine Polynomzeit-Maschine, sobald sie eine Kandidatenlösung erhält, verifizieren kann, dass die Antwort stimmt. Dass beide dasselbe sind, ist nicht offensichtlich. Sudoku ist das Schulbeispiel: Ein 9×9-Gitter auszufüllen ist wirklich schwer, aber wenn eine Freundin dir ein fertiges Gitter reicht, kannst du Zeile, Spalte und Block in einem einzigen linearen Durchgang bestätigen. Der schwere Teil ist die Lösung zu finden; der leichte Teil ist sie zu prüfen.",
        },
        {
          pretitle: "Schritt zwei · NP-Vollständigkeit",
          title: "Cook 1971, Karp 1972, Levin unabhängig",
          body: "1971 bewies Stephen Cook den Satz von Cook-Levin: Jedes Problem in NP lässt sich in Polynomzeit auf die boolesche Erfüllbarkeit (SAT) reduzieren. Leonid Levin veröffentlichte dasselbe Ergebnis unabhängig in der Sowjetunion. Ein Jahr später zeigte Richard Karp, dass 21 klassische Probleme (3-SAT, Hamiltonkreis, Clique, Subset Sum, die Entscheidungsversion des Travelling Salesman) alle in Polynomzeit aufeinander reduzierbar sind. Heute geht die Liste in die Tausende: Sudoku N×N, Tetris, verallgemeinertes Minesweeper, selbst Gitter-Modelle der Proteinfaltung gehören zur selben Äquivalenzklasse. Löse eines effizient, und du hast alle gelöst. Cook-Karp-Levin-Reduktionen verwandelten eine Frage über ein Problem in eine Frage über jedes interessante Suchproblem auf einmal.",
        },
        {
          pretitle: "Schritt drei · Was, wenn P = NP?",
          title: "Kryptographie fällt, Biologie biegt sich, das Universum wird langweilig",
          body: "Ein Polynomzeit-Algorithmus für 3-SAT würde sich mit Karp-Reduktionen zusammensetzen lassen, um RSA zu knacken (Faktorisieren wird machbar), elliptische-Kurven-Kryptographie zu brechen, jede jemals aufgezeichnete TLS-Sitzung zu entschlüsseln und jede digitale Signatur zu fälschen. Proteinfaltung würde zu einem Polynomzeit-Lookup zusammenfallen. Optimale Planung, optimale Registerzuteilung im Compiler, optimale Routenplanung (alle NP-harten Probleme, die Ingenieure heute approximieren) hätten exakte polynomielle Lösungen. Die meisten Informatiker:innen wetten dagegen: Scott Aaronsons Umfrage im Fach setzt >80% auf P ≠ NP. Aber weder Beweis noch Widerlegung existieren. Die einzige Einbettung, die wir sicher kennen, ist P ⊆ NP ⊆ PSPACE ⊆ EXP, wobei P ⊊ EXP durch den Zeithierarchiesatz bewiesen ist; mindestens eine dieser Einbettungen ist also strikt, aber niemand weiß, welche.",
        },
        {
          pretitle: "Schritt vier · Der 1-Millionen-Dollar-Preis",
          title: "Clay-Millennium-Problem, 2000",
          body: "Das Clay Mathematics Institute zählte P vs NP im Mai 2000 zu den sieben Millennium-Preis-Problemen, mit 1 000 000 Dollar für eine korrekte Auflösung in beide Richtungen. Es ist das einzige der sieben, das die Alltagstechnik direkt berührt. Dutzende falscher Beweise zirkulieren jedes Jahr; Vinay Deolalikars Ankündigung von 2010 war der prominenteste jüngere Versuch und löste sich innerhalb von Wochen in Luft auf. Die gemeinschaftliche Erwartung lautet, dass die Antwort P ≠ NP ist. Die ungelöste Frage ist nicht, wie die Antwort lautet, sondern warum, und welcher Teil der Mathematik die passende Technik für untere Schranken liefern wird. Über vierzig Jahre an Barrieren (Relativierung, natürliche Beweise, Algebraisierung) sagen, sie wird nicht aus einer Methode kommen, die wir heute kennen.",
        },
      ],
    },
    rsa: {
      pretitle: "Thema · Berechnung",
      title: "RSA & Einwegfunktionen",
      tagline: "Multiplizieren ist leicht. Faktorisieren ist unmöglich.",
      intro:
        "Rivest, Shamir und Adleman, 1977: das erste veröffentlichte Public-Key-Verfahren und, fast ein halbes Jahrhundert später, immer noch das, was den Großteil des laufenden Internets absichert. Der Explorer führt dich an kleinen Zahlen durch eine vollständige RSA-Schlüsselerzeugung, Verschlüsselung und Entschlüsselung, damit du jeden Schritt siehst: Primzahlen wählen, öffentlichen und privaten Exponenten ableiten, dann eine Nachricht verschlüsseln und zusehen, wie dieselbe Mathematik sie wieder aufzieht.",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Die Asymmetrie",
          title: "Einwegfunktionen: leicht vorwärts, schwer zurück",
          body: "Zwei riesige Primzahlen p und q zu multiplizieren ist schnell: wenige Millisekunden auf einem Smartphone. p und q aus ihrem Produkt n = p · q wiederzugewinnen, ist es nicht: Der beste bekannte klassische Algorithmus (das allgemeine Zahlkörpersieb) läuft in subexponentieller, aber superpolynomieller Zeit, und ein 2048-Bit-n liegt bequem außerhalb der Reichweite jeder je gebauten Maschine. Diese Einweg-Eigenschaft (billig vorwärts, ruinös teuer rückwärts) ist das Fundament der Public-Key-Kryptographie. RSA kleidet die Asymmetrie so ein, dass ein öffentlicher Schlüssel an jeden weitergegeben werden kann und nur der Inhaber des passenden privaten Schlüssels lesen kann, was zurückgeschrieben wurde.",
        },
        {
          pretitle: "Schritt zwei · Schlüsselerzeugung",
          title: "Wähle e, leite d über den erweiterten Euklid ab",
          body: "Berechne φ(n) = (p − 1)(q − 1), Eulers Totient, die Anzahl der zu n teilerfremden Zahlen in [1, n]. Wähle einen kleinen öffentlichen Exponenten e, teilerfremd zu φ(n); 65537 ist die kanonische Wahl, weil es prim ist, nur zwei gesetzte Bits hat und jeden bekannten Angriff mit kleinem Exponenten übersteht. Berechne dann den privaten Exponenten d = e⁻¹ mod φ(n) mit dem erweiterten euklidischen Algorithmus: Er liefert Bézout-Koeffizienten (x, y) mit e·x + φ(n)·y = 1, und x mod φ(n) ergibt d. Der öffentliche Schlüssel ist das Paar (n, e); der private Schlüssel ist (n, d). Wirf p und q weg, sobald du d in der Hand hast.",
        },
        {
          pretitle: "Schritt drei · Verschlüsseln und entschlüsseln",
          title: "c = m^e mod n,   m = c^d mod n",
          body: "Behandle den Klartext m als ganze Zahl in [0, n). Der Geheimtext ist c = m^e mod n; entschlüsselt wird mit m = c^d mod n. Der Grund, warum das funktioniert, kommt direkt von Euler und Fermat: Weil ed ≡ 1 mod φ(n), gilt m^(ed) = m^(1 + kφ(n)) ≡ m mod n für jedes zu n teilerfremde m (Eulers Satz), und ein kurzes Argument mit dem chinesischen Restsatz dehnt die Identität auf jedes m in [0, n) aus. Square-and-Multiply verwandelt die riesigen Exponenten in ein paar tausend modulare Multiplikationen: in der Praxis schnell, mathematisch exakt.",
        },
        {
          pretitle: "Schritt vier · Wo es heute steht",
          title: "Von TLS zur Post-Quanten-Migration",
          body: "RSA ist die Mathematik unter jedem TLS-Handshake, den dein Browser noch mit einem RSA-Zertifikat aushandelt, unter SSH-Host-Schlüsseln, unter den Code-Signing-Ketten, die Apps von Apple und Google authentifizieren, unter elektronischen Reisepässen und den frühen Generationen der Blockchain. Doch 1994 schrieb Peter Shor einen Quantenalgorithmus auf, der ganze Zahlen in Polynomzeit faktorisiert; sobald ein hinreichend großer fehlertoleranter Quantencomputer existiert, bricht RSA. Noch existiert keiner, aber der Zeitplan ist unsicher genug, dass NIST Post-Quanten-Nachfolger standardisiert hat (CRYSTALS-Kyber für den Schlüsselaustausch 2024, CRYSTALS-Dilithium für Signaturen), und die weltweite Migration ist bereits im Gange.",
        },
      ],
    },
    mobius: {
      pretitle: "Thema · Geometrie",
      title: "Möbiusband & Kleinsche Flasche",
      tagline: "Flächen mit nur einer Seite.",
      intro:
        "Nimm einen Papierstreifen, gib ihm eine halbe Drehung, klebe die Enden zusammen, und du hast eine Fläche mit einer Seite und einer Kante. Der Explorer zeigt ein rotierendes 3D-Möbiusband, das du an verschiedenen Verhältnissen aufschneiden kannst, um zu sehen, was dabei herausfällt: In der Mitte aufschneiden, und es bleibt ein Stück; auf einem Drittel aufschneiden, und du bekommst zwei ineinander verschlungene Ringe. Eine Schaltfläche wechselt zur Kleinschen Flasche, dem geschlossenen Analogon, das vier Dimensionen braucht, um ohne Selbstschnitt zu existieren.",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Die halbe Drehung",
          title: "Klebe die Enden mit einem Dreh",
          body: "Nimm einen rechteckigen Papierstreifen. Gib einem Ende eine halbe Drehung (180°), bevor du es ans andere klebst. Das Ergebnis hat eine Kante und eine Seite. Wandere mit einem Stift darüber, und du bedeckst, was wie beide ‚Seiten' aussieht, ohne je den Rand zu überqueren; verfolge die Kante, und du kommst erst nach zwei Umrundungen wieder am Startpunkt an. Unabhängig entdeckt von August Ferdinand Möbius und Johann Benedict Listing 1858, die erste nicht-orientierbare Fläche, die jemals explizit aufgeschrieben wurde. Ihre Euler-Charakteristik ist χ = 0.",
        },
        {
          pretitle: "Schritt zwei · Überraschungen mit der Schere",
          title: "Was Schnitte über Topologie verraten",
          body: "Schneide das Möbiusband in der Mitte auf. Es fällt nicht auseinander; du erhältst einen längeren Streifen mit zwei vollen Drehungen (vier halben Drehungen), und entscheidend: Dieser Streifen ist wieder zweiseitig. Schneide ein Möbiusband ein Drittel vom Rand entfernt auf, parallel zur Kante einmal ringsum, und die Schere reist zweimal um das Band, bevor sich der Schnitt schließt: Heraus kommen zwei ineinander verschlungene Ringe, ein schmäleres, neues Möbiusband (innen, mit nach wie vor einer halben Drehung) und ein längerer, zweiseitiger Ring mit zwei vollen Halbdrehungen, der kein Möbiusband mehr ist, beide ineinander gehakt. Die Topologie steckt voller solcher Überraschungen: die globale Verdrehung, die sich hinter lokaler Flachheit versteckt.",
        },
        {
          pretitle: "Schritt drei · Die Kleinsche Flasche",
          title: "Felix Klein, 1882",
          body: "Nimm jetzt einen Schlauch und klebe ein Ende ans andere, nachdem du es durch die Wand des Schlauchs gefädelt hast, die Kreise dabei mit entgegengesetzter Orientierung aufeinanderlegend. Im vierdimensionalen Raum ist das eine vollkommen glatte, geschlossene, nicht-orientierbare Fläche: keine Kante, kein Innen, kein Außen. Felix Klein beschrieb sie 1882. In drei Dimensionen zwingt das Durchfädeln den Schlauch, sich selbst zu durchdringen, sodass jede gläserne Kleinsche Flasche, die du je gesehen hast, eine Immersion ist und keine echte Einbettung. Klebt man zwei Möbiusbänder entlang ihrer einzigen Kante zusammen, ist das Ergebnis genau eine Kleinsche Flasche.",
        },
        {
          pretitle: "Schritt vier · Wo sie leben",
          title: "Von Antriebsriemen zur Chemie",
          body: "Möbiusbänder tauchen als Förder- und Druckerbänder auf (der Verschleiß verteilt sich auf die gesamte Fläche und verdoppelt die Lebensdauer), als Max Bills Skulpturen ‚Unendliche Schleife', als Möbius-Widerstände, die ihre eigene Selbstinduktion auslöschen, als supraleitende Mikrowellen-Möbius-Wellenleiter und seit 2003 als möbius-aromatische Moleküle, die Rainer Herges synthetisierte. Das vertraute Recycling-Dreieck ist streng genommen ein Möbiusband mit drei Halbdrehungen, immer noch einseitig, aber stärker verdreht als das klassische Ein-Halbdrehungs-Band. Vor allem aber sind das Möbiusband und die Kleinsche Flasche die Einstiegstore zur Klassifikation der Flächen, dem Theorem, dass jede geschlossene Fläche bis auf Homöomorphie durch Geschlecht, Orientierbarkeit und eine einzige ganze Zahl χ bestimmt ist.",
        },
      ],
    },
    eulerchar: {
      pretitle: "Thema · Geometrie",
      title: "Die Euler-Charakteristik",
      tagline: "V − E + F = 2, ganz gleich, welche Form.",
      intro:
        "Descartes schrieb sie 1639 auf, und Euler entdeckte sie ein Jahrhundert später wieder: Zähle die Ecken, Kanten und Flächen eines beliebigen konvexen Polyeders, und V − E + F ergibt stets 2. Der Explorer geht durch die platonischen und archimedischen Körper und zählt V, E, F live mit: Du siehst, wie die Formel über Würfel, Dodekaeder und Fußball hinweg standhält. Dann biege die Fläche um einen Donut und sieh zu, wie die Konstante sich ändert.",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Zähle Ecken, Kanten, Flächen",
          title: "Die Konstante, die sich nicht bewegen lässt",
          body: "Nimm einen Würfel: 8 Ecken, 12 Kanten, 6 Flächen. Ziehe ab und addiere: 8 − 12 + 6 = 2. Probier ein Tetraeder: 4 − 6 + 4 = 2. Der Fußball (ein abgestumpftes Ikosaeder, zwölf Fünfecke und zwanzig Sechsecke entlang ihrer Kanten zusammengenäht) hat 60 Ecken, 90 Kanten, 32 Flächen, und 60 − 90 + 32 = 2, wieder einmal. Geh jeden platonischen und archimedischen Körper durch, den die Griechen je gezeichnet haben, und die Antwort ist dieselbe. Die Konstante ist kein Zufall.",
        },
        {
          pretitle: "Schritt zwei · Topologie, nicht Geometrie",
          title: "Drücke den Würfel in eine Kugel",
          body: "Blase den Würfel auf, bis er sich zu einer perfekten Kugel ausbeult. Die Ecken runden sich ab, die geraden Kanten krümmen sich, die flachen Flächen wölben sich nach außen: V − E + F ist immer noch 2. Dasselbe gilt, wenn du ihn zu einem Pfannkuchen plattdrückst, in ein Ei drehst oder in jede Form ziehst, die dir gefällt, solange du nicht zerreißt, klebst oder ein Loch hineinschlägst. Die Zahl hängt nur von der Topologie ab. χ = 2 für jede Form, die topologisch einer Kugel entspricht: für die Oberfläche jedes konvexen Polyeders, jedes glatten Ovoids, jeder Kartoffel.",
        },
        {
          pretitle: "Schritt drei · Löcher senken sie",
          title: "Jeder Henkel kostet dich zwei",
          body: "Wickle die Fläche jetzt um einen Donut. Triangulier den Torus, wie du willst: V − E + F fällt auf 0. Ein Doppeltorus, zwei Donuts Seite an Seite verklebt, liefert χ = −2. Die Regel ist χ = 2 − 2g, wobei g die Anzahl der Löcher ist (das Geschlecht). Jeder Henkel, den du annähst, kostet dich 2. Die Euler-Charakteristik misst Topologie in einer einzigen ganzen Zahl: Sie verrät dir, wie viele Löcher eine geschlossene Fläche hat, ganz gleich, wie sie gezeichnet oder gedehnt ist.",
        },
        {
          pretitle: "Schritt vier · Warum das zählt",
          title: "Vom Fußball zur Fields-Medaille",
          body: "Die Chemie der Buckybälle wird durch χ erzwungen: Jeder Fulleren-Käfig aus Fünfecken und Sechsecken muss genau 12 Fünfecke enthalten, weil die Euler-Charakteristik einer Kugel 2 ist. Buckminster Fullers geodätische Kuppeln folgen derselben Regel. 3D-Druck-Slicer nutzen V − E + F, um zu prüfen, ob ein Netz geschlossen und druckbar ist. Gauß-Bonnet verknüpft die Gesamtkrümmung einer glatten Fläche mit 2π·χ und bindet so Geometrie an Topologie in einer einzigen Gleichung. Der Atiyah-Singer-Indexsatz (Fields-Medaille 1966) ist der moderne Nachfahre derselben Idee, und Lakatos' ‚Beweise und Widerlegungen' zeichnet die zwei Jahrhunderte an Grenzfällen nach, die V − E + F = 2 fast gebrochen und dann gestärkt haben.",
        },
      ],
    },
    konigsberg: {
      pretitle: "Thema · Analysis",
      title: "Die Königsberger Brücken",
      tagline: "Sieben Brücken, ein unmöglicher Spaziergang.",
      intro:
        "Könntest du durch Königsberg laufen, jede Brücke genau einmal überqueren und wieder dort enden, wo du angefangen hast? Der Explorer lässt dich den Spaziergang selbst probieren, das Paritätsargument live mitlaufen sehen, während du Brücke für Brücke überquerst, und Brücken hinzufügen oder entfernen, um den Spaziergang möglich zu machen.",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Das Rätsel",
          title: "Ein Spaziergang, den niemand fand",
          body: "Königsberg lag rittlings über dem Pregel mit zwei Inseln und zwei Flussufern, insgesamt vier Landstücke, verbunden durch sieben Brücken. Die Bürger:innen stellten eine Sonntagsspaziergang-Frage: Könnte man durch die Stadt laufen, jede Brücke genau einmal überqueren und am Startpunkt enden? Alle versuchten es. Alle scheiterten. Niemand konnte beweisen, dass es unmöglich war.",
        },
        {
          pretitle: "Schritt zwei · Eulers Reduktion",
          title: "Aus Geometrie wird Topologie",
          body: "1736 tat Leonhard Euler etwas, das niemand zuvor getan hatte. Er ignorierte Entfernungen. Er ignorierte Winkel. Er ignorierte, welche Brücke flussaufwärts von welcher lag. Er zeichnete die vier Landstücke als vier Punkte und die sieben Brücken als sieben Kanten. Die Karte wurde zu einem Graphen. Das Problem der Lage (geometria situs) war geboren, und mit ihm zugleich Graphentheorie und Topologie.",
        },
        {
          pretitle: "Schritt drei · Das Paritätsargument",
          title: "Jedes Landstück braucht eine gerade Anzahl",
          body: "Jedes Mal, wenn du ein Landstück betrittst, nutzt du eine Brücke; wenn du es verlässt, eine andere. Also braucht jedes Landstück eine gerade Anzahl anliegender Brücken, außer vielleicht Anfang und Ende des Spaziergangs. Königsberg hatte vier Landstücke, alle mit einer ungeraden Anzahl Brücken. Vier Knoten ungeraden Grades sind zwei zu viel. Unmöglich.",
        },
        {
          pretitle: "Schritt vier · Die Geburt der Graphentheorie",
          title: "Vom Sonntagsspaziergang zur modernen Welt",
          body: "Dasselbe Paritätsargument treibt heute GPS-Routing an, das Chinese-Postman-Problem (eingesetzt zur Routenoptimierung für Schneepflüge, Müllwagen und Briefträger:innen) und die DNA-Assemblierung: Jeder moderne Genom-Assembler läuft einen eulerschen Pfad durch einen de-Bruijn-Graphen. Der Zweite Weltkrieg zerstörte zwei von Königsbergs Brücken; nur fünf der ursprünglichen sieben sind übrig. Der heutige Graph hat genau zwei Knoten ungeraden Grades, also ist der Spaziergang heute endlich möglich, auch wenn Euler nicht mehr da ist, um ihn zu unternehmen.",
        },
      ],
    },
    fourcolor: {
      pretitle: "Thema · Analysis",
      title: "Der Vierfarbensatz",
      tagline: "Jede flache Karte braucht höchstens vier Farben.",
      intro:
        "Jede in der Ebene gezeichnete Karte lässt sich mit höchstens vier Farben so einfärben, dass zwei aneinandergrenzende Regionen nie dieselbe Farbe bekommen. Der Explorer lässt dich Karten bauen und einem Backtracking-Färbealgorithmus zuschauen, der Region für Region höchstens vier Farben verteilt, immer mit der kleinsten gültigen Wahl.",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Die Vermutung",
          title: "Francis Guthrie, 1852",
          body: "Als der junge Francis Guthrie eine Karte der englischen Grafschaften einfärbte, bemerkte er, dass vier Farben immer auszureichen schienen. Er fragte seinen Bruder Frederick, der fragte ihren Lehrer Augustus De Morgan, der wiederum alle fragte. Die Vermutung sah harmlos aus und brachte Mathematiker:innen 124 Jahre lang ins Stocken. Mehrere veröffentlichte Beweise (Kempe 1879, Tait 1880) entpuppten sich als Beweise mit feinen Lücken, die über ein Jahrzehnt lang niemand bemerkte.",
        },
        {
          pretitle: "Schritt zwei · Warum drei nicht reicht und fünf zu viel ist",
          title: "Vier ist die scharfe Schranke",
          body: "Drei Farben reichen nachweislich nicht: Vier paarweise benachbarte Regionen lassen sich in der Ebene bereits zeichnen (denk an drei Länder, die an einer Ecke aufeinandertreffen, mit einem vierten ringsherum). Der Fünffarbensatz, von Heawood 1890 bewiesen, ist auf einer Seite mit Eulers Formel V − E + F = 2 und einem sorgfältigen Gradargument beweisbar. Die Lücke von fünf herunter auf vier zu schließen, brauchte weitere sechsundachtzig Jahre.",
        },
        {
          pretitle: "Schritt drei · Der Appel-Haken-Beweis, 1976",
          title: "Der erste vom Computer bewiesene Satz",
          body: "Kenneth Appel und Wolfgang Haken an der University of Illinois reduzierten das Problem auf eine endliche Liste von 1834 «unvermeidbaren Konfigurationen» und zeigten dann, dass jede davon reduzibel ist. Ihr Beweis lief etwa 1200 Stunden auf einem IBM 370. Viele Mathematiker:innen weigerten sich, ihn zu akzeptieren: Ein Beweis, den ein Mensch nicht zur Gänze lesen kann, argumentierten sie, sei kein Beweis. Die ausgehende Post der Mathematik-Abteilung der University of Illinois wurde jahrelang mit «Four Colors Suffice» freigestempelt.",
        },
        {
          pretitle: "Schritt vier · Wo es heute steht",
          title: "Robertson-Sanders-Seymour-Thomas, Gonthier und weiter",
          body: "1996 vereinfachten Robertson, Sanders, Seymour und Thomas den Beweis auf 633 Konfigurationen und ein saubereres Entladungsargument. 2005 mechanisierte Georges Gonthier den gesamten Beweis innerhalb des Beweisassistenten Coq: jeden logischen Schritt, einschließlich der Fallanalyse, maschinell verifiziert vom Anfang bis zum Ende. Der Satz treibt heute die Frequenzzuweisung in Mobilfunknetzen, die Registerzuteilung in Compilern und Stundenplan- sowie Routenplanungsprobleme überall dort, wo Konflikte einen planaren Graphen bilden.",
        },
      ],
    },
    smallworld: {
      pretitle: "Thema · Analysis",
      title: "Sechs Grade & kleine Welten",
      tagline: "Zwei beliebige Menschen, sechs Händedrücke voneinander entfernt.",
      intro:
        "Stanley Milgram schickte Briefe an Fremde und stellte fest, dass im Schnitt sechs Weiterleitungen sie quer durch Amerika brachten. Vierzig Jahre später zeigten Watts und Strogatz, warum: Eine Prise zufälliger Abkürzungen in einem sonst regelmäßigen Netz lässt die mittlere Pfadlänge einbrechen, ohne das lokale Clustering anzurühren. Der Explorer lässt dich die Watts-Strogatz-Umverdrahtungswahrscheinlichkeit p einstellen und in Echtzeit zusehen, wie die mittlere Pfadlänge L kollabiert.",
      ctaInteractive: "→ Explorer öffnen",
      sections: [
        {
          pretitle: "Schritt eins · Das Brief-Experiment",
          title: "Milgram, 1967",
          body: "Stanley Milgram, damals in Harvard, schickte Briefe an zufällige Menschen in Omaha und Wichita und bat sie, den Brief von Hand zu Hand an einen Ziel-Börsenmakler in Boston weiterzuleiten, aber nur über jemanden, den sie persönlich beim Vornamen kannten. Die meisten Briefe kamen nie an. Die, die es schafften, brauchten im Schnitt etwa sechs Glieder vom Absender bis zum Ziel. Die popkulturelle Phrase «sechs Grade der Trennung» war geboren. Die Abkürzung: Die Gesellschaft hat Knotenpunkte, und die Knotenpunkte erledigen den Großteil der Vermittlung.",
        },
        {
          pretitle: "Schritt zwei · Watts und Strogatz, 1998",
          title: "Umverdrahten mit Wahrscheinlichkeit p",
          body: "Starte mit einem Ringgitter: N Knoten auf einem Kreis, jeder mit seinen k nächsten Nachbarn auf jeder Seite verbunden. Der Graph hat einen hohen Cluster-Koeffizienten C (deine Freunde sind miteinander befreundet), aber eine lange mittlere Pfadlänge L in der Größenordnung von N/k. Verdrahte nun jede Kante mit Wahrscheinlichkeit p zu einem zufälligen Ziel um. Mit steigendem p von 0 fällt L logarithmisch, während C kaum von der Stelle rückt. Wenige zufällige Abkürzungen schrumpfen die Welt. Genau in diesem Zwischenbereich, um p ≈ 0,01 bis 0,1, liegt das Kleine-Welt-Regime: hohes C wie ein Gitter, niedriges L wie ein Zufallsgraph.",
        },
        {
          pretitle: "Schritt drei · Wo die Welt wirklich klein ist",
          title: "Filme, Gehirne, Netze, das Web",
          body: "Akademische Kollaborationsgraphen gaben uns die Erdős-Zahl; Hollywood gab uns die Bacon-Zahl (das Spiel «Six Degrees of Kevin Bacon»). Der Wurm C. elegans hat ein vollständig kartiertes 302-Neuronen-Gehirn mit Kleine-Welt-Konnektivität; menschliche Konnektome zeigen dieselbe Signatur auf weit größerer Skala. Stromnetze, das Internet, Zitationsnetzwerke, der Linkgraph der Wikipedia, Protein-Interaktionsnetzwerke: Das Kleine-Welt-Regime taucht überall dort wieder auf, wo sich jemand die Mühe macht, L und C zu messen. Die Welt ist strukturell fast überall klein.",
        },
        {
          pretitle: "Schritt vier · Folgen",
          title: "Schnelle Ausbreitung, kluge Suche, kranke Gehirne",
          body: "In Kleine-Welt-Netzen erreichen Viren, Gerüchte und Ideen schnell alle: wunderbar für die Diffusion von Innovationen, schrecklich während einer Pandemie. Kleinberg (2000) bewies, dass dezentrale Greedy-Suche in kleinen Welten nur dann gelingt, wenn die Abkürzungsverteilung den richtigen Exponenten hat, was erklärt, warum Milgrams Brief-Weiterleiter:innen das Ziel überhaupt finden konnten. Und die klinische Neurowissenschaft nutzt heute Kleine-Welt-Koeffizienten (σ, ω) als Biomarker: Alzheimer und Schizophrenie zeigen beide messbare Abweichungen von der gesunden Kleine-Welt-Signatur.",
        },
      ],
    },
  },
  storyLabels: {
    nowTryIt: "Jetzt probier es.",
    readyToFly: "Bereit zu fliegen?",
    yourTurn: "Du bist dran.",
    stepIntoIt: "Tritt ein.",
    buildWithOne: "Mit einem Stein bauen.",
  },
};
