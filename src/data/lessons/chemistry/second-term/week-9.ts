import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const chem2Week9: Lesson = {
  id: "ss1-second-chemistry-week-9",
  week: "Week 09",
  title: "Salts: solubility, deliquescence, hygroscopy and efflorescence",
  subtitle: "Name salts from their acids, predict whether a salt dissolves, and explain how some salts take up water from the air or lose it to dry air.",
  source: "Written by Edify for the SS1 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Name the salt formed from a given acid and base.",
    "Use solubility rules to predict whether a salt dissolves in water.",
    "Distinguish between deliquescent, hygroscopic and efflorescent substances.",
    "Explain water of crystallisation, and how to test for it.",
  ],
  sections: [
    {
      heading: "1. What salts are",
      paragraphs: [
        "A salt is an ionic compound formed when the hydrogen ions of an acid are replaced by a metal or ammonium ion. Neutralisation makes salts, but salts can also be made by reacting an acid with a metal, a metal oxide, or a metal carbonate. The name of a salt has two parts: the metal (or ammonium) first, then the acid's ending. Hydrochloric acid gives chlorides, sulphuric acid gives sulphates, nitric acid gives nitrates and ethanoic acid gives ethanoates.",
      ],
    },
    {
      heading: "2. Solubility rules",
      paragraphs: [
        "Use these rules to predict whether a salt dissolves in water. All nitrates are soluble. All sodium, potassium and ammonium salts are soluble. Most chlorides are soluble, but silver chloride and lead(II) chloride are not. Most sulphates are soluble, but barium sulphate and lead(II) sulphate are not. Most carbonates are insoluble, except those of sodium, potassium and ammonium.",
      ],
      points: [
        "All nitrates, and all sodium, potassium and ammonium salts, are soluble.",
        "Insoluble chlorides: silver and lead(II). Insoluble sulphates: barium and lead(II).",
        "Insoluble carbonates: all except sodium, potassium and ammonium.",
      ],
    },
    {
      heading: "3. Deliquescent, hygroscopic and efflorescent substances",
      paragraphs: [
        "A hygroscopic substance takes up water vapour from the air. It may become damp, but it does not necessarily dissolve. Concentrated sulphuric acid is hygroscopic, and it is used to dry gases. A deliquescent substance takes up enough water from the air to dissolve completely and form a solution. Sodium hydroxide pellets left in the open become wet and then dissolve.",
        "An efflorescent substance loses its water of crystallisation to dry air and turns into a powder. Washing soda, Na₂CO₃·10H₂O, is efflorescent: its crystals crumble to a white powder on standing in dry air.",
      ],
      points: [
        "Hygroscopic: absorbs water vapour; may not dissolve.",
        "Deliquescent: absorbs enough water to dissolve.",
        "Efflorescent: loses water of crystallisation to dry air, forming a powder.",
      ],
    },
    {
      heading: "4. Water of crystallisation",
      paragraphs: [
        "Many salts crystallise with water molecules locked into the crystal structure. This is water of crystallisation. Copper(II) sulphate crystals are CuSO₄·5H₂O, and they are blue. Heating them drives off the water, and the powder left is white anhydrous copper(II) sulphate. Adding water turns the powder blue again.",
        "Test: heat a little of the crystals in a dry test tube. Water droplets form on the cool upper part of the tube, and the blue crystals turn white.",
      ],
      warning: "Sodium hydroxide and some salts are corrosive or irritant. Wear goggles and gloves and do not touch them with bare hands.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "All nitrates are soluble, and so are all sodium, potassium and ammonium salts.",
    "Barium sulphate and silver chloride are insoluble.",
    "Deliquescent substances take up enough water from the air to dissolve.",
    "Concentrated sulphuric acid is hygroscopic and is used to dry gases.",
    "Washing soda is Na₂CO₃·10H₂O, and it is efflorescent.",
    "Blue copper(II) sulphate crystals lose their water when heated and turn white.",
  ],
  summary:
    "A salt is named from its metal and acid. Solubility rules predict whether a salt dissolves. Hygroscopic substances take up water vapour, deliquescent substances take up enough to dissolve, and efflorescent substances lose water of crystallisation to dry air. Water of crystallisation is tested by heating.",
  quick: {
    intro: "Week 9 revision sheet. Salts, solubility and water in crystals.",
    blocks: [
      {
        heading: "1. Naming and solubility",
        points: [
          "HCl → chloride; H₂SO₄ → sulphate; HNO₃ → nitrate.",
          "All nitrates soluble; Na, K and NH₄ salts soluble.",
          "Insoluble: AgCl, PbCl₂, BaSO₄, PbSO₄; most carbonates.",
        ],
      },
      {
        heading: "2. Three terms",
        points: [
          "Hygroscopic: takes up water vapour.",
          "Deliquescent: takes up enough water to dissolve.",
          "Efflorescent: loses water of crystallisation to dry air.",
        ],
        warning: "Hygroscopic does not mean dissolves.",
      },
    ],
    likely: [
      { question: "What is a deliquescent substance?", answer: "One that absorbs enough water from the air to dissolve in it." },
      { question: "Is barium sulphate soluble?", answer: "No, it is insoluble." },
      { question: "How many water molecules are in washing soda?", answer: "10, giving Na₂CO₃·10H₂O." },
      { question: "What happens to blue copper(II) sulphate crystals when they are heated?", answer: "They lose their water and turn white." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Salts are formed by", options: ["distillation", "neutralisation", "filtration", "sublimation"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "Sodium nitrate is a salt of nitric acid. Its name ends in", options: ["-nitrate", "-chloride", "-sulphate", "-carbonate"], answer: "A" },
    { number: 3, kind: "Objective", prompt: "Which salt is soluble in water?", options: ["sodium chloride", "silver chloride", "barium sulphate", "lead(II) chloride"], answer: "A" },
    { number: 4, kind: "Objective", prompt: "Which carbonate is soluble in water?", options: ["calcium carbonate", "zinc carbonate", "copper(II) carbonate", "sodium carbonate"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "A substance that absorbs enough water from the air to dissolve in it is", options: ["deliquescent", "efflorescent", "volatile", "sublimed"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "A hygroscopic substance used as a drying agent is", options: ["washing soda", "concentrated sulphuric acid", "hydrated copper(II) sulphate", "sodium chloride"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Washing soda, Na₂CO₃·10H₂O, is best described as a", options: ["deliquescent salt", "soluble acid", "insoluble base", "efflorescent salt"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "Efflorescence is", options: ["gain of water from the air until the solid turns to liquid", "the formation of a gas from a solid when it is heated strongly", "loss of water of crystallisation to dry air, forming a powder", "the melting of a salt into a clear liquid at room temperature"], answer: "C" },
    { number: 9, kind: "Objective", prompt: "The number of water molecules in one formula unit of washing soda is", options: ["12", "10", "7", "5"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "Which salt is insoluble in water?", options: ["barium sulphate", "sodium sulphate", "potassium sulphate", "ammonium sulphate"], answer: "A" },
    { number: 11, kind: "Objective", prompt: "The water of crystallisation of a hydrated salt is", options: ["water on the surface of the crystals only", "water vapour in the air", "water used as a solvent", "water chemically combined in the crystal structure"], answer: "D" },
    { number: 12, kind: "Objective", prompt: "The salt formed when calcium hydroxide reacts with hydrochloric acid is", options: ["calcium sulphate", "sodium chloride", "calcium nitrate", "calcium chloride"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Which of these is deliquescent?", options: ["sand, which is insoluble and does not absorb water", "sodium hydroxide pellets", "calcium carbonate, which is insoluble in water", "washing soda crystals that lose water in dry air"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "Which chloride is insoluble in water?", options: ["sodium chloride", "potassium chloride", "ammonium chloride", "silver chloride"], answer: "D" },
    { number: 15, kind: "Objective", prompt: "Which statement about nitrates is correct?", options: ["all nitrates are insoluble", "only silver nitrate is soluble", "nitrates are never solids", "all nitrates are soluble"], answer: "D" },
    { number: 16, kind: "Theory", prompt: "Explain the difference between a hygroscopic substance and a deliquescent substance.", answer: "A hygroscopic substance absorbs water vapour from the air, but it does not have to dissolve in it. A deliquescent substance absorbs enough water from the air to dissolve completely and form a solution." },
    { number: 17, kind: "Theory", prompt: "Use the solubility rules to say whether each of these is soluble or insoluble in water: barium sulphate, sodium carbonate, lead(II) nitrate and silver chloride.", answer: "Barium sulphate is insoluble. Sodium carbonate is soluble, because sodium salts are soluble. Lead(II) nitrate is soluble, because all nitrates are soluble. Silver chloride is insoluble." },
    { number: 18, kind: "Theory", prompt: "Describe a test to show that a crystal of hydrated copper(II) sulphate contains water of crystallisation.", answer: "Heat a few crystals in a dry test tube. Water droplets condense on the cooler upper part of the tube, and the blue crystals turn to a white powder. Adding a few drops of water to the white powder turns it blue again, which shows that the water was part of the crystal." },
    { number: 19, kind: "Theory", prompt: "Calculate the molar mass of washing soda, Na₂CO₃·10H₂O. Use Na = 23, C = 12, O = 16 and H = 1 g mol⁻¹.", answer: "Na₂CO₃ = (2 × 23) + 12 + (3 × 16) = 106 g mol⁻¹. 10H₂O = 10 × 18 = 180 g mol⁻¹. Total = 106 + 180 = 286 g mol⁻¹." },
    { number: 20, kind: "Theory", prompt: "Explain why sodium hydroxide pellets must be kept in a tightly closed container.", answer: "Sodium hydroxide is deliquescent, so it absorbs water from the air. If the container is left open, the pellets become wet, then dissolve, and the solid is spoiled. A tightly closed container keeps the pellets dry." },
  ] as PracticeQuestion[],
};
