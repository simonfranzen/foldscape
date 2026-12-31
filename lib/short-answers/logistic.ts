import type { ShortAnswers } from "./types";

export const SHORT_ANSWERS: ShortAnswers = {
  en: [
    {
      question: "What is the logistic map?",
      answer:
        "The logistic map is the formula xₙ₊₁ = r · xₙ · (1 − xₙ). It describes a population from one year to the next: x is the share of the maximum population, r the growth rate. Depending on r, the population settles down, alternates between fixed values or behaves chaotically.",
    },
    {
      question: "What does the bifurcation diagram show?",
      answer:
        "The growth rate r runs along the horizontal axis. Above each r the diagram marks the values the population keeps visiting in the long run. One line means a steady state, two lines mean an alternation between two values, and a filled band means chaos.",
    },
    {
      question: "At which value of r does chaos begin?",
      answer:
        "At r ≈ 3.56995. Before that, the cycle length doubles again and again, starting at r = 3. The gaps between doublings shrink by a factor that approaches the Feigenbaum constant δ ≈ 4.6692. Islands of order remain above that value, such as the 3-cycle near r ≈ 3.83.",
    },
  ],
  de: [
    {
      question: "Was ist die logistische Abbildung?",
      answer:
        "Die logistische Abbildung ist die Formel xₙ₊₁ = r · xₙ · (1 − xₙ). Sie beschreibt eine Population von einem Jahr zum nächsten: x ist der Anteil an der größtmöglichen Population, r die Wachstumsrate. Je nach r pendelt sich die Population ein, wechselt zwischen festen Werten oder verhält sich chaotisch.",
    },
    {
      question: "Was zeigt das Bifurkationsdiagramm?",
      answer:
        "Auf der waagerechten Achse steht die Wachstumsrate r. Über jedem r markiert das Diagramm die Werte, die die Population auf lange Sicht immer wieder annimmt. Eine Linie bedeutet einen stabilen Zustand, zwei Linien einen Wechsel zwischen zwei Werten und ein gefülltes Band Chaos.",
    },
    {
      question: "Ab welchem Wert von r beginnt das Chaos?",
      answer:
        "Bei r ≈ 3,56995. Davor verdoppelt sich die Länge des Zyklus immer wieder, zum ersten Mal bei r = 3. Die Abstände zwischen den Verdopplungen schrumpfen um einen Faktor, der sich der Feigenbaum-Konstante δ ≈ 4,6692 nähert. Auch oberhalb davon gibt es Inseln der Ordnung, etwa den 3er-Zyklus bei r ≈ 3,83.",
    },
  ],
};
