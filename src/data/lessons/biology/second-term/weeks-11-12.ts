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
    { number: 1, kind: "Objective", prompt: "Which plant tissue gives most of the long-term strength to a woody stem?", options: ["phloem sieve tubes that carry dissolved sugars down the stem", "sclerenchyma with lignified walls", "epidermis covering the leaves with a waxy cuticle", "guard cells that open and close the stomata"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "A roundworm moves by pushing against the pressure of fluid in its body. This is an example of a", options: ["hydrostatic skeleton", "endoskeleton of bone and cartilage inside the body", "exoskeleton of chitin that covers the outside", "notochord, a rod of cells that runs along the back"], answer: "A" },
    { number: 3, kind: "Objective", prompt: "A rabbit has a large gap between its front teeth and its cheek teeth. What does this gap suggest about its diet?", options: ["It catches and holds live insects with its front teeth", "It tears flesh from large prey with its canine teeth", "It chews the cud, like a cow with four stomachs", "It eats plant food that must be ground by its cheek teeth"], answer: "D" },
    { number: 4, kind: "Objective", prompt: "A goat has the dental formula I0/3 C0/1 P3/3 M3/3. How many premolars and molars does it have altogether?", options: ["12", "16", "24", "32"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "In which order does food pass through the stomach chambers of a cow?", options: ["abomasum, omasum, reticulum, rumen", "reticulum, rumen, abomasum, omasum", "omasum, abomasum, rumen, reticulum", "rumen, reticulum, omasum, abomasum"], answer: "D" },
    { number: 6, kind: "Objective", prompt: "Which vessel carries absorbed fatty acids and glycerol away from the villi?", options: ["the hepatic portal vein", "the bile duct", "the lacteal", "the gall bladder"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "At what temperature is a human enzyme most likely to be denatured?", options: ["5 °C", "20 °C", "37 °C", "60 °C"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "Maltase is made in the small intestine. Its substrate is", options: ["starch", "maltose", "lactose", "protein"], answer: "B" },
    { number: 9, kind: "Objective", prompt: "Starch digestion begins in the mouth because saliva contains", options: ["pepsin, which digests proteins in the stomach", "lipase, which breaks fats in the pancreas", "salivary amylase", "trypsin, which digests proteins in the duodenum"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "A 3 m² area holds 12 snails. What is the population density?", options: ["36 per m²", "15 per m²", "9 per m²", "4 per m²"], answer: "D" },
    { number: 11, kind: "Objective", prompt: "In a capture–mark–recapture study, 20 animals are marked in the first sample. In the second sample, 40 are caught and 10 of them are marked. What is the estimated population?", options: ["200", "80", "30", "10"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "In the food chain grass → grasshopper → frog → snake, which organism is a secondary consumer?", options: ["grass", "frog", "grasshopper", "snake"], answer: "B" },
    { number: 13, kind: "Objective", prompt: "Mushrooms growing on a fallen log are best described as", options: ["producers making food from sunlight", "decomposers feeding on dead wood", "primary consumers eating living plants", "predators hunting insects in the log"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "A producer stores 4000 kJ. How much energy is passed to a primary consumer, using the 10% rule?", options: ["4 kJ", "40 kJ", "400 kJ", "4000 kJ"], answer: "C" },
    { number: 15, kind: "Objective", prompt: "Lightning converts nitrogen gas in the air into nitrates that fall to the ground with rain. Which natural process is this?", options: ["nitrogen fixation by a natural source", "decomposition of dead plants by fungi", "denitrification in waterlogged soil", "transpiration from the leaves of trees"], answer: "A" },
    { number: 16, kind: "Objective", prompt: "A sample of soil feels gritty and drains very quickly after rain. Which soil is it?", options: ["clay", "loam", "peat", "sand"], answer: "D" },
    { number: 17, kind: "Objective", prompt: "Which practice helps keep a farmer’s topsoil from being washed away by heavy rain on a hillside?", options: ["ploughing straight up and down the slope", "burning off all the vegetation before the rains", "planting cover crops along the contour lines", "removing hedges to make larger fields"], answer: "C" },
    { number: 18, kind: "Objective", prompt: "Which of these is an example of biological control?", options: ["spraying a broad-spectrum insecticide over the whole field", "releasing parasitic wasps that lay their eggs inside caterpillars", "fumigating the stored grain with a strong chemical gas", "ploughing the field deeply to bury the eggs of the pests"], answer: "B" },
    { number: 19, kind: "Objective", prompt: "When silage is made, which condition is needed so that the grass ferments?", options: ["plenty of oxygen", "no oxygen, in an airtight silo", "a very cold freezer", "strong sunlight for several days"], answer: "B" },
    { number: 20, kind: "Objective", prompt: "Why does bread dough rise when it is left in a warm place?", options: ["yeast makes the dough heavier by adding water", "the dough absorbs oxygen from the air and swells", "warmth turns the flour into sugar that expands", "yeast produces carbon dioxide gas that is trapped in the dough"], answer: "D" },
    { number: 21, kind: "Objective", prompt: "Mulching a bare field with dry straw is useful because it", options: ["increases the rate of run-off down the slope", "adds more carbon dioxide to the soil air", "kills the decomposers that live in the topsoil", "reduces water loss from the soil surface and blocks weeds"], answer: "D" },
    { number: 22, kind: "Objective", prompt: "A meadow contains grasses, grasshoppers and frogs. Together, these organisms form a", options: ["population of one species", "group of species that can interbreed", "community of several species", "single habitat for the grasshoppers"], answer: "C" },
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
