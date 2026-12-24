import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondChemistryWeek11: Lesson = {
  id: "ss2-second-chemistry-week-11",
  week: "Week 11",
  title: "Sulphur and its compounds",
  subtitle: "Describe sulphur and its allotropes, its extraction by the Frasch process, oxidation numbers, the oxides and hydrogen sulphide, and the Contact process.",
  source: "Written by Edify for the SS2 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the position, electronic configuration, general properties and uses of sulphur.",
    "Explain allotropy and describe the allotropes of sulphur.",
    "Describe the extraction of sulphur by the Frasch process.",
    "Calculate the oxidation number of sulphur in its main compounds.",
    "Describe hydrogen sulphide, sulphur dioxide, sulphuric acid and the Contact process.",
  ],
  sections: [
    {
      heading: "1. Sulphur: position and properties",
      paragraphs: [
        "Sulphur is in Group VI of the periodic table, in period 3. Its atomic number is 16, and its electronic configuration is 2,8,6. It is a yellow solid, it does not dissolve in water, and it is a poor conductor of electricity. When sulphur burns in air it forms sulphur dioxide: S + O₂ → SO₂.",
        "Sulphur is used to make sulphuric acid, to vulcanise rubber, and in fungicides and medicated ointments. Some medicated soaps contain sulphur compounds. Sulphur is found in nature as the free element in some underground deposits, and combined in minerals such as iron pyrite and in gases from volcanoes.",
      ],
    },
    {
      heading: "2. Allotropes of sulphur",
      paragraphs: [
        "Allotropy is the existence of an element in two or more forms in the same physical state, with different structures. Allotropy must not be confused with isotopy. Isotopes are atoms of the same element with different numbers of neutrons. Allotropes are different structures of the same element. Carbon, which you met earlier, has the allotropes diamond and graphite.",
        "Sulphur has two common crystalline allotropes. Rhombic sulphur is the form that is stable at room temperature. Monoclinic sulphur is needle-shaped. It is stable above about 96 °C, and it forms when molten sulphur is allowed to cool slowly. Both are made of crown-shaped rings of eight sulphur atoms, written S₈. When molten sulphur is poured into cold water, it forms plastic sulphur, which is rubbery.",
      ],
    },
    {
      heading: "3. Extraction of sulphur: the Frasch process",
      paragraphs: [
        "The Frasch process extracts sulphur from underground deposits, and it is named after the chemist who developed it. It is now out of date for most sulphur, because most sulphur today is recovered from petroleum and natural gas. Superheated water is pumped down an outer pipe into the deposit. Sulphur melts at about 115 °C, so the hot water melts the sulphur. Hot compressed air is then forced down an inner pipe, and it pushes the molten sulphur up to the surface as a froth. The sulphur is then cooled and solidified.",
      ],
      diagram: "Draw two concentric pipes going down into the ground. Label the outer pipe ‘superheated water melts the sulphur’ and the inner pipe ‘compressed air forces molten sulphur up’. Draw an arrow coming up with molten sulphur, and label the cooled pile ‘solid sulphur’.",
    },
    {
      heading: "4. Oxidation numbers of sulphur",
      paragraphs: [
        "The oxidation number of an element in the free state is zero. In most compounds oxygen is −2 and hydrogen is +1. The oxidation numbers in a neutral compound add up to zero. Use these rules to find the oxidation number of sulphur in each compound.",
        "Worked example: in sulphuric acid, H₂SO₄, 2(+1) + S + 4(−2) = 0. So S = +6. In sodium sulphite, Na₂SO₃, 2(+1) + S + 3(−2) = 0, so S = +4.",
      ],
      table: {
        caption: "Oxidation number of sulphur in its main compounds",
        head: ["Compound", "Sum that equals zero", "Oxidation number of S"],
        rows: [
          ["H₂S", "2(+1) + S = 0", "−2"],
          ["SO₂", "S + 2(−2) = 0", "+4"],
          ["SO₃", "S + 3(−2) = 0", "+6"],
          ["H₂SO₄", "2(+1) + S + 4(−2) = 0", "+6"],
        ],
      },
    },
    {
      heading: "5. Compounds of sulphur",
      paragraphs: [
        "Hydrogen sulphide, H₂S, is a colourless gas with the smell of rotten eggs. It is poisonous. It dissolves in water to form a weak acid. In the laboratory it is made by adding dilute hydrochloric acid to iron(II) sulphide: FeS + 2HCl → FeCl₂ + H₂S. This must be done in a fume cupboard under adult supervision.",
        "Sulphur dioxide, SO₂, is a colourless gas with a choking smell. It is an acidic oxide. It dissolves in water to form sulphurous acid, H₂SO₃, and it reacts with sodium hydroxide: SO₂ + 2NaOH → Na₂SO₃ + H₂O. Sulphur dioxide causes acid rain.",
        "Sulphuric acid, H₂SO₄, has the IUPAC name tetraoxosulphate(VI) acid. It is made by the Contact process in three steps. First, sulphur burns to give sulphur dioxide: S + O₂ → SO₂. Second, sulphur dioxide and oxygen are passed over a vanadium(V) oxide catalyst at about 450 °C and a slightly raised pressure: 2SO₂ + O₂ ⇌ 2SO₃. Third, the sulphur trioxide is absorbed into concentrated sulphuric acid to form H₂S₂O₇, which is diluted with water: H₂S₂O₇ + H₂O → 2H₂SO₄.",
        "Sulphur trioxide is not added straight to water, because the reaction is very exothermic and forms a dense mist that is hard to collect. Absorbing it in concentrated acid avoids this. Sulphuric acid is used to make fertilisers, detergents, paints and car batteries.",
      ],
      warning: "Hydrogen sulphide is poisonous, and concentrated sulphuric acid is corrosive. Both are handled only in a fume cupboard, with goggles and adult supervision.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Sulphur is in Group VI, not Group V.",
    "Most sulphur today is recovered from petroleum and natural gas, not by the Frasch process, which melts sulphur underground with superheated water.",
    "Rhombic and monoclinic sulphur are allotropes, which are different structures of the same element, not isotopes.",
    "Hydrogen sulphide smells of rotten eggs and is poisonous.",
    "In the Contact process, sulphur trioxide is absorbed into concentrated sulphuric acid, not added directly to water.",
    "Sulphur has an oxidation number of +4 in SO₂ and +6 in H₂SO₄.",
  ],
  summary:
    "Sulphur is a Group VI element with allotropes such as rhombic and monoclinic sulphur, both made of S₈ rings. The Frasch process melts sulphur underground with superheated water and brings it up with compressed air. Oxidation numbers of sulphur are −2 in H₂S, +4 in SO₂ and +6 in SO₃ and H₂SO₄. The Contact process makes sulphuric acid through SO₂, SO₃ and the absorption of SO₃ in concentrated acid.",
  quick: {
    intro: "Week 11 revision sheet. Sulphur, its allotropes, the Frasch process, oxidation numbers, and the oxides and acid of sulphur.",
    blocks: [
      {
        heading: "1. Sulphur and its allotropes",
        points: [
          "Group VI. Configuration 2,8,6. Burns to give SO₂.",
          "Allotropes: rhombic and monoclinic sulphur, both made of S₈ rings. Not isotopes.",
        ],
      },
      {
        heading: "2. Extraction and oxidation numbers",
        points: [
          "Frasch process: superheated water melts sulphur; compressed air brings it up.",
          "Oxidation number of S: −2 in H₂S, +4 in SO₂, +6 in SO₃ and H₂SO₄.",
        ],
        warning: "Oxidation numbers in a neutral compound add up to zero.",
      },
      {
        heading: "3. Compounds and the Contact process",
        points: [
          "H₂S: rotten eggs, poisonous. SO₂: choking smell, acidic oxide, acid rain.",
          "Contact process: S + O₂ → SO₂; 2SO₂ + O₂ ⇌ 2SO₃ over V₂O₅; SO₃ absorbed in concentrated H₂SO₄.",
        ],
      },
    ],
    likely: [
      { question: "Which group of the periodic table is sulphur in?", answer: "Group VI." },
      { question: "What are the two common allotropes of sulphur?", answer: "Rhombic and monoclinic sulphur." },
      { question: "How is sulphur melted in the Frasch process?", answer: "With superheated water pumped down a pipe." },
      { question: "What is the oxidation number of sulphur in H₂SO₄?", answer: "+6." },
      { question: "What catalyst is used in the Contact process?", answer: "Vanadium(V) oxide." },
      { question: "Why is SO₃ absorbed in concentrated acid rather than added to water?", answer: "The reaction with water is very exothermic and forms a dense mist." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Sulphur is in which group of the periodic table?", options: ["Group VI", "Group V", "Group VII", "Group IV"], answer: "A", explanation: "Sulphur is in Group VI, in period 3. It is not in Group V." },
    { number: 2, kind: "Objective", prompt: "The electronic configuration of sulphur is", options: ["2,6", "2,8,8", "2,8,7", "2,8,6"], answer: "D", explanation: "Sulphur has 16 electrons, arranged as 2,8,6." },
    { number: 3, kind: "Objective", prompt: "The two common allotropes of sulphur are", options: ["sulphur-32 and sulphur-34", "rhombic and monoclinic sulphur", "sulphur dioxide and sulphur trioxide", "hydrogen sulphide and sulphuric acid"], answer: "B", explanation: "Rhombic and monoclinic sulphur are different structures of the same element. The other options are isotopes or compounds." },
    { number: 4, kind: "Objective", prompt: "Rhombic and monoclinic sulphur are both made of", options: ["S₈ rings", "single sulphur atoms in a metal lattice", "diatomic S₂ molecules only", "SO₄ ions"], answer: "A", explanation: "Both allotropes are made of crown-shaped rings of eight sulphur atoms." },
    { number: 5, kind: "Objective", prompt: "The Frasch process is used to extract", options: ["iron", "sulphur", "chlorine", "ammonia"], answer: "B", explanation: "The Frasch process is the method used to bring underground sulphur to the surface." },
    { number: 6, kind: "Objective", prompt: "In the Frasch process, underground sulphur is melted by", options: ["a naked flame", "an electric arc", "concentrated acid", "superheated water"], answer: "D", explanation: "Superheated water is pumped down to melt the sulphur, which melts at about 115 °C." },
    { number: 7, kind: "Objective", prompt: "The oxidation number of sulphur in hydrogen sulphide, H₂S, is", options: ["−2", "+2", "+4", "+6"], answer: "A", explanation: "2(+1) + S = 0, so S = −2." },
    { number: 8, kind: "Objective", prompt: "The oxidation number of sulphur in sulphur dioxide, SO₂, is", options: ["+6", "+2", "−2", "+4"], answer: "D", explanation: "S + 2(−2) = 0, so S = +4." },
    { number: 9, kind: "Objective", prompt: "The oxidation number of sulphur in sulphuric acid, H₂SO₄, is", options: ["+2", "+4", "+6", "−6"], answer: "C", explanation: "2(+1) + S + 4(−2) = 0, so S = +6." },
    { number: 10, kind: "Objective", prompt: "In the Contact process, sulphur trioxide is absorbed into", options: ["liquid nitrogen", "pure ethanol", "concentrated sulphuric acid", "a lead nitrate solution"], answer: "C", explanation: "Absorbing SO₃ in concentrated acid forms H₂S₂O₇, which is then diluted with water to make sulphuric acid." },
    { number: 11, kind: "Objective", prompt: "The catalyst used in the Contact process is", options: ["iron", "vanadium(V) oxide", "nickel", "manganese(IV) oxide"], answer: "B", explanation: "Vanadium(V) oxide, V₂O₅, is the catalyst for converting SO₂ to SO₃." },
    { number: 12, kind: "Objective", prompt: "Which gas has the smell of rotten eggs?", options: ["ammonia", "sulphur dioxide", "hydrogen sulphide", "chlorine"], answer: "C", explanation: "Hydrogen sulphide has the characteristic smell of rotten eggs and is poisonous." },
    { number: 13, kind: "Objective", prompt: "Sulphur dioxide dissolves in water to form", options: ["ammonium sulphate", "hydrogen sulphide", "sulphurous acid", "sodium sulphide"], answer: "C", explanation: "SO₂ dissolves in water to form sulphurous acid, H₂SO₃." },
    { number: 14, kind: "Objective", prompt: "Which equation describes the first step of the Contact process?", options: ["H₂S + O₂ → S + H₂O", "2SO₂ + O₂ ⇌ 2SO₃", "SO₃ + H₂O → H₂SO₄", "S + O₂ → SO₂"], answer: "D", explanation: "The first step is the burning of sulphur to give sulphur dioxide, S + O₂ → SO₂." },
    { number: 15, kind: "Objective", prompt: "The formula of the tetraoxosulphate(VI) ion is", options: ["S²⁻", "SO₃²⁻", "SO₄⁻", "SO₄²⁻"], answer: "D", explanation: "The sulphate ion has one sulphur and four oxygen atoms, with a charge of 2 minus." },
    { number: 16, kind: "Theory", prompt: "Explain what allotropy is, and describe the difference between rhombic and monoclinic sulphur.", answer: "Allotropy is the existence of an element in two or more forms in the same physical state, with different structures. Rhombic sulphur is stable at room temperature. Monoclinic sulphur is needle-shaped, is stable above about 96 °C, and forms when molten sulphur cools slowly. Both are made of S₈ rings." },
    { number: 17, kind: "Theory", prompt: "Describe the Frasch process for extracting sulphur, and explain the role of the compressed air.", answer: "Superheated water is pumped down an outer pipe to melt the underground sulphur. Hot compressed air is forced down an inner pipe, and it pushes the molten sulphur up to the surface as a froth. The compressed air carries the molten sulphur up the pipe, where it cools and solidifies." },
    { number: 18, kind: "Theory", prompt: "Calculate the oxidation number of sulphur in sodium sulphite, Na₂SO₃, and in sodium sulphate, Na₂SO₄.", answer: "In Na₂SO₃: 2(+1) + S + 3(−2) = 0, so S = +4. In Na₂SO₄: 2(+1) + S + 4(−2) = 0, so S = +6." },
    { number: 19, kind: "Theory", prompt: "Describe the three steps of the Contact process for making sulphuric acid, with the equations.", answer: "Step 1: S + O₂ → SO₂. Step 2: 2SO₂ + O₂ ⇌ 2SO₃, over a vanadium(V) oxide catalyst at about 450 °C. Step 3: SO₃ is absorbed in concentrated sulphuric acid to form H₂S₂O₇, which is diluted with water: H₂S₂O₇ + H₂O → 2H₂SO₄." },
    { number: 20, kind: "Theory", prompt: "Give two reasons why sulphur trioxide is not dissolved directly in water in the Contact process.", answer: "Reacting sulphur trioxide with water is very exothermic, so it is hard to control. It also forms a dense mist of sulphuric acid droplets that is difficult to collect. Absorbing the trioxide in concentrated acid avoids both problems." },
  ] as PracticeQuestion[],
};
