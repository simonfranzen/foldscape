import type { ShortAnswers } from "./types";

export const SHORT_ANSWERS: ShortAnswers = {
  en: [
    {
      question: "What is the chaos game?",
      answer:
        "The chaos game draws a fractal with random moves. Mark the corners of a triangle, start at any point, pick a corner at random, jump halfway towards it and mark where you land. After a few thousand jumps the marks form the Sierpiński triangle.",
    },
    {
      question: "Why does a random process create the Sierpiński triangle?",
      answer:
        "Each jump shrinks the whole picture by half towards one corner. The Sierpiński triangle is the only closed, bounded shape made of exactly those three half-size copies of itself, so every sequence of jumps is drawn towards it. Chance only decides the order in which its parts are visited.",
    },
    {
      question: "What happens with a square instead of a triangle?",
      answer:
        "With four corners and half-way jumps the points fill the square evenly and no fractal appears. Add a rule, for example never choosing the same corner twice in a row, or change the jump length, and a fractal pattern returns.",
    },
  ],
  de: [
    {
      question: "Was ist das Chaos-Spiel?",
      answer:
        "Das Chaos-Spiel zeichnet ein Fraktal mit zufälligen Zügen. Markiere die Ecken eines Dreiecks, starte an einem beliebigen Punkt, wähle zufällig eine Ecke, springe die halbe Strecke dorthin und markiere die Stelle. Nach einigen Tausend Sprüngen bilden die Punkte das Sierpiński-Dreieck.",
    },
    {
      question: "Warum entsteht aus Zufall das Sierpiński-Dreieck?",
      answer:
        "Jeder Sprung verkleinert das ganze Bild um die Hälfte in Richtung einer Ecke. Das Sierpiński-Dreieck ist die einzige abgeschlossene, beschränkte Figur, die aus genau diesen drei halb so großen Kopien ihrer selbst besteht. Deshalb zieht es jede Folge von Sprüngen an. Der Zufall bestimmt nur, in welcher Reihenfolge seine Teile besucht werden.",
    },
    {
      question: "Was passiert mit einem Quadrat statt eines Dreiecks?",
      answer:
        "Mit vier Ecken und halben Sprüngen füllen die Punkte das Quadrat gleichmäßig, ein Fraktal entsteht nicht. Mit einer Zusatzregel, etwa nie zweimal hintereinander dieselbe Ecke zu wählen, oder mit einer anderen Sprungweite erscheint wieder ein fraktales Muster.",
    },
  ],
};
