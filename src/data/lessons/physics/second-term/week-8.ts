import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const phy2Week8: Lesson = {
  id: "ss1-second-physics-week-8",
  week: "Week 08",
  title: "Electric charges (Part 2): distribution and storage of charge",
  subtitle: "Explain where charge sits on a conductor, why charge leaks from points, how a lightning conductor works, and how a capacitor stores charge.",
  source: "Written by Edify for the SS1 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "State where the charge on a charged conductor is located.",
    "Explain why charge concentrates at sharp points, and describe the action of points.",
    "Explain how a lightning conductor protects a building.",
    "Describe the storage of charge in a capacitor, including a simple Leyden jar.",
    "Explain why a hollow conductor shields what is inside it.",
  ],
  sections: [
    {
      heading: "1. Where charge sits on a conductor",
      paragraphs: [
        "When a conductor is charged, the like charges repel one another and move as far apart as possible. So the charge spreads over the outer surface of the conductor and not through its inside. A charged metal sphere carries its charge on its outer surface, spread evenly over it.",
        "This also means there is no charge inside a hollow conductor. A metal cage or a car body acts as a shield: a charge placed on the outside does not produce a field inside, so a person inside the cage is protected from it.",
      ],
    },
    {
      heading: "2. The action of points",
      paragraphs: [
        "On an irregularly shaped conductor, the charge is most concentrated at the sharpest points, where the surface curves most sharply. The charge per unit area, called the charge density, is greatest there. When the charge density is high enough, the charge can leak away into the air, carrying the charge with it. This is called the action of points.",
        "Example: a pointed metal rod discharges a charged body more quickly than a blunt rod does. The sharper the point, the greater the charge density and the faster the leakage.",
      ],
    },
    {
      heading: "3. The lightning conductor",
      paragraphs: [
        "A building can be struck by lightning, which is a large discharge of charge from a cloud. A lightning conductor is a metal rod fitted with a pointed tip on the highest part of the building, with a thick metal wire running from it into the ground. The point allows charge to leak gently from the tip into the surrounding air, so that less charge builds up before a discharge. If lightning does strike, the thick wire carries the charge safely into the earth, away from the building.",
      ],
    },
    {
      heading: "4. Storing charge: the capacitor",
      paragraphs: [
        "A capacitor stores charge. In its simplest form it has two conducting plates separated by an insulator. A charge on one plate induces an opposite charge on the other, so the capacitor holds charge until it is discharged by connecting the plates with a conductor.",
        "The Leyden jar is an early form of capacitor: a glass jar coated inside and outside with metal foil, with a metal rod through a stopper in the top connected to the inner foil. Charging the jar puts charge on the inner foil, and the outer foil carries the opposite charge. A capacitor is discharged by touching its two sides with a conductor, which produces a spark.",
      ],
      points: [
        "A capacitor is two conductors separated by an insulator.",
        "The Leyden jar is a glass jar coated with metal foil inside and outside.",
        "Discharge: connect the two sides with a conductor.",
      ],
    },
    {
      heading: "5. Earthing a charged body",
      paragraphs: [
        "Connecting a charged body to the earth with a conductor allows charge to flow into or out of the earth, which is so large that it can absorb or supply any amount of charge. The body is discharged and becomes neutral.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A charged conductor carries its charge on the outside, not inside.",
    "Charge density is greatest at sharp points, where the surface curves most.",
    "A lightning conductor has a pointed top so that charge can leak away gently, and a wire to the earth so that it carries the charge safely away.",
    "A capacitor stores charge on two plates separated by an insulator, not in a single conductor.",
    "A hollow metal cage shields what is inside it, because the charge lies on the outside.",
    "Earthing discharges a body, so that it becomes neutral.",
  ],
  summary:
    "Charge on a conductor spreads over its outer surface and is greatest at sharp points, where charge density is highest. The action of points lets charge leak into the air, and a lightning conductor uses a pointed tip and an earth wire to drain charge safely. A capacitor stores charge on two conductors separated by an insulator, and a Leyden jar is an early example. Earthing discharges a charged body.",
  quick: {
    intro: "Week 8 revision sheet. Where charge sits, points, lightning and the capacitor.",
    blocks: [
      {
        heading: "1. Distribution",
        points: [
          "Charge lies on the outer surface of a conductor.",
          "Charge density is highest at sharp points.",
        ],
      },
      {
        heading: "2. Points and lightning",
        points: [
          "Action of points: charge leaks from sharp points.",
          "Lightning conductor: pointed tip, earth wire.",
        ],
      },
      {
        heading: "3. Storage",
        points: [
          "Capacitor: two conductors, one insulator between.",
          "Leyden jar: glass jar coated inside and outside with foil.",
        ],
        warning: "Charge is on the outside of a hollow conductor.",
      },
    ],
    likely: [
      { question: "Where is the charge on a charged conductor located?", answer: "On its outer surface." },
      { question: "Where is charge density greatest on an irregular conductor?", answer: "At the sharpest points." },
      { question: "What is the action of points?", answer: "Charge leaks from a sharp point into the air." },
      { question: "Why does a lightning conductor have a pointed tip?", answer: "So that charge can leak gently from the tip into the surrounding air." },
      { question: "What does a capacitor consist of?", answer: "Two conductors separated by an insulator." },
      { question: "What does earthing a charged body do?", answer: "It discharges the body, so it becomes neutral." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The charge on a charged conductor is located", options: ["inside the conductor", "at the centre", "on the outer surface", "nowhere"], answer: "C" },
    { number: 2, kind: "Objective", prompt: "The charge density on a conductor is highest at", options: ["flat surfaces", "the centre", "sharp points", "the middle of a sphere"], answer: "C" },
    { number: 3, kind: "Objective", prompt: "The action of points means that", options: ["charge leaks from sharp points", "charge increases on flat surfaces", "points attract all charge", "points store no charge"], answer: "A" },
    { number: 4, kind: "Objective", prompt: "A lightning conductor has a pointed top so that it can", options: ["look attractive", "make lightning stronger", "leak charge gently away", "store charge"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "A capacitor is used to", options: ["store charge", "produce heat", "produce magnetism", "produce sound"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "A capacitor is made of two conductors separated by", options: ["a conductor", "a magnet", "a liquid", "an insulator"], answer: "D" },
    { number: 7, kind: "Objective", prompt: "A Leyden jar is", options: ["a glass jar coated inside and outside with metal foil", "a battery", "an electromagnet", "a thermometer"], answer: "A" },
    { number: 8, kind: "Objective", prompt: "The charge inside a hollow conductor is", options: ["at the centre", "inside the conductor", "a maximum", "zero"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Earthing a charged body", options: ["charges it more", "discharges it", "heats it", "magnetises it"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "Charge on a metal sphere spreads evenly over its surface because of", options: ["gravity", "magnetism", "heat", "repulsion between like charges"], answer: "D" },
    { number: 11, kind: "Objective", prompt: "A charged metal sphere has its charge", options: ["concentrated at the centre", "inside the sphere", "at one point only", "distributed evenly over the outer surface"], answer: "D" },
    { number: 12, kind: "Objective", prompt: "Which part of a cube with a charge on it has the greatest charge density?", options: ["the sharp corners", "the flat faces", "the centre", "the inside"], answer: "A" },
    { number: 13, kind: "Objective", prompt: "In a Van de Graaff generator, the charge is carried to the metal dome and is found on", options: ["the inside of the dome", "the base", "the outer surface of the dome", "the stand"], answer: "C" },
    { number: 14, kind: "Objective", prompt: "A charged capacitor discharges when", options: ["it is left open", "it is heated", "it is placed in air", "its two sides are connected by a conductor"], answer: "D" },
    { number: 15, kind: "Objective", prompt: "Which of these is a device that stores charge?", options: ["a capacitor", "a copper wire", "a fuse", "a bulb"], answer: "A" },
    { number: 16, kind: "Theory", prompt: "Explain why the charge on a charged conductor is found on its outer surface.", answer: "Like charges repel each other. On a conductor, the charges move as far apart as possible, so they spread over the outer surface and not through the inside of the conductor." },
    { number: 17, kind: "Theory", prompt: "Explain the action of points, and give one application of it.", answer: "Charge is most concentrated at sharp points, where the charge density is highest. When the charge density is high enough, the charge leaks from the point into the surrounding air. One application is the lightning conductor, which has a pointed top so that charge leaks gently into the air and reduces the chance of a large discharge." },
    { number: 18, kind: "Theory", prompt: "Describe the construction of a Leyden jar and explain how it stores charge.", answer: "A Leyden jar is a glass jar coated inside and outside with metal foil. A metal rod through a stopper connects to the inner foil. Charging puts charge on the inner foil, and the outer foil carries an opposite charge across the glass, which is an insulator. The jar stores the charge until the two foils are connected by a conductor." },
    { number: 19, kind: "Theory", prompt: "Explain how a lightning conductor protects a building. Describe both its pointed top and the wire.", answer: "The pointed top lets charge leak gently from the tip into the surrounding air, which reduces the build-up of charge that could cause a strike. If lightning does strike, the thick metal wire carries the charge safely into the earth, so the building is not damaged." },
    { number: 20, kind: "Theory", prompt: "Explain why a person inside a metal car is safe when lightning strikes the car.", answer: "The metal body of the car is a conductor, so the charge from the lightning spreads over its outer surface and flows to the ground. There is no charge inside the hollow metal body, so the person inside is shielded from the charge." },
  ] as PracticeQuestion[],
};
