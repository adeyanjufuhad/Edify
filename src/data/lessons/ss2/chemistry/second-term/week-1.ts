import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondChemistryWeek1: Lesson = {
  id: "ss2-second-chemistry-week-1",
  week: "Week 01",
  title: "Rate of reaction, collision theory and activation energy",
  subtitle: "Write and balance chemical equations, define the rate of reaction, and explain collision theory and activation energy.",
  source: "Written by Edify for the SS2 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Identify the reactants and products in a word equation and in a symbol equation.",
    "Write and balance chemical equations, using state symbols where they are needed.",
    "Define the rate of reaction and describe how it can be measured.",
    "Explain collision theory, including what makes a collision successful.",
    "Define activation energy and describe its effect on an energy profile.",
  ],
  sections: [
    {
      heading: "1. Reactants, products and chemical equations",
      paragraphs: [
        "A chemical reaction changes the substances present. The substances that react are the reactants, and the substances that form are the products. In a word equation the names are written out: magnesium + hydrochloric acid → magnesium chloride + hydrogen. A symbol equation shows the formulas instead: Mg + 2HCl → MgCl₂ + H₂.",
        "A balanced equation has the same number of atoms of each element on both sides. Balancing is done by changing the coefficients, which are the numbers in front of the formulas. Never change a subscript, because a subscript is part of the identity of the substance. For example, H₂O cannot become H₂O₂ to balance an equation.",
        "Work through the balancing one element at a time. Take the equation CaCO₃ + HCl → CaCl₂ + H₂O + CO₂. Calcium is 1 on each side and carbon is 1 on each side. Oxygen is 3 on the left and 1 + 2 = 3 on the right. Hydrogen and chlorine are not balanced yet, so put 2 in front of HCl. Now hydrogen is 2 on each side and chlorine is 2 on each side. The balanced equation is CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.",
        "State symbols show the physical state: (s) for solid, (l) for liquid, (g) for gas and (aq) for a substance dissolved in water. For example, Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g).",
      ],
      points: [
        "Reactants are on the left, products on the right.",
        "Balance by changing coefficients, never subscripts.",
        "Count every element on both sides before you finish.",
      ],
    },
    {
      heading: "2. What a balanced equation tells us",
      paragraphs: [
        "The coefficients show the mole ratio of the reaction. In 2H₂ + O₂ → 2H₂O, two molecules of hydrogen react with one molecule of oxygen to give two molecules of water. In moles, 2 mol of hydrogen react with 1 mol of oxygen to give 2 mol of water. The same ratio holds for any amount, so 4 mol of hydrogen would need 2 mol of oxygen.",
      ],
    },
    {
      heading: "3. Rate of reaction",
      paragraphs: [
        "The rate of reaction is the change in the amount of reactant used, or product formed, in a given time. Its unit depends on how the amount is measured. For a gas, the rate is written in cm³ per second. For a mass change, it is written in grams per second.",
        "A reaction that produces a gas can be followed with a gas syringe. The volume of gas is read every 10 seconds and plotted against time. The gradient (slope) of the graph is the rate. The graph is steepest at the start, when the reactants are most concentrated, and it levels off when one reactant is used up.",
        "Another method is the cross method. A cross is drawn under a flask, and the time taken for the cross to disappear when a cloudy product forms is recorded. Here the rate is taken as 1 divided by the time, because a shorter time means a faster rate.",
      ],
      diagram: "Draw a graph with time in seconds on the horizontal axis and volume of gas in cm³ on the vertical axis. Draw a curve that rises steeply at first and then flattens. Label the steep part ‘fastest’ and the flat part ‘reaction slowing down’.",
    },
    {
      heading: "4. Collision theory",
      paragraphs: [
        "Particles must collide before they can react. Collision theory says that a collision is successful, and leads to a reaction, only if two conditions are met. The particles must have enough energy when they collide, and they must hit each other in the correct orientation, meaning in the correct position to form new bonds.",
        "The rate of reaction depends on how often successful collisions happen. Anything that increases the number of successful collisions per second increases the rate. Milk sours faster on a warm day than in a cool place, because the particles move faster, collide more often and with more energy.",
      ],
    },
    {
      heading: "5. Activation energy",
      paragraphs: [
        "Activation energy is the minimum energy that colliding particles must have for a reaction to occur. It is an energy barrier. Most particles do not have enough energy to get over it at a given temperature, so only a fraction of the collisions succeed.",
        "An energy profile diagram shows this barrier. The reactants start at one energy level, the energy rises to a peak, and then the products settle at their energy level. The height from the reactants up to the peak is the activation energy. A catalyst gives the reaction a different route with a lower peak, so the activation energy is lower and more collisions succeed.",
      ],
      diagram: "Draw an energy profile with energy on the vertical axis and reaction progress on the horizontal axis. Start with reactants on a low level, draw a hump to a peak, and then end at the product level. Mark the distance from the reactants to the peak as ‘activation energy’. Draw a second, lower hump for the catalysed reaction.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Balancing changes the coefficients only. Changing a subscript changes the substance.",
    "Rate of reaction is an amount changed per unit time, so its unit always has a time in it.",
    "A collision must have enough energy and the correct orientation to be successful.",
    "Activation energy is the minimum energy needed to start a reaction, not the energy released by it.",
    "A catalyst lowers the activation energy. It is not used up in the reaction.",
    "In a cross method experiment, a shorter time means a faster rate.",
  ],
  summary:
    "A balanced equation has the same number of each atom on both sides, and it is balanced with coefficients only. The rate of reaction is the amount changed per unit time, and it can be found from the gradient of a graph. Collision theory says that a successful collision needs enough energy and the correct orientation. Activation energy is the energy barrier that a catalyst lowers.",
  quick: {
    intro: "Week 1 revision sheet. Equations, rate, collision theory and activation energy.",
    blocks: [
      {
        heading: "1. Equations",
        points: [
          "Reactants are on the left; products are on the right.",
          "Balance with coefficients. Never change subscripts.",
          "State symbols: (s), (l), (g), (aq).",
        ],
        warning: "Changing a subscript changes the substance. H₂O and H₂O₂ are different.",
      },
      {
        heading: "2. Rate",
        points: [
          "Rate = amount changed ÷ time.",
          "The gradient of a volume against time graph gives the rate.",
          "The rate is fastest at the start and slows as reactants are used up.",
        ],
      },
      {
        heading: "3. Collision theory and activation energy",
        points: [
          "A successful collision needs enough energy and the correct orientation.",
          "Activation energy is the minimum energy needed for a reaction to start.",
          "A catalyst lowers the activation energy.",
        ],
      },
    ],
    likely: [
      { question: "What must a collision have to be successful?", answer: "Enough energy (at least the activation energy) and the correct orientation." },
      { question: "What is activation energy?", answer: "The minimum energy colliding particles need for a reaction to occur." },
      { question: "What does a catalyst do to the activation energy?", answer: "It lowers it, by giving an alternative route." },
      { question: "What does the (aq) state symbol mean?", answer: "The substance is dissolved in water." },
      { question: "What is the unit of rate for a gas collected in a syringe?", answer: "cm³ per second (cm³/s)." },
      { question: "What is changed when you balance an equation?", answer: "Only the coefficients, never the subscripts." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "In the equation Mg + 2HCl → MgCl₂ + H₂, the number 2 in front of HCl is called a", options: ["coefficient", "subscript", "state symbol", "valency"], answer: "A", explanation: "A number written in front of a formula is a coefficient. It tells how many particles, or moles, of that substance take part in the reaction." },
    { number: 2, kind: "Objective", prompt: "A substance dissolved in water is labelled with which state symbol?", options: ["(aq)", "(l)", "(g)", "(s)"], answer: "A", explanation: "The symbol (aq) stands for aqueous, which means dissolved in water." },
    { number: 3, kind: "Objective", prompt: "The rate of a reaction is defined as", options: ["the number of particles in one mole", "the total mass of products formed in a reaction", "the energy needed to begin a reaction", "the change in amount of reactant or product per unit time"], answer: "D", explanation: "Rate measures how much reactant is used, or product formed, in a given time." },
    { number: 4, kind: "Objective", prompt: "According to collision theory, a successful collision needs particles to have", options: ["a catalyst and a high pressure", "enough energy and the correct orientation", "equal masses and equal volumes", "a change in colour before they meet"], answer: "B", explanation: "A collision must have enough energy and hit in the correct orientation to lead to a reaction." },
    { number: 5, kind: "Objective", prompt: "Activation energy is best described as", options: ["the energy released when a reaction ends", "the minimum energy needed for a reaction to start", "the total energy stored in the products", "the heat given out by a catalyst"], answer: "B", explanation: "Activation energy is an energy barrier. Particles must reach it before they can react." },
    { number: 6, kind: "Objective", prompt: "A catalyst speeds up a reaction by", options: ["using up the reactants faster", "raising the activation energy", "lowering the activation energy", "increasing the total energy of the products"], answer: "C", explanation: "A catalyst gives the reaction a route with a lower activation energy, so more collisions succeed." },
    { number: 7, kind: "Objective", prompt: "In the equation 2H₂ + O₂ → 2H₂O, how many molecules of water are formed from 2 molecules of hydrogen?", options: ["1", "3", "2", "4"], answer: "C", explanation: "The ratio of hydrogen to water is 2 to 2, so 2 molecules of hydrogen form 2 molecules of water." },
    { number: 8, kind: "Objective", prompt: "Which of these equations is balanced?", options: ["H₂ + O₂ → H₂O", "2H₂ + 2O₂ → H₂O", "H₂ + 2O₂ → H₂O", "2H₂ + O₂ → 2H₂O"], answer: "D", explanation: "The balanced equation has 4 H and 2 O on each side. The others have unequal numbers of hydrogen or oxygen atoms." },
    { number: 9, kind: "Objective", prompt: "In the equation Fe + S → FeS, the product is", options: ["FeS", "S", "Fe", "Fe and S"], answer: "A", explanation: "Iron and sulphur are the reactants. The product is the compound iron(II) sulphide, written FeS." },
    { number: 10, kind: "Objective", prompt: "Which unit is most suitable for the rate of a reaction that produces a gas?", options: ["joules per gram", "grams per mole", "cm³ per second", "kilograms per litre"], answer: "C", explanation: "Rate is an amount per unit time. A gas volume per second, cm³ per second, fits this." },
    { number: 11, kind: "Objective", prompt: "When the temperature of a reaction mixture is raised, what happens?", options: ["more particles reach the activation energy", "activation energy drops to zero for all particles", "the reaction stops completely at a set point", "particles stop moving and collide less often"], answer: "A", explanation: "Higher temperature gives particles more energy, so a larger share of them reach the activation energy." },
    { number: 12, kind: "Objective", prompt: "In the balanced equation CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂, how many oxygen atoms are on each side?", options: ["2", "6", "4", "3"], answer: "D", explanation: "The left side has 3 oxygen atoms in CaCO₃. The right side has 1 in H₂O and 2 in CO₂, which is also 3." },
    { number: 13, kind: "Objective", prompt: "A graph of volume of gas against time is steepest at the start because", options: ["the products are used up very quickly", "the reactants are most concentrated at that point", "the catalyst is removed from the flask", "the flask is cooled during the reaction"], answer: "B", explanation: "At the start the reactants are at their highest concentration, so collisions are most frequent and the rate is greatest." },
    { number: 14, kind: "Objective", prompt: "Which state symbol is used for a liquid?", options: ["(s)", "(aq)", "(g)", "(l)"], answer: "D", explanation: "The symbol (l) stands for liquid. The symbol (s) is for solid, and (g) is for gas." },
    { number: 15, kind: "Objective", prompt: "Which statement about balancing a chemical equation is correct?", options: ["change the subscripts in the formulas", "change the coefficients only", "remove atoms from the products", "change the element symbols"], answer: "B", explanation: "Balancing is done by changing the coefficients. Subscripts and element symbols are part of the substance and must stay the same." },
    { number: 16, kind: "Theory", prompt: "Explain, using collision theory, why increasing the concentration of the reactants increases the rate of a reaction.", answer: "A higher concentration means more particles in the same volume. The particles collide more often, so there are more collisions per second. A larger number of collisions per second means more successful collisions, so the rate increases." },
    { number: 17, kind: "Theory", prompt: "Balance the equation for the reaction of calcium carbonate with hydrochloric acid, and explain what the coefficient 2 in front of HCl tells you.", answer: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Each side has 1 Ca, 1 C, 3 O, 2 H and 2 Cl. The coefficient 2 shows that 2 mol of HCl react with every 1 mol of CaCO₃." },
    { number: 18, kind: "Theory", prompt: "Define activation energy, and describe how it appears on an energy profile diagram.", answer: "Activation energy is the minimum energy colliding particles must have before a reaction can occur. On an energy profile, the reactants start at a lower energy level, the energy rises to a peak, and the products follow. The height from the reactant level up to the peak is the activation energy." },
    { number: 19, kind: "Theory", prompt: "Describe how the rate of a reaction that produces a gas can be measured in the laboratory.", answer: "Connect the reaction flask to a gas syringe. Record the volume of gas every 10 seconds, and plot volume against time. The gradient of the graph gives the rate in cm³ per second. The steepest part of the graph shows the fastest rate." },
    { number: 20, kind: "Theory", prompt: "Explain how a catalyst speeds up a reaction, and state whether the catalyst is used up.", answer: "A catalyst provides an alternative route with a lower activation energy. More particles have enough energy to react, so more collisions are successful and the rate increases. The catalyst is not used up. It is chemically the same at the end of the reaction." },
  ] as PracticeQuestion[],
};
