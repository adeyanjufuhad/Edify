import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const bio2Week9: Lesson = {
  id: "ss1-second-biology-week-9",
  week: "Week 09",
  title: "Relevance of Biology to agriculture I: crops and soil",
  subtitle: "Learn what makes soil good for crops, how farmers keep it fertile and stop it washing away, and how plant breeding raises yields.",
  source: "Written by Edify for the SS1 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Compare sandy, clay and loamy soils and state which suits most crops.",
    "Explain how humus, manure, legumes and crop rotation keep soil fertile.",
    "Describe methods that reduce soil erosion and water loss.",
    "Explain plant breeding and irrigation as aids to crop production.",
  ],
  sections: [
    {
      heading: "1. Soil types and their properties",
      paragraphs: [
        "Sandy soil has large particles. It drains quickly and holds little water and few nutrients. Clay soil has very small particles. It holds water and nutrients well, but drains poorly and can become waterlogged, which leaves little air for roots. Loamy soil is a mixture of sand, silt and clay, with humus. It holds water and air well and drains reasonably, so it is the best soil for most crops.",
      ],
      points: [
        "Sand: drains fast; low in water and nutrients.",
        "Clay: holds water and nutrients; drains poorly.",
        "Loam: a balanced mixture with humus; best for most crops.",
      ],
    },
    {
      heading: "2. Keeping soil fertile",
      paragraphs: [
        "Humus is decayed organic matter. It improves soil structure, holds water, and releases nutrients slowly as it decays. Compost and manure add humus and nutrients. Legumes such as beans and groundnuts have root nodules with Rhizobium bacteria, which fix nitrogen into the soil. Crop rotation, in which different crops are grown in turn, helps because each crop takes different nutrients and different pests and diseases build up less. Chemical fertilisers supply nitrates, but they do not add humus, and excess nitrate can run into rivers and cause eutrophication.",
      ],
      points: [
        "Humus: improves structure and holds water.",
        "Legumes and Rhizobium: fix nitrogen.",
        "Crop rotation: reduces nutrient loss and disease.",
      ],
    },
    {
      heading: "3. Erosion, water and breeding",
      paragraphs: [
        "Soil erosion is the washing or blowing away of topsoil. Contour ploughing, which follows the shape of a slope, reduces run-off. Mulching covers the soil, which reduces water loss by evaporation and blocks light for weeds. Irrigation supplies water to crops in dry conditions. Plant breeding selects plants with useful features, such as high yield or disease resistance, and crosses them to produce better crops. Hybrid maize is a cross between two inbred lines, and it often gives high yields.",
      ],
    },
    {
      heading: "4. Fertiliser and the three main nutrients",
      paragraphs: [
        "Plants need nitrogen, phosphorus and potassium in large amounts. Nitrogen promotes healthy leafy growth and makes the chlorophyll that plants need for photosynthesis. Phosphorus helps roots develop and supports flowering and fruiting. Potassium helps the plant resist disease and keeps the fruit firm and well formed.",
        "A farmer who grows maize every season takes nitrogen and phosphorus out of the soil with each harvest. Adding a fertiliser, or planting a legume such as cowpea that fixes nitrogen, puts these nutrients back. Without this, the yield falls year after year.",
      ],
      points: [
        "Nitrogen: leafy growth and chlorophyll.",
        "Phosphorus: roots, flowers and fruit.",
        "Potassium: disease resistance and firm fruit.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Loamy soil is a mixture of sand, silt and clay with humus, and it suits most crops.",
    "Clay soil can become waterlogged, which leaves little air for roots.",
    "Humus releases nutrients slowly as it decays.",
    "Legumes fix nitrogen through Rhizobium in their root nodules.",
    "Contour ploughing reduces run-off on slopes.",
  ],
  summary:
    "Loamy soil is best for most crops because it holds water and air and contains humus. Humus, manure, legumes and crop rotation keep soil fertile. Contour ploughing and mulching reduce erosion and water loss, irrigation supplies water, and plant breeding produces higher-yielding and disease-resistant crops.",
  quick: {
    intro: "Week 9 revision sheet. Crops and soil.",
    blocks: [
      {
        heading: "1. Soils",
        points: [
          "Sand drains fast. Clay holds water but waterlogs. Loam suits most crops.",
        ],
      },
      {
        heading: "2. Fertility",
        points: [
          "Humus: slow nutrient release. Legumes: nitrogen fixation. Rotation.",
        ],
        warning: "Chemical fertiliser adds nitrates but not humus.",
      },
      {
        heading: "3. Conservation and breeding",
        points: [
          "Contour ploughing and mulching; irrigation; plant breeding; hybrid maize.",
        ],
      },
    ],
    likely: [
      { question: "Which soil is best for most crops?", answer: "Loamy soil." },
      { question: "Why does clay soil drain poorly?", answer: "Its very small particles pack tightly, so water cannot drain through, and the soil can become waterlogged." },
      { question: "How do legumes improve soil fertility?", answer: "Rhizobium bacteria in their root nodules fix nitrogen into the soil." },
      { question: "What is the purpose of crop rotation?", answer: "To reduce the loss of nutrients and the build-up of pests and diseases." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A soil that holds water well but drains poorly is", options: ["sand", "gravel", "humus", "clay"], answer: "D" },
    { number: 2, kind: "Objective", prompt: "Loamy soil is good for crops because it", options: ["has few nutrients, so farmers must add a lot of fertiliser", "is always acidic and cannot support most plant roots", "is always dry, so crops need water every single day", "mixes sand, silt and clay with humus, holding water and air"], answer: "D" },
    { number: 3, kind: "Objective", prompt: "Humus is", options: ["the mineral particles that give soil its colour", "a type of rock that breaks down into fine soil", "decayed organic matter that improves soil structure and fertility", "a metal fertiliser added to the soil in powder form"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Legumes improve soil fertility because their root nodules contain", options: ["fungi that fix carbon from the air into the soil", "Rhizobium bacteria that fix nitrogen into the soil", "algae that produce oxygen in the root zone", "viruses that kill the pests attacking the roots"], answer: "B" },
    { number: 5, kind: "Objective", prompt: "Crop rotation helps by", options: ["using the same nutrients in the soil every season", "increasing the acidity of the soil every season", "killing the decomposers that live in the soil", "reducing nutrient loss and disease build-up by changing crops"], answer: "D" },
    { number: 6, kind: "Objective", prompt: "Mulching helps by", options: ["increasing evaporation", "removing humus", "killing nitrogen-fixing bacteria", "reducing water loss and weed growth"], answer: "D" },
    { number: 7, kind: "Objective", prompt: "Nitrate fertilisers supply", options: ["oxygen only", "nitrogen for plant growth", "carbon dioxide only", "water"], answer: "B" },
    { number: 8, kind: "Objective", prompt: "Excess nitrate fertiliser that runs into rivers can cause", options: ["soil to become loamy", "more root nodules", "photosynthesis to stop", "eutrophication of the water"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Compost improves soil by", options: ["making it sandy so that water drains more quickly", "killing the bacteria that break down the organic matter", "removing the water that the soil holds for the roots", "adding humus and nutrients slowly as it decays"], answer: "D" },
    { number: 10, kind: "Objective", prompt: "The pH of soil for most crops is best around", options: ["2", "10", "6 to 7", "12"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "Soil erosion is", options: ["the washing or blowing away of topsoil", "the building up of new soil layers on a hillside", "the formation of humus from dead leaves on the ground", "the conversion of nitrogen gas into nitrates in soil"], answer: "A" },
    { number: 12, kind: "Objective", prompt: "Which method reduces erosion on a slope?", options: ["ploughing straight up and down the slope each season", "removing all vegetation from the slope to make it bare", "burning all the weeds and grass on the slope", "contour ploughing and planting cover crops"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Plant breeding aims to", options: ["remove all genetic variation so every plant is the same", "create plants that have no roots and grow in water", "produce crops with features such as high yield and disease resistance", "stop pollination so that the crop cannot set seed"], answer: "C" },
    { number: 14, kind: "Objective", prompt: "Hybrid maize is", options: ["a wild grass that grows naturally along river banks", "a fungus that lives on the leaves of cereal crops", "a fertiliser made from maize stalks and husks", "a cross between two inbred lines, often giving high yields"], answer: "D" },
    { number: 15, kind: "Objective", prompt: "Irrigation is", options: ["the drainage of excess water out of waterlogged soil", "the supply of water to crops in dry conditions", "the removal of humus from the topsoil of a field", "the planting of trees along the edge of a farm"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "Explain why a farmer who grows maize should include a legume such as beans in a crop rotation.", answer: "Maize takes a lot of nitrogen from the soil. A legume such as beans has Rhizobium in its root nodules, which fix nitrogen gas into the soil. Growing beans after maize puts nitrogen back into the soil, so the next crop grows better, and the rotation also breaks the cycle of pests that attack maize." },
    { number: 17, kind: "Theory", prompt: "Describe three differences between sandy soil and clay soil.", answer: "Sandy soil has large particles and clay has very small particles. Sandy soil drains quickly and clay drains slowly. Sandy soil holds little water and few nutrients, while clay holds water and nutrients well, and can become waterlogged." },
    { number: 18, kind: "Theory", prompt: "Explain how a farmer can find the pH of a soil and why the pH matters.", answer: "A sample of soil is mixed with distilled water and filtered. A universal indicator is added to the liquid, and the colour is compared with a pH chart, or a pH meter is placed in the mixture. The pH matters because it affects which nutrients are available to plant roots. Most crops grow best between about pH 6 and 7." },
    { number: 19, kind: "Theory", prompt: "Explain why compost is better than chemical fertiliser for long-term soil health.", answer: "Compost adds humus, which improves the structure of the soil, helps it hold water and air, and releases nutrients slowly. Chemical fertiliser supplies nutrients quickly but adds no humus, and excess can be washed into water and cause pollution. Compost therefore keeps the soil healthy over many seasons." },
    { number: 20, kind: "Theory", prompt: "Name two methods of soil conservation and explain how each works.", answer: "Contour ploughing: ploughing across the slope, following its contours, slows run-off and reduces erosion. Mulching: covering the soil with dead plant material reduces water loss by evaporation, protects the soil from the impact of rain, and blocks light for weeds." },
  ] as PracticeQuestion[],
};
