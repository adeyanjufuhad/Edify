import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondChemistryWeek3: Lesson = {
  id: "ss2-second-chemistry-week-3",
  week: "Week 03",
  title: "Energy resources; exothermic and endothermic reactions",
  subtitle: "Compare renewable and non-renewable energy, and explain enthalpy changes, energy profiles, the laws of thermodynamics and heats of reaction.",
  source: "Written by Edify for the SS2 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Distinguish renewable from non-renewable energy resources, and list sources and advantages of each.",
    "Differentiate exothermic from endothermic reactions, with examples of each.",
    "Draw and label energy profiles for exothermic and endothermic reactions, with and without a catalyst.",
    "Explain enthalpy and enthalpy change, and state the first and second laws of thermodynamics.",
    "Define the main heats of reaction, and calculate a heat change using q = mcΔT.",
  ],
  sections: [
    {
      heading: "1. Energy and energy resources",
      paragraphs: [
        "Energy exists in several forms: kinetic, potential, chemical, heat, light, electrical, sound and nuclear. An energy resource is a source from which useful energy can be obtained. Resources are grouped by whether they can be replaced in human time.",
        "Renewable resources are replaced naturally within a human lifetime. They include solar energy, wind energy, hydroelectric power from falling water, tidal energy, geothermal energy (heat from inside the earth) and biomass (wood, crop waste, animal dung and the biogas made from them). Non-renewable resources cannot be replaced quickly. They include coal, petroleum (crude oil), natural gas and uranium used in nuclear power.",
        "Renewable sources usually cause less pollution in use and will not run out, but they can depend on the weather or on location, and some are costly to set up. Non-renewable sources are reliable and concentrated, but burning them releases carbon dioxide and other pollutants, and the supply is limited. Biomass is renewable, yet burning it still releases carbon dioxide.",
      ],
      points: [
        "Five renewable sources: solar, wind, hydroelectric, tidal and geothermal energy.",
        "Five non-renewable sources: coal, petroleum, natural gas, uranium and tar sands (bitumen).",
        "Five advantages of renewable sources: no fuel cost once built, little carbon dioxide in use, will not run out, less reliance on imported fuel, and can be built on a small local scale.",
        "Five advantages of non-renewable sources: high energy per kilogram, a supply that can be turned on and off, portable liquid fuels such as petrol, established pipelines and power stations, and fuel that can be stored in large quantities.",
      ],
      table: {
        caption: "Renewable and non-renewable energy resources",
        head: ["Type", "Examples", "One advantage", "One disadvantage"],
        rows: [
          ["Renewable", "Solar, wind, hydroelectric, tidal, biomass", "Will not run out and causes little pollution in use", "Depends on weather or location"],
          ["Non-renewable", "Coal, petroleum, natural gas, uranium", "Reliable and concentrated energy", "Causes pollution and will run out"],
        ],
      },
    },
    {
      heading: "2. Exothermic and endothermic reactions",
      paragraphs: [
        "An exothermic reaction gives out heat to its surroundings, so the surroundings get warmer. Combustion, neutralisation and respiration are exothermic. The enthalpy change, ΔH, is negative for an exothermic reaction.",
        "An endothermic reaction takes in heat from its surroundings, so the surroundings get colder. Photosynthesis and the thermal decomposition of calcium carbonate are endothermic. Dissolving ammonium nitrate in water is also endothermic, which is why it is used in instant cold packs. ΔH is positive for an endothermic reaction.",
      ],
    },
    {
      heading: "3. Energy profiles",
      paragraphs: [
        "An energy profile shows the energy of the reactants, the energy of the products and the activation energy. In an exothermic reaction the products are at a lower energy than the reactants, and the difference is the heat given out. In an endothermic reaction the products are at a higher energy than the reactants.",
        "A catalyst lowers the peak of the energy profile, so the activation energy is smaller. It does not change the energy level of the reactants or the products, so the enthalpy change stays the same.",
      ],
      diagram: "Draw two energy profiles side by side. For the exothermic reaction, start with reactants high, draw a hump, and end with products lower than the reactants. Label ΔH as negative. For the endothermic reaction, start with reactants low, draw a hump, and end with products higher than the reactants. Label ΔH as positive. Draw a dashed lower hump on each for the catalysed reaction.",
    },
    {
      heading: "4. Enthalpy and heats of reaction",
      paragraphs: [
        "Enthalpy, H, is the heat content of a system at constant pressure. The enthalpy change, ΔH, is the enthalpy of the products minus the enthalpy of the reactants: ΔH = H(products) − H(reactants). A negative ΔH means heat is given out, and a positive ΔH means heat is taken in.",
        "A heat of reaction is the heat change for a specified reaction. The heat of combustion is the energy released when one mole of a substance burns completely in oxygen. The heat of neutralisation is the heat released when an acid and a base react to form one mole of water. The heat of formation is the heat change when one mole of a compound is formed from its elements.",
      ],
    },
    {
      heading: "5. The laws of thermodynamics",
      paragraphs: [
        "Thermodynamics is the study of energy and its changes. The first law says that energy cannot be created or destroyed. It can only change from one form to another. The energy lost by a reaction is gained by its surroundings.",
        "The second law says that in any spontaneous process the total disorder, or entropy, of the system and its surroundings increases. Heat flows spontaneously from a hot body to a cold one, never the other way on its own. A hot cup of tea cools to the temperature of the room, but it does not heat itself up again.",
      ],
    },
    {
      heading: "6. Calculating a heat change",
      paragraphs: [
        "The heat absorbed by water is found from q = m × c × ΔT, where m is the mass of water in grams, c is the specific heat capacity of water, 4.18 J/(g °C), and ΔT is the temperature rise in °C. Worked example: 50 g of water warms from 20 °C to 26 °C. ΔT = 26 − 20 = 6 °C. q = 50 × 4.18 × 6 = 1254 J, which is 1.254 kJ.",
        "If this heat came from a reaction in which 0.01 mol reacted, the heat released per mole is 1.254 ÷ 0.01 = 125.4 kJ. Because heat was released, the enthalpy change is ΔH = −125.4 kJ/mol.",
      ],
    },
    {
      heading: "7. Biotechnology and energy projects",
      paragraphs: [
        "Biotechnology uses living organisms, or their products, to make useful materials. Biogas is one example. Bacteria break down animal dung or crop waste in a sealed container without air, and the gas produced is rich in methane, which can be burned for cooking or heating.",
        "A class project on biogas or on solar heating is a good way to compare renewable and non-renewable sources. The project is run by the teacher, with adult supervision, because methane is flammable and gas tanks need care. Students should record the amount of gas or the temperature rise, and compare the results with the energy from the same mass of a fossil fuel.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Exothermic reactions have a negative ΔH, and endothermic reactions have a positive ΔH.",
    "Dissolving ammonium nitrate in water is endothermic. The water gets colder.",
    "A catalyst changes the activation energy but not the enthalpy change.",
    "The first law says energy is conserved. It is not created or destroyed.",
    "Biomass is renewable, but burning it still releases carbon dioxide.",
    "In q = m × c × ΔT, the mass is in grams and the temperature change is in degrees Celsius.",
  ],
  summary:
    "Renewable resources are replaced naturally and non-renewable resources are not, and each has its own advantages and disadvantages. Exothermic reactions give out heat and have a negative ΔH, while endothermic reactions take in heat and have a positive ΔH. Energy profiles show the reactant and product levels and the activation energy, and a catalyst lowers the peak. The first law conserves energy, the second law says entropy increases, and q = mcΔT gives the heat absorbed by water.",
  quick: {
    intro: "Week 3 revision sheet. Energy resources, exothermic and endothermic reactions, and heat calculations.",
    blocks: [
      {
        heading: "1. Energy resources",
        points: [
          "Renewable: solar, wind, hydroelectric, tidal, geothermal, biomass.",
          "Non-renewable: coal, petroleum, natural gas, uranium.",
        ],
        warning: "Biomass is renewable, but burning it still gives out carbon dioxide.",
      },
      {
        heading: "2. Exothermic and endothermic",
        points: [
          "Exothermic: heat given out, ΔH negative, surroundings warmer.",
          "Endothermic: heat taken in, ΔH positive, surroundings colder.",
          "Catalyst: lowers activation energy, does not change ΔH.",
        ],
      },
      {
        heading: "3. Heat calculation",
        points: [
          "q = m × c × ΔT, with c = 4.18 J/(g °C) for water.",
          "ΔH per mole = heat ÷ number of moles, with the sign of the heat change.",
        ],
      },
    ],
    likely: [
      { question: "What sign does ΔH have for an exothermic reaction?", answer: "Negative." },
      { question: "Is photosynthesis exothermic or endothermic?", answer: "Endothermic." },
      { question: "Why is ammonium nitrate used in instant cold packs?", answer: "Dissolving it in water is endothermic, so the pack gets cold." },
      { question: "What does the first law of thermodynamics say?", answer: "Energy cannot be created or destroyed, only converted from one form to another." },
      { question: "What does a catalyst do to the energy profile?", answer: "It lowers the peak, so the activation energy is smaller. The enthalpy change is unchanged." },
      { question: "What is the specific heat capacity of water used in q = mcΔT?", answer: "4.18 J/(g °C)." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A reaction that gives out heat to its surroundings is called", options: ["exothermic", "endothermic", "isothermal", "catalytic"], answer: "A", explanation: "An exothermic reaction releases heat, so the surroundings become warmer." },
    { number: 2, kind: "Objective", prompt: "Which of these is an endothermic process?", options: ["combustion of methane", "neutralisation of an acid by an alkali", "respiration in cells", "photosynthesis"], answer: "D", explanation: "Photosynthesis takes in energy from light, so it is endothermic. The other three give out heat." },
    { number: 3, kind: "Objective", prompt: "Which of these energy resources is renewable?", options: ["coal", "petroleum", "natural gas", "wind"], answer: "D", explanation: "Wind is replaced naturally. Coal, petroleum and natural gas are fossil fuels that cannot be replaced quickly." },
    { number: 4, kind: "Objective", prompt: "The enthalpy change, ΔH, of an exothermic reaction is", options: ["positive", "negative", "equal to the total bond energy of the products", "equal to the activation energy"], answer: "B", explanation: "In an exothermic reaction the products have less enthalpy than the reactants, so ΔH is negative." },
    { number: 5, kind: "Objective", prompt: "In the energy profile of an endothermic reaction, the products are at", options: ["an energy level equal to zero", "a lower energy level than the reactants", "the same level as the catalyst", "a higher energy level than the reactants"], answer: "D", explanation: "An endothermic reaction takes in heat, so the products end up above the reactants." },
    { number: 6, kind: "Objective", prompt: "Dissolving ammonium nitrate in water makes the water colder. This process is", options: ["exothermic", "endothermic", "a neutralisation", "a combustion"], answer: "B", explanation: "The process takes in heat from the water, so it is endothermic." },
    { number: 7, kind: "Objective", prompt: "The energy released when one mole of a fuel burns completely in oxygen is called", options: ["heat of formation", "heat of neutralisation", "heat of combustion", "enthalpy of solution"], answer: "C", explanation: "The heat of combustion is defined for complete burning of one mole of a substance in oxygen." },
    { number: 8, kind: "Objective", prompt: "The first law of thermodynamics states that", options: ["energy cannot be created or destroyed", "energy is lost from the universe in every reaction", "heat flows from a cold body to a hot body", "every reaction gives out heat to the surroundings"], answer: "A", explanation: "Energy is conserved. It changes from one form to another, but its total stays the same." },
    { number: 9, kind: "Objective", prompt: "Adding a catalyst to an exothermic reaction changes its", options: ["total energy released", "enthalpy change", "activation energy only", "heat of combustion"], answer: "C", explanation: "A catalyst lowers the activation energy. The energy levels of the reactants and products, and so ΔH, stay the same." },
    { number: 10, kind: "Objective", prompt: "In the equation q = m × c × ΔT, the symbol c stands for", options: ["specific heat capacity", "concentration", "rate constant", "electric charge"], answer: "A", explanation: "c is the specific heat capacity, the energy needed to raise 1 g of a substance by 1 °C." },
    { number: 11, kind: "Objective", prompt: "A 50 g sample of water warms by 6 °C. Using c = 4.18 J/(g °C), the heat absorbed is", options: ["8.36 J", "300 J", "1254 J", "12540 J"], answer: "C", explanation: "q = 50 × 4.18 × 6 = 1254 J. The other options come from leaving out a factor or multiplying by the wrong number." },
    { number: 12, kind: "Objective", prompt: "A reaction releases 1.254 kJ of heat when 0.01 mol reacts. The enthalpy change per mole is", options: ["−125.4 kJ/mol", "−1.254 kJ/mol", "−0.01 kJ/mol", "−12.54 kJ/mol"], answer: "A", explanation: "ΔH = −1.254 ÷ 0.01 = −125.4 kJ/mol. The heat is released, so the sign is negative." },
    { number: 13, kind: "Objective", prompt: "Which pairing of a reaction with its sign of ΔH is correct?", options: ["dissolving NH₄NO₃: negative", "photosynthesis: negative", "neutralisation: positive", "combustion: negative"], answer: "D", explanation: "Combustion releases heat, so ΔH is negative. Photosynthesis and dissolving ammonium nitrate are endothermic, and neutralisation is exothermic." },
    { number: 14, kind: "Objective", prompt: "Respiration in living cells is best described as", options: ["a precipitation reaction", "an endothermic reaction", "an electrolysis reaction", "an exothermic reaction"], answer: "D", explanation: "Respiration releases energy from food, so it is exothermic." },
    { number: 15, kind: "Objective", prompt: "Which is a disadvantage of renewable energy sources such as wind and solar?", options: ["they will run out within a few decades", "they release large amounts of carbon dioxide when used", "their supply depends on weather or location", "they produce radioactive waste in operation"], answer: "C", explanation: "Wind and solar supply depends on the weather and location. The other options describe fossil fuels or nuclear power, or are not true." },
    { number: 16, kind: "Theory", prompt: "Using energy profiles, explain how an exothermic reaction differs from an endothermic reaction.", answer: "In an exothermic reaction the products are at a lower energy level than the reactants, ΔH is negative and heat is given out. In an endothermic reaction the products are at a higher energy level, ΔH is positive and heat is taken in from the surroundings." },
    { number: 17, kind: "Theory", prompt: "Compare renewable and non-renewable energy resources. Give one example of each, and one advantage and one disadvantage of each.", answer: "Renewable: solar energy is replaced naturally and causes little pollution in use, but it depends on sunshine. Non-renewable: coal is reliable and concentrated, but burning it releases carbon dioxide and it will run out." },
    { number: 18, kind: "Theory", prompt: "State the second law of thermodynamics, and give an everyday example that illustrates it.", answer: "The second law says that in any spontaneous process the total entropy, or disorder, of the system and its surroundings increases. Heat flows from a hot body to a cold one. A hot cup of tea cools down to room temperature and does not reheat itself." },
    { number: 19, kind: "Theory", prompt: "Define the heat of combustion, and explain why its enthalpy change is negative.", answer: "The heat of combustion is the heat released when one mole of a substance burns completely in oxygen. The enthalpy change is negative because heat leaves the reacting system and passes to the surroundings." },
    { number: 20, kind: "Theory", prompt: "Explain what enthalpy change means, and write the formula that defines it.", answer: "Enthalpy change is the heat exchanged at constant pressure. It is calculated as ΔH = H(products) − H(reactants). A negative value means heat is given out, and a positive value means heat is taken in." },
  ] as PracticeQuestion[],
};
