import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondChemistryWeek8: Lesson = {
  id: "ss2-second-chemistry-week-8",
  week: "Week 08",
  title: "Oxygen, oxides, air and flames",
  subtitle: "Prepare and test oxygen, classify oxides, describe air and its pollution, separate the ozone layer from the greenhouse effect, and name the zones of a flame.",
  source: "Written by Edify for the SS2 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the position and electronic configuration of oxygen, the oxygen molecule, and its two allotropes.",
    "Prepare oxygen in the laboratory, describe its industrial preparation, and state its properties and uses.",
    "Define oxides, and classify them as acidic, basic, amphoteric, neutral or higher, with an example of each.",
    "Describe the composition of air, its pollutants, and the effects and control of air pollution.",
    "Explain the ozone layer and the greenhouse effect as two different problems, and describe the flames of a candle and a Bunsen burner.",
  ],
  sections: [
    {
      heading: "1. Oxygen and its allotropes",
      paragraphs: [
        "Oxygen is in Group VI of the periodic table, in period 2. Its atomic number is 8, and its electronic configuration is 2,6. Two oxygen atoms share two pairs of electrons to form the oxygen molecule, O₂, which has a double covalent bond, written O=O.",
        "Oxygen has two allotropes. An allotrope is a different form of the same element in the same physical state, with different bonding. The two allotropes are oxygen, O₂, and ozone, O₃. Ozone is a pale blue gas with a sharp smell. It forms high in the atmosphere when ultraviolet light acts on oxygen molecules.",
      ],
    },
    {
      heading: "2. Preparation, properties and uses of oxygen",
      paragraphs: [
        "In the laboratory, oxygen is made by heating potassium chlorate(V), KClO₃, with manganese(IV) oxide as a catalyst: 2KClO₃ → 2KCl + 3O₂. Hydrogen peroxide solution also gives oxygen at room temperature when manganese(IV) oxide is added: 2H₂O₂ → 2H₂O + O₂. The gas is collected over water. These preparations are done under adult supervision. Eye protection is worn, because hydrogen peroxide can irritate the eyes and skin.",
        "In industry, oxygen is obtained by fractional distillation of liquid air. Air is cooled until it liquefies, and its gases are separated by their different boiling points.",
        "Oxygen is a colourless, odourless and tasteless gas. It is slightly soluble in water, and it supports combustion. A glowing splint relights in oxygen. Uses include breathing support in hospitals, welding and cutting metals with an oxy-acetylene flame, steel making, and as the oxidiser in liquid rocket fuel.",
      ],
    },
    {
      heading: "3. Oxides",
      paragraphs: [
        "An oxide is a compound of oxygen with another element. Oxides are classified by how they behave with acids and bases. Acidic oxides are usually non-metal oxides. They dissolve in water to form acids, and they react with bases to give a salt and water. Carbon dioxide dissolves to form carbonic acid, and it is acidic.",
        "Basic oxides are usually metal oxides. They react with acids to give a salt and water. Calcium oxide reacts with hydrochloric acid: CaO + 2HCl → CaCl₂ + H₂O. Sodium oxide dissolves in water to form sodium hydroxide, Na₂O + H₂O → 2NaOH.",
        "Amphoteric oxides react with both acids and bases. Zinc oxide reacts with hydrochloric acid, ZnO + 2HCl → ZnCl₂ + H₂O, and it also reacts with sodium hydroxide. Neutral oxides, such as carbon monoxide and nitrogen(II) oxide, do not react with acids or bases.",
        "Some elements form more than one oxide. A higher oxide has the element in a higher oxidation state. For example, SO₃ is the higher oxide of sulphur compared with SO₂.",
      ],
      table: {
        caption: "Types of oxide",
        head: ["Type", "Behaviour", "Example"],
        rows: [
          ["Acidic", "Forms an acid with water, and reacts with bases", "CO₂ (carbon dioxide)"],
          ["Basic", "Reacts with acids to form a salt and water", "CaO (calcium oxide)"],
          ["Amphoteric", "Reacts with both acids and bases", "ZnO (zinc oxide)"],
          ["Neutral", "Reacts with neither acids nor bases", "CO (carbon monoxide)"],
        ],
      },
    },
    {
      heading: "4. Air and air pollution",
      paragraphs: [
        "Air is a mixture. Its components keep their own properties, and they can be separated by physical methods. By volume, dry air is about 78% nitrogen, 21% oxygen and 0.9% argon, with about 0.04% carbon dioxide and small amounts of other gases. Water vapour is also present in variable amounts.",
        "The main properties of air are these. It is a colourless, odourless and tasteless gas mixture. It supports combustion and respiration because of its oxygen. It is a poor conductor of heat, which is why air is trapped between the panes of double glazing. It has no fixed boiling point, because it is a mixture.",
        "Air pollution is the release of substances that harm living things or the environment. Common pollutants are carbon monoxide from incomplete combustion, sulphur dioxide from burning sulphur-containing fuels, oxides of nitrogen from car engines and furnaces, soot and dust particles, and lead compounds. Carbon monoxide is dangerous because it binds to haemoglobin in the blood, so less oxygen is carried around the body.",
        "The effects of air pollution are breathing problems such as asthma and bronchitis, smog, acid rain, carbon monoxide poisoning, and damage to buildings and metals. Acid rain forms when sulphur dioxide and oxides of nitrogen dissolve in rain water, and it damages buildings, crops and aquatic life. Air pollution can be controlled by fitting catalytic converters to vehicles, using cleaner fuels, removing sulphur dioxide from factory waste gases, planting trees and enforcing limits on emissions.",
      ],
      diagram: "Draw a labelled pie chart of dry air. Show nitrogen as the largest slice (about 78%), oxygen as the next (about 21%), and label argon (about 0.9%) and carbon dioxide (about 0.04%) as small slices. Write ‘mixture’ under the title.",
    },
    {
      heading: "5. The ozone layer and the greenhouse effect",
      paragraphs: [
        "The ozone layer is in the upper atmosphere, the stratosphere. Ozone absorbs most of the harmful ultraviolet radiation from the sun, which protects living things on the earth. The problem is ozone depletion. Chlorofluorocarbons, CFCs, were used in refrigerators and aerosols, and they release chlorine atoms in the stratosphere that break down ozone. The Montreal Protocol of 1987 was an agreement to phase out these substances.",
        "The greenhouse effect is a different problem. It is a natural process in which gases such as carbon dioxide, methane and water vapour absorb heat radiated from the earth and keep the planet warm. Burning fossil fuels and cutting down forests add more carbon dioxide, which strengthens the greenhouse effect and leads to global warming.",
        "So the ozone layer problem concerns ultraviolet radiation reaching the ground, while the greenhouse effect problem concerns heat being trapped near the ground. They have different causes and different gases.",
      ],
    },
    {
      heading: "6. Flames",
      paragraphs: [
        "There are three common types of flame: the luminous yellow flame of a candle, the non-luminous blue flame of a Bunsen burner, and the very hot oxy-acetylene flame used in welding and cutting metal. A candle flame has three zones. The dark inner zone is unburnt wax vapour. The luminous zone is yellow, because incomplete combustion leaves glowing carbon particles. The outer non-luminous zone is where complete combustion happens, and it is the hottest part of the flame.",
        "A Bunsen burner gives a luminous yellow flame when the air hole is closed, because there is too little oxygen for complete combustion and soot is formed. When the air hole is open, the flame is blue and non-luminous, because the gas burns completely. The blue flame has an inner cone of unburnt gas and an outer zone where combustion is complete.",
      ],
      diagram: "Draw and label a candle with its three zones: dark inner zone, luminous zone and outer non-luminous zone. Next to it, draw a Bunsen burner with the air hole open, showing the inner unburnt cone and the outer blue flame.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Oxygen has two allotropes: O₂ and ozone, O₃. Ozone is not the same as oxygen.",
    "The ozone layer problem is ultraviolet radiation reaching the ground. The greenhouse effect is heat being trapped. These are two different problems.",
    "Air is about 78% nitrogen and 21% oxygen by volume, and it is a mixture, not a compound.",
    "Acidic oxides form acids with water. Basic oxides react with acids. Amphoteric oxides react with both.",
    "A candle’s yellow luminous flame comes from glowing carbon particles formed by incomplete combustion.",
    "Carbon monoxide binds to haemoglobin, so less oxygen is carried in the blood.",
  ],
  summary:
    "Oxygen exists as O₂ and as ozone, O₃, and it is made in the laboratory by heating potassium chlorate(V) with manganese(IV) oxide, and in industry by fractional distillation of liquid air. Oxides are acidic, basic, amphoteric or neutral, depending on how they react with acids and bases. Dry air is a mixture, mostly nitrogen and oxygen, and its pollutants cause smog and acid rain. The ozone layer problem and the greenhouse effect are two separate problems, and flames have a luminous zone only when combustion is incomplete.",
  quick: {
    intro: "Week 8 revision sheet. Oxygen, oxides, air pollution, ozone and greenhouse, and flames.",
    blocks: [
      {
        heading: "1. Oxygen",
        points: [
          "Allotropes: O₂ and ozone, O₃.",
          "Lab: 2KClO₃ → 2KCl + 3O₂ with manganese(IV) oxide. Industry: fractional distillation of liquid air.",
          "Test: a glowing splint relights.",
        ],
        warning: "Heating chlorates is done under adult supervision, with eye protection.",
      },
      {
        heading: "2. Oxides and air",
        points: [
          "Acidic: non-metal oxides, such as CO₂. Basic: metal oxides, such as CaO.",
          "Amphoteric: ZnO. Neutral: CO.",
          "Air: about 78% nitrogen, 21% oxygen, by volume.",
        ],
      },
      {
        heading: "3. Ozone, greenhouse and flames",
        points: [
          "Ozone layer: absorbs UV radiation. CFCs cause ozone depletion.",
          "Greenhouse effect: gases trap heat, leading to global warming.",
          "Candle: dark inner zone, luminous zone, outer non-luminous zone.",
        ],
      },
    ],
    likely: [
      { question: "What are the two allotropes of oxygen?", answer: "O₂ and ozone, O₃." },
      { question: "What is the test for oxygen?", answer: "A glowing splint relights." },
      { question: "What type of oxide is carbon dioxide?", answer: "Acidic." },
      { question: "What is the main gas in dry air by volume?", answer: "Nitrogen, about 78%." },
      { question: "Why is the luminous flame of a candle yellow?", answer: "Glowing carbon particles from incomplete combustion." },
      { question: "What does the ozone layer protect us from?", answer: "Harmful ultraviolet radiation from the sun." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The atomic number of oxygen is", options: ["6", "16", "8", "10"], answer: "C", explanation: "Oxygen has 8 protons in its nucleus, so its atomic number is 8." },
    { number: 2, kind: "Objective", prompt: "Which of these is an allotrope of oxygen?", options: ["nitrogen(II) oxide", "carbon dioxide", "sulphur dioxide", "ozone"], answer: "D", explanation: "Ozone, O₃, is a second form of the element oxygen. The other three are compounds." },
    { number: 3, kind: "Objective", prompt: "Oxygen gas can be prepared in the laboratory by heating potassium chlorate(V) with", options: ["manganese(IV) oxide", "sodium chloride", "dilute hydrochloric acid", "copper turnings"], answer: "A", explanation: "Manganese(IV) oxide is the catalyst for the decomposition of potassium chlorate(V)." },
    { number: 4, kind: "Objective", prompt: "A glowing splint relights when it is placed in a gas. The gas is", options: ["hydrogen", "oxygen", "carbon dioxide", "nitrogen"], answer: "B", explanation: "Oxygen supports combustion, so a glowing splint bursts into flame when it is placed in oxygen." },
    { number: 5, kind: "Objective", prompt: "Which oxide is acidic?", options: ["carbon dioxide", "calcium oxide", "sodium oxide", "zinc oxide"], answer: "A", explanation: "Carbon dioxide is a non-metal oxide. It dissolves in water to form carbonic acid." },
    { number: 6, kind: "Objective", prompt: "Which oxide reacts with both acids and bases?", options: ["calcium oxide", "carbon monoxide", "sulphur dioxide", "zinc oxide"], answer: "D", explanation: "Zinc oxide is amphoteric, so it reacts with both acids and bases." },
    { number: 7, kind: "Objective", prompt: "Carbon monoxide is classed as", options: ["a basic oxide", "an acidic oxide", "a neutral oxide", "a peroxide"], answer: "C", explanation: "Carbon monoxide does not react with acids or bases, so it is a neutral oxide." },
    { number: 8, kind: "Objective", prompt: "The percentage by volume of nitrogen in dry air is about", options: ["0.04%", "21%", "78%", "50%"], answer: "C", explanation: "Nitrogen makes up about 78% of dry air by volume. Oxygen is about 21%." },
    { number: 9, kind: "Objective", prompt: "Air is a mixture rather than a compound because", options: ["its parts are always in equal amounts by mass", "its parts keep their own properties and can be separated", "it has one fixed composition by mass and formula", "it is made only of one element, such as nitrogen"], answer: "B", explanation: "The gases in air keep their own properties and can be separated by physical methods such as fractional distillation." },
    { number: 10, kind: "Objective", prompt: "The gas that causes acid rain when sulphur-containing fuels are burned is", options: ["ozone", "carbon monoxide", "methane", "sulphur dioxide"], answer: "D", explanation: "Sulphur dioxide dissolves in rain water to form acids, which damage buildings and crops." },
    { number: 11, kind: "Objective", prompt: "The ozone layer protects living things because it", options: ["removes carbon dioxide from the air we breathe", "traps infrared heat radiated from the earth’s surface", "absorbs harmful ultraviolet radiation from the sun", "produces oxygen gas at ground level for people"], answer: "C", explanation: "Ozone absorbs most of the harmful ultraviolet radiation that reaches the upper atmosphere from the sun." },
    { number: 12, kind: "Objective", prompt: "Chlorofluorocarbons are a concern because they", options: ["release chlorine that breaks down ozone", "dissolve in rain to make sulphuric acid", "make the flame of a burner luminous", "react with oxygen to form carbon monoxide"], answer: "A", explanation: "CFCs release chlorine atoms in the stratosphere, and the chlorine breaks down ozone." },
    { number: 13, kind: "Objective", prompt: "The luminous yellow flame of a candle is caused by", options: ["hydrogen gas burning with a squeaky pop sound", "glowing carbon particles from incomplete combustion", "nitrogen dioxide gas formed in the air", "the presence of an air hole in the burner"], answer: "B", explanation: "Incomplete combustion leaves carbon particles, which glow yellow when they are heated in the flame." },
    { number: 14, kind: "Objective", prompt: "The hottest part of a candle flame, where combustion is complete, is the", options: ["wick itself", "dark inner zone", "luminous zone", "outer non-luminous zone"], answer: "D", explanation: "The outer zone has the most oxygen, so combustion is complete there and the flame is hottest." },
    { number: 15, kind: "Objective", prompt: "A Bunsen burner gives a blue, non-luminous flame when", options: ["the air hole is open", "the air hole is closed", "the gas supply is cut off", "the burner is cold"], answer: "A", explanation: "With the air hole open there is enough oxygen for complete combustion, so the flame is blue and non-luminous." },
    { number: 16, kind: "Theory", prompt: "Describe the laboratory preparation of oxygen from hydrogen peroxide, including the catalyst and the method of collection, and give one safety precaution.", answer: "Hydrogen peroxide decomposes when manganese(IV) oxide is added: 2H₂O₂ → 2H₂O + O₂. The oxygen is collected over water. Eye protection is worn because hydrogen peroxide solution can irritate the eyes and skin, and the work is done under adult supervision." },
    { number: 17, kind: "Theory", prompt: "Explain why the ozone layer problem and the greenhouse effect problem are two different problems.", answer: "Ozone depletion concerns the ozone layer in the stratosphere, which absorbs ultraviolet radiation, and it is caused by CFCs. The greenhouse effect concerns gases such as carbon dioxide trapping heat near the earth, which causes global warming. The causes and the gases involved are different." },
    { number: 18, kind: "Theory", prompt: "Describe the composition of dry air by volume, and name one pollutant produced by car engines and its effect on living things.", answer: "Dry air is about 78% nitrogen, 21% oxygen, 0.9% argon and 0.04% carbon dioxide. Car engines produce carbon monoxide, which binds to haemoglobin and reduces the oxygen carried in the blood, or oxides of nitrogen, which contribute to smog and acid rain." },
    { number: 19, kind: "Theory", prompt: "Explain why sodium oxide is a basic oxide, and write a balanced equation for its reaction with hydrochloric acid.", answer: "Sodium oxide is a metal oxide that dissolves in water to form sodium hydroxide, and it reacts with acids to form a salt and water. Na₂O + 2HCl → 2NaCl + H₂O." },
    { number: 20, kind: "Theory", prompt: "Explain the difference between a luminous flame and a non-luminous flame, and say where incomplete combustion occurs in a candle flame.", answer: "A luminous flame is yellow because glowing carbon particles are present, which means combustion is incomplete. A non-luminous flame is blue, because there is enough oxygen for complete combustion. In a candle flame, incomplete combustion occurs in the luminous zone in the middle of the flame." },
  ] as PracticeQuestion[],
};
