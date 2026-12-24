import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondChemistryWeek4: Lesson = {
  id: "ss2-second-chemistry-week-4",
  week: "Week 04",
  title: "Entropy and Gibbs free energy",
  subtitle: "Define entropy and Gibbs free energy, relate ΔG, ΔH and ΔS, state the conditions for spontaneity, and calculate ΔG.",
  source: "Written by Edify for the SS2 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define entropy and explain how it differs between solids, liquids and gases.",
    "Define Gibbs free energy and write the relationship ΔG = ΔH − TΔS.",
    "State the conditions for spontaneity, using the signs of ΔH and ΔS.",
    "Calculate ΔG, and the temperature at which ΔG is zero, from given data.",
  ],
  sections: [
    {
      heading: "1. Entropy",
      paragraphs: [
        "Entropy, S, is a measure of the disorder of a system, or the number of ways its particles and energy can be arranged. The more ways a system can be arranged, the higher its entropy. For the same substance, a gas has a higher entropy than a liquid, and a liquid has a higher entropy than a solid. Particles in a gas move freely and spread through the whole container, so there are many more arrangements.",
        "The entropy change, ΔS, is positive when disorder increases. Melting, boiling and dissolving usually increase entropy. A reaction that produces gas from solids or liquids has a positive ΔS. For example, in CaCO₃(s) → CaO(s) + CO₂(g), one gas molecule is made from a solid, so ΔS is positive.",
      ],
    },
    {
      heading: "2. Gibbs free energy",
      paragraphs: [
        "Gibbs free energy, G, combines the heat change and the disorder change into one quantity. The change in Gibbs free energy is ΔG = ΔH − TΔS. Here ΔH is the enthalpy change, T is the temperature in kelvin, and ΔS is the entropy change. Kelvin is found from degrees Celsius by adding 273.",
        "A reaction is spontaneous when ΔG is negative. Spontaneous means that the reaction can proceed on its own, without a continuous supply of energy from outside. It does not mean the reaction is fast. When ΔG is zero the system is at equilibrium. When ΔG is positive, the reaction is not spontaneous, and the reverse reaction is.",
        "Units must match. ΔH is usually in kJ, but ΔS is usually in J/K. Divide ΔS by 1000 to change J/K into kJ/K before you use the formula.",
      ],
    },
    {
      heading: "3. Conditions for spontaneity",
      paragraphs: [
        "The signs of ΔH and ΔS decide when a reaction is spontaneous. When ΔH is negative and ΔS is positive, ΔG is always negative, so the reaction is spontaneous at all temperatures. When ΔH is positive and ΔS is positive, the term TΔS grows with temperature until it is bigger than ΔH, so the reaction is spontaneous at high temperatures. When ΔH and ΔS are both negative, the reaction is spontaneous only at low temperatures, where the TΔS term is small. When ΔH is positive and ΔS is negative, ΔG is always positive, so the reaction is never spontaneous.",
      ],
      table: {
        caption: "Spontaneity from the signs of ΔH and ΔS",
        head: ["ΔH", "ΔS", "Spontaneous when"],
        rows: [
          ["Negative", "Positive", "At all temperatures"],
          ["Negative", "Negative", "At low temperatures"],
          ["Positive", "Positive", "At high temperatures"],
          ["Positive", "Negative", "At no temperature"],
        ],
      },
    },
    {
      heading: "4. Calculations",
      paragraphs: [
        "Worked example 1. ΔH = −92 kJ, ΔS = −200 J/K, T = 298 K. Convert ΔS to kJ/K: −200 J/K = −0.200 kJ/K. Then TΔS = 298 × (−0.200) = −59.6 kJ. ΔG = ΔH − TΔS = −92 − (−59.6) = −92 + 59.6 = −32.4 kJ. ΔG is negative, so the reaction is spontaneous at 298 K.",
        "Worked example 2. Find the temperature at which ΔG = 0. At equilibrium, ΔH = TΔS, so T = ΔH ÷ ΔS. Take ΔH = +178 kJ and ΔS = +0.160 kJ/K. T = 178 ÷ 0.160 = 1112.5 K. In degrees Celsius this is 1112.5 − 273 = 839.5 °C. Above this temperature the reaction is spontaneous, because the reaction has a positive ΔH and a positive ΔS.",
      ],
      warning: "Always convert ΔS to kJ/K and T to kelvin before you calculate. Forgetting either step gives an answer that is wrong by a factor of 1000 or by 273.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Entropy measures disorder. A gas has a higher entropy than a liquid, and a liquid has a higher entropy than a solid, for the same substance.",
    "A negative ΔG means spontaneous, but it does not tell you how fast the reaction goes.",
    "In ΔG = ΔH − TΔS, the temperature must be in kelvin.",
    "ΔS is usually given in J/K and must be divided by 1000 before it is used with kJ.",
    "A reaction with both ΔH and ΔS positive is spontaneous only at high temperature.",
    "When ΔG is zero, the system is at equilibrium.",
  ],
  summary:
    "Entropy is a measure of disorder, and it is higher for gases than for liquids and solids of the same substance. Gibbs free energy is given by ΔG = ΔH − TΔS, and a reaction is spontaneous when ΔG is negative. The signs of ΔH and ΔS decide the temperatures at which a reaction is spontaneous. Calculations need ΔS in kJ/K and temperature in kelvin.",
  quick: {
    intro: "Week 4 revision sheet. Entropy, Gibbs free energy and spontaneity.",
    blocks: [
      {
        heading: "1. Entropy",
        points: [
          "Entropy is the disorder of a system.",
          "Gas is higher than liquid, which is higher than solid.",
          "ΔS is positive when disorder increases.",
        ],
      },
      {
        heading: "2. Gibbs free energy",
        points: [
          "ΔG = ΔH − TΔS.",
          "Spontaneous when ΔG is negative.",
          "ΔG = 0 means equilibrium.",
        ],
        warning: "T must be in kelvin, and ΔS must be in kJ/K before you substitute.",
      },
      {
        heading: "3. Spontaneity",
        points: [
          "ΔH negative and ΔS positive: spontaneous at all temperatures.",
          "ΔH positive and ΔS positive: spontaneous at high temperatures.",
          "ΔH positive and ΔS negative: never spontaneous.",
        ],
      },
    ],
    likely: [
      { question: "What is entropy?", answer: "A measure of the disorder of a system, or the number of ways it can be arranged." },
      { question: "What is the formula linking ΔG, ΔH, ΔS and T?", answer: "ΔG = ΔH − TΔS." },
      { question: "When is a reaction spontaneous?", answer: "When ΔG is negative." },
      { question: "Does a spontaneous reaction have to be fast?", answer: "No. Spontaneous describes whether it can proceed, not how fast it goes." },
      { question: "When is a reaction with ΔH and ΔS both positive spontaneous?", answer: "At high temperatures." },
      { question: "What temperature unit must be used in ΔG = ΔH − TΔS?", answer: "Kelvin." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Entropy is best described as", options: ["a measure of the disorder of a system", "the heat content of a substance", "the rate of a reaction", "the energy needed to start a reaction"], answer: "A", explanation: "Entropy measures how disordered a system is, or how many arrangements it has." },
    { number: 2, kind: "Objective", prompt: "Which state of matter has the highest entropy for the same substance?", options: ["solid", "gas", "liquid", "crystalline solid"], answer: "B", explanation: "Gas particles move freely and spread through the container, giving the greatest disorder." },
    { number: 3, kind: "Objective", prompt: "A reaction in which the number of gas molecules increases usually has", options: ["a negative ΔS", "a positive ΔS", "a ΔS equal to ΔH", "a zero ΔH"], answer: "B", explanation: "More gas molecules means more disorder, so the entropy change is positive." },
    { number: 4, kind: "Objective", prompt: "Gibbs free energy is related to enthalpy and entropy by", options: ["ΔG = TΔH − ΔS", "ΔG = ΔH + TΔS", "ΔG = ΔH − TΔS", "ΔG = ΔS − ΔH"], answer: "C", explanation: "The entropy term is subtracted, and it is multiplied by the temperature." },
    { number: 5, kind: "Objective", prompt: "In the equation ΔG = ΔH − TΔS, the temperature T must be in", options: ["joules", "degrees Celsius", "kelvin", "moles"], answer: "C", explanation: "Temperature must be in kelvin, which is degrees Celsius plus 273." },
    { number: 6, kind: "Objective", prompt: "A reaction is spontaneous when its Gibbs free energy change is", options: ["negative", "positive", "zero", "equal to ΔH"], answer: "A", explanation: "A negative ΔG means the reaction can proceed on its own. Zero means equilibrium." },
    { number: 7, kind: "Objective", prompt: "Which combination of signs makes a reaction spontaneous at all temperatures?", options: ["ΔH positive and ΔS negative", "ΔH negative and ΔS positive", "ΔH positive and ΔS positive", "ΔH negative and ΔS negative"], answer: "B", explanation: "With ΔH negative and ΔS positive, both terms make ΔG negative at any temperature." },
    { number: 8, kind: "Objective", prompt: "A reaction has ΔH positive and ΔS positive. It becomes spontaneous", options: ["at no temperature", "at low temperatures only", "only at exactly 298 K", "at high temperatures only"], answer: "D", explanation: "The TΔS term grows with temperature, and at high temperatures it becomes larger than ΔH." },
    { number: 9, kind: "Objective", prompt: "A reaction has ΔH = −92 kJ and ΔS = −200 J/K at 298 K. Its ΔG is", options: ["−32.4 kJ", "+32.4 kJ", "−151.6 kJ", "−59.6 kJ"], answer: "A", explanation: "ΔS = −0.200 kJ/K. TΔS = 298 × (−0.200) = −59.6 kJ. ΔG = −92 + 59.6 = −32.4 kJ." },
    { number: 10, kind: "Objective", prompt: "Before ΔS in J/K is used in an equation with ΔH in kJ, it must be converted to", options: ["J/mol", "kJ/mol", "K/kJ", "kJ/K"], answer: "D", explanation: "Dividing by 1000 turns J/K into kJ/K, so the units match." },
    { number: 11, kind: "Objective", prompt: "For a reaction at equilibrium, ΔG = 0. If ΔH = +178 kJ and ΔS = +0.160 kJ/K, the temperature at which ΔG = 0 is", options: ["28.5 K", "1112.5 K", "111.25 K", "11125 K"], answer: "B", explanation: "At ΔG = 0, T = ΔH ÷ ΔS = 178 ÷ 0.160 = 1112.5 K." },
    { number: 12, kind: "Objective", prompt: "A reaction has ΔH = +50 kJ, ΔS = +0.100 kJ/K and T = 298 K. Its ΔG is", options: ["−20.2 kJ", "+20.2 kJ", "+79.8 kJ", "+29.8 kJ"], answer: "B", explanation: "TΔS = 298 × 0.100 = 29.8 kJ. ΔG = 50 − 29.8 = +20.2 kJ, so the reaction is not spontaneous at 298 K." },
    { number: 13, kind: "Objective", prompt: "A reaction has ΔH = +50 kJ and ΔS = +0.100 kJ/K. It is spontaneous at temperatures", options: ["only at exactly 298 K", "below 100 K", "above 500 K", "at no temperature"], answer: "C", explanation: "ΔG is zero at T = 50 ÷ 0.100 = 500 K. Above 500 K the TΔS term is larger than ΔH, so ΔG is negative." },
    { number: 14, kind: "Objective", prompt: "Gas entropy is higher than liquid entropy for the same substance because gas molecules", options: ["have a higher activation energy", "are heavier than the particles in a liquid", "are free to move and spread out over the container", "are held in fixed positions in a lattice"], answer: "C", explanation: "Gas particles are far apart and move freely, so they have many more possible arrangements." },
    { number: 15, kind: "Objective", prompt: "Which statement about spontaneity is correct?", options: ["a spontaneous reaction must be a fast reaction", "a spontaneous reaction is not necessarily a fast reaction", "a spontaneous reaction always gives a gas as product", "a spontaneous reaction must give out heat"], answer: "B", explanation: "Spontaneity is about the energy and disorder changes. Speed depends on the activation energy and other factors." },
    { number: 16, kind: "Theory", prompt: "Explain what entropy is, and why the entropy of a gas is higher than that of a liquid of the same substance.", answer: "Entropy is the disorder of a system, or the number of ways its particles and energy can be arranged. Gas particles move freely and fill the whole container, so there are many more arrangements than in a liquid, where particles are close together and move less freely." },
    { number: 17, kind: "Theory", prompt: "For a reaction in which ΔH and ΔS are both positive, explain at what temperatures ΔG can be negative.", answer: "ΔG = ΔH − TΔS. When ΔH and ΔS are both positive, the TΔS term grows as the temperature rises. When TΔS is larger than ΔH, ΔG becomes negative. So the reaction is spontaneous only at high temperatures." },
    { number: 18, kind: "Theory", prompt: "A reaction has ΔH = −92 kJ and ΔS = −200 J/K. Find the temperature above which it is no longer spontaneous.", answer: "ΔS = −0.200 kJ/K. ΔG = 0 when T = ΔH ÷ ΔS = −92 ÷ (−0.200) = 460 K. The reaction is spontaneous below 460 K, because the TΔS term is then small enough for ΔH to make ΔG negative." },
    { number: 19, kind: "Theory", prompt: "Explain why a negative value of ΔG does not mean that a reaction is fast.", answer: "ΔG shows whether a reaction can proceed on its own, based on the enthalpy and entropy changes. It says nothing about how quickly the reaction happens. A reaction with a large activation energy can be very slow even when ΔG is negative." },
    { number: 20, kind: "Theory", prompt: "Calculate ΔG for a reaction with ΔH = +30 kJ, ΔS = +0.050 kJ/K and T = 400 K, and say whether it is spontaneous.", answer: "TΔS = 400 × 0.050 = 20 kJ. ΔG = 30 − 20 = +10 kJ. ΔG is positive, so the reaction is not spontaneous at 400 K." },
  ] as PracticeQuestion[],
};
