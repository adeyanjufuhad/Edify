import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const bio2Week7: Lesson = {
  id: "ss1-second-biology-week-7",
  week: "Week 07",
  title: "Functions in the ecosystem",
  subtitle: "See what each group of organisms does in an ecosystem, how nitrogen and carbon move between living things and the air and soil, and how pyramids show the balance.",
  source: "Written by Edify for the SS1 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the roles of producers, consumers and decomposers in an ecosystem.",
    "Explain how nitrifying, nitrogen-fixing and denitrifying bacteria take part in the nitrogen cycle.",
    "Draw and interpret pyramids of number and biomass.",
    "Explain why a pyramid of numbers can be inverted and why a pyramid of energy cannot.",
  ],
  sections: [
    {
      heading: "1. Roles in the ecosystem",
      paragraphs: [
        "Producers, such as green plants, trap light energy by photosynthesis and store it as chemical energy in food. Consumers feed on other organisms and pass on the energy and nutrients. Decomposers, such as fungi and bacteria, feed on dead organic matter. They are also called saprophytes. By breaking down dead matter, they release carbon dioxide, water and mineral salts back into the environment, so that producers can use them again.",
      ],
    },
    {
      heading: "2. The nitrogen cycle",
      paragraphs: [
        "Plants need nitrogen to make proteins, but most nitrogen is in the air as nitrogen gas, which plants cannot use directly. Nitrogen-fixing bacteria, such as Rhizobium in the root nodules of legumes, convert nitrogen gas into ammonia, which plants can use. Nitrifying bacteria convert ammonia into nitrites and then nitrates. Denitrifying bacteria convert nitrates back into nitrogen gas, which returns it to the air.",
      ],
      points: [
        "Nitrogen fixation: nitrogen gas to ammonia (Rhizobium).",
        "Nitrification: ammonia to nitrites and nitrates.",
        "Denitrification: nitrates back to nitrogen gas.",
      ],
    },
    {
      heading: "3. Pyramids",
      paragraphs: [
        "A pyramid of numbers shows how many organisms there are at each trophic level. It is usually upright, but it can be inverted, for example when a single tree supports hundreds of caterpillars. A pyramid of biomass shows the total dry mass of organisms at each level. A pyramid of energy shows the energy passing through each level. It is always upright, because energy is lost at each step, so less energy is available at each higher level.",
      ],
      points: [
        "Pyramid of numbers: can be inverted.",
        "Pyramid of biomass: usually upright.",
        "Pyramid of energy: always upright.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Decomposers return carbon dioxide, water and mineral salts to the environment.",
    "Rhizobium in root nodules fixes nitrogen gas into ammonia.",
    "Denitrifying bacteria convert nitrates back into nitrogen gas.",
    "A pyramid of numbers can be inverted, for example with one tree and many caterpillars.",
    "A pyramid of energy is always upright.",
  ],
  summary:
    "Producers trap light energy, consumers pass it on, and decomposers return nutrients to the soil. Nitrogen fixation, nitrification and denitrification move nitrogen between air, soil and living things. Pyramids of numbers can be inverted, but pyramids of energy are always upright, because energy is lost at each level.",
  quick: {
    intro: "Week 7 revision sheet. Roles and cycles in the ecosystem.",
    blocks: [
      {
        heading: "1. Roles",
        points: [
          "Producers trap light energy. Consumers pass it on. Decomposers release nutrients.",
        ],
      },
      {
        heading: "2. Nitrogen",
        points: [
          "Fixation: N₂ to ammonia (Rhizobium). Nitrification: ammonia to nitrates.",
          "Denitrification: nitrates to N₂.",
        ],
      },
      {
        heading: "3. Pyramids",
        points: [
          "Numbers: can be inverted. Biomass: usually upright. Energy: always upright.",
        ],
        warning: "Energy is lost at each level, so the pyramid of energy is always upright.",
      },
    ],
    likely: [
      { question: "What do decomposers return to the environment?", answer: "Carbon dioxide, water and mineral salts." },
      { question: "Which bacteria fix nitrogen in legume root nodules?", answer: "Rhizobium." },
      { question: "Why can a pyramid of numbers be inverted?", answer: "A single large producer, such as a tree, can support many small consumers." },
      { question: "Why is a pyramid of energy always upright?", answer: "Energy is lost at each trophic level, so less is available higher up." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Producers are important in an ecosystem because they", options: ["eat decomposers", "break down waste only", "are always animals", "trap solar energy and store it as chemical energy in food"], answer: "D" },
    { number: 2, kind: "Objective", prompt: "Decomposers such as fungi and bacteria", options: ["make their own food by photosynthesis", "break down dead organic matter and release nutrients", "are always pathogens", "are producers"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "Saprophytes are organisms that feed on", options: ["living hosts", "sunlight only", "the nectar of flowers", "dead organic matter"], answer: "D" },
    { number: 4, kind: "Objective", prompt: "Nutrients are recycled in an ecosystem because", options: ["respiration destroys them", "producers keep them in their roots", "decomposers return them to the soil from dead matter and wastes", "animals never excrete"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "Which process removes carbon dioxide from the air?", options: ["photosynthesis", "respiration", "decomposition", "combustion"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Which processes release carbon dioxide?", options: ["photosynthesis only", "respiration and decomposition", "transpiration", "nitrogen fixation"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Nitrogen-fixing bacteria in the root nodules of legumes", options: ["release nitrogen gas into the air", "photosynthesise", "kill the plants", "convert nitrogen gas into ammonia that plants can use"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "Denitrifying bacteria", options: ["fix nitrogen gas", "convert nitrates back into nitrogen gas", "make nitrates from ammonia only", "are producers"], answer: "B" },
    { number: 9, kind: "Objective", prompt: "Nitrifying bacteria convert ammonia into", options: ["nitrogen gas", "carbon dioxide", "water only", "nitrites and then nitrates"], answer: "D" },
    { number: 10, kind: "Objective", prompt: "A pyramid of numbers shows", options: ["the number of organisms at each trophic level", "the mass of organisms at each level", "the energy at each level", "the number of species in the community"], answer: "A" },
    { number: 11, kind: "Objective", prompt: "A pyramid of biomass shows", options: ["a count of individuals", "the total dry mass of organisms at each trophic level", "energy only", "the number of species"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "A pyramid of numbers can be inverted when", options: ["there are many grasses", "all organisms are the same size", "there are no producers", "a large tree supports many insects"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Pyramids of energy are", options: ["always inverted", "never inverted, because energy decreases at each higher level", "the same as pyramids of numbers", "used only for plants"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "Energy flows through an ecosystem", options: ["in cycles, like carbon", "from consumers back to the sun", "without any loss", "in one direction, from the sun to producers to consumers, and is lost as heat"], answer: "D" },
    { number: 15, kind: "Objective", prompt: "Which of these is a primary producer?", options: ["a lion", "grass", "an earthworm", "a mushroom"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "Describe the roles of producers, consumers and decomposers in an ecosystem.", answer: "Producers trap light energy by photosynthesis and make food, so they support every other organism. Consumers eat other organisms, passing on energy and nutrients through the food chain. Decomposers break down dead organic matter and waste, and release carbon dioxide, water and mineral salts into the environment, so they can be used again." },
    { number: 17, kind: "Theory", prompt: "Explain how photosynthesis, respiration and decomposition link together in the carbon cycle.", answer: "Photosynthesis removes carbon dioxide from the air and stores carbon in sugars in plants. Respiration by plants and animals releases carbon dioxide back into the air. Decomposition of dead plants and animals releases carbon dioxide as decomposers respire, so the carbon is cycled again." },
    { number: 18, kind: "Theory", prompt: "One tree supports 200 caterpillars, and those caterpillars support 10 birds. Explain why the pyramid of numbers for this ecosystem is inverted.", answer: "The base of the pyramid, the producer level, has only one organism, the tree. The next level, the caterpillars, has 200. So the bar for the producers is smaller than the bar for the primary consumers, and the pyramid is inverted at the base." },
    { number: 19, kind: "Theory", prompt: "Explain why a pyramid of energy is always upright.", answer: "At each trophic level, energy is used in respiration, lost as heat, and passed out in faeces and urine. Only a small part is passed to the next level. So the amount of energy decreases at each step up the food chain, and the pyramid of energy is always upright." },
    { number: 20, kind: "Theory", prompt: "Explain the role of nitrifying and denitrifying bacteria in the nitrogen cycle.", answer: "Nitrifying bacteria convert ammonia from decaying matter and urea into nitrites and then nitrates, which plant roots can absorb. Denitrifying bacteria convert nitrates in waterlogged or poorly aerated soil back into nitrogen gas, which returns to the air. Together they keep nitrogen moving through the ecosystem." },
  ] as PracticeQuestion[],
};
