import type { ShortAnswers } from "./types";

export const SHORT_ANSWERS: ShortAnswers = {
  en: [
    {
      question: "What is an Apollonian gasket?",
      answer:
        "An Apollonian gasket is a fractal made of circles. Start with three circles that touch each other, draw the circles that touch all three, and keep filling every remaining gap in the same way. It is named after Apollonius of Perga, who studied touching circles more than 2,000 years ago.",
    },
    {
      question: "How do you calculate the next circle?",
      answer:
        "With Descartes' circle theorem. If k₁ to k₄ are the curvatures (1 divided by the radius) of four circles that all touch each other, then (k₁ + k₂ + k₃ + k₄)² = 2 · (k₁² + k₂² + k₃² + k₄²). Three known curvatures give the fourth. A circle that surrounds the others counts as negative.",
    },
    {
      question: "Why are all curvatures sometimes whole numbers?",
      answer:
        "If the first four curvatures are whole numbers, all later ones are too. Each new curvature is twice the sum of its three neighbours minus the curvature of the circle on the other side. A well-known example starts with −1, 2, 2 and 3.",
    },
  ],
  de: [
    {
      question: "Was ist eine apollonische Kreispackung?",
      answer:
        "Eine apollonische Kreispackung ist ein Fraktal aus Kreisen. Man beginnt mit drei Kreisen, die einander berühren, zeichnet die Kreise, die alle drei berühren, und füllt jede verbleibende Lücke auf dieselbe Weise. Benannt ist sie nach Apollonios von Perge, der sich vor mehr als 2000 Jahren mit Berührkreisen befasste.",
    },
    {
      question: "Wie berechnet man den nächsten Kreis?",
      answer:
        "Mit dem Satz von Descartes. Sind k₁ bis k₄ die Krümmungen (1 geteilt durch den Radius) von vier Kreisen, die einander alle berühren, dann gilt (k₁ + k₂ + k₃ + k₄)² = 2 · (k₁² + k₂² + k₃² + k₄²). Aus drei bekannten Krümmungen folgt die vierte. Ein Kreis, der die anderen umschließt, zählt negativ.",
    },
    {
      question: "Warum sind manchmal alle Krümmungen ganze Zahlen?",
      answer:
        "Sind die ersten vier Krümmungen ganze Zahlen, dann sind es auch alle weiteren. Jede neue Krümmung ist die doppelte Summe der drei Nachbarkrümmungen minus die Krümmung des Kreises auf der anderen Seite. Ein bekanntes Beispiel beginnt mit −1, 2, 2 und 3.",
    },
  ],
};
