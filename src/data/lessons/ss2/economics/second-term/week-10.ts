import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEconomicsWeek10: Lesson = {
  id: "ss2-second-economics-week-10",
  week: "Week 10",
  title: "Industries in Nigeria: plants, firms, industries and industrialisation",
  subtitle: "Define a plant, firm, industry and industrial estate, identify the types of industry, and examine how industrialisation can be pursued and how it links to agriculture.",
  source: "Written by Edify for the SS2 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Distinguish between a plant, a firm, an industry and an industrial estate.",
    "Identify the main types of industry and give an example of each.",
    "Explain what industrialisation means and why it matters.",
    "Describe strategies for industrialisation and the problems that slow it in Nigeria.",
    "Explain how agricultural and industrial development are linked.",
  ],
  sections: [
    {
      heading: "1. Plant, firm, industry and industrial estate",
      paragraphs: [
        "A plant is a single production unit at one site, such as one flour mill in one town. A firm is a business organisation that may own one or more plants. A firm with three flour mills in three towns is one firm with three plants. An industry is the group of firms that produce the same or closely related goods, so all the flour millers in the country together form the flour-milling industry.",
        "A factory is the building, with its machines and workers, where goods are made. An industrial estate is an area of land set aside by government or a private developer, with roads, electricity, water and other services provided, so that many small and medium firms can set up together at lower cost.",
      ],
    },
    {
      heading: "2. Types of industry",
      paragraphs: [
        "Industries are grouped by what they do. Extractive industries take raw materials from the earth or sea, such as mining of solid minerals and drilling for crude oil. Manufacturing industries change raw materials into finished or semi-finished goods. Agro-allied industries process farm produce, and construction industries build roads, houses and other structures. Service industries provide services such as banking, transport and education, rather than goods.",
      ],
      table: {
        caption: "Types of industry with examples",
        head: ["Type", "What it does", "Example"],
        rows: [
          ["Extractive", "Takes raw materials from the earth or sea", "Mining of solid minerals; crude oil extraction"],
          ["Manufacturing", "Changes raw materials into finished or semi-finished goods", "Making cement, soap or textiles"],
          ["Agro-allied", "Processes farm produce", "Turning cassava into garri; milling maize"],
          ["Construction", "Builds roads, houses and other structures", "Building a bridge or a school block"],
          ["Service", "Provides services rather than goods", "Banking, transport, education"],
        ],
      },
    },
    {
      heading: "3. Industrialisation",
      paragraphs: [
        "Industrialisation is the process of building up manufacturing and related industries in an economy. It matters because it creates jobs, adds value to raw materials before they are exported, earns foreign exchange from exports, reduces dependence on imported goods, and spreads technical skills through the workforce.",
        "Several problems slow industrialisation. Unreliable electricity raises the cost of production. Poor roads and ports increase the cost of moving goods. Finance may be hard to get and expensive for new firms, and skills may not match the needs of industry. Where government policy changes often, investors become cautious. A solution to each problem is a practical step, such as building reliable power sources, improving transport, expanding credit for small firms and linking training to industry needs.",
      ],
    },
    {
      heading: "4. Strategies for industrialisation",
      paragraphs: [
        "Import substitution is the strategy of producing at home the goods that the country would otherwise import, such as producing cooking oil or textiles locally. Export promotion is the strategy of encouraging producers to sell goods abroad, through incentives, better quality control and access to foreign markets.",
        "Other strategies include setting up industrial estates with ready services, giving tax reliefs or other incentives to firms that invest in priority industries, providing development finance through banks, and encouraging the transfer of technology from abroad. In practice, governments combine several of these strategies, because each one addresses a different problem.",
      ],
    },
    {
      heading: "5. The link between agriculture and industry",
      paragraphs: [
        "Agriculture and industry depend on each other. Agriculture supplies raw materials to industry, such as cassava for garri processing, cotton for textiles and palm fruit for oil extraction. It supplies food to the workers in industrial towns. Industry, in turn, supplies inputs to farmers, such as fertiliser, tools, machines and packaging.",
        "Agriculture also earns foreign exchange through exports of farm produce, which can be used to import machines for industry. Workers who leave farms for factories release labour for industry, and a surplus from farming can provide savings for investment in industry. When agriculture is weak, industry has fewer raw materials, and when industry is weak, farmers have fewer inputs and markets for their goods.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A plant is one production unit at one site, while a firm may own several plants.",
    "An industry is the whole group of firms producing the same or closely related goods.",
    "An industrial estate is a planned area with roads, electricity and water set aside for industries.",
    "Import substitution means producing at home what would otherwise be imported.",
    "Agriculture supplies raw materials to industry, and industry supplies inputs to agriculture.",
    "Unreliable electricity and poor transport are common obstacles to industrialisation.",
  ],
  summary:
    "A plant is a single production unit, a firm may own several plants, and an industry is the group of firms making similar goods. Industries are classed as extractive, manufacturing, agro-allied, construction and service. Industrialisation builds up manufacturing, using strategies such as import substitution, export promotion and industrial estates, but it is slowed by weak power, poor transport and limited finance. Agriculture and industry are linked through raw materials, inputs, markets and foreign exchange.",
  quick: {
    intro: "Week 10 revision sheet. Plants, firms, industries, types of industry, industrialisation and agriculture.",
    blocks: [
      {
        heading: "1. Definitions",
        points: [
          "Plant: one production unit at one site.",
          "Firm: a business that may own one or more plants.",
          "Industry: the group of firms making the same or closely related goods.",
          "Industrial estate: a planned area with services for industries.",
        ],
      },
      {
        heading: "2. Types and strategies",
        points: [
          "Extractive, manufacturing, agro-allied, construction, service.",
          "Import substitution: make at home what was imported.",
          "Export promotion: encourage sales abroad.",
        ],
      },
      {
        heading: "3. Agriculture and industry",
        points: [
          "Agriculture supplies raw materials and food; industry supplies inputs and machines.",
        ],
        warning: "A firm can have several plants, but a plant is always at one site.",
      },
    ],
    likely: [
      { question: "What is a plant?", answer: "A single production unit at one site." },
      { question: "What is an industry?", answer: "The group of firms producing the same or closely related goods." },
      { question: "What is an industrial estate?", answer: "A planned area of land set aside for industries, with services such as roads, electricity and water." },
      { question: "What is import substitution?", answer: "Producing at home goods that would otherwise be imported." },
      { question: "Give one example of agro-allied industry.", answer: "Processing cassava into garri." },
      { question: "How does agriculture help industry?", answer: "It supplies raw materials and food, and earns foreign exchange." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A plant is best described as", options: ["a business organisation that owns several factories", "a single production unit at one site", "a group of firms making similar goods", "an area of land set aside for industry"], answer: "B", explanation: "A plant is one production unit at one location." },
    { number: 2, kind: "Objective", prompt: "A firm is", options: ["a single machine used in a factory production line", "all the firms that operate together within one industry", "a business organisation that may own one or more plants", "a government agency that regulates prices and trade"], answer: "C", explanation: "A firm is the business that owns and runs one or more plants." },
    { number: 3, kind: "Objective", prompt: "An industry is", options: ["a group of firms producing the same or closely related goods", "one factory that produces a single product only", "a single worker’s job in one particular trade", "a bank that lends money to firms and households"], answer: "A", explanation: "An industry is made up of all the firms that produce the same or closely related goods." },
    { number: 4, kind: "Objective", prompt: "An industrial estate is", options: ["a farm where crops are grown for sale in urban markets", "a market place where manufactured goods are sold to buyers", "a planned area with infrastructure set aside for industries", "a school that trains engineers and technicians for industry"], answer: "C", explanation: "An industrial estate provides land with roads, electricity and water for firms to set up together." },
    { number: 5, kind: "Objective", prompt: "Extractive industries are those that", options: ["process farm produce into food and drink only", "take raw materials from the earth or sea", "build houses, roads and other structures on land", "provide banking, insurance and other financial services"], answer: "B", explanation: "Extractive industries take raw materials out of the earth or sea, such as minerals and crude oil." },
    { number: 6, kind: "Objective", prompt: "Agro-allied industry is best described as", options: ["the supply of electricity", "the mining of solid minerals", "the building of roads", "the processing of farm produce"], answer: "D", explanation: "Agro-allied industries process produce from farms, such as cassava, palm fruit and maize." },
    { number: 7, kind: "Objective", prompt: "Industrialisation means", options: ["the sale of farm produce to other countries in large quantities", "the building up of manufacturing and related industries in an economy", "the closing of factories in order to cut production costs and jobs", "the movement of workers from factories back into farming areas"], answer: "B", explanation: "Industrialisation is the growth of manufacturing and related industry in an economy." },
    { number: 8, kind: "Objective", prompt: "Import substitution is a strategy in which a country", options: ["produces locally goods it would otherwise import", "sells all of its goods to other countries and imports nothing", "stops producing any goods and relies on the imports it receives", "imports only luxury goods and produces all its essentials"], answer: "A", explanation: "Import substitution replaces imported goods with goods made at home." },
    { number: 9, kind: "Objective", prompt: "Export promotion means", options: ["banning all exports to protect local producers from competition", "reducing the size of factories to lower their running costs", "importing all raw materials that local firms require to produce", "encouraging producers to sell goods abroad"], answer: "D", explanation: "Export promotion uses incentives and support to help producers sell their goods overseas." },
    { number: 10, kind: "Objective", prompt: "Which of these shows agriculture supplying raw materials to industry?", options: ["a factory supplying machines to a school", "a bank lending money to a farmer", "cassava supplied to a garri processing plant", "a road built by a construction firm"], answer: "C", explanation: "Cassava is an agricultural product that becomes a raw material for garri processing." },
    { number: 11, kind: "Objective", prompt: "Which of these is a benefit of industrialisation?", options: ["greater value added to raw materials", "more unemployment", "greater dependence on imports", "less use of technology"], answer: "A", explanation: "Processing raw materials in the country adds value and creates jobs." },
    { number: 12, kind: "Objective", prompt: "Which of these problems slows industrialisation?", options: ["unreliable electricity supply", "reliable roads and ports", "a large pool of trained engineers", "stable exchange rates"], answer: "A", explanation: "Unreliable power raises production costs and discourages investment in factories." },
    { number: 13, kind: "Objective", prompt: "Industrial estates help small firms because they", options: ["make them pay higher prices for power, water and transport", "provide shared access to power, water and roads", "close down competition in their local markets altogether", "prevent them from making profits on the goods they sell"], answer: "B", explanation: "Shared services on an estate reduce the cost of each firm setting up on its own." },
    { number: 14, kind: "Objective", prompt: "Which of these is a construction industry?", options: ["an industry that digs for minerals", "an industry that builds roads, houses and other structures", "an industry that sells services only", "an industry that changes milk into cheese only"], answer: "B", explanation: "Construction industries build roads, houses, bridges and other structures." },
    { number: 15, kind: "Objective", prompt: "Which of these is a service industry?", options: ["road building", "mining", "soap making", "banking"], answer: "D", explanation: "Banking provides a service rather than a physical good, so it is a service industry." },
    { number: 16, kind: "Theory", prompt: "Distinguish between a plant, a firm and an industry.", answer: "A plant is a single production unit at one site. A firm is the business organisation that owns and runs one or more plants. An industry is the group of all firms producing the same or closely related goods." },
    { number: 17, kind: "Theory", prompt: "Explain three strategies that Nigeria could use to industrialise.", answer: "Any three of: import substitution, producing at home goods that would otherwise be imported; export promotion, helping producers sell goods abroad; setting up industrial estates with ready power, water and roads; offering tax reliefs and incentives to investors in priority industries; and providing development finance through banks." },
    { number: 18, kind: "Theory", prompt: "Describe two ways in which agriculture supports industrial development.", answer: "Agriculture supplies raw materials to industry, such as cassava for garri or cotton for textiles. It also supplies food to industrial workers and earns foreign exchange through exports, which can be used to import machines for industry." },
    { number: 19, kind: "Theory", prompt: "Explain why unreliable power supply slows industrialisation, and suggest one solution.", answer: "Factories need steady electricity to run machines. Where power is unreliable, firms must buy generators and fuel, which raises their costs and reduces output, so investors are discouraged. One solution is to build more reliable power generation and transmission, or to support solar power for factories." },
    { number: 20, kind: "Theory", prompt: "Explain the difference between an industrial estate and a factory.", answer: "A factory is a building with machines and workers where goods are made. An industrial estate is a planned area of land with roads, electricity and water provided, where many firms, often small ones, set up their factories together." },
  ] as PracticeQuestion[],
};
