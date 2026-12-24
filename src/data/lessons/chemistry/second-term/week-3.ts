import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const chem2Week3: Lesson = {
  id: "ss1-second-chemistry-week-3",
  week: "Week 03",
  title: "Gas laws (Part 3): Avogadro's law, molar volume and the ideal gas equation",
  subtitle: "Count molecules and moles in gases, use the molar volume at stated conditions, and calculate with PV = nRT and Graham's law of diffusion.",
  source: "Written by Edify for the SS1 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "State Avogadro's law and explain why equal volumes of gases contain equal numbers of molecules.",
    "State the molar volume at STP and at room temperature and pressure, and use it to find moles of a gas.",
    "Use PV = nRT with SI units.",
    "Use Graham's law to compare the rates of diffusion of two gases.",
  ],
  sections: [
    {
      heading: "1. Avogadro's law",
      paragraphs: [
        "Avogadro's law says that equal volumes of different gases, measured at the same temperature and pressure, contain equal numbers of molecules. So for a gas at constant temperature and pressure, the volume is directly proportional to the number of moles: V ∝ n. The molecules of different gases may have different masses, so equal volumes usually have different masses.",
      ],
    },
    {
      heading: "2. Molar volume",
      paragraphs: [
        "The molar volume is the volume occupied by one mole of any gas. Its value depends on the conditions, so always state them. At STP (0 °C, which is 273 K, and 1 atm, which is 101 kPa), the molar volume is 22.4 dm³ mol⁻¹. At room temperature and pressure (25 °C, which is 298 K, and 1 atm), it is about 24.0 dm³ mol⁻¹.",
        "To find the number of moles, divide the volume by the molar volume. Example: 11.2 dm³ of oxygen at STP contains 11.2 ÷ 22.4 = 0.5 mol.",
      ],
      points: [
        "STP: 273 K and 101 kPa; molar volume 22.4 dm³ mol⁻¹.",
        "r.t.p.: about 24.0 dm³ mol⁻¹.",
      ],
    },
    {
      heading: "3. The ideal gas equation",
      paragraphs: [
        "The ideal gas equation is PV = nRT, where P is pressure in pascals (Pa), V is volume in cubic metres (m³), n is the number of moles, R is the gas constant, 8.31 J mol⁻¹ K⁻¹, and T is the temperature in kelvin (K). Using these SI units gives an answer in SI units. To convert, 1 m³ = 1000 dm³.",
        "Example: find the volume of 1 mol of gas at 273 K and 101 325 Pa. V = nRT ÷ P = (1 × 8.31 × 273) ÷ 101 325 = 0.0224 m³ = 22.4 dm³. This matches the STP molar volume.",
      ],
    },
    {
      heading: "4. Graham's law of diffusion",
      paragraphs: [
        "Graham's law says that the rate of diffusion of a gas is inversely proportional to the square root of its molar mass (or of its density at the same conditions). Lighter gases diffuse faster. Rate₁ ÷ Rate₂ = √(M₂ ÷ M₁).",
        "Example: compare hydrogen (M = 2 g mol⁻¹) with oxygen (M = 32 g mol⁻¹). Rate of hydrogen ÷ rate of oxygen = √(32 ÷ 2) = √16 = 4. Hydrogen diffuses four times as fast.",
      ],
    },
    {
      heading: "5. Worked examples: from mass to volume",
      paragraphs: [
        "To find the volume of a gas from its mass, first find the number of moles with n = mass ÷ molar mass. Then multiply by the molar volume, if the gas is at STP. Example: find the volume at STP of 8.8 g of carbon dioxide (molar mass 44 g mol⁻¹). Moles = 8.8 ÷ 44 = 0.2 mol. Volume = 0.2 × 22.4 = 4.48 dm³.",
        "Going the other way, 1.5 dm³ of a gas collected at STP contains 1.5 ÷ 22.4 = 0.067 mol. The molar volume only applies at the stated conditions. If a gas is measured at room temperature and pressure, use 24.0 dm³ mol⁻¹ and say so in your working.",
      ],
    },
    {
      heading: "6. Diffusion in a tube",
      paragraphs: [
        "Put cotton wool soaked in concentrated ammonia solution at one end of a long glass tube, and cotton wool soaked in concentrated hydrochloric acid at the other end. The two gases diffuse along the tube and meet. A white ring of ammonium chloride forms where they meet, and it is closer to the hydrochloric acid end.",
        "The ring is closer to the hydrochloric acid because ammonia (molar mass 17) is lighter than hydrogen chloride (molar mass 36.5), so it diffuses faster. The rate ratio is √(36.5 ÷ 17) = 1.47. Ammonia moves about 1.5 times as fast, so it travels further before it meets the hydrogen chloride.",
      ],
      warning: "Concentrated ammonia and hydrochloric acid give off fumes that irritate the eyes and lungs. Do this experiment only with the teacher’s supervision and a fume cupboard.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Equal volumes of gases at the same temperature and pressure contain equal numbers of molecules.",
    "The molar volume at STP is 22.4 dm³ mol⁻¹, and at room temperature and pressure it is about 24.0 dm³ mol⁻¹.",
    "In PV = nRT, the temperature must be in kelvin and the pressure in pascals.",
    "Lighter gases diffuse faster. Hydrogen diffuses four times as fast as oxygen.",
    "1 m³ is 1000 dm³.",
  ],
  summary:
    "Avogadro's law: equal volumes of gases at the same temperature and pressure contain equal numbers of molecules. The molar volume at STP is 22.4 dm³ mol⁻¹. The ideal gas equation PV = nRT uses SI units, with the temperature in kelvin. Graham's law: the rate of diffusion is inversely proportional to the square root of the molar mass.",
  quick: {
    intro: "Week 3 revision sheet. Avogadro, molar volume, PV = nRT and Graham.",
    blocks: [
      {
        heading: "1. Avogadro and molar volume",
        points: [
          "Equal volumes, same T and P: equal numbers of molecules.",
          "STP: 22.4 dm³ mol⁻¹; r.t.p.: about 24.0 dm³ mol⁻¹.",
        ],
        warning: "State the conditions with any molar volume.",
      },
      {
        heading: "2. PV = nRT",
        points: [
          "P in Pa, V in m³, T in K, R = 8.31.",
        ],
        memory: "1 m³ = 1000 dm³.",
      },
      {
        heading: "3. Graham's law",
        points: [
          "Rate ∝ 1/√M.",
          "H₂ diffuses 4 times as fast as O₂.",
        ],
      },
    ],
    likely: [
      { question: "What is the molar volume of a gas at STP?", answer: "22.4 dm³ mol⁻¹." },
      { question: "How many moles are in 11.2 dm³ of gas at STP?", answer: "0.5 mol." },
      { question: "In PV = nRT, what unit must the temperature be in?", answer: "Kelvin." },
      { question: "How does the rate of diffusion of a gas depend on its molar mass?", answer: "It is inversely proportional to the square root of the molar mass." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Avogadro's law states that equal volumes of gases at the same temperature and pressure contain equal numbers of", options: ["grams", "atoms", "molecules", "densities"], answer: "C" },
    { number: 2, kind: "Objective", prompt: "The molar volume of a gas at STP is", options: ["24.0 cm³", "22.4 dm³", "11.2 dm³", "22.4 cm³"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "The volume occupied by 0.5 mol of a gas at STP is", options: ["44.8 dm³", "22.4 dm³", "11.2 dm³", "5.6 dm³"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "The volume of 4 g of hydrogen (molar mass 2 g mol⁻¹) at STP is", options: ["89.6 dm³", "44.8 dm³", "22.4 dm³", "2.24 dm³"], answer: "B" },
    { number: 5, kind: "Objective", prompt: "The ideal gas equation is", options: ["PV = nR/T", "P = nRT", "V = PT/n", "PV = nRT"], answer: "D" },
    { number: 6, kind: "Objective", prompt: "In the ideal gas equation PV = nRT, the temperature T must be in", options: ["degrees Celsius", "degrees Fahrenheit", "kelvin", "joules"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "According to Graham's law, the rate of diffusion of a gas is", options: ["inversely proportional to the square root of its molar mass", "proportional to its molar mass, so heavier gases diffuse faster", "the same for all gases at the same temperature and pressure", "inversely proportional to its molar mass"], answer: "A" },
    { number: 8, kind: "Objective", prompt: "Which gas diffuses fastest?", options: ["oxygen (M = 32)", "carbon dioxide (M = 44)", "nitrogen dioxide (M = 46)", "hydrogen (M = 2)"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Hydrogen diffuses how many times faster than oxygen?", options: ["32 times", "16 times", "4 times", "2 times"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "The number of moles in 11.2 dm³ of gas at STP is", options: ["2 mol", "1 mol", "0.5 mol", "0.25 mol"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "The volume occupied by 0.25 mol of gas at STP is", options: ["2.8 dm³", "5.6 dm³", "11.2 dm³", "22.4 dm³"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "The molar volume of a gas at room temperature and pressure (25 °C and 1 atm) is about", options: ["1.0 dm³", "12.0 dm³", "22.4 dm³", "24.0 dm³"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "The number of molecules in 22.4 dm³ of any gas at STP is", options: ["6.02 × 10²²", "2.24 × 10²³", "22.4", "6.02 × 10²³"], answer: "D" },
    { number: 14, kind: "Objective", prompt: "In the ideal gas equation with SI units, the pressure P is measured in", options: ["atmospheres", "millimetres of mercury", "pascals", "bars"], answer: "C" },
    { number: 15, kind: "Objective", prompt: "Which conversion is correct?", options: ["1 m³ = 10 dm³", "1 m³ = 100 dm³", "1 m³ = 10 000 dm³", "1 m³ = 1000 dm³"], answer: "D" },
    { number: 16, kind: "Theory", prompt: "Calculate the volume at STP occupied by 8 g of oxygen (molar mass 32 g mol⁻¹).", answer: "Moles = 8 ÷ 32 = 0.25 mol. Volume = 0.25 × 22.4 = 5.6 dm³ at STP." },
    { number: 17, kind: "Theory", prompt: "Calculate the number of moles in 2.8 dm³ of a gas measured at STP.", answer: "Moles = volume ÷ molar volume at STP = 2.8 ÷ 22.4 = 0.125 mol. Each mole of any gas occupies 22.4 dm³ at STP, so divide the volume by 22.4." },
    { number: 18, kind: "Theory", prompt: "Calculate the volume, in dm³, of 1 mol of an ideal gas at 300 K and 101 325 Pa. Use R = 8.31 J mol⁻¹ K⁻¹.", answer: "V = nRT ÷ P = (1 × 8.31 × 300) ÷ 101 325 = 0.0246 m³ = 24.6 dm³." },
    { number: 19, kind: "Theory", prompt: "State Graham's law. Calculate how many times faster methane (molar mass 16) diffuses than carbon dioxide (molar mass 44) under the same conditions.", answer: "Graham's law: the rate of diffusion is inversely proportional to the square root of the molar mass. Rate of CH₄ ÷ rate of CO₂ = √(44 ÷ 16) = √2.75 = 1.66. Methane diffuses about 1.7 times as fast." },
    { number: 20, kind: "Theory", prompt: "Explain why equal volumes of hydrogen and oxygen at STP contain the same number of molecules but have different masses.", answer: "Avogadro's law says that equal volumes of gases at the same temperature and pressure contain equal numbers of molecules. Each molecule of oxygen (O₂, molar mass 32) is heavier than each molecule of hydrogen (H₂, molar mass 2), so equal numbers of molecules have different total masses. The mass of 22.4 dm³ of oxygen is therefore 16 times that of hydrogen." },
  ] as PracticeQuestion[],
};
