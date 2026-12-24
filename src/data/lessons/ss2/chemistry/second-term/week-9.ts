import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondChemistryWeek9: Lesson = {
  id: "ss2-second-chemistry-week-9",
  week: "Week 09",
  title: "The halogens",
  subtitle: "Describe the Group VII elements, their trends and displacement reactions, the preparation and bleaching action of chlorine, and the test for halide ions.",
  source: "Written by Edify for the SS2 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Identify the halogens, their position in the periodic table, and their electronic configurations.",
    "Describe the trends in physical and chemical properties down Group VII.",
    "Describe the laboratory preparation of chlorine, and explain its bleaching action.",
    "Describe the test for halide ions using silver nitrate solution.",
    "Give examples of halogen compounds and their uses in daily life.",
  ],
  sections: [
    {
      heading: "1. The halogens and where they are found",
      paragraphs: [
        "The halogens are the elements in Group VII of the periodic table: fluorine, chlorine, bromine, iodine and astatine. The name means ‘salt-former’. Their atoms each have seven electrons in the outer shell, so each one gains one electron to form a negative ion, called a halide. Astatine is radioactive and very rare, so the four lighter halogens are the ones studied in school.",
        "Halogens are found in nature only as compounds. Sodium chloride is found in sea water and in rock salt. Iodine occurs in seaweed and in some salt. Chlorine in water treatment and fluorine in toothpaste are everyday uses of halogens and their compounds.",
      ],
    },
    {
      heading: "2. Trends in Group VII",
      paragraphs: [
        "As you go down the group, each halogen has one more shell of electrons, so the atoms are larger. Melting and boiling points increase down the group, because the molecules are larger and the forces between them are stronger. Chemical reactivity decreases down the group, because a larger atom attracts an incoming electron less strongly.",
        "A more reactive halogen displaces a less reactive halide from solution. Chlorine displaces bromine from potassium bromide: Cl₂ + 2KBr → 2KCl + Br₂. Bromine does not displace chloride from potassium chloride, because bromine is less reactive than chlorine.",
      ],
      table: {
        caption: "Colour, state and electronic configuration of the first four halogens",
        head: ["Halogen", "Appearance at room temperature", "Electronic configuration"],
        rows: [
          ["Fluorine", "Pale yellow gas", "2,7"],
          ["Chlorine", "Greenish-yellow gas", "2,8,7"],
          ["Bromine", "Red-brown liquid", "2,8,18,7"],
          ["Iodine", "Grey-black crystalline solid", "2,8,18,18,7"],
        ],
      },
    },
    {
      heading: "3. Chlorine: preparation and bleaching",
      paragraphs: [
        "Chlorine is prepared in the laboratory by heating manganese(IV) oxide with concentrated hydrochloric acid: MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O. The gas is denser than air, so it is collected by upward displacement of air (downward delivery). Chlorine is poisonous and irritating to the lungs. The preparation is done only in a fume cupboard, under adult supervision, and any excess gas is passed into sodium hydroxide solution to absorb it.",
        "Chlorine bleaches coloured materials. When chlorine dissolves in water, it forms a mixture of hydrochloric acid and hypochlorous acid: Cl₂ + H₂O ⇌ HCl + HClO. The hypochlorous acid oxidises the colouring matter, so the colour is removed. This bleaching is permanent. A strip of damp litmus paper placed in chlorine turns white.",
      ],
      warning: "Chlorine is toxic. Never prepare it at home or without a fume cupboard and supervision.",
    },
    {
      heading: "4. The test for halide ions",
      paragraphs: [
        "To test for a halide, first acidify the solution with dilute nitric acid. Then add silver nitrate solution. A precipitate forms, and its colour identifies the halide. Chloride gives a white precipitate of silver chloride. Bromide gives a cream precipitate of silver bromide. Iodide gives a yellow precipitate of silver iodide. The ionic equation for chloride is Ag⁺(aq) + Cl⁻(aq) → AgCl(s).",
        "Silver nitrate stains the skin, so wear gloves and eye protection during the test.",
      ],
    },
    {
      heading: "5. Halogen compounds in daily life",
      paragraphs: [
        "Five halogen compounds to know by name and formula are sodium chloride, NaCl; hydrogen chloride, HCl, which dissolves in water to form hydrochloric acid; potassium iodide, KI; silver bromide, AgBr, which was used in photographic film; and calcium fluoride, CaF₂, which is found in fluorite. Sodium chlorate(I), NaClO, is the active ingredient of household bleach. Sodium chloride is used as table salt and in the preservation of food. Chlorine is used to treat drinking water and to make bleach, and it is used to make PVC. Fluoride compounds are added to toothpaste because fluoride helps to strengthen tooth enamel. Iodine is added to salt so that people get enough iodine in their diet.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Halogens have seven electrons in the outer shell, and they form negative halide ions.",
    "Melting and boiling points increase down Group VII, while reactivity decreases.",
    "Chlorine displaces bromide and iodide from solutions, but bromine cannot displace chloride.",
    "Silver chloride is white, silver bromide is cream and silver iodide is yellow.",
    "Chlorine bleaches by oxidation, so the bleaching is permanent.",
    "Chlorine is toxic, and it is prepared only in a fume cupboard under adult supervision.",
  ],
  summary:
    "The halogens in Group VII each have seven outer electrons and form halide ions. Melting and boiling points rise down the group, while reactivity falls, so a more reactive halogen displaces a less reactive one. Chlorine is made from manganese(IV) oxide and concentrated hydrochloric acid, and it bleaches by oxidation. Halides are identified by the colour of their silver precipitate, which is white, cream or yellow for chloride, bromide and iodide.",
  quick: {
    intro: "Week 9 revision sheet. The halogens: trends, chlorine, bleaching and the halide test.",
    blocks: [
      {
        heading: "1. Trends",
        points: [
          "Seven outer electrons. Halide ions have a negative charge.",
          "Down the group: melting point rises, reactivity falls.",
        ],
      },
      {
        heading: "2. Chlorine",
        points: [
          "Lab: MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O, collected by upward displacement of air (downward delivery).",
          "Bleaching: hypochlorous acid oxidises the colour. The bleaching is permanent.",
        ],
        warning: "Chlorine is toxic. The preparation is done in a fume cupboard under adult supervision.",
      },
      {
        heading: "3. Halide test",
        points: [
          "Acidify with dilute nitric acid, then add silver nitrate solution.",
          "Chloride: white. Bromide: cream. Iodide: yellow.",
        ],
      },
    ],
    likely: [
      { question: "How many electrons are in the outer shell of a halogen?", answer: "Seven." },
      { question: "What is the colour of the silver bromide precipitate?", answer: "Cream." },
      { question: "What happens to reactivity going down Group VII?", answer: "It decreases." },
      { question: "Why does chlorine bleach a coloured cloth?", answer: "Hypochlorous acid formed in water oxidises the colour." },
      { question: "What reagent is added first in the halide test, to acidify?", answer: "Dilute nitric acid." },
      { question: "Which halogen is a red-brown liquid at room temperature?", answer: "Bromine." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which of these elements is a halogen?", options: ["chlorine", "sodium", "oxygen", "nitrogen"], answer: "A", explanation: "Chlorine is in Group VII, which is the halogen group. The other three are in different groups." },
    { number: 2, kind: "Objective", prompt: "How many electrons are in the outer shell of a chlorine atom?", options: ["17", "8", "7", "2"], answer: "C", explanation: "Chlorine has the configuration 2,8,7, so its outer shell holds 7 electrons." },
    { number: 3, kind: "Objective", prompt: "The electronic configuration of chlorine is", options: ["2,8,18,7", "2,8,8", "2,7", "2,8,7"], answer: "D", explanation: "Chlorine has 17 electrons, arranged as 2,8,7." },
    { number: 4, kind: "Objective", prompt: "The halogen that is a red-brown liquid at room temperature is", options: ["fluorine", "chlorine", "iodine", "bromine"], answer: "D", explanation: "Bromine is the only halogen of these that is a liquid at room temperature, and it is red-brown." },
    { number: 5, kind: "Objective", prompt: "Going down Group VII, the melting point of the halogens", options: ["decreases", "increases", "stays the same", "rises at first and then falls"], answer: "B", explanation: "Larger molecules have stronger forces between them, so more energy is needed to melt them." },
    { number: 6, kind: "Objective", prompt: "Going down Group VII, the chemical reactivity of the halogens", options: ["stays the same", "increases", "decreases", "rises at first and then falls"], answer: "C", explanation: "Larger atoms attract an incoming electron less strongly, so reactivity falls." },
    { number: 7, kind: "Objective", prompt: "Which reaction shows that chlorine is more reactive than bromine?", options: ["Cl₂ + 2KBr → 2KCl + Br₂", "Br₂ + 2KCl → 2KBr + Cl₂", "I₂ + 2KBr → 2KI + Br₂", "KCl + KBr → KBr + KCl"], answer: "A", explanation: "Chlorine displaces bromine from potassium bromide. The reverse reaction does not happen." },
    { number: 8, kind: "Objective", prompt: "Chlorine is prepared in the laboratory by heating manganese(IV) oxide with", options: ["dilute sulphuric acid only", "concentrated hydrochloric acid", "sodium hydroxide", "water"], answer: "B", explanation: "Manganese(IV) oxide reacts with concentrated hydrochloric acid on heating to give chlorine." },
    { number: 9, kind: "Objective", prompt: "Chlorine bleaches a coloured cloth because", options: ["hypochlorous acid oxidises the colouring matter", "it dissolves the colour in the cloth", "it adds a colourless dye to the cloth", "it reduces the colouring matter"], answer: "A", explanation: "Hypochlorous acid, formed when chlorine dissolves in water, oxidises the colour and removes it." },
    { number: 10, kind: "Objective", prompt: "The reagent used in the halide test, after acidifying with dilute nitric acid, is", options: ["dilute sodium hydroxide", "barium chloride solution", "silver nitrate solution", "copper(II) sulphate solution"], answer: "C", explanation: "Silver nitrate solution forms a precipitate with halide ions, and the colour shows which halide is present." },
    { number: 11, kind: "Objective", prompt: "Adding silver nitrate solution to a chloride solution gives a", options: ["blue solution", "yellow precipitate", "cream precipitate", "white precipitate"], answer: "D", explanation: "Silver chloride is a white precipitate." },
    { number: 12, kind: "Objective", prompt: "A yellow precipitate formed with silver nitrate solution shows that the solution contains", options: ["chloride ions", "iodide ions", "bromide ions", "sulphate ions"], answer: "B", explanation: "Silver iodide is yellow. Silver chloride is white and silver bromide is cream." },
    { number: 13, kind: "Objective", prompt: "Which of these is a use of chlorine?", options: ["making margarine", "treating drinking water", "making ammonia", "making rocket fuel"], answer: "B", explanation: "Chlorine kills bacteria, so it is used to treat drinking water. The other three use hydrogen or oxygen." },
    { number: 14, kind: "Objective", prompt: "When heated, iodine gives off", options: ["a colourless vapour", "a greenish-yellow vapour", "a brown vapour", "a violet vapour"], answer: "D", explanation: "Solid iodine turns directly into a violet vapour when heated, which is called sublimation." },
    { number: 15, kind: "Objective", prompt: "Fluoride compounds are added to toothpaste to", options: ["help strengthen tooth enamel", "make the toothpaste strongly acidic", "bleach the colour from the teeth", "make the enamel turn yellow"], answer: "A", explanation: "Fluoride helps to strengthen tooth enamel and to reduce tooth decay." },
    { number: 16, kind: "Theory", prompt: "Explain, in terms of atomic size and attraction for electrons, why reactivity decreases down Group VII.", answer: "Each halogen down the group has an extra shell, so its atom is larger. The outer shell is further from the nucleus and is shielded by more inner electrons. The nucleus attracts an incoming electron less strongly, so the atom is less ready to gain an electron, and reactivity falls." },
    { number: 17, kind: "Theory", prompt: "Describe what happens to a damp strip of litmus paper placed in chlorine, and explain why the colour is removed.", answer: "The litmus paper turns white. Chlorine reacts with water to form hydrochloric acid and hypochlorous acid: Cl₂ + H₂O ⇌ HCl + HClO. The hypochlorous acid oxidises the colouring matter, so the colour is removed permanently." },
    { number: 18, kind: "Theory", prompt: "Describe the laboratory preparation of chlorine, including how the gas is collected and the safety measures needed.", answer: "Manganese(IV) oxide is heated with concentrated hydrochloric acid: MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O. Chlorine is denser than air, so it is collected by upward displacement of air (downward delivery). It is toxic, so the preparation is done in a fume cupboard under adult supervision, and excess gas is absorbed in sodium hydroxide solution." },
    { number: 19, kind: "Theory", prompt: "Describe the test for bromide ions, and give the ionic equation for the precipitate formed.", answer: "Acidify the solution with dilute nitric acid, then add silver nitrate solution. A cream precipitate of silver bromide forms: Ag⁺(aq) + Br⁻(aq) → AgBr(s)." },
    { number: 20, kind: "Theory", prompt: "Give four uses of halogens or their compounds in daily life, with one example for each.", answer: "Sodium chloride is used as table salt. Chlorine is used to treat drinking water. Fluoride compounds are added to toothpaste to strengthen tooth enamel. Iodine is added to salt to supply iodine in the diet." },
  ] as PracticeQuestion[],
};
