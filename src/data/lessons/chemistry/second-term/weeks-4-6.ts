import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const chem2Weeks456: Lesson = {
  id: "ss1-second-chemistry-weeks-4-6",
  week: "Weeks 04–06",
  title: "Separation techniques: choosing and combining methods",
  subtitle: "Recap the separation methods from First Term, then plan the steps for mixtures that need two or more methods.",
  source: "Written by Edify for the SS1 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the property that each separation method depends on.",
    "Choose a method for a mixture by looking at the properties of its parts.",
    "Put the steps for a mixture of three or more parts in a safe, logical order.",
    "Calculate the percentage recovery of a substance from a separation.",
    "Name the safety rules for heating and diluting in separation work.",
  ],
  sections: [
    {
      heading: "1. A short recap",
      paragraphs: [
        "Each separation method works because the parts of a mixture differ in one physical property. Filtration uses particle size: the solid is too large to pass through the paper. Decantation uses density: the heavier solid settles and the liquid is poured off. Flotation uses density too, when a light solid floats on a liquid such as water. Magnetism separates magnetic solids such as iron. Sublimation separates a solid that turns straight into a gas on heating. Crystallisation uses solubility that changes with temperature. Distillation uses boiling points. Chromatography uses differences in how strongly each substance is held by the paper and carried by the solvent.",
      ],
      points: [
        "Filtration: particle size.",
        "Decantation and flotation: density.",
        "Magnet: magnetism. Sublimation: a solid changing straight to a gas.",
        "Crystallisation: solubility at different temperatures. Distillation: boiling point.",
        "Chromatography: attraction to the paper and solubility in the solvent.",
      ],
    },
    {
      heading: "2. Choosing a method",
      paragraphs: [
        "Start by listing what you know about each part of the mixture: whether it dissolves, whether it is magnetic, whether it is lighter or heavier than water, whether it melts, boils or sublimes, and its colour. The method is the one whose property is different between the parts. If no property separates two parts, a single method will not work, and you must change the mixture first, for example by adding a solvent.",
      ],
    },
    {
      heading: "3. Combining methods in order",
      paragraphs: [
        "A mixture of three or more parts usually needs several methods. Use these rules. Remove magnetic solids first, because a magnet is quick and clean. Use density methods such as flotation or decantation before a solvent is added. Dissolve soluble solids in water, then filter off the insoluble part. Recover the dissolved solid from the filtrate by evaporation, which should stop when crystals begin to form, and then cool and dry them.",
        "Example: a mixture of iron filings, sand and salt. Remove the iron with a magnet. Add water to dissolve the salt. Filter off the sand. Evaporate the filtrate to recover the salt.",
      ],
      points: [
        "Magnet first, if a magnetic part is present.",
        "Density methods before adding a solvent.",
        "Dissolve, filter, then evaporate the filtrate.",
      ],
    },
    {
      heading: "4. Percentage recovery",
      paragraphs: [
        "Percentage recovery shows how much of a part was kept. It is (mass recovered ÷ original mass) × 100%. A recovery below 100% is normal, because some substance is always lost on the apparatus, in the filter paper or in the transfer between containers.",
        "Example: a mixture contains 20 g of sand, and 16 g is recovered. The percentage recovery is (16 ÷ 20) × 100% = 80%.",
      ],
    },
    {
      heading: "5. Safety in separation work",
      paragraphs: [
        "Never heat a flammable solvent such as ethanol over a naked flame. Use a water bath or an electric heater. When you dilute concentrated acid, add the acid slowly to the water, and stir. Never add water to concentrated acid, because the heat released can make the liquid spatter. Do not evaporate a solution to complete dryness, because the solid can spatter and can decompose. Wear eye protection whenever you heat or pour a liquid.",
      ],
      warning: "Always add acid to water, never water to acid.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Filtration depends on particle size, decantation and flotation depend on density, and distillation depends on boiling point.",
    "Remove magnetic solids first when a mixture contains them.",
    "Percentage recovery is (mass recovered ÷ original mass) × 100%.",
    "Never heat a flammable solvent with a naked flame.",
    "Always add acid to water, never water to acid.",
    "Evaporation should stop before the solution is dry.",
  ],
  summary:
    "Each separation method depends on one property of the parts of a mixture. For mixtures of three or more parts, combine methods in a safe order: magnet first, density methods next, then dissolve, filter and evaporate. Percentage recovery is (mass recovered ÷ original mass) × 100%. Always add acid to water, and never heat a flammable solvent over a naked flame.",
  quick: {
    intro: "Weeks 4–6 revision sheet. Which property each method uses, and how to order the steps.",
    blocks: [
      {
        heading: "1. Property for each method",
        points: [
          "Filtration: particle size. Decantation, flotation: density.",
          "Magnet: magnetism. Sublimation: solid to gas. Distillation: boiling point.",
        ],
      },
      {
        heading: "2. Order of steps",
        points: [
          "Magnet first; density methods next.",
          "Dissolve, filter, then evaporate the filtrate.",
        ],
      },
      {
        heading: "3. Recovery and safety",
        points: [
          "Recovery = mass recovered ÷ original × 100%.",
        ],
        warning: "Add acid to water, never water to acid. No naked flame near flammable solvents.",
      },
    ],
    likely: [
      { question: "Which property does distillation depend on?", answer: "Boiling point." },
      { question: "Which method should be used first for a mixture containing iron filings?", answer: "A magnet." },
      { question: "Calculate the percentage recovery if 12 g is recovered from 20 g.", answer: "60%." },
      { question: "Why must acid be added to water, not water to acid?", answer: "Diluting concentrated acid releases heat, which can make the mixture spatter if water is added to the acid." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A mixture of iron filings and sulphur powder is best separated by starting with", options: ["filtration", "a magnet", "distillation", "decantation"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "Sawdust floats on water and sand sinks. Which method separates them?", options: ["flotation", "sublimation", "chromatography", "evaporation"], answer: "A" },
    { number: 3, kind: "Objective", prompt: "Decantation separates a solid from a liquid because the two parts differ in", options: ["colour", "magnetism", "density", "boiling point"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Paper chromatography separates dyes because they differ in", options: ["their density, which decides how far each dye travels", "their magnetism, which makes some dyes stick to the paper", "their attraction to the paper and their solubility in the solvent", "their boiling points, which decide how fast each dye evaporates"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "Simple distillation separates a liquid from a solution because the two parts have different", options: ["boiling points", "colours", "magnetism", "particle sizes"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Filtration separates a solid from a liquid because the solid particles are", options: ["magnetic, so a magnet can pull them out of the liquid", "larger than the holes in the filter paper", "lighter than water, so they float on the surface", "more soluble than the liquid they are mixed with"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "A magnet can separate two solids only if one of them is", options: ["soluble in water", "volatile", "ferromagnetic", "less dense"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Sublimation separates a solid from a mixture because the solid", options: ["changes directly to a gas on heating", "dissolves in water to form a clear solution", "is magnetic and is pulled out by a magnet", "floats on water and can be skimmed off"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "Crystallisation of a solid from its solution depends on", options: ["the colour of the solution and how dark it looks", "its magnetism, which is strong in most salts", "its solubility changing with temperature", "its particle size, which decides how fast it dissolves"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "A 50 g mixture contains 20 g of sand. After separation, 16 g of sand is recovered. The percentage recovery of sand is", options: ["32%", "40%", "80%", "125%"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "Why must a flammable solvent such as ethanol not be heated over a naked flame?", options: ["it is too cheap", "it explodes on contact with glass", "it has no boiling point", "it is flammable and can catch fire"], answer: "D" },
    { number: 12, kind: "Objective", prompt: "When diluting concentrated sulphuric acid, the correct procedure is to", options: ["add water to the concentrated acid in one go", "add the acid slowly to water while stirring", "mix them in one fast pour and stir with a glass rod", "heat the acid in a flask before adding any water"], answer: "B" },
    { number: 13, kind: "Objective", prompt: "The liquid that passes through the filter paper is called the", options: ["residue", "sublimate", "precipitate", "filtrate"], answer: "D" },
    { number: 14, kind: "Objective", prompt: "Two liquids that mix completely, with boiling points of 80 °C and 110 °C, are best separated by", options: ["fractional distillation, which separates by boiling points", "decantation, after the liquids have settled into layers", "filtration through paper, which keeps both liquids apart", "a magnet, which pulls the heavier liquid to the bottom"], answer: "A" },
    { number: 15, kind: "Objective", prompt: "Which is the best first step to separate a mixture of salt, sand and water?", options: ["dissolve the mixture in water, then filter", "evaporate the mixture to dryness", "use a magnet", "sublime the mixture"], answer: "A" },
    { number: 16, kind: "Objective", prompt: "The correct order of steps for a mixture of iron filings, sawdust and sand in water is", options: ["filtration, then magnet, then flotation", "evaporation, then flotation, then magnet", "magnet, then flotation, then filtration", "flotation, then sublimation, then magnet"], answer: "C" },
    { number: 17, kind: "Objective", prompt: "Iodine can be separated from a mixture with sand by", options: ["filtration", "sublimation", "decantation", "a magnet"], answer: "B" },
    { number: 18, kind: "Objective", prompt: "A saturated solution is one that", options: ["cannot dissolve any more solute at that temperature", "has no water in it and is a dry powder", "contains only one solute dissolved in water", "is always coloured and cannot be filtered"], answer: "A" },
    { number: 19, kind: "Objective", prompt: "Which of these is ferromagnetic?", options: ["iron", "aluminium", "copper", "sulphur"], answer: "A" },
    { number: 20, kind: "Objective", prompt: "In simple distillation, the thermometer bulb is placed", options: ["at the side arm leading to the condenser", "in the liquid in the flask, below the surface", "at the bottom of the flask, touching the glass", "outside the flask, beside the heating mantle"], answer: "A" },
    { number: 21, kind: "Objective", prompt: "Paper chromatography needs a solvent that", options: ["dissolves the paper so the dyes can pass through", "moves the dyes up the paper as it rises", "is a magnet that pulls the dyes along the paper", "is always water, whatever the dyes are"], answer: "B" },
    { number: 22, kind: "Objective", prompt: "A filtrate containing dissolved salt can recover the salt by", options: ["filtering it again", "evaporating the water", "passing a magnet through it", "sublimation"], answer: "B" },
    { number: 23, kind: "Theory", prompt: "A mixture contains iron filings, sand and salt. Describe a complete plan to obtain each substance separately, giving the order of the steps and the reason for each step.", answer: "1. Use a magnet to remove the iron filings, because iron is ferromagnetic and the other two are not. 2. Add water to dissolve the salt. 3. Filter the mixture to remove the sand, because sand particles are too large to pass through the paper. 4. Evaporate the filtrate until crystals begin to form, then cool and dry them to recover the salt." },
    { number: 24, kind: "Theory", prompt: "Explain why sawdust floats and sand sinks when the mixture is added to water, and why flotation can separate them.", answer: "Sawdust is less dense than water, so it floats. Sand is denser than water, so it sinks. Flotation works because the two parts differ in density relative to the liquid. The floating sawdust can be skimmed off, and the sand can then be filtered." },
    { number: 25, kind: "Theory", prompt: "A 60 g mixture contains 35 g of sand and 25 g of salt. After filtering, 33 g of sand is recovered. Calculate the percentage recovery of sand, to one decimal place.", answer: "Percentage recovery = (33 ÷ 35) × 100% = 94.3%." },
    { number: 26, kind: "Theory", prompt: "Explain why a salt solution should not be evaporated to complete dryness.", answer: "Taking the solution to dryness can make the solid spatter out of the dish, so some is lost. It can also decompose some salts when they are heated too strongly. Stopping when crystals begin to form, and then letting the remaining solution cool and crystallise, avoids both problems." },
    { number: 27, kind: "Theory", prompt: "Name a suitable method for separating petrol from water, and explain your choice.", answer: "A separating funnel, which is a form of decantation. Petrol does not mix with water and is less dense, so it forms a separate layer on top. The lower layer of water is drained off through the tap." },
    { number: 28, kind: "Theory", prompt: "In the simple distillation of a salt solution, describe the distillate and the residue.", answer: "The distillate is the pure water that evaporates, travels into the condenser and condenses back to a liquid. The residue is the salt, which stays in the flask because it does not boil at the temperature used." },
    { number: 29, kind: "Theory", prompt: "Describe the steps of a paper chromatography experiment that separates the dyes in a sample of ink.", answer: "Draw a pencil baseline near the bottom of the paper. Put a small spot of ink on the baseline. Place the paper in a beaker of solvent so the solvent is below the baseline but the spot is above the solvent. Cover the beaker. When the solvent is near the top, remove the paper and mark the solvent front. Dry the paper, then observe the separated spots." },
    { number: 30, kind: "Theory", prompt: "A mixture contains iodine, sand and salt. Suggest a sequence of separation methods, with the reason for each step.", answer: "1. Heat the mixture gently: the iodine sublimes to a gas and condenses as solid crystals on a cold surface, leaving the sand and salt. 2. Add water to dissolve the salt, leaving the sand behind. 3. Filter off the sand. 4. Evaporate the filtrate to recover the salt." },
  ] as PracticeQuestion[],
};
