import type { TopicApplications } from "../topicApplications";

export const applications: TopicApplications = {
  mandelbrot: [
    {
      domain: "Generative Kunst & Motion Graphics",
      description:
        "Filmschaffende und digitale Künstler:innen zoomen in die Mandelbrot-Menge, um Hintergründe für Musikvideos bis hin zu Eröffnungssequenzen von Apple-Keynotes zu erzeugen.",
    },
    {
      domain: "Fraktale Antennen",
      description:
        "Mandelbrot-/Julia-artige Ränder werden in kompakten Multiband-Antennen verwendet (z.B. in frühen Bluetooth-Modulen), weil die selbstähnliche Form über viele Frequenzen hinweg resoniert.",
    },
    {
      domain: "Lehre",
      description:
        "Standardbeispiel an Universitäten für komplexe Dynamik, deterministisches Chaos und die Grenze zwischen Ordnung und Chaos.",
    },
    {
      domain: "Vorbilder in der Natur",
      description:
        "Küstenlinien, Bergkämme, Farnblätter und Brokkoli-Röschen zeigen dieselbe selbstähnliche Randstruktur. Genau darum ging es Mandelbrot bei der fraktalen Geometrie.",
    },
  ],
  life: [
    {
      domain: "Informatik-Lehre",
      description:
        "Jedes Informatik-Curriculum von MIT 6.001 bis zur Schul-AG nutzt Conways Life, um Emergenz, zelluläre Automaten und Turing-Vollständigkeit an einem Nachmittag zu vermitteln.",
    },
    {
      domain: "Generative Kunst",
      description:
        "Designer:innen nutzen Life und seine Varianten (HighLife, Day & Night, …), um sich ständig wandelnde Visuals für Musikvideos, Installationen und Bildschirmschoner zu erzeugen.",
    },
    {
      domain: "Diskrete Biologie modellieren",
      description:
        "Demografie, Räuber-Beute-Dynamik und Epidemieausbreitung werden manchmal auf Life-artigen Gittern prototypisiert, bevor man auf reichere agentenbasierte Modelle umsteigt.",
    },
    {
      domain: "Hardware-Basteln",
      description:
        'FPGA- und Mikrocontroller-Projekte rendern Life oft auf LED-Matrizen als „Hello World" für parallele zelluläre Hardware.',
    },
  ],
  nand: [
    {
      domain: "In jedem Chip",
      description:
        "Vom Apple-Silicon der M-Serie bis zu industriellen Mikrocontrollern werden jede Minute Milliarden NAND-Gatter in Silizium geätzt. Viele digitale ASICs werden ausschließlich aus NAND synthetisiert.",
    },
    {
      domain: "Flash-Speicher",
      description:
        "NAND-Flash-Speicher (USB-Sticks, SSDs, Smartphones) verdankt Name und Architektur den NAND-Gattern, die in Floating-Gate-Transistor-Arrays angeordnet sind.",
    },
    {
      domain: "Hardware-Kurse",
      description:
        "Der Kurs nand2tetris baut einen kompletten Computer ausgehend von einem einzigen NAND-Chip, eingesetzt an über 100 Universitäten.",
    },
    {
      domain: "Embedded-Logik",
      description:
        "Einzelne diskrete 74HC00-NAND-Quad-ICs werden bis heute für einfache Glue Logic, Pegelwandler und Oszillatoren auf Hobby-Platinen verbaut.",
    },
  ],
  iota: [
    {
      domain: "Kombinator-Interpreter",
      description:
        "Compiler funktionaler Programmiersprachen (z.B. Lazy K) übersetzen Lambda-Kalkül-Programme bei der Codegenerierung in reine Kombinator-Ausdrücke im Iota-Stil.",
    },
    {
      domain: "Esoterische Sprachen",
      description:
        "Iota und sein Geschwister Jot sind minimalistische Programmiersprachen, um die kleinstmögliche Turing-vollständige Syntax zu untersuchen.",
    },
    {
      domain: "Lambda-Kalkül-Lehre",
      description:
        "Universitäten nutzen Iota, um zu zeigen, dass ein einziger Kombinator genügt, und trennen so Syntax von Berechnungsmächtigkeit.",
    },
  ],
  rule110: [
    {
      domain: "Wolfram Physics Project",
      description:
        "Stephen Wolframs Programm, die zugrundeliegende Regel des Universums zu finden, beruft sich ausdrücklich auf Regel 110 als Beweis, dass winzige Regeln universell berechnen können.",
    },
    {
      domain: "Lehre der formalen Berechenbarkeit",
      description:
        "In jeder modernen Einführung zu zellulären Automaten als einfachstes bekanntes universelles System zitiert: eine Turing-Maschine in Tweet-Länge.",
    },
    {
      domain: "Prozedurales Texturrauschen",
      description:
        "Einige Shader-Bibliotheken nutzen Regel 110 (und 30) als günstige Quelle für komplexes 1D-Rauschen in stilisierter generativer Grafik.",
    },
  ],
  logistic: [
    {
      domain: "Populationsbiologie",
      description:
        "Die kontinuierliche logistische Gleichung modelliert eng begrenzte Populationen von Bakterien, Hefe und sogar einigen Säugetieren; die diskrete Abbildung wird in jeder quantitativen Ökologie-Vorlesung gelehrt.",
    },
    {
      domain: "Epidemiologie",
      description:
        "Begrenztes epidemisches Wachstum (mit Kapazitätsgrenze = anfälliger Bevölkerungspool) folgt logistischen Kurven; die kumulierten COVID-19-Fallzahlen waren ein Lehrbuchbeispiel.",
    },
    {
      domain: "Maschinelles Lernen",
      description:
        "Lernraten-Schedules im Deep Learning geraten manchmal in dasselbe Periodenverdopplungs-Chaos, wenn die Rate zu groß wird; die logistische Abbildung liefert die Intuition.",
    },
    {
      domain: "Neurowissenschaft",
      description:
        "Modelle für Feuerraten von Neuronen bei hohen Eingangsströmen bifurkieren genau wie die logistische Abbildung und sagen das Einsetzen unregelmäßiger Spike-Muster voraus.",
    },
    {
      domain: "Klima & Wetter",
      description:
        "Periodenverdopplung im Feigenbaum-Stil wurde experimentell in Konvektionszellen reproduziert und zeigt denselben universellen Weg in die Turbulenz.",
    },
  ],
  lorenz: [
    {
      domain: "Wettervorhersage",
      description:
        "Operative Vorhersagedienste nutzen Ensemble-Methoden, weil die Atmosphäre Lorenz' Empfindlichkeit gegenüber Anfangsbedingungen teilt. Nach etwa 14 Tagen bricht die Vorhersagbarkeit zusammen.",
    },
    {
      domain: "Klimamodellierung",
      description:
        "Lorenz' Arbeit von 1963 begründete die moderne Chaostheorie und prägt unser Verständnis der Vorhersagegrenzen langfristiger Klimasimulationen.",
    },
    {
      domain: "Lehre",
      description:
        "Jede Grundvorlesung über dynamische Systeme visualisiert den Lorenz-Attraktor als kanonischen seltsamen Attraktor.",
    },
    {
      domain: "Sichere Kommunikation",
      description:
        "Chaosbasierte Verschlüsselungsverfahren haben Lorenz-artige Synchronisation genutzt, um Signale zu verbergen: Nische, aber real (Cuomo & Oppenheim, 1993).",
    },
  ],
  fourier: [
    {
      domain: "MP3, AAC, Opus",
      description:
        "Alle modernen verlustbehafteten Audio-Codecs transformieren kurze Klangfenster in den Frequenzbereich, verwerfen unhörbare Anteile und transformieren zurück.",
    },
    {
      domain: "JPEG und HEIC",
      description:
        "Jeder 8×8-Pixelblock eines JPEG wird als Koeffizienten der diskreten Kosinustransformation gespeichert, daher die typischen horizontalen/vertikalen Ringing-Artefakte.",
    },
    {
      domain: "MRT-Scanner",
      description:
        "Ein MRT-Gerät misst buchstäblich Fourier-Koeffizienten (k-Raum) Ihres Gewebes und transformiert sie zurück in das Bild, das Sie bei der Ärztin sehen.",
    },
    {
      domain: "WLAN, 5G, DSL",
      description:
        "Moderne drahtlose und drahtgebundene Übertragung nutzt OFDM, das Daten auf tausende sorgfältig beabstandete Sinus-Träger verteilt: reines Fourier-Engineering.",
    },
    {
      domain: "Sprache & ML",
      description:
        "Mel-Spektrogramm-Features (Fourier-transformiertes Audio) sind der Input fast jedes Spracherkennungs- und Sprachassistenz-Modells.",
    },
  ],
  euler: [
    {
      domain: "Signalverarbeitung",
      description:
        "Jedes DSP-Lehrbuch nutzt e^{iωt} als kanonische komplexe Sinuswelle; FFT, Z-Transformation und Filterentwurf leben auf Eulers Formel.",
    },
    {
      domain: "Quantenmechanik",
      description:
        "Wellenfunktionen sind komplexe Exponentialfunktionen; Phasenfaktoren e^{iθ} tragen die Interferenzmuster, die Quantenmechanik überhaupt quantenmechanisch machen.",
    },
    {
      domain: "Wechselstromanalyse",
      description:
        "Elektrotechniker:innen modellieren Wechselspannungen und -ströme als komplexe Exponentialfunktionen; Impedanzrechnung mit Zeigern ist direkte Anwendung von Eulers Formel.",
    },
    {
      domain: "Regelungstechnik",
      description:
        "Die Stabilität von Regelkreisen liest man an der Lage der Pole in der komplexen Ebene ab; Eulers Formel ist die Brücke zwischen Zeit- und Frequenzbereich.",
    },
  ],
  banach: [
    {
      domain: "Mengenlehre-Lehre",
      description:
        "Banach-Tarski ist das Lehrbuchbeispiel, warum das Auswahlaxiom umstritten ist, eingesetzt in jeder fortgeschrittenen Vorlesung über reelle Analysis.",
    },
    {
      domain: "Grundlagen der Mathematik",
      description:
        "Es motivierte im 20. Jahrhundert die Suche nach alternativen mengentheoretischen Fundamenten (Konstruktivismus, Intuitionismus) und beeinflusste computerverifizierte Beweise.",
    },
    {
      domain: "Philosophie der Mathematik",
      description:
        'Häufig zitiert in Diskussionen über mathematischen Realismus, die Bedeutung von „Unendlichkeit" und die Grenzen der Intuition.',
    },
  ],
  lsystem: [
    {
      domain: "Prozedurale Pflanzen in Spielen & Film",
      description:
        "Bäume, Farne und Gras in Titeln wie Der König der Löwen (1994), Avatar (2009) und zahllosen modernen Spielen werden per L-System mit SpeedTree und ähnlicher Middleware erzeugt.",
    },
    {
      domain: "Architektur & CAD",
      description:
        "Generative Architektur-Tools (Grasshopper für Rhino) nutzen L-Systeme, um verzweigte Strukturen, Fassaden und Straßennetze wachsen zu lassen.",
    },
    {
      domain: "Pflanzenbiologie-Forschung",
      description:
        "Pflanzenbiolog:innen passen L-Systeme an reale Arten an (z.B. Apfelbaum-Topologie), um Wachstumsdynamik, Lichtkonkurrenz und Ertragsoptimierung zu untersuchen.",
    },
    {
      domain: "Musikkomposition",
      description:
        "Komponist:innen bilden L-System-Strings auf MIDI-Events ab und lassen so Themen algorithmisch wachsen, die über die Zeit fraktale Selbstähnlichkeit entwickeln.",
    },
  ],
  wang: [
    {
      domain: "Echtzeit-Grafik",
      description:
        "Wang-Tilesets verpacken sich nicht wiederholende Texturen (Gras, Ziegel, Sand) in winzige Texturatlanten, wichtig auf speicherbeschränkten Geräten wie mobilen GPUs.",
    },
    {
      domain: "Prozedurales Leveldesign",
      description:
        "Game Engines (Houdini, eigenentwickelte Roguelike-Engines) setzen Wang-Kacheln ein, um große Dungeon- und Weltkarten aus kleinen modularen Bausteinen nahtlos zusammenzusetzen.",
    },
    {
      domain: "Materialien & Quasikristalle",
      description:
        "Die Theorie der Wang-Kacheln überschneidet sich teilweise mit der Quasikristall-Mathematik; beide erzeugen aperiodische unendliche Anordnungen.",
    },
  ],
  collatz: [
    {
      domain: "Offenes Problem der reinen Mathematik",
      description:
        "Gilt als eines der berühmtesten offenen Probleme der elementaren Zahlentheorie; per Computer bis 2,95×10²⁰ verifiziert (Stand 2024).",
    },
    {
      domain: "Verteiltes Rechnen",
      description:
        "Das Projekt BOINC / collatzconjecture.org crowdsourct die Suche nach einem Gegenbeispiel mithilfe freiwillig gespendeter GPU-Zeit.",
    },
    {
      domain: "Didaktik",
      description:
        "Eingesetzt in Schul-Demos zu Zahlentricks und in Bachelorarbeiten über ganzzahlige Folgen.",
    },
  ],
  doublependulum: [
    {
      domain: "Robotik",
      description:
        "Zweigliedrige Roboterarme sind mathematisch Doppelpendel; das Verständnis ihrer nichtlinearen Kopplung ist essenziell für die stabile Regelung industrieller Manipulatoren.",
    },
    {
      domain: "Biomechanik",
      description:
        "Menschliche Gliedmaßen werden beim Gehen, Werfen und in turnerischen Bewegungen als Mehrfachpendel-Systeme modelliert, wichtig für Rehabilitations- und Prothesenforschung.",
    },
    {
      domain: "Wissenschaftsmuseen",
      description:
        "Doppelpendel-Exponate in Museen (z.B. Exploratorium, Deutsches Museum) demonstrieren Besucher:innen den Schmetterlingseffekt anschaulich.",
    },
    {
      domain: "Akrobatik & Rigging",
      description:
        "Cirque du Soleil und Theater-Riggings müssen die Dynamik von Pendeln am Pendel verstehen, um Trapez- und Vertikaltuch-Choreografien sicher umzusetzen.",
    },
  ],
  bzr: [
    {
      domain: "Herzrhythmusstörungen",
      description:
        "Spiralwellenmuster, die BZR-Spiralen sehr ähnlich sind, treten auf der Herzoberfläche während Kammerflimmern auf, zentral für Defibrillator-Entwicklung und -Forschung.",
    },
    {
      domain: "Neurowissenschaft",
      description:
        "Die kortikale Streudepolarisation (eine mit Migräne verbundene Welle neuronaler Depolarisation) wird als BZR-artiges erregbares Medium modelliert.",
    },
    {
      domain: "Chemielehre",
      description:
        'BZR ist die eindrucksvollste „lebendige Chemie"-Demo, die Lehrer:innen im Schulunterricht zeigen können: sichtbare Oszillation im Kolben.',
    },
    {
      domain: "Nobelpreis-würdige Theorie",
      description:
        "Ilja Prigogine erhielt 1977 den Nobelpreis für die Theorie dissipativer Strukturen, die auf Systemen wie BZR fußt.",
    },
  ],
  turingpattern: [
    {
      domain: "Entwicklungsbiologie",
      description:
        "Streifen von Zebrafischen, der Abstand von Haarfollikeln bei Mäusen, die Bildung von Fingerabdrücken und das Fingermuster in Wirbeltier-Embryonen folgen messbar Turing-Dynamiken.",
    },
    {
      domain: "Pflanzliche Phyllotaxis",
      description:
        "Die spiraligen Anordnungen von Sonnenblumenkernen, Zapfenschuppen und Ananasschalen entstehen aus Reaktions-Diffusions-Dynamik plus Goldwinkel: Turing-Chemie auf wachsender Oberfläche.",
    },
    {
      domain: "Generative Kunst & Grafik",
      description:
        "Reaktions-Diffusions-Muster werden breit als prozedurales Texturrauschen (Haut, Rinde, Koralle) in 3D-Tools wie Substance Designer und Houdini genutzt.",
    },
    {
      domain: "Wirkstoff-Freisetzung & Materialien",
      description:
        "Selbstorganisierende Mikrostrukturen in Polymermembranen und Wirkstoff-Beschichtungen werden mit Instabilitäten vom Turing-Typ entworfen.",
    },
  ],
  sierpinski: [
    {
      domain: "Fraktale Antennen",
      description:
        "Sierpiński-Antennen sind kommerzielle Produkte: Mobiltelefone, WLAN-Router und GPS-Geräte nutzen Multiband-Fraktal-Patches, die auf engem Raum bei vielen Frequenzen resonieren.",
    },
    {
      domain: "Wärmetauscher",
      description:
        "Verzweigte Kanäle im Sierpiński-Stil finden sich in gedruckten Kühlplatten für Hochleistungs-LEDs und Chip-Kühlung; sie maximieren die Oberfläche.",
    },
    {
      domain: "Kompression & Grafik",
      description:
        "Iterierte Funktionensysteme (Sierpiński-artige IFS) bilden die Basis fraktaler Bildkompressionsalgorithmen, bis heute in Nischen-Encodern für Luftbildaufnahmen.",
    },
    {
      domain: "Netzwerke",
      description:
        "Hierarchisches IP-Routing und Baum-Topologien erben Sierpiński-artige fraktale Skalierungseigenschaften für die Lastverteilung.",
    },
  ],
  chaosgame: [
    {
      domain: "Bioinformatik",
      description:
        "Chaos Game Representation (CGR) ist ein Standardverfahren zur Visualisierung von DNA-Sequenzen. Jedes Nukleotid lenkt einen Punkt zu einer von vier Ecken eines Quadrats; Arten bilden charakteristische fraktale Signaturen.",
    },
    {
      domain: "Fraktale Kompression",
      description:
        "Barnsleys fraktale Bildkompression kodiert Bilder als kleinen Satz kontrahierender Abbildungen, der über das Chaos-Spiel rekonstruiert wird.",
    },
    {
      domain: "Prozedurale Texturen",
      description:
        "Ausgaben des Chaos-Spiels (Varianten des Barnsley-Farns) werden breit für prozedurale Vegetation und stilisierte Pinselstriche genutzt.",
    },
  ],
  penrose: [
    {
      domain: "Quasikristalle",
      description:
        "Dan Shechtmans Entdeckung metallischer Quasikristalle 1982 (Nobelpreis 2011) wurde über Penrose-Parkettierungen verstanden; beide werden von derselben fünfzähligen Mathematik regiert.",
    },
    {
      domain: "Architektur",
      description:
        "Die Fassade der Storey Hall in Melbourne und mehrere islamisch-mathematische Muster im Topkapı-Palast nutzen Penrose-artige aperiodische Geometrie.",
    },
    {
      domain: "Materialwissenschaft",
      description:
        "Quasikristalline Beschichtungen (z.B. auf Sjöbo-Antihaftpfannen) sind heute kommerziell erhältlich und nutzen Atomanordnungen im Stil der Penrose-Parkettierungen.",
    },
    {
      domain: "Kryptografie",
      description:
        "Kürzlich vorgeschlagene Pseudozufallsgeneratoren nutzen aperiodische Parkettierungs-Sequenzen für Sampling niedriger Diskrepanz.",
    },
  ],
  apollonian: [
    {
      domain: "Granulare Packung",
      description:
        "Wie Sand, Kies und pharmazeutische Pulver Behälter füllen, wird mit apollonischen Kugelpackungen modelliert, wichtig für Beton, Tabletten und Pulvermetallurgie.",
    },
    {
      domain: "Zahlentheorie",
      description:
        "Ganzzahlige apollonische Packungen werden von analytischen Zahlentheoretiker:innen untersucht: Arbeiten von Sarnak, Bourgain und Kontorovich lieferten neue Resultate zu Primzahl-Krümmungen.",
    },
    {
      domain: "Schaum- & Emulsionsphysik",
      description:
        "Schaumstrukturen (Bierschaum, Lebensmittel-Emulsionen, Lungenalveolen) erben bei ihrer Entstehung apollonische Packungs-Randbedingungen.",
    },
    {
      domain: "Grafikdesign",
      description:
        "Logo-, Poster- und Tattoo-Design nutzen apollonische Dichtungen für markante radiale Geometrie.",
    },
  ],
  phi: [
    {
      domain: "Pflanzliche Phyllotaxis",
      description:
        "Sonnenblumen-Samenspiralen, Zapfenschuppen und Blattstellungen der meisten Pflanzen konvergieren zum Goldenen Winkel, bei tausenden Arten verifiziert.",
    },
    {
      domain: "Kettenbrüche",
      description:
        'φ hat die einfachste Kettenbruchentwicklung [1;1,1,…] und ist damit die „irrationalste" Zahl, ein Schlüsselkonzept der KAM-Theorie in der klassischen Mechanik.',
    },
    {
      domain: "Quasikristalle & Penrose",
      description:
        "Die Seitenverhältnisse in Penrose-Parkettierungen (und der Inflationsfaktor) sind exakt φ; dasselbe Verhältnis tritt in echten Quasikristallen auf, die 2009 in der Natur entdeckt wurden.",
    },
    {
      domain: "Zahlentheorie",
      description:
        "Fibonacci-Zahlen liegen dem Zeckendorf-Satz und effizienten Ganzzahl-Darstellungen zugrunde, die in einigen Kompressions- und Datenstruktur-Algorithmen genutzt werden.",
    },
    {
      domain: "Ehrliche Skepsis",
      description:
        "Behauptungen, φ trete im Parthenon, der Mona Lisa, der Nautilusmuschel oder in menschlichen Körperproportionen auf, sind weitgehend Mythen, entkräftet u.a. von George Markowsky (1992).",
    },
  ],
  buffon: [
    {
      domain: "Monte-Carlo-Integration",
      description:
        "Buffons Nadel ist die historische Keimzelle der Monte-Carlo-Methoden, heute überall im Einsatz, von Finanzbewertung (Black-Scholes) über Teilchenphysik-Simulation (Geant4) bis zum Rendering (Path Tracing).",
    },
    {
      domain: "Physiksimulation",
      description:
        "Stichprobenartiges Auswerten hochdimensionaler Integrale in der Gitter-QCD, Kerntechnik und Reaktorauslegung erweitert Buffons Logik auf Millionen Dimensionen.",
    },
    {
      domain: "Computergrafik",
      description:
        "Geschichtetes Sampling von Lichtstrahlen in modernen Path Tracern (Pixar, Cycles, Unreal Lumen) stammt in direkter Linie von Buffons Nadel ab.",
    },
    {
      domain: "Statistik-Lehre",
      description:
        "Standard-Demo der einführenden Wahrscheinlichkeitsrechnung; wird bis heute in Statistik-Praktika weltweit durchgeführt.",
    },
  ],
  hilberthotel: [
    {
      domain: "Mengenlehre & Lehre",
      description:
        "Die kanonische Analogie, um Kardinalzahlen-Arithmetik und den Unterschied zwischen abzählbar und überabzählbar unendlich zu verstehen.",
    },
    {
      domain: "Programmieren mit unendlichen Strukturen",
      description:
        "Lazy Infinite Lists in Haskell, Generatoren in Python und Streams in Scala spiegeln Umordnungen im Hilbert-Hotel-Stil der abzählbaren Unendlichkeit wider.",
    },
    {
      domain: "Wissenschaftskommunikation",
      description:
        "TED-Ed-Video, Vsauce, PBS Infinite Series: die am weitesten verbreitete moderne Erklärung der Unendlichkeit.",
    },
  ],
  gabrielshorn: [
    {
      domain: "Analysis-Lehre",
      description:
        "Das Standardbeispiel der frühen Analysis für ein kontraintuitives uneigentliches Integral, in jedem Analysis-II-Lehrbuch zu finden.",
    },
    {
      domain: "Philosophie der Mathematik",
      description:
        "Zitiert in Debatten über geometrische Paradoxien und die Grenzen physikalischer Intuition, ein grundlegendes Gedankenexperiment.",
    },
    {
      domain: "Mikrofluidik",
      description:
        "Reale Analoga mit kapillargetriebener Strömung in immer enger werdende Kanäle (mikrofluidische Geräte) stoßen genau auf jene Grenzfälle, die Gabriels Horn formalisiert.",
    },
  ],
  cantor: [
    {
      domain: "Berechenbarkeitstheorie",
      description:
        "Cantors Diagonalargument liefert direkt Turings Halteproblem-Beweis und Gödels Unvollständigkeitssätze, die Eckpfeiler der theoretischen Informatik.",
    },
    {
      domain: "Programmiersprachen-Theorie",
      description:
        'Wird genutzt, um zu zeigen, dass es kein „universelles" Typsystem gibt, das Typprüfung für alle Programme entscheidet (Satz von Rice).',
    },
    {
      domain: "Kryptografie & Komplexität",
      description:
        "Diagonalisierungs-Argumente liegen modernen Resultaten der Komplexitätstheorie zugrunde: Trennungen zwischen P, NP, EXP.",
    },
    {
      domain: "Philosophie der Mathematik",
      description:
        "Cantors Argument hat aristotelische und kantianische Auffassungen von Unendlichkeit umgestoßen und die Logik und analytische Philosophie des 20. Jahrhunderts geprägt.",
    },
  ],
  boids: [
    {
      domain: "Visuelle Effekte im Film",
      description:
        "Batmans Rückkehr (Fledermausschwarm 1992), Der König der Löwen (Gnu-Stampede 1994) und unzählige moderne Filme nutzen Boids, meist über Massive oder Houdini.",
    },
    {
      domain: "Drohnenschwärme",
      description:
        "Intels rekordverdächtige Drohnen-Lightshows (Olympia Pyeongchang 2018, Olympia Paris 2024) nutzen Boids-abgeleitete Regeln in riesigem Maßstab.",
    },
    {
      domain: "Crowd-Simulation",
      description:
        "Architekturbüros simulieren Stadionräumungen und Einkaufszentrum-Ströme mit Boids-artigen Agenten, seit den 2000er Jahren in der Stadionplanung im Einsatz.",
    },
    {
      domain: "Roboterschwärme",
      description:
        "Forschungslabore nutzen Boids-artige Regeln für autonome Roboterschwärme bei Such- und Rettungseinsätzen sowie in der landwirtschaftlichen Überwachung.",
    },
    {
      domain: "Echte Natur",
      description:
        "Empirische Studien an Starenschwärmen (Cavagna et al., 2010), Fischschwärmen und Herdentieren bestätigen Regeln, die den ursprünglichen Boids sehr nahekommen.",
    },
  ],
  aizawa: [
    {
      domain: "Forschung zu dynamischen Systemen",
      description:
        "Aizawa gehört zu einer Familie dreidimensionaler seltsamer Attraktoren, die zum Testen numerischer Integratoren, Visualisierungsalgorithmen und Chaos-Detektionsmethoden dienen.",
    },
    {
      domain: "Mathematische Kunst",
      description:
        "Generative Künstler:innen rendern Aizawa-, Thomas- und Halvorsen-Attraktoren als Plots, Drucke und Animationen, verkauft auf Etsy und Kunstmessen.",
    },
    {
      domain: "Lehre",
      description:
        "Wird zunehmend neben Lorenz in Master-Vorlesungen über dynamische Systeme gezeigt, um die Vielfalt chaotischer Formen zu illustrieren.",
    },
  ],
  dla: [
    {
      domain: "Elektrochemie",
      description:
        "In Elektrolysezellen abgeschiedene Metalle wie Zink und Kupfer bilden DLA-artige Dendriten, direkt relevant für Galvanik, Batteriedesign (Lithium-Dendriten) und Korrosion.",
    },
    {
      domain: "Kristallwachstum",
      description:
        "Schneeflocken-Bildung, Frost an Fensterscheiben, mineralische Dendriten in Gestein: Sie alle gehorchen DLA-Skalengesetzen.",
    },
    {
      domain: "Biologie",
      description:
        "Bakterienkolonie-Fronten auf Agarplatten, neuronale Wachstumskegel und die Grenze mancher Tumore folgen DLA-artigen Regeln.",
    },
    {
      domain: "Blitzphysik",
      description:
        "Die Verzweigung von Blitzen und Mustern dielektrischer Durchschläge wird gut durch DLA beschrieben.",
    },
  ],
  langton: [
    {
      domain: "Künstliches Leben",
      description:
        "Langtons Ameise ist ein Grundbeispiel des Felds Artificial Life, das er am Santa Fe Institute mitbegründete.",
    },
    {
      domain: "Theoretische Informatik",
      description:
        "Dient als minimales Beispiel universeller Berechnung in 2D-Turing-Maschinen; bis heute in Grundlagenarbeiten zur Komplexität zitiert.",
    },
    {
      domain: "Lehre",
      description:
        'Ein Lieblingsbeispiel in Vorlesungen zu zellulären Automaten; die „Autobahn"-Phase ist eines der zugänglichsten emergenten Phänomene der Informatik.',
    },
  ],
  pascalmod: [
    {
      domain: "Zahlentheorie",
      description:
        "Der Satz von Lucas (1878) treibt effiziente Algorithmen für Binomialkoeffizienten modulo Primzahl an, eingesetzt in Kryptografie, Wortkombinatorik und im Wettbewerbsprogrammieren.",
    },
    {
      domain: "Kodierungstheorie",
      description:
        "Reed-Muller- und BCH-Fehlerkorrekturcodes beruhen auf Binomialkoeffizienten-mod-p-Mechanik; sie stecken in QR-Codes, Tiefraumsonden (Mariner 9, Voyager) und im DVB-T-Digitalfernsehen.",
    },
    {
      domain: "Bildende Kunst",
      description:
        "Pascal mod 2 ist der algebraische Ursprung des Sierpiński-Dreiecks, als Poster verkauft, in Teppiche gewoben, als Galerie-Installation gezeigt.",
    },
  ],
  sternbrocot: [
    {
      domain: "Computermusik & Stimmung",
      description:
        "Mikrotonale Komponist:innen nutzen Stern-Brocot, um gleichstufige Näherungen reiner Intervalle zu finden, zentral für xenharmonische Musik.",
    },
    {
      domain: "Robotik & Getriebedesign",
      description:
        "Die Suche nach besten rationalen Näherungen für Übersetzungsverhältnisse durchläuft den Stern-Brocot-Baum, um effiziente mechanische Übersetzungen zu finden.",
    },
    {
      domain: "Kalendersysteme",
      description:
        "Schaltjahr-Regeln auf Kettenbruchbasis (persischer Kalender, vorgeschlagene gregorianische Korrekturen) leiten sich aus Stern-Brocot-Medianten ab.",
    },
    {
      domain: "Bilddarstellung",
      description:
        "Subpixel-Sampling und moderne Schriften-Rasterisierung nutzen Stern-Brocot-artige Medianten, um Pixel-Abdeckungsverhältnisse zu wählen.",
    },
  ],
  ulam: [
    {
      domain: "Reine Zahlentheorie",
      description:
        "Die Visualisierung von Primzahlen über Ulam-Spiralen inspiriert bis heute neue Vermutungen zu polynomialen Primzahldichten (Hardy-Littlewood, Sato-Tate).",
    },
    {
      domain: "Lehre",
      description:
        "Standardexponat in Mathematikmuseen und eine einführende Erkundung in Zahlentheorie-Kursen.",
    },
    {
      domain: "Generative Kunst",
      description:
        "Von Ulam-Spiralen abgeleitete Werke erscheinen in Ausstellungen (Roman Verostko, Tristan Perich).",
    },
  ],
  cardioid: [
    {
      domain: "Tontechnik",
      description:
        "Niermikrofone (die jede:r Podcaster:in und Rundfunktechniker:in nutzt) verdanken ihren Namen der kardioidischen Aufnahmecharakteristik; sie nehmen vorne empfindlich auf und hinten gar nicht.",
    },
    {
      domain: "Antennenentwurf",
      description:
        "Einige Antennenrichtcharakteristiken sind kardioidisch; verbreitet bei Marine-VHF und Peilanlagen.",
    },
    {
      domain: "Architektur & Beleuchtung",
      description:
        "Kardioidische Reflektoren werden in klassischer Bühnenbeleuchtung (PAR-Scheinwerfer) verwendet, um asymmetrische Lichtkegel zu erzeugen.",
    },
    {
      domain: "Mandelbrot-Verbindung",
      description:
        "Der Hauptkörper der Mandelbrot-Menge ist exakt eine Kardioide; die Form zu verstehen, beleuchtet das Bifurkationsdiagramm der Mandelbrot-Menge.",
    },
  ],
  galton: [
    {
      domain: "Statistik-Lehre",
      description:
        "Das Galton-Brett ist die kanonische Demonstration des zentralen Grenzwertsatzes, in fast jedem Wissenschaftsmuseum vorhanden (Deutsches Museum, Boston Museum of Science, MOSS Toronto).",
    },
    {
      domain: "Quincunx in der Genetik",
      description:
        "Galton baute das ursprüngliche Brett, um Vererbungsstatistik für viktorianisches Publikum sichtbar zu machen; es legte das Fundament für Biometrie und statistische Genetik.",
    },
    {
      domain: "Plinko / Spieldesign",
      description:
        "Galton-Bretter inspirierten das Plinko-TV-Spiel und moderne mobile Pachinko-/Slot-Spiele, physisch wie digital.",
    },
    {
      domain: "Toleranzanalyse in der Fertigung",
      description:
        "Statistische Toleranzkettenrechnungen im Maschinenbau berufen sich direkt auf die Logik des zentralen Grenzwertsatzes, die Galtons Brett visualisiert.",
    },
  ],
  magpendulum: [
    {
      domain: "Chaos-Demonstrationen",
      description:
        'Das Schreibtisch-Spielzeug „Drei-Magnet-Pendel" ist die populärste physische Demonstration fraktaler Einzugsgebiete, verkauft u.a. von ThinkGeek, Nikola Labs und vielen Science-Geschenkläden.',
    },
    {
      domain: "Forschung zur Magnetschwebetechnik",
      description:
        "Die Dynamik von Permanentmagnet-Pendeln liegt Maglev-Zügen, Magnetlagern und magnetorheologischen Dämpfern zugrunde.",
    },
    {
      domain: "Lehre",
      description:
        "Standard-Demo der nichtlinearen Dynamik in der Physik-Bachelorvorlesung; vermittelt Phasenraum, Dissipation und Empfindlichkeit gegenüber Endzuständen.",
    },
  ],
  godel: [
    {
      domain: "Grundlagen der Mathematik",
      description:
        "Gödel beendete Hilberts Programm der Mechanisierung der Mathematik und veränderte, was Mathematiker:innen prinzipiell für beweisbar halten.",
    },
    {
      domain: "Informatik",
      description:
        "Tarskis Undefinierbarkeit der Wahrheit, Turings Halteproblem und der Satz von Rice sind direkte Nachfahren, in jeder Bachelor-Vorlesung zu Logik und Berechenbarkeit präsent.",
    },
    {
      domain: "Philosophie des Geistes",
      description:
        "Penroses Argument, menschliches Denken sei nicht rein algorithmisch (Computerdenken, 1989), stützt sich stark auf Gödel (umstritten, aber einflussreich).",
    },
    {
      domain: "Verifizierte Software",
      description:
        "Moderne Beweisassistenten (Coq, Lean, Isabelle) stoßen täglich an Gödels Grenzen; ihr ganzer Nutzen liegt darin, das innerhalb eines expliziten Systems Beweisbare zu formalisieren.",
    },
  ],
  halting: [
    {
      domain: "Compiler & statische Analyse",
      description:
        "Moderne statische Analysewerkzeuge (Coverity, Infer, Rusts Borrow Checker) müssen auf perfekte Präzision verzichten, weil nichttriviale Programmeigenschaften unentscheidbar sind: direkte Folge des Halteproblems (Satz von Rice).",
    },
    {
      domain: "Antivirensoftware",
      description:
        "Warum kein Virenscanner jede Schadsoftware erkennt: Feindliche Programme perfekt zu erkennen, würde eine Variante des Halteproblems lösen.",
    },
    {
      domain: "Compute-Clouds",
      description:
        'Cloud-Autoscaler können nie garantieren, „dieser Nutzerjob hält an"; sie erzwingen Timeouts, weil das Entscheiden des Haltens unmöglich ist.',
    },
    {
      domain: "Lehre",
      description:
        "Die kanonische Einführung zur Unentscheidbarkeit in jeder Vorlesung über Berechenbarkeitstheorie auf diesem Planeten.",
    },
  ],
  pvsnp: [
    {
      domain: "Kryptografie",
      description:
        "Wäre P = NP, wären RSA, AES, jeder Blockchain- und TLS-geschützte Verkehr über Nacht gebrochen. Jedes moderne digitale Geheimnis hängt daran, dass P ≠ NP effektiv gilt.",
    },
    {
      domain: "Optimierung",
      description:
        "Logistik (UPS-Routenplanung), Chipdesign (Place-and-Route) und Hyperparameter-Suche im maschinellen Lernen greifen NP-schwere Probleme heuristisch an, weil exakte Lösungen unerschwinglich sind.",
    },
    {
      domain: "KI / SAT-Solver",
      description:
        "Moderne SAT/SMT-Solver (Z3, MiniSat) lösen routinemäßig NP-schwere Instanzen mit Millionen Variablen dank cleverer Heuristiken, auch wenn die Worst-Case-Komplexität exponentiell ist.",
    },
    {
      domain: "Bioinformatik",
      description:
        "Proteinfaltung, Genom-Assemblierung und Rekonstruktion phylogenetischer Bäume sind NP-schwer; das treibt das Feld zu Näherungsalgorithmen und KI-Methoden (AlphaFold).",
    },
    {
      domain: "Offenes Preisgeld",
      description:
        "Eines von sieben Clay-Millennium-Problemen mit einem Preisgeld von 1.000.000 US-Dollar für Beweis oder Widerlegung.",
    },
  ],
  rsa: [
    {
      domain: "TLS / HTTPS",
      description:
        "Jedes Schloss-Symbol im Browser nutzt für den initialen Handshake entweder RSA oder seinen Verwandten auf elliptischen Kurven (ECDSA), milliardenfach pro Sekunde.",
    },
    {
      domain: "Digitale Signaturen",
      description:
        "Apples App Store, Google Play und Microsoft Update signieren jedes Release mit Public-Key-Kryptografie im RSA-Stil; ließe sich das fälschen, würde sich Schadsoftware ungehindert verbreiten.",
    },
    {
      domain: "Bankwesen & Blockchain",
      description:
        "SWIFT-Nachrichten, Chip-Karten-Transaktionen und die meisten Blockchain-Wallets beruhen auf Annahmen zur Faktorisierungs- bzw. Diskreten-Logarithmus-Härte, die zu RSA äquivalent sind.",
    },
    {
      domain: "Ausweisdokumente",
      description:
        "Moderne Reisepässe (ICAO 9303) enthalten RSA-signierte biometrische Daten; die Grenzkontrolle verifiziert die Signatur gegen nationale CAs.",
    },
    {
      domain: "Post-Quantum-Panik",
      description:
        "Shors Algorithmus bricht RSA auf einem hinreichend großen Quantencomputer; NIST standardisiert gerade Post-Quantum-Nachfolger (Kyber, Dilithium).",
    },
  ],
  mobius: [
    {
      domain: "Industrielle Förderbänder",
      description:
        'Antriebsbänder als Möbiusband nutzen sich auf beiden „Seiten" (es gibt nur eine!) gleichmäßig ab, eingesetzt in alten Druckpressen, modernen Tonbändern und einigen VHS-Bandsystemen.',
    },
    {
      domain: "Maschinenbau",
      description:
        "Möbius-Zahnräder und Möbius-förmige Widerstände wurden patentiert, um Verschleiß bzw. Induktivität zu halbieren.",
    },
    {
      domain: "Topologieforschung",
      description:
        "Das Möbiusband ist die einfachste nicht orientierbare Fläche, Einstiegspunkt in ein weites Feld, das alle Flächen klassifiziert und in Kosmologie und Stringtheorie genutzt wird.",
    },
    {
      domain: "Kunst & Architektur",
      description:
        "Max Bills Endlose Schleife, das Recycling-Symbol-Dreieck und Architekt:innen von Mexiko bis Astana nutzen Möbius-Topologie für markante Installationen.",
    },
    {
      domain: "Chemie",
      description:
        "Möbius-aromatische Moleküle (Heilbronner 1964; erstmals 2003 synthetisiert) tragen eine π-Elektronen-Halbverdrehung und zeigen elektronische Eigenschaften, die kein flacher Ring besitzt.",
    },
  ],
  eulerchar: [
    {
      domain: "Computergrafik",
      description:
        "Mesh-Validierung (Blender, Maya) prüft V−E+F gegen das erwartete χ, um Löcher oder doppelte Geometrie vor dem 3D-Druck aufzuspüren.",
    },
    {
      domain: "Topologie von Daten",
      description:
        "Pipelines der persistenten Homologie fassen die Form hochdimensionaler Punktwolken mit Euler-Charakteristiken zusammen, angewendet in Genomik, Sensornetzen und Kosmologie.",
    },
    {
      domain: "Architektur",
      description:
        "Buckminster Fullers geodätische Kuppeln (Epcots Spaceship Earth, Biosphère Montreal) sind so konstruiert, dass V−E+F=2 unter den Sechsecken genau 12 Fünfecke erzwingt.",
    },
    {
      domain: "Fußball-Design",
      description:
        "Der klassische Fußball als abgestumpftes Ikosaeder hat 12 Fünfecke und 20 Sechsecke; Eulers Formel erklärt, warum es exakt 12 sind und nicht weniger.",
    },
    {
      domain: "Teilchenphysik",
      description:
        "Der Atiyah-Singer-Indexsatz, fundamental für die moderne Eichtheorie, verallgemeinert Eulers Formel und verknüpft Topologie mit Differentialgleichungen.",
    },
  ],
  konigsberg: [
    {
      domain: "Geburt der Graphentheorie",
      description:
        "Königsberg begründete das ganze Feld. Die Graphentheorie liegt heute Googles PageRank, Analysen sozialer Netze, Chip-Layout und Routenplanung zugrunde.",
    },
    {
      domain: "DNA-Sequenzierung",
      description:
        "Von Königsberg inspirierte Eulerweg-Algorithmen sind das Arbeitstier moderner Genom-Assemblierung (Pevzner & Tang, 2001; eingesetzt in SPAdes, Velvet, megahit).",
    },
    {
      domain: "Routenoptimierung",
      description:
        "Postzusteller:innen, Müllabfuhren und Schneepflüge lösen das Briefträgerproblem, ein direkter Nachkomme der Königsberger Brücken.",
    },
    {
      domain: "Tourismus",
      description:
        "Kaliningrad (das moderne Königsberg) vermarktet die Brücken; Tourist:innen versuchen den Spaziergang, obwohl nur fünf der ursprünglichen sieben den Zweiten Weltkrieg überdauert haben.",
    },
  ],
  fourcolor: [
    {
      domain: "Kartografie",
      description:
        "Kartograf:innen und GIS-Fachleute setzen Vierfärbungs-Algorithmen tatsächlich für politische Karten, Länderatlanten und Wetterdarstellungen ein.",
    },
    {
      domain: "Mobilfunknetze",
      description:
        "Frequenzzuteilung zwischen Mobilfunkmasten lässt sich als Graphenfärbung formulieren; der Vierfarbensatz markiert die Grenze für manche planaren Layouts.",
    },
    {
      domain: "Stundenplanung",
      description:
        "Universitäts-Klausurpläne, Konferenzraum-Belegung und Spielpläne im Sport sind allesamt Graphenfärbungsprobleme; planare Varianten erben die Vier-Farben-Schranke.",
    },
    {
      domain: "Computerverifizierte Mathematik",
      description:
        "Zusammen mit der Kepler-Vermutung war der Vierfarbensatz ein Meilenstein computergestützten Beweisens. Die Kultur der Beweisassistenten (Coq, Lean) führt ihre Legitimität darauf zurück.",
    },
  ],
  smallworld: [
    {
      domain: "Soziale Netzwerke",
      description:
        'LinkedIns „2.-Grad"-Verbindungen, Twitters Retweet-Kaskaden und Facebooks „Personen, die du kennen könntest" nutzen Small-World-Struktur, um Relevanz zu erzeugen.',
    },
    {
      domain: "Epidemie-Modelle",
      description:
        "Modellierung der COVID-19-Ausbreitung, Kontaktnachverfolgungs-Apps und Impfstrategien arbeiten mit Small-World-Netzwerkmodellen, um Ausbruchsdynamiken vorherzusagen.",
    },
    {
      domain: "Hirnforschung",
      description:
        "fMRT-Studien zeigen, dass das menschliche Konnektom ein Small-World-Netzwerk ist; der Small-World-Koeffizient ist heute ein etablierter Biomarker in der Alzheimer- und Schizophrenie-Forschung.",
    },
    {
      domain: "Internet-Routing",
      description:
        "Der Graph der autonomen Systeme im Internet weist Small-World-Eigenschaften auf; BGP und moderne CDNs (Cloudflare, Fastly) nutzen die kurzen Hop-Distanzen.",
    },
    {
      domain: "Six Degrees of Kevin Bacon",
      description:
        "Das Filmspiel von 1994 und die Bacon-Number-Website sind popkulturelle Artefakte der Small-World-Theorie; Mathematiker:innen wetteifern um niedrige Erdős-Zahlen.",
    },
  ],
  diffusion: [
    {
      domain: "Bildgenerierung",
      description:
        "Stable Diffusion, Midjourney, DALL·E 3 und Imagen sind allesamt Latent-Diffusionsmodelle. Gib einen Prompt ein, und das Modell läuft Gauß-Rauschen zurück in ein zum Text passendes Bild.",
    },
    {
      domain: "Videogenerierung",
      description:
        "Sora, Veo und Runway erweitern dieselbe Diffusionsmathematik auf drei Dimensionen (Höhe × Breite × Zeit), sodass der Entrauscher räumlich-zeitliche Kohärenz neben dem Aussehen lernt.",
    },
    {
      domain: "Wirkstoff- & Proteindesign",
      description:
        "RFdiffusion (Baker-Labor) und Chroma erzeugen neue Protein-Backbones, indem sie 3D-Koordinaten statt Pixel entrauschen; veröffentlichte Kandidaten wurden synthetisiert und falten sich korrekt.",
    },
    {
      domain: "Audio & Sprache",
      description:
        "AudioLDM, Riffusion und die Sprachsynthese-Linie ElevenLabs/Vall-E nutzen 1D-Diffusion über Wellenformen oder Spektrogramme, um Musik und natürlich klingende Stimmen aus Text zu erzeugen.",
    },
    {
      domain: "Physik & Thermodynamik",
      description:
        "Der Vorwärtsprozess ist buchstäblich Langevin-Dynamik. Der Rauschplan spiegelt ein System wider, das ins thermische Gleichgewicht relaxiert. Sohl-Dicksteins Originalarbeit von 2015 war als Nichtgleichgewichts-Thermodynamik formuliert.",
    },
  ],
  riemann: [
    {
      domain: "Primzahlsatz",
      description:
        "Der Fehlerterm in der Anzahl der Primzahlen unter N wird von den Nullstellen von ζ kontrolliert; die Riemann-Hypothese ist äquivalent zur schärfstmöglichen Schranke dafür, wie unregelmäßig die Primzahlen verteilt sind.",
    },
    {
      domain: "Kryptographie",
      description:
        "RSA, elliptische-Kurven-Kryptographie und die Härte der Faktorisierung beruhen auf Annahmen über die Primzahlverteilung; RH-äquivalente Aussagen liefern die besten bekannten Schranken für die kryptographische Sicherheit.",
    },
    {
      domain: "Quantenchaos",
      description:
        "Die Statistik der Abstände zwischen Zeta-Nullstellen stimmt mit den Eigenwertstatistiken zufälliger hermitescher Matrizen überein, derselben, die schwere Atomkern-Energieniveaus modellieren. Die Montgomery-Dyson-Vermutung (1972) ist eine der überraschendsten Brücken der Mathematik.",
    },
    {
      domain: "Computerverifizierte Numerik",
      description:
        "Die ersten 10^13 nichttrivialen Nullstellen wurden auf die kritische Linie gerechnet (Xavier Gourdon, 2004 und später). Keine Verifikationskampagne hat je ein Gegenbeispiel zu RH gefunden.",
    },
    {
      domain: "Popkultur & Prestige offener Probleme",
      description:
        "Riemann ist außerhalb von Fermat das berühmteste ungelöste Problem: ein Clay Millennium Prize (1 Mio. $), wiederkehrende Auftritte in Fiktion (A Beautiful Mind, The Music of the Primes) und ein steter Strom von «Beweisen», die das Peer-Review nicht überleben.",
    },
  ],
  backprop: [
    {
      domain: "Deep Learning",
      description:
        "Jedes moderne neuronale Netz (Bildklassifikator, Sprachmodell, Empfehler) wird durch Backpropagation trainiert. PyTorch und JAX implementieren sie als ihren Differentiationskern (Autograd).",
    },
    {
      domain: "Computer Vision",
      description:
        "Faltungsnetze für medizinische Bildgebung, autonomes Fahren und biometrische Identifikation lernen ihre Filterkerne direkt aus gelabelten Daten via Backprop; Gradienten fließen rückwärts durch Faltungs- und Pooling-Schichten.",
    },
    {
      domain: "Sprachmodelle",
      description:
        "GPT, Claude, Llama und jeder Transformer werden trainiert, indem Cross-Entropy-Verluste durch Billionen Parameter zurückpropagiert werden. Der eine Algorithmus, der von einem Neuron bis zu einer Billion skaliert.",
    },
    {
      domain: "Robotik & Regelung",
      description:
        "Policy-Gradient-Methoden im Reinforcement Learning nutzen Backprop, um neuronale Regler aus Belohnungssignalen zu lernen; moderne zweibeinige Lauf- und Geschicklichkeits-Manipulationsroboter setzen alle darauf.",
    },
    {
      domain: "Inverse Probleme in der Wissenschaft",
      description:
        "Physiker:innen invertieren Experimente, indem sie das Vorwärtsmodell in PyTorch/JAX aufbauen und durch es hindurch zurückpropagieren, eingesetzt im Protein-Design (AlphaFold), in differenzierbarem Rendering und im gradientbasierten Experimententwurf.",
    },
  ],
  sat: [
    {
      domain: "Hardware- & Chip-Verifikation",
      description:
        "Vor der Fertigung werden Äquivalenz- und Eigenschaftsprüfungen in SAT/SMT-Instanzen übersetzt; Intel, AMD und Apple lösen sie millionenfach pro Tag. Ein übersehener Fehler auf einer mehrere Millionen Dollar teuren Maske ist katastrophal; Bounded Model Checking per SAT ist heute EDA-Standard.",
    },
    {
      domain: "Software-Verifikation & Programmanalyse",
      description:
        "Microsofts Z3 (ein SMT-Solver mit SAT-Kern) verifiziert Treiber, findet Sicherheitslücken und prüft, ob Compiler-Optimierungen die Bedeutung erhalten. SAT/SMT trägt symbolische Ausführung und große Teile der modernen statischen Analyse.",
    },
    {
      domain: "Planung, Scheduling & Konfiguration",
      description:
        "KI-Planer, Stundenpläne und Produktkonfiguratoren (welche Auto-Optionen sind miteinander kompatibel?) kodieren ihre Bedingungen als boolesche Klauseln und übergeben sie einem SAT-Solver, oft schneller als ein maßgeschneiderter Algorithmus.",
    },
    {
      domain: "Kryptoanalyse",
      description:
        "Kodiert man die Logik einer Chiffre als KNF-Formel, kann ein SAT-Solver nach Schlüsseln oder Kollisionen suchen; SAT-Angriffe haben rundenreduzierte Hashfunktionen und Stromchiffren analysiert.",
    },
  ],
};
