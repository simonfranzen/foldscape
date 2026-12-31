import type { AtlasDict } from "./atlas";
import { EN_PLACEHOLDERS } from "./placeholders";

export const de: AtlasDict = {
  landing: {
    pretitle: "Foldscape: ein interaktiver Atlas mathematischer Kuriositäten",
    title1: "Aus fast nichts",
    title2: "alles",
    subtitle:
      "Ein interaktiver Atlas mathematischer Ideen, von Fraktalen und Chaos bis Logik und Berechenbarkeit, in denen sich aus einer einzigen Regel ein ganzes Universum entfaltet.",
    hook: "Eine Operation. Eine Regel. Eine Gleichung. Und plötzlich: Logik, Leben, Chaos. Universen aus fast nichts: Mathematik in dem Moment, in dem sie aufhört Hausaufgabe zu sein und anfängt, wie Kunst auszusehen.",
    intro1:
      "Jeder Raum beginnt bei fast nichts (ein Operator, eine Regel, eine Gleichung) und läuft, bis das Bild dicht wird. Jeder Raum ist fertig ausgebaut; du darfst an jedem Knopf drehen, jede Iteration neu starten, jedes Bild bis zur letzten Stelle zoomen.",
    intro2:
      "Klicke eine Kachel, um einzutreten. Zwei Minuten Lesen, zehn Minuten Spielen. Keine Tricks. Es sind die kleinen Aussagen, zu denen Mathematiker:innen immer wieder zurückkehren, hier aufbereitet, damit du sie siehst.",
    forWhomLabel: "Für wen das hier ist",
    forWhom:
      "Für alle, die schon einmal stehen geblieben sind, weil eine Formel schön war. Schüler:innen, Studierende, Entwickler:innen, Künstler:innen, Mathelehrer:innen und alle, die ahnen, dass der schönste Teil der Mathematik nie im Schulbuch gelandet ist.",
    motivationLabel: "Warum es das gibt",
    motivation:
      "Weil das Schönste an einem Beweis selten der Beweis selbst ist. Es ist der Moment, in dem eine winzige Regel zum ersten Mal etwas hervorbringt, das niemand erwartet hat. Lehrbücher überspringen diesen Moment. Foldscape ist mein Versuch, ihn dir in die Hand zu legen.",
    browseLabel: "Atlas durchstöbern",
    statusInteractive: "Interaktiv",
    statusStub: "In Entwicklung",
    categoryLogic: "Logik",
    categoryComputation: "Berechnung",
    categoryChaos: "Chaos",
    categoryGeometry: "Geometrie",
    categoryAnalysis: "Analysis",
    categoryParadox: "Paradoxon",
    enterTopic: "Eintreten →",
    inDevelopment:
      "Der interaktive Raum wird noch gebaut. Unten steht die Idee selbst, in einfacher Sprache.",
    authoredByPrefix: "Kuratiert von",
    authoredByName: "Simon Franzen",
    authoredByOrg: "zauberware",
    constellationAriaLabel:
      "Atlas-Sternbild: zwölf helle Sterne, sechs klickbare Kategorien. Öffne eine Kategorie, um ihre weiteren Sterne zu sehen.",
    constellationHint:
      "Klicke eine Kategorie, um sie zu öffnen. Zeige auf einen Stern, um seine Verwandten zu sehen.",
    viewConstellation: "Sternbild",
    viewList: "Liste",
    constellationSearchLabel: "Atlas durchsuchen",
    constellationSearchPlaceholder: "Themen, Formeln, Ideen suchen…",
    constellationEmpty: "Nichts passt.",
    constellationExpandHint: "Öffnen",
    constellationClose: "Schließen",
    constellationCategoryHint: "Cluster öffnen",
    constellationCloseZoom: "↺ Zurück zum Atlas",
  },
  nav: { atlas: "Atlas" },
  footer: {
    author: "Kuratiert von Simon Franzen · zauberware",
  },
  comingSoon: {
    title: "In Vorbereitung",
    body: "Eine interaktive Ausstellung zu dieser Kuriosität ist in Arbeit. Der Text unten ist die Idee in einfacher Sprache: korrekt, aber noch nicht spielbar.",
    back: "← Zurück zum Atlas",
  },
  topics: {
    ...EN_PLACEHOLDERS,
    sat: {
      title: "Erfüllbarkeit (SAT)",
      tagline: "Das Problem, auf das sich jedes schwere Problem zurückführen lässt",
      body: "Gegeben eine logische Formel aus Variablen, verknüpft mit UND, ODER und NICHT: Kann man jede Variable so auf wahr oder falsch setzen, dass das Ganze wahr wird? Eine vorgeschlagene Belegung zu prüfen ist trivial; eine zu finden kann brutal sein. 1971 bewies Stephen Cook (und unabhängig Leonid Levin), dass SAT NP-vollständig ist: Jedes Problem, dessen Antworten sich leicht prüfen lassen, reduziert sich darauf; ein schneller SAT-Solver würde sie alle auf einmal knacken. Es war das erste je als NP-vollständig bewiesene Problem und steht im Zentrum von P gegen NP. Und doch bewältigen echte Solver mit DPLL-Suche und Conflict-Driven Clause Learning routinemäßig Formeln mit Millionen von Variablen.",
    },
    diffusion: {
      title: "Diffusionsmodelle",
      tagline: "Rauschen, Schritt für Schritt zu einem Bild aufgelöst",
      body: "Nimm ein Bild und streue ein wenig Gauß-Rauschen darüber. Wiederhole das tausendmal, und es bleibt nur noch Rauschen. Lerne nun die Umkehrung: Gegeben reines Rauschen, sage die leicht weniger verrauschte Version voraus. Stapele tausend solcher Schritte und du erzeugst aus reinem Zufall völlig neue Bilder. Das ist die ganze Idee hinter Stable Diffusion, Midjourney und DALL·E: eine Markov-Kette, die gelernt hat, die Wärmegleichung rückwärts zu laufen.",
    },
    nand: {
      title: "NAND-Gatter und Sheffer-Strich",
      tagline: "Ein Gatter genügt für die gesamte digitale Logik",
      body: "Das NAND-Gatter (a ↑ b = ¬(a ∧ b)) ist allein funktional vollständig: Jede boolesche Verknüpfung (UND, ODER, NICHT, XOR, alles) lässt sich aus NANDs bauen. Genau deshalb sind ganze Computerchips physikalisch ein Meer aus NAND-Gattern. Das Resultat geht auf Henry Sheffer in den 1910ern zurück.",
    },
    iota: {
      title: "Der Iota-Kombinator",
      tagline: "Ein Symbol, und damit Turing-vollständig",
      body: "Iota (℩) ist ein einzelner Kombinator, definiert als ℩x = xSK. Mit nichts als Iota und Klammern kannst du S und K wiedergewinnen, und aus S und K jede berechenbare Funktion. Eine ganze Programmiersprache lebt in einem einzigen Symbol.",
    },
    life: {
      title: "Conways Game of Life",
      tagline: "Vier Regeln. Raumschiffe, Fabriken, Computer.",
      body: "Eine Zelle auf einem Gitter wird geboren bei genau drei lebenden Nachbarn, überlebt bei zwei oder drei, stirbt sonst. Aus diesen vier Zeilen entstehen Gleiter, Gleiter-Kanonen, Oszillatoren, Replikatoren und eine voll funktionierende Turing-Maschine. Man hat Game of Life innerhalb von Game of Life gebaut.",
    },
    rule110: {
      title: "Regel 110",
      tagline: "Eine Achtbit-Regel, beweisbar universell",
      body: "Jede Zelle sieht sich selbst und ihre zwei Nachbarn an und aktualisiert nach der Regel mit Binärnummer 110 (01101110). Das Muster, das aus einem einzigen Punkt wächst, kodiert Berechnungen: Matthew Cook bewies (von Wolfram vermutet), dass diese eine Regel Turing-vollständig ist. Die einfachste bekannte universelle Maschine, die in einen Tweet passt.",
    },
    logistic: {
      title: "Die logistische Abbildung",
      tagline: "Eine harmlose Formel, in der Ordnung in Chaos kippt",
      body: "Iteriere xₙ₊₁ = r · xₙ · (1 − xₙ) und erhöhe r. Der Fixpunkt spaltet sich in einen 2-Zyklus, dann 4, dann 8: eine Kaskade von Verdoppelungen, die um r ≈ 3,5699 in volles Chaos endet. In dieser Kaskade versteckt sich die Feigenbaum-Konstante 4,6692…, die dieselbe Zahl ist, die in völlig anderen chaotischen Systemen der Physik wiederkehrt.",
    },
    mandelbrot: {
      title: "Die Mandelbrot-Menge",
      tagline: "Quadriere und addiere. Immer wieder.",
      body: "Für jede komplexe Zahl c iteriere zₙ₊₁ = zₙ² + c, startend bei 0, und frage, ob die Folge beschränkt bleibt. Die schwarze Insel jener Punkte, die das tun, ist die Mandelbrot-Menge, eines der filigransten je gezeichneten Objekte. Zoom irgendwo an ihren Rand und die Struktur wird nie einfacher.",
    },
    lorenz: {
      title: "Der Lorenz-Attraktor",
      tagline: "Drei Zeilen Code, ein Schmetterling",
      body: "Drei gekoppelte Differentialgleichungen modellieren ein Stück Atmosphäre. Im Raum dargestellt, schlingt sich die Bahn um zwei Zentren, in einer Form, die exakt wie ein Schmetterling aussieht. Das visuelle Markenzeichen der Chaostheorie und Ursprung des Begriffs „Schmetterlingseffekt“.",
    },
    fourier: {
      title: "Die Fourier-Transformation",
      tagline: "Jedes Signal ist eine Summe von Sinuswellen",
      body: "Jede vernünftige Funktion der Zeit lässt sich in eine (möglicherweise unendliche) Summe reiner Sinus- und Cosinuswellen zerlegen, jede mit eigener Frequenz und Amplitude. Diese eine Tatsache ist der Grund, warum MP3, JPEG, MRT-Scanner, dein WLAN und fast jedes moderne Audio-Werkzeug funktionieren. Klang, Bild, Signal: alle insgeheim Wellen auf Wellen.",
    },
    euler: {
      title: "Eulers Identität",
      tagline: "Die fünf wichtigsten Zahlen, in einer Zeile",
      body: "eⁱᵖⁱ + 1 = 0. Die Zahl e aus dem Wachstum, π aus dem Kreis, i aus dem Imaginären, dazu 0 und 1: alle verbunden in einer einzigen Gleichheit. Die meisten Mathematiker:innen halten sie für die schönste Formel überhaupt; der Beweis sind zwei Zeilen Analysis und ein gedanklicher Sprung.",
    },
    banach: {
      title: "Das Banach-Tarski-Paradoxon",
      tagline: "Zerlege eine Kugel und erhalte zwei gleich große",
      body: "Mit dem Auswahlaxiom kannst du eine massive Kugel im dreidimensionalen Raum in endlich viele Teile zerlegen und sie (ohne Strecken oder Verformen) zu zwei massiven Kugeln gleicher Größe wie das Original zusammensetzen. Streng bewiesen und mit nichts Physikalischem nachvollziehbar. Die „Teile“ sind keine messbaren Mengen; dort wohnt die Seltsamkeit.",
    },
    boids: {
      title: "Boids: Schwärme aus drei Regeln",
      tagline: "Trennung, Ausrichtung, Zusammenhalt. Heraus fliegt ein Schwarm.",
      body: "1986 gab Craig Reynolds jedem simulierten Vogel drei lokale Instinkte: Weiche Nachbarn aus, die zu nahe sind (Trennung), drehe in die mittlere Flugrichtung deiner Nachbarn (Ausrichtung), steuere auf deren mittleren Standort zu (Zusammenhalt). Kein Anführer, kein Plan, keine Vogelperspektive. Aus diesen drei winzigen Drangregeln entstehen dichte Schwärme, sich teilende Ströme, wirbelnde Wiedervereinigungen: exakt die Choreografie, die echte Stare, Fischschwärme und Heuschreckenwolken aufführen.",
    },
    dla: {
      title: "Diffusionsbegrenzte Aggregation",
      tagline: "Zufällige Wanderer bleiben kleben, und es wachsen Korallen",
      body: "Setze ein einzelnes Saatpixel. Lass Teilchen einzeln los, jedes auf einer Zufallsbewegung; in dem Moment, in dem ein wanderndes Teilchen den Cluster berührt, friert es dort fest. Wiederhole das zehntausendmal und es wächst eine verästelte, dendritische Struktur aus dem Saatpixel: die gleiche Fraktalform, die Kupfer beim Galvanisieren annimmt, die Flechten an einer Mauer bilden, die ein Blitz auf nackter Haut zurücklässt. Witten und Sander zeigten 1981, dass das Ergebnis im Zweidimensionalen eine fraktale Dimension von ≈ 1,71 hat, egal womit du anfängst.",
    },
    langton: {
      title: "Langtons Ameise",
      tagline: "Zwei Regeln, zehntausend Schritte, eine Autobahn",
      body: "Eine Ameise steht auf einem weißen Feld eines unendlichen Gitters. Regel: Auf Weiß färbe das Feld um, drehe nach rechts, gehe einen Schritt. Auf Schwarz färbe um, drehe nach links, gehe einen Schritt. Etwa zehntausend Schritte lang sieht die Spur wie pures Chaos aus. Dann, ohne Vorwarnung, beginnt die Ameise, ein perfekt periodisches Muster aus 104 Schritten zu zeichnen, das nach unendlich davondriftet. Niemand hat bewiesen, dass die Autobahn immer entsteht; bisher hat sie es einfach immer. Zwei Regeln, ein ungelöstes Wunder der Emergenz.",
    },
    pascalmod: {
      title: "Pascals Dreieck (mod n)",
      tagline: "Färbe nach Teilbarkeit, und ein Fraktal fällt heraus",
      body: "Schreibe Pascals Dreieck. Färbe nun jeden Eintrag nach seinem Rest modulo einer Primzahl p. Für p = 2 (ungerade schwarz, gerade weiß) ist das Resultat das Sierpiński-Dreieck: exakt, unendlich, allein durch Zählen erzeugt. Für p = 3, 5, 7 bekommst du jeweils ein anderes selbstähnliches Sieb. Der Satz dahinter (Kummer, 1852) sagt: C(n, k) ist genau dann durch p teilbar, wenn die p-adische Addition k + (n − k) mindestens einen Übertrag hat. Das Fraktal ist also insgeheim ein Bild davon, wann Überträge passieren.",
    },
    sternbrocot: {
      title: "Der Stern-Brocot-Baum",
      tagline: "Jeder Bruch, genau einmal, aus falsch addieren gebaut",
      body: "Starte mit 0/1 und 1/0. Wann immer zwei Brüche nebeneinanderstehen, schiebe ihren Medianten (a + c)/(b + d) dazwischen. Weiter, unendlich. Im so wachsenden Baum bekommt jeder gekürzte Bruch p/q mit p, q > 0 seinen eigenen, einzigen Knoten (keiner fehlt, keiner taucht doppelt auf) und der Links-Rechts-Pfad zu einem Bruch ist exakt seine Kettenbruchentwicklung. Derselbe Baum liefert die besten rationalen Approximationen für irrationale Zahlen: Der Weg zu π und φ führt mitten hindurch.",
    },
    ulam: {
      title: "Die Ulam-Spirale",
      tagline: "Primzahlen reihen sich auf rätselhaften Diagonalen auf",
      body: "Stanisław Ulam kritzelte 1963 aus Langeweile bei einem Vortrag die ganzen Zahlen in eine quadratische Spirale und kreiste die Primzahlen ein. Die Primzahlen verteilten sich nicht, sie drängten sich entlang sichtbarer Diagonalen. Viele dieser Diagonalen entsprechen primzahlreichen quadratischen Polynomen wie Eulers n² − n + 41, das für jedes n von 0 bis 40 prim ist. Warum Primzahlen bestimmte quadratische Formen anderen vorziehen, gehört zum tiefsten ungelösten Bereich der Zahlentheorie. Ulam sah es auf einer Serviette.",
    },
    aizawa: {
      title: "Der Aizawa-Attraktor",
      tagline: "Lorenz' seltsamerer, fremderer Cousin",
      body: "Wie Lorenz besteht Aizawa aus drei gekoppelten Differentialgleichungen, die einen Punkt durch den 3D-Raum zerren. Anders als Lorenz' Schmetterling faltet sich die Bahn hier zu einem verknoteten Torus mit Korbhenkel und einer vertikalen Spitze in der Mitte, eine Form, so markant, dass sie zu den meistfotografierten seltsamen Attraktoren überhaupt zählt. Winzige Änderungen der Parameter formen die gesamte Geometrie um: Ein einziger Regler verwandelt den Korb in eine Blume, in eine Vase, in Chaos.",
    },
    cardioid: {
      title: "Die Kaffeetassen-Kardioide",
      tagline: "Die Lichtkurve in deiner Tasse ist Mandelbrots Herz",
      body: "Setze eine kleine punktförmige Lichtquelle (eine LED) an den Rand einer zylindrischen Kaffeetasse. Die Reflexionen an der Innenwand bündeln sich nicht wieder in einem Punkt, sie umhüllen eine leuchtende, herzförmige Kurve auf der Oberfläche des Kaffees. Diese Kurve ist eine Kardioide: r = 2a(1 − cos θ) in Polarkoordinaten. Dieselbe Gleichung beschreibt die Hauptknospe der Mandelbrot-Menge. Jeden Morgen, in jedem Café, wird die berühmteste Form der Dynamik in Licht gezeichnet.",
    },
    galton: {
      title: "Das Galton-Brett",
      tagline: "Hüpfende Kugeln zeichnen immer dieselbe Glocke",
      body: "Francis Galtons Quincunx ist ein Dreieck aus Stiften. Lass oben eine Kugel los: An jedem Stift entscheidet ein fifty-fifty-Münzwurf, ob es nach links oder rechts geht, bis die Schwerkraft sie in eines der Auffangfächer am Boden befördert. Lässt du zehntausend Kugeln fallen, füllen sich die Fächer, immer, zur Form der Normalverteilung. Die Glocke ist kein Zufall; sie ist der Zentrale Grenzwertsatz zum Anfassen: Jede Summe vieler unabhängiger kleiner Zufallsstöße konvergiert gegen eine Gauß-Kurve, unabhängig davon, wie die einzelnen Stöße aussehen.",
    },
    magpendulum: {
      title: "Das magnetische Pendel",
      tagline: "Färbe nach Gewinner, und ein Fraktal erscheint",
      body: "Hänge ein eisernes Pendel über drei in einem Dreieck angeordnete Magnete. Die Bewegung ist deterministisch (Newtons Gesetze plus Magnetkraft plus etwas Reibung) und doch hat die Frage „Über welchem Magneten landet es?“ keine glatte Antwort. Färbe jeden Startpunkt nach seinem späteren Sieger ein und du legst ein Bassin-Fraktal frei: rote, grüne und blaue Bereiche, ineinander verschachtelt auf jeder Skala, mit jedem Grenzpunkt als gleichzeitiger Grenze zwischen allen drei Magneten. Determinismus ohne Vorhersagbarkeit.",
    },
    lsystem: {
      title: "L-Systeme",
      tagline: "Buchstabenweise Umschreibungen, die zu Pflanzen werden",
      body: "Ein L-System (Lindenmayer-System) beginnt mit einer Zeichenkette aus Buchstaben und einer Handvoll Umschreibungsregeln. In jedem Schritt wird jeder Buchstabe gleichzeitig nach den Regeln ersetzt. Interpretierst du das Ergebnis als Befehlssatz für eine Schildkröten-Grafik, entstehen fraktale Farne, Korallen, Astgeflechte: Botanik aus wenigen Zeichen.",
    },
    wang: {
      title: "Wang-Kacheln",
      tagline: "Quadrate mit farbigen Kanten, heimlich ein Computer",
      body: "Eine Wang-Kachel ist ein Einheitsquadrat mit vier farbigen Kanten. Kacheln müssen so gelegt werden, dass benachbarte Kanten in der Farbe übereinstimmen; drehen ist verboten. Mit dem richtigen endlichen Kachelsatz lässt sich jede Turing-Maschine simulieren und das Muster zwingen, sich nie zu wiederholen. Berechnung und Aperiodizität, versteckt in einem Farbabgleich.",
    },
    collatz: {
      title: "Die Collatz-Vermutung",
      tagline: "Halbiere bei gerade, mal drei plus eins bei ungerade",
      body: "Starte mit einer beliebigen positiven ganzen Zahl. Ist sie gerade, halbiere sie; ist sie ungerade, mal drei plus eins. Die Vermutung: Egal womit du beginnst, die Folge erreicht irgendwann die 1. Mit dem Computer für jede Zahl bis 2⁶⁸ bestätigt, nie bewiesen. Rückwärts von 1 aufgespannt, formt die Kette aller ganzen Zahlen einen korallenartigen Baum.",
    },
    doublependulum: {
      title: "Das Doppelpendel",
      tagline: "Zwei verkettete Pendel, totales Chaos",
      body: "Hänge ein zweites Pendel an die Masse eines ersten. Das System hat nur zwei Winkel und zwei Geschwindigkeiten, und doch ist seine Bewegung berüchtigt chaotisch: Identisch wirkende Startwerte driften innerhalb von Sekunden weit auseinander. Die Bahnen im Phasenraum zeichnen einige der schönsten Kurven der gesamten dynamischen Systeme.",
    },
    bzr: {
      title: "Die Belousov-Zhabotinsky-Reaktion",
      tagline: "Eine chemische Reaktion, die Spiralen malt",
      body: "Mische Bromat, Malonsäure und einen Katalysator im richtigen Verhältnis und die Lösung kommt nicht zur Ruhe, sie pulsiert, wechselt die Farbe und ordnet sich spontan zu rotierenden Spiralwellen. Die Chemie ist real; die Mathematik dahinter ist ein Reaktions-Diffusions-System, dessen Muster sich im Code nachbauen lassen.",
    },
    turingpattern: {
      title: "Turing-Muster",
      tagline: "Woher die Leopardenflecken kommen",
      body: "1952 zeigte Alan Turing, dass zwei wechselwirkende „Chemikalien“, die unterschiedlich schnell diffundieren, spontan die Symmetrie brechen und stabile Muster bilden können: Flecken, Streifen, verzweigte Netzwerke. Dieselben Gleichungen erklären Leopardenfell, Zebrastreifen, Kaiserfisch-Haut und Teile der Embryonalentwicklung. Ein kleines Reaktions-Diffusions-System mit erstaunlicher Reichweite.",
    },
    sierpinski: {
      title: "Das Sierpiński-Dreieck",
      tagline: "Ein Fraktal, drei Wege hinein",
      body: "Dasselbe Loch-im-Loch-Dreieck taucht aus drei völlig verschiedenen Rezepten auf: rekursive Unterteilung eines Dreiecks, das Chaosspiel mit drei Ecken und die ungeraden Einträge des Pascalschen Dreiecks. Das Muster ist der Fixpunkt dreier unabhängiger Prozesse: konvergente Indizien dafür, dass die Struktur unausweichlich war.",
    },
    chaosgame: {
      title: "Das Chaosspiel",
      tagline: "Würfle, zeichne ein Fraktal",
      body: "Setze drei Punkte zu einem Dreieck. Wähle einen beliebigen Startpunkt. Wiederholt: Wähle eine Ecke zufällig, gehe die halbe Strecke dorthin und markiere die Stelle. Nach ein paar tausend Schritten verdichtet sich das Rauschen zu einem perfekten Sierpiński-Dreieck: Ordnung aus purem Zufall, ohne andere Anweisung als das Halbieren.",
    },
    penrose: {
      title: "Penrose-Parkettierungen",
      tagline: "Kacheln, die die Ebene füllen und sich nie wiederholen",
      body: "Roger Penroses Drachen-und-Pfeil-Parkettierung deckt eine unendliche Ebene mit nur zwei Kachelformen ab, aber kein endlicher Ausschnitt wiederholt sich exakt irgendwo anders. Die Symmetrien sind fünfzählig, von der klassischen Kristallographie verboten, und werden insgeheim vom Goldenen Schnitt geregelt. Quasikristalle in der Natur kopieren den Trick.",
    },
    apollonian: {
      title: "Apollonische Kreispackung",
      tagline: "Kreise in Kreisen in Kreisen",
      body: "Starte mit drei einander tangierenden Kreisen. Zwei weitere Kreise lassen sich tangential zu allen dreien zeichnen; fülle jeden Zwischenraum mit einem weiteren solchen Kreis, rekursiv, für immer. Der Satz von Descartes verknüpft ihre Krümmungen algebraisch, und in manchen Startkonfigurationen hat jeder Kreis der gesamten Packung eine ganzzahlige Krümmung. Geometrie voller geheimer Arithmetik.",
    },
    phi: {
      title: "Goldener Schnitt & Fibonacci",
      tagline: "1, 1, 2, 3, 5, 8 … und das Verhältnis, das sich überall versteckt",
      body: "Jedes Glied der Fibonacci-Folge ist die Summe der beiden davor. Das Verhältnis aufeinanderfolgender Glieder konvergiert gegen φ = (1 + √5)/2 ≈ 1,618. Dasselbe φ taucht in den Spiralen von Sonnenblumenkernen auf, in Tannenzapfen, in den Proportionen der Architektur und, weniger zuverlässig, in Postern darüber.",
    },
    buffon: {
      title: "π aus Buffons Nadel",
      tagline: "Wirf Nadeln auf liniertes Papier, teile, erhalte π",
      body: "Zeichne parallele Linien im Abstand d. Lass eine Nadel der Länge ℓ ≤ d zufällig fallen. Die Wahrscheinlichkeit, dass die Nadel eine Linie kreuzt, ist exakt 2ℓ/(πd). Wirfst du tausend Nadeln und zählst die Kreuzungen, kannst du π schätzen: eine Konstante aus Kreisen, die aus geraden Nadeln auf geradem Papier hervorgeht.",
    },
    hilberthotel: {
      title: "Hilberts Hotel",
      tagline: "Immer ein Zimmer frei, auch wenn alles voll ist",
      body: "Stell dir ein Hotel mit unendlich vielen Zimmern vor, alle belegt. Ein neuer Gast trifft ein; bitte alle, ein Zimmer höher zu ziehen, und Zimmer 1 ist plötzlich frei. Unendlich viele neue Gäste treffen ein; verschiebe jede:n in die doppelte Zimmernummer, und jedes ungerade Zimmer ist frei. Unendlichkeit verhält sich anders als alles Endliche, und Hilberts Hotel ist die heiterste Einführung dazu.",
    },
    gabrielshorn: {
      title: "Gabriels Horn",
      tagline: "Endliches Volumen, unendliche Oberfläche",
      body: "Rotiere die Kurve y = 1/x für x ≥ 1 um die x-Achse. Das entstehende Horn hat ein endliches Volumen (π Kubikeinheiten), aber eine unendliche Oberfläche. Du könntest π Kubikeinheiten Farbe hineinfüllen; du könntest seine Außenseite niemals streichen.",
    },
    cantor: {
      title: "Cantors Diagonalargument",
      tagline: "Es gibt mehr reelle als natürliche Zahlen",
      body: "Angenommen, die reellen Zahlen zwischen 0 und 1 ließen sich in einer Folge auflisten. Cantor zeigte, wie man aus jeder solchen Liste eine reelle Zahl konstruiert, die fehlt: Ändere die erste Ziffer der ersten Zahl, die zweite Ziffer der zweiten und so weiter entlang der Diagonale. Die neue Zahl kann keiner in der Liste gleichen. Die reellen Zahlen sind überabzählbar, und Unendlichkeit kommt in Größen.",
    },
    godel: {
      title: "Gödels Unvollständigkeit",
      tagline: "Es gibt wahre Aussagen, die kein System beweisen kann",
      body: "Kurt Gödel, 1931. In jedem widerspruchsfreien formalen System, das reich genug ist, um Arithmetik auszudrücken, existiert eine wahre Aussage, die das System selbst nicht beweisen kann. Der Kniff: Baue einen Satz, der in der Sprache des Systems sagt „Ich bin nicht beweisbar.“ Könntest du ihn beweisen, wäre er falsch; kannst du es nicht, ist er genau das, was er behauptet. Mathematik wird nie vollständig sein, wie Hilbert es erhoffte.",
    },
    halting: {
      title: "Das Halteproblem",
      tagline: "Kein Programm kann jedes andere Programm vorhersagen",
      body: "Alan Turing, 1936. Angenommen, eine magische Funktion hält(P, x) entscheidet, ob Programm P auf Eingabe x hält. Baue ein neues Programm H', das hält auf sich selbst aufruft und dann das Gegenteil tut: halten, wenn hält(H', H') Schleife sagt, schleifen, wenn hält halten sagt. Füttere H' mit sich selbst. Widerspruch. Also kann es keine solche universelle Entscheidungsfunktion geben. Die ursprüngliche Grenze dessen, was Computer entscheiden können.",
    },
    pvsnp: {
      title: "P vs. NP",
      tagline: "Die größte offene Frage der Informatik",
      body: "P ist die Klasse der Probleme, die ein Computer schnell löst. NP ist die Klasse, in der man eine Antwort schnell verifizieren kann. Liegt jedes NP-Problem heimlich in P? Jahrzehnte Forschung, eine Million Dollar Clay-Preis, kein Beweis in beide Richtungen. Wäre P = NP, würde jedes kryptografische System fallen und jedes Kürzeste-Wege-Problem zerschmelzen. Die meisten Informatiker:innen wetten P ≠ NP, aber niemand weiß es.",
    },
    rsa: {
      title: "RSA & Einwegfunktionen",
      tagline: "Multiplizieren ist leicht; Faktorisieren ist unmöglich",
      body: "Rivest, Shamir, Adleman, 1977. Wähle zwei riesige Primzahlen p und q. Multipliziere: n = p · q. Jede:r kann multiplizieren, niemand kann n ohne enormen Rechenaufwand zurück in seine Faktoren spalten. Aus dieser Asymmetrie entstehen Public-Key-Kryptografie, digitale Signaturen, sicheres Banking und verschlüsselte Chats. Die Mathematik unter jedem TLS-Handshake.",
    },
    mobius: {
      title: "Möbiusband & Kleinsche Flasche",
      tagline: "Flächen mit nur einer Seite",
      body: "Verdrehe einen Papierstreifen um eine halbe Drehung und klebe die Enden zusammen. Das Ergebnis hat eine Kante und eine Seite: Eine Ameise, die über die Fläche läuft, besucht „beide Seiten“, ohne je die Kante zu überqueren. Im vierdimensionalen Raum erzeugt derselbe Trick an einem Schlauch die Kleinsche Flasche: eine geschlossene Fläche ohne Innen oder Außen. Spielzeug, Kunst und die Grundlagen der Topologie.",
    },
    eulerchar: {
      title: "Euler-Charakteristik",
      tagline: "V − E + F = 2 für jedes brave Polyeder",
      body: "Zähle Ecken, subtrahiere Kanten, addiere Flächen. Für jedes Polyeder ohne Löcher ist die Antwort immer 2: Würfel, Dodekaeder, Fußball, dein Haus. Die Zahl ist eine topologische Invariante: Ziehe die Form, wie du willst, das Ergebnis bleibt fest. Füge ein Loch hinzu und sie fällt auf 0. Topologie in einer Gleichung.",
    },
    konigsberg: {
      title: "Die Königsberger Brücken",
      tagline: "Sieben Brücken, ein unmöglicher Spaziergang",
      body: "1736 bewies Leonhard Euler, dass es keinen Weg gibt, alle sieben Brücken Königsbergs genau einmal zu überqueren. Der Beweis: Reduziere die Karte auf einen Graphen; ein Eulerweg existiert nur, wenn höchstens zwei Landmassen eine ungerade Anzahl Brücken haben. Königsberg hatte vier mit ungeradem Grad. Mit diesem Argument erfand Euler die Graphentheorie.",
    },
    fourcolor: {
      title: "Der Vierfarbensatz",
      tagline: "Jede flache Landkarte braucht höchstens vier Farben",
      body: "1852 formuliert, 1976 von Kenneth Appel und Wolfgang Haken bewiesen. Jede Unterteilung der Ebene in Regionen lässt sich mit höchstens vier Farben so einfärben, dass keine zwei angrenzenden Regionen dieselbe Farbe tragen. Der Beweis war der erste große computergestützte Beweis: Er reduziert das Problem auf 1834 unvermeidbare Konfigurationen und prüft jede. Mathematiker:innen stritten jahrelang, ob der Beweis „wirklich zähle“.",
    },
    smallworld: {
      title: "Sechs Ecken & kleine Welten",
      tagline: "Zwei beliebige Menschen, sechs Handschläge voneinander entfernt",
      body: "Stanley Milgrams Experiment von 1967 schickte Briefe durch die USA über persönliche Kontakte. Die durchschnittliche Kette war etwa sechs Glieder lang. 1998 zeigten Duncan Watts und Steven Strogatz, dass schon ein paar zufällige Abkürzungen in einem regelmäßigen Netzwerk die mittlere Pfadlänge auf rund log(N) kollabieren lassen, während die lokale Clusterung hoch bleibt. Soziale Netzwerke, Gehirne, Stromnetze und das Internet leben alle in diesem Small-World-Regime.",
    },
    riemann: {
      title: "Die Riemann-Hypothese",
      tagline: "Jede nichttriviale Nullstelle von ζ liegt auf der kritischen Linie",
      body: "Die Riemannsche Zeta-Funktion ζ(s) = 1 + 1/2ˢ + 1/3ˢ + 1/4ˢ + … wird in die gesamte komplexe Ebene fortgesetzt. Die Nullstellen, die nicht bei den negativen geraden Zahlen liegen, scheinen alle auf einer einzigen senkrechten Linie zu sitzen: Realteil genau 1/2. Bernhard Riemann vermutete das 1859 und niemand hat es seither bewiesen oder widerlegt. Ein Beweis würde die Verteilung der Primzahlen festlegen; eines der sieben Millennium-Probleme, 1 Mio. $ Belohnung.",
    },
    backprop: {
      title: "Backpropagation",
      tagline: "Gradientenabstieg auf einer Kettenregel",
      body: "Backpropagation ist der Algorithmus, der ein neuronales Netz aus seinen Fehlern lernen lässt. Schicke eine Eingabe vorwärts durch die Schichten, vergleiche die Ausgabe mit dem Ziel und laufe dann die Kettenregel rückwärts, um für jedes Gewicht zu bestimmen, wie sehr es sich ändern muss, damit die Antwort beim nächsten Mal näher dran ist. Der gesamte moderne KI-Boom ruht auf dieser Idee: nichts als mehrdimensionale Analysis plus eine Menge GPUs. Mehrfach unabhängig entdeckt; bekannt geworden durch Rumelhart, Hinton und Williams 1986.",
    },
  },
};
