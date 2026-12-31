import type { ShortAnswers } from "./types";

export const SHORT_ANSWERS: ShortAnswers = {
  en: [
    {
      question: "What is the halting problem?",
      answer:
        "The halting problem asks whether there is a method that tells for every program and every input whether the program will eventually stop or run forever. Alan Turing proved in 1936 that no such method can exist.",
    },
    {
      question: "Why is the halting problem undecidable?",
      answer:
        "Suppose a program H could always decide it. Then build a program D that asks H about itself and does the opposite: it runs forever if H says it stops, and stops if H says it runs forever. H is wrong about D in both cases, so H cannot exist.",
    },
    {
      question: "Does this mean you can never tell whether a program stops?",
      answer:
        "No. For many individual programs the answer is easy, and analysis tools prove it for large classes of code. What is impossible is one method that is right for all programs.",
    },
  ],
  de: [
    {
      question: "Was ist das Halteproblem?",
      answer:
        "Das Halteproblem fragt, ob es ein Verfahren gibt, das für jedes Programm und jede Eingabe sagt, ob das Programm irgendwann anhält oder ewig läuft. Alan Turing bewies 1936, dass es ein solches Verfahren nicht geben kann.",
    },
    {
      question: "Warum ist das Halteproblem unentscheidbar?",
      answer:
        "Angenommen, ein Programm H könnte es immer entscheiden. Dann baut man ein Programm D, das H nach sich selbst fragt und das Gegenteil tut: Es läuft ewig, wenn H sagt, es hält an, und hält an, wenn H sagt, es läuft ewig. In beiden Fällen liegt H bei D falsch, also kann es H nicht geben.",
    },
    {
      question: "Heißt das, man kann nie wissen, ob ein Programm anhält?",
      answer:
        "Nein. Für viele einzelne Programme ist die Antwort leicht, und Analysewerkzeuge beweisen sie für große Klassen von Code. Unmöglich ist nur ein Verfahren, das für alle Programme richtig liegt.",
    },
  ],
};
