import type { AtlasDict } from "./atlas";
import { EN_PLACEHOLDERS } from "./placeholders";

export const en: AtlasDict = {
  landing: {
    pretitle: "Foldscape: an interactive atlas of mathematical curiosities",
    title1: "From almost nothing",
    title2: "everything",
    subtitle:
      "An interactive atlas of mathematical ideas, from fractals and chaos to logic and computation, where a single rule unfolds into an entire universe.",
    hook: "One operator. One rule. One equation. And suddenly: logic, life, chaos. Universes from almost nothing: math at the moment it stops being homework and starts looking like art.",
    intro1:
      "Every room begins with almost nothing (one operator, one rule, one equation) and walks until the picture is dense. Every room is fully built; you get to turn every knob, restart every iteration, zoom every picture down to the last digit.",
    intro2:
      "Click a tile to step in. Two minutes of reading, ten of playing. No tricks. These are the small statements mathematicians keep coming back to, laid out here so you can see them.",
    forWhomLabel: "Who this is for",
    forWhom:
      "For anyone who once paused because a formula was beautiful. Students, developers, teachers, artists, curious humans, and anyone who suspects the prettiest part of mathematics never made it into the textbook.",
    motivationLabel: "Why this exists",
    motivation:
      "Because the best part of a proof is rarely the proof itself: it's the moment when a tiny rule first produces something nobody expected. Textbooks rush past that moment. Foldscape is my attempt to hand it to you so you can hold it.",
    browseLabel: "Browse the atlas",
    statusInteractive: "Interactive",
    statusStub: "In development",
    categoryLogic: "Logic",
    categoryComputation: "Computation",
    categoryChaos: "Chaos",
    categoryGeometry: "Geometry",
    categoryAnalysis: "Analysis",
    categoryParadox: "Paradox",
    enterTopic: "Enter →",
    inDevelopment:
      "An interactive room is being built. Below is the idea itself, in plain language.",
    authoredByPrefix: "Curated by",
    authoredByName: "Simon Franzen",
    authoredByOrg: "zauberware",
    constellationAriaLabel:
      "Atlas constellation: twelve bright stars, six clickable categories. Open a category to see its other stars.",
    constellationHint: "Click a category to open it. Hover a star to see its relatives.",
    viewConstellation: "Constellation",
    viewList: "List",
    constellationSearchLabel: "Search the atlas",
    constellationSearchPlaceholder: "Search topics, formulas, ideas…",
    constellationEmpty: "Nothing matches.",
    constellationExpandHint: "Open",
    constellationClose: "Close",
    constellationCategoryHint: "Open the cluster",
    constellationCloseZoom: "↺ Back to atlas",
  },
  nav: { atlas: "Atlas" },
  footer: {
    author: "Curated by Simon Franzen · zauberware",
  },
  comingSoon: {
    title: "Coming soon",
    body: "An interactive exhibit for this curiosity is in progress. The text below is the idea in plain language: accurate, but not yet playable.",
    back: "← Back to the atlas",
  },
  topics: {
    ...EN_PLACEHOLDERS,
    nand: {
      title: "The Sheffer Stroke",
      tagline: "One gate is enough for all of digital logic",
      body: "The NAND gate (a ↑ b = ¬(a ∧ b)) is functionally complete on its own: every Boolean expression (AND, OR, NOT, XOR, the lot) can be built from NANDs alone. This is why entire computer chips are physically realised as a sea of NANDs. The result was settled in the 1910s by Henry Sheffer.",
    },
    iota: {
      title: "The Iota Combinator",
      tagline: "One symbol that is Turing-complete",
      body: "Iota (℩) is a single combinator defined as ℩x = xSK. With nothing but Iota and parentheses you can re-derive S and K, and from S and K you can encode every computable function. A whole programming language lives inside one symbol.",
    },
    life: {
      title: "Conway's Game of Life",
      tagline: "Four rules. Spaceships, factories, computers.",
      body: "A cell on a grid is born if it has exactly three live neighbours, survives with two or three, dies otherwise. From those four lines unfold gliders, glider guns, oscillators, replicators. And, fully working, a Turing machine. People have built Game of Life inside Game of Life.",
    },
    rule110: {
      title: "Rule 110",
      tagline: "An eight-bit rule, provably universal",
      body: "Each cell looks at itself and its two neighbours and updates by the rule numbered 110 in binary (01101110). The pattern that grows from a single dot encodes computations: Matthew Cook proved (conjectured by Wolfram) that this single rule is Turing-complete. The simplest known universal machine you can describe in a tweet.",
    },
    logistic: {
      title: "The Logistic Map",
      tagline: "A harmless formula where order collapses into chaos",
      body: "Iterate xₙ₊₁ = r · xₙ · (1 − xₙ) and increase r. The fixed point splits into a 2-cycle, then 4, then 8: a cascade of doublings that ends in full chaos around r ≈ 3.5699. Inside that cascade hides the Feigenbaum constant 4.6692…, the same number that governs unrelated chaotic systems across physics.",
    },
    mandelbrot: {
      title: "The Mandelbrot Set",
      tagline: "Square and add. Forever.",
      body: "For each complex number c, iterate zₙ₊₁ = zₙ² + c starting from 0 and ask whether the sequence stays bounded. The black blob of points that do is the Mandelbrot set, one of the most intricate objects ever drawn. Zoom anywhere on its edge and the structure never simplifies.",
    },
    lorenz: {
      title: "The Lorenz Attractor",
      tagline: "Three lines of code, one butterfly",
      body: "Three coupled differential equations modelling a slice of the atmosphere. Plotted in space, the trajectory loops around two centres in a shape that looks exactly like a butterfly: the visual signature of chaos theory and the source of the phrase 'butterfly effect'.",
    },
    fourier: {
      title: "The Fourier Transform",
      tagline: "Every signal is a sum of sine waves",
      body: "Any reasonable function of time can be decomposed into a (possibly infinite) sum of pure sines and cosines, each with its own frequency and amplitude. This single fact is why MP3, JPEG, MRI scanners, your Wi-Fi, and almost every modern audio tool work. Sound, image, signal: all secretly waves stacked on waves.",
    },
    euler: {
      title: "Euler's Identity",
      tagline: "The five most important numbers, in one line",
      body: "eⁱᵖⁱ + 1 = 0. The number e from growth, π from circles, i from the imaginary, plus 0 and 1: all bound by a single equality. Most working mathematicians vote it the most beautiful formula they know; the proof is two lines of calculus and a leap of identification.",
    },
    banach: {
      title: "The Banach-Tarski Paradox",
      tagline: "Cut a ball, end up with two of the same size",
      body: "Using the Axiom of Choice you can decompose a solid ball in three-dimensional space into finitely many pieces and reassemble them, without stretching or distorting, into two solid balls each identical to the original. It is rigorously proven and impossible to do with anything physical. The 'pieces' are not measurable sets; that is where the strangeness lives.",
    },
  },
};
