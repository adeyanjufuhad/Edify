import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondChemistryWeek10: Lesson = {
  id: "ss2-second-chemistry-week-10",
  week: "Week 10",
  title: "Nitrogen and its compounds",
  subtitle: "Describe nitrogen and its oxides, the nitrogen cycle, ammonia and the Haber process, and the tests for nitrate and ammonium ions.",
  source: "Written by Edify for the SS2 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the position, electronic configuration, properties, preparation and uses of nitrogen.",
    "Explain the stages of the nitrogen cycle, including the roles of lightning and bacteria.",
    "Name the oxides of nitrogen, compare their properties, and describe how to tell them apart.",
    "Describe the properties, laboratory and industrial (Haber) preparation, and uses of ammonia.",
    "Name nitrates and ammonium salts, state their uses, and describe the tests for nitrate and ammonium ions.",
  ],
  sections: [
    {
      heading: "1. Nitrogen",
      paragraphs: [
        "Nitrogen is in Group V of the periodic table, which was written as Group VA in the older notation. Group V elements have five electrons in the outer shell, they form covalent compounds such as NH₃, and they gain three electrons to form negative ions such as the nitride ion, N³⁻. Its atomic number is 7, and its electronic configuration is 2,5. Nitrogen makes up about 78% of dry air by volume. Two nitrogen atoms share three pairs of electrons to form the N₂ molecule, which has a triple covalent bond, N≡N. This strong bond is why nitrogen is unreactive at room temperature.",
        "Nitrogen is a colourless, odourless and tasteless gas. It is slightly soluble in water and does not support combustion. In the laboratory, nitrogen can be obtained from air by passing air over hot copper, which removes the oxygen: 2Cu + O₂ → 2CuO. Nitrogen made this way still contains argon, a noble gas that is almost unreactive. In industry, nitrogen is obtained by fractional distillation of liquid air. Nitrogen is used to make ammonia, and as an inert gas to fill packets of food and light bulbs.",
      ],
    },
    {
      heading: "2. The nitrogen cycle",
      paragraphs: [
        "Nitrogen gas is not directly useful to most plants and animals, so it passes through a cycle. In nitrogen fixation, lightning joins nitrogen and oxygen to form nitrogen(II) oxide (nitrogen monoxide): N₂ + O₂ → 2NO. Nitrogen-fixing bacteria in the root nodules of legumes convert nitrogen gas into ammonia compounds. In nitrification, bacteria in the soil change ammonia into nitrites and then into nitrates. In assimilation, plants absorb nitrates and use them to make proteins, which pass to animals that eat the plants.",
        "In ammonification, decomposers break down dead matter and waste, and they release ammonia. In denitrification, other bacteria change nitrates back into nitrogen gas, which returns to the air.",
      ],
      diagram: "Draw a circle with five labelled arrows: nitrogen fixation (lightning and bacteria), nitrification (ammonia to nitrites to nitrates), assimilation (plants to animals), ammonification (dead matter to ammonia) and denitrification (nitrates back to nitrogen gas). Put ‘nitrogen in air’ at the top of the circle.",
    },
    {
      heading: "3. Oxides of nitrogen",
      paragraphs: [
        "The three oxides to know are dinitrogen oxide, N₂O, nitrogen(II) oxide, NO, and nitrogen(IV) oxide, NO₂. N₂O and NO are neutral and colourless. NO₂ is an acidic brown gas. When NO is mixed with air, it reacts with oxygen to form brown NO₂: 2NO + O₂ → 2NO₂. Nitrogen(IV) oxide dissolves in water to form a mixture of nitric and nitrous acids, so a solution of it turns blue litmus red.",
        "To distinguish the oxides, look at the colour and the effects. N₂O is colourless and relights a glowing splint. NO is colourless but turns brown in air. NO₂ is brown already, and its solution is acidic.",
      ],
      table: {
        caption: "Comparing the oxides of nitrogen",
        head: ["Oxide", "Colour", "Behaviour", "Distinguishing test"],
        rows: [
          ["N₂O (dinitrogen oxide)", "Colourless", "Neutral", "Relights a glowing splint"],
          ["NO (nitrogen(II) oxide)", "Colourless", "Neutral", "Turns brown when mixed with air"],
          ["NO₂ (nitrogen(IV) oxide)", "Brown", "Acidic", "Its solution turns blue litmus red"],
        ],
      },
    },
    {
      heading: "4. Ammonia",
      paragraphs: [
        "Ammonia, NH₃, is the common hydride of nitrogen. It is a colourless gas with a pungent smell. It is very soluble in water, and its solution is alkaline. Ammonia turns damp red litmus paper blue. With concentrated hydrochloric acid it forms white fumes of ammonium chloride: NH₃ + HCl → NH₄Cl.",
        "In the laboratory, ammonia is made by heating ammonium chloride with calcium hydroxide: 2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O. The gas is dried with quicklime. It is collected by downward displacement of air (upward delivery), because it is less dense than air. Ammonia is an irritant, so the preparation is done in a fume cupboard under adult supervision.",
        "In industry, ammonia is made by the Haber process: N₂ + 3H₂ ⇌ 2NH₃. The forward reaction is exothermic. The reaction uses an iron catalyst at about 450 °C and about 200 atmospheres pressure. Unreacted gases are recycled. The ammonia is used to make fertilisers, nitric acid and explosives, and it is used in cleaning products and as a refrigerant.",
      ],
      warning: "Concentrated sulphuric acid and anhydrous calcium chloride cannot be used to dry ammonia, because they react with it.",
    },
    {
      heading: "5. Other nitrogen compounds and their tests",
      paragraphs: [
        "Nitric acid, HNO₃, has the IUPAC name trioxonitrate(V) acid. Its salts are called nitrates, or trioxonitrate(V) salts, for example potassium nitrate, KNO₃. Nitrates are used in fertilisers and explosives, and potassium nitrate is used to cure meat. Ammonium salts, such as ammonium chloride, NH₄Cl, and ammonium tetraoxosulphate(VI), (NH₄)₂SO₄, which is ammonium sulphate, are used as fertilisers.",
        "The test for nitrate ions is the brown ring test. Add freshly prepared iron(II) sulphate solution to the nitrate solution. Then add concentrated sulphuric acid slowly down the side of the tube. A brown ring forms where the two liquids meet. This test uses concentrated acid, so goggles and adult supervision are needed.",
        "The test for ammonium ions is to warm the solution with sodium hydroxide. Ammonia gas is given off: NH₄⁺ + OH⁻ → NH₃ + H₂O. The gas turns damp red litmus paper blue.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Nitrogen is in Group V. Its N₂ molecule has a triple bond, which makes it unreactive.",
    "NO is colourless and turns brown in air. NO₂ is brown already and forms an acid with water.",
    "N₂O relights a glowing splint. This tells it apart from the other oxides.",
    "Ammonia is the common hydride of nitrogen. Ammonia is alkaline and turns damp red litmus blue.",
    "Ammonia is dried with quicklime, not concentrated sulphuric acid or anhydrous calcium chloride.",
    "The Haber process uses an iron catalyst at about 450 °C and about 200 atmospheres.",
  ],
  summary:
    "Nitrogen is a Group V element whose N₂ molecule has a triple bond, and the nitrogen cycle moves it between air, soil, plants and animals. The oxides N₂O and NO are neutral, while NO₂ is an acidic brown gas. Ammonia is made by the Haber process, and it is alkaline, dried with quicklime and turns damp red litmus blue. Nitrates are identified with the brown ring test, and ammonium ions give ammonia when warmed with sodium hydroxide.",
  quick: {
    intro: "Week 10 revision sheet. Nitrogen, its oxides, the nitrogen cycle, ammonia and nitrogen tests.",
    blocks: [
      {
        heading: "1. Nitrogen and the cycle",
        points: [
          "Group V. The N₂ molecule has a triple bond.",
          "Fixation, nitrification, assimilation, ammonification, denitrification.",
        ],
      },
      {
        heading: "2. Oxides of nitrogen",
        points: [
          "N₂O: colourless, neutral, relights a glowing splint.",
          "NO: colourless, turns brown in air. NO₂: brown, acidic.",
        ],
      },
      {
        heading: "3. Ammonia and tests",
        points: [
          "Lab: 2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O. Dried with quicklime.",
          "Haber: N₂ + 3H₂ ⇌ 2NH₃, iron catalyst, about 450 °C, about 200 atmospheres.",
          "Nitrate: brown ring. Ammonium: warm with sodium hydroxide, turns damp red litmus blue.",
        ],
        warning: "Work with ammonia and concentrated acids in a fume cupboard, under adult supervision.",
      },
    ],
    likely: [
      { question: "What is the bonding in N₂?", answer: "A triple covalent bond." },
      { question: "Which oxide of nitrogen is brown?", answer: "NO₂." },
      { question: "What happens when nitrogen(II) oxide meets air?", answer: "It reacts with oxygen to form brown nitrogen(IV) oxide." },
      { question: "Why is ammonia not dried with concentrated sulphuric acid?", answer: "It reacts with the acid." },
      { question: "What is the catalyst in the Haber process?", answer: "Iron." },
      { question: "What is the test for nitrate ions?", answer: "The brown ring test." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Nitrogen is in Group V of the periodic table. In older notation, this group is written", options: ["IIA", "VIA", "VA", "VIIA"], answer: "C", explanation: "Group V is written as Group VA in the older notation, and it contains nitrogen and phosphorus." },
    { number: 2, kind: "Objective", prompt: "The N₂ molecule contains a", options: ["metallic bond", "single covalent bond", "double covalent bond", "triple covalent bond"], answer: "D", explanation: "Two nitrogen atoms share three pairs of electrons, so the bond is triple." },
    { number: 3, kind: "Objective", prompt: "Nitrogen is obtained in the laboratory by passing air over hot copper, which removes", options: ["oxygen", "nitrogen", "argon", "carbon dioxide"], answer: "A", explanation: "Hot copper reacts with oxygen to form copper(II) oxide, leaving nitrogen behind." },
    { number: 4, kind: "Objective", prompt: "Which oxide of nitrogen is a brown gas?", options: ["NO₂", "N₂O", "NO", "NH₃"], answer: "A", explanation: "Nitrogen(IV) oxide, NO₂, is the brown gas. NH₃ is not an oxide." },
    { number: 5, kind: "Objective", prompt: "Nitrogen(II) oxide, NO, is colourless, but it turns brown when it", options: ["is cooled to 0 °C", "is exposed to air", "is dissolved in sodium chloride", "is kept in a dark bottle"], answer: "B", explanation: "NO reacts with oxygen in air to form brown NO₂." },
    { number: 6, kind: "Objective", prompt: "Which colourless oxide of nitrogen relights a glowing splint?", options: ["NH₃", "NO", "NO₂", "N₂O"], answer: "D", explanation: "Dinitrogen oxide, N₂O, supports combustion, so a glowing splint relights in it." },
    { number: 7, kind: "Objective", prompt: "Which process returns nitrogen gas to the air from nitrates in the soil?", options: ["ammonification", "nitrogen fixation", "denitrification", "assimilation"], answer: "C", explanation: "Denitrifying bacteria change nitrates back into nitrogen gas." },
    { number: 8, kind: "Objective", prompt: "Lightning and certain soil bacteria convert nitrogen into compounds that plants can use. This process is called", options: ["distillation", "denitrification", "nitrogen fixation", "combustion"], answer: "C", explanation: "Fixation changes unreactive nitrogen gas into compounds such as nitrates or ammonia compounds." },
    { number: 9, kind: "Objective", prompt: "Ammonia gas turns damp red litmus paper", options: ["red", "blue", "colourless", "green"], answer: "B", explanation: "Ammonia is alkaline, and an alkali turns red litmus blue." },
    { number: 10, kind: "Objective", prompt: "Which substance is used to dry ammonia gas?", options: ["anhydrous calcium chloride", "concentrated sulphuric acid", "quicklime", "phosphorus(V) oxide"], answer: "C", explanation: "Quicklime is basic and does not react with ammonia. The other three are acidic or react with ammonia." },
    { number: 11, kind: "Objective", prompt: "In the laboratory, ammonia is prepared by heating ammonium chloride with", options: ["manganese(IV) oxide", "copper(II) sulphate", "calcium hydroxide", "sodium chloride"], answer: "C", explanation: "Ammonium chloride and calcium hydroxide react on heating to give ammonia, calcium chloride and water." },
    { number: 12, kind: "Objective", prompt: "The catalyst used in the Haber process is", options: ["iron", "platinum", "vanadium(V) oxide", "zinc"], answer: "A", explanation: "The Haber process uses an iron catalyst. Vanadium(V) oxide is used in a different process." },
    { number: 13, kind: "Objective", prompt: "The Haber process for making ammonia is carried out at about", options: ["100 °C and 10 atmospheres", "20 °C and 1 atmosphere", "1000 °C and 1 atmosphere", "450 °C and 200 atmospheres"], answer: "D", explanation: "A high temperature and a high pressure are used together, with an iron catalyst, to make the process economical." },
    { number: 14, kind: "Objective", prompt: "The IUPAC name for nitric acid, HNO₃, is", options: ["tetraoxosulphate(VI) acid", "trioxonitrate(V) acid", "trioxonitrate(III) acid", "hydrogen nitride"], answer: "B", explanation: "Nitric acid is trioxonitrate(V) acid. The (V) shows the oxidation state of nitrogen." },
    { number: 15, kind: "Objective", prompt: "The brown ring test identifies", options: ["chloride ions", "nitrate ions", "ammonium ions", "sulphate ions"], answer: "B", explanation: "A brown ring forms at the boundary between the liquids when nitrate ions are present." },
    { number: 16, kind: "Theory", prompt: "Describe the nitrogen cycle, and explain the roles of lightning and bacteria in it.", answer: "Lightning joins nitrogen and oxygen to form nitrogen(II) oxide, N₂ + O₂ → 2NO, and it is one way nitrogen is fixed. Bacteria in root nodules and in the soil fix nitrogen, and other bacteria convert ammonia into nitrates. Plants absorb nitrates, animals eat plants, and denitrifying bacteria return nitrogen gas to the air." },
    { number: 17, kind: "Theory", prompt: "Describe how you would distinguish between nitrogen(II) oxide and nitrogen(IV) oxide.", answer: "Nitrogen(II) oxide is colourless, and it turns brown when mixed with air because it forms NO₂: 2NO + O₂ → 2NO₂. Nitrogen(IV) oxide is brown already, and its solution in water is acidic, so it turns blue litmus red." },
    { number: 18, kind: "Theory", prompt: "Describe the industrial preparation of ammonia by the Haber process, including its equation, conditions and one use.", answer: "Nitrogen and hydrogen react in the ratio 1 to 3 over an iron catalyst at about 450 °C and about 200 atmospheres: N₂ + 3H₂ ⇌ 2NH₃. Unreacted gases are recycled. The ammonia is used to make fertilisers." },
    { number: 19, kind: "Theory", prompt: "Describe the test for ammonium ions and give the ionic equation for the reaction.", answer: "Warm the solution with sodium hydroxide. Ammonia gas is given off, and it turns damp red litmus paper blue. NH₄⁺ + OH⁻ → NH₃ + H₂O." },
    { number: 20, kind: "Theory", prompt: "Explain why concentrated sulphuric acid cannot be used to dry ammonia, and write the equation for the reaction that occurs.", answer: "Ammonia is a base, and it reacts with the acid to form ammonium sulphate, so the ammonia is lost. 2NH₃ + H₂SO₄ → (NH₄)₂SO₄." },
  ] as PracticeQuestion[],
};
