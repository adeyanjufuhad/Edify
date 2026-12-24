import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const phy2Week9: Lesson = {
  id: "ss1-second-physics-week-9",
  week: "Week 09",
  title: "Electric charges (Part 3): charged points and the gold-leaf electroscope",
  subtitle: "Learn how an electroscope shows charge, how to charge it by contact and by induction, and how charge density is measured.",
  source: "Written by Edify for the SS1 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the gold-leaf electroscope and explain why its leaves diverge when charged.",
    "Charge an electroscope by contact and by induction, and state the sign of the charge in each case.",
    "Explain how an electroscope is discharged by earthing.",
    "Define charge density and calculate it from charge and area.",
  ],
  sections: [
    {
      heading: "1. The gold-leaf electroscope",
      paragraphs: [
        "A gold-leaf electroscope has a metal cap on top of a metal rod. At the bottom of the rod are two thin leaves of gold foil, enclosed in a glass case. When the electroscope is uncharged, the leaves hang straight down. When it is charged, the leaves are both given the same charge, so they repel each other and spread apart. The greater the charge, the wider the leaves diverge.",
        "The electroscope detects whether a body is charged, but it does not by itself show the sign of the charge. To find the sign, the electroscope must first be charged with a rod of known sign.",
      ],
    },
    {
      heading: "2. Charging by contact",
      paragraphs: [
        "A charged body is touched to the metal cap. Charge flows from the body to the electroscope, so the electroscope and the body end up with charges of the same sign. If a negatively charged rod touches the cap, the electroscope becomes negative; a positively charged rod gives it a positive charge.",
      ],
    },
    {
      heading: "3. Charging by induction",
      paragraphs: [
        "In induction, the charged body is brought near the cap but does not touch it. The electroscope is then earthed by touching the cap with a finger. Earthing lets charge flow between the electroscope and the earth. The earth is then disconnected, and the charged body is moved away. The electroscope is left with a charge of the opposite sign to the charged body.",
        "Example: a positive rod is brought near the cap. Electrons are attracted up towards the cap. The cap is earthed, and electrons flow in from the earth to the electroscope. The finger is removed, then the rod is removed. The electroscope is now negative.",
      ],
      points: [
        "Contact: the electroscope takes the same sign as the rod.",
        "Induction: the electroscope takes the opposite sign to the rod.",
      ],
    },
    {
      heading: "4. Discharging an electroscope",
      paragraphs: [
        "An electroscope is discharged by earthing it, for example by touching the cap with a finger. The charge on the leaves flows to the earth, so the leaves no longer repel each other and fall back together.",
      ],
    },
    {
      heading: "5. Charge density",
      paragraphs: [
        "The charge density of a charged surface is the charge on it divided by its area: σ = Q / A. Its SI unit is coulomb per square metre (C/m²). A small area carrying a large charge has a high charge density. This is why charge density is greatest at sharp points, as explained in Week 8.",
        "Example: a charge of 4 × 10⁻⁶ C is spread over an area of 2 × 10⁻² m². The charge density is 4 × 10⁻⁶ ÷ 2 × 10⁻² = 2 × 10⁻⁴ C/m².",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A gold-leaf electroscope's leaves diverge because they carry like charges, which repel each other.",
    "Charging by contact gives the electroscope the same sign as the rod.",
    "Charging by induction gives the electroscope the opposite sign to the rod.",
    "Earthing the cap during induction is what allows charge to flow, so the body is left charged.",
    "Touching the cap with a finger discharges the electroscope, and the leaves fall.",
    "Charge density is charge per unit area, measured in coulomb per square metre.",
  ],
  summary:
    "A gold-leaf electroscope shows charge when its leaves diverge, because like charges repel. It can be charged by contact, which gives the same sign as the rod, or by induction, which gives the opposite sign. Earthing discharges it and makes the leaves fall. Charge density is charge divided by area and is greatest at sharp points.",
  quick: {
    intro: "Week 9 revision sheet. The electroscope and charge density.",
    blocks: [
      {
        heading: "1. The electroscope",
        points: [
          "Leaves diverge: like charges repel.",
          "It detects charge; it does not show sign by itself.",
        ],
      },
      {
        heading: "2. Charging",
        points: [
          "Contact: same sign as the rod.",
          "Induction: opposite sign to the rod; earth the cap while the rod is near.",
        ],
        warning: "Induction: the rod never touches the cap.",
      },
      {
        heading: "3. Charge density",
        points: [
          "σ = Q ÷ A; unit C/m².",
          "4 × 10⁻⁶ C on 2 × 10⁻² m² gives 2 × 10⁻⁴ C/m².",
        ],
      },
    ],
    likely: [
      { question: "Why do the leaves of a charged electroscope diverge?", answer: "They carry like charges, which repel each other." },
      { question: "What sign does an electroscope get when charged by contact with a negative rod?", answer: "Negative." },
      { question: "What sign does an electroscope get when charged by induction with a negative rod?", answer: "Positive." },
      { question: "What does earthing the cap do?", answer: "It lets charge flow between the electroscope and the earth." },
      { question: "What is the formula for charge density?", answer: "σ = Q ÷ A, in coulomb per square metre." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The leaves of a charged gold-leaf electroscope", options: ["close together", "diverge", "turn black", "melt"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "The leaves of an electroscope diverge because", options: ["they attract each other", "they are heavy", "they carry like charges that repel", "they carry unlike charges"], answer: "C" },
    { number: 3, kind: "Objective", prompt: "An electroscope detects", options: ["the sign of a charge only", "whether a body is charged", "the mass of a body", "the temperature of a body"], answer: "B" },
    { number: 4, kind: "Objective", prompt: "When a negative rod touches the cap of a neutral electroscope, the electroscope becomes", options: ["negative", "positive", "neutral", "magnetic"], answer: "A" },
    { number: 5, kind: "Objective", prompt: "Charging by contact gives the electroscope a charge with", options: ["the same sign as the rod", "the opposite sign to the rod", "no sign", "a sign that depends on the room"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "In charging by induction, the charged rod", options: ["touches the cap", "is rubbed on the cap", "is heated on the cap", "never touches the cap"], answer: "D" },
    { number: 7, kind: "Objective", prompt: "A positive rod is brought near the cap of a neutral electroscope, the cap is earthed, then the earth and the rod are removed. The electroscope is", options: ["positive", "neutral", "magnetic", "negative"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "The electroscope is discharged by", options: ["heating it", "earthing it", "painting it", "adding a magnet"], answer: "B" },
    { number: 9, kind: "Objective", prompt: "When an electroscope is discharged, its leaves", options: ["fall together", "spread wider", "turn into a magnet", "stay apart"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "The leaves of the electroscope are made of gold foil because gold is", options: ["a magnet", "heavy", "thin and a good conductor", "an insulator"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "The SI unit of charge density is", options: ["C/m", "C/s", "C·m", "C/m²"], answer: "D" },
    { number: 12, kind: "Objective", prompt: "Charge density is found by dividing charge by", options: ["mass", "time", "volume", "area"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "A charge of 6 × 10⁻⁶ C spread over an area of 3 × 10⁻² m² has a charge density of", options: ["2 × 10⁴ C/m²", "2 × 10⁻⁴ C/m²", "18 × 10⁻⁸ C/m²", "3 × 10⁻² C/m²"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "Charge density is greatest at", options: ["flat, wide areas", "sharp points", "the centre of a flat plate", "the inside of a hollow sphere"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "The cap of an electroscope is made of metal so that it can", options: ["be seen", "stop the leaves moving", "produce heat", "conduct charge to the leaves"], answer: "D" },
    { number: 16, kind: "Theory", prompt: "A student wants to find out whether a body is negatively charged using a gold-leaf electroscope. Describe how the electroscope is charged by induction with a negatively charged rod, and state the sign of the final charge. Give the steps in order.", answer: "1) Bring the negative rod near the cap without touching it. 2) Touch the cap with a finger, so that charge flows to or from the earth. The negative charge is repelled down into the earth. 3) Remove the finger while the rod is still near. 4) Remove the rod. The electroscope is now left with a positive charge, which is the opposite sign to the rod." },
    { number: 17, kind: "Theory", prompt: "A charged electroscope has its leaves apart. Explain why the leaves fall when the metal cap is touched with a finger.", answer: "Touching the cap connects the electroscope to the earth. The charge on the leaves and cap flows to the earth. With no charge left on the leaves, they no longer repel each other, so they fall back together." },
    { number: 18, kind: "Theory", prompt: "A charge of 4.5 × 10⁻⁶ C is spread evenly over a flat metal plate with area 1.5 × 10⁻² m². Calculate the charge density, with its unit.", answer: "σ = Q ÷ A = 4.5 × 10⁻⁶ ÷ 1.5 × 10⁻² = 3 × 10⁻⁴ C/m²." },
    { number: 19, kind: "Theory", prompt: "A glass rod is rubbed with silk and brought near the cap of a neutral electroscope without touching it. State what happens to the leaves, and give the sign of the charge on the leaves. Give a reason.", answer: "The leaves diverge. The glass rod is positive after rubbing, so it attracts electrons up from the leaves to the cap. The cap becomes negative, and the leaves are left short of electrons, so both leaves are positive and repel each other." },
    { number: 20, kind: "Theory", prompt: "An electroscope has a total negative charge of −4.8 × 10⁻⁶ C. Calculate the number of excess electrons on it (e = 1.6 × 10⁻¹⁹ C).", answer: "n = Q ÷ e = 4.8 × 10⁻⁶ ÷ 1.6 × 10⁻¹⁹ = 3 × 10¹³ electrons." },
  ] as PracticeQuestion[],
};
