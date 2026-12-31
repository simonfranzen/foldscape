import type { TopicApplications } from "../topicApplications";

export const applications: TopicApplications = {
  mandelbrot: [
    {
      domain: "Generative art & motion graphics",
      description:
        "Filmmakers and digital artists zoom into the Mandelbrot set to produce backgrounds for everything from music videos to Apple keynote opening sequences.",
    },
    {
      domain: "Fractal antennas",
      description:
        "Hand-shaped Mandelbrot/Julia-style boundaries are used in some compact multi-band antennas (e.g. in early Bluetooth modules) because the self-similar shape resonates across many frequencies.",
    },
    {
      domain: "Education",
      description:
        "Standard university teaching example for complex dynamics, deterministic chaos, and the boundary between order and chaos.",
    },
    {
      domain: "Natural analogues",
      description:
        "Coastlines, mountain ridges, fern leaves and broccoli florets exhibit the same self-similar boundary structure: fractal geometry was Mandelbrot's whole point.",
    },
  ],
  life: [
    {
      domain: "Computer science education",
      description:
        "Every CS curriculum from MIT 6.001 to high-school clubs uses Conway's Life to teach emergence, cellular automata, and Turing completeness in a single afternoon.",
    },
    {
      domain: "Generative art",
      description:
        "Designers use Life and its variants (HighLife, Day & Night, …) to generate ever-changing visuals for music videos, installations and screensavers.",
    },
    {
      domain: "Modelling discrete biology",
      description:
        "Demography, prey-predator and epidemic spread are sometimes prototyped on Life-like grids before moving to richer agent-based models.",
    },
    {
      domain: "Hardware tinkering",
      description:
        "FPGA and microcontroller projects often render Life on LED matrices as a 'hello world' for parallel cellular hardware.",
    },
  ],
  nand: [
    {
      domain: "Inside every chip",
      description:
        "From the M-series Apple silicon to industrial microcontrollers, billions of NAND gates are etched into silicon every minute. Many digital ASICs are synthesised in nothing but NAND.",
    },
    {
      domain: "Flash memory",
      description:
        "NAND flash storage (USB sticks, SSDs, smartphones) gets its name and its architecture from NAND gates arranged into floating-gate transistor arrays.",
    },
    {
      domain: "Hardware courses",
      description:
        "The nand2tetris course builds a complete computer starting from a single NAND chip, used at >100 universities.",
    },
    {
      domain: "Embedded logic",
      description:
        "Single discrete 74HC00 NAND quad ICs still ship today for simple glue logic, level shifters and oscillators on hobby PCBs.",
    },
  ],
  iota: [
    {
      domain: "Combinator interpreters",
      description:
        "Functional-programming compilers (e.g. Lazy K) compile lambda-calculus programs into pure combinator expressions (Iota-style) as part of code generation.",
    },
    {
      domain: "Esoteric languages",
      description:
        "Iota and its sibling Jot are minimalist programming languages used to study the smallest possible Turing-complete syntax.",
    },
    {
      domain: "Lambda calculus teaching",
      description:
        "Universities use Iota to demonstrate that a single combinator suffices, separating syntax from computational power.",
    },
  ],
  rule110: [
    {
      domain: "Wolfram Physics Project",
      description:
        "Stephen Wolfram's program of finding the universe's underlying rule explicitly cites Rule 110 as proof that very small rules can be universally computational.",
    },
    {
      domain: "Education in formal computing",
      description:
        "Cited in every modern intro to cellular automata as the simplest known universal system: a tweet-sized Turing machine.",
    },
    {
      domain: "Procedural texture noise",
      description:
        "Some shader libraries use Rule 110 (and 30) as a cheap source of complex 1-D noise for stylised generative graphics.",
    },
  ],
  logistic: [
    {
      domain: "Population biology",
      description:
        "The continuous logistic equation models tightly-bounded populations of bacteria, yeast and even some mammals; the discrete map is taught in every quantitative ecology course.",
    },
    {
      domain: "Epidemiology",
      description:
        "Bounded epidemic growth (with carrying capacity = susceptible pool) follows logistic curves; the COVID-19 cumulative-case curves were a textbook example.",
    },
    {
      domain: "Machine learning",
      description:
        "Learning-rate schedules in deep learning sometimes hit the same period-doubling chaos when the rate is too large; the logistic map gives intuition.",
    },
    {
      domain: "Neuroscience",
      description:
        "Models of neuron firing rates at high input currents bifurcate just like the logistic map, predicting onset of irregular spiking.",
    },
    {
      domain: "Climate & weather",
      description:
        "Feigenbaum-style period doubling was reproduced experimentally in fluid convection cells, showing the same universal route to turbulence.",
    },
  ],
  lorenz: [
    {
      domain: "Weather forecasting",
      description:
        "Operational forecasters use ensemble methods because the atmosphere shares Lorenz's sensitivity to initial conditions: predictability collapses after about 14 days.",
    },
    {
      domain: "Climate modelling",
      description:
        "Lorenz's 1963 paper birthed modern chaos theory and shaped how we read the predictability limits of long-term climate simulations.",
    },
    {
      domain: "Education",
      description:
        "Every undergraduate dynamical-systems course visualises the Lorenz attractor as the canonical strange attractor.",
    },
    {
      domain: "Secure communication",
      description:
        "Chaos-based encryption schemes have used Lorenz-style synchronisation to hide signals: niche but real (Cuomo & Oppenheim, 1993).",
    },
  ],
  fourier: [
    {
      domain: "MP3, AAC, Opus",
      description:
        "All modern lossy audio codecs work by transforming small windows of sound into the frequency domain, dropping inaudible components, and inverse-transforming back.",
    },
    {
      domain: "JPEG and HEIC",
      description:
        "Each 8×8 pixel block of every JPEG image is stored as discrete cosine transform coefficients; that's why JPEG ringing has horizontal/vertical patterns.",
    },
    {
      domain: "MRI scanners",
      description:
        "An MRI machine literally measures Fourier coefficients (k-space) of your tissue and inverse-transforms them into the image you see at the doctor.",
    },
    {
      domain: "Wi-Fi, 5G, DSL",
      description:
        "Modern wireless and wired transmission uses OFDM, which packs data onto thousands of carefully spaced sine carriers: pure Fourier engineering.",
    },
    {
      domain: "Speech & ML",
      description:
        "Mel-spectrogram features (Fourier-transformed audio) are the input to almost every speech-recognition and voice-assistant model.",
    },
  ],
  euler: [
    {
      domain: "Signal processing",
      description:
        "Every DSP textbook uses e^{iωt} as the canonical complex sinusoid; the FFT, Z-transform, and filter design all live on Euler's formula.",
    },
    {
      domain: "Quantum mechanics",
      description:
        "Wavefunctions are complex exponentials; phase factors e^{iθ} carry the interference patterns that make quantum mechanics quantum.",
    },
    {
      domain: "AC circuit analysis",
      description:
        "Electrical engineers model AC voltages/currents as complex exponentials; impedance arithmetic via phasors is direct application of Euler's formula.",
    },
    {
      domain: "Control theory",
      description:
        "Stability of feedback systems is read from the location of poles in the complex plane; Euler's formula is the bridge between time and frequency.",
    },
  ],
  banach: [
    {
      domain: "Set theory teaching",
      description:
        "Banach-Tarski is the textbook example of why the Axiom of Choice is controversial, used in every graduate-level real analysis course.",
    },
    {
      domain: "Foundations of mathematics",
      description:
        "It motivated 20th-century work on alternative set-theoretic foundations (constructivism, intuitionism) and influenced computer-verified proofs.",
    },
    {
      domain: "Philosophy of mathematics",
      description:
        "Frequently invoked in discussions of mathematical realism, the meaning of 'infinity', and the limits of intuition.",
    },
  ],
  lsystem: [
    {
      domain: "Procedural plants in games & film",
      description:
        "Trees, ferns and grass in titles like The Lion King (1994), Avatar (2009) and countless modern games are generated from L-systems via SpeedTree and similar middleware.",
    },
    {
      domain: "Architecture & CAD",
      description:
        "Generative architecture tools (Grasshopper for Rhino) use L-systems to grow branching structures, façades and street networks.",
    },
    {
      domain: "Plant biology research",
      description:
        "Plant biologists fit L-systems to real species (e.g. apple tree topology) to study growth dynamics, light competition and yield optimisation.",
    },
    {
      domain: "Music composition",
      description:
        "Composers map L-system strings to MIDI events to algorithmically grow themes that develop fractal self-similarity over time.",
    },
  ],
  wang: [
    {
      domain: "Real-time graphics",
      description:
        "Wang tilesets are used to pack non-repeating textures (grass, brick, sand) into tiny texture atlases, important on memory-constrained devices like mobile GPUs.",
    },
    {
      domain: "Procedural level design",
      description:
        "Game engines (Houdini, custom roguelike engines) use Wang tiles to assemble large dungeon/world maps from small modular building blocks without visible seams.",
    },
    {
      domain: "Materials & quasicrystals",
      description:
        "Wang tile theory partially overlaps with quasicrystal mathematics: both produce aperiodic infinite arrangements.",
    },
  ],
  collatz: [
    {
      domain: "Pure mathematics open problem",
      description:
        "Listed as one of the most famous open problems in elementary number theory; verified by computer to 2.95×10²⁰ as of 2024.",
    },
    {
      domain: "Distributed computing",
      description:
        "The BOINC / collatzconjecture.org project crowdsources the search for a counterexample using volunteer GPU time.",
    },
    {
      domain: "Pedagogy",
      description:
        "Used in middle-school 'number tricks' demonstrations and in undergraduate research projects on integer sequences.",
    },
  ],
  doublependulum: [
    {
      domain: "Robotics",
      description:
        "Two-link robot arms are mathematical double pendulums; understanding their nonlinear coupling is essential for stable control of industrial manipulators.",
    },
    {
      domain: "Biomechanics",
      description:
        "Human limbs during walking, throwing and gymnastic moves are modelled as multi-pendulum systems for rehabilitation and prosthetics research.",
    },
    {
      domain: "Science museums",
      description:
        "Double-pendulum displays in museums (e.g. Exploratorium, Deutsches Museum) physically demonstrate the butterfly effect to visitors.",
    },
    {
      domain: "Acrobatics & rigging",
      description:
        "Cirque du Soleil and theatrical riggers must understand pendulum-of-pendulum dynamics for safe trapeze and aerial silk choreography.",
    },
  ],
  bzr: [
    {
      domain: "Cardiac arrhythmias",
      description:
        "Spiral wave patterns very similar to BZR spirals are observed on the heart's surface during fibrillation, central to defibrillator design and research.",
    },
    {
      domain: "Neuroscience",
      description:
        "Cortical spreading depression (a wave of neural depolarisation linked to migraines) is modelled as a BZR-like excitable medium.",
    },
    {
      domain: "Chemistry education",
      description:
        "BZR is the most striking 'living chemistry' demo a high-school chemistry teacher can show: visible oscillation in a flask.",
    },
    {
      domain: "Nobel-winning theory",
      description:
        "Ilya Prigogine won the 1977 Nobel Prize for the theory of dissipative structures grounded in systems like BZR.",
    },
  ],
  turingpattern: [
    {
      domain: "Developmental biology",
      description:
        "Stripes on zebrafish, spacing of hair follicles in mice, fingerprint formation, and digit patterning in vertebrate embryos have all been measured to follow Turing dynamics.",
    },
    {
      domain: "Plant phyllotaxis",
      description:
        "Spiral arrangements of sunflower seeds, pinecones and pineapple scales emerge from reaction-diffusion + golden-angle phyllotaxis: Turing chemistry on a growing surface.",
    },
    {
      domain: "Generative art & graphics",
      description:
        "Reaction-diffusion patterns are widely used as procedural texture noise (skin, bark, coral) in 3D modelling tools like Substance Designer and Houdini.",
    },
    {
      domain: "Drug delivery & materials",
      description:
        "Self-organising microstructures in polymer membranes and drug-release coatings are engineered using Turing-type instabilities.",
    },
  ],
  sierpinski: [
    {
      domain: "Fractal antennas",
      description:
        "Sierpiński gasket antennas are commercial products: cell phones, Wi-Fi routers and GPS devices use multi-band fractal patches that resonate at many frequencies in a small footprint.",
    },
    {
      domain: "Heat exchangers",
      description:
        "Sierpiński-style branching channels appear in printed cooling plates used for high-power LEDs and chip cooling, maximising surface area.",
    },
    {
      domain: "Compression & graphics",
      description:
        "Iterated Function Systems (Sierpiński-style IFS) underlie fractal image compression algorithms, still used in niche aerial-imagery encoders.",
    },
    {
      domain: "Networking",
      description:
        "Hierarchical IP routing and tree topologies inherit Sierpiński-style fractal scaling properties for load balancing.",
    },
  ],
  chaosgame: [
    {
      domain: "Bioinformatics",
      description:
        "Chaos Game Representation (CGR) is a standard way to visualise DNA sequences: each nucleotide steers a point toward one of four corners of a square; species cluster into recognisable fractal signatures.",
    },
    {
      domain: "Fractal compression",
      description:
        "Barnsley's fractal image compression encodes images as a small set of contractive maps recovered via the chaos game.",
    },
    {
      domain: "Procedural texturing",
      description:
        "Chaos game outputs (Barnsley fern variants) are widely used for procedural foliage and stylised brush strokes.",
    },
  ],
  penrose: [
    {
      domain: "Quasicrystals",
      description:
        "Dan Shechtman's 1982 discovery of metallic quasicrystals (Nobel 2011) was understood through Penrose tilings: the same five-fold mathematics governs both.",
    },
    {
      domain: "Architecture",
      description:
        "The Storey Hall facade in Melbourne and several Islamic-mathematical patterns at Topkapı Palace use Penrose-style aperiodic geometry.",
    },
    {
      domain: "Materials science",
      description:
        "Quasicrystalline coatings (e.g. on Sjöbo non-stick pans) are commercial today, exploiting Penrose-tiling-style atomic arrangements.",
    },
    {
      domain: "Cryptography",
      description:
        "Recently proposed pseudorandom-number generators use aperiodic tiling sequences for low-discrepancy sampling.",
    },
  ],
  apollonian: [
    {
      domain: "Granular packing",
      description:
        "How sand, gravel and pharmaceutical powders fill containers is modelled with Apollonian-style sphere packings, important in concrete, drug tablets and powder metallurgy.",
    },
    {
      domain: "Number theory",
      description:
        "Integer Apollonian packings are studied by analytic number theorists: papers by Sarnak, Bourgain & Kontorovich produced new results on prime curvatures.",
    },
    {
      domain: "Foam & emulsion physics",
      description:
        "Foam structures (beer head, food emulsions, lung alveoli) inherit Apollonian-style packing constraints during their formation.",
    },
    {
      domain: "Graphic design",
      description:
        "Logo, poster and tattoo design uses Apollonian gaskets for striking radial geometry.",
    },
  ],
  phi: [
    {
      domain: "Plant phyllotaxis",
      description:
        "Sunflower seed spirals, pinecone scales and the leaf arrangements of most plants converge to the golden angle, verified across thousands of species.",
    },
    {
      domain: "Continued fractions",
      description:
        "φ has the simplest continued fraction expansion [1;1,1,…], making it the 'most irrational' number, a key concept for KAM theory in classical mechanics.",
    },
    {
      domain: "Quasicrystals & Penrose",
      description:
        "Side-length ratios in Penrose tilings (and the inflation factor) are exactly φ; the same ratio appears in real quasicrystals discovered in nature in 2009.",
    },
    {
      domain: "Number theory",
      description:
        "Fibonacci numbers underlie Zeckendorf's theorem and efficient integer representations used in some compression and data-structure algorithms.",
    },
    {
      domain: "Honest skepticism",
      description:
        "Claims that φ appears in the Parthenon, Mona Lisa, the nautilus shell or human body proportions are largely myths, debunked by George Markowsky (1992) and others.",
    },
  ],
  buffon: [
    {
      domain: "Monte Carlo integration",
      description:
        "Buffon's needle is the historical seed of Monte Carlo methods, now used everywhere from financial pricing (Black-Scholes) to particle-physics simulation (Geant4) and rendering (path tracing).",
    },
    {
      domain: "Physics simulation",
      description:
        "Random sampling of high-dimensional integrals in lattice QCD, nuclear engineering and reactor design extends Buffon's logic to millions of dimensions.",
    },
    {
      domain: "Computer graphics",
      description:
        "Stratified sampling of light rays in modern path tracers (Pixar, Cycles, Unreal Lumen) carefully descends from Buffon's needle.",
    },
    {
      domain: "Statistics teaching",
      description:
        "Standard introductory probability demonstration; still performed in undergraduate stats labs around the world.",
    },
  ],
  hilberthotel: [
    {
      domain: "Set theory & teaching",
      description:
        "The canonical analogy for understanding cardinal arithmetic and the differences between countable and uncountable infinities.",
    },
    {
      domain: "Programming infinite structures",
      description:
        "Lazy infinite lists in Haskell, generators in Python and streams in Scala echo Hilbert-hotel-style reshufflings of countable infinity.",
    },
    {
      domain: "Popular science communication",
      description:
        "TED-Ed video, Vsauce, PBS Infinite Series: the most widely shared modern explanation of infinity.",
    },
  ],
  gabrielshorn: [
    {
      domain: "Calculus teaching",
      description:
        "The standard early-calculus example of a counter-intuitive improper integral, used in every second-year calculus textbook.",
    },
    {
      domain: "Philosophy of mathematics",
      description:
        "Cited in debates over the meaning of geometric paradoxes and the limits of physical intuition, a foundational thought experiment.",
    },
    {
      domain: "Microfluidics",
      description:
        "Real-world analogues with capillary-driven flow into ever-narrowing channels (microfluidic devices) face the limit cases Gabriel's Horn formalises.",
    },
  ],
  cantor: [
    {
      domain: "Computability theory",
      description:
        "Cantor's diagonal directly produces Turing's halting-problem proof and Gödel's incompleteness theorems, the cornerstones of theoretical computer science.",
    },
    {
      domain: "Programming language theory",
      description:
        "Used to prove there is no 'universal' type system that decides type-checking for all programs (Rice's theorem).",
    },
    {
      domain: "Cryptography & complexity",
      description:
        "Diagonalisation arguments underlie modern complexity-theory results: separations between P, NP, EXP.",
    },
    {
      domain: "Philosophy of mathematics",
      description:
        "Cantor's argument upended Aristotelian and Kantian views of infinity, shaping 20th-century logic and analytic philosophy.",
    },
  ],
  boids: [
    {
      domain: "Visual effects in films",
      description:
        "Batman Returns (1992 bat swarm), The Lion King (1994 wildebeest stampede), and countless modern films use Boids, usually via Massive or Houdini.",
    },
    {
      domain: "Drone swarms",
      description:
        "Intel's record-setting drone light shows (2018 PyeongChang Olympics, 2024 Paris Olympics) use Boids-derived rules at huge scale.",
    },
    {
      domain: "Crowd simulation",
      description:
        "Architecture firms simulate stadium evacuations and shopping-mall flow with Boids-style agents, used in stadium planning since the 2000s.",
    },
    {
      domain: "Robotics swarms",
      description:
        "Research labs use Boids-style rules for autonomous robot swarms in search-and-rescue and agricultural monitoring.",
    },
    {
      domain: "Real nature",
      description:
        "Empirical studies of starling murmurations (Cavagna et al., 2010), schooling fish and herding mammals confirm rules very close to the original Boids.",
    },
  ],
  aizawa: [
    {
      domain: "Dynamical systems research",
      description:
        "Aizawa is one of a family of 3-D strange attractors used to test numerical integrators, visualisation algorithms, and chaos detection methods.",
    },
    {
      domain: "Math art",
      description:
        "Generative artists render Aizawa, Thomas and Halvorsen attractors as plots, prints, and animations sold on Etsy and at art fairs.",
    },
    {
      domain: "Education",
      description:
        "Increasingly used alongside Lorenz in graduate dynamical-systems courses to show a wider zoo of chaotic shapes.",
    },
  ],
  dla: [
    {
      domain: "Electrochemistry",
      description:
        "Zinc, copper and other metal deposits grown in electrolytic cells form DLA-type dendrites, directly relevant to plating, battery design (lithium dendrite formation) and corrosion.",
    },
    {
      domain: "Crystal growth",
      description:
        "Snowflake formation, frost on windows, mineral dendrites in rock: all exhibit DLA scaling laws.",
    },
    {
      domain: "Biology",
      description:
        "Bacterial colony fronts on agar plates, neural growth cones and the boundary of some tumours follow DLA-like rules.",
    },
    {
      domain: "Lightning physics",
      description:
        "The branching of lightning bolts and dielectric breakdown patterns are well modelled by DLA.",
    },
  ],
  langton: [
    {
      domain: "Artificial life",
      description:
        "Langton's Ant is a foundational example for the artificial-life field he helped found at Santa Fe Institute.",
    },
    {
      domain: "Theoretical CS",
      description:
        "Used as a minimal example of universal computation in 2-D Turing machines; still cited in foundational complexity papers.",
    },
    {
      domain: "Education",
      description:
        "A favourite introductory example for cellular automata courses: the 'highway' phase is the most accessible emergent phenomenon in computer science.",
    },
  ],
  pascalmod: [
    {
      domain: "Number theory",
      description:
        "Lucas's theorem (1878) directly powers efficient algorithms for binomial coefficients modulo prime, used in cryptography, combinatorics on words, and competitive programming.",
    },
    {
      domain: "Coding theory",
      description:
        "Reed-Muller and BCH error-correcting codes rely on binomial-coefficient-mod-p machinery; they're in QR codes, deep-space probes (Mariner 9, Voyager) and DVB-T digital TV.",
    },
    {
      domain: "Visual art",
      description:
        "Pascal mod 2 is the algebraic origin of the Sierpiński triangle, sold as posters, woven into rugs, used as gallery installations.",
    },
  ],
  sternbrocot: [
    {
      domain: "Computer music & tuning",
      description:
        "Microtonal composers use Stern-Brocot to find equal-tempered approximations to just-intonation ratios, central to xenharmonic music.",
    },
    {
      domain: "Robotics gear design",
      description:
        "Best-rational-approximation searches for gear ratios traverse the Stern-Brocot tree to find efficient mechanical reductions.",
    },
    {
      domain: "Calendar systems",
      description:
        "Continued-fraction-based leap-year rules (Persian calendar, proposed Gregorian fixes) are derived from Stern-Brocot mediants.",
    },
    {
      domain: "Image rendering",
      description:
        "Sub-pixel sampling and modern font rasterisation use Stern-Brocot-style mediants to choose pixel coverage ratios.",
    },
  ],
  ulam: [
    {
      domain: "Pure number theory",
      description:
        "Visualising primes via Ulam-style spirals continues to inspire new conjectures about polynomial prime densities (Hardy-Littlewood, Sato-Tate).",
    },
    {
      domain: "Education",
      description:
        "Standard exhibit in math museums and an introductory exploration in number-theory courses.",
    },
    {
      domain: "Generative art",
      description:
        "Ulam-spiral derived works appear in artists' shows (Roman Verostko, Tristan Perich).",
    },
  ],
  cardioid: [
    {
      domain: "Audio engineering",
      description:
        "Cardioid microphones (the kind every podcaster and broadcaster uses) get their name from the cardioid pickup pattern: they're sensitive in front and dead behind.",
    },
    {
      domain: "Antenna design",
      description:
        "Some antenna directivity patterns are cardioid; common in marine VHF and direction-finding equipment.",
    },
    {
      domain: "Architecture & lighting",
      description:
        "Cardioid reflectors are used in classical theatre lighting (PAR cans) to project asymmetric beams.",
    },
    {
      domain: "Mandelbrot connection",
      description:
        "The main bulb of the Mandelbrot set is exactly a cardioid; understanding the shape illuminates the Mandelbrot bifurcation diagram.",
    },
  ],
  galton: [
    {
      domain: "Statistics teaching",
      description:
        "The Galton board is the canonical demonstration of the central limit theorem, present in nearly every science museum (Deutsches Museum, Boston Museum of Science, MOSS Toronto).",
    },
    {
      domain: "Quincunx in genetics",
      description:
        "Galton built the original board to make hereditary statistics visible to Victorian audiences; it laid groundwork for biometrics and statistical genetics.",
    },
    {
      domain: "Plinko / game design",
      description:
        "Galton boards inspired the Plinko TV game and modern mobile pachinko/slot games; physical and digital alike.",
    },
    {
      domain: "Manufacturing tolerance analysis",
      description:
        "Statistical tolerance stack-up calculations in mechanical engineering directly invoke central-limit logic visualised by Galton's board.",
    },
  ],
  magpendulum: [
    {
      domain: "Chaos demonstrations",
      description:
        "The 'three magnet pendulum' desk toy is the most popular physical demonstration of fractal basin boundaries, sold by ThinkGeek, Nikola Labs and many science gift shops.",
    },
    {
      domain: "Magnetic levitation research",
      description:
        "The dynamics of permanent-magnet pendulums underpin maglev trains, magnetic bearings, and magnetorheological dampers.",
    },
    {
      domain: "Education",
      description:
        "Standard nonlinear-dynamics demo in undergraduate physics; used to teach phase space, dissipation, and final-state sensitivity.",
    },
  ],
  godel: [
    {
      domain: "Foundations of mathematics",
      description:
        "Gödel ended Hilbert's programme of mechanising mathematics; it reshaped what mathematicians believe is provable in principle.",
    },
    {
      domain: "Computer science",
      description:
        "Tarski's undefinability of truth, Turing's halting problem and Rice's theorem are all direct descendants, used in every undergraduate logic and computability course.",
    },
    {
      domain: "Philosophy of mind",
      description:
        "Penrose's argument that human minds are not purely algorithmic (The Emperor's New Mind, 1989) leans heavily on Gödel (controversial but influential).",
    },
    {
      domain: "Verified software",
      description:
        "Modern proof assistants (Coq, Lean, Isabelle) confront Gödel's limits every day; their entire usefulness lies in formalising what is provable inside an explicit system.",
    },
  ],
  halting: [
    {
      domain: "Compilers & static analysis",
      description:
        "Modern static analysers (Coverity, Infer, Rust's borrow checker) have to give up perfect precision because non-trivial program properties are undecidable: direct halting-problem consequence (Rice's theorem).",
    },
    {
      domain: "Antivirus",
      description:
        "Why no antivirus catches every malware: perfectly detecting hostile programs would solve a variant of the halting problem.",
    },
    {
      domain: "Compute clouds",
      description:
        "Cloud autoscalers can never guarantee 'this user job will halt'; they enforce timeouts because deciding halting is impossible.",
    },
    {
      domain: "Education",
      description:
        "The canonical introduction to undecidability in every theory-of-computation course on Earth.",
    },
  ],
  pvsnp: [
    {
      domain: "Cryptography",
      description:
        "If P = NP, RSA, AES, all blockchain and TLS-protected traffic would be broken overnight: every modern digital secret depends on P ≠ NP being effectively true.",
    },
    {
      domain: "Optimisation",
      description:
        "Logistics (UPS routing), chip design (place-and-route), and machine learning hyperparameter search rely on NP-hard problems being attacked heuristically because exact solutions are intractable.",
    },
    {
      domain: "AI / SAT solvers",
      description:
        "Modern SAT/SMT solvers (Z3, MiniSat) routinely solve million-variable NP-hard instances thanks to clever heuristics, even though worst-case complexity is exponential.",
    },
    {
      domain: "Bioinformatics",
      description:
        "Protein folding, genome assembly and phylogenetic tree reconstruction are all NP-hard, driving the field to invent approximation algorithms and AI methods (AlphaFold).",
    },
    {
      domain: "Open prize",
      description:
        "One of seven Clay Millennium problems with a $1,000,000 prize for proof or disproof.",
    },
  ],
  rsa: [
    {
      domain: "TLS / HTTPS",
      description:
        "Every padlock icon in your browser involves either RSA or its elliptic-curve cousin (ECDSA) for the initial handshake, billions of times every second.",
    },
    {
      domain: "Digital signatures",
      description:
        "Apple's App Store, Google Play and Microsoft Update sign every release with RSA-style public-key cryptography; if forged, malware would spread freely.",
    },
    {
      domain: "Banking & blockchain",
      description:
        "SWIFT messages, debit-card chip transactions and most blockchain wallets rely on hard-factoring or hard-discrete-log assumptions equivalent to RSA.",
    },
    {
      domain: "Identity documents",
      description:
        "Modern passports (ICAO 9303) contain RSA-signed biometric data; border control verifies the signature against national CAs.",
    },
    {
      domain: "Post-quantum panic",
      description:
        "Shor's algorithm breaks RSA on a sufficiently large quantum computer; NIST is in the middle of standardising post-quantum replacements (Kyber, Dilithium).",
    },
  ],
  mobius: [
    {
      domain: "Industrial conveyor belts",
      description:
        "Möbius-strip drive belts wear evenly on both 'sides' (there is only one!), used in old printing presses, modern recording tape and some VHS tape systems.",
    },
    {
      domain: "Mechanical engineering",
      description:
        "Möbius gears and Möbius-shaped resistors have been patented to halve wear and inductance respectively.",
    },
    {
      domain: "Topology research",
      description:
        "The Möbius strip is the simplest non-orientable surface, entry point to a vast field that classifies all surfaces, used in cosmology and string theory.",
    },
    {
      domain: "Art & architecture",
      description:
        "Max Bill's Endless Ribbon, the recycling-symbol triangle, and architects from Mexico to Astana use Möbius topology for striking installations.",
    },
    {
      domain: "Chemistry",
      description:
        "Möbius aromatic molecules (Heilbronner 1964; first synthesised 2003) have a half-twist of π-electrons; they exhibit electronic properties no flat ring can.",
    },
  ],
  eulerchar: [
    {
      domain: "Computer graphics",
      description:
        "Mesh validation (Blender, Maya) checks V−E+F against expected χ to detect holes or duplicated geometry before 3D printing.",
    },
    {
      domain: "Topology of data",
      description:
        "Persistent homology pipelines use Euler characteristics to summarise the shape of high-dimensional point clouds, applied to genomics, sensor networks and cosmology.",
    },
    {
      domain: "Architecture",
      description:
        "Buckminster Fuller's geodesic domes (Epcot's Spaceship Earth, Montreal Biosphère) are designed so that V−E+F=2 forces exactly 12 pentagons among the hexagons.",
    },
    {
      domain: "Football design",
      description:
        "The classical truncated-icosahedron football has 12 pentagons + 20 hexagons; Euler's formula explains why exactly 12, no fewer.",
    },
    {
      domain: "Particle physics",
      description:
        "The Atiyah-Singer index theorem, foundational to modern gauge theory, generalises Euler's formula and connects topology to differential equations.",
    },
  ],
  konigsberg: [
    {
      domain: "Birth of graph theory",
      description:
        "Königsberg launched the entire field: graph theory now underlies Google's PageRank, social-network analysis, chip layout and route planning.",
    },
    {
      domain: "DNA sequencing",
      description:
        "Eulerian-path algorithms inspired by Königsberg are the workhorses behind modern genome assembly (Pevzner & Tang, 2001; used in spades, velvet, megahit).",
    },
    {
      domain: "Route optimisation",
      description:
        "Postal workers, garbage trucks and snowploughs solve the Chinese Postman Problem, a direct descendant of the Königsberg bridges.",
    },
    {
      domain: "Tourism",
      description:
        "Kaliningrad (modern Königsberg) markets the bridges; tourists try the walk even though only five of the original seven survived WWII.",
    },
  ],
  fourcolor: [
    {
      domain: "Map design",
      description:
        "Cartographers and GIS engineers actually use four-colouring algorithms for political maps, country atlases and weather visualisation.",
    },
    {
      domain: "Mobile networks",
      description:
        "Frequency allocation between cell towers maps to graph colouring; the four-colour theorem is the limit case for some planar layouts.",
    },
    {
      domain: "Scheduling",
      description:
        "University exam scheduling, conference rooms and sport-league fixtures are all graph-colouring problems; planar variants inherit the four-colour bound.",
    },
    {
      domain: "Computer-verified mathematics",
      description:
        "Together with the Kepler conjecture, the four-colour theorem was a milestone in computer-assisted proof: proof-assistant culture (Coq, Lean) trace their legitimacy back to it.",
    },
  ],
  smallworld: [
    {
      domain: "Social networks",
      description:
        "LinkedIn's '2nd-degree' connection feature, Twitter retweet cascades and Facebook's 'people you may know' all exploit small-world structure for relevance.",
    },
    {
      domain: "Epidemic models",
      description:
        "COVID-19 spread modelling, contact-tracing apps and vaccination strategy use small-world network models to predict outbreak dynamics.",
    },
    {
      domain: "Brain research",
      description:
        "fMRI studies show that the human connectome is a small-world network; small-world coefficient is now a standard biomarker in Alzheimer's and schizophrenia research.",
    },
    {
      domain: "Internet routing",
      description:
        "The Internet's autonomous-system graph has small-world properties; BGP and modern CDNs (Cloudflare, Fastly) exploit short hop distances.",
    },
    {
      domain: "Six Degrees of Kevin Bacon",
      description:
        "The 1994 movie game and the Bacon Number website are popular-culture artefacts of small-world theory; mathematicians compete for low Erdős numbers.",
    },
  ],
  backprop: [
    {
      domain: "Deep learning",
      description:
        "Every modern neural network (image classifier, language model, recommender) is trained by backpropagation. PyTorch and JAX implement it as their differentiation core (autograd).",
    },
    {
      domain: "Computer vision",
      description:
        "Convolutional networks for medical imaging, autonomous driving and biometric ID all use backprop to learn filter kernels directly from labelled data; gradients flow back through convolutions and pooling layers.",
    },
    {
      domain: "Language models",
      description:
        "GPT, Claude, Llama and every transformer are trained by backpropagating cross-entropy loss through trillions of parameters. The single algorithm that scales from one neuron to one trillion.",
    },
    {
      domain: "Robotics & control",
      description:
        "Policy-gradient methods in reinforcement learning use backprop to update neural controllers from reward signals; modern bipedal-walking and dexterous-manipulation robots all use it.",
    },
    {
      domain: "Inverse problems in science",
      description:
        "Physicists invert experiments by setting up the forward model in PyTorch/JAX and backpropagating through it, used in protein design (AlphaFold), differentiable rendering, and gradient-based experimental design.",
    },
  ],
  diffusion: [
    {
      domain: "Image generation",
      description:
        "Stable Diffusion, Midjourney, DALL·E 3 and Imagen are all latent-diffusion models. Type a prompt, the model walks Gaussian noise back to an image consistent with the text.",
    },
    {
      domain: "Video generation",
      description:
        "Sora, Veo and Runway extend the same diffusion math to three dimensions (height × width × time) so the denoiser learns space-time consistency along with appearance.",
    },
    {
      domain: "Drug & protein design",
      description:
        "RFdiffusion (Baker lab) and Chroma generate novel protein backbones by denoising 3D coordinates instead of pixels; published candidates have been synthesised and shown to fold.",
    },
    {
      domain: "Audio & speech",
      description:
        "AudioLDM, Riffusion and the speech-synthesis line ElevenLabs/Vall-E use 1D diffusion over waveforms or spectrograms to generate music and natural-sounding voices from text.",
    },
    {
      domain: "Physics & thermodynamics",
      description:
        "The forward process is literally Langevin dynamics: the noise schedule mirrors a system relaxing toward thermal equilibrium. Sohl-Dickstein's original 2015 paper was framed as non-equilibrium thermodynamics.",
    },
  ],
  riemann: [
    {
      domain: "Prime number theorem",
      description:
        "The error term in the count of primes below N is controlled by the zeros of ζ; the Riemann hypothesis is equivalent to the sharpest possible bound on how irregularly the primes are spaced.",
    },
    {
      domain: "Cryptography",
      description:
        "RSA, elliptic-curve crypto and integer-factorisation hardness all depend on assumptions about prime distribution; RH-equivalent statements feed into best-known bounds on cryptographic security.",
    },
    {
      domain: "Quantum chaos",
      description:
        "The statistics of zeta-zero spacings match the eigenvalue statistics of random Hermitian matrices, the same matrices that model heavy-nucleus energy levels. The Montgomery-Dyson conjecture (1972) is one of the most surprising links in mathematics.",
    },
    {
      domain: "Computer-verified numerics",
      description:
        "The first 10^13 non-trivial zeros have been computed to lie on the critical line (Xavier Gourdon, 2004 and later). No counterexample to RH has ever been found in any verification campaign.",
    },
    {
      domain: "Pop science & open-problem prestige",
      description:
        "Riemann is the most famous unsolved problem outside Fermat: a Clay Millennium Prize ($1M), recurring fictional appearances (A Beautiful Mind, The Music of the Primes), and a steady stream of disproofs that don't survive peer review.",
    },
  ],
  sat: [
    {
      domain: "Hardware & chip verification",
      description:
        "Before a chip is fabricated, equivalence and property checks are compiled into SAT/SMT instances; Intel, AMD and Apple run them millions of times a day. A missed bug on a multi-million-dollar mask set is catastrophic, so SAT-based bounded model checking is now standard EDA practice.",
    },
    {
      domain: "Software verification & program analysis",
      description:
        "Microsoft's Z3 (an SMT solver built on a SAT core) verifies device drivers, finds security bugs, and checks that compiler optimisations preserve meaning. SAT/SMT underpins symbolic execution and much of modern static analysis.",
    },
    {
      domain: "Planning, scheduling & configuration",
      description:
        "AI planners, timetabling, and product configurators (which car options are mutually compatible?) encode their constraints as Boolean clauses and hand them to a SAT solver, often faster than a bespoke algorithm.",
    },
    {
      domain: "Cryptanalysis",
      description:
        "Encoding a cipher's logic as a CNF formula lets a SAT solver search for keys or collisions; SAT attacks have analysed reduced-round versions of hash functions and stream ciphers.",
    },
  ],
};
