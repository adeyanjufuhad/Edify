import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondChemistryWeek5: Lesson = {
  id: "ss2-second-chemistry-week-5",
  week: "Week 05",
  title: "Chemical equilibrium",
  subtitle: "Distinguish reversible and irreversible reactions, apply Le Chatelier’s principle, and write and calculate the equilibrium constant Kc.",
  source: "Written by Edify for the SS2 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Distinguish reversible from irreversible reactions, and explain dynamic equilibrium.",
    "Give examples of equilibrium in nature.",
    "State Le Chatelier’s principle and the law of mass action.",
    "Explain how concentration, pressure and temperature change the position of an equilibrium, and what a catalyst does.",
    "Write the expression for Kc and calculate its value from equilibrium concentrations.",
  ],
  sections: [
    {
      heading: "1. Reversible and irreversible reactions",
      paragraphs: [
        "A reversible reaction can go in both directions, so the products can react back to give the reactants. It is written with the sign ⇌. The Haber process is reversible: N₂ + 3H₂ ⇌ 2NH₃. An irreversible reaction goes in one direction only, and it is written with an arrow →. Burning magnesium in air is effectively irreversible: 2Mg + O₂ → 2MgO.",
        "Some reversible changes are easy to see. Blue hydrated copper(II) sulphate, CuSO₄·5H₂O, turns white when heated, because the water is driven off. Adding water turns it blue again. Adding water is the reverse of the heating reaction.",
      ],
    },
    {
      heading: "2. Dynamic equilibrium",
      paragraphs: [
        "Equilibrium is reached when a reversible reaction takes place in a closed system and the rate of the forward reaction equals the rate of the reverse reaction. The concentrations of the substances then stay constant. The equilibrium is dynamic, because both reactions are still happening. Nothing has stopped. The concentrations are not always equal, only constant.",
        "Equilibrium in nature includes several examples. Water in a closed flask reaches equilibrium with its vapour at a fixed temperature. A saturated sugar solution with undissolved sugar present is in equilibrium, because sugar dissolves at the same rate as it crystallises. Carbon dioxide dissolves in water to form carbonic acid in soft drinks and in the sea. Oxygen binds to haemoglobin in the blood in a reversible way, so oxygen can be picked up in the lungs and released in the tissues. In limestone caves, water containing dissolved carbon dioxide and calcium carbonate reach an equilibrium that forms stalactites over long periods.",
      ],
    },
    {
      heading: "3. Le Chatelier’s principle",
      paragraphs: [
        "Le Chatelier’s principle says that when a system at equilibrium is disturbed, the position of equilibrium moves to partly oppose the change. The system does not undo the change completely.",
        "Concentration: adding more reactant moves the position to the right, toward the products. Removing a product also moves it to the right. Adding a product moves it to the left.",
        "Pressure: this affects only gas equilibria. Increasing the pressure moves the position toward the side with fewer gas molecules. In N₂ + 3H₂ ⇌ 2NH₃, there are 4 gas molecules on the left and 2 on the right, so raising the pressure moves the position to the right and increases the yield of ammonia.",
        "Temperature: if the forward reaction is exothermic, raising the temperature moves the position to the left. If the forward reaction is endothermic, raising the temperature moves it to the right. In the Haber process the forward reaction is exothermic, so a lower temperature favours a higher yield, but the rate is then too slow. A compromise temperature of about 450 °C is used with an iron catalyst.",
        "A catalyst does not change the position of equilibrium. It makes the system reach equilibrium faster, because it speeds up the forward and reverse reactions equally.",
      ],
    },
    {
      heading: "4. The equilibrium constant, Kc",
      paragraphs: [
        "The law of mass action says that, for a reaction at a given temperature, the ratio of the concentrations of products to reactants, each raised to the power of its coefficient, has a constant value. For aA + bB ⇌ cC + dD, the expression is Kc = [C]ᶜ[D]ᵈ ÷ ([A]ᵃ[B]ᵇ). Square brackets mean the concentration in mol/dm³ at equilibrium. Products go on the top and reactants on the bottom.",
        "Worked example. For H₂ + I₂ ⇌ 2HI, Kc = [HI]² ÷ ([H₂] [I₂]). At equilibrium, [HI] = 0.8, [H₂] = 0.2 and [I₂] = 0.2 mol/dm³. Kc = 0.8² ÷ (0.2 × 0.2) = 0.64 ÷ 0.04 = 16. This reaction has the same number of gas molecules on each side, so Kc has no unit.",
      ],
      table: {
        caption: "Effect of changes on the position of an equilibrium",
        head: ["Change", "Effect on the position", "Effect on Kc"],
        rows: [
          ["Add more reactant", "Moves toward the products", "No change"],
          ["Increase pressure (gases)", "Moves toward fewer gas molecules", "No change"],
          ["Raise temperature (forward exothermic)", "Moves toward the reactants", "Changes"],
          ["Add a catalyst", "No change", "No change"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A reversible reaction uses the sign ⇌. An irreversible reaction uses →.",
    "At equilibrium the forward and reverse rates are equal, but the concentrations are not necessarily equal.",
    "A catalyst reaches equilibrium faster and does not change the position of equilibrium.",
    "Kc depends only on temperature. Changing the concentrations or the pressure does not change Kc.",
    "In Kc, the products go on top and the reactants go on the bottom, each raised to its coefficient.",
    "Increasing pressure favours the side with fewer gas molecules.",
  ],
  summary:
    "Reversible reactions reach dynamic equilibrium in a closed system, when the forward and reverse rates are equal. Le Chatelier’s principle says the position of equilibrium moves to oppose a change in concentration, pressure or temperature. A catalyst speeds up the approach to equilibrium but does not change the position. Kc is found from the equilibrium concentrations with products on top, and it depends only on temperature.",
  quick: {
    intro: "Week 5 revision sheet. Reversible reactions, equilibrium, Le Chatelier’s principle and Kc.",
    blocks: [
      {
        heading: "1. Equilibrium",
        points: [
          "Reversible reactions use ⇌. Irreversible reactions use →.",
          "Dynamic equilibrium: forward rate = reverse rate in a closed system.",
        ],
      },
      {
        heading: "2. Le Chatelier",
        points: [
          "More reactant: shifts right.",
          "Higher pressure: shifts toward fewer gas molecules.",
          "Higher temperature: shifts in the endothermic direction.",
          "Catalyst: no change in position.",
        ],
        warning: "A catalyst speeds up equilibrium, but it does not move it.",
      },
      {
        heading: "3. Kc",
        points: [
          "Kc = [products] ÷ [reactants], each raised to its coefficient.",
          "Kc changes only when the temperature changes.",
        ],
      },
    ],
    likely: [
      { question: "What symbol shows a reversible reaction?", answer: "⇌." },
      { question: "What is dynamic equilibrium?", answer: "A state in a closed system where the forward and reverse reactions occur at equal rates." },
      { question: "What does Le Chatelier’s principle say?", answer: "A system at equilibrium moves to partly oppose any change applied to it." },
      { question: "Does a catalyst change the position of equilibrium?", answer: "No. It only speeds up how fast equilibrium is reached." },
      { question: "What happens to the position when pressure is increased on a gas equilibrium?", answer: "It moves toward the side with fewer gas molecules." },
      { question: "Which factor changes the value of Kc?", answer: "Temperature only." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which sign is used to show that a reaction is reversible?", options: ["⇌", "→", "=", "+"], answer: "A", explanation: "The double arrow ⇌ shows that the reaction can go in both directions." },
    { number: 2, kind: "Objective", prompt: "Which of these is an irreversible reaction?", options: ["burning magnesium in air", "N₂ + 3H₂ ⇌ 2NH₃", "carbon dioxide dissolving in water", "water changing to vapour in a closed flask"], answer: "A", explanation: "Burning magnesium in air goes to completion in one direction. The other three are reversible." },
    { number: 3, kind: "Objective", prompt: "A mixture at equilibrium in a closed container has", options: ["the reactants fully converted to products", "a forward rate that is faster than the reverse rate", "the same mass of each substance as at the start", "constant concentrations of all its substances"], answer: "D", explanation: "At equilibrium the concentrations are constant, although the reactions are still occurring in both directions." },
    { number: 4, kind: "Objective", prompt: "Which of these is a system at equilibrium?", options: ["a rusting iron nail", "a burning candle", "cooking an egg", "a saturated sugar solution with undissolved sugar present"], answer: "D", explanation: "Sugar dissolves and crystallises at equal rates in a saturated solution, which is an equilibrium." },
    { number: 5, kind: "Objective", prompt: "Le Chatelier’s principle states that when a system at equilibrium is disturbed, it", options: ["shifts only toward the products", "moves to increase the change", "moves to oppose the change", "stays exactly the same"], answer: "C", explanation: "The position of equilibrium shifts in a direction that partly opposes the change." },
    { number: 6, kind: "Objective", prompt: "For the equilibrium 2SO₂ + O₂ ⇌ 2SO₃, increasing the pressure moves the position", options: ["to the left, toward fewer gas molecules", "to the left, toward more gas molecules", "to the right, toward fewer gas molecules", "to the right, toward more gas molecules"], answer: "C", explanation: "There are 3 gas molecules on the left and 2 on the right, so higher pressure moves the position to the right." },
    { number: 7, kind: "Objective", prompt: "Adding a catalyst to an equilibrium mixture will", options: ["raise the percentage yield of the product", "move the position of equilibrium to the right", "lower the total amount of product formed", "reach equilibrium faster and keep the same position"], answer: "D", explanation: "A catalyst speeds up both reactions equally, so the position is unchanged." },
    { number: 8, kind: "Objective", prompt: "The forward reaction is exothermic. Raising the temperature will shift the position", options: ["to the left", "to the right", "to the right only at low pressure", "to the right only at high pressure"], answer: "A", explanation: "Raising the temperature favours the endothermic direction, which is the reverse of an exothermic forward reaction." },
    { number: 9, kind: "Objective", prompt: "Adding more reactant to an equilibrium mixture will", options: ["stop the reaction", "shift the position toward the reactants", "change the value of Kc", "shift the position toward the products"], answer: "D", explanation: "The added reactant is used up as the system moves to restore balance, so more product forms." },
    { number: 10, kind: "Objective", prompt: "Which is the correct expression for Kc for H₂ + I₂ ⇌ 2HI?", options: ["[HI]² ÷ ([H₂] [I₂])", "[H₂] [I₂] ÷ [HI]²", "[HI] ÷ ([H₂] + [I₂])", "2[HI] ÷ [H₂] [I₂]"], answer: "A", explanation: "Products go on the top, each raised to its coefficient, and reactants go on the bottom." },
    { number: 11, kind: "Objective", prompt: "At equilibrium, [H₂] = 0.2, [I₂] = 0.2 and [HI] = 0.8 mol/dm³. The value of Kc is", options: ["4", "16", "0.25", "0.04"], answer: "B", explanation: "Kc = 0.8² ÷ (0.2 × 0.2) = 0.64 ÷ 0.04 = 16." },
    { number: 12, kind: "Objective", prompt: "The value of the equilibrium constant Kc changes only when", options: ["the concentration of one reactant changes", "the temperature changes", "a catalyst is added", "the pressure changes at constant temperature"], answer: "B", explanation: "Kc depends only on temperature for a given reaction." },
    { number: 13, kind: "Objective", prompt: "In the equilibrium N₂ + 3H₂ ⇌ 2NH₃, which statement about the gas molecules is correct?", options: ["the left side has fewer gas molecules than the right", "two gas molecules on the left change to four on the right", "four gas molecules on the left change to two on the right", "the equation contains no gas molecules"], answer: "C", explanation: "There is 1 nitrogen molecule and 3 hydrogen molecules on the left, which is 4 molecules, and 2 ammonia molecules on the right." },
    { number: 14, kind: "Objective", prompt: "A dynamic equilibrium is a state in which", options: ["the forward and reverse reactions occur at equal rates", "all reactions have stopped", "the reactants are all used up", "the temperature falls to zero"], answer: "A", explanation: "Both reactions continue, and their rates are equal, so the concentrations stay constant." },
    { number: 15, kind: "Objective", prompt: "The forward reaction is endothermic. Which change shifts the position toward the products?", options: ["adding a catalyst", "lowering the temperature", "raising the temperature", "removing some of the reactants"], answer: "C", explanation: "Heat is taken in during the forward reaction, so raising the temperature favours it." },
    { number: 16, kind: "Theory", prompt: "Explain why a reversible reaction in a closed container reaches equilibrium, and describe what is happening at equilibrium.", answer: "Products build up and can react back, while the reactants keep reacting forward. At equilibrium the forward and reverse rates are equal in a closed system. The concentrations stay constant, but both reactions are still taking place." },
    { number: 17, kind: "Theory", prompt: "State Le Chatelier’s principle, and apply it to increasing the pressure on N₂ + 3H₂ ⇌ 2NH₃.", answer: "Le Chatelier’s principle says that a system at equilibrium moves to partly oppose a change. Increasing the pressure moves the position toward the side with fewer gas molecules. There are 4 gas molecules on the left and 2 molecules of ammonia on the right, so the position moves to the right and the yield of ammonia increases." },
    { number: 18, kind: "Theory", prompt: "Write the expression for Kc for 2NO₂ ⇌ N₂O₄, and explain what happens to Kc when only the concentration of NO₂ is changed.", answer: "Kc = [N₂O₄] ÷ [NO₂]². Changing only the concentration of NO₂ moves the position of equilibrium, but Kc stays the same, because the temperature has not changed." },
    { number: 19, kind: "Theory", prompt: "Describe the equilibrium in limestone caves between calcium carbonate, water and carbon dioxide, and explain what happens to it when carbon dioxide is removed.", answer: "CaCO₃ + H₂O + CO₂ ⇌ Ca²⁺ + 2HCO₃⁻. Water containing dissolved carbon dioxide dissolves the limestone to give calcium hydrogencarbonate. When carbon dioxide is removed, the position moves to the left and calcium carbonate is deposited, which forms stalactites and stalagmites over time." },
    { number: 20, kind: "Theory", prompt: "For the equilibrium 2A ⇌ B, [A] = 0.5 mol/dm³ and [B] = 0.2 mol/dm³ at equilibrium. Calculate Kc, with its unit.", answer: "Kc = [B] ÷ [A]² = 0.2 ÷ 0.5² = 0.2 ÷ 0.25 = 0.8 dm³/mol." },
  ] as PracticeQuestion[],
};
