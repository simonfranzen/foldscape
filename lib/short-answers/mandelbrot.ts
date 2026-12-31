import type { ShortAnswers } from "./types";

export const SHORT_ANSWERS: ShortAnswers = {
  en: [
    {
      question: "What is the Mandelbrot set?",
      answer:
        "The Mandelbrot set contains all complex numbers c for which the sequence z₀ = 0, zₙ₊₁ = zₙ² + c stays bounded. Drawn in the plane, these numbers form a black heart-shaped figure with discs attached, and its edge shows new detail at every magnification.",
    },
    {
      question: "How do you test whether a point belongs to it?",
      answer:
        "Repeat the formula and watch the distance of z from zero. As soon as it exceeds 2, the sequence grows without limit and the point lies outside. If it stays below 2 for a large number of steps, a program treats the point as part of the set.",
    },
    {
      question: "What do the colours mean?",
      answer:
        "The set itself is usually black. The colours outside show how many steps a point needs before it escapes. Points near the edge take longest, which is why the finest patterns appear there. The choice of colours is free and not part of the mathematics.",
    },
  ],
  de: [
    {
      question: "Was ist die Mandelbrot-Menge?",
      answer:
        "Die Mandelbrot-Menge enthält alle komplexen Zahlen c, für die die Folge z₀ = 0, zₙ₊₁ = zₙ² + c beschränkt bleibt. In der Ebene gezeichnet bilden diese Zahlen eine schwarze, herzförmige Figur mit angesetzten Scheiben, deren Rand bei jeder Vergrößerung neue Details zeigt.",
    },
    {
      question: "Wie prüft man, ob ein Punkt dazugehört?",
      answer:
        "Man wiederholt die Formel und beobachtet den Abstand von z zum Nullpunkt. Sobald er größer als 2 ist, wächst die Folge unbegrenzt und der Punkt liegt außerhalb. Bleibt er über viele Schritte darunter, zählt ein Programm den Punkt zur Menge.",
    },
    {
      question: "Was bedeuten die Farben?",
      answer:
        "Die Menge selbst ist meist schwarz. Die Farben außerhalb zeigen, nach wie vielen Schritten ein Punkt entkommt. Punkte nahe am Rand brauchen am längsten, deshalb entstehen dort die feinsten Muster. Die Farbwahl ist frei und gehört nicht zur Mathematik.",
    },
  ],
};
