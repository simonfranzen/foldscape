import type { StoriesDict } from "./stories";

export const en: StoriesDict = {
  sectionLabels: {
    cathedral: "Cathedral",
    atelier: "Atelier",
    resonance: "Resonance",
    story: "Story",
    explorer: "Explorer",
    sandbox: "Sandbox",
    sound: "Sound",
  },
  pages: {
    mandelbrot: {
      pretitle: "Topic II · Chaos",
      title: "The Mandelbrot Set",
      tagline: "Square and add. Forever.",
      intro:
        "One of the most photographed objects in mathematics is the visualisation of an absurdly simple rule. Below: what the rule is, what we are actually looking at, and a button straight into the Explorer for when you want to fly.",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · The rule",
          title: "Pick a complex number, then iterate",
          body: "Choose any complex number c. Start a sequence at z₀ = 0 and keep applying zₙ₊₁ = zₙ² + c. That is the entire rule. We then ask one yes/no question: does the sequence stay bounded, or does it eventually escape to infinity? The set of values of c for which the sequence stays bounded: that is the Mandelbrot set. Everything else, including the famous picture, is just a colourful answer to that question.",
        },
        {
          pretitle: "Step two · Watching the orbit",
          title: "Three points, three fates",
          body: "It helps to actually watch the sequence. For a c deep inside the set, the orbit tightens around a small loop and never leaves. For a c just outside, the orbit drifts outward and then explodes within a handful of steps. For a c right on the boundary, the orbit dances forever, never settling and never escaping. The three animated panels below show those three regimes side by side.",
        },
        {
          pretitle: "Step three · Why the picture is infinite",
          title: "The boundary never simplifies",
          body: "Once you colour each c by how quickly its orbit escapes, the boundary lights up. The astonishing fact, proven by Tan Lei and others, is that the boundary is self-similar in a deep sense: wherever you zoom, you find new tiny copies of the whole shape, surrounded by filigree that never repeats. That is why the Explorer goes down to 10¹⁰ zoom: there is genuinely something new at every scale.",
        },
        {
          pretitle: "Step four · The fixed points",
          title: "Where the math is hiding",
          body: "Inside the big cardioid in the centre, the iteration converges to a single fixed point. Inside each round disc attached to it, the iteration converges to a 2-cycle, then a 4-cycle, then 8: the same period-doubling cascade as the logistic map. The Mandelbrot set is, in a precise sense, a map of where the logistic story is calm and where it goes chaotic. Two famous chaotic systems, one picture.",
        },
      ],
    },
    life: {
      pretitle: "Topic III · Computation",
      title: "Conway's Game of Life",
      tagline: "Four rules. Universes follow.",
      intro:
        "Martin Gardner introduced Conway's rules in his October 1970 Scientific American column. Two pages of magazine, four lines of rule, and a community of mathematicians has spent fifty years discovering what was already inside them. The Sandbox lets you draw and run any pattern. But first, the four rules in action.",
      ctaInteractive: "→ Open the Sandbox",
      sections: [
        {
          pretitle: "Step one · The rules",
          title: "Birth, survival, death, and nothing else",
          body: "The grid is infinite, every cell is either alive or dead, and every cell looks at its eight neighbours. If a dead cell finds exactly three living neighbours around it, it flips on; if a living cell already has two or three live neighbours, it carries over to the next step. Any other case (too few neighbours, too many neighbours, no neighbours) kills the cell. The four animated demos below show each rule firing on a five-by-five grid.",
        },
        {
          pretitle: "Step two · From rules to motion",
          title: "The Glider walks",
          body: "A pattern of five cells, the Glider, is the smallest moving thing in Life. Watch it step. After four generations it has returned to its original shape but shifted one cell diagonally. That is how movement works in a world with no concept of motion: a shape that, after a few applications of the rules, equals itself somewhere else.",
        },
        {
          pretitle: "Step three · From motion to computation",
          title: "Gliders carry information",
          body: "If a glider moves, it can be aimed. If it can be aimed, it can collide with other gliders. From collisions you can build AND, OR, NOT, and from those, every Boolean circuit. People have built Turing machines, Game of Life simulators, and entire programmable computers entirely out of carefully arranged gliders. The Sandbox holds the Gosper Glider Gun preset: a pattern that fires a glider every thirty generations, forever.",
        },
        {
          pretitle: "Step four · What this tells us",
          title: "Complexity does not need complex rules",
          body: "The deeper claim is philosophical. Life shows that elaborate structure (motion, replication, computation, even consciousness, if you believe the strong versions) can sit inside a rule small enough to write on a postcard. It is the same lesson NAND offers for logic and Rule 110 for cellular automata. A small primitive, applied with discipline, is enough.",
        },
      ],
    },
    nand: {
      pretitle: "Topic · Logic",
      title: "NAND Gate and Sheffer Stroke",
      tagline: "One gate is enough for all of digital logic.",
      intro:
        "The NAND gate is the simplest computer hardware you can hold in your head. The Builder lets you swap between gates and watch their NAND skeleton update in real time.",
      ctaInteractive: "→ Open the Builder",
      sections: [
        {
          pretitle: "Step one · The gate",
          title: "Four lines, settled in 1913",
          body: "Henry Sheffer's stroke (a ↑ b) is the negation of AND. It outputs 1 unless both inputs are 1. Sheffer's 1913 paper showed that this single operator (together with constants and variables) can express any proposition of classical Boolean logic. Charles Sanders Peirce had quietly recorded the dual fact for NOR (↓) in an unpublished manuscript some thirty years earlier; both NAND and NOR are functionally complete, and the two arrived at their results independently.",
        },
        {
          pretitle: "Step two · Building everything else",
          title: "Same stone, many shapes",
          body: "The trick is composition. Feed NAND's output back into another NAND, sometimes wiring a copy of an input to itself, and the four classical gates fall out almost immediately. NOT is one NAND. AND is two. OR is three. XOR is four. Every other Boolean expression can then be assembled from these.",
        },
        {
          pretitle: "Step three · Why chips care",
          title: "A sea of NANDs in silicon",
          body: "CMOS transistors implement NAND with four transistors, fewer than AND or OR. Because every Boolean expression reduces to NANDs, chip designers often synthesise an entire circuit in nothing else: a row of identical NAND cells, wired into adders, multiplexers, memory, eventually a CPU. Every modern computer is, physically, the Sheffer stroke iterated a few billion times.",
        },
        {
          pretitle: "Step four · The other side",
          title: "NAND won the chip, NOR won the Moon",
          body: "NOR (¬(a ∨ b)) is the other functionally complete single gate. The Apollo Guidance Computer that landed humans on the Moon was built entirely from NOR gates. NAND won the consumer-chip race; NOR won the Moon. Two ways to build a universe: pick a side.",
        },
      ],
    },
    iota: {
      pretitle: "Topic · Computation",
      title: "The Iota Combinator",
      tagline: "One symbol, Turing-complete.",
      intro:
        "Iota is the simplest known one-combinator basis: a single rewrite rule from which every computable function follows. The Reducer reads any SKI or Iota expression and rewrites it, step by step, to its normal form.",
      ctaInteractive: "→ Open the Reducer",
      sections: [
        {
          pretitle: "Step one · Combinatory logic",
          title: "Two letters that compute everything",
          body: "In the 1920s Moses Schönfinkel and Haskell Curry showed that all of computation could be built from two tiny rules. Call them S and K. They take other things as input and rearrange them, no variables required. Together they form the SKI combinator calculus, which is provably as powerful as any lambda calculus, any programming language, any Turing machine.",
        },
        {
          pretitle: "Step two · One symbol",
          title: "Chris Barker's Iota",
          body: "In 2001 Chris Barker found a single combinator that contains both S and K. He called it Iota (ι, ℩) and defined it as ι x = x S K. From that single line, both S and K can be re-derived. Apply Iota to Iota in a specific pattern, and S falls out. A different pattern gives K. With nothing but the symbol ι and parentheses, any computable function can be expressed.",
        },
        {
          pretitle: "Step three · The shape of a proof",
          title: "Universality in a single symbol",
          body: "The argument is short. Iota's definition gives x S K when applied to x. Choose x cleverly (Iota again, applied to Iota, applied to Iota) and the unfolding strips off layers until just K remains. Choose another pattern, and only S remains. Since S and K together are Turing-complete (Schönfinkel, 1924), and Iota produces both, Iota alone must be too.",
        },
        {
          pretitle: "Step four · Why it matters",
          title: "A philosophical receipt",
          body: "Iota does not produce fast or readable programs; it produces existence proofs. Any algorithm that could be written in any language can be encoded as an Iota expression. The Reducer in the next room lets you type an expression and watch it rewrite, step by step, to its normal form (when one exists). It is computation at its most stripped down: a single symbol, a single rule, the whole of mathematics.",
        },
      ],
    },
    rule110: {
      pretitle: "Topic · Computation",
      title: "Rule 110",
      tagline: "An eight-bit rule, provably universal.",
      intro:
        "One byte of rule, applied to a row of bits, is enough to encode any computation. The Simulator lets you change rule, seed and speed live.",
      ctaInteractive: "→ Open the Simulator",
      sections: [
        {
          pretitle: "Step one · The setup",
          title: "A row of cells, one rule, repeat",
          body: "An elementary cellular automaton runs on a row of cells, each of which is black or white. The next generation is drawn underneath: each cell looks at itself and its two immediate neighbours (three cells) and decides its colour by a fixed rule. Eight possible neighbourhood patterns; for each, a single bit answer. Eight bits = one byte = one of 256 possible rules. Stephen Wolfram numbered them 0 to 255 in binary.",
        },
        {
          pretitle: "Step two · Reading rule 110",
          title: "Eight patterns, one byte",
          body: "Write the eight three-cell patterns in descending binary order: 111, 110, 101, …, 000. Below each pattern, write the next-generation value for the middle cell. Read the row of answers as a single binary number: for rule 110 it spells 01101110, which is 110 in decimal. The rule is just that byte.",
        },
        {
          pretitle: "Step three · One pixel grows a universe",
          title: "Start from a single dot",
          body: "Seed the top row with a single black cell, everything else white. Apply the rule; draw the next generation below. Repeat for a few hundred rows. With rule 110 the result is neither the boring all-black/all-white of rules like 0 or 255, nor the simple Sierpiński of rule 90: it is a permanent moving traffic of triangular gliders against a striped background, layered into something that genuinely never settles.",
        },
        {
          pretitle: "Step four · The Cook proof",
          title: "It is, provably, a computer",
          body: "In the late 1990s Matthew Cook showed how to arrange specific glider patterns in rule 110 so that their collisions act as logic gates, and then how to assemble a working cyclic tag system, which is itself Turing-complete. The proof is intricate, but the consequence is clean: this eight-bit rule, applied to a row of bits, is universal. Whatever computation you can do, you can do it in rule 110.",
        },
      ],
    },
    logistic: {
      pretitle: "Topic · Chaos",
      title: "The Logistic Map",
      tagline: "An innocent formula where order tips into chaos.",
      intro:
        "A pocket-sized model for next year's population that, with one knob turned, becomes the most studied piece of chaos in mathematics. The Explorer lets you turn that knob in real time.",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · The formula",
          title: "A formula for tomorrow's population",
          body: "The 1845 logistic equation of Pierre-François Verhulst, sampled at discrete time, gives the map xₙ₊₁ = r · xₙ · (1 − xₙ). Read x as a fraction of carrying capacity between 0 and 1; r as the growth rate. The term (1 − x) is the brake: too many individuals starve the next generation. With 0 ≤ r ≤ 4 the iteration stays bounded.",
        },
        {
          pretitle: "Step two · From peace to chaos",
          title: "Doubling, doubling, gone",
          body: "For r below 1 every population dies out. From 1 up to 3 it settles to a single fixed point, a steady population. At r = 3 the fixed point loses stability and splits into a 2-cycle: this year up, next year down. At r ≈ 3.449 the 2-cycle becomes a 4-cycle, at r ≈ 3.544 an 8-cycle, and the doublings pile up faster and faster until r ≈ 3.56995, where the system finally falls into chaos.",
        },
        {
          pretitle: "Step three · Feigenbaum's universal constant",
          title: "A number that travels between systems",
          body: "Measure the ratio between the lengths of two successive doubling intervals. The number that comes out is δ ≈ 4.66920…, Mitchell Feigenbaum's constant. The astonishing fact is that the same constant appears in completely unrelated systems: the Hénon map, the Duffing oscillator, even experimental fluid convection. Period-doubling is a universal route to chaos, and δ is its fingerprint.",
        },
        {
          pretitle: "Step four · Islands of order",
          title: "Where calm hides inside the chaos",
          body: "Inside the chaotic regime the system suddenly settles back into a stable 3-cycle at r ≈ 1 + √8 ≈ 3.8284. From there it doubles again (period 6, 12, 24) and re-enters chaos. The Li-Yorke theorem makes the punchline rigorous: 'period three implies chaos.' Robert May's 1976 paper, 'Simple mathematical models with very complicated dynamics', put the whole story in front of biologists. It hasn't left since.",
        },
      ],
    },
    lorenz: {
      pretitle: "Topic · Chaos",
      title: "The Lorenz Attractor",
      tagline: "Three lines of code, one butterfly.",
      intro:
        "A toy model of the atmosphere that accidentally invented chaos theory. The Explorer integrates the equations live and lets you watch the trajectory refuse to repeat.",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · A toy atmosphere",
          title: "Lorenz, 1963",
          body: "Edward Lorenz, MIT meteorologist, was trying to simulate convection: air heated from below, cooled from above. Margaret Hamilton had programmed the earlier weather runs; Ellen Fetter ran the computations behind the three-equation model. He cut the problem down to three variables and three equations. The 1963 paper, 'Deterministic Nonperiodic Flow', argued that even this drastic simplification could behave unpredictably. The paper went largely unread for a decade.",
        },
        {
          pretitle: "Step two · The three equations",
          title: "Three coupled lines",
          body: "dx/dt = σ(y − x). dy/dt = x(ρ − z) − y. dz/dt = xy − βz. σ is the Prandtl number, ρ the Rayleigh number, β the geometric aspect ratio. The famous chaotic values are σ = 10, ρ = 28, β = 8/3, fixed by Lorenz himself. Change ρ and the system runs through a long catalogue of behaviours (fixed points, periodic orbits, transient chaos) before it reaches the canonical butterfly.",
        },
        {
          pretitle: "Step three · The butterfly",
          title: "An attractor in 3D",
          body: "Integrate forward in time and the trajectory loops around two unstable equilibria, jumping between them in a sequence that never repeats. The shape, in three dimensions, looks like a butterfly's wings, hence the name. The attractor is not a curve nor a surface; its Hausdorff dimension is about 2.06. It is a strange attractor: dense in itself, never closed, fractal at every scale.",
        },
        {
          pretitle: "Step four · Sensitive dependence",
          title: "Why weather forecasts have a horizon",
          body: "Take two starting points that differ by one part in a hundred thousand. After a short time the two trajectories are completely uncorrelated. Lorenz formalised this as sensitive dependence on initial conditions; the leading Lyapunov exponent is positive. In a 1972 lecture he asked whether 'a butterfly flapping its wings in Brazil might set off a tornado in Texas', and gave the metaphor that defined the field. The reason weather forecasts decay after about two weeks is the same exponent, in the real atmosphere.",
        },
      ],
    },
    fourier: {
      pretitle: "Topic · Analysis",
      title: "The Fourier Transform",
      tagline: "Every signal is a sum of sine waves.",
      intro:
        "One of the deepest single facts in mathematics, and the silent engine of MP3, JPEG, Wi-Fi and MRI. The Explorer lets you add harmonics one at a time and watch a square wave appear out of pure sines.",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · Fourier's claim",
          title: "Heat conduction, 1822",
          body: "Joseph Fourier published his 'Analytical Theory of Heat' in 1822. To solve the heat equation he made an outrageous-sounding claim: any function, continuous or jumpy, can be written as a sum of pure sines and cosines. The mathematicians of his day didn't believe him. It took half a century of refinement (Dirichlet, Riemann, Lebesgue) for the claim to settle into a theorem.",
        },
        {
          pretitle: "Step two · The recipe",
          title: "Sum of pure tones",
          body: "For a periodic function: a Fourier series, a sum over discrete frequencies. For an arbitrary integrable function: a Fourier transform f̂(ξ) = ∫ f(t) e^(−2πi ξ t) dt, a continuous spectrum. Both say the same thing in different ways: a signal in time, however complicated, decomposes into pure oscillations. A chord becomes its notes. A photograph becomes its stripes.",
        },
        {
          pretitle: "Step three · Why your phone works",
          title: "Hidden inside MP3, JPEG, MRI, Wi-Fi",
          body: "Identify which frequencies matter; throw the others away; compress. MP3 keeps the audible bands and discards what the ear cannot hear. JPEG splits an image into 8×8 blocks and keeps the dominant spatial frequencies. MRI scanners physically measure frequency-space samples and inverse-Fourier-transform back to anatomy. Wi-Fi and 5G use OFDM, packing data onto thousands of carrier frequencies in parallel. The Cooley-Tukey FFT (1965) made all of this fast enough to be practical.",
        },
        {
          pretitle: "Step four · The uncertainty trade",
          title: "Sharper in time, blurrier in frequency",
          body: "Squeeze a signal into a narrow time window and its Fourier transform necessarily smears across many frequencies, and vice versa. This is not engineering; it is mathematics. The Gaussian function sits at the trade-off's optimum: it is its own Fourier transform. The same inequality, in physics, becomes Heisenberg's uncertainty principle. Time and frequency are dual coordinates; you cannot sharpen both at once.",
        },
      ],
    },
    godel: {
      pretitle: "Topic · Paradox",
      title: "Gödel's Incompleteness",
      tagline: "Mathematics will never be complete.",
      intro:
        "Kurt Gödel, Vienna, 1931. In any consistent formal system rich enough to express arithmetic, there are true statements the system itself cannot prove. The Explorer walks you through Gödel numbering and the construction of the self-referential sentence G that says, in arithmetic, «I am not provable».",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · Hilbert's dream",
          title: "Mechanise all of mathematics",
          body: "Early twentieth century. Whitehead and Russell's Principia Mathematica (1910-1913) tried to derive every theorem of arithmetic from a single tower of logical axioms. David Hilbert, in his 1900 Paris programme and then his 1920s formalist push, asked for a finite, mechanical system from which every true statement could be proved, and whose consistency could be proved from inside. A complete, consistent, decidable formal mathematics. Anyone with paper and patience could, in principle, settle every mathematical question. That was the dream.",
        },
        {
          pretitle: "Step two · Gödel numbering",
          title: "Arithmetic that talks about itself",
          body: "Gödel's first move was a coding trick. Assign each symbol of the formal language a number: ¬ → 1, ∨ → 2, ∀ → 3, =, +, ·, parentheses, variables, and so on. Then encode a whole formula (s₁, s₂, …, sₖ) as the single natural number 2^s₁ · 3^s₂ · 5^s₃ · … using consecutive primes. By the uniqueness of prime factorisation the encoding is reversible. Proofs (sequences of formulas) get numbers too. Suddenly properties like «x is a proof of y» become arithmetic predicates Prov(x, y) that the formal system can express about its own statements.",
        },
        {
          pretitle: "Step three · The diagonal trick",
          title: "G says: «G is not provable»",
          body: "Using the diagonal lemma (descended directly from Cantor's 1891 diagonal argument) Gödel constructed a sentence G whose Gödel number is ⌜G⌝, and which is arithmetically equivalent to ¬∃x Prov(x, ⌜G⌝): «no number x is a proof of the formula with Gödel number ⌜G⌝». In plain language: G says «I am not provable in this system». Now the squeeze. If G is provable, the system proves a false statement and is inconsistent. If G is unprovable, then what G claims is exactly true, but the system cannot prove it. Either way Hilbert's dream of a complete consistent arithmetic collapses. The Second Incompleteness Theorem follows almost immediately: such a system cannot prove its own consistency, for if it could, it would also prove G, contradicting the First.",
        },
        {
          pretitle: "Step four · Where it spread",
          title: "Tarski, Turing, Church, and every proof assistant since",
          body: "The same diagonal trick keeps reappearing. Alfred Tarski (1933) proved that truth in arithmetic is not definable inside arithmetic: undefinability of truth. Alan Turing (1936) showed the halting problem is undecidable by diagonalising over Turing machines. Alonzo Church (1936) proved that first-order logic itself is undecidable. Each result is, structurally, a cousin of Gödel's: a system rich enough to describe itself contains a question it cannot answer about itself. Modern proof assistants (Coq, Lean, Isabelle, HOL) operate under Gödel's bounds: they can mechanise an enormous amount of mathematics, but they cannot prove their own consistency, and there are concrete number-theoretic statements (Goodstein's theorem, Paris-Harrington) that are true and provably unprovable in Peano arithmetic. The dream is gone; the building is bigger than ever.",
        },
      ],
    },
    halting: {
      pretitle: "Topic · Computation",
      title: "The Halting Problem",
      tagline: "No program can predict every other program.",
      intro:
        "Alan Turing, 1936. Given a program P and an input x, can we always decide whether P halts on x? Turing said no, and proved it with a self-referential diagonal trick that no machine can dodge. The Explorer runs a handful of toy programs on a small tape so you can watch some terminate, others run forever, and one program, the diagonal D, twist itself into the contradiction Turing wrote down.",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · The question",
          title: "Does P halt on x?",
          body: "Given the source code of a program P and an input x, decide whether P eventually finishes or whether it runs forever. It sounds like something a clever enough analyser should always be able to determine: programs are finite strings of symbols, after all, and a computer can simulate them. David Hilbert, in his Entscheidungsproblem of 1928, asked for exactly such a universal decision procedure. By the mid-1930s Alonzo Church (via the λ-calculus) and Alan Turing (via what we now call Turing machines) were closing in on the same answer from opposite directions.",
        },
        {
          pretitle: "Step two · Turing's contradiction",
          title: "Assume halts(P, x), then build D",
          body: "Suppose, for contradiction, there exists a total computable function halts(P, x) that returns ⊤ when P halts on input x and ⊥ otherwise. Then we can write a new program D(P): compute halts(P, P); if it returns ⊤, loop forever; if it returns ⊥, halt immediately. D is allowed: every step of it is computable by assumption. Now ask: what does halts(D, D) return? If halts(D, D) = ⊤, then by the definition of D the program D loops on input D, so D does not halt on D, contradicting ⊤. If halts(D, D) = ⊥, then D halts on D, contradicting ⊥. Either answer breaks the definition, so no such halts can exist. (Turing 1936, ‘On Computable Numbers, with an Application to the Entscheidungsproblem’.)",
        },
        {
          pretitle: "Step three · Diagonalisation in disguise",
          title: "Cantor, Gödel, Turing: the same move",
          body: "The same trick powers Cantor's diagonal (build a real that disagrees with the n-th listed real in the n-th digit), Gödel's first incompleteness theorem (build a sentence that says ‘I am not provable’), and Turing's halting argument (build a program that does the opposite of what the decider says). Each construction lays the candidates out in a list and reads down the diagonal to forge an object the list cannot contain. The halting problem was the first concrete decision problem to be proved undecidable, the moment the limits of computation became a theorem.",
        },
        {
          pretitle: "Step four · Why it matters today",
          title: "Rice's theorem and the practical fallout",
          body: "Rice's theorem (Henry Gordon Rice, 1953) generalises Turing: any non-trivial semantic property of programs (‘does it ever return zero?’, ‘does it leak memory?’, ‘is it malicious?’) is undecidable. Static analysers must therefore approximate: they over-report (false positives) or under-report (missed bugs), never both clean and complete. Compilers time out when optimising, refusing to inline beyond a heuristic. Antivirus engines can never catch all malware in general. Cloud autoscalers cannot promise that a submitted job will halt; they cap CPU time instead. The halting problem is not a curiosity; it is the wall that every program-about-programs eventually hits.",
        },
      ],
    },
    pvsnp: {
      pretitle: "Topic · Computation",
      title: "P vs NP",
      tagline: "The biggest open question in computer science.",
      intro:
        "Some problems are easy to solve. Others are easy to check once somebody hands you the answer. P vs NP asks whether those two classes are secretly the same, and a yes would shatter modern cryptography. The Explorer is a small 3-SAT solver that lets you watch why verification is trivial but search is brutal: drop in a formula, then follow DPLL down the backtracking tree as it tries assignments and prunes whole branches with a single contradiction.",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · Two classes of problems",
          title: "Solvable quickly vs verifiable quickly",
          body: "P is the class of decision problems a deterministic machine can solve in polynomial time: multiply two numbers, sort a list, check whether a graph is connected. NP is the class where, given a candidate solution, a polynomial-time machine can verify the answer is correct. The two are not obviously the same. Sudoku is the textbook example: filling in a 9×9 grid is genuinely hard, but if a friend hands you a completed grid you can confirm every row, column and box in a single linear sweep. The hard part is finding the solution; the easy part is checking it.",
        },
        {
          pretitle: "Step two · NP-completeness",
          title: "Cook 1971, Karp 1972, Levin independently",
          body: "In 1971 Stephen Cook proved the Cook-Levin theorem: every problem in NP reduces in polynomial time to Boolean satisfiability (SAT). Leonid Levin published the same result independently in the Soviet Union. A year later Richard Karp showed 21 classical problems (3-SAT, Hamiltonian Path, Clique, Subset Sum, the Travelling Salesman decision version) are all polynomial-time inter-reducible. Today the list runs into thousands: Sudoku N×N, Tetris, generalised Minesweeper, even protein folding lattice models all belong to the same equivalence class. Solve one efficiently and you have solved them all. Cook-Karp-Levin reductions turned a question about one problem into a question about every interesting search problem at once.",
        },
        {
          pretitle: "Step three · What if P = NP?",
          title: "Cryptography falls, biology bends, the universe gets boring",
          body: "A polynomial-time algorithm for 3-SAT would compose with Karp reductions to crack RSA (factoring becomes feasible), break elliptic-curve cryptography, decrypt every TLS session ever recorded, and forge every digital signature. Protein folding would collapse into a polynomial-time look-up. Optimal scheduling, optimal compiler register allocation, optimal route planning (all the NP-hard problems engineers currently approximate) would have exact polynomial solutions. Most computer scientists bet against: Scott Aaronson's poll of the field puts >80% on P ≠ NP. But neither a proof nor a refutation exists. The class containment we do know is P ⊆ NP ⊆ PSPACE ⊆ EXP, with P ⊊ EXP proved by the time hierarchy theorem, so at least one of those containments is strict, but nobody knows which.",
        },
        {
          pretitle: "Step four · The $1 million prize",
          title: "Clay Millennium Problem, 2000",
          body: "The Clay Mathematics Institute named P vs NP one of the seven Millennium Prize Problems in May 2000, with a $1 000 000 award for a correct resolution either way. It is the only one of the seven that touches everyday technology directly. Dozens of false proofs are circulated every year; Vinay Deolalikar's 2010 announcement was the most prominent recent attempt and unravelled within weeks. The community-wide expectation is that the answer is P ≠ NP. The unsolved question is not what the answer is, but why, and which fragment of mathematics will turn out to contain the right lower-bound technique. Forty-plus years of barriers (relativisation, natural proofs, algebrisation) say it will not come from any method we currently know.",
        },
      ],
    },
    rsa: {
      pretitle: "Topic · Computation",
      title: "RSA & One-Way Functions",
      tagline: "Multiplying is easy. Factoring is impossible.",
      intro:
        "Rivest, Shamir and Adleman, 1977: the first published public-key cryptosystem and still, almost half a century later, the one securing most of the working internet. The Explorer walks through a complete RSA key-generation, encryption, and decryption on small numbers so you can see every step: choose primes, derive the public and private exponents, then encrypt a message and watch the same maths peel it back open.",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · The asymmetry",
          title: "One-way functions: easy forward, hard back",
          body: "Multiplying two huge primes p and q is fast: a few milliseconds on a phone. Recovering p and q from their product n = p · q is not: the best classical algorithm known (the general number field sieve) runs in sub-exponential but super-polynomial time, and a 2048-bit n is comfortably out of reach for every machine ever built. This one-way property (cheap forward, ruinously expensive backward) is the foundation of public-key cryptography. RSA dresses the asymmetry up so that a public key can be handed to anyone and only the holder of the matching private key can read what was written back.",
        },
        {
          pretitle: "Step two · Key generation",
          title: "Pick e, derive d via extended Euclid",
          body: "Compute φ(n) = (p − 1)(q − 1), Euler's totient, the count of integers in [1, n] coprime to n. Pick a small public exponent e coprime to φ(n); 65537 is the canonical choice because it's prime, has only two bits set, and survives every known low-exponent attack. Then compute the private exponent d = e⁻¹ mod φ(n) using the extended Euclidean algorithm: it returns Bézout coefficients (x, y) with e·x + φ(n)·y = 1, and reducing x mod φ(n) gives d. The public key is the pair (n, e); the private key is (n, d). Throw p and q away once d is in hand.",
        },
        {
          pretitle: "Step three · Encrypt and decrypt",
          title: "c = m^e mod n,   m = c^d mod n",
          body: "Treat the plaintext m as an integer in [0, n). The ciphertext is c = m^e mod n; decryption is m = c^d mod n. The reason it works comes straight from Euler and Fermat: because ed ≡ 1 mod φ(n), we have m^(ed) = m^(1 + kφ(n)) ≡ m mod n for every m coprime to n (Euler's theorem), and a short argument with the Chinese remainder theorem extends the identity to every m in [0, n). Square-and-multiply turns the giant exponents into a few thousand modular multiplications: fast in practice, mathematically exact.",
        },
        {
          pretitle: "Step four · Where it stands today",
          title: "From TLS to the post-quantum migration",
          body: "RSA is the maths under every TLS handshake your browser still negotiates with an RSA certificate, under SSH host keys, under the code-signing chains that authenticate apps from Apple and Google, under electronic passports and the early generations of blockchain. But in 1994 Peter Shor wrote down a quantum algorithm that factors integers in polynomial time; given a sufficiently large fault-tolerant quantum computer, RSA breaks. None exists yet, but the timeline is uncertain enough that NIST has standardised post-quantum replacements (CRYSTALS-Kyber for key exchange in 2024, CRYSTALS-Dilithium for signatures) and the global migration is already under way.",
        },
      ],
    },
    mobius: {
      pretitle: "Topic · Geometry",
      title: "Möbius Strip & Klein Bottle",
      tagline: "Surfaces with only one side.",
      intro:
        "Take a paper strip, give it half a twist, glue the ends together, and you have a surface with one side and one edge. The Explorer renders a rotating 3-D Möbius strip you can slice along different ratios to see what falls out: cut down the middle and it stays in one piece; cut along the third and you get two interlocked rings. A button flips to the Klein bottle, the closed analogue that needs four dimensions to live without crossing itself.",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · The half-twist",
          title: "Glue the ends with a flip",
          body: "Take a rectangular paper strip. Give one end a half-twist (180°) before gluing it to the other. The result has one edge and one side. Walk along it with a pen and you cover what looks like both 'sides' without ever crossing the boundary; trace the rim and you return to where you started after going around twice. Discovered independently by August Ferdinand Möbius and Johann Benedict Listing in 1858, the first non-orientable surface ever explicitly written down. Its Euler characteristic is χ = 0.",
        },
        {
          pretitle: "Step two · Cutting surprises",
          title: "What scissors reveal about topology",
          body: "Cut the Möbius strip down the middle. It does not fall apart: you get one longer strip with two full twists (four half-twists), and crucially that strip is two-sided again. Cut a Möbius strip a third of the way in from one edge, keeping the cut parallel to the edge all the way around, and the scissors travel twice around before closing the loop: out come two interlocked rings, a narrower fresh Möbius strip (still with one half-twist) and a longer two-sided ring with two half-twists (no longer a Möbius strip at all), the two linked through each other. Topology is full of these surprises: the global twist hidden by local flatness.",
        },
        {
          pretitle: "Step three · The Klein bottle",
          title: "Felix Klein, 1882",
          body: "Now take a tube and glue one end to the other after threading it through the wall of the tube, matching the circles with opposite orientation. In four-dimensional space this is a perfectly smooth, closed, non-orientable surface: no boundary, no inside, no outside. Felix Klein described it in 1882. In three dimensions the threading forces the tube to pass through itself, so every glass Klein bottle you have ever seen is an immersion, not a true embedding. Glue two Möbius strips along their single edges and the result is exactly a Klein bottle.",
        },
        {
          pretitle: "Step four · Where they live",
          title: "From belt drives to chemistry",
          body: "Möbius strips show up as conveyor and printer belts (the wear distributes over the entire surface, doubling lifetime), as Max Bill's Endless Ribbon sculptures, as Möbius resistors that cancel their own self-inductance, as superconducting microwave Möbius waveguides, and, since 2003, as Möbius aromatic molecules synthesised by Rainer Herges. The familiar recycling triangle is, strictly, a Möbius strip with three half-twists, still one-sided, but more twisted than the classical single-half-twist band. Above all, the Möbius strip and the Klein bottle are the entry points to the classification of surfaces, the theorem that every closed surface is determined up to homeomorphism by genus, orientability and a single integer χ.",
        },
      ],
    },
    eulerchar: {
      pretitle: "Topic · Geometry",
      title: "Euler Characteristic",
      tagline: "V − E + F = 2, no matter the shape.",
      intro:
        "Descartes wrote it down in 1639 and Euler rediscovered it a century later: count the vertices, edges and faces of any convex polyhedron and V − E + F always equals 2. The Explorer cycles through the Platonic and Archimedean solids and tallies V, E, F live: you watch the formula hold across cube, dodecahedron and soccer ball. Then bend the surface around a doughnut and watch the constant change.",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · Count vertices, edges, faces",
          title: "The constant that refuses to budge",
          body: "Take a cube: 8 vertices, 12 edges, 6 faces. Subtract and add: 8 − 12 + 6 = 2. Try a tetrahedron: 4 − 6 + 4 = 2. The soccer ball (a truncated icosahedron, twelve pentagons and twenty hexagons stitched along their edges) has 60 vertices, 90 edges, 32 faces, and 60 − 90 + 32 = 2 again. Cycle through every Platonic and Archimedean solid the Greeks ever drew, and the answer is the same. The constant is not a coincidence.",
        },
        {
          pretitle: "Step two · Topology, not geometry",
          title: "Squeeze the cube into a sphere",
          body: "Inflate the cube until it bulges into a perfect sphere. The corners round off, the straight edges curve, the flat faces puff outwards: V − E + F is still 2. The same is true if you crush it into a pancake, twist it into an egg, or pull it into any shape you like, as long as you do not tear, glue or punch a hole. The number depends only on the topology. χ = 2 for any shape topologically equivalent to a sphere: for the surface of every convex polyhedron, every smooth ovoid, every potato.",
        },
        {
          pretitle: "Step three · Holes lower it",
          title: "Each handle costs you two",
          body: "Now wrap the surface around a doughnut. Triangulate the torus any way you like: V − E + F drops to 0. A double torus, two doughnuts glued side by side, gives χ = −2. The rule is χ = 2 − 2g, where g is the number of holes (the genus). Each handle you sew on costs you 2. The Euler characteristic measures topology in a single integer: it tells you how many holes a closed surface has, no matter how it is drawn or stretched.",
        },
        {
          pretitle: "Step four · Why it matters",
          title: "From soccer balls to the Fields Medal",
          body: "Buckyball chemistry is forced by χ: every fullerene cage built from pentagons and hexagons must contain exactly 12 pentagons, because the Euler characteristic of a sphere is 2. Buckminster Fuller's geodesic domes follow the same rule. 3D-printing slicers use V − E + F to validate that a mesh is closed and printable. Gauss-Bonnet relates the total curvature of a smooth surface to 2π·χ, tying geometry to topology in a single equation. The Atiyah-Singer index theorem (Fields Medal 1966) is the modern descendant of the same idea, and Lakatos's Proofs and Refutations traces the two centuries of edge cases that almost broke V − E + F = 2 and then strengthened it.",
        },
      ],
    },
    konigsberg: {
      pretitle: "Topic · Analysis",
      title: "The Königsberg Bridges",
      tagline: "Seven bridges, one impossible walk.",
      intro:
        "Could you walk through Königsberg, cross every bridge exactly once, and end up where you started? The Explorer lets you try the walk yourself, watch the parity argument live as you cross each bridge, and add or remove bridges to make the walk possible.",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · The puzzle",
          title: "A walk no one could find",
          body: "Königsberg straddled the Pregel river with two islands and two riverbanks, four land masses in total, connected by seven bridges. The townspeople asked a Sunday-stroll question: could you take a walk through the city that crossed every bridge exactly once and ended where you started? Everyone tried. Everyone failed. Nobody could prove it was impossible.",
        },
        {
          pretitle: "Step two · Euler's reduction",
          title: "Geometry becomes topology",
          body: "In 1736 Leonhard Euler did something nobody had done before. He ignored distances. He ignored angles. He ignored which bridge was upstream of which. He drew the four land masses as four dots and the seven bridges as seven edges. The map became a graph. The problem of position (geometria situs) was born, and with it both graph theory and topology.",
        },
        {
          pretitle: "Step three · The parity argument",
          title: "Every land mass needs an even count",
          body: "Every time you enter a land mass, you use one bridge; when you leave, you use another. So each land mass needs an even number of bridges incident to it, except, possibly, the start and the end of the walk. Königsberg had four land masses, all with an odd number of bridges. Four odd-degree vertices is two too many. Impossible.",
        },
        {
          pretitle: "Step four · The birth of graph theory",
          title: "From a Sunday stroll to the modern world",
          body: "The same parity argument now powers GPS routing, the Chinese Postman Problem (used to optimise routes for snowploughs, garbage trucks and postal workers), and DNA assembly: every modern genome assembler walks an Eulerian path through a de Bruijn graph. WWII destroyed two of Königsberg's bridges; only five of the original seven remain. The current graph has exactly two odd-degree vertices, so today the walk is finally possible, though Euler is no longer there to take it.",
        },
      ],
    },
    fourcolor: {
      pretitle: "Topic · Analysis",
      title: "The Four Colour Theorem",
      tagline: "Every flat map needs at most four colours.",
      intro:
        "Any map drawn on the plane can be coloured with at most four colours so that no two regions sharing a border get the same colour. The Explorer lets you build maps and watch a backtracking colouring algorithm assign at most four colours, region by region, with the smallest valid choice each time.",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · The conjecture",
          title: "Francis Guthrie, 1852",
          body: "While colouring a map of the counties of England, the young Francis Guthrie noticed that four colours always seemed to suffice. He asked his brother Frederick, who asked their teacher Augustus De Morgan, who asked everyone. The conjecture looked harmless, and stumped mathematicians for 124 years. Several published proofs (Kempe 1879, Tait 1880) turned out to contain subtle gaps that nobody spotted for over a decade.",
        },
        {
          pretitle: "Step two · Why three is not enough, five is too many",
          title: "Four is the sharp bound",
          body: "Three colours are demonstrably not enough: four mutually adjacent regions can already be drawn in the plane (think of three countries meeting at a corner with a fourth surrounding them). The five-colour theorem, due to Heawood in 1890, is provable in a page using Euler's formula V − E + F = 2 and a careful degree argument. Closing the gap from five down to four is what took another eighty-six years.",
        },
        {
          pretitle: "Step three · The Appel-Haken proof, 1976",
          title: "The first theorem proven by computer",
          body: 'Kenneth Appel and Wolfgang Haken at the University of Illinois reduced the problem to a finite list of 1834 "unavoidable configurations", and then showed each one is reducible. Their proof ran on an IBM 370 for around 1200 hours. Many mathematicians refused to accept it: a proof a human cannot read in its entirety, they argued, is not a proof. The University of Illinois mathematics department\'s outgoing mail was franked with "Four Colors Suffice" for years.',
        },
        {
          pretitle: "Step four · Where it stands",
          title: "Robertson-Sanders-Seymour-Thomas, Gonthier, and beyond",
          body: "In 1996 Robertson, Sanders, Seymour and Thomas simplified the proof to 633 configurations and a cleaner discharging argument. In 2005 Georges Gonthier mechanised the entire proof inside the Coq proof assistant: every logical step, including the case analysis, machine-verified end to end. The theorem now powers frequency assignment in cellular networks, register allocation in compilers, and scheduling and timetabling problems wherever conflicts form a planar graph.",
        },
      ],
    },
    smallworld: {
      pretitle: "Topic · Analysis",
      title: "Six Degrees & Small Worlds",
      tagline: "Any two people, six handshakes apart.",
      intro:
        "Stanley Milgram sent letters to strangers and found that, on average, six forwards got them across America. Forty years later Watts and Strogatz showed why: a sprinkle of random shortcuts on an otherwise regular network collapses the average path length without touching local clustering. The Explorer lets you tune the Watts-Strogatz rewiring probability p and watch the average path length L collapse in real time.",
      ctaInteractive: "→ Open the Explorer",
      sections: [
        {
          pretitle: "Step one · The letter experiment",
          title: "Milgram, 1967",
          body: "Stanley Milgram, then at Harvard, sent letters to random people in Omaha and Wichita and asked them to forward the letter, hand to hand, to a target stockbroker in Boston, but only via someone they knew personally on a first-name basis. Most letters never made it. The ones that did averaged about six links from sender to target. The pop-culture phrase «six degrees of separation» was born. The shortcut: society has hubs, and the hubs do most of the routing.",
        },
        {
          pretitle: "Step two · Watts and Strogatz, 1998",
          title: "Rewiring with probability p",
          body: "Start with a ring lattice: N nodes on a circle, each connected to its k nearest neighbours on either side. The graph has high clustering C (your friends are each other's friends) but a long average path length L of order N/k. Now re-wire each edge with probability p to a random destination. As p climbs from 0, L collapses logarithmically while C barely moves. A few random shortcuts shrink the world. The sweet spot, around p ≈ 0.01 to 0.1, is the small-world regime: high C like a lattice, low L like a random graph.",
        },
        {
          pretitle: "Step three · Where the world really is small",
          title: "Films, brains, grids, the web",
          body: "Academic collaboration graphs gave us the Erdős number; Hollywood gave us the Bacon number (the «Six Degrees of Kevin Bacon» game). The C. elegans worm has a perfectly mapped 302-neuron brain with small-world connectivity; human connectomes show the same signature at far larger scale. Power grids, the Internet, citation networks, Wikipedia's link graph, protein-interaction networks: the small-world regime keeps turning up wherever someone bothers to measure L and C. The world is small, structurally, almost everywhere.",
        },
        {
          pretitle: "Step four · Consequences",
          title: "Fast spread, smart search, sick brains",
          body: "On small-world networks, viruses, rumours and ideas reach everyone fast: wonderful for innovation diffusion, terrible during a pandemic. Kleinberg (2000) proved that decentralised greedy search succeeds on small worlds only when the shortcut distribution has the right exponent, explaining why Milgram's letter-forwarders could actually find the target. And clinical neuroscience now uses small-world coefficients (σ, ω) as biomarkers: Alzheimer's and schizophrenia both show measurable departures from the healthy small-world signature.",
        },
      ],
    },
  },
  storyLabels: {
    nowTryIt: "Now try it.",
    readyToFly: "Ready to fly?",
    yourTurn: "Your turn.",
    stepIntoIt: "Step into it.",
    buildWithOne: "Build with one stone.",
  },
};
