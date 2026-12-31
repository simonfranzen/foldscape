import type { ShortAnswers } from "./types";

export const SHORT_ANSWERS: ShortAnswers = {
  en: [
    {
      question: "What are Wang tiles?",
      answer:
        "Wang tiles are square tiles with a colour on each edge. They are laid on a grid so that touching edges have the same colour, and they may not be rotated or flipped. The logician Hao Wang introduced them in 1961 to study which logical statements can be decided by an algorithm.",
    },
    {
      question: "Can a computer decide whether a tile set covers the plane?",
      answer:
        "Not in general. Robert Berger proved in 1966 that this domino problem is undecidable: no algorithm gives the right answer for every set of Wang tiles. The proof builds tiles that imitate a Turing machine.",
    },
    {
      question: "What is the smallest aperiodic set of Wang tiles?",
      answer:
        "Eleven tiles with four colours. Emmanuel Jeandel and Michaël Rao found the set in 2015 and showed by computer search that no smaller one exists. Such a set covers the plane, but never in a repeating pattern.",
    },
  ],
  de: [
    {
      question: "Was sind Wang-Kacheln?",
      answer:
        "Wang-Kacheln sind quadratische Kacheln mit einer Farbe an jeder Kante. Man legt sie so in ein Raster, dass sich berührende Kanten dieselbe Farbe haben; drehen und spiegeln ist nicht erlaubt. Der Logiker Hao Wang führte sie 1961 ein, um zu untersuchen, welche logischen Aussagen ein Algorithmus entscheiden kann.",
    },
    {
      question: "Kann ein Computer entscheiden, ob ein Kachelsatz die Ebene füllt?",
      answer:
        "Im Allgemeinen nicht. Robert Berger bewies 1966, dass dieses Domino-Problem unentscheidbar ist: Kein Algorithmus liefert für jeden Satz von Wang-Kacheln die richtige Antwort. Der Beweis baut Kacheln, die eine Turingmaschine nachahmen.",
    },
    {
      question: "Was ist der kleinste aperiodische Satz von Wang-Kacheln?",
      answer:
        "Elf Kacheln mit vier Farben. Emmanuel Jeandel und Michaël Rao fanden den Satz 2015 und zeigten per Computersuche, dass es keinen kleineren gibt. Ein solcher Satz füllt die Ebene, aber nie in einem sich wiederholenden Muster.",
    },
  ],
};
