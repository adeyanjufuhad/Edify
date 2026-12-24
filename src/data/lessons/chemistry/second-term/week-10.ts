import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const chem2Week10: Lesson = {
  id: "ss1-second-chemistry-week-10",
  week: "Week 10",
  title: "Water: hardness, treatment and pollution",
  subtitle: "Learn why some water is hard, how temporary and permanent hardness are removed, how water is treated, and how it is distilled in the laboratory.",
  source: "Written by Edify for the SS1 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Name the sources of water, and the main pollutants that enter them.",
    "Explain hardness in water, and tell temporary hardness from permanent hardness.",
    "Write the equation for removing temporary hardness by boiling.",
    "Describe the stages of water treatment and the laboratory preparation of distilled water.",
  ],
  sections: [
    {
      heading: "1. Sources and pollution",
      paragraphs: [
        "Rainwater is the purest natural water, but it picks up substances as it falls and flows. Surface water comes from rivers, lakes and reservoirs. Ground water comes from wells and boreholes. Sea water contains a high concentration of dissolved salts. Water can be polluted by sewage, by fertilisers washed off farms (which add nitrates), by industrial waste, by heavy metals such as lead, and by oil and pesticides.",
      ],
    },
    {
      heading: "2. Hard and soft water",
      paragraphs: [
        "Hard water contains dissolved calcium ions (Ca²⁺) or magnesium ions (Mg²⁺). Soap does not lather well in hard water, because these ions react with the soap to form a scum. Soft water lathers easily. Hardness is temporary if the ions are present as calcium or magnesium hydrogencarbonate, and permanent if they are present as sulphates or chlorides.",
      ],
      points: [
        "Temporary hardness: calcium and magnesium hydrogencarbonates.",
        "Permanent hardness: calcium and magnesium sulphates or chlorides.",
      ],
    },
    {
      heading: "3. Removing hardness",
      paragraphs: [
        "Temporary hardness is removed by boiling. Boiling decomposes the hydrogencarbonate, giving an insoluble carbonate that settles out, as scale in a kettle: Ca(HCO₃)₂ → CaCO₃ + H₂O + CO₂. Permanent hardness cannot be removed by boiling. It is removed by adding washing soda, Na₂CO₃·10H₂O, which precipitates the calcium ions as calcium carbonate: Na₂CO₃ + CaSO₄ → CaCO₃ + Na₂SO₄.",
      ],
    },
    {
      heading: "4. Water treatment",
      paragraphs: [
        "Water for drinking is treated in stages. Large objects are removed by screening. Alum (aluminium sulphate) is added to make fine particles clump together, and they settle out by sedimentation. The water is then filtered through sand and gravel. Chlorine is added to kill bacteria. Water that is only boiled, rather than treated, may still contain dissolved salts and some pollutants.",
      ],
    },
    {
      heading: "5. Distilled water",
      paragraphs: [
        "Distilled water is made by simple distillation. The water is boiled, the steam passes into a condenser, and the cooled liquid is collected. Dissolved solids stay behind in the flask, so distilled water contains no dissolved salts. It is used in batteries and in some laboratory work, because dissolved ions would affect the results.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Rainwater is the softest natural water.",
    "Hard water contains dissolved Ca²⁺ or Mg²⁺ ions.",
    "Temporary hardness is removed by boiling; permanent hardness is removed by washing soda.",
    "Boiling forms calcium carbonate, which is the scale in kettles.",
    "Alum makes fine particles clump together so they settle out.",
    "Distilled water contains no dissolved salts.",
  ],
  summary:
    "Water can be polluted by sewage, fertilisers, industrial waste and heavy metals. Hard water contains Ca²⁺ or Mg²⁺ ions. Temporary hardness, from hydrogencarbonates, is removed by boiling. Permanent hardness, from sulphates or chlorides, is removed by washing soda. Water is treated by screening, sedimentation with alum, filtration and chlorination. Distilled water is made by simple distillation.",
  quick: {
    intro: "Week 10 revision sheet. Hardness, treatment and distillation.",
    blocks: [
      {
        heading: "1. Hardness",
        points: [
          "Hard water: Ca²⁺ or Mg²⁺. Soap scums in hard water.",
          "Temporary: hydrogencarbonates. Permanent: sulphates, chlorides.",
        ],
      },
      {
        heading: "2. Removal",
        points: [
          "Temporary: boil. Ca(HCO₃)₂ → CaCO₃ + H₂O + CO₂.",
          "Permanent: washing soda, Na₂CO₃·10H₂O.",
        ],
        warning: "Boiling does not remove permanent hardness.",
      },
      {
        heading: "3. Treatment",
        points: [
          "Screen; alum and sedimentation; filter; chlorinate.",
          "Distillation gives water with no dissolved salts.",
        ],
      },
    ],
    likely: [
      { question: "Which ions make water hard?", answer: "Calcium (Ca²⁺) and magnesium (Mg²⁺) ions." },
      { question: "How is temporary hardness removed?", answer: "By boiling." },
      { question: "Why does boiling not remove permanent hardness?", answer: "Permanent hardness comes from sulphates and chlorides, which do not decompose on boiling." },
      { question: "What does alum do in water treatment?", answer: "It makes fine particles clump together so they settle out." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The softest natural water is", options: ["rainwater", "sea water", "borehole water", "river water with fertiliser"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Soap lathers poorly in", options: ["soft water", "distilled water", "hard water", "rainwater"], answer: "C" },
    { number: 3, kind: "Objective", prompt: "The ions that make water hard are", options: ["Na⁺ and K⁺", "Cl⁻ and NO₃⁻", "Ca²⁺ and Mg²⁺", "H⁺ and OH⁻"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Temporary hardness is removed by", options: ["boiling", "adding chlorine to the water", "adding alum", "filtration only"], answer: "A" },
    { number: 5, kind: "Objective", prompt: "Which substance removes permanent hardness?", options: ["boiling", "chlorine", "filtration", "washing soda"], answer: "D" },
    { number: 6, kind: "Objective", prompt: "The scale that forms inside a kettle is mainly", options: ["calcium chloride", "sodium chloride", "calcium carbonate", "magnesium oxide"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "Chlorine is added to water in treatment to", options: ["make it sweet", "kill bacteria", "remove hardness", "cool the water"], answer: "B" },
    { number: 8, kind: "Objective", prompt: "Alum is added to water to", options: ["make fine particles clump together and settle", "dissolve the sand so that it can be filtered out", "kill the bacteria and other microbes in the water", "colour the water so that the dirt can be seen"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "A pollutant that enters water from fertilisers is", options: ["oxygen", "argon", "helium", "nitrates"], answer: "D" },
    { number: 10, kind: "Objective", prompt: "Lead in water is an example of a", options: ["gas", "soluble sugar", "heavy metal pollutant", "hydrogencarbonate"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "Distilled water is produced by", options: ["decantation", "sublimation", "magnetism", "distillation"], answer: "D" },
    { number: 12, kind: "Objective", prompt: "The substance that causes temporary hardness is", options: ["calcium hydrogencarbonate dissolved in the water", "calcium sulphate dissolved in the water", "sodium chloride dissolved in the water", "sand particles carried in suspension"], answer: "A" },
    { number: 13, kind: "Objective", prompt: "When 1 mol of Ca(HCO₃)₂ is boiled, the number of moles of CO₂ produced is", options: ["3", "2", "1", "0.5"], answer: "C" },
    { number: 14, kind: "Objective", prompt: "Water is called the universal solvent because it", options: ["is always pure and free from dissolved salts", "dissolves many substances, such as salts and sugars", "is an acid that reacts with most metals", "is a catalyst that speeds up many reactions"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "The purpose of sedimentation in water treatment is to", options: ["add dissolved salts that improve the taste", "boil the water to kill all the bacteria in it", "make the water acidic so that microbes die", "allow suspended particles to settle"], answer: "D" },
    { number: 16, kind: "Theory", prompt: "Explain why boiling removes temporary hardness, and write the equation for the reaction.", answer: "Calcium hydrogencarbonate is soluble, but on boiling it decomposes to calcium carbonate, which is insoluble and settles out, together with water and carbon dioxide: Ca(HCO₃)₂ → CaCO₃ + H₂O + CO₂. Removing the calcium ions removes the hardness." },
    { number: 17, kind: "Theory", prompt: "Compare temporary hardness and permanent hardness, giving the ions and the causes of each.", answer: "Both are caused by dissolved Ca²⁺ or Mg²⁺ ions. Temporary hardness comes from hydrogencarbonates, and boiling removes it. Permanent hardness comes from sulphates or chlorides, which do not decompose on boiling, so it needs a chemical such as washing soda to remove it." },
    { number: 18, kind: "Theory", prompt: "Describe the stages of treating river water so that it is safe to drink.", answer: "Screen to remove large objects. Add alum so that fine particles clump together, and let them settle by sedimentation. Filter the water through sand and gravel. Add chlorine to kill bacteria." },
    { number: 19, kind: "Theory", prompt: "Explain how washing soda removes permanent hardness, using an equation.", answer: "Washing soda, Na₂CO₃, releases carbonate ions in water. These react with the calcium ions of the permanent hardness to form insoluble calcium carbonate, which settles out: Na₂CO₃ + CaSO₄ → CaCO₃ + Na₂SO₄. The calcium ions are removed, so the water is softened." },
    { number: 20, kind: "Theory", prompt: "Describe how distilled water is prepared in the laboratory, and explain why it contains no dissolved salts.", answer: "Boil the water in a flask. The steam passes into a Liebig condenser, where it cools and condenses. The distillate is collected in a clean flask. Dissolved salts do not boil at this temperature, so they stay in the flask as the residue, and the distillate contains no dissolved salts." },
  ] as PracticeQuestion[],
};
