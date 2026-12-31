import type { ShortAnswers } from "./types";

export const SHORT_ANSWERS: ShortAnswers = {
  en: [
    {
      question: "What is a NAND gate?",
      answer:
        "A NAND gate is a logic gate with two inputs. Its output is 0 only when both inputs are 1; in the other three cases it is 1. The name is short for NOT AND. In logic the same operation is called the Sheffer stroke.",
    },
    {
      question: "Why is NAND called a universal gate?",
      answer:
        "Because every other logic gate can be built from NAND gates alone, and with them every digital circuit. Logicians call this property functional completeness. NOR is the only other two-input gate that has it.",
    },
    {
      question: "How do you build NOT, AND, OR and XOR from NAND gates?",
      answer:
        "NOT needs one NAND gate with both inputs tied together. AND needs two: a NAND followed by a NOT. OR needs three: both inputs are inverted first and then combined. XOR needs four.",
    },
  ],
  de: [
    {
      question: "Was ist ein NAND-Gatter?",
      answer:
        "Ein NAND-Gatter ist ein Logikgatter mit zwei Eingängen. Der Ausgang ist nur dann 0, wenn beide Eingänge 1 sind; in den anderen drei Fällen ist er 1. Der Name steht für NOT AND. In der Logik heißt dieselbe Verknüpfung Sheffer-Strich.",
    },
    {
      question: "Warum heißt NAND universelles Gatter?",
      answer:
        "Weil sich jedes andere Logikgatter allein aus NAND-Gattern bauen lässt und damit jede digitale Schaltung. In der Logik heißt diese Eigenschaft funktionale Vollständigkeit. Außer NAND hat sie unter den Gattern mit zwei Eingängen nur NOR.",
    },
    {
      question: "Wie baut man NOT, AND, OR und XOR aus NAND-Gattern?",
      answer:
        "NOT braucht ein NAND-Gatter, dessen Eingänge verbunden sind. AND braucht zwei: ein NAND und danach ein NOT. OR braucht drei: Beide Eingänge werden zuerst umgekehrt und dann verknüpft. XOR braucht vier.",
    },
  ],
};
