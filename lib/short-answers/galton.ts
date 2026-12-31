import type { ShortAnswers } from "./types";

export const SHORT_ANSWERS: ShortAnswers = {
  en: [
    {
      question: "What is a Galton board?",
      answer:
        "A Galton board is an upright board with rows of pegs. Balls fall from the top, bounce left or right at every peg and collect in bins at the bottom. The pile of balls takes the shape of a bell curve. It is named after Francis Galton.",
    },
    {
      question: "Why does it produce a bell curve?",
      answer:
        "Only one path leads to the outermost bin, but many paths lead to the middle. The number of paths follows Pascal's triangle and gives the binomial distribution. With more rows it approaches the normal distribution, as the central limit theorem describes.",
    },
    {
      question: "How likely is it that a ball lands in a certain bin?",
      answer:
        "With N rows and equal chances, the probability of bin k (counted from 0) is C(N, k) / 2ᴺ. For 10 rows, the middle bin catches a ball with a probability of 252 / 1024, about 25 percent, and the outermost bin with 1 / 1024, about 0.1 percent.",
    },
  ],
  de: [
    {
      question: "Was ist ein Galton-Brett?",
      answer:
        "Ein Galton-Brett ist ein aufrechtes Brett mit Reihen von Stiften. Kugeln fallen von oben hinein, springen an jedem Stift nach links oder rechts und sammeln sich unten in Fächern. Der Kugelhaufen nimmt die Form einer Glockenkurve an. Benannt ist es nach Francis Galton.",
    },
    {
      question: "Warum entsteht eine Glockenkurve?",
      answer:
        "Zum äußersten Fach führt nur ein einziger Weg, in die Mitte führen viele. Die Anzahl der Wege folgt dem Pascalschen Dreieck und ergibt die Binomialverteilung. Mit mehr Reihen nähert sie sich der Normalverteilung, wie es der zentrale Grenzwertsatz beschreibt.",
    },
    {
      question: "Wie wahrscheinlich landet eine Kugel in einem bestimmten Fach?",
      answer:
        "Bei N Reihen und gleichen Chancen hat das Fach k (gezählt ab 0) die Wahrscheinlichkeit C(N, k) / 2ᴺ. Bei 10 Reihen fängt das mittlere Fach eine Kugel mit der Wahrscheinlichkeit 252 / 1024, also rund 25 Prozent, das äußerste mit 1 / 1024, also rund 0,1 Prozent.",
    },
  ],
};
