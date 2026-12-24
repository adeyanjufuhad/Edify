import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondChemistryWeek7: Lesson = {
  id: "ss2-second-chemistry-week-7",
  week: "Week 07",
  title: "Mid-term review: weeks 1 to 6",
  subtitle: "A tight recap of equations, rate, energy, equilibrium and hydrogen, with worked examples and new practice questions.",
  source: "Written by Edify for the SS2 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Balance equations and use the mole ratio to find the amount of one substance from another.",
    "Calculate a rate of reaction from volume, mass or time data, and name the factors that change it.",
    "Calculate ΔG from ΔH, ΔS and T, and state the conditions for spontaneity.",
    "Write an expression for Kc and calculate its value, and apply Le Chatelier’s principle.",
    "Recall the preparation, properties and test for hydrogen.",
  ],
  sections: [
    {
      heading: "1. Equations and mole ratios",
      paragraphs: [
        "Balance an equation by changing coefficients, never subscripts. Worked example: Al + O₂ → Al₂O₃. Put 4 in front of Al and 2 in front of Al₂O₃ to get 4Al + O₂ → 2Al₂O₃. Oxygen is now 2 on the left and 6 on the right, so put 3 in front of O₂: 4Al + 3O₂ → 2Al₂O₃. Each element now has the same count on both sides: Al 4 and 4, O 6 and 6.",
        "The coefficients give the mole ratio. In 4Al + 3O₂ → 2Al₂O₃, 3 mol of oxygen react with 4 mol of aluminium. To find the oxygen needed for 8 mol of aluminium, multiply by 2: 6 mol of oxygen.",
      ],
    },
    {
      heading: "2. Rate and collision theory",
      paragraphs: [
        "Rate is the amount changed divided by the time taken. Worked example: a gas syringe collects 90 cm³ in 30 seconds. Rate = 90 ÷ 30 = 3 cm³/s. The factors that speed up a reaction are higher concentration, higher pressure for gases, higher temperature, a larger surface area and a catalyst. Each works through collision theory, which says that a successful collision needs enough energy (at or above the activation energy) and the correct orientation.",
      ],
      points: [
        "Concentration and pressure: more particles per unit volume, more collisions.",
        "Temperature: more particles reach the activation energy.",
        "Surface area and catalyst: more successful collisions per second.",
      ],
    },
    {
      heading: "3. Energy and spontaneity",
      paragraphs: [
        "An exothermic reaction has a negative ΔH and gives out heat. An endothermic reaction has a positive ΔH and takes in heat. Gibbs free energy is ΔG = ΔH − TΔS, with T in kelvin and ΔS in kJ/K. A reaction is spontaneous when ΔG is negative.",
        "Worked example: ΔH = +60 kJ, ΔS = +0.150 kJ/K. The temperature at which ΔG = 0 is T = 60 ÷ 0.150 = 400 K. Above 400 K, TΔS is larger than ΔH, so ΔG is negative and the reaction is spontaneous. Below 400 K, the reaction is not spontaneous.",
      ],
    },
    {
      heading: "4. Equilibrium and Kc",
      paragraphs: [
        "A reversible reaction in a closed container reaches dynamic equilibrium, when the forward and reverse rates are equal. Le Chatelier’s principle says that the position moves to oppose a change. Adding a reactant moves it toward the products. Raising the pressure moves it toward the side with fewer gas molecules. A catalyst changes only the speed of reaching equilibrium.",
        "Worked example: for N₂ + 3H₂ ⇌ 2NH₃, Kc = [NH₃]² ÷ ([N₂] × [H₂]³). If [N₂] = 0.5, [H₂] = 0.5 and [NH₃] = 2.0 mol/dm³, then [H₂]³ = 0.125, the bottom is 0.5 × 0.125 = 0.0625, and Kc = 4 ÷ 0.0625 = 64 dm⁶/mol².",
      ],
    },
    {
      heading: "5. Hydrogen",
      paragraphs: [
        "Hydrogen is a non-metal gas at the top of Group I, with configuration 1s¹. Its isotopes are protium, deuterium and tritium, which differ in their number of neutrons. In the laboratory, zinc and dilute acid give hydrogen, which is collected by downward displacement of air. Industrially, methane and steam react over a nickel catalyst at high temperature: CH₄ + H₂O → CO + 3H₂. Hydrogen is colourless, almost insoluble, the least dense gas, and it burns to form water. Its test is a squeaky pop with a lighted splint.",
      ],
      warning: "Naked flames must be kept away from hydrogen, and laboratory preparations are done under adult supervision.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Balance by changing coefficients. Multiply through to match every element, then check each one.",
    "Rate = amount changed ÷ time. A gas volume per second is in cm³/s.",
    "For ΔG = ΔH − TΔS, ΔS must be in kJ/K and T in kelvin.",
    "A catalyst does not change the position of equilibrium or the value of Kc.",
    "Kc uses concentrations, with products on top and reactants on the bottom, each raised to its coefficient.",
    "Hydrogen gives a squeaky pop with a lighted splint, and is collected by downward displacement of air because it is less dense than air.",
  ],
  summary:
    "Balance equations with coefficients, and use the mole ratio to link amounts. Rate is the amount changed per unit time, and collision theory explains each factor that changes it. ΔG = ΔH − TΔS decides spontaneity, and it depends on the signs of ΔH and ΔS. Kc is found from equilibrium concentrations, and Le Chatelier’s principle predicts the shift. Hydrogen is made from zinc and acid in the laboratory, and from methane and steam in industry.",
  quick: {
    intro: "Mid-term review. Weeks 1 to 6 in one sheet.",
    blocks: [
      {
        heading: "1. Equations and rates",
        points: [
          "Balance with coefficients. Use the mole ratio to link amounts.",
          "Rate = amount changed ÷ time taken, in cm³/s or g/s.",
        ],
      },
      {
        heading: "2. Energy and equilibrium",
        points: [
          "ΔG = ΔH − TΔS. Spontaneous when ΔG is negative.",
          "Kc: products on top, reactants on the bottom, each raised to its coefficient.",
        ],
        warning: "Convert ΔS from J/K to kJ/K, and T from Celsius to kelvin, before you calculate.",
      },
      {
        heading: "3. Hydrogen",
        points: [
          "Lab: zinc and dilute acid. Industry: methane and steam over a nickel catalyst.",
          "Test: lighted splint, squeaky pop.",
        ],
      },
    ],
    likely: [
      { question: "How many moles of oxygen react with 4 mol of aluminium in 4Al + 3O₂ → 2Al₂O₃?", answer: "3 mol." },
      { question: "What is the rate when 90 cm³ of gas forms in 30 seconds?", answer: "3 cm³/s." },
      { question: "What is the temperature at which ΔG = 0 when ΔH = +60 kJ and ΔS = +0.150 kJ/K?", answer: "400 K." },
      { question: "What does a catalyst do to Kc?", answer: "Nothing. Kc is unchanged." },
      { question: "What does the squeaky pop test show?", answer: "That hydrogen is present." },
      { question: "Which way does pressure move an equilibrium that has fewer gas molecules on the right?", answer: "Toward the right, the side with fewer gas molecules." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which equation below is balanced correctly?", options: ["2Na + 2Cl₂ → NaCl", "Na + Cl₂ → NaCl₂", "2Na + Cl₂ → 2NaCl", "Na + 2Cl₂ → NaCl"], answer: "C", explanation: "2Na + Cl₂ → 2NaCl has 2 Na and 2 Cl on each side. The other options are either unbalanced or use the wrong formula." },
    { number: 2, kind: "Objective", prompt: "In the equation 4Al + 3O₂ → 2Al₂O₃, how many moles of oxygen react with 4 mol of aluminium?", options: ["2 mol", "6 mol", "4 mol", "3 mol"], answer: "D", explanation: "The mole ratio of Al to O₂ is 4 to 3, so 4 mol of Al reacts with 3 mol of O₂." },
    { number: 3, kind: "Objective", prompt: "A gas syringe collects 90 cm³ of gas in 30 seconds. The average rate is", options: ["120 cm³/s", "0.33 cm³/s", "3 cm³/s", "2.7 cm³/s"], answer: "C", explanation: "Rate = 90 ÷ 30 = 3 cm³/s. Check: 3 × 30 = 90." },
    { number: 4, kind: "Objective", prompt: "According to collision theory, which statement is correct?", options: ["collisions with too little energy never lead to a reaction", "every collision between particles leads to a reaction", "the orientation of particles has no effect on a collision", "collisions need a catalyst before they can succeed"], answer: "A", explanation: "A collision must have at least the activation energy and the correct orientation to succeed." },
    { number: 5, kind: "Objective", prompt: "A zinc sample is cut into much smaller pieces before it reacts with acid. This change", options: ["decreases the rate of reaction", "increases the rate of reaction", "changes the activation energy", "changes the products formed"], answer: "B", explanation: "Smaller pieces have more surface area, so more collisions happen per second." },
    { number: 6, kind: "Objective", prompt: "A reaction gives out 250 kJ of heat. Its enthalpy change, ΔH, is", options: ["0 kJ", "+250 kJ", "−125 kJ", "−250 kJ"], answer: "D", explanation: "Heat is given out, so the enthalpy change is negative, and it equals −250 kJ." },
    { number: 7, kind: "Objective", prompt: "The symbol ΔG represents", options: ["the heat capacity of one gram", "the change in gas volume", "the Gibbs free energy change", "the change in ionic charge"], answer: "C", explanation: "ΔG is the change in Gibbs free energy, which decides whether a reaction is spontaneous." },
    { number: 8, kind: "Objective", prompt: "A reaction has ΔH = −40 kJ and ΔS = +0.100 kJ/K at 300 K. Its ΔG is", options: ["−70 kJ", "−10 kJ", "+70 kJ", "−30 kJ"], answer: "A", explanation: "ΔG = ΔH − TΔS = −40 − (300 × 0.100) = −40 − 30 = −70 kJ." },
    { number: 9, kind: "Objective", prompt: "For the equilibrium A ⇌ 2B, [A] = 0.5 mol/dm³ and [B] = 1.0 mol/dm³. The value of Kc is", options: ["0.25 mol/dm³", "0.5 mol/dm³", "4 mol/dm³", "2 mol/dm³"], answer: "D", explanation: "Kc = [B]² ÷ [A] = 1.0² ÷ 0.5 = 2 mol/dm³." },
    { number: 10, kind: "Objective", prompt: "Increasing the pressure on the equilibrium N₂O₄ ⇌ 2NO₂ moves the position", options: ["to the left", "to the right", "to no side", "to the right only if a catalyst is added"], answer: "A", explanation: "There is 1 gas molecule on the left and 2 on the right, so higher pressure moves the position to the left." },
    { number: 11, kind: "Objective", prompt: "The main products of the steam reforming of methane are", options: ["carbon dioxide and water only", "carbon monoxide and hydrogen", "oxygen and ammonia", "chlorine and water"], answer: "B", explanation: "CH₄ + H₂O → CO + 3H₂. Carbon monoxide and hydrogen are the products." },
    { number: 12, kind: "Objective", prompt: "The mass number of tritium, the radioactive isotope of hydrogen, is", options: ["1", "3", "2", "0"], answer: "B", explanation: "Tritium has one proton and two neutrons, so its mass number is 1 + 2 = 3." },
    { number: 13, kind: "Objective", prompt: "In the equation 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O, how many moles of water form from 2 mol of NaOH?", options: ["1 mol", "0.5 mol", "4 mol", "2 mol"], answer: "D", explanation: "The ratio of NaOH to H₂O is 2 to 2, so 2 mol of NaOH forms 2 mol of water." },
    { number: 14, kind: "Objective", prompt: "A reaction is spontaneous only at low temperatures when its signs are", options: ["ΔH negative and ΔS positive", "ΔH positive and ΔS positive", "ΔH negative and ΔS negative", "ΔH positive and ΔS negative"], answer: "C", explanation: "With both negative, the TΔS term is small at low temperatures, so ΔG is negative there." },
    { number: 15, kind: "Objective", prompt: "The forward reaction in the Haber process, N₂ + 3H₂ ⇌ 2NH₃, is", options: ["endothermic", "exothermic", "neither exothermic nor endothermic", "catalysed by heat alone"], answer: "B", explanation: "Heat is given out in the forward reaction, so it is exothermic." },
    { number: 16, kind: "Theory", prompt: "Zinc reacts with dilute acid. Describe two ways to increase the rate of this reaction, and explain each using collision theory.", answer: "Use a more concentrated acid, which puts more particles in the same volume and gives more collisions per second. Raise the temperature, which gives particles more energy so that more collisions reach the activation energy. Either method gives more successful collisions, so the rate increases." },
    { number: 17, kind: "Theory", prompt: "Balance the equation Fe₂O₃ + CO → Fe + CO₂, and state the coefficient of CO.", answer: "Fe₂O₃ + 3CO → 2Fe + 3CO₂. Iron is 2 on each side, oxygen is 6 on each side and carbon is 3 on each side. The coefficient of CO is 3." },
    { number: 18, kind: "Theory", prompt: "A reaction has ΔH = +60 kJ and ΔS = +0.150 kJ/K. Calculate the temperature at which ΔG = 0, and say whether the reaction is spontaneous above that temperature.", answer: "T = ΔH ÷ ΔS = 60 ÷ 0.150 = 400 K. Above 400 K, the TΔS term is larger than ΔH, so ΔG is negative and the reaction is spontaneous." },
    { number: 19, kind: "Theory", prompt: "Calculate Kc for N₂ + 3H₂ ⇌ 2NH₃, given that [N₂] = 0.5, [H₂] = 0.5 and [NH₃] = 2.0 mol/dm³ at equilibrium, and state its unit.", answer: "Kc = [NH₃]² ÷ ([N₂] × [H₂]³) = 2.0² ÷ (0.5 × 0.5³) = 4 ÷ 0.0625 = 64, with unit dm⁶/mol²." },
    { number: 20, kind: "Theory", prompt: "A reaction has ΔH = −120 kJ and ΔS = −0.300 kJ/K. Calculate the temperature below which it is spontaneous.", answer: "ΔG = 0 when T = ΔH ÷ ΔS = −120 ÷ (−0.300) = 400 K. Because ΔH and ΔS are both negative, the reaction is spontaneous below 400 K, where the TΔS term is small." },
  ] as PracticeQuestion[],
};
