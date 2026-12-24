import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const bio2Week8: Lesson = {
  id: "ss1-second-biology-week-8",
  week: "Week 08",
  title: "Energy transformation in nature",
  subtitle: "Follow energy from sunlight through food chains, see where it is lost, and calculate how much reaches each trophic level.",
  source: "Written by Edify for the SS1 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Trace the transformation of light energy into chemical energy and back into other forms.",
    "Describe the direction of energy flow through an ecosystem.",
    "Apply the 10% rule to estimate energy at each trophic level.",
    "Explain why energy must be supplied continually while nutrients are recycled.",
  ],
  sections: [
    {
      heading: "1. Energy from the sun",
      paragraphs: [
        "Almost all the energy in an ecosystem comes from the sun. Photosynthesis transforms light energy into chemical energy, which is stored in the bonds of glucose and other food molecules. Animals obtain this energy by eating. Respiration transforms the chemical energy in food into the energy of ATP, which the cell uses for work, and some of it is released as heat.",
      ],
      points: [
        "Photosynthesis: light energy to chemical energy.",
        "Respiration: chemical energy in food to ATP, with heat released.",
      ],
    },
    {
      heading: "2. Direction of energy flow",
      paragraphs: [
        "Energy flows through an ecosystem in one direction: from the sun to producers, then to primary consumers, then to higher consumers, and finally to decomposers. It is not recycled. Energy leaves each level as heat from respiration, and as waste in faeces and urine. Only about 10% of the energy at one trophic level is passed to the next, which is known as the 10% rule. So a producer that stores 1000 kJ passes about 100 kJ to a primary consumer and about 10 kJ to a secondary consumer.",
      ],
      warning: "Energy does not cycle as nutrients do. It is lost as heat at each level.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The sun is the source of almost all energy in ecosystems.",
    "Energy flows in one direction and is lost as heat at each level.",
    "About 10% of the energy at one level is passed to the next.",
    "Respiration releases some energy as heat.",
    "Nutrients are recycled, but energy is not.",
  ],
  summary:
    "Photosynthesis traps light energy as chemical energy. Respiration releases it as ATP and heat. Energy flows one way through the ecosystem, and about 10% passes from one trophic level to the next. Nutrients are recycled, but energy must be continually supplied from the sun.",
  quick: {
    intro: "Week 8 revision sheet. Energy in nature.",
    blocks: [
      {
        heading: "1. Transformations",
        points: [
          "Photosynthesis: light to chemical. Respiration: chemical to ATP and heat.",
        ],
      },
      {
        heading: "2. Flow",
        points: [
          "One direction; about 10% passes to the next level.",
        ],
        memory: "1000 kJ → 100 kJ → 10 kJ.",
        warning: "Energy is lost as heat; it is not recycled.",
      },
    ],
    likely: [
      { question: "What is the source of almost all energy in an ecosystem?", answer: "The sun." },
      { question: "What fraction of energy passes from one trophic level to the next?", answer: "About 10%." },
      { question: "Where does energy leave a consumer?", answer: "As heat from respiration, and as waste in faeces and urine." },
      { question: "Why must energy be continually supplied?", answer: "It flows in one direction and is lost as heat at each level, so it is not recycled." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The original source of energy for almost all ecosystems is", options: ["the wind", "heat from the earth's core", "the moon", "the sun"], answer: "D" },
    { number: 2, kind: "Objective", prompt: "Energy in a food chain is transferred", options: ["from consumers to producers", "in cycles", "from decomposers only", "from producers to consumers, in one direction"], answer: "D" },
    { number: 3, kind: "Objective", prompt: "The energy passed from one trophic level to the next is about", options: ["100%", "50%", "10%", "1%"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Energy is lost at each trophic level mainly as", options: ["light", "heat from respiration", "water vapour only", "sound"], answer: "B" },
    { number: 5, kind: "Objective", prompt: "Which of these is NOT a way that energy leaves a consumer?", options: ["heat from respiration", "photosynthesis", "faeces", "urine"], answer: "B" },
    { number: 6, kind: "Objective", prompt: "Photosynthesis transforms", options: ["chemical energy to light energy", "heat to sound", "electrical energy to heat", "light energy to chemical energy"], answer: "D" },
    { number: 7, kind: "Objective", prompt: "Respiration transforms the chemical energy in food into", options: ["heat that is turned back into light", "light energy only", "sound energy only", "ATP energy for work, with heat released"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "In a food chain of five organisms, the energy at the top level compared with the producers is about", options: ["0.01%", "10%", "50%", "100%"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "Energy in an ecosystem is", options: ["recycled completely", "stored in the soil for ever", "returned to the sun by plants", "lost to the environment as heat and not recycled"], answer: "D" },
    { number: 10, kind: "Objective", prompt: "The energy stored in a leaf is", options: ["nuclear energy", "chemical energy", "sound energy", "electrical energy"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Animals gain energy from food in the form of", options: ["chemical energy", "light energy", "sound", "heat only"], answer: "A" },
    { number: 12, kind: "Objective", prompt: "Energy transfer in a food chain is inefficient mainly because", options: ["plants absorb all the light", "animals never eat", "much energy is lost as heat and in waste", "energy is destroyed"], answer: "C" },
    { number: 13, kind: "Objective", prompt: "The usual unit used for the energy content of food is the", options: ["kilojoule", "metre", "gram per litre", "newton"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "If producers store 1000 kJ of energy, about how much is available to primary consumers?", options: ["1000 kJ", "100 kJ", "10 kJ", "1 kJ"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "Which statement describes energy flow in an ecosystem?", options: ["sun to producers to consumers to decomposers, in one direction", "decomposers to producers to the sun", "in a continuous cycle", "at random"], answer: "A" },
    { number: 16, kind: "Theory", prompt: "Explain why there are very few top carnivores in an ecosystem.", answer: "Only about 10% of the energy at each level is passed to the next. Much of the energy is lost as heat from respiration or as waste. A top carnivore therefore receives very little energy, so there is only enough energy to support a small number of individuals at the top." },
    { number: 17, kind: "Theory", prompt: "Describe the energy transformations from sunlight to a lion.", answer: "Light energy from the sun is transformed into chemical energy by photosynthesis in grass. A zebra eats the grass, and the chemical energy is passed to it. The lion eats the zebra. In each organism, respiration transforms chemical energy into ATP, which is used for movement and growth, and heat is released. Some energy is lost as waste at each step." },
    { number: 18, kind: "Theory", prompt: "Draw an energy flow diagram for a simple food chain of grass, grasshopper and frog, showing where energy is lost.", answer: "Sun → grass → grasshopper → frog, with an arrow for energy passing along the chain at each step. At each step a side arrow shows energy lost as heat from respiration and as waste in faeces and urine. The arrows get smaller at each level, which shows that less energy passes on." },
    { number: 19, kind: "Theory", prompt: "Explain why energy must be continually supplied to an ecosystem, but nutrients can be recycled.", answer: "Energy enters the ecosystem as sunlight, and it leaves as heat at every step. Heat cannot be converted back into chemical energy by living things, so energy is not recycled. Nutrients, such as carbon and nitrogen, are only moved from one form to another, and decomposers return them to the environment, so they can be recycled." },
    { number: 20, kind: "Theory", prompt: "A producer stores 5000 kJ of energy. Calculate the energy that reaches a secondary consumer, using the 10% rule.", answer: "Primary consumer: 5000 × 10% = 500 kJ. Secondary consumer: 500 × 10% = 50 kJ." },
  ] as PracticeQuestion[],
};
