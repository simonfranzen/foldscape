import type { ShortAnswers } from "./types";

export const SHORT_ANSWERS: ShortAnswers = {
  en: [
    {
      question: "What is the boids algorithm?",
      answer:
        "Boids is a computer model of flocking that Craig Reynolds developed in 1986. Each simulated bird, called a boid, looks only at its close neighbours and follows three simple rules. There is no leader, and still the group moves like a flock of birds or a school of fish.",
    },
    {
      question: "What are the three rules of boids?",
      answer:
        "Separation: keep some distance from close neighbours. Alignment: fly in the average direction of the neighbours. Cohesion: steer towards the average position of the neighbours. The weights of the three rules decide whether the flock is tight, loose or scattered.",
    },
    {
      question: "What are boids used for?",
      answer:
        "For animating crowds and swarms in films and games, for coordinating groups of robots and drones, and as a teaching example of emergence, where complex group behaviour grows out of simple local rules.",
    },
  ],
  de: [
    {
      question: "Was ist der Boids-Algorithmus?",
      answer:
        "Boids ist ein Computermodell für Schwarmverhalten, das Craig Reynolds 1986 entwickelte. Jeder simulierte Vogel, ein Boid, achtet nur auf seine nahen Nachbarn und folgt drei einfachen Regeln. Es gibt kein Leittier, und trotzdem bewegt sich die Gruppe wie ein Vogel- oder Fischschwarm.",
    },
    {
      question: "Wie lauten die drei Regeln?",
      answer:
        "Separation: Abstand zu nahen Nachbarn halten. Ausrichtung: in die durchschnittliche Richtung der Nachbarn fliegen. Kohäsion: zur durchschnittlichen Position der Nachbarn steuern. Die Gewichtung der drei Regeln entscheidet, ob der Schwarm dicht, locker oder zerstreut ist.",
    },
    {
      question: "Wofür werden Boids verwendet?",
      answer:
        "Für animierte Schwärme und Menschenmengen in Filmen und Spielen, für die Koordination von Robotern und Drohnen und als Lehrbeispiel für Emergenz: Aus einfachen lokalen Regeln entsteht komplexes Verhalten der ganzen Gruppe.",
    },
  ],
};
