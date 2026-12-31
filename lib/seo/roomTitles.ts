// Search-facing <title> of each interactive room, keyed "<topic>/<room>".
// People search for what a room does ("apollonian gasket generator", "game of
// life simulator"), not for "Explorer". Keep each under 54 characters so it
// fits a result line together with the site suffix. The six other locales fall
// back to "<topic title>: <room label>" in topicSubpageMetadata.

import type { Locale } from "@/lib/i18n/types";

export const ROOM_TITLES: Record<string, { en: string; de: string }> = {
  "aizawa/explorer": {
    en: "Aizawa Attractor Simulator in 3D",
    de: "Aizawa-Attraktor: 3D-Simulator",
  },
  "apollonian/explorer": {
    en: "Apollonian Gasket Generator",
    de: "Apollonische Kreispackung: Generator",
  },
  "backprop/explorer": {
    en: "Backpropagation Visualizer: Train a Neural Net",
    de: "Backpropagation live: Neuronales Netz trainieren",
  },
  "banach/explorer": {
    en: "Banach-Tarski Paradox Visualized: Free Group F₂",
    de: "Banach-Tarski visualisiert: Die freie Gruppe F₂",
  },
  "boids/explorer": {
    en: "Boids Simulator: Flocking Simulation",
    de: "Boids-Simulator: Schwarmverhalten simulieren",
  },
  "buffon/explorer": {
    en: "Buffon's Needle Simulator: Estimate Pi",
    de: "Buffons Nadelproblem: Simulation für Pi",
  },
  "bzr/explorer": {
    en: "Belousov-Zhabotinsky Reaction Simulator",
    de: "Belousov-Zhabotinsky-Reaktion: Simulator",
  },
  "cantor/explorer": {
    en: "Cantor's Diagonal Argument, Step by Step",
    de: "Cantors Diagonalargument Schritt für Schritt",
  },
  "cardioid/explorer": {
    en: "Cardioid Explorer: Coffee Cup to Mandelbrot",
    de: "Kardioide interaktiv: Kaffeetasse bis Mandelbrot",
  },
  "chaosgame/explorer": {
    en: "Chaos Game Simulator: Fractal Generator",
    de: "Chaosspiel-Simulator: Fraktale erzeugen",
  },
  "collatz/explorer": {
    en: "Collatz Conjecture Calculator and Tree",
    de: "Collatz-Rechner: Folge und Baum",
  },
  "diffusion/explorer": {
    en: "Diffusion Model Visualizer: Train One Live",
    de: "Diffusionsmodell live im Browser trainieren",
  },
  "dla/explorer": {
    en: "DLA Simulator: Diffusion-Limited Aggregation",
    de: "DLA-Simulator: Diffusionsbegrenzte Aggregation",
  },
  "doublependulum/explorer": { en: "Double Pendulum Simulator", de: "Doppelpendel-Simulator" },
  "euler/explorer": {
    en: "Euler's Formula Visualizer: The Unit Circle",
    de: "Eulersche Formel interaktiv am Einheitskreis",
  },
  "eulerchar/explorer": {
    en: "Euler Characteristic in 3D: Vertices, Edges, Faces",
    de: "Euler-Charakteristik in 3D: Ecken, Kanten, Flächen",
  },
  "fourcolor/explorer": {
    en: "Four Colour Theorem: Map Colouring Solver",
    de: "Vierfarbensatz: Karten färben mit vier Farben",
  },
  "fourier/explorer": {
    en: "Fourier Series Visualizer: Build Waves",
    de: "Fourier-Reihe interaktiv: Wellen zusammensetzen",
  },
  "fourier/sound": {
    en: "Additive Synthesis: Hear a Fourier Series",
    de: "Additive Synthese: Fourier-Reihen hören",
  },
  "gabrielshorn/explorer": {
    en: "Gabriel's Horn Calculator: Volume and Surface",
    de: "Gabriels Horn: Volumen und Oberfläche berechnen",
  },
  "galton/explorer": { en: "Galton Board Simulator", de: "Galtonbrett-Simulator" },
  "godel/explorer": { en: "Gödel Numbering, Step by Step", de: "Gödelnummern Schritt für Schritt" },
  "halting/explorer": {
    en: "Halting Problem Simulator: Toy Programs",
    de: "Halteproblem-Simulator: Programme ausprobieren",
  },
  "hilberthotel/explorer": {
    en: "Hilbert's Hotel Interactive: Make Room for Infinity",
    de: "Hilberts Hotel interaktiv: Platz für unendlich viele",
  },
  "iota/reducer": {
    en: "SKI and Iota Combinator Calculator",
    de: "SKI- und Iota-Kombinator-Rechner",
  },
  "konigsberg/explorer": {
    en: "Seven Bridges of Königsberg Puzzle",
    de: "Königsberger Brückenproblem: Selbst ausprobieren",
  },
  "langton/explorer": { en: "Langton's Ant Simulator", de: "Langtons Ameise: Simulator" },
  "life/sandbox": {
    en: "Conway's Game of Life Simulator and Sandbox",
    de: "Conways Game of Life: Simulator und Sandbox",
  },
  "logistic/explorer": {
    en: "Logistic Map Bifurcation Diagram, Interactive",
    de: "Bifurkationsdiagramm der logistischen Abbildung",
  },
  "logistic/sound": {
    en: "Hear the Logistic Map: Chaos as Sound",
    de: "Logistische Abbildung hören: Chaos als Klang",
  },
  "lorenz/explorer": { en: "Lorenz Attractor Simulator", de: "Lorenz-Attraktor-Simulator" },
  "lsystem/explorer": {
    en: "L-System Generator: Fractal Plants and Curves",
    de: "L-System-Generator: Fraktale Pflanzen und Kurven",
  },
  "magpendulum/explorer": {
    en: "Magnetic Pendulum Simulator: Fractal Basins",
    de: "Magnetpendel-Simulator: Fraktale Einzugsgebiete",
  },
  "mandelbrot/explorer": {
    en: "Mandelbrot Set Explorer: Zoom in the Browser",
    de: "Mandelbrot-Menge zoomen: Explorer im Browser",
  },
  "mobius/explorer": {
    en: "Möbius Strip and Klein Bottle in 3D",
    de: "Möbiusband und Kleinsche Flasche in 3D",
  },
  "nand/builder": {
    en: "NAND Gate Simulator: Build Logic Circuits",
    de: "NAND-Gatter-Simulator: Logikschaltungen bauen",
  },
  "pascalmod/explorer": {
    en: "Pascal's Triangle Modulo a Prime: Fractal Generator",
    de: "Pascalsches Dreieck modulo p: Fraktal-Generator",
  },
  "penrose/explorer": { en: "Penrose Tiling Generator", de: "Penrose-Parkettierung: Generator" },
  "phi/explorer": {
    en: "Golden Ratio Visualizer: Spiral and Sunflower",
    de: "Goldener Schnitt interaktiv: Spirale, Sonnenblume",
  },
  "pvsnp/explorer": {
    en: "P vs NP Interactive: Solve and Verify 3-SAT",
    de: "P vs. NP interaktiv: 3-SAT lösen und prüfen",
  },
  "riemann/explorer": {
    en: "Riemann Zeta Function Visualizer: Find the Zeros",
    de: "Riemannsche Zeta-Funktion: Nullstellen finden",
  },
  "rsa/explorer": {
    en: "RSA Calculator: Keys and Encryption Step by Step",
    de: "RSA-Rechner: Verschlüsselung Schritt für Schritt",
  },
  "rule110/simulator": {
    en: "Rule 110 Simulator: Elementary Cellular Automata",
    de: "Regel 110: Simulator für zelluläre Automaten",
  },
  "sat/explorer": {
    en: "SAT Solver Visualizer: DPLL Step by Step",
    de: "SAT-Solver visualisiert: DPLL Schritt für Schritt",
  },
  "sierpinski/explorer": {
    en: "Sierpiński Triangle Generator: Four Methods",
    de: "Sierpiński-Dreieck-Generator: Vier Wege",
  },
  "smallworld/explorer": {
    en: "Small-World Network Simulator (Watts-Strogatz)",
    de: "Small-World-Netzwerk-Simulator (Watts-Strogatz)",
  },
  "sternbrocot/explorer": {
    en: "Stern-Brocot Tree Calculator: Best Fractions",
    de: "Stern-Brocot-Baum: Rechner für beste Brüche",
  },
  "turingpattern/explorer": {
    en: "Turing Pattern Generator (Gray-Scott Model)",
    de: "Turing-Muster-Generator (Gray-Scott-Modell)",
  },
  "ulam/explorer": {
    en: "Ulam Spiral Generator",
    de: "Ulam-Spirale: Generator mit Primzahldiagonalen",
  },
  "wang/explorer": {
    en: "Wang Tiles Generator: Watch a Tiling Grow",
    de: "Wang-Kacheln: Generator für Parkettierungen",
  },
};

export function roomTitle(room: string, locale: Locale): string | undefined {
  return locale === "en" || locale === "de" ? ROOM_TITLES[room]?.[locale] : undefined;
}
