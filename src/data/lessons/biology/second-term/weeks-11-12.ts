import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const bio2Weeks1112: Lesson = {
  id: "ss1-second-biology-weeks-11-12",
  week: "Weeks 11–12",
  title: "Revision and examination: tissues, nutrition, enzymes, ecology and agriculture",
  subtitle: "A revision guide to the second term's biology, followed by a mock examination in the usual objective and theory format.",
  source: "Written by Edify as revision for the SS1 Second Term Biology scheme of work. The revision notes and the mock examination are original.",
  objectives: [
    "Recall the supporting tissues and the three kinds of skeleton.",
    "Write dental formulas and relate diet to teeth and gut.",
    "Name the digestive enzymes, their sources, substrates and products.",
    "Use the terms population, community, habitat and niche, and calculate density and Lincoln indices.",
    "Explain energy flow, the 10% rule and the nitrogen cycle.",
    "Describe soil fertility, pest control and food preservation, and sit a timed mock examination.",
  ],
  sections: [
    {
      heading: "1. Revision: tissues and support",
      paragraphs: [
        "Plants stay upright by turgor, and by living collenchyma and dead, lignified sclerenchyma. Vertebrates have endoskeletons of bone and cartilage. Insects have exoskeletons of chitin, which are moulted to grow. Earthworms use a hydrostatic skeleton. Bone is hard because of calcium phosphate and flexible because of collagen. Muscles work in antagonistic pairs through tendons.",
      ],
    },
    {
      heading: "2. Revision: nutrition and enzymes",
      paragraphs: [
        "The human dental formula is I2/2 C1/1 PM2/2 M3/3, giving 32 teeth. A cow has I0/3 C0/1 P3/3 M3/3, also 32. Ruminants digest cellulose with microbes in the rumen. Amylase turns starch into maltose, maltase turns maltose into glucose, pepsin turns proteins into polypeptides in the stomach, trypsin turns proteins into peptides, lipase turns fats into fatty acids and glycerol, and lactase turns lactose into glucose and galactose. Enzymes work best at their optimum temperature and pH, and heat above the optimum denatures them permanently.",
      ],
      warning: "Give the source, the substrate and the product whenever you name an enzyme.",
    },
    {
      heading: "3. Revision: ecology and energy",
      paragraphs: [
        "A population is one species in one place; a community is all the populations in an area; an ecosystem is the community with its abiotic environment. A habitat is where an organism lives; its niche is its role. The Lincoln index is N = (M × n) ÷ m. Energy enters ecosystems as sunlight, flows in one direction, and about 10% passes to the next trophic level. Pyramids of numbers can be inverted, but pyramids of energy are always upright. Rhizobium fixes nitrogen, nitrifying bacteria make nitrates, and denitrifying bacteria return nitrogen to the air.",
      ],
    },
    {
      heading: "4. Revision: agriculture",
      paragraphs: [
        "Loamy soil suits most crops. Humus improves soil and releases nutrients slowly. Legumes and crop rotation maintain fertility. Contour ploughing and mulching reduce erosion and water loss. Biological control uses natural enemies of pests, and integrated pest management uses chemicals only when needed. Salting, drying, smoking and pickling preserve food, and yeast produces ethanol and carbon dioxide in fermentation.",
      ],
    },
    {
      heading: "5. Using the mock examination",
      paragraphs: [
        "Sit the examination under timed conditions, writing your answers before you read the answer key. Mark your work, then review any topic where you lost marks. The examination has 22 objective questions and 8 theory questions, in the same format as the topic weeks.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Human dental formula: I2/2 C1/1 PM2/2 M3/3, giving 32 teeth.",
    "Lipase is made in the pancreas and gives fatty acids and glycerol.",
    "A pyramid of energy is always upright.",
    "About 10% of the energy at one trophic level passes to the next.",
    "Denitrifying bacteria return nitrogen to the air.",
    "Enzymes denatured by heat do not recover.",
  ],
  summary:
    "This revision covers plant and animal support, mammal teeth and digestion, the named digestive enzymes, population and ecosystem terms, energy flow and the nitrogen cycle, and agriculture: soils, fertility, pest control and food preservation. Practise the formulas and the calculations, then sit the mock examination under timed conditions.",
  quick: {
    intro: "Weeks 11–12 quick revision. Read this before the mock examination.",
    blocks: [
      {
        heading: "1. Support and teeth",
        points: [
          "Turgor, collenchyma, sclerenchyma. Endoskeleton, exoskeleton, hydrostatic.",
          "Human I2/2 C1/1 PM2/2 M3/3 = 32 teeth.",
        ],
      },
      {
        heading: "2. Enzymes",
        points: [
          "Amylase: starch to maltose. Lipase: fats to fatty acids and glycerol.",
          "Optimum about 37 °C for human enzymes.",
        ],
        warning: "Heat above the optimum denatures an enzyme permanently.",
      },
      {
        heading: "3. Ecology and agriculture",
        points: [
          "Lincoln index N = (M × n) ÷ m. Energy: about 10% passes on.",
          "Loam suits most crops. Biological control; salting, drying, smoking, pickling.",
        ],
      },
    ],
    likely: [
      { question: "What is the dental formula of an adult human?", answer: "I2/2 C1/1 PM2/2 M3/3, giving 32 teeth." },
      { question: "Which enzyme breaks lactose into glucose and galactose?", answer: "Lactase, made in the small intestine." },
      { question: "What fraction of energy passes from one trophic level to the next?", answer: "About 10%." },
      { question: "Which bacteria fix nitrogen in legume root nodules?", answer: "Rhizobium." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Collenchyma gives support because its cells are", options: ["dead and hollow", "living, with thick corners", "filled with starch only", "lignified in every wall"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "The skeleton of a vertebrate is an example of an", options: ["exoskeleton", "hydrostatic skeleton", "endoskeleton", "cuticle"], answer: "C" },
    { number: 3, kind: "Objective", prompt: "The exoskeleton of an insect is made mainly of", options: ["bone", "cartilage", "chitin", "keratin only"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "The dental formula of an adult human is", options: ["I3/3 C1/1 P4/4 M2/3", "I0/3 C0/1 P3/3 M3/3", "I2/2 C1/1 PM2/2 M3/3", "I1/1 C1/1 P1/1 M1/1"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "A cow digests cellulose with the help of", options: ["its own cellulase", "microbes in the rumen", "pepsin", "bile salts"], answer: "B" },
    { number: 6, kind: "Objective", prompt: "Lipase, made in the pancreas, breaks fats into", options: ["maltose", "amino acids", "fatty acids and glycerol", "glucose and galactose"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "Maltase converts maltose into", options: ["glucose", "starch", "fatty acids", "peptides"], answer: "A" },
    { number: 8, kind: "Objective", prompt: "Pepsin acts in the", options: ["stomach", "mouth", "small intestine", "large intestine"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "Most human enzymes work best at about", options: ["100 °C", "60 °C", "37 °C", "0 °C"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "A mosquito feeds by", options: ["filtering water", "grazing grass", "chewing cud", "piercing skin and sucking blood"], answer: "D" },
    { number: 11, kind: "Objective", prompt: "A population is", options: ["all the organisms of different species in an area", "all plants in an ecosystem", "the non-living part of an environment", "one species in one place at one time"], answer: "D" },
    { number: 12, kind: "Objective", prompt: "A habitat is", options: ["the role of an organism", "a group of different species", "the place where an organism lives", "a food chain"], answer: "C" },
    { number: 13, kind: "Objective", prompt: "In the Lincoln index N = (M × n) ÷ m, n is", options: ["the number marked in the first sample", "the total number caught in the second sample", "the number marked in the second sample", "the total area"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "A density of 20 organisms in an area of 4 m² is", options: ["80 per m²", "24 per m²", "16 per m²", "5 per m²"], answer: "D" },
    { number: 15, kind: "Objective", prompt: "Energy passes from one trophic level to the next at about", options: ["1%", "10%", "50%", "100%"], answer: "B" },
    { number: 16, kind: "Objective", prompt: "Nitrogen-fixing bacteria in legume root nodules are", options: ["Lactobacillus", "Rhizobium", "Saccharomyces", "Plasmodium"], answer: "B" },
    { number: 17, kind: "Objective", prompt: "A pyramid of numbers can be inverted when", options: ["all organisms are the same size", "there are no producers", "a single tree supports many caterpillars", "there is only one consumer"], answer: "C" },
    { number: 18, kind: "Objective", prompt: "Loamy soil is best for most crops because it", options: ["drains very quickly", "is always acidic", "contains no nutrients", "holds water and air and contains humus"], answer: "D" },
    { number: 19, kind: "Objective", prompt: "Biological control of pests uses", options: ["chemicals only", "heat only", "plant hormones only", "natural enemies of the pest"], answer: "D" },
    { number: 20, kind: "Objective", prompt: "Yeast fermenting sugar in the absence of oxygen produces", options: ["oxygen and water", "lactic acid only", "methane only", "ethanol and carbon dioxide"], answer: "D" },
    { number: 21, kind: "Objective", prompt: "Contour ploughing reduces erosion because it", options: ["removes humus", "adds nitrates", "increases evaporation", "slows the run-off of water down a slope"], answer: "D" },
    { number: 22, kind: "Objective", prompt: "Heat above the optimum temperature permanently changes an enzyme's active site. This is called", options: ["denaturation", "fermentation", "emulsification", "transpiration"], answer: "A" },
    { number: 23, kind: "Theory", prompt: "Write the dental formula of a cow, I0/3 C0/1 P3/3 M3/3, and find its total number of teeth.", answer: "Upper half: 0 + 0 + 3 + 3 = 6. Lower half: 3 + 1 + 3 + 3 = 10. Total = 2 × 16 = 32 teeth." },
    { number: 24, kind: "Theory", prompt: "Explain why an enzyme works fastest at its optimum temperature, and what happens to it above that temperature.", answer: "Up to the optimum, higher temperature gives more collisions between enzyme and substrate, so the rate rises. Above the optimum, the enzyme is denatured: its bonds break, its active site changes shape, and the substrate no longer fits. The denaturation is permanent." },
    { number: 25, kind: "Theory", prompt: "In a capture-mark-recapture study, 25 frogs are marked and released. Later, 50 frogs are caught and 5 are marked. Estimate the population using the Lincoln index.", answer: "N = (M × n) ÷ m = (25 × 50) ÷ 5 = 250 frogs." },
    { number: 26, kind: "Theory", prompt: "A producer stores 2000 kJ of energy. Calculate the energy available to a tertiary consumer, using the 10% rule.", answer: "Primary consumer: 2000 × 10% = 200 kJ. Secondary consumer: 200 × 10% = 20 kJ. Tertiary consumer: 20 × 10% = 2 kJ." },
    { number: 27, kind: "Theory", prompt: "Explain the roles of nitrifying bacteria and denitrifying bacteria in the nitrogen cycle.", answer: "Nitrifying bacteria convert ammonia from decaying matter into nitrites and then nitrates, which plants can absorb. Denitrifying bacteria convert nitrates back into nitrogen gas, which returns to the air, so nitrogen is lost from the soil." },
    { number: 28, kind: "Theory", prompt: "Explain why sandy soil and clay soil each need different management, and say which soil is closest to the ideal for crops.", answer: "Sandy soil drains quickly and holds few nutrients, so it needs organic manure and frequent watering. Clay soil holds water and nutrients well but drains poorly and can become waterlogged, so it needs drainage and organic matter to open its structure. Loamy soil, a balance of sand, silt, clay and humus, is closest to the ideal." },
    { number: 29, kind: "Theory", prompt: "Describe how integrated pest management reduces damage to crops while protecting the environment.", answer: "Integrated pest management uses several methods together: resistant crop varieties, crop rotation, biological control with natural enemies, and chemical pesticides only when the pest reaches a level that causes damage. This reduces the harm to non-target organisms and slows the development of pesticide resistance." },
    { number: 30, kind: "Theory", prompt: "Explain why a food web is more stable than a food chain, and give an example of a commensal and a mutualistic relationship.", answer: "In a food web, consumers eat more than one kind of food, so if one population falls, others can switch to alternative food. A single chain depends on each link. A commensal example is barnacles on a whale, which benefit while the whale is unaffected. A mutualistic example is lichen, a fungus and an alga, where both partners benefit." },
  ] as PracticeQuestion[],
};
