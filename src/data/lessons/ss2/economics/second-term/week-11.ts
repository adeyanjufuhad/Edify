import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEconomicsWeek11: Lesson = {
  id: "ss2-second-economics-week-11",
  week: "Week 11",
  title: "Location and localisation of industry",
  subtitle: "Explain how a firm chooses where to locate, what localisation of industry means, and the advantages and disadvantages of localisation in Nigeria.",
  source: "Written by Edify for the SS2 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Analyse the meaning of the location of industry.",
    "Identify the factors affecting the location of industries.",
    "Analyse the meaning of localisation of industry and the factors that cause it.",
    "Justify the advantages and disadvantages of localisation of industry in Nigeria.",
  ],
  sections: [
    {
      heading: "1. The location of industry",
      paragraphs: [
        "The location of industry is the choice of the site on which a firm sets up its plant. A firm wants the site that lowers its total cost and gives it access to its market, so location is a decision about cost and convenience. Once a plant is built, it is expensive to move, so the choice matters for many years.",
        "The main factors are the source of raw materials, the market, transport, labour, power and water, capital, land cost, government policy, and climate and security. The table shows how each one pulls industry towards a particular place.",
      ],
      table: {
        caption: "Factors affecting the location of industry",
        head: ["Factor", "Effect on location", "Example"],
        rows: [
          ["Raw materials", "Industry locates near them when the material loses weight in processing", "A cement plant built near a limestone deposit"],
          ["Market", "Industry locates near buyers when goods are bulky, perishable or fragile", "Bakeries and bottling plants close to towns"],
          ["Transport", "Good roads, rail or ports lower the cost of moving inputs and goods", "A factory built near a seaport"],
          ["Labour", "Skilled workers attract industry", "Electronics assembly near a town with many trained technicians"],
          ["Power and water", "Essential for many production processes", "Textile or food plants where power and water are reliable"],
          ["Government policy", "Incentives and planned estates attract investors", "Tax reliefs for firms that set up in designated zones"],
        ],
      },
    },
    {
      heading: "2. Weight-losing and weight-gaining industries",
      paragraphs: [
        "A simple test helps to explain many location decisions. If a raw material loses weight in processing, the firm saves on transport by locating near the source. Sugar refining from sugar cane and smelting ores are examples: the processed product is lighter than the raw input. If a product gains weight or is bulky, or must reach the customer quickly, the firm locates near the market. Soft drink bottling is an example, because water is added at the bottling plant, close to the buyers.",
        "A firm does not always choose one factor alone. It compares the total cost of transport, labour, power and land at each possible site, and picks the site with the lowest total cost, taking into account the market it wants to serve.",
      ],
    },
    {
      heading: "3. Localisation of industry",
      paragraphs: [
        "Localisation of industry is the concentration of firms of the same industry in one area. Localisation happens when many firms of one kind find it useful to be near each other. Firms that share suppliers, skilled workers and infrastructure lower their costs, and the area becomes known for that trade.",
        "Localisation is caused by several factors: the presence of raw materials in one area, a tradition of craft skills, the availability of skilled labour, existing suppliers and services, good infrastructure, and government support for a particular area. Aba in Abia State is well known for its concentration of garment and shoe makers, which shows how craft skills and a network of suppliers can build up in one place over time.",
      ],
    },
    {
      heading: "4. Advantages of localisation",
      paragraphs: [
        "The first advantage is that firms share a pool of skilled workers, so they can find staff easily and workers can move between firms. The second is that suppliers set up close to the firms, so inputs can be bought more cheaply and delivered quickly. The third is shared infrastructure, such as roads, markets and training centres, which benefits every firm in the area. The fourth is the spread of ideas and technical know-how among firms that are close together.",
      ],
    },
    {
      heading: "5. Disadvantages of localisation",
      paragraphs: [
        "Localisation can cause congestion, with heavy traffic and crowded roads. It can raise land and house rents, and push up wages for skilled workers. Factories packed into one area can produce pollution in that place, and the area may suffer if one dominant industry declines. Concentration also leaves other regions with fewer jobs, which creates regional imbalance: some areas grow rich in industry while others remain underdeveloped.",
      ],
    },
    {
      heading: "6. Localisation and regional balance in Nigeria",
      paragraphs: [
        "Localisation in Nigeria has made some cities major industrial centres, but industry is unevenly spread across the country. A government that wants to reduce regional imbalance can offer incentives, build industrial estates and provide roads, power and water in less developed areas. The aim is to keep the advantages of localisation while spreading jobs and income more widely.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The location of industry is the choice of the site on which a plant is set up, based on total cost and market access.",
    "A raw material that loses weight in processing pulls industry towards the source of the raw material.",
    "Localisation is the concentration of firms of the same industry in one area.",
    "Localisation brings shared suppliers, skilled labour and infrastructure, which lower costs.",
    "Localisation can bring congestion, high rents, pollution and regional imbalance.",
    "Government incentives and industrial estates in other areas can spread industry more widely.",
  ],
  summary:
    "The location of industry is the choice of a plant’s site, made by comparing the total cost of raw materials, transport, labour, power, land and market access. A weight-losing raw material pulls industry towards its source, and a bulky or perishable product pulls it towards the market. Localisation is the concentration of firms of one industry in one area, which brings shared suppliers, skilled labour and infrastructure, but also congestion, high rents, pollution and regional imbalance. Government policy can spread industry to less developed areas.",
  quick: {
    intro: "Week 11 revision sheet. Where industry is located, and what localisation means for Nigeria.",
    blocks: [
      {
        heading: "1. Location factors",
        points: [
          "Raw materials, market, transport, labour, power and water, capital, land, government policy.",
          "Weight-losing raw material: locate near the source.",
          "Bulky or perishable product: locate near the market.",
        ],
      },
      {
        heading: "2. Localisation",
        points: [
          "Concentration of firms of one industry in one area.",
          "Advantages: shared skilled labour, suppliers, infrastructure, ideas.",
          "Disadvantages: congestion, high rents, pollution, regional imbalance.",
        ],
        warning: "Location is about the site of one plant. Localisation is about the concentration of many firms of one industry.",
      },
      {
        heading: "3. Regional balance",
        points: [
          "Incentives, industrial estates, roads, power and water in less developed areas.",
        ],
      },
    ],
    likely: [
      { question: "What is the location of industry?", answer: "The choice of the site on which a firm sets up its plant." },
      { question: "Where does an industry with a weight-losing raw material tend to locate?", answer: "Near the source of the raw material." },
      { question: "Where does an industry producing bulky or perishable goods tend to locate?", answer: "Near the market." },
      { question: "What is localisation of industry?", answer: "The concentration of firms of the same industry in one area." },
      { question: "Give one advantage of localisation.", answer: "Firms share skilled labour, suppliers and infrastructure, which lowers costs." },
      { question: "Give one disadvantage of localisation.", answer: "Congestion, high rents, pollution or regional imbalance." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Location of industry means", options: ["the price of an industry’s shares", "the sale of a product in a market", "the number of workers in a firm", "the choice of a site where a plant is set up"], answer: "D", explanation: "Location of industry is the decision about where a plant will be sited." },
    { number: 2, kind: "Objective", prompt: "A raw material that loses weight during production tends to pull industry", options: ["towards the market, which is the only place it can be sold", "away from the roads and transport routes that serve it", "towards the source of the raw material", "to the capital city, where government offices are located"], answer: "C", explanation: "Transporting a heavy raw material is costly, so the firm saves by locating near its source." },
    { number: 3, kind: "Objective", prompt: "Industries that produce bulky or perishable goods often locate near", options: ["a university", "the sea only", "the forest only", "the market"], answer: "D", explanation: "Bulky or perishable goods are costly or difficult to move far, so the firm locates near its buyers." },
    { number: 4, kind: "Objective", prompt: "An electronics firm locates near a city with many trained technicians mainly because of", options: ["climate", "raw materials", "labour", "land only"], answer: "C", explanation: "The firm needs skilled labour, which the city supplies." },
    { number: 5, kind: "Objective", prompt: "Good transport links help industry mainly by", options: ["raising the price of goods sold in the local market", "lowering the cost of moving inputs and goods", "stopping competition between firms in the same area", "reducing the demand for labour in the local area"], answer: "B", explanation: "Good roads, rail and ports reduce transport costs for inputs and finished goods." },
    { number: 6, kind: "Objective", prompt: "Localisation of industry means", options: ["the spread of one industry across the whole country", "the sale of goods to foreign buyers", "the closing of factories in a town", "the concentration of firms of the same industry in one area"], answer: "D", explanation: "Localisation is the clustering of firms of one industry in one area." },
    { number: 7, kind: "Objective", prompt: "A main reason for localisation is", options: ["a fall in demand for the goods produced in the area", "a rise in rents for land and buildings in the area", "external economies, such as shared skilled labour and suppliers", "a shortage of roads linking the area to other towns"], answer: "C", explanation: "Firms in one area share skilled labour, suppliers and services, which lowers their costs." },
    { number: 8, kind: "Objective", prompt: "Which of these is an advantage of localisation?", options: ["shared suppliers and skilled workers close together", "heavy traffic congestion on the roads into the town", "very high land rents that firms must pay each year", "pollution concentrated in one place around the factories"], answer: "A", explanation: "Close clustering lets firms share suppliers and a pool of skilled workers." },
    { number: 9, kind: "Objective", prompt: "Which of these is a disadvantage of localisation?", options: ["shared infrastructure", "high rents and congestion in the area", "access to a pool of skilled labour", "cheaper supplies"], answer: "B", explanation: "Crowding firms into one area pushes up rents and creates congestion." },
    { number: 10, kind: "Objective", prompt: "Regional imbalance means", options: ["industry is concentrated in some areas and absent in others", "every region has about the same amount of industry and jobs", "all factories are built in villages far from the big cities", "there are no industries anywhere in the country at all"], answer: "A", explanation: "Regional imbalance is the uneven spread of industry and jobs across the country." },
    { number: 11, kind: "Objective", prompt: "Which factor is most likely to attract industry to a region with few firms?", options: ["government incentives and industrial estates", "a large number of existing rivals", "high land rent", "heavy traffic"], answer: "A", explanation: "Incentives and ready-built estates reduce the costs of setting up in a new area." },
    { number: 12, kind: "Objective", prompt: "Which of these is a factor affecting localisation?", options: ["the height of the buildings used by firms in the area", "the presence of traditional craft skills in an area", "the rainfall recorded in another country", "the number of primary schools in the capital city"], answer: "B", explanation: "A tradition of craft skills builds up a pool of workers and firms in one area." },
    { number: 13, kind: "Objective", prompt: "Power and water are important for industry because", options: ["they replace all the workers in a factory", "they are needed for many production processes", "they are sold only as final goods to households", "they lower the rent that firms must pay for land"], answer: "B", explanation: "Many production processes cannot run without a steady supply of power and water." },
    { number: 14, kind: "Objective", prompt: "Which of these is a weight-gaining product that favours a location near the market?", options: ["cassava processing into garri, which loses water in drying", "copper smelting from ore, which removes waste rock", "soft drink bottling, which adds water to the concentrate", "sugar refining from cane, which removes fibre and water"], answer: "C", explanation: "Water is added at the bottling plant, so the product gains weight and the firm locates near buyers." },
    { number: 15, kind: "Objective", prompt: "Localisation can lead to pollution problems because", options: ["firms are spread far apart and do not share a common area", "they use only solar energy and produce no waste at all", "there are no factories in the area to produce any waste", "many factories in one area produce waste in the same place"], answer: "D", explanation: "Concentrated factories put waste into the same local environment, which multiplies the damage." },
    { number: 16, kind: "Theory", prompt: "Explain the meaning of location of industry, and name four factors that affect it.", answer: "Location of industry is the choice of the site on which a firm sets up its plant, based on the lowest total cost and access to the market. Four factors are the source of raw materials, the market, transport, labour, power and water, and government policy." },
    { number: 17, kind: "Theory", prompt: "Distinguish between the location of industry and the localisation of industry.", answer: "Location of industry is about the site chosen for one plant or firm. Localisation of industry is the concentration of many firms of the same industry in one area. Location is a single decision; localisation is an outcome of many firms choosing the same area." },
    { number: 18, kind: "Theory", prompt: "Explain two advantages of the localisation of industry.", answer: "Firms share a pool of skilled workers, so they can recruit more easily. Suppliers set up close by, so inputs are cheaper and quicker to obtain. Shared infrastructure such as roads and training centres also benefits every firm in the area." },
    { number: 19, kind: "Theory", prompt: "Explain two disadvantages of the localisation of industry in Nigeria.", answer: "Concentrated industry causes congestion and high rents in the cities where it is located. It also leads to regional imbalance, as other areas have fewer jobs and less industry. Pollution can be concentrated in one place, and the local economy may suffer if the dominant industry declines." },
    { number: 20, kind: "Theory", prompt: "Explain how government can reduce regional imbalance in the location of industry.", answer: "Government can offer tax reliefs and other incentives to firms that set up in less developed areas, build industrial estates there, and provide roads, electricity and water so that firms can operate. Training centres in those areas can also supply the skilled labour that industry needs." },
  ] as PracticeQuestion[],
};
