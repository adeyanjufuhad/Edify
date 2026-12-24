import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const bio2Week5: Lesson = {
  id: "ss1-second-biology-week-5",
  week: "Week 05",
  title: "Basic ecological concepts II: ecological interactions",
  subtitle: "Study how organisms affect each other through predation, competition, symbiosis and feeding, and how food chains and food webs show those links.",
  source: "Written by Edify for the SS1 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define predation, competition, parasitism, commensalism and mutualism, with examples.",
    "Distinguish between intraspecific and interspecific competition.",
    "Classify organisms as producers, consumers and decomposers, and give their trophic levels.",
    "Draw food chains and food webs, and explain why webs are more stable.",
  ],
  sections: [
    {
      heading: "1. Interactions between organisms",
      paragraphs: [
        "Predation is one organism killing and eating another. Competition is two or more organisms needing the same limited resource, such as food, water, light or space. Intraspecific competition is between members of the same species, and interspecific competition is between different species. When two species compete for the same resource, one may be pushed out of the area.",
        "Symbiosis is a close relationship between two species. In mutualism both species benefit, as in lichen, which is a fungus and an alga living together. In commensalism one species benefits and the other is unaffected, as with barnacles that attach to a whale and are carried to new feeding grounds. In parasitism the parasite benefits and the host is harmed, as with a tapeworm in the gut of a human.",
      ],
      points: [
        "Predation: one kills and eats the other.",
        "Mutualism: both benefit. Commensalism: one benefits, one unaffected.",
        "Parasitism: one benefits, the host is harmed.",
      ],
    },
    {
      heading: "2. Food chains, food webs and trophic levels",
      paragraphs: [
        "Producers make their own food by photosynthesis, and they form the first trophic level. Primary consumers eat producers, and they are herbivores. Secondary consumers eat primary consumers, and tertiary consumers eat secondary consumers. An omnivore eats both plants and animals. Decomposers, such as fungi and bacteria, break down dead matter and return nutrients to the soil.",
        "In a food chain, the arrow points from the organism that is eaten to the organism that eats it. A food web links many food chains together, and it is more stable than a single chain: if one population falls, the consumers can switch to other food.",
      ],
      points: [
        "Producers: make their own food.",
        "Consumers: eat other organisms. Omnivores eat both plants and animals.",
        "Arrows point from the food to the eater.",
      ],
    },
    {
      heading: "3. Competition in detail",
      paragraphs: [
        "Competition becomes more intense when a resource is in short supply. Plants in a crowded forest compete for light, so tall trees shade the seedlings underneath and many of them die. Lions and hyenas compete for the same prey on the savanna, and each may steal a kill from the other.",
        "Two species that need exactly the same resources in the same place cannot usually live together for long. One species tends to outcompete the other and the weaker one dies out or moves away. In practice, species often avoid this by using slightly different food, times of day or parts of the habitat.",
      ],
      points: [
        "Competition happens when a resource is limited.",
        "Two species with identical needs rarely coexist for long.",
      ],
    },
    {
      heading: "4. Predators and prey over time",
      paragraphs: [
        "Predator and prey numbers often rise and fall together in a cycle. When prey is plentiful, predators eat well, survive and breed, so the predator population grows. The growing predator population then eats more prey, so the prey population falls. With less food, predators starve or breed less, and their numbers fall, which lets the prey recover.",
        "The lynx and the snowshoe hare in Canada show this pattern clearly. Hare numbers peak, then lynx numbers peak a little later, because the lynx population depends on the hares that were eaten the year before. This time lag is a useful feature to remember.",
      ],
      warning: "Predator numbers follow prey numbers with a time lag. They do not rise at the same moment.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Lichen is a mutualistic partnership between a fungus and an alga.",
    "A tapeworm in a human gut is a parasite.",
    "Barnacles on whales are commensals.",
    "Food web arrows point from the food to the eater.",
    "Food webs are more stable than food chains.",
  ],
  summary:
    "Predation, competition and symbiosis link organisms. Mutualism benefits both partners, commensalism benefits one, and parasitism harms the host. Producers, consumers and decomposers form trophic levels in food chains and food webs, where each arrow points from the food to the eater.",
  quick: {
    intro: "Week 5 revision sheet. Ecological interactions.",
    blocks: [
      {
        heading: "1. Interactions",
        points: [
          "Predation: eat. Competition: same resource. Intraspecific: same species.",
          "Mutualism: both gain. Commensalism: one gains. Parasitism: host loses.",
        ],
      },
      {
        heading: "2. Feeding",
        points: [
          "Producers, primary consumers, secondary consumers; omnivores eat both.",
          "Arrows point from food to eater.",
        ],
        warning: "A barnacle on a whale is commensal, not mutualistic.",
      },
    ],
    likely: [
      { question: "What is mutualism?", answer: "A relationship in which both species benefit." },
      { question: "Which organism is a producer?", answer: "Any green plant, which makes its own food by photosynthesis." },
      { question: "What is intraspecific competition?", answer: "Competition between members of the same species." },
      { question: "Why is a food web more stable than a food chain?", answer: "Consumers can switch to other food if one population falls." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Predation is", options: ["one organism killing and eating another", "one organism living on another without killing it", "two species competing for food", "two species sharing a habitat"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "A mutualistic relationship is one in which", options: ["both benefit", "one benefits and the other is harmed", "neither benefits", "one benefits and the other is unaffected"], answer: "A" },
    { number: 3, kind: "Objective", prompt: "Commensalism is a relationship in which", options: ["both species benefit", "one is harmed and the other is unaffected", "one benefits and the other is unaffected", "both are harmed"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "A tapeworm living in the gut of a human is an example of", options: ["mutualism", "commensalism", "parasitism", "predation"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "A lichen is a mutualistic association between", options: ["a fungus and an alga", "two animals", "a bacterium and a virus", "a plant and an insect"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Competition between two different species for the same limited resource is called", options: ["intraspecific competition", "mutualism", "interspecific competition", "commensalism"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "Intraspecific competition occurs between", options: ["two different species", "members of the same species", "plants and animals", "predators and their prey"], answer: "B" },
    { number: 8, kind: "Objective", prompt: "In a food chain, the arrow points from", options: ["the top predator down to the grass at the base", "the organism that is eaten to the organism that eats it", "the producer towards the decomposer that breaks it down", "the decomposer back to the dead organism it came from"], answer: "B" },
    { number: 9, kind: "Objective", prompt: "A consumer that eats both plants and animals is called a", options: ["herbivore", "omnivore", "carnivore", "decomposer"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "Organisms that make their own food are called", options: ["consumers", "decomposers", "parasites", "producers"], answer: "D" },
    { number: 11, kind: "Objective", prompt: "A food web differs from a food chain because a food web", options: ["has one straight path from the producer to the top predator", "has no producers, so energy comes from the consumers", "includes animals but leaves out the plants", "shows many interconnected feeding relationships"], answer: "D" },
    { number: 12, kind: "Objective", prompt: "A primary consumer is in trophic level", options: ["1", "2", "3", "4"], answer: "B" },
    { number: 13, kind: "Objective", prompt: "Decomposers mainly", options: ["break down dead matter and release nutrients", "make food by photosynthesis in their leaves", "eat living animals and plants in the habitat", "store water in their tissues for the dry season"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "An oxpecker bird that feeds on ticks on a buffalo, with both benefiting, is an example of", options: ["parasitism", "competition", "mutualism", "predation"], answer: "C" },
    { number: 15, kind: "Objective", prompt: "Which is an example of predation?", options: ["a leech feeding on blood from a host and staying attached", "a lion killing a zebra", "a barnacle attached to a whale", "two plants sharing the same light"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "Distinguish between parasitism and predation.", answer: "In predation, the predator kills its prey and eats it, usually quickly. In parasitism, the parasite lives on or in the host, benefits from it, and usually does not kill it straight away. Both involve one organism gaining at the expense of another." },
    { number: 17, kind: "Theory", prompt: "Explain how interspecific competition can cause one species to disappear from an area.", answer: "When two species need the same limited resource, the one better adapted to obtain it reproduces more and takes more of the resource. The other species gets less, its population falls, and it may be lost from the area. This is called competitive exclusion." },
    { number: 18, kind: "Theory", prompt: "Draw a food chain with four organisms, and label each organism with its trophic level.", answer: "Grass → grasshopper → frog → snake. Grass is a producer (level 1). The grasshopper is a primary consumer (level 2). The frog is a secondary consumer (level 3). The snake is a tertiary consumer (level 4)." },
    { number: 19, kind: "Theory", prompt: "Explain why a food web is more stable than a single food chain.", answer: "In a food web, most consumers eat more than one kind of food. If one population falls, its predators can feed on other organisms, and the other consumers are less affected. A single chain depends on one link at each step, so a fall in one population can affect the whole chain." },
    { number: 20, kind: "Theory", prompt: "Give an example of commensalism, and explain why it is not mutualism.", answer: "Barnacles attach to the skin of a whale. The barnacles gain a place to live and access to food in the water, while the whale is not harmed or helped. Mutualism requires both species to benefit, so this relationship is commensalism." },
  ] as PracticeQuestion[],
};
