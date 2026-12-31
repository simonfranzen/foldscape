import type { ShortAnswers } from "./types";

export const SHORT_ANSWERS: ShortAnswers = {
  en: [
    {
      question: "What is the Aizawa attractor?",
      answer:
        "The Aizawa attractor is a chaotic system of three differential equations. Its path in space looks like a sphere-like torus with a thin column through the middle. The path never repeats exactly, yet it always stays on the same shape.",
    },
    {
      question: "What are the equations of the Aizawa attractor?",
      answer:
        "dx/dt = (z − b)·x − d·y, dy/dt = d·x + (z − b)·y and dz/dt = c + a·z − z³/3 − (x² + y²)·(1 + e·z) + f·z·x³. The usual values are a = 0.95, b = 0.7, c = 0.6, d = 3.5, e = 0.25 and f = 0.1.",
    },
    {
      question: "How does it differ from the Lorenz attractor?",
      answer:
        "Both are chaotic systems with three variables. The Lorenz attractor has two wings and grew out of a simplified weather model. The Aizawa attractor winds around a single axis and has six parameters instead of three, so its shape can be changed in more ways.",
    },
  ],
  de: [
    {
      question: "Was ist der Aizawa-Attraktor?",
      answer:
        "Der Aizawa-Attraktor ist ein chaotisches System aus drei Differentialgleichungen. Seine Bahn im Raum sieht aus wie ein kugeliger Torus mit einer dünnen Säule in der Mitte. Die Bahn wiederholt sich nie genau und bleibt trotzdem immer auf derselben Figur.",
    },
    {
      question: "Wie lauten die Gleichungen des Aizawa-Attraktors?",
      answer:
        "dx/dt = (z − b)·x − d·y, dy/dt = d·x + (z − b)·y und dz/dt = c + a·z − z³/3 − (x² + y²)·(1 + e·z) + f·z·x³. Üblich sind die Werte a = 0,95, b = 0,7, c = 0,6, d = 3,5, e = 0,25 und f = 0,1.",
    },
    {
      question: "Was unterscheidet ihn vom Lorenz-Attraktor?",
      answer:
        "Beide sind chaotische Systeme mit drei Variablen. Der Lorenz-Attraktor hat zwei Flügel und entstand aus einem vereinfachten Wettermodell. Der Aizawa-Attraktor windet sich um eine einzige Achse und hat sechs statt drei Parameter, seine Form lässt sich also vielfältiger verändern.",
    },
  ],
};
