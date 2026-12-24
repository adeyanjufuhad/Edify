import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const bio2Week4: Lesson = {
  id: "ss1-second-biology-week-4",
  week: "Week 04",
  title: "Basic ecological concepts I: habitat, population and community",
  subtitle: "Learn the words ecologists use for where organisms live, who they live with, and what role they play, and tell habitat from niche.",
  source: "Written by Edify for the SS1 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define ecology, habitat, population, community, ecosystem and species.",
    "Distinguish between biotic and abiotic factors with examples.",
    "Explain the difference between a habitat and an ecological niche.",
    "Calculate population density from a count and an area.",
  ],
  sections: [
    {
      heading: "1. Ecology and its levels",
      paragraphs: [
        "Ecology is the study of organisms and how they relate to each other and to their environment. A species is a group of organisms that can breed to produce fertile offspring. A population is all the organisms of one species living in one place at one time. A community is all the populations of different species living in the same area. An ecosystem is the community together with its non-living, or abiotic, surroundings. The levels fit inside each other: populations form communities, and communities with their environment form ecosystems.",
      ],
      points: [
        "Species: can interbreed to produce fertile young.",
        "Population: one species in one area.",
        "Community: all the populations in one area.",
        "Ecosystem: the community plus its abiotic environment.",
      ],
    },
    {
      heading: "2. Habitat, niche and factors",
      paragraphs: [
        "A habitat is the place where an organism lives, such as a pond, a tree trunk or a desert. A niche is the organism's role in its ecosystem: what it eats, when and how it feeds, and how it interacts with other organisms. Two species can share a habitat but have different niches.",
        "Biotic factors are living things that affect an organism, such as predators, competitors, parasites and pathogens. Abiotic factors are non-living things, such as light intensity, temperature, rainfall, soil moisture and soil pH. A cactus in a desert is limited by abiotic factors such as water and temperature, as well as biotic factors such as grazing animals.",
      ],
      points: [
        "Habitat: where it lives.",
        "Niche: its role and how it feeds.",
        "Biotic: living factors. Abiotic: non-living factors.",
      ],
    },
    {
      heading: "3. Population density",
      paragraphs: [
        "Population density is the number of individuals per unit area. It is found by dividing the number of organisms counted by the area sampled. Example: 150 rats are counted in an area of 3 hectares. The density is 150 ÷ 3 = 50 rats per hectare.",
      ],
    },
    {
      heading: "4. Worked example: a pond",
      paragraphs: [
        "Take a small pond as an example. All the frogs in the pond are one population, because they are one species living in one place. The frogs, the snails, the water lilies and the fish together form a community. The pond water, its temperature, the light that reaches the surface and the mud at the bottom form the abiotic part of the ecosystem. The community and the abiotic part together make the ecosystem.",
        "The niche of a dragonfly nymph is different from the niche of a tadpole, even though both live in the same pond. The nymph is a predator that eats small insects and tadpoles, while the tadpole grazes on algae. Because their niches differ, the two can share the pond without competing directly for the same food.",
      ],
      points: [
        "Population: all the frogs of one species.",
        "Community: every population in the pond.",
        "Ecosystem: the community plus the water, light and mud.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A species is a group that can interbreed and produce fertile offspring.",
    "A habitat is where an organism lives; a niche is its role.",
    "Light, temperature and soil pH are abiotic factors.",
    "Predators and competitors are biotic factors.",
    "Population density is individuals divided by area.",
  ],
  summary:
    "Organisms of one species in one place form a population; all populations in an area form a community; the community plus its abiotic environment is an ecosystem. A habitat is where an organism lives, and its niche is its role. Biotic factors are living and abiotic factors are non-living. Density is the number of individuals per unit area.",
  quick: {
    intro: "Week 4 revision sheet. Ecology words.",
    blocks: [
      {
        heading: "1. Levels",
        points: [
          "Species, population, community, ecosystem.",
        ],
      },
      {
        heading: "2. Habitat and niche",
        points: [
          "Habitat: where. Niche: role and feeding.",
        ],
        warning: "Habitat is a place; niche is a role.",
      },
      {
        heading: "3. Factors and density",
        points: [
          "Biotic: living. Abiotic: non-living.",
          "Density = number ÷ area.",
        ],
      },
    ],
    likely: [
      { question: "What is a population?", answer: "All the organisms of one species living in one place at one time." },
      { question: "What is the difference between a habitat and a niche?", answer: "A habitat is where an organism lives; a niche is its role in the ecosystem." },
      { question: "Name one abiotic factor.", answer: "For example, light intensity, temperature, rainfall or soil pH." },
      { question: "What is population density?", answer: "The number of individuals per unit area." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Ecology is the study of", options: ["cells, tissues and the organs they make up", "rocks, minerals and the soil layers beneath them", "fossils and the rocks that contain them", "organisms and how they relate to their environment"], answer: "D" },
    { number: 2, kind: "Objective", prompt: "A habitat is", options: ["the feeding position of an organism", "the place where an organism lives", "a group of different species", "all the organisms in an area"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "A population is", options: ["all the organisms of different species in an area", "all plants in an ecosystem", "a group of organisms of one species in one place at one time", "the non-living part of an environment"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "A community is", options: ["all the populations of different species in one area", "one species living in one habitat", "the ocean and all the living things in it", "a food chain that shows who eats whom"], answer: "A" },
    { number: 5, kind: "Objective", prompt: "An ecosystem consists of", options: ["the living organisms of one habitat, such as plants and animals", "water, soil and air, without any living things", "the community together with its abiotic environment", "the producers that trap energy from the sun"], answer: "C" },
    { number: 6, kind: "Objective", prompt: "Biotic factors include", options: ["temperature and the amount of light received", "rainfall and the humidity of the air", "soil pH and the mineral content of the soil", "predators, parasites and competitors for food"], answer: "D" },
    { number: 7, kind: "Objective", prompt: "An abiotic factor is", options: ["light intensity and the length of the day", "predation by carnivores on the herbivores", "disease caused by bacteria and viruses", "competition for food between two species"], answer: "A" },
    { number: 8, kind: "Objective", prompt: "The ecological niche of an organism is", options: ["its address on the map of the habitat", "the largest population of its species in the habitat", "its role in the ecosystem, including how and when it feeds", "the place where it sleeps and rests"], answer: "C" },
    { number: 9, kind: "Objective", prompt: "Population density is", options: ["the number of species", "the mass of a population", "the number of individuals per unit area", "the average age of a population"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "A species is a group of organisms that", options: ["live in the same habitat and share a home", "can interbreed to produce fertile offspring", "eat the same food from the same source", "have the same size and body shape"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Soil moisture is an example of a", options: ["abiotic factor", "biotic factor", "population", "community"], answer: "A" },
    { number: 12, kind: "Objective", prompt: "The organisms that live in one pond, all taken together, form a", options: ["population of one species", "habitat only", "niche", "community"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "A density of 20 organisms in an area of 4 m² is", options: ["5 per m²", "16 per m²", "24 per m²", "80 per m²"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Which of these contains all the others?", options: ["population", "ecosystem", "community", "species"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "Two species can share a habitat but still have different", options: ["species names", "population sizes only", "abiotic factors", "niches"], answer: "D" },
    { number: 16, kind: "Theory", prompt: "Explain the difference between a habitat and a niche, using a frog in a pond as your example.", answer: "The habitat is the place where the frog lives, which is the pond and its edges. The niche is the frog's role: it eats insects and other small animals, it hunts at a particular time, and it is itself food for birds and snakes. Two species can share the pond but have different niches." },
    { number: 17, kind: "Theory", prompt: "Explain the difference between a population and a community, using a pond as your example.", answer: "A population is all the frogs of one species in the pond at one time. A community is all the populations in the pond together, including frogs, fish, insects, plants and bacteria." },
    { number: 18, kind: "Theory", prompt: "In a survey, 150 rats are counted in an area of 3 hectares. Calculate the population density.", answer: "Population density = number ÷ area = 150 ÷ 3 = 50 rats per hectare." },
    { number: 19, kind: "Theory", prompt: "Name two abiotic factors that limit where a cactus can grow, and explain how each one affects it.", answer: "Water availability: cacti grow where rain is rare, and a shortage of water limits growth and survival. Temperature: high daytime temperatures and cold nights can damage tissues and affect the rate of enzyme-controlled processes." },
    { number: 20, kind: "Theory", prompt: "Explain why an ecosystem needs both biotic and abiotic components.", answer: "The abiotic components, such as light, water, temperature and soil, provide the conditions and resources for life. The biotic components, such as producers, consumers and decomposers, use those resources and move energy and nutrients through the ecosystem. Without the abiotic components the living things cannot survive, and without the biotic components the nutrients are not cycled." },
  ] as PracticeQuestion[],
};
