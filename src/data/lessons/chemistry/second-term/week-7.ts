import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const chem2Week7: Lesson = {
  id: "ss1-second-chemistry-week-7",
  week: "Week 07",
  title: "Acids: properties, reactions and safe dilution",
  subtitle: "Recognise acids by their properties, write the equations for their reactions with metals and carbonates, and handle them safely.",
  source: "Written by Edify for the SS1 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the properties of acids, and the pH of an acidic solution.",
    "Write word and balanced equations for the reactions of acids with metals and with carbonates.",
    "Name the salt formed from a given acid, and identify the gas produced in each reaction.",
    "Explain why acids conduct electricity, and handle acids safely when diluting them.",
  ],
  sections: [
    {
      heading: "1. What makes a substance an acid",
      paragraphs: [
        "An acid is a substance that produces hydrogen ions (H⁺) when it dissolves in water. Acids turn blue litmus paper red, and their solutions have a pH below 7. Common acids include hydrochloric acid (HCl), sulphuric acid (H₂SO₄) and nitric acid (HNO₃). Ethanoic acid (CH₃COOH), found in vinegar, and citric acid, found in lemons, are weak acids: they are only partly ionised in water.",
        "Acids conduct electricity when they dissolve, because the ions they form can move through the solution. Never taste a substance to test whether it is an acid. The sour taste of foods comes from weak acids, and laboratory acids can cause serious burns.",
      ],
      points: [
        "Acids produce H⁺ ions in water.",
        "Blue litmus turns red; pH is below 7.",
        "Strong acids: HCl, H₂SO₄, HNO₃. Weak acids: CH₃COOH, citric acid.",
      ],
    },
    {
      heading: "2. Acids and metals",
      paragraphs: [
        "A metal that is above hydrogen in the reactivity series reacts with dilute acid to give a salt and hydrogen. Magnesium and dilute hydrochloric acid give magnesium chloride and hydrogen: Mg + 2HCl → MgCl₂ + H₂. Copper is below hydrogen in the reactivity series, so it does not react with dilute hydrochloric acid.",
        "To test for hydrogen, hold a lighted splint at the mouth of the test tube. The gas burns with a squeaky pop.",
      ],
    },
    {
      heading: "3. Acids and carbonates",
      paragraphs: [
        "Acids react with metal carbonates to give a salt, water and carbon dioxide: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. One mole of calcium carbonate needs two moles of hydrochloric acid.",
        "To test for carbon dioxide, pass the gas into limewater. It turns milky, because calcium carbonate is formed.",
      ],
      points: [
        "Acid + metal → salt + hydrogen.",
        "Acid + carbonate → salt + water + carbon dioxide.",
        "Names: hydrochloric acid gives chlorides; sulphuric acid gives sulphates; nitric acid gives nitrates.",
      ],
    },
    {
      heading: "4. Diluting acids safely",
      paragraphs: [
        "When you dilute a concentrated acid, add the acid slowly to the water while stirring. The mixing releases a great deal of heat. If water is poured into the concentrated acid, the heat boils the water on the surface, and the acid can spatter onto the skin or eyes. Wear goggles and gloves.",
      ],
      warning: "Always add acid to water, never water to acid.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Acids produce hydrogen ions in water, and they turn blue litmus red.",
    "Copper does not react with dilute hydrochloric acid, because it is below hydrogen in the reactivity series.",
    "Limewater turns milky in carbon dioxide.",
    "Hydrochloric acid gives chlorides, sulphuric acid gives sulphates and nitric acid gives nitrates.",
    "Always add acid to water, never water to acid.",
  ],
  summary:
    "Acids produce H⁺ ions in water, turn blue litmus red and have a pH below 7. They react with reactive metals to give a salt and hydrogen, and with carbonates to give a salt, water and carbon dioxide. The name of the salt depends on the acid. When diluting, always add acid to water.",
  quick: {
    intro: "Week 7 revision sheet. Acids, their reactions and safe dilution.",
    blocks: [
      {
        heading: "1. Properties",
        points: [
          "H⁺ ions in water; blue litmus red; pH below 7.",
          "Strong: HCl, H₂SO₄, HNO₃. Weak: CH₃COOH.",
        ],
      },
      {
        heading: "2. Reactions",
        points: [
          "Metal + acid → salt + hydrogen (squeaky pop).",
          "Carbonate + acid → salt + water + CO₂ (milky limewater).",
        ],
      },
      {
        heading: "3. Salt names",
        points: [
          "HCl → chloride; H₂SO₄ → sulphate; HNO₃ → nitrate.",
        ],
        warning: "Always add acid to water, never water to acid.",
      },
    ],
    likely: [
      { question: "What is the test for hydrogen?", answer: "A lighted splint gives a squeaky pop." },
      { question: "What salt is formed from hydrochloric acid?", answer: "A chloride." },
      { question: "What gas is formed when a carbonate reacts with an acid?", answer: "Carbon dioxide." },
      { question: "Why is copper not attacked by dilute hydrochloric acid?", answer: "Copper is below hydrogen in the reactivity series." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Blue litmus paper turns which colour in an acid?", options: ["red", "blue", "green", "colourless"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The pH of an acid is", options: ["less than 7", "greater than 7", "exactly 7", "always 14"], answer: "A" },
    { number: 3, kind: "Objective", prompt: "Which of these is a strong acid?", options: ["ethanoic acid", "citric acid", "hydrochloric acid", "carbonic acid"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "The salt formed from hydrochloric acid is called a", options: ["sulphate", "chloride", "nitrate", "carbonate"], answer: "B" },
    { number: 5, kind: "Objective", prompt: "The salt formed from sulphuric acid is a", options: ["sulphate", "chloride", "nitrate", "phosphate"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Magnesium reacts with dilute hydrochloric acid to form magnesium chloride and", options: ["oxygen", "carbon dioxide", "water only", "hydrogen"], answer: "D" },
    { number: 7, kind: "Objective", prompt: "Hydrogen gas is identified by", options: ["a glowing splint that bursts back into flame", "limewater that turns milky when the gas is bubbled through", "damp litmus paper that turns blue in the gas", "a lighted splint making a squeaky pop"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "Copper does not react with dilute hydrochloric acid because copper is", options: ["below hydrogen in the reactivity series", "too heavy to be attacked by a dilute acid", "magnetic, so it does not react with acids", "a non-metal that cannot form positive ions"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "A metal carbonate reacts with an acid to give a gas that turns limewater milky. The gas is", options: ["carbon dioxide", "oxygen, which relights a glowing splint", "hydrogen, which burns with a squeaky pop", "nitrogen, which puts out a lighted splint"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "In CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂, the number of moles of HCl needed to react with 1 mol of CaCO₃ is", options: ["3", "2", "1", "0.5"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Which of these is a weak acid?", options: ["ethanoic acid", "hydrochloric acid", "sulphuric acid", "nitric acid"], answer: "A" },
    { number: 12, kind: "Objective", prompt: "Hydrochloric acid conducts electricity because it contains", options: ["free electrons", "metal atoms", "magnets", "mobile ions"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Which ion gives acids their acidic properties?", options: ["OH⁻", "Na⁺", "Cl⁻", "H⁺"], answer: "D" },
    { number: 14, kind: "Objective", prompt: "Neutralising hydrochloric acid with sodium hydroxide gives", options: ["sodium chloride and hydrogen", "sodium hydroxide and water", "sodium chloride and carbon dioxide", "sodium chloride and water"], answer: "D" },
    { number: 15, kind: "Objective", prompt: "Lemon juice is acidic mainly because it contains", options: ["sodium chloride", "citric acid", "sucrose", "ethanol"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "Write the word equation and the balanced symbol equation for the reaction of magnesium with dilute sulphuric acid.", answer: "Word: magnesium + sulphuric acid → magnesium sulphate + hydrogen. Symbols: Mg + H₂SO₄ → MgSO₄ + H₂." },
    { number: 17, kind: "Theory", prompt: "A gas is produced when a metal carbonate reacts with an acid. Describe how you would test the gas, and state the observation.", answer: "Pass the gas into limewater. The limewater turns milky, which shows that the gas is carbon dioxide. The milkiness is caused by a precipitate of calcium carbonate." },
    { number: 18, kind: "Theory", prompt: "Explain what happens to the pH of an acid when it is diluted with water.", answer: "Diluting an acid reduces the concentration of H⁺ ions, so the pH rises. It rises towards 7 but stays below 7, because the solution is still acidic however much water is added." },
    { number: 19, kind: "Theory", prompt: "A student pours water into concentrated sulphuric acid. Explain why this is dangerous, and describe the correct method for diluting the acid.", answer: "Mixing concentrated acid and water releases a lot of heat. Pouring water into the acid makes the water boil on the surface, and the acid can spatter onto the skin or eyes. The correct method is to add the acid slowly to the water, stirring all the time, with goggles and gloves on." },
    { number: 20, kind: "Theory", prompt: "0.24 g of magnesium (molar mass 24 g mol⁻¹) reacts completely with excess dilute hydrochloric acid. Calculate the volume of hydrogen produced at STP.", answer: "Moles of Mg = 0.24 ÷ 24 = 0.01 mol. Mg + 2HCl → MgCl₂ + H₂, so 0.01 mol of H₂ is produced. Volume at STP = 0.01 × 22.4 dm³ = 0.224 dm³." },
  ] as PracticeQuestion[],
};
