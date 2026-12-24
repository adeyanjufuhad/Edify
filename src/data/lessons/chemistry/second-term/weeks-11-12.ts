import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const chem2Weeks1112: Lesson = {
  id: "ss1-second-chemistry-weeks-11-12",
  week: "Weeks 11–12",
  title: "Revision and examination: gases, separation, acids, bases, salts and water",
  subtitle: "A revision guide to the second term's chemistry, followed by a mock examination in the usual objective and theory format.",
  source: "Written by Edify as revision for the SS1 Second Term Chemistry scheme of work. The revision notes and the mock examination are original.",
  objectives: [
    "Use Boyle's, Charles' and the combined gas laws with temperatures in kelvin.",
    "Use the molar volume at stated conditions, and PV = nRT with SI units.",
    "Choose and order separation methods for a mixture.",
    "Write neutralisation, acid and carbonate equations, and use the pH scale correctly.",
    "Use the solubility rules, and describe the terms deliquescent, hygroscopic and efflorescent.",
    "Explain temporary and permanent hardness, and sit a timed mock examination.",
  ],
  sections: [
    {
      heading: "1. Revision: gases",
      paragraphs: [
        "Boyle's law: at constant temperature, P₁V₁ = P₂V₂. Charles' law: at constant pressure, V₁/T₁ = V₂/T₂. The pressure law: at constant volume, P₁/T₁ = P₂/T₂. The combined law: P₁V₁/T₁ = P₂V₂/T₂. Every temperature must be in kelvin (°C + 273). The molar volume is 22.4 dm³ mol⁻¹ at STP (273 K and 101 kPa) and about 24.0 dm³ mol⁻¹ at room temperature and pressure. In PV = nRT, use Pa, m³, K and R = 8.31 J mol⁻¹ K⁻¹. Graham's law: the rate of diffusion is proportional to 1/√M.",
      ],
      points: [
        "Convert to kelvin before any gas calculation.",
        "State the conditions with any molar volume.",
      ],
    },
    {
      heading: "2. Revision: separation",
      paragraphs: [
        "Filtration uses particle size. Decantation and flotation use density. Magnets use magnetism. Sublimation uses a solid that changes straight to a gas. Crystallisation uses solubility that changes with temperature. Distillation uses boiling points. Chromatography uses attraction to the paper and solubility in the solvent. For a mixture of three or more parts, use a magnet first, then density methods, then dissolve, filter and evaporate. Percentage recovery = (mass recovered ÷ original mass) × 100%.",
      ],
    },
    {
      heading: "3. Revision: acids, bases and salts",
      paragraphs: [
        "Acids produce H⁺ ions, turn blue litmus red and have a pH below 7. Acid + metal → salt + hydrogen. Acid + carbonate → salt + water + carbon dioxide. A base reacts with an acid to give a salt and water. Alkalis are soluble bases and contain OH⁻ ions. On the pH scale, a smaller number means more acidic, and each unit is a tenfold change in H⁺ concentration. Salts are named from the acid: chlorides, sulphates and nitrates. All nitrates are soluble. Deliquescent substances absorb enough water to dissolve; hygroscopic substances absorb water vapour; efflorescent substances lose water of crystallisation to dry air.",
      ],
      warning: "Always add acid to water, never water to acid. Never heat a flammable solvent over a naked flame.",
    },
    {
      heading: "4. Revision: water",
      paragraphs: [
        "Hard water contains Ca²⁺ or Mg²⁺ ions. Temporary hardness, from hydrogencarbonates, is removed by boiling. Permanent hardness, from sulphates and chlorides, is removed by washing soda, Na₂CO₃·10H₂O. Water is treated by screening, sedimentation with alum, filtration and chlorination. Distilled water is made by simple distillation and contains no dissolved salts.",
      ],
    },
    {
      heading: "5. Using the mock examination",
      paragraphs: [
        "Sit the examination under timed conditions, writing your answers before you read the answer key. Mark your work, then review any topic where you lost marks. The examination has 22 objective questions and 8 theory questions, in the same format as the topic weeks.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Every gas law calculation uses the kelvin temperature.",
    "The molar volume at STP is 22.4 dm³ mol⁻¹, and at room temperature and pressure it is about 24.0 dm³ mol⁻¹.",
    "Graham's law: the rate of diffusion is inversely proportional to the square root of the molar mass.",
    "A smaller pH means a more acidic solution.",
    "All nitrates are soluble.",
    "Permanent hardness cannot be removed by boiling.",
  ],
  summary:
    "This revision covers gas laws with kelvin temperatures, the molar volume and PV = nRT, separation methods and their order, acids, bases and the pH scale, salts and their solubility, and water hardness and treatment. Practise the calculations and the equations, then sit the mock examination under timed conditions.",
  quick: {
    intro: "Weeks 11–12 quick revision. Read this before the mock examination.",
    blocks: [
      {
        heading: "1. Gases",
        points: [
          "P₁V₁ = P₂V₂; V₁/T₁ = V₂/T₂; P₁/T₁ = P₂/T₂.",
          "STP molar volume 22.4 dm³ mol⁻¹.",
        ],
        warning: "Temperatures in kelvin.",
      },
      {
        heading: "2. Acids, bases, pH",
        points: [
          "Acid + metal → salt + H₂; acid + carbonate → salt + water + CO₂.",
          "Lower pH = more acidic.",
        ],
        warning: "Always add acid to water.",
      },
      {
        heading: "3. Salts and water",
        points: [
          "All nitrates soluble; BaSO₄ and AgCl insoluble.",
          "Temporary hardness: boil. Permanent hardness: washing soda.",
        ],
      },
    ],
    likely: [
      { question: "What is the molar volume of a gas at STP?", answer: "22.4 dm³ mol⁻¹." },
      { question: "What is the pH direction for more acidic?", answer: "A smaller pH number." },
      { question: "How is temporary hardness removed?", answer: "By boiling." },
      { question: "Which salt is insoluble: barium sulphate or sodium sulphate?", answer: "Barium sulphate." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A gas at constant temperature has its pressure doubled. Its volume", options: ["doubles", "stays the same", "quadruples", "halves"], answer: "D" },
    { number: 2, kind: "Objective", prompt: "The temperature −73 °C in kelvin is", options: ["346 K", "273 K", "200 K", "−73 K"], answer: "C" },
    { number: 3, kind: "Objective", prompt: "A gas occupies 2 dm³ at 400 K and constant pressure. When it is cooled to 200 K, its volume becomes", options: ["0.5 dm³", "1 dm³", "2 dm³", "4 dm³"], answer: "B" },
    { number: 4, kind: "Objective", prompt: "A gas at constant volume has a pressure of 100 kPa at 250 K. Its pressure at 500 K is", options: ["50 kPa", "100 kPa", "200 kPa", "400 kPa"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "The volume occupied by 2 mol of a gas at STP is", options: ["89.6 dm³", "44.8 dm³", "22.4 dm³", "11.2 dm³"], answer: "B" },
    { number: 6, kind: "Objective", prompt: "Which gas diffuses slowest?", options: ["carbon dioxide, with a molar mass of 44 g per mole", "hydrogen gas, with a molar mass of 2 g per mole", "helium gas, with a molar mass of 4 g per mole", "ammonia gas, with a molar mass of 17 g per mole"], answer: "A" },
    { number: 7, kind: "Objective", prompt: "The gas constant R in SI units is", options: ["9.81 m s⁻², the acceleration due to gravity", "1.0 atm, the standard pressure used for gas laws", "22.4 dm³ mol⁻¹, the molar volume at STP", "8.31 J mol⁻¹ K⁻¹"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "Filtration separates an insoluble solid from a liquid because the solid particles are", options: ["larger than the pores in the filter paper", "dissolved in the liquid so that they pass through", "magnetic, so a magnet can pull them out", "less dense than the liquid, so they float off"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "Which substance sublimes when heated?", options: ["iodine", "sand", "sodium chloride", "iron"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Distillation separates water from a salt solution because", options: ["water is magnetic, so it is pulled from the salt", "the salt floats on top of the water and is skimmed off", "the salt is lighter than water and rises as vapour", "water boils at a lower temperature than the salt does"], answer: "D" },
    { number: 11, kind: "Objective", prompt: "A mixture gives 25 g of a substance from an original 40 g. The percentage recovery is", options: ["160%", "62.5%", "40%", "25%"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "Zinc oxide reacts with nitric acid to form", options: ["zinc chloride and hydrogen", "zinc sulphate and water", "zinc nitrate and water", "zinc carbonate and oxygen"], answer: "C" },
    { number: 13, kind: "Objective", prompt: "The solution with the highest concentration of hydrogen ions has a pH of", options: ["12", "9", "7", "2"], answer: "D" },
    { number: 14, kind: "Objective", prompt: "Which pair of reactants gives sodium sulphate?", options: ["NaOH + HCl", "NaOH + H₂SO₄", "NaCl + H₂SO₄", "Na + H₂O"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "At pH 13, universal indicator is", options: ["red", "violet", "green", "yellow"], answer: "B" },
    { number: 16, kind: "Objective", prompt: "A blue solid forms when copper(II) sulphate solution reacts with sodium hydroxide solution. What is the blue solid?", options: ["sodium sulphate", "sodium hydrogencarbonate", "copper(II) oxide", "copper(II) hydroxide"], answer: "D" },
    { number: 17, kind: "Objective", prompt: "Water of crystallisation is removed from a hydrated salt by", options: ["adding alum", "filtration", "heating", "chlorination"], answer: "C" },
    { number: 18, kind: "Objective", prompt: "Permanent hardness in water is caused by", options: ["calcium hydrogencarbonate", "calcium sulphate", "sodium chloride", "carbon dioxide"], answer: "B" },
    { number: 19, kind: "Objective", prompt: "The disinfectant added to water in treatment is", options: ["alum", "sand", "washing soda", "chlorine"], answer: "D" },
    { number: 20, kind: "Objective", prompt: "A gas occupies 3 dm³ at 300 K and 100 kPa. At constant pressure and 150 K, its volume is", options: ["6 dm³", "3 dm³", "1.5 dm³", "0.75 dm³"], answer: "C" },
    { number: 21, kind: "Objective", prompt: "Under the same conditions of temperature and pressure, equal volumes of two different gases contain", options: ["equal masses, because the same volume has the same weight", "equal densities, because the molecules are the same", "equal numbers of molecules", "equal molar masses, since the gases have the same formula"], answer: "C" },
    { number: 22, kind: "Objective", prompt: "The main reason a salt is described as deliquescent is that it", options: ["loses water of crystallisation when left in the air", "is insoluble in water at every temperature", "melts at room temperature and becomes a liquid", "absorbs enough water from the air to dissolve"], answer: "D" },
    { number: 23, kind: "Theory", prompt: "A gas occupies 150 cm³ at a pressure of 80 kPa at constant temperature. Calculate its volume when the pressure is increased to 120 kPa.", answer: "P₁V₁ = P₂V₂, so V₂ = (80 × 150) ÷ 120 = 100 cm³." },
    { number: 24, kind: "Theory", prompt: "A fixed mass of gas occupies 2.0 dm³ at 100 kPa and 300 K. Its pressure becomes 150 kPa and its temperature becomes 450 K. Calculate the new volume.", answer: "V₂ = P₁V₁T₂ ÷ (T₁P₂) = (100 × 2.0 × 450) ÷ (300 × 150) = 2.0 dm³." },
    { number: 25, kind: "Theory", prompt: "Calculate the volume of 0.5 mol of an ideal gas at 300 K and 101 325 Pa, in dm³. Use R = 8.31 J mol⁻¹ K⁻¹.", answer: "V = nRT ÷ P = (0.5 × 8.31 × 300) ÷ 101 325 = 0.0123 m³ = 12.3 dm³." },
    { number: 26, kind: "Theory", prompt: "Write the balanced symbol equation for the reaction of zinc carbonate with nitric acid.", answer: "ZnCO₃ + 2HNO₃ → Zn(NO₃)₂ + H₂O + CO₂. The products are zinc nitrate, water and carbon dioxide. The carbonate is in the reactant as CO₃²⁻, and it gives off carbon dioxide gas when it reacts with the acid." },
    { number: 27, kind: "Theory", prompt: "Explain the difference between a base and an alkali, and give one example of each.", answer: "A base is a substance that reacts with an acid to form a salt and water. An alkali is a base that dissolves in water. Copper(II) oxide is a base that is insoluble. Sodium hydroxide is an alkali, because it dissolves in water." },
    { number: 28, kind: "Theory", prompt: "Calculate the mass of sodium hydroxide (molar mass 40 g mol⁻¹) needed to neutralise 0.05 mol of sulphuric acid.", answer: "2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O, so 2 mol of NaOH react with 1 mol of H₂SO₄. Moles of NaOH = 0.10 mol. Mass = 0.10 × 40 = 4.0 g." },
    { number: 29, kind: "Theory", prompt: "Write the balanced equation for removing permanent hardness caused by calcium chloride with washing soda.", answer: "Na₂CO₃ + CaCl₂ → CaCO₃ + 2NaCl. The calcium carbonate is insoluble and settles out, which removes the calcium ions." },
    { number: 30, kind: "Theory", prompt: "Explain why a sample of efflorescent washing soda crumbles to a powder when left in dry air, while a sample of deliquescent sodium hydroxide becomes wet and dissolves.", answer: "Washing soda, Na₂CO₃·10H₂O, loses its water of crystallisation to dry air, so the crystal structure breaks down into a powder. Sodium hydroxide is deliquescent, so it absorbs enough water vapour from moist air to dissolve in the water it has taken up." },
  ] as PracticeQuestion[],
};
