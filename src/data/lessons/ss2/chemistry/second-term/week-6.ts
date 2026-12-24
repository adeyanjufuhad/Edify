import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondChemistryWeek6: Lesson = {
  id: "ss2-second-chemistry-week-6",
  week: "Week 06",
  title: "Hydrogen",
  subtitle: "Explain the position, isotopes and molecule of hydrogen, and describe its preparation, properties, uses and test.",
  source: "Written by Edify for the SS2 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the unique position of hydrogen in the periodic table, and write its electronic configuration.",
    "Name the three isotopes of hydrogen and explain how they differ.",
    "Show how the hydrogen molecule forms from its electronic structure.",
    "Describe the laboratory and industrial preparation of hydrogen.",
    "Outline the properties, uses and laboratory test for hydrogen.",
  ],
  sections: [
    {
      heading: "1. Position and electronic configuration",
      paragraphs: [
        "Hydrogen has atomic number 1, so its atom has one proton and one electron. Its electronic configuration is 1s¹. It is placed at the top of Group I because it has one electron in its outer shell, but it is not an alkali metal. It is a non-metal gas. Hydrogen also needs one more electron to fill its outer shell, like the halogens do. This is why its position in the periodic table is described as unique.",
        "The first shell holds a maximum of two electrons. A hydrogen atom with two electrons has a full outer shell, so it is stable. This is the duet rule.",
      ],
    },
    {
      heading: "2. Isotopes of hydrogen",
      paragraphs: [
        "Isotopes are atoms of the same element with the same number of protons and different numbers of neutrons. Hydrogen has three isotopes. Protium, written ¹H, has no neutron. Deuterium, written ²H, has one neutron. Tritium, written ³H, has two neutrons, and it is radioactive. All three have one proton and one electron, so they all have the electronic configuration 1s¹ and the same chemical properties.",
        "Deuterium is used to make heavy water, which contains deuterium in place of ordinary hydrogen. Heavy water is used in some nuclear reactors.",
      ],
    },
    {
      heading: "3. The hydrogen molecule",
      paragraphs: [
        "Two hydrogen atoms share their single electrons. Each atom then has two electrons in its outer shell, which is a full shell. The shared pair forms a single covalent bond, and the molecule is H₂. The bond is written H–H, and its electron pair is written H:H in electron dot form.",
      ],
      diagram: "Draw two hydrogen atoms as two circles, each with one dot for its electron. Overlap the two circles so that the two dots are shared in the overlap. Label the shared pair ‘single covalent bond’ and write the formula H₂ under the diagram.",
    },
    {
      heading: "4. Preparation of hydrogen",
      paragraphs: [
        "In the laboratory, hydrogen is prepared by the reaction of zinc with dilute hydrochloric acid: Zn + 2HCl → ZnCl₂ + H₂. Dilute sulphuric acid can also be used. The gas is collected in an inverted gas jar, mouth down, by downward displacement of air, because hydrogen is less dense than air. Naked flames must be kept away, because hydrogen is flammable. The preparation is carried out under adult supervision.",
        "In industry, hydrogen is made by steam reforming of methane. Methane and steam are passed over a nickel catalyst at high temperature: CH₄ + H₂O → CO + 3H₂. Hydrogen can also be obtained by the electrolysis of water, 2H₂O → 2H₂ + O₂, which needs a large supply of electricity.",
      ],
    },
    {
      heading: "5. Properties, uses and test",
      paragraphs: [
        "Hydrogen is a colourless, odourless and tasteless gas. It is the least dense gas known, and it is almost insoluble in water. It burns in air with a pale blue flame to form water: 2H₂ + O₂ → 2H₂O. This reaction releases a large amount of heat. Hydrogen is a reducing agent. It reduces hot copper(II) oxide to copper: CuO + H₂ → Cu + H₂O.",
        "Hydrogen is used to make ammonia by the Haber process, to make margarine by hydrogenating vegetable oils, to make hydrochloric acid and to make methanol. Liquid hydrogen with oxygen is used as a rocket fuel. Hydrogen is also used to reduce metal oxides to the metals, which makes it a useful reducing agent in extraction.",
        "The test for hydrogen is a lighted splint. Hold a lighted splint at the mouth of a test tube containing the gas. A squeaky pop shows that hydrogen is present.",
      ],
      points: [
        "Lab preparation: zinc and dilute acid.",
        "Industrial preparation: methane and steam, or electrolysis of water.",
        "Test: a lighted splint gives a squeaky pop.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Hydrogen is placed above Group I, but it is a non-metal gas and not an alkali metal.",
    "The three isotopes of hydrogen are protium, deuterium and tritium. They differ only in their number of neutrons.",
    "A hydrogen molecule has one single covalent bond, H–H.",
    "Hydrogen is less dense than air, so it is collected in a gas jar held mouth down.",
    "The test for hydrogen is a squeaky pop with a lighted splint.",
    "In the laboratory, copper and dilute hydrochloric acid do not give hydrogen, because copper does not react with dilute acid.",
  ],
  summary:
    "Hydrogen is a non-metal gas at the top of Group I, and it has three isotopes that differ in their number of neutrons. Two hydrogen atoms share one electron pair to form a single covalent bond in H₂. It is made in the laboratory from zinc and dilute acid, and in industry from methane and steam. It is a colourless, almost insoluble gas, it burns to form water, and a lighted splint gives a squeaky pop in its test.",
  quick: {
    intro: "Week 6 revision sheet. Hydrogen: position, isotopes, molecule, preparation, properties, uses and test.",
    blocks: [
      {
        heading: "1. Position and isotopes",
        points: [
          "Atomic number 1; configuration 1s¹; top of Group I but a non-metal gas.",
          "Protium (no neutron), deuterium (one neutron), tritium (two neutrons, radioactive).",
        ],
      },
      {
        heading: "2. Preparation",
        points: [
          "Lab: Zn + 2HCl → ZnCl₂ + H₂, collected by downward displacement of air.",
          "Industry: CH₄ + H₂O → CO + 3H₂, using a nickel catalyst at high temperature.",
        ],
        warning: "Hydrogen is flammable. Keep naked flames away, and work under adult supervision.",
      },
      {
        heading: "3. Properties and test",
        points: [
          "Colourless, odourless, least dense gas, almost insoluble in water, a reducing agent.",
          "Test: lighted splint, squeaky pop.",
        ],
      },
    ],
    likely: [
      { question: "What is the electronic configuration of hydrogen?", answer: "1s¹." },
      { question: "How many neutrons does deuterium have?", answer: "One." },
      { question: "What is the laboratory test for hydrogen?", answer: "A lighted splint gives a squeaky pop." },
      { question: "Why is hydrogen collected in a gas jar held mouth down?", answer: "Because it is less dense than air." },
      { question: "What is the industrial method of making hydrogen from methane?", answer: "Steam reforming, using a nickel catalyst at high temperature." },
      { question: "Name one use of hydrogen.", answer: "Making ammonia by the Haber process (also margarine, hydrochloric acid, methanol)." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The atomic number of hydrogen is", options: ["2", "1", "3", "0"], answer: "B", explanation: "A hydrogen atom has one proton, so its atomic number is 1." },
    { number: 2, kind: "Objective", prompt: "The electronic configuration of a hydrogen atom is", options: ["2s²2p¹", "1s²", "2s¹", "1s¹"], answer: "D", explanation: "Hydrogen has one electron, which sits in the first shell. Its configuration is 1s¹." },
    { number: 3, kind: "Objective", prompt: "The three isotopes of hydrogen are", options: ["hydrogen, helium and lithium", "protium, deuterium and tritium", "oxide, hydroxide and hydride", "ammonia, nitrogen and oxygen"], answer: "B", explanation: "Protium, deuterium and tritium are the three isotopes of hydrogen." },
    { number: 4, kind: "Objective", prompt: "Which isotope of hydrogen is radioactive?", options: ["protium", "deuterium", "all three equally", "tritium"], answer: "D", explanation: "Tritium has two neutrons and is radioactive. Protium and deuterium are not." },
    { number: 5, kind: "Objective", prompt: "Deuterium differs from protium because deuterium has", options: ["one neutron in its nucleus", "two neutrons in its nucleus", "two protons in its nucleus", "no neutron in its nucleus"], answer: "A", explanation: "Deuterium has one neutron. Protium has none. Both have one proton." },
    { number: 6, kind: "Objective", prompt: "The bond in a hydrogen molecule is", options: ["a single covalent bond", "a double covalent bond", "an ionic bond", "a metallic bond"], answer: "A", explanation: "Two hydrogen atoms share one pair of electrons, which is a single covalent bond." },
    { number: 7, kind: "Objective", prompt: "Hydrogen is placed at the top of Group I, but it is not an alkali metal because", options: ["it has more than one electron", "it is a non-metal gas", "it has two protons", "it has a valency of two"], answer: "B", explanation: "Hydrogen is a non-metal gas, which sets it apart from the alkali metals." },
    { number: 8, kind: "Objective", prompt: "Which pair of reactants gives hydrogen in the laboratory?", options: ["sodium chloride and water", "copper and dilute hydrochloric acid", "zinc and concentrated nitric acid", "zinc and dilute hydrochloric acid"], answer: "D", explanation: "Zinc reacts with dilute acid to release hydrogen. Copper does not react with dilute hydrochloric acid." },
    { number: 9, kind: "Objective", prompt: "In the industrial preparation of hydrogen from methane and steam, the reaction is carried out with", options: ["added sodium chloride", "a cold solution and no catalyst", "a spark from an electric source", "a nickel catalyst at high temperature"], answer: "D", explanation: "Steam reforming needs a nickel catalyst and high temperature." },
    { number: 10, kind: "Objective", prompt: "Hydrogen is collected by downward displacement of air because it is", options: ["soluble in water", "denser than air", "less dense than air", "a liquid at room temperature"], answer: "C", explanation: "A gas less dense than air rises, so it is collected in a gas jar held mouth down." },
    { number: 11, kind: "Objective", prompt: "The laboratory test for hydrogen gas is", options: ["a glowing splint relights", "a lighted splint gives a squeaky pop", "limewater turns milky", "damp red litmus paper turns blue"], answer: "B", explanation: "Hydrogen burns with a squeaky pop. A glowing splint relights in oxygen, limewater tests for carbon dioxide, and damp red litmus turns blue in ammonia." },
    { number: 12, kind: "Objective", prompt: "When hydrogen burns in oxygen, the product is", options: ["water", "carbon dioxide", "ammonia", "chlorine"], answer: "A", explanation: "2H₂ + O₂ → 2H₂O. The only product is water." },
    { number: 13, kind: "Objective", prompt: "In the reaction N₂ + xH₂ → 2NH₃, the value of x that balances the equation is", options: ["1", "2", "3", "6"], answer: "C", explanation: "Nitrogen has 2 atoms on each side. Hydrogen has 6 atoms on the right, so x = 3 and N₂ + 3H₂ → 2NH₃ is balanced." },
    { number: 14, kind: "Objective", prompt: "Hydrogen is used in the hydrogenation of vegetable oils to make", options: ["petrol", "margarine", "glass", "cement"], answer: "B", explanation: "Adding hydrogen to vegetable oils makes them solid at room temperature, which is how margarine is made." },
    { number: 15, kind: "Objective", prompt: "Hydrogen reduces hot copper(II) oxide to copper. In this reaction hydrogen acts as", options: ["a reducing agent", "an oxidising agent", "a catalyst", "a solvent"], answer: "A", explanation: "Hydrogen removes oxygen from copper(II) oxide, so it is a reducing agent." },
    { number: 16, kind: "Theory", prompt: "Explain how a covalent bond forms in a hydrogen molecule, using electronic structures.", answer: "Each hydrogen atom has one electron. The two atoms share their electrons as one pair. Each atom then has two electrons in its outer shell, which is a full shell. The shared pair forms a single covalent bond, giving H₂." },
    { number: 17, kind: "Theory", prompt: "Describe the laboratory preparation of hydrogen from zinc and dilute hydrochloric acid, including how the gas is collected and one safety precaution.", answer: "Zinc is placed in a flask and dilute hydrochloric acid is added: Zn + 2HCl → ZnCl₂ + H₂. The gas is collected in an inverted gas jar by downward displacement of air, since it is less dense than air. Naked flames must be kept away because hydrogen is flammable, and the work is done under adult supervision." },
    { number: 18, kind: "Theory", prompt: "Describe the industrial preparation of hydrogen from methane, giving the equation and the conditions.", answer: "Methane and steam are passed over a nickel catalyst at high temperature: CH₄ + H₂O → CO + 3H₂. The carbon monoxide and hydrogen mixture is the product of steam reforming." },
    { number: 19, kind: "Theory", prompt: "Outline three physical properties of hydrogen.", answer: "Hydrogen is a colourless, odourless and tasteless gas. It is the least dense gas known. It is almost insoluble in water." },
    { number: 20, kind: "Theory", prompt: "Give three uses of hydrogen, and explain how one of them is important to food or fertiliser production.", answer: "Three uses are making ammonia, making margarine, and making hydrochloric acid. Ammonia made from hydrogen is used to make fertilisers, which supply nitrogen to crops. Hydrogenating vegetable oils makes margarine, which is solid at room temperature." },
  ] as PracticeQuestion[],
};
