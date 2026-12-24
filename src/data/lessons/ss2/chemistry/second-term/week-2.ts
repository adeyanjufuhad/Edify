import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondChemistryWeek2: Lesson = {
  id: "ss2-second-chemistry-week-2",
  week: "Week 02",
  title: "Types of reaction and factors affecting rate",
  subtitle: "Recognise the main types of chemical reaction, explain the factors that change the rate, and calculate rates from experimental data.",
  source: "Written by Edify for the SS2 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Give examples of at least five types of chemical reaction, with balanced equations.",
    "List and explain at least five factors that affect the rate of a reaction.",
    "Use collision theory to explain how each factor changes the rate.",
    "Calculate the rate of a reaction from volume, mass and time data.",
  ],
  sections: [
    {
      heading: "1. Types of chemical reaction",
      paragraphs: [
        "In a combination reaction, two or more substances join to form one product. Magnesium burns in oxygen in a combination reaction: 2Mg + O₂ → 2MgO.",
        "In a decomposition reaction, one substance breaks down into two or more simpler substances. Heating calcium carbonate gives calcium oxide and carbon dioxide: CaCO₃ → CaO + CO₂. Water can also be decomposed by electricity into hydrogen and oxygen, 2H₂O → 2H₂ + O₂.",
        "In a displacement reaction, a more reactive element pushes out a less reactive one from its compound. Zinc displaces copper from copper(II) sulphate: Zn + CuSO₄ → ZnSO₄ + Cu.",
        "A neutralisation reaction is between an acid and a base, and it gives a salt and water: HCl + NaOH → NaCl + H₂O. A precipitation reaction happens when two solutions are mixed and an insoluble solid forms. Silver nitrate and sodium chloride give a white precipitate of silver chloride: AgNO₃ + NaCl → AgCl + NaNO₃.",
        "A combustion reaction is a substance burning in oxygen. Methane burns completely: CH₄ + 2O₂ → CO₂ + 2H₂O. Check it atom by atom: carbon 1 and 1, hydrogen 4 and 4, oxygen 4 and 4.",
      ],
    },
    {
      heading: "2. Factors that affect the rate of reaction",
      paragraphs: [
        "Concentration: a more concentrated solution has more particles in the same volume. There are more collisions per second, so the rate rises. For gases, the same idea applies to pressure. Squeezing a gas into a smaller space puts more particles into each unit of volume.",
        "Temperature: when the temperature rises, the particles move faster and collide with more energy. A bigger share of the collisions then reaches the activation energy, so the rate rises.",
        "Surface area: a powdered solid has more surface exposed than the same mass in lumps. Marble powder reacts with dilute hydrochloric acid faster than marble chips do, because more of the solid is in contact with the acid at any moment.",
        "Catalyst: a catalyst gives the reaction a route with a lower activation energy. More collisions succeed, and the catalyst is not used up.",
      ],
      table: {
        caption: "Factors that change the rate of a reaction",
        head: ["Factor", "Change that speeds the reaction up", "Reason in collision theory"],
        rows: [
          ["Concentration", "Use a more concentrated solution", "More particles in the same volume, so more collisions"],
          ["Pressure (gases)", "Raise the pressure", "The same particles in a smaller volume"],
          ["Temperature", "Raise the temperature", "More energy, so more collisions succeed"],
          ["Surface area", "Use a powder instead of lumps", "More solid exposed, so more collisions"],
          ["Catalyst", "Add a catalyst", "The activation energy is lowered"],
        ],
      },
    },
    {
      heading: "3. Calculating the rate of reaction",
      paragraphs: [
        "The average rate is the amount changed divided by the time taken. For a gas, the rate is the volume of gas divided by time, in cm³ per second.",
        "Worked example. A reaction gives 45 cm³ of gas in 15 seconds. Rate = 45 ÷ 15 = 3 cm³/s. Check: 3 cm³ are made every second, and 3 × 15 = 45, so the answer agrees with the data.",
        "Mass loss works the same way. A flask loses 1.20 g in 40 seconds. Rate = 1.20 ÷ 40 = 0.03 g/s.",
        "In the cross method, the time is recorded until the cross disappears, and the rate is 1 ÷ time. A cross hidden after 25 seconds gives a rate of 1 ÷ 25 = 0.04 per second. The larger the rate, the shorter the time.",
      ],
      warning: "Always give the unit with the answer. A rate with no unit gets no mark.",
    },
    {
      heading: "4. Measuring rates in the laboratory",
      paragraphs: [
        "The gas syringe method measures the volume of gas given off at set times, such as every 10 seconds. Plot the volumes against time, and read the rate from the steepest part of the graph. This works for any reaction that gives off a gas.",
        "The mass method uses a balance to record the loss of mass of the flask at set times, as the gas escapes. Use a loosely fitting cotton wool plug so that the gas can escape without spraying the acid. The rate of mass loss is the change in mass divided by the time.",
        "The cross method is used for reactions that form a cloudy product. A cross is marked under the flask, and the time for the cross to disappear is recorded. The shorter the time, the faster the reaction. Repeat each experiment at least twice, so that you can check the results agree.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The types of reaction to know are combination, decomposition, displacement, neutralisation, precipitation and combustion.",
    "A powdered solid reacts faster than lumps of the same mass, because it has more surface area.",
    "Squeezing a gas raises its concentration, so the rate of a gas reaction increases.",
    "In the cross method, the rate is 1 divided by the time, not the time itself.",
    "A catalyst is not used up, so it is not consumed in the reaction.",
    "A rate calculation with no unit is incomplete.",
  ],
  summary:
    "Common reactions include combination, decomposition, displacement, neutralisation, precipitation and combustion, and each has a characteristic pattern. The rate of reaction depends on concentration, pressure for gases, temperature, surface area and the presence of a catalyst. Each factor works through collision theory, by changing how often collisions happen or how many have enough energy. Rate is the amount changed divided by the time taken, and it always carries a unit.",
  quick: {
    intro: "Week 2 revision sheet. Reaction types, the factors that change rate, and rate calculations.",
    blocks: [
      {
        heading: "1. Reaction types",
        points: [
          "Combination: two or more substances join to make one product.",
          "Decomposition: one substance breaks down into simpler substances.",
          "Displacement, neutralisation, precipitation and combustion.",
        ],
      },
      {
        heading: "2. Factors",
        points: [
          "Concentration, pressure (for gases), temperature, surface area and catalysts.",
          "Each one changes the rate through collision theory.",
        ],
        warning: "Temperature does not change the activation energy. It changes how many collisions have enough energy.",
      },
      {
        heading: "3. Calculations",
        points: [
          "Rate = amount changed ÷ time taken.",
          "Cross method: rate = 1 ÷ time.",
        ],
      },
    ],
    likely: [
      { question: "What type of reaction is CaCO₃ → CaO + CO₂?", answer: "Decomposition." },
      { question: "What is a neutralisation reaction?", answer: "A reaction between an acid and a base, giving a salt and water." },
      { question: "Why does powdered marble react faster than marble chips?", answer: "It has a larger surface area exposed to the acid." },
      { question: "A reaction gives 60 cm³ of gas in 30 seconds. What is the rate?", answer: "2 cm³/s." },
      { question: "What is the rate in the cross method when the cross disappears after 20 seconds?", answer: "1 ÷ 20 = 0.05 per second." },
      { question: "Does a catalyst get used up in the reaction?", answer: "No." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which type of reaction is shown by 2Mg + O₂ → 2MgO?", options: ["neutralisation", "decomposition", "combination", "displacement"], answer: "C", explanation: "Two substances join to make one product, which is a combination reaction." },
    { number: 2, kind: "Objective", prompt: "Heating calcium carbonate, CaCO₃ → CaO + CO₂, is an example of", options: ["neutralisation", "combustion", "displacement", "decomposition"], answer: "D", explanation: "One substance breaks down into two simpler substances, which is decomposition." },
    { number: 3, kind: "Objective", prompt: "Which of these is a neutralisation reaction?", options: ["2Mg + O₂ → 2MgO", "HCl + NaOH → NaCl + H₂O", "CH₄ + 2O₂ → CO₂ + 2H₂O", "Zn + CuSO₄ → ZnSO₄ + Cu"], answer: "B", explanation: "An acid reacts with a base to give a salt and water. Hydrochloric acid and sodium hydroxide do this." },
    { number: 4, kind: "Objective", prompt: "Marble chips react faster with an acid when they are ground to a powder because", options: ["the surface area exposed to the acid is greater", "the powder contains a catalyst", "the powder has a higher activation energy", "the acid becomes more dense"], answer: "A", explanation: "A powder has more of its surface in contact with the acid, so more collisions happen per second." },
    { number: 5, kind: "Objective", prompt: "Compressing a gas into a smaller volume makes a reaction faster because", options: ["the activation energy becomes lower", "the particles move more slowly", "there are more particles per unit volume", "the particles grow larger"], answer: "C", explanation: "Compression puts more particles into each unit of volume, which raises the number of collisions per second." },
    { number: 6, kind: "Objective", prompt: "Raising the temperature of a reaction increases the rate mainly because", options: ["particles collide with more energy, so more collisions succeed", "the activation energy of the reaction is increased", "the reactants are used up at a faster rate", "the total number of particles in the flask increases"], answer: "A", explanation: "Hotter particles move faster and have more energy, so a larger share of collisions reaches the activation energy." },
    { number: 7, kind: "Objective", prompt: "Which of these is a displacement reaction?", options: ["AgNO₃ + NaCl → AgCl + NaNO₃", "HCl + NaOH → NaCl + H₂O", "CaCO₃ → CaO + CO₂", "Zn + CuSO₄ → ZnSO₄ + Cu"], answer: "D", explanation: "Zinc is more reactive than copper, so it pushes copper out of copper(II) sulphate solution." },
    { number: 8, kind: "Objective", prompt: "A catalyst speeds up a reaction, and at the end of the reaction it is", options: ["used up completely", "converted into the products", "unchanged in mass and chemical composition", "lost as a gas"], answer: "C", explanation: "A catalyst is regenerated, so its mass and chemical identity are the same at the end of the reaction." },
    { number: 9, kind: "Objective", prompt: "The cross method for measuring rate uses which expression for the rate?", options: ["time ÷ 1", "1 ÷ time", "time × volume", "volume ÷ mass"], answer: "B", explanation: "The shorter the time for the cross to disappear, the faster the rate, so the rate is 1 divided by the time." },
    { number: 10, kind: "Objective", prompt: "A reaction produces 45 cm³ of gas in 15 seconds. What is the average rate?", options: ["30 cm³/s", "0.33 cm³/s", "3 cm³/s", "675 cm³/s"], answer: "C", explanation: "Rate = 45 ÷ 15 = 3 cm³/s. Check: 3 × 15 = 45." },
    { number: 11, kind: "Objective", prompt: "A flask loses 1.20 g of mass in 40 seconds. The average rate of mass loss is", options: ["0.3 g/s", "0.03 g/s", "0.48 g/s", "33.3 g/s"], answer: "B", explanation: "Rate = 1.20 ÷ 40 = 0.03 g/s. Check: 0.03 × 40 = 1.2." },
    { number: 12, kind: "Objective", prompt: "In the cross method, a cross is hidden after 25 seconds. The rate is", options: ["0.25 per second", "0.04 per second", "25 per second", "4 per second"], answer: "B", explanation: "Rate = 1 ÷ 25 = 0.04 per second." },
    { number: 13, kind: "Objective", prompt: "Which of these is a combustion reaction?", options: ["Zn + 2HCl → ZnCl₂ + H₂", "2H₂O → 2H₂ + O₂", "NaCl + AgNO₃ → AgCl + NaNO₃", "CH₄ + 2O₂ → CO₂ + 2H₂O"], answer: "D", explanation: "Methane burns in oxygen, which is combustion. The other three are decomposition, precipitation and displacement." },
    { number: 14, kind: "Objective", prompt: "A higher concentration of acid, used with marble chips, causes the reaction to", options: ["stay at the same rate", "go slower", "go faster", "stop before any gas forms"], answer: "C", explanation: "More acid particles in the same volume means more collisions per second, so the rate rises." },
    { number: 15, kind: "Objective", prompt: "Which of these is a precipitation reaction?", options: ["AgNO₃ + NaCl → AgCl + NaNO₃", "2Mg + O₂ → 2MgO", "CH₄ + 2O₂ → CO₂ + 2H₂O", "CaCO₃ → CaO + CO₂"], answer: "A", explanation: "Two solutions mix and an insoluble solid, silver chloride, forms as a white precipitate." },
    { number: 16, kind: "Theory", prompt: "Name four factors that change the rate of a reaction, and explain one of them using collision theory.", answer: "Four factors are concentration, temperature, surface area and catalyst. Concentration works this way: more particles in the same volume means more collisions per second, so more collisions are successful and the rate increases." },
    { number: 17, kind: "Theory", prompt: "Give one example each of a decomposition reaction and a combination reaction, with balanced equations.", answer: "Decomposition: 2H₂O → 2H₂ + O₂, where water breaks down into hydrogen and oxygen. Combination: 2Mg + O₂ → 2MgO, where magnesium and oxygen join to form one product." },
    { number: 18, kind: "Theory", prompt: "Explain why a finely divided solid reacts faster than a lump of the same solid with the same mass.", answer: "A finely divided solid has a larger surface area in contact with the other reactant. More particles are exposed at any moment, so more collisions happen per second, and the rate is higher." },
    { number: 19, kind: "Theory", prompt: "In an experiment, a gas syringe shows 36 cm³ of gas after 12 seconds. Calculate the average rate, with its unit.", answer: "Rate = 36 ÷ 12 = 3 cm³/s. Check: 3 × 12 = 36, so the answer agrees with the data." },
    { number: 20, kind: "Theory", prompt: "Explain why a reaction between magnesium and an acid slows down as time passes.", answer: "The acid is used up as the reaction goes on, so its concentration falls. Fewer particles are present in each unit of volume, so there are fewer collisions per second and the rate drops." },
  ] as PracticeQuestion[],
};
