import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondChemistryWeek12: Lesson = {
  id: "ss2-second-chemistry-week-12",
  week: "Week 12",
  title: "Revision and examination",
  subtitle: "A revision of the whole second term, from rates and energy to equilibrium, hydrogen, oxygen, the halogens, nitrogen and sulphur, with new practice questions.",
  source: "Written by Edify for the SS2 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the main reaction types, the factors that change rate, and how to calculate a rate.",
    "Calculate ΔH, q = mcΔT, ΔG and the temperature at which ΔG is zero.",
    "Write Kc expressions, and predict the effect of changes on an equilibrium.",
    "Recall the preparation, properties, tests and uses of hydrogen, oxygen, chlorine, ammonia and sulphuric acid.",
    "Set out working clearly, with units, in an exam-style answer.",
  ],
  sections: [
    {
      heading: "1. Equations, mole ratios and rates",
      paragraphs: [
        "Balance equations with coefficients only. Use the coefficients as the mole ratio. Rate is the amount changed divided by the time taken, and its unit includes the time. Collision theory explains the factors: concentration, pressure for gases, temperature, surface area and catalysts. Each one changes how often collisions happen or how many have enough energy.",
        "Reaction types to recognise are combination, decomposition, displacement, neutralisation, precipitation and combustion. A displacement reaction happens when a more reactive element pushes a less reactive one out of its compound.",
      ],
    },
    {
      heading: "2. Energy, enthalpy and spontaneity",
      paragraphs: [
        "Exothermic reactions give out heat and have a negative ΔH. Endothermic reactions take in heat and have a positive ΔH. The heat absorbed by water is q = m × c × ΔT, with c = 4.18 J/(g °C). Divide the heat by the number of moles to find the enthalpy change per mole.",
        "Gibbs free energy is ΔG = ΔH − TΔS, with ΔS in kJ/K and T in kelvin. A reaction is spontaneous when ΔG is negative. ΔG is zero at T = ΔH ÷ ΔS. The signs of ΔH and ΔS decide whether a reaction is spontaneous at high, low or all temperatures.",
      ],
    },
    {
      heading: "3. Equilibrium and the Haber process",
      paragraphs: [
        "A reversible reaction reaches dynamic equilibrium in a closed system when the forward and reverse rates are equal. Le Chatelier’s principle says the position moves to oppose a change. Higher pressure moves it toward the side with fewer gas molecules. A catalyst changes the speed of reaching equilibrium, not the position or Kc.",
        "Kc has products on the top and reactants on the bottom, each raised to its coefficient. It changes only with temperature. The Haber process, N₂ + 3H₂ ⇌ 2NH₃, uses an iron catalyst at about 450 °C and about 200 atmospheres.",
      ],
    },
    {
      heading: "4. Hydrogen, oxygen and oxides",
      paragraphs: [
        "Hydrogen is a non-metal gas, with configuration 1s¹ and three isotopes. It is made from zinc and dilute acid, or from methane and steam. It burns with a squeaky pop, and it is a reducing agent. Oxygen is made by heating potassium chlorate(V) with manganese(IV) oxide, and a glowing splint relights in it. Oxygen has two allotropes, O₂ and ozone, O₃.",
        "Oxides are acidic, basic, amphoteric or neutral. Carbon dioxide is acidic, calcium oxide is basic, zinc oxide is amphoteric and carbon monoxide is neutral.",
      ],
    },
    {
      heading: "5. Halogens, nitrogen and sulphur",
      paragraphs: [
        "The halogens have seven outer electrons. Going down the group, melting point rises and reactivity falls. Chlorine is made from manganese(IV) oxide and concentrated hydrochloric acid, and it bleaches by oxidation. Halides are identified with acidified silver nitrate: white for chloride, cream for bromide, yellow for iodide.",
        "Nitrogen has a triple bond in N₂. Ammonia is made by the Haber process, dried with quicklime, and tested with damp red litmus. Nitrates are identified by the brown ring test. Sulphur is a Group VI element with allotropes made of S₈ rings. The Frasch process melts it underground. In H₂SO₄ the oxidation number of sulphur is +6.",
      ],
    },
    {
      heading: "6. Working in an examination",
      paragraphs: [
        "Show each step of a calculation, with units at every stage. Write the formula before you substitute numbers. Check the answer by working it a second way, for example by multiplying back. For a theory question, define the term first, then explain the reason, and finish with an example.",
      ],
      warning: "Lose no marks on units. A rate in cm³ without a time, or an enthalpy without a sign, is incomplete.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Rate has a time in its unit. A gas volume per second is cm³/s.",
    "For ΔG = ΔH − TΔS, ΔS must be in kJ/K and T in kelvin.",
    "A catalyst does not change Kc or the position of equilibrium.",
    "Sulphur is in Group VI, and its allotropes are made of S₈ rings.",
    "Oxygen has two allotropes: O₂ and ozone, O₃.",
    "The ozone layer problem and the greenhouse effect are two different problems.",
  ],
  summary:
    "The second term joins rates, energy and equilibrium through collision theory, enthalpy and Gibbs free energy, and equilibrium constants. The elements hydrogen, oxygen, chlorine, nitrogen and sulphur each have a preparation, a set of properties and a test or industrial process that examiners ask about. Calculations must show units, and the signs of ΔH and ΔS decide spontaneity. Practise the calculations and the explanations together.",
  quick: {
    intro: "Week 12 revision sheet. The whole second term in one page.",
    blocks: [
      {
        heading: "1. Rates and energy",
        points: [
          "Rate = amount changed ÷ time. Factors: concentration, pressure, temperature, surface area, catalyst.",
          "q = m × c × ΔT. ΔG = ΔH − TΔS. Spontaneous when ΔG is negative.",
        ],
        warning: "Convert ΔS to kJ/K and temperature to kelvin before substituting.",
      },
      {
        heading: "2. Equilibrium",
        points: [
          "Kc: products on top, reactants on the bottom, each raised to its coefficient.",
          "Haber: N₂ + 3H₂ ⇌ 2NH₃, iron catalyst.",
        ],
      },
      {
        heading: "3. Elements and tests",
        points: [
          "Hydrogen: squeaky pop. Oxygen: glowing splint relights. Chloride: white with silver nitrate.",
          "Nitrate: brown ring. Ammonium: ammonia gas on warming with sodium hydroxide.",
        ],
      },
    ],
    likely: [
      { question: "What is the formula linking ΔG, ΔH and ΔS?", answer: "ΔG = ΔH − TΔS." },
      { question: "What is Kc for H₂ + I₂ ⇌ 2HI?", answer: "[HI]² ÷ ([H₂][I₂])." },
      { question: "What is the test for chloride ions?", answer: "Acidify, then add silver nitrate: a white precipitate forms." },
      { question: "What is the catalyst in the Haber process?", answer: "Iron." },
      { question: "What is the oxidation number of sulphur in SO₂?", answer: "+4." },
      { question: "What is the Frasch process used for?", answer: "Extracting sulphur from underground deposits." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which change is a combination reaction?", options: ["calcium carbonate → calcium oxide + carbon dioxide", "sodium + chlorine → sodium chloride", "zinc + copper sulphate → zinc sulphate + copper", "sodium hydroxide + hydrochloric acid → sodium chloride + water"], answer: "B", explanation: "Two elements join to form one compound, which is a combination reaction. The others are decomposition, displacement and neutralisation." },
    { number: 2, kind: "Objective", prompt: "In the equation 2H₂O₂ → 2H₂O + O₂, the mole ratio of hydrogen peroxide to oxygen is", options: ["2 to 1", "1 to 2", "1 to 1", "2 to 3"], answer: "A", explanation: "The coefficients are 2 for hydrogen peroxide and 1 for oxygen, so the ratio is 2 to 1." },
    { number: 3, kind: "Objective", prompt: "A solid loses mass at a rate of 0.25 g/s. In 8 seconds, the mass lost is", options: ["2 g", "0.03 g", "32 g", "0.5 g"], answer: "A", explanation: "Mass lost = rate × time = 0.25 × 8 = 2 g." },
    { number: 4, kind: "Objective", prompt: "Which factor increases the rate of a reaction by exposing more of a solid to the other reactant?", options: ["mass of the container", "volume of the flask", "number of flasks used", "surface area"], answer: "D", explanation: "A larger surface area of the solid gives more collisions per second with the other reactant." },
    { number: 5, kind: "Objective", prompt: "On an energy profile, the height from the reactants up to the peak represents", options: ["heat of combustion", "activation energy", "entropy", "the equilibrium constant"], answer: "B", explanation: "The climb from the reactant level to the peak is the activation energy." },
    { number: 6, kind: "Objective", prompt: "Which of these is an exothermic process?", options: ["photosynthesis in green leaves", "the reaction of sodium with water", "dissolving ammonium chloride in water", "strongly heating calcium carbonate"], answer: "B", explanation: "Sodium reacts vigorously with water and gives out heat. The other three take in heat." },
    { number: 7, kind: "Objective", prompt: "A reaction releases 60 kJ of heat when 0.5 mol reacts. The enthalpy change per mole is", options: ["−120 kJ/mol", "−30 kJ/mol", "+120 kJ/mol", "−60 kJ/mol"], answer: "A", explanation: "ΔH = −60 ÷ 0.5 = −120 kJ/mol. The sign is negative because heat is released." },
    { number: 8, kind: "Objective", prompt: "A 200 g sample of water is heated, and its temperature rises by 5 °C. Using c = 4.18 J/(g °C), the heat absorbed is", options: ["4180 J", "836 J", "2090 J", "41800 J"], answer: "A", explanation: "q = 200 × 4.18 × 5 = 4180 J. The other options leave out a factor or use the wrong multiplier." },
    { number: 9, kind: "Objective", prompt: "Which statement about the second law of thermodynamics is correct?", options: ["heat flows from cold to hot spontaneously", "energy is created in exothermic reactions", "entropy of an isolated system tends to increase", "all heat can be turned into work with no loss"], answer: "C", explanation: "The second law says that the entropy of an isolated system tends to increase in a spontaneous process." },
    { number: 10, kind: "Objective", prompt: "At equilibrium, the Gibbs free energy change, ΔG, is", options: ["positive", "negative", "zero", "equal to ΔS"], answer: "C", explanation: "When ΔG is zero, the forward and reverse processes are balanced, which is equilibrium." },
    { number: 11, kind: "Objective", prompt: "A reaction has ΔH = +40 kJ and ΔS = +0.080 kJ/K. The temperature at which ΔG = 0 is", options: ["0.002 K", "50 K", "3200 K", "500 K"], answer: "D", explanation: "T = ΔH ÷ ΔS = 40 ÷ 0.080 = 500 K." },
    { number: 12, kind: "Objective", prompt: "Adding more product to an equilibrium mixture moves the position", options: ["to the left", "to the right", "neither left nor right", "to the right, and Kc rises"], answer: "A", explanation: "The system moves to use up the added product, so the position shifts toward the reactants." },
    { number: 13, kind: "Objective", prompt: "Which change increases the yield of ammonia in the Haber process?", options: ["adding argon at constant volume", "raising the temperature", "removing all the hydrogen", "increasing the pressure"], answer: "D", explanation: "Higher pressure favours the side with fewer gas molecules, which is ammonia. Higher temperature, removing hydrogen and adding argon do not increase the yield." },
    { number: 14, kind: "Objective", prompt: "Which halogen is a grey-black solid at room temperature?", options: ["fluorine", "bromine", "chlorine", "iodine"], answer: "D", explanation: "Iodine is a grey-black crystalline solid. Bromine is a liquid, and chlorine and fluorine are gases." },
    { number: 15, kind: "Objective", prompt: "In the reaction Br₂ + 2KI → 2KBr + I₂, which element is displaced?", options: ["iodine", "bromine", "potassium", "potassium bromide"], answer: "A", explanation: "Bromine is more reactive than iodine, so it pushes iodine out of potassium iodide." },
    { number: 16, kind: "Objective", prompt: "The bleaching action of chlorine in water is best described as", options: ["reduction", "oxidation", "neutralisation", "precipitation"], answer: "B", explanation: "Hypochlorous acid oxidises the colouring matter, and the colour is removed." },
    { number: 17, kind: "Objective", prompt: "Which ionic equation describes the formation of the yellow precipitate in the halide test?", options: ["Ag(s) + I₂(aq) → AgI₂(s)", "Ag⁺(aq) + I⁻(aq) → AgI(s)", "AgNO₃(aq) → Ag(s) + NO₃(g)", "Ag⁺(aq) + 2I⁻(aq) → AgI₂(s)"], answer: "B", explanation: "Silver ions and iodide ions combine to form solid silver iodide, which is yellow. The charges balance in the correct equation." },
    { number: 18, kind: "Objective", prompt: "The two starting gases in the Haber process are", options: ["ammonia and hydrogen", "nitrogen and oxygen", "nitrogen and hydrogen", "carbon monoxide and hydrogen"], answer: "C", explanation: "Nitrogen and hydrogen react over an iron catalyst to form ammonia." },
    { number: 19, kind: "Objective", prompt: "A solution of ammonia in water is", options: ["neutral", "acidic", "alkaline", "saturated with acid"], answer: "C", explanation: "Ammonia is a base, so its solution is alkaline and turns red litmus blue." },
    { number: 20, kind: "Objective", prompt: "The oxidation number of nitrogen in nitric acid, HNO₃, is", options: ["+3", "+5", "−3", "+1"], answer: "B", explanation: "H is +1 and each O is −2, so 1 + N + 3(−2) = 0, which gives N = +5." },
    { number: 21, kind: "Objective", prompt: "The greenhouse effect is caused mainly by gases that", options: ["absorb infrared radiation from the earth", "absorb ultraviolet radiation from the sun", "release chlorine atoms into the stratosphere", "dissolve in water to form strong bases"], answer: "A", explanation: "Greenhouse gases absorb and re-emit infrared heat, which keeps the earth warm." },
    { number: 22, kind: "Objective", prompt: "Carbon monoxide is produced in air pollution mainly when fuel is burned", options: ["incompletely", "completely", "at very low temperatures only", "in the presence of excess nitrogen"], answer: "A", explanation: "Incomplete combustion, with too little oxygen, produces carbon monoxide instead of carbon dioxide." },
    { number: 23, kind: "Theory", prompt: "A reaction at 298 K has ΔH = −110 kJ and ΔS = −0.250 kJ/K. Calculate ΔG, and state whether the reaction is spontaneous at 298 K.", answer: "ΔG = ΔH − TΔS = −110 − (298 × −0.250) = −110 + 74.5 = −35.5 kJ. ΔG is negative, so the reaction is spontaneous at 298 K." },
    { number: 24, kind: "Theory", prompt: "Explain why a catalyst does not change the value of Kc, and state what it does change.", answer: "Kc depends only on temperature. A catalyst speeds up the forward and reverse reactions by the same amount, so the position of equilibrium and Kc are unchanged. It only changes how quickly equilibrium is reached." },
    { number: 25, kind: "Theory", prompt: "Describe the test for chloride ions, and explain why the solution is first acidified with dilute nitric acid.", answer: "Acidify the solution with dilute nitric acid, then add silver nitrate solution. A white precipitate of silver chloride shows chloride ions are present. The acid removes carbonate ions, which would otherwise form a white precipitate with silver ions and give a false result." },
    { number: 26, kind: "Theory", prompt: "A mixture of hydrogen and oxygen is ignited. Write the balanced equation, state whether the energy change is exothermic or endothermic, and name the product.", answer: "2H₂ + O₂ → 2H₂O. The reaction is exothermic, because it gives out heat and ΔH is negative. The product is water." },
    { number: 27, kind: "Theory", prompt: "Explain why a lighted splint gives a squeaky pop in hydrogen, but a glowing splint relights in oxygen.", answer: "Hydrogen is flammable, so a lighted splint ignites it with a squeaky pop as the hydrogen burns in air. Oxygen supports combustion, so a glowing splint, which has a hot spot but no flame, bursts into flame in it." },
    { number: 28, kind: "Theory", prompt: "Describe how the brown ring test for nitrate ions is carried out, and explain what the brown ring shows.", answer: "Add freshly prepared iron(II) sulphate solution to the nitrate solution, then add concentrated sulphuric acid slowly down the side of the tube. A brown ring forms at the junction of the two liquids, which shows that nitrate ions are present." },
    { number: 29, kind: "Theory", prompt: "In the Haber process, 0.4 mol of ammonia is needed. Calculate the amount of hydrogen, in mol, that must react to form it, using N₂ + 3H₂ ⇌ 2NH₃.", answer: "The ratio of H₂ to NH₃ is 3 to 2. Amount of H₂ = 0.4 × 3 ÷ 2 = 0.6 mol." },
    { number: 30, kind: "Theory", prompt: "Sketch and label an energy profile for an endothermic reaction, with and without a catalyst, and state what the catalyst changes.", answer: "The reactants start at a low energy level, the energy rises to a peak, and the products end at a higher level than the reactants. The catalysed curve has a lower peak. The catalyst lowers the activation energy, and it does not change the enthalpy change, which is the difference between the reactant and product levels." },
  ] as PracticeQuestion[],
};
