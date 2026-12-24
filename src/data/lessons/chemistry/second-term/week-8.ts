import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const chem2Week8: Lesson = {
  id: "ss1-second-chemistry-week-8",
  week: "Week 08",
  title: "Bases, alkalis and the pH scale",
  subtitle: "Learn what bases and alkalis are, how neutralisation works, and how to read the pH scale correctly.",
  source: "Written by Edify for the SS1 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a base and an alkali, and give examples of each.",
    "Write balanced equations for neutralisation reactions.",
    "Read the pH scale, and state which direction means more acidic.",
    "Describe the colour changes of common indicators in acids and alkalis.",
  ],
  sections: [
    {
      heading: "1. Bases and alkalis",
      paragraphs: [
        "A base is a substance that reacts with an acid to form a salt and water. Many bases are metal oxides or metal hydroxides. An alkali is a base that dissolves in water. Sodium hydroxide (NaOH), potassium hydroxide (KOH) and ammonia solution are alkalis. Alkaline solutions contain hydroxide ions (OH⁻) and feel soapy. They are corrosive, so wear goggles and gloves when you handle them.",
      ],
      points: [
        "Base: reacts with an acid to give a salt and water.",
        "Alkali: a base that dissolves in water.",
        "Alkaline solutions contain OH⁻ ions.",
      ],
    },
    {
      heading: "2. Neutralisation",
      paragraphs: [
        "When an acid reacts with a base, the H⁺ ions of the acid and the OH⁻ ions of the base combine to form water. The other ions form a salt. Neutralisation reactions usually give out heat, so they are exothermic.",
        "Examples: NaOH + HCl → NaCl + H₂O. Copper(II) oxide reacts with sulphuric acid to give copper(II) sulphate and water: CuO + H₂SO₄ → CuSO₄ + H₂O. Calcium hydroxide needs two moles of hydrochloric acid for each mole of base: Ca(OH)₂ + 2HCl → CaCl₂ + 2H₂O.",
      ],
    },
    {
      heading: "3. The pH scale",
      paragraphs: [
        "The pH scale runs from 0 to 14. A solution with pH below 7 is acidic, pH 7 is neutral (for example, pure water at 25 °C), and pH above 7 is alkaline. A lower pH means more hydrogen ions, so pH 2 is more acidic than pH 4. Each drop of one pH unit means ten times more H⁺ ions. So pH 2 has 100 times the H⁺ concentration of pH 4.",
      ],
      points: [
        "pH below 7: acidic. pH 7: neutral. pH above 7: alkaline.",
        "Lower pH = more H⁺ = more acidic.",
        "One pH unit is a factor of ten in H⁺ concentration.",
      ],
      warning: "Remember the direction: the smaller the pH number, the more acidic the solution.",
    },
    {
      heading: "4. Indicators",
      paragraphs: [
        "Litmus is red in acid and blue in alkali. Methyl orange is red in acid and yellow in alkali. Phenolphthalein is colourless in acid and pink in alkali. Universal indicator gives a range of colours across the pH scale; it is green at about pH 7, red at low pH and violet at high pH. Ammonia gas turns damp red litmus paper blue.",
      ],
    },
    {
      heading: "5. Worked example: neutralisation",
      paragraphs: [
        "A neutralisation question gives you a volume and a concentration, and asks for a mass or a volume of the other reagent. Work in moles. Moles = concentration (mol dm⁻³) × volume (dm³). Convert 25.0 cm³ to 0.025 dm³ first.",
        "Example: 25.0 cm³ of 0.10 mol dm⁻³ hydrochloric acid is neutralised by sodium hydroxide. Moles of HCl = 0.10 × 0.025 = 0.0025 mol. The equation NaOH + HCl → NaCl + H₂O is in a 1:1 ratio, so 0.0025 mol of NaOH is needed.",
      ],
    },
    {
      heading: "6. Reading pH from hydrogen ion concentration",
      paragraphs: [
        "The pH is the negative logarithm of the hydrogen ion concentration: pH = −log[H⁺]. A solution with [H⁺] = 1 × 10⁻³ mol dm⁻³ has pH 3. Each fall of one pH unit means ten times more hydrogen ions, so a solution of pH 3 has ten times the hydrogen ion concentration of pH 4, and a thousand times that of pH 6.",
        "You do not need a calculator for simple cases. Remember that a concentration of 10⁻ⁿ mol dm⁻³ gives pH n, for whole-number powers of ten.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Alkaline solutions contain hydroxide ions, OH⁻.",
    "A lower pH means more hydrogen ions and a more acidic solution.",
    "Each pH unit is a tenfold change in H⁺ concentration.",
    "Neutralisation usually releases heat, so it is exothermic.",
    "Phenolphthalein is pink in alkali and colourless in acid.",
    "Universal indicator is green at about pH 7.",
  ],
  summary:
    "A base reacts with an acid to form a salt and water; an alkali is a soluble base. In neutralisation, H⁺ and OH⁻ combine to form water. The pH scale runs from 0 to 14: a smaller pH means more acidic, and each unit is a tenfold change in H⁺ concentration. Indicators change colour across the scale.",
  quick: {
    intro: "Week 8 revision sheet. Bases, neutralisation and pH.",
    blocks: [
      {
        heading: "1. Bases and alkalis",
        points: [
          "Base: reacts with acid to give salt and water.",
          "Alkali: a base that dissolves; contains OH⁻.",
        ],
      },
      {
        heading: "2. pH",
        points: [
          "Below 7 acidic; 7 neutral; above 7 alkaline.",
          "Lower pH = more acidic; one unit = tenfold change in H⁺.",
        ],
        warning: "The smaller the pH number, the more acidic.",
      },
      {
        heading: "3. Indicators",
        points: [
          "Phenolphthalein: colourless in acid, pink in alkali.",
          "Methyl orange: red in acid, yellow in alkali.",
        ],
      },
    ],
    likely: [
      { question: "What is an alkali?", answer: "A base that dissolves in water." },
      { question: "Which has the lower pH, a solution of pH 2 or pH 4?", answer: "pH 2, which is more acidic and has 100 times the H⁺ concentration." },
      { question: "What colour is phenolphthalein in an alkali?", answer: "Pink." },
      { question: "What are the products of neutralisation?", answer: "A salt and water." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "What is the name for a soluble base?", options: ["acid", "salt", "indicator", "alkali"], answer: "D" },
    { number: 2, kind: "Objective", prompt: "The pH of pure water at 25 °C is", options: ["0", "1", "7", "14"], answer: "C" },
    { number: 3, kind: "Objective", prompt: "Which solution has the lowest pH?", options: ["pH 7", "pH 2", "pH 9", "pH 12"], answer: "B" },
    { number: 4, kind: "Objective", prompt: "A solution of pH 2 has how many times more hydrogen ions than a solution of pH 4?", options: ["100 times", "10 times", "4 times", "2 times"], answer: "A" },
    { number: 5, kind: "Objective", prompt: "Copper(II) oxide reacts with sulphuric acid to form", options: ["copper(II) sulphate and water", "copper(II) sulphate and hydrogen", "copper and water", "copper(II) chloride and water"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Phenolphthalein indicator turns which colour in an alkali?", options: ["colourless", "pink", "red", "green"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Methyl orange turns which colour in an acid?", options: ["yellow", "pink", "blue", "red"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "Universal indicator shows which colour at pH 7?", options: ["red", "violet", "orange", "green"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "The number of moles of HCl needed to neutralise 1 mol of calcium hydroxide, Ca(OH)₂, is", options: ["1", "2", "3", "4"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "Which of these is NOT a base?", options: ["sodium hydroxide", "ammonia solution", "copper(II) oxide", "hydrochloric acid"], answer: "D" },
    { number: 11, kind: "Objective", prompt: "Damp red litmus paper turns blue in the presence of", options: ["an acid", "carbon dioxide", "ammonia gas", "hydrogen"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Alkaline solutions contain", options: ["OH⁻ ions", "H⁺ ions", "Cl⁻ ions only", "no ions"], answer: "A" },
    { number: 13, kind: "Objective", prompt: "Neutralisation reactions are usually", options: ["exothermic", "endothermic", "photochemical", "explosive"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "A solution has a pH of 12. Compared with a solution of pH 10, its hydroxide ion concentration is", options: ["100 times smaller", "100 times greater", "10 times greater", "the same"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "The pH scale measures the", options: ["mass of the solution in grams per cubic decimetre", "concentration of hydrogen ions", "volume of a gas collected over water", "boiling point of the solution at sea level"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "Write the balanced symbol equation for the reaction of sodium hydroxide with sulphuric acid to form sodium sulphate and water.", answer: "2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O. Two moles of NaOH are needed for each mole of H₂SO₄." },
    { number: 17, kind: "Theory", prompt: "Explain why pure water at 25 °C has a pH of 7 and is described as neutral.", answer: "Water ionises slightly, so that the concentrations of hydrogen ions and hydroxide ions are equal, each 1 × 10⁻⁷ mol dm⁻³ at 25 °C. Equal H⁺ and OH⁻ concentrations make the solution neutral, which is pH 7." },
    { number: 18, kind: "Theory", prompt: "Calculate the mass of sodium hydroxide (molar mass 40 g mol⁻¹) needed to neutralise 0.10 mol of hydrochloric acid.", answer: "NaOH + HCl → NaCl + H₂O, so the mole ratio is 1:1. Moles of NaOH = 0.10 mol. Mass = 0.10 × 40 = 4.0 g." },
    { number: 19, kind: "Theory", prompt: "Explain why universal indicator can show a range of colours across the pH scale, while litmus only shows red or blue.", answer: "Universal indicator is a mixture of dyes, and each dye changes colour at a different pH. As the pH changes, a different dye dominates, so the colour changes gradually across the scale. Litmus has only one colour change, from red in acid to blue in alkali, so it cannot show the full range." },
    { number: 20, kind: "Theory", prompt: "Describe the precautions to take when you handle sodium hydroxide solution in the laboratory.", answer: "Wear goggles and gloves, because sodium hydroxide is corrosive and can damage the eyes and skin. Do not touch the solid or solution with bare hands. Wash any spill with plenty of water. Store the solution in a labelled, tightly closed bottle." },
  ] as PracticeQuestion[],
};
