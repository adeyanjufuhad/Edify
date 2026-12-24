import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const phy2Week5: Lesson = {
  id: "ss1-second-physics-week-5",
  week: "Week 05",
  title: "Heat energy (Part 2): vaporisation and expansion of solids",
  subtitle: "Compare evaporation with boiling, explain cooling by evaporation, and calculate the expansion of a solid using its linear expansivity.",
  source: "Written by Edify for the SS1 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Distinguish between evaporation and boiling, and list the factors that speed up evaporation.",
    "Explain how evaporation produces cooling.",
    "Define linear expansivity and use ΔL = α L₀ ΔT.",
    "Describe practical effects of expansion, such as gaps in railway tracks and the bimetallic strip.",
    "Calculate the expansion of a solid rod for a given temperature rise.",
  ],
  sections: [
    {
      heading: "1. Evaporation and boiling",
      paragraphs: [
        "Vaporisation is the change of a liquid into a vapour. It happens in two ways. Evaporation happens only at the surface of a liquid, at any temperature, and the particles that escape are the faster ones. Boiling happens throughout the liquid, but only at its boiling point, where bubbles of vapour form inside the liquid and rise to the surface. Water boils at 100 °C at normal atmospheric pressure.",
        "The rate of evaporation increases when the temperature is higher, when the surface area is larger, when there is a draught of air across the surface, and when the air above is dry. Clothes dry faster on a hot, windy day, and in a dry place.",
      ],
      points: [
        "Evaporation: at the surface, at any temperature.",
        "Boiling: throughout the liquid, at the boiling point only.",
        "Faster evaporation: higher temperature, larger surface, draught, dry air.",
      ],
    },
    {
      heading: "2. Cooling by evaporation",
      paragraphs: [
        "Evaporation needs energy to break the bonds holding the liquid particles together. The energy is taken from the liquid and from anything in contact with it. The liquid left behind is cooler, and a body that is wet cools as the water evaporates. This is why sweating cools the body, why a wet cloth feels cool, and why a water-cooled clay pot keeps water cool in hot places.",
      ],
    },
    {
      heading: "3. Expansion of solids",
      paragraphs: [
        "When a solid is heated, its particles vibrate more and move farther apart, so the solid expands. Most solids expand on heating and contract on cooling. The increase in length of a rod depends on its original length, the rise in temperature and the material. The linear expansivity α of a material is the increase in length per unit original length per degree rise in temperature: α = ΔL ÷ (L₀ × ΔT). Its unit is per kelvin (K⁻¹) or per degree Celsius (°C⁻¹).",
        "So the increase in length is ΔL = α × L₀ × ΔT. Example: a steel rod of length 2 m, with α = 1.2 × 10⁻⁵ K⁻¹, is heated through 50 K. Its increase in length is 1.2 × 10⁻⁵ × 2 × 50 = 1.2 × 10⁻³ m, which is 1.2 mm.",
      ],
    },
    {
      heading: "4. Practical effects of expansion",
      paragraphs: [
        "Gaps are left between the sections of a railway track and in bridges, so that the metal can expand on hot days without bending. Overhead cables are allowed to sag for the same reason. A bimetallic strip is made of two metals bonded together with different expansivities. When it is heated, the metal with the greater expansivity expands more, so the strip bends. This is used in thermostats and in some electrical switches.",
        "A tight metal lid on a glass jar can be loosened by warming it under hot water. Metal expands more than glass for the same rise in temperature, so the lid grows larger than the neck of the jar and the grip loosens.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Evaporation happens at the surface at any temperature. Boiling happens throughout the liquid, at the boiling point only.",
    "Evaporation cools the liquid left behind, because it takes energy from it.",
    "A larger surface area, a higher temperature and a draught all speed up evaporation. Humid air slows it.",
    "The unit of linear expansivity is per kelvin (K⁻¹). It is not metres.",
    "ΔL = α L₀ ΔT. Use the original length L₀, not the final length.",
    "A bimetallic strip bends because its two metals expand by different amounts.",
  ],
  summary:
    "Evaporation happens at the surface of a liquid at any temperature and cools the liquid; boiling happens throughout the liquid at its boiling point. Evaporation is faster with higher temperature, larger surface area, a draught and dry air. Solids expand on heating, and the increase in length is ΔL = αL₀ΔT, where α is the linear expansivity. Gaps in railway tracks and bimetallic strips show the practical effects of expansion.",
  quick: {
    intro: "Week 5 revision sheet. Evaporation, cooling and expansion.",
    blocks: [
      {
        heading: "1. Evaporation and boiling",
        points: [
          "Evaporation: surface only, any temperature.",
          "Boiling: whole liquid, at boiling point.",
          "Faster evaporation: hotter, bigger surface, draught, dry air.",
        ],
      },
      {
        heading: "2. Expansion",
        points: [
          "ΔL = α L₀ ΔT.",
          "2 m steel rod, α = 1.2 × 10⁻⁵ K⁻¹, ΔT = 50 K: ΔL = 1.2 mm.",
        ],
      },
      {
        heading: "3. Effects",
        points: [
          "Gaps in railway tracks; bimetallic strip in thermostats.",
          "Evaporation cools the liquid left behind.",
        ],
        warning: "Use the original length in ΔL = αL₀ΔT.",
      },
    ],
    likely: [
      { question: "Where does evaporation take place?", answer: "At the surface of the liquid, at any temperature." },
      { question: "Name two factors that increase the rate of evaporation.", answer: "Higher temperature, larger surface area, a draught, or dry air." },
      { question: "Why does evaporation cool a liquid?", answer: "Evaporation takes energy from the liquid left behind, so it becomes cooler." },
      { question: "Write the formula for the expansion of a rod.", answer: "ΔL = α L₀ ΔT." },
      { question: "A steel rod 2 m long with α = 1.2 × 10⁻⁵ K⁻¹ is heated by 50 K. Find the increase in length.", answer: "1.2 mm." },
      { question: "Why does a bimetallic strip bend when heated?", answer: "Its two metals expand by different amounts." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The change of a liquid into vapour at its surface, at any temperature, is called", options: ["evaporation", "boiling", "condensation", "melting"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Evaporation is faster when", options: ["the temperature is higher", "the temperature is lower", "the air is still and humid", "the surface area is smaller"], answer: "A" },
    { number: 3, kind: "Objective", prompt: "Boiling takes place", options: ["throughout the liquid, at its boiling point", "only at the surface at 0 °C", "only at night", "only when the liquid is frozen"], answer: "A" },
    { number: 4, kind: "Objective", prompt: "Sweating cools the body because evaporation", options: ["takes heat from the body", "heats the skin", "produces more water", "gives energy to the body"], answer: "A" },
    { number: 5, kind: "Objective", prompt: "When a solid is heated, it usually", options: ["contracts", "stays the same size", "melts at once", "expands"], answer: "D" },
    { number: 6, kind: "Objective", prompt: "A steel rod of length 2 m with α = 1.2 × 10⁻⁵ K⁻¹ is heated by 50 K. Its increase in length is", options: ["0.12 mm", "1.2 mm", "12 mm", "120 mm"], answer: "B", explanation: "ΔL = 1.2 × 10⁻⁵ × 2 × 50 = 1.2 × 10⁻³ m = 1.2 mm." },
    { number: 7, kind: "Objective", prompt: "A gap is left between the sections of a railway track so that the rails can", options: ["expand without bending", "save steel", "contract only", "increase friction"], answer: "A" },
    { number: 8, kind: "Objective", prompt: "A bimetallic strip bends when heated because", options: ["one metal is magnetic", "one metal is hotter", "the metals melt", "the two metals expand at different rates"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Which of these does NOT increase the rate of evaporation?", options: ["increasing the humidity of the air", "raising the temperature", "increasing the surface area", "blowing air across the surface"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Water boils at normal atmospheric pressure at", options: ["0 °C", "50 °C", "100 °C", "273 °C"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "The unit of linear expansivity is", options: ["m", "m/K", "K⁻¹", "J/K"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "A brass rod of length 0.5 m with α = 2 × 10⁻⁵ K⁻¹ is heated by 40 K. Its increase in length is", options: ["40 mm", "4 mm", "0.4 mm", "0.04 mm"], answer: "C", explanation: "ΔL = 2 × 10⁻⁵ × 0.5 × 40 = 4 × 10⁻⁴ m = 0.4 mm." },
    { number: 13, kind: "Objective", prompt: "As a liquid evaporates from a surface, the liquid that remains becomes", options: ["cooler", "hotter", "larger", "denser"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "A metal ring with a hole is heated. The hole", options: ["gets smaller", "gets bigger", "stays the same size", "closes up"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "The boiling point of a liquid depends on the", options: ["colour of the liquid", "mass of the liquid", "pressure on the liquid", "volume of the container"], answer: "C" },
    { number: 16, kind: "Theory", prompt: "Explain how evaporation cools a body, using an example.", answer: "Evaporation needs energy to break the bonds between the liquid particles. The energy is taken from the liquid and from anything in contact with it, so the liquid and the body become cooler. Example: sweating; as the sweat evaporates from the skin, it takes heat from the body." },
    { number: 17, kind: "Theory", prompt: "A steel rod 3 m long is heated through a temperature rise of 40 K. Given α = 1.2 × 10⁻⁵ K⁻¹, calculate the increase in its length.", answer: "ΔL = α × L₀ × ΔT = 1.2 × 10⁻⁵ × 3 × 40 = 1.44 × 10⁻³ m, which is 1.44 mm." },
    { number: 18, kind: "Theory", prompt: "State three factors that increase the rate of evaporation and explain why each one has this effect.", answer: "(1) A higher temperature gives the particles more energy, so more of them escape from the surface. (2) A larger surface area means more particles are at the surface to escape. (3) A draught carries away the vapour above the surface, so fewer particles return to the liquid." },
    { number: 19, kind: "Theory", prompt: "Explain why gaps are left between railway rails, and describe how a bimetallic strip is used in a thermostat.", answer: "Gaps allow the metal rails to expand on hot days without buckling. A bimetallic strip is made of two metals with different expansivities joined together. When it is heated, the metal with the greater expansivity expands more and the strip bends; it can be used to open or close an electrical contact at a set temperature." },
    { number: 20, kind: "Theory", prompt: "Distinguish between evaporation and boiling in a table of three features: where it happens, the temperature at which it happens, and how fast it is.", answer: "Evaporation: at the surface only; at any temperature; slow and steady. Boiling: throughout the liquid, with bubbles of vapour; only at the boiling point; rapid." },
  ] as PracticeQuestion[],
};
