import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondBiologyWeek5: Lesson = {
  id: "ss2-second-biology-week-5",
  week: "Week 05",
  title: "Transport in higher plants",
  subtitle: "Explain how roots absorb water and mineral salts, how transpiration pulls water up the xylem, and how sugars are moved through the phloem by translocation.",
  source: "Written by Edify for the SS2 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain how water and mineral salts are absorbed by the root hair cells.",
    "Describe the pathway of water from the root hair to the xylem.",
    "Explain transpiration, name its main site, and list the factors that affect its rate.",
    "Explain how transpiration pull, with cohesion between water molecules, moves water up the xylem.",
    "Describe translocation, and explain the mass flow (pressure flow) hypothesis.",
  ],
  sections: [
    {
      heading: "1. Absorption by root hairs",
      paragraphs: [
        "The roots of a higher plant absorb water and mineral salts from the soil. Each root hair is a long outgrowth of one epidermal cell. Its long, thin shape gives a very large surface area for absorption, and it pushes between soil particles to reach the thin film of water around them.",
        "Water enters the root hair by osmosis. The cell sap is more concentrated than the soil water, so water moves in across the cell membrane. Mineral ions are usually taken in by active transport, which needs energy from respiration, because the concentration of the ions inside the root is often higher than in the soil.",
      ],
    },
    {
      heading: "2. The pathway of water through the root",
      paragraphs: [
        "From the root hair, water moves across the cortex of the root. It can travel through the cell walls, or it can pass from cell to cell through the cytoplasm. At the endodermis, a band of cells has a waterproof strip called the Casparian strip. This forces the water to pass through the cytoplasm of the endodermal cells, where the plant can control which substances pass.",
        "From the endodermis, water enters the xylem vessels in the centre of the root, which carry it up the plant. Xylem is found in the stem and leaves as well.",
      ],
    },
    {
      heading: "3. Transpiration",
      paragraphs: [
        "Transpiration is the loss of water vapour from the aerial parts of a plant. Most of it leaves through the stomata, which are pores in the epidermis of the leaf. Each stoma is bordered by two guard cells. When the guard cells are turgid, the stoma opens, and when they lose turgor, it closes.",
        "The rate of transpiration increases with light, because stomata open in bright light to allow carbon dioxide in for photosynthesis. It increases with a higher temperature, which speeds up evaporation, with lower humidity, because the air holds less water vapour and the gradient is steeper, and with wind, which removes the humid air around the leaf. It falls when the soil is dry, because the roots cannot replace the water lost.",
        "Example: a maize plant on a hot, dry afternoon may lose water faster than its roots can absorb it. The cells lose turgor, and the leaves wilt.",
      ],
      table: {
        caption: "Factors that change the rate of transpiration",
        head: ["Factor", "Effect on the rate", "Reason"],
        rows: [
          ["Light", "Increases", "Stomata open, so more water vapour can leave"],
          ["Temperature", "Increases", "Water evaporates faster in warm air"],
          ["Humidity", "Decreases when high", "The air is already nearly saturated, so the gradient is small"],
          ["Wind", "Increases", "Moist air around the leaf is removed"],
          ["Soil water", "Decreases when low", "The roots cannot replace the water that is lost"],
        ],
      },
    },
    {
      heading: "4. Water movement up the xylem",
      paragraphs: [
        "Water is pulled up the xylem by the transpiration pull. As water evaporates from the leaf cells into the air spaces and out through the stomata, water is drawn from the xylem in the leaf. This creates tension in the water column, and the pull travels down to the roots.",
        "The column does not break because of cohesion. Water molecules are attracted to one another, and they also stick to the walls of the xylem vessels by adhesion. The xylem vessels are dead, hollow tubes with lignified walls. Their lumen is continuous from root to leaf, which makes an unbroken column of water possible.",
      ],
    },
    {
      heading: "5. Translocation in the phloem",
      paragraphs: [
        "Translocation is the movement of sugars, mainly sucrose, and amino acids in the phloem. It moves from a source, which is a region that makes or releases sugar, to a sink, which is a region that uses or stores it. Leaves are usually sources, and roots, growing shoots, flowers, fruits and seeds are often sinks.",
        "The mass flow hypothesis explains this movement. Sugar is loaded actively into the sieve tubes at the source. The water potential inside the sieve tubes falls, so water enters by osmosis from the xylem. This raises the pressure at the source. At the sink, sugar is unloaded, water leaves by osmosis, and the pressure falls. The solution therefore flows from the high-pressure source to the low-pressure sink.",
        "Phloem is made of living sieve tube elements, joined end to end by sieve plates, with companion cells beside them that support their living processes.",
      ],
      points: [
        "Source: leaves, where sugar is made or released.",
        "Sink: roots, fruits, seeds and growing points, where sugar is used or stored.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Root hairs increase the surface area for absorption, and water enters them by osmosis.",
    "Most transpiration leaves the plant through the stomata on the leaves.",
    "The Casparian strip forces water to pass through the cytoplasm of the endodermis.",
    "Xylem vessels are dead and lignified. Phloem sieve tubes are living.",
    "Cohesion keeps the column of water in the xylem unbroken.",
    "Translocation moves sugar from a source to a sink, and it can go up or down the plant.",
  ],
  summary:
    "Root hairs absorb water by osmosis and mineral ions by active transport. Water passes through the root to the xylem, where transpiration pull and cohesion move it up the plant. Transpiration is greatest in bright, warm, dry, windy conditions. Translocation moves sugar in the phloem from sources to sinks, driven by pressure created through osmosis.",
  quick: {
    intro: "Week 5 revision sheet. Absorption, transpiration and transport in the xylem and phloem.",
    blocks: [
      {
        heading: "1. Absorption",
        points: [
          "Root hair: large surface area. Water enters by osmosis. Mineral ions by active transport.",
          "Endodermis: Casparian strip makes water pass through the cytoplasm.",
        ],
      },
      {
        heading: "2. Transpiration and the xylem",
        points: [
          "Transpiration: loss of water vapour, mostly through stomata.",
          "Transpiration pull and cohesion move water up the xylem.",
          "Rate rises with light, temperature and wind; falls with high humidity.",
        ],
        warning: "Stomata open in light, and they close in drought.",
      },
      {
        heading: "3. Phloem",
        points: [
          "Translocation: sucrose and amino acids, from source to sink.",
          "Mass flow: sugar loaded at the source, water enters by osmosis, pressure moves sap to the sink.",
        ],
      },
    ],
    likely: [
      { question: "How does water enter a root hair cell?", answer: "By osmosis, because the cell sap is more concentrated than the soil water." },
      { question: "What is transpiration?", answer: "The loss of water vapour from the aerial parts of a plant, mostly through the stomata." },
      { question: "What holds the water column together in the xylem?", answer: "Cohesion between water molecules, with adhesion to the vessel walls." },
      { question: "What is a sink?", answer: "A region that uses or stores sugar, such as a root, fruit or growing point." },
      { question: "What is the role of companion cells?", answer: "They support the living sieve tube elements beside them." },
      { question: "Why do plants wilt on hot, dry days?", answer: "Water loss by transpiration exceeds the water taken in by the roots." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Water enters a root hair cell mainly by", options: ["active transport", "osmosis", "translocation", "transpiration"], answer: "B", explanation: "Water moves across the cell membrane by osmosis, from the soil water into the more concentrated cell sap." },
    { number: 2, kind: "Objective", prompt: "Mineral ions enter root hair cells against a concentration gradient by", options: ["active transport", "diffusion", "osmosis", "transpiration"], answer: "A", explanation: "Active transport moves ions against a gradient and uses energy from respiration." },
    { number: 3, kind: "Objective", prompt: "The main site of transpiration in a leaf is the", options: ["phloem", "xylem", "root hair", "stomata"], answer: "D", explanation: "Most water vapour leaves the leaf through the stomata, which are pores in the epidermis." },
    { number: 4, kind: "Objective", prompt: "The rate of transpiration increases when the relative humidity of the air is", options: ["high", "low", "unchanged by humidity", "exactly 100 per cent"], answer: "B", explanation: "Dry air holds less water vapour, so the gradient from the leaf to the air is steeper and water is lost faster." },
    { number: 5, kind: "Objective", prompt: "Wind increases transpiration because it", options: ["increases the water in the xylem", "closes the stomata", "lowers the temperature of the leaf", "removes the humid air around the leaf"], answer: "D", explanation: "Moving air carries away the water vapour that collects near the leaf, keeping the gradient steep." },
    { number: 6, kind: "Objective", prompt: "Water moves up the xylem in a continuous column mainly because of", options: ["cohesion between water molecules and the transpiration pull", "gravity alone", "active pumping by the phloem", "the movement of sucrose"], answer: "A", explanation: "Transpiration pulls on the water column, and cohesion between the water molecules keeps the column unbroken." },
    { number: 7, kind: "Objective", prompt: "The tissue that carries sucrose through a plant is the", options: ["xylem", "phloem", "cortex", "epidermis"], answer: "B", explanation: "Sucrose is carried in the phloem, from sources to sinks." },
    { number: 8, kind: "Objective", prompt: "Xylem vessels are", options: ["dead and lignified", "living and full of cytoplasm", "photosynthetic", "able to move"], answer: "A", explanation: "The xylem vessels are dead hollow tubes with lignified walls, which allows them to carry water." },
    { number: 9, kind: "Objective", prompt: "Translocation is the movement of", options: ["water and minerals in the xylem", "carbon dioxide into the leaves", "oxygen through the stomata", "sugars and amino acids in the phloem"], answer: "D", explanation: "Translocation carries sugars and amino acids in the phloem." },
    { number: 10, kind: "Objective", prompt: "Which term describes a region that makes or releases sugar for the plant?", options: ["sink", "stoma", "source", "lenticel"], answer: "C", explanation: "A source is a region that produces or releases sugar, such as a mature leaf." },
    { number: 11, kind: "Objective", prompt: "Which term describes a growing root tip that uses up sugar?", options: ["source", "stoma", "sink", "guard cell"], answer: "C", explanation: "A sink is a region that uses or stores sugar, such as a growing root tip." },
    { number: 12, kind: "Objective", prompt: "The function of the Casparian strip in the endodermis is to", options: ["make the root hair longer", "force water to pass through the cytoplasm of the endodermal cells", "close the stomata", "carry sugar to the leaves"], answer: "B", explanation: "The waterproof strip blocks the walls, so water and minerals must pass through the cell membranes." },
    { number: 13, kind: "Objective", prompt: "Stomata are found mainly in the", options: ["phloem", "root cortex", "epidermis of the leaves", "xylem vessels"], answer: "C", explanation: "Stomata are pores in the epidermis, and most of them are on the leaves, where gas exchange and transpiration take place." },
    { number: 14, kind: "Objective", prompt: "A plant wilts when", options: ["water uptake exceeds water loss", "water loss by transpiration exceeds water uptake by the roots", "the xylem is full of sugar", "the phloem carries too much water"], answer: "B", explanation: "When more water leaves than enters, the cells lose turgor and the plant droops." },
    { number: 15, kind: "Objective", prompt: "The mass flow hypothesis is used to explain movement in the", options: ["xylem", "phloem", "stomata", "root cortex"], answer: "B", explanation: "Mass flow, or pressure flow, explains how sap carrying sugar moves through the phloem." },
    { number: 16, kind: "Theory", prompt: "Describe how a root hair cell absorbs water from the soil, and explain why root hairs increase the rate of absorption.", answer: "Water in the soil has a higher water potential than the cell sap, so water enters the root hair cell by osmosis through the cell membrane. Root hairs are long, thin outgrowths of epidermal cells, and they increase the surface area in contact with the soil water. A larger surface area means more water can enter in a given time." },
    { number: 17, kind: "Theory", prompt: "Explain how transpiration pull moves water up a tall tree.", answer: "Water evaporates from the cells inside the leaf and leaves through the stomata. This lowers the water potential in the leaf, so water is drawn from the xylem vessels there. The pull creates tension in the continuous water column in the xylem, and this tension is passed down to the roots. Cohesion between the water molecules keeps the column together, so water rises to the top of the tree." },
    { number: 18, kind: "Theory", prompt: "Describe the mass flow hypothesis for the movement of sugar from a leaf to a root.", answer: "Sugar is actively loaded into the sieve tubes of the leaf, which is the source. The water potential inside the sieve tubes falls, so water enters from the xylem by osmosis. This raises the pressure at the source. In the root, which is the sink, sugar is removed and used or stored. Water leaves by osmosis and the pressure falls, so the sap flows from the high-pressure leaf to the low-pressure root." },
    { number: 19, kind: "Theory", prompt: "Compare xylem and phloem, using three differences in what they carry, how they are formed and the direction of movement.", answer: "The xylem carries water and dissolved mineral salts, while the phloem carries sugars and amino acids. Xylem vessels are made of dead, lignified cells, but phloem sieve tubes are living cells joined by sieve plates. Xylem moves water upwards from the roots, while phloem can move sugar up or down from a source to a sink." },
    { number: 20, kind: "Theory", prompt: "Explain how increasing the light intensity on a plant affects the rate of transpiration, with reference to the stomata.", answer: "Higher light intensity causes the guard cells to take in water and become turgid, so the stomata open wider. More water vapour then diffuses out of the leaf, and the rate of transpiration increases. Light also drives photosynthesis, which uses carbon dioxide that enters through the open stomata." },
  ] as PracticeQuestion[],
};
