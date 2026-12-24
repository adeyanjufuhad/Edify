import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const phy2Week7: Lesson = {
  id: "ss1-second-physics-week-7",
  week: "Week 07",
  title: "Electric charges (Part 1): production and types of charge",
  subtitle: "Explain how friction charges bodies, learn the two kinds of charge and the force between them, and count electrons in a charge.",
  source: "Written by Edify for the SS1 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain how rubbing two bodies together charges them.",
    "State the two kinds of electric charge and the rule for the force between charges.",
    "Explain charging by friction in terms of the transfer of electrons.",
    "State the SI unit of charge and the charge on one electron.",
    "Calculate the charge on a body from the number of electrons it has gained or lost.",
  ],
  sections: [
    {
      heading: "1. Charging by friction",
      paragraphs: [
        "When two different materials are rubbed together, electrons can move from one to the other. The body that loses electrons becomes positively charged; the body that gains electrons becomes negatively charged. This is called charging by friction. Before rubbing, both bodies are neutral: they have equal numbers of positive and negative charges.",
        "Examples: a glass rod rubbed with a silk cloth loses electrons to the silk, so the glass becomes positive and the silk becomes negative. An ebonite rod rubbed with fur gains electrons from the fur, so the ebonite becomes negative and the fur becomes positive.",
      ],
    },
    {
      heading: "2. Two kinds of charge",
      paragraphs: [
        "There are two kinds of electric charge, positive and negative. Charges of the same kind repel each other, and charges of opposite kinds attract each other. A charged body also attracts an uncharged body that is near it, by a process called induction: the charges in the uncharged body are moved by the nearby charge, so the nearest side becomes charged with the opposite kind.",
        "Example: a charged comb attracts small pieces of paper, which are neutral. The paper becomes polarised, and its nearer side acquires a charge opposite to the comb, so it is attracted.",
      ],
    },
    {
      heading: "3. Electrons and charge",
      paragraphs: [
        "Electrons carry the smallest charge found free in nature. The charge of one electron is −1.6 × 10⁻¹⁹ C, and the charge of one proton is +1.6 × 10⁻¹⁹ C. The SI unit of charge is the coulomb (C). The total charge of a body is the number of electrons it has gained or lost, multiplied by the charge of one electron: Q = ne, where n is the number of electrons in excess or deficit.",
        "Example: a body has an excess of 3.2 × 10⁻⁶ C of negative charge. The number of electrons is 3.2 × 10⁻⁶ ÷ 1.6 × 10⁻¹⁹ = 2 × 10¹³ electrons.",
      ],
    },
    {
      heading: "4. Conservation of charge",
      paragraphs: [
        "Electric charge is conserved. When two bodies are rubbed, the charge gained by one body is exactly equal to the charge lost by the other, so the total charge of the two bodies is zero both before and after rubbing. Charge is transferred but it is not created or destroyed.",
      ],
      points: [
        "Like charges repel; unlike charges attract.",
        "Gaining electrons: negative. Losing electrons: positive.",
        "Q = ne; charge of one electron = −1.6 × 10⁻¹⁹ C.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Only electrons move when bodies are charged by friction. Protons stay fixed in the nucleus.",
    "A body that gains electrons becomes negative. A body that loses electrons becomes positive.",
    "Like charges repel. Unlike charges attract.",
    "A neutral body attracts a charged body by induction, even though it has no net charge.",
    "The charge on one electron is −1.6 × 10⁻¹⁹ C, and the unit of charge is the coulomb.",
    "Charge is conserved: the total charge is the same before and after rubbing.",
  ],
  summary:
    "Rubbing two bodies together transfers electrons, leaving one positive and the other negative. There are two kinds of charge: like charges repel and unlike charges attract. A neutral body can be attracted by induction. The charge on a body is Q = ne, where n is the number of electrons gained or lost and e = 1.6 × 10⁻¹⁹ C. The SI unit of charge is the coulomb, and total charge is conserved.",
  quick: {
    intro: "Week 7 revision sheet. Charge by friction, the two kinds, and counting electrons.",
    blocks: [
      {
        heading: "1. Charging",
        points: [
          "Friction transfers electrons.",
          "Glass rubbed with silk: glass positive. Ebonite rubbed with fur: ebonite negative.",
        ],
      },
      {
        heading: "2. Rules",
        points: [
          "Like charges repel; unlike attract.",
          "Gain electrons → negative; lose electrons → positive.",
        ],
      },
      {
        heading: "3. Counting",
        points: [
          "Q = ne; e = 1.6 × 10⁻¹⁹ C.",
          "3.2 × 10⁻⁶ C = 2 × 10¹³ electrons.",
        ],
        warning: "The unit of charge is the coulomb (C).",
      },
    ],
    likely: [
      { question: "What is the SI unit of charge?", answer: "The coulomb (C)." },
      { question: "What is the charge on one electron?", answer: "−1.6 × 10⁻¹⁹ C." },
      { question: "What charge does a glass rod get when rubbed with silk?", answer: "Positive." },
      { question: "What happens when two like charges are brought together?", answer: "They repel." },
      { question: "Find the number of electrons in a charge of 3.2 × 10⁻⁶ C.", answer: "2 × 10¹³ electrons." },
      { question: "State the principle of conservation of charge.", answer: "The total charge of a system stays the same; charge is transferred, not created or destroyed." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Friction between two bodies can produce", options: ["electric charges", "heat only", "magnets", "sound"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The two kinds of electric charge are", options: ["red and blue", "north and south", "positive and negative", "hot and cold"], answer: "C" },
    { number: 3, kind: "Objective", prompt: "Two like charges", options: ["attract", "do nothing", "merge", "repel"], answer: "D" },
    { number: 4, kind: "Objective", prompt: "Two unlike charges", options: ["repel", "neither attract nor repel", "attract", "both repel and attract"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "A body becomes negatively charged when it", options: ["loses electrons", "gains electrons", "gains protons", "loses protons"], answer: "B" },
    { number: 6, kind: "Objective", prompt: "An ebonite rod rubbed with fur becomes", options: ["positive", "neutral", "negative", "magnetic"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "A glass rod rubbed with silk becomes", options: ["negative", "neutral", "magnetic", "positive"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "The SI unit of electric charge is the", options: ["ampere", "volt", "ohm", "coulomb"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "The charge on one electron is", options: ["+1.6 × 10⁻¹⁹ C", "−1.6 × 10⁻¹⁹ C", "+1.6 × 10⁻¹⁸ C", "−9.1 × 10⁻³¹ C"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "Electric charge is", options: ["destroyed when bodies are rubbed", "conserved", "created when bodies are rubbed", "doubled when bodies are rubbed"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "A neutral body has", options: ["no charges", "more positive charges than negative", "equal numbers of positive and negative charges", "more negative charges than positive"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "When a glass rod is rubbed with silk, the silk becomes", options: ["negative", "positive", "neutral", "both positive and negative"], answer: "A" },
    { number: 13, kind: "Objective", prompt: "A charged comb attracts small neutral pieces of paper. This is because of", options: ["induction", "magnetism", "heat", "gravity"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Which of these is a good conductor of electricity?", options: ["wood", "copper", "plastic", "rubber"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "A body has a negative charge of 3.2 × 10⁻⁶ C. The number of excess electrons is", options: ["2 × 10¹⁹", "2 × 10¹³", "5 × 10⁻¹³", "2 × 10⁶"], answer: "B", explanation: "n = 3.2 × 10⁻⁶ ÷ 1.6 × 10⁻¹⁹ = 2 × 10¹³." },
    { number: 16, kind: "Theory", prompt: "Describe how a glass rod and a silk cloth become charged when the rod is rubbed with the cloth. State the sign of the charge on each and give the reason.", answer: "When the glass rod is rubbed with silk, electrons move from the glass to the silk. The glass loses electrons and becomes positive; the silk gains electrons and becomes negative. Both were neutral before rubbing, and the total charge is still zero." },
    { number: 17, kind: "Theory", prompt: "State the two kinds of charge and the rule for the force between two charged bodies. Use a sentence to describe what happens when a charged rod is brought near a neutral piece of paper.", answer: "The two kinds of charge are positive and negative. Like charges repel and unlike charges attract. A charged rod brought near a neutral piece of paper induces charges in the paper: the nearer side takes the opposite charge, so the paper is attracted to the rod." },
    { number: 18, kind: "Theory", prompt: "A body has an excess of 5 × 10¹⁴ electrons. Calculate its charge (e = 1.6 × 10⁻¹⁹ C), giving the sign.", answer: "Q = ne = 5 × 10¹⁴ × 1.6 × 10⁻¹⁹ = 8 × 10⁻⁵ C. The body has an excess of electrons, so its charge is negative: Q = −8 × 10⁻⁵ C." },
    { number: 19, kind: "Theory", prompt: "Explain what is meant by the conservation of charge. Use the rubbing of two bodies to illustrate it.", answer: "The total electric charge of an isolated system does not change. When two bodies are rubbed, one gains electrons and becomes negative, and the other loses the same number and becomes positive. The total charge is zero before and after, so charge is transferred but not created or destroyed." },
    { number: 20, kind: "Theory", prompt: "Explain why a neutral body is attracted to a charged body, even though the neutral body has no net charge.", answer: "The charged body induces a charge separation in the neutral body. Charges of the opposite kind are pulled to the side nearer the charged body, and charges of the same kind are repelled to the far side. Because the opposite charges are closer, the attraction is greater than the repulsion, so the neutral body is attracted." },
  ] as PracticeQuestion[],
};
