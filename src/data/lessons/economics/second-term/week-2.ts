import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondEconomicsWeek2: Lesson = {
  id: "ss1-second-economics-week-2",
  week: "Week 02",
  title: "What, how and for whom to produce, and the efficient use of resources",
  subtitle: "Explain the three basic economic questions, the choice of production techniques, and efficiency in the use of resources.",
  source: "Written by Edify for the SS1 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "State the three basic economic questions: what, how and for whom to produce.",
    "Distinguish between labour-intensive and capital-intensive methods of production.",
    "Calculate the cost per unit of output and the total wage bill for a simple production problem.",
    "Explain productive efficiency and allocative efficiency.",
    "Identify causes of waste in the use of resources and suggest how to reduce it.",
  ],
  sections: [
    {
      heading: "1. The three basic economic questions",
      paragraphs: [
        "Week 1 showed that scarcity forces every society to choose. Those choices come down to three basic economic questions. What to produce asks which goods and services should be made, and in what quantities. How to produce asks which methods and techniques should be used to make them. For whom to produce asks how the goods and services produced are shared out among the members of society.",
        "The three questions are linked. A farmer who decides to grow maize (what) must decide whether to dig by hand or use a tractor (how). The choice affects how many bags are produced and how much each buyer can afford (for whom).",
      ],
      points: [
        "What to produce: which goods and services, and how many.",
        "How to produce: the methods and techniques of production.",
        "For whom to produce: how output is shared among people.",
      ],
    },
    {
      heading: "2. What to produce",
      paragraphs: [
        "A society cannot produce everything. It must choose between, for example, more food, more schools, more roads or more houses. In a market economy, consumer demand is the main guide. Goods that consumers want and are willing to pay for tend to be produced. In a command economy, the government makes this decision. In a mixed economy, both the market and the government play a part.",
        "The decision is also linked to opportunity cost. Making more of one good means that fewer resources are left to make another. A government that spends more on new hospitals may have less to spend on new roads.",
      ],
    },
    {
      heading: "3. How to produce: labour-intensive and capital-intensive methods",
      paragraphs: [
        "A labour-intensive technique uses a large amount of labour relative to machinery. Hand digging a farm with a team of workers is an example. A capital-intensive technique uses a large amount of machinery relative to labour. A farm worked by tractors and harvesting machines is an example.",
        "Which technique a firm chooses depends on the relative cost of labour and capital, the amount of money available, the skills of the workforce and the type of good being made. A firm with little money and cheap labour may prefer labour-intensive methods. A firm making goods in large amounts may find machinery cheaper per unit in the long run.",
      ],
      table: {
        caption: "Worked example: two techniques for producing 100 bags of grain",
        head: ["Technique", "Total cost of production", "Output", "Cost per bag"],
        rows: [
          ["A: hand labour, 10 workers at ₦2,000 each", "₦20,000", "100 bags", "₦20,000 ÷ 100 = ₦200"],
          ["B: machine, 2 operators at ₦2,000 each and ₦8,000 machine hire", "₦4,000 + ₦8,000 = ₦12,000", "100 bags", "₦12,000 ÷ 100 = ₦120"],
        ],
      },
    },
    {
      heading: "4. For whom to produce",
      paragraphs: [
        "For whom to produce is about distribution, which means sharing out the goods and services among people. In a market economy, goods mainly go to those who can pay for them, so people with higher incomes get more. In a command economy, the state may share goods out according to need, such as giving every household the same basic amount of food. A mixed economy usually combines both, with the market distributing most goods and the government helping people who cannot afford basic needs.",
      ],
    },
    {
      heading: "5. Efficiency in the use of resources",
      paragraphs: [
        "Efficiency means getting the most output from the resources used, with as little waste as possible. Two kinds of efficiency are important. Productive efficiency means producing goods at the lowest possible cost per unit. Allocative efficiency means producing the goods that consumers most want from the resources available.",
        "Waste happens when resources are left idle, such as unused land, machines standing still or workers without work. It also happens when goods are made that nobody wants, or when a firm uses more inputs than it needs. Waste can be reduced by using modern technology, training workers, planning production carefully and removing corruption and delays in government projects.",
      ],
      points: [
        "Productive efficiency: lowest cost per unit.",
        "Allocative efficiency: making what consumers want.",
        "Causes of waste: idle resources, unwanted goods, poor planning.",
      ],
    },
    {
      heading: "6. Working out cost per unit",
      paragraphs: [
        "Cost per unit is the total cost divided by the number of units produced. It is one of the most common calculations in this topic. Divide the total cost by the output, then check that the answer is sensible. Total wage bill is the number of workers multiplied by the wage each one is paid. Using the worked example above, the cost per bag is ₦120 for technique B and ₦200 for technique A, so technique B is cheaper per bag for this output.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The three basic economic questions are what, how and for whom to produce.",
    "Labour-intensive means many workers relative to machines; capital-intensive means many machines relative to workers.",
    "Cost per unit is total cost divided by the number of units produced.",
    "Productive efficiency means the lowest cost per unit; allocative efficiency means making what consumers want.",
    "A choice of technique depends on the relative cost of labour and capital, not on which method looks modern.",
    "Idle resources and goods nobody wants are both forms of waste.",
  ],
  summary:
    "Every society must decide what to produce, how to produce it and for whom it is produced. A labour-intensive technique uses many workers, and a capital-intensive technique uses many machines, and a firm chooses between them by comparing costs. Efficiency means getting the most from resources, with productive efficiency meaning the lowest cost per unit and allocative efficiency meaning making what people want. Waste occurs when resources are idle or used to make unwanted goods.",
  quick: {
    intro: "Week 2 revision sheet. The three basic questions, production techniques, efficiency and cost per unit.",
    blocks: [
      {
        heading: "1. The three questions",
        points: [
          "What to produce: which goods and services, and how many.",
          "How to produce: the method or technique used.",
          "For whom to produce: how output is shared out.",
        ],
      },
      {
        heading: "2. Techniques and efficiency",
        points: [
          "Labour-intensive: many workers relative to machines.",
          "Capital-intensive: many machines relative to workers.",
          "Productive efficiency: lowest cost per unit.",
          "Allocative efficiency: making what consumers want.",
        ],
      },
      {
        heading: "3. Calculations",
        points: [
          "Cost per unit = total cost ÷ number of units.",
          "Total wage bill = number of workers × wage each.",
        ],
        warning: "Check the units. A cost per bag is in naira per bag, not in naira for the whole harvest.",
      },
    ],
    likely: [
      { question: "What are the three basic economic questions?", answer: "What to produce, how to produce, and for whom to produce." },
      { question: "What is a labour-intensive technique?", answer: "A method that uses a large amount of labour relative to machinery." },
      { question: "What is a capital-intensive technique?", answer: "A method that uses a large amount of machinery relative to labour." },
      { question: "What is productive efficiency?", answer: "Producing goods at the lowest possible cost per unit." },
      { question: "What is allocative efficiency?", answer: "Producing the goods that consumers most want from the resources available." },
      { question: "How is cost per unit found?", answer: "Total cost divided by the number of units produced." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The question of what to produce is about", options: ["who will receive the goods and at what cost to them", "which goods and services to make, and in what quantities", "how many machines and vehicles to buy this year", "the price of raw materials bought from abroad"], answer: "B", explanation: "What to produce concerns the choice of goods and services and their quantities." },
    { number: 2, kind: "Objective", prompt: "The question of how to produce is about", options: ["the methods and techniques of production", "the people who will buy the goods", "the amount of money in circulation", "the number of goods to sell at a fair price"], answer: "A", explanation: "How to produce concerns the methods and techniques used." },
    { number: 3, kind: "Objective", prompt: "The question of for whom to produce is about", options: ["the type of machine used in a factory", "how output is shared out among members of society", "whether to build a new factory", "which goods the government bans"], answer: "B", explanation: "For whom to produce is about distribution of the output." },
    { number: 4, kind: "Objective", prompt: "Which term describes a team of workers hand-digging a large farm?", options: ["labour-intensive technique", "capital-intensive technique", "monopoly", "public enterprise"], answer: "A", explanation: "Many workers are used in place of machines, so the method is labour-intensive." },
    { number: 5, kind: "Objective", prompt: "A capital-intensive technique uses", options: ["a large number of workers relative to machinery", "a large amount of machinery relative to labour", "little machinery and few workers", "only natural resources and no tools"], answer: "B", explanation: "Capital-intensive production relies heavily on machines compared with workers." },
    { number: 6, kind: "Objective", prompt: "Productive efficiency means producing goods", options: ["with the greatest number of workers hired", "at the highest possible price", "in the largest quantity regardless of cost", "at the lowest possible cost per unit"], answer: "D", explanation: "Productive efficiency is about keeping the cost of each unit as low as possible." },
    { number: 7, kind: "Objective", prompt: "Allocative efficiency means producing", options: ["the largest output the factory can reach in a year", "goods that are cheapest to make, even if nobody wants them", "the goods that consumers most want from the resources available", "only goods that the government has approved"], answer: "C", explanation: "Allocative efficiency matches what is produced with what people want." },
    { number: 8, kind: "Objective", prompt: "In a market economy, the main signal that tells producers what consumers want is", options: ["the size of the factory", "the number of employees", "price", "the firm’s advertising budget"], answer: "C", explanation: "Prices and the demand behind them show producers which goods are wanted." },
    { number: 9, kind: "Objective", prompt: "A farmer spends ₦12,000 to produce 100 bags of grain. The cost per bag is", options: ["₦12", "₦1,200", "₦200", "₦120"], answer: "D", explanation: "Cost per bag = ₦12,000 ÷ 100 = ₦120." },
    { number: 10, kind: "Objective", prompt: "Ten workers are each paid ₦2,000 for one day. The total wage bill for the day is", options: ["₦2,000", "₦12,000", "₦20,000", "₦200,000"], answer: "C", explanation: "Total wage bill = 10 × ₦2,000 = ₦20,000." },
    { number: 11, kind: "Objective", prompt: "A firm produces 500 units at a total cost of ₦75,000. The cost per unit is", options: ["₦750", "₦1,500", "₦375", "₦150"], answer: "D", explanation: "Cost per unit = ₦75,000 ÷ 500 = ₦150." },
    { number: 12, kind: "Objective", prompt: "Getting the same output from fewer resources is called", options: ["a monopoly in the market", "more efficient production", "a general rise in prices", "rationing of scarce goods"], answer: "B", explanation: "Using fewer resources for the same output means production is more efficient." },
    { number: 13, kind: "Objective", prompt: "Waste of resources happens when", options: ["labour is fully used on useful work in every sector", "the lowest cost method is chosen by every firm", "resources are left idle or used to make goods nobody wants", "goods are sold at prices set by the market"], answer: "C", explanation: "Idle resources and unwanted goods are both forms of waste." },
    { number: 14, kind: "Objective", prompt: "Which of these influences what a society chooses to produce?", options: ["the price of imported machines", "the number of workers the firm employs", "the cost of building the factory", "the level of consumer demand"], answer: "D", explanation: "Demand from consumers is a key influence on what is produced." },
    { number: 15, kind: "Objective", prompt: "The factor that most influences whether a firm uses machines or workers is", options: ["the relative cost of machines and labour", "the total price of machines, ignoring the wages of workers", "the profit the firm made last year", "the number of workers the firm already employs"], answer: "A", explanation: "Firms compare the cost of machines with the cost of labour when choosing a technique." },
    { number: 16, kind: "Theory", prompt: "Explain the three basic economic questions, giving one example of each.", answer: "The three questions are what to produce, how to produce and for whom to produce. What to produce asks which goods and services and how many, for example food or schools. How to produce asks which method is used, for example hand digging or a tractor. For whom to produce asks how output is shared, for example by income in a market economy or by need in a command economy." },
    { number: 17, kind: "Theory", prompt: "Distinguish between a labour-intensive and a capital-intensive method of production, with an example of each.", answer: "A labour-intensive method uses a large amount of labour relative to machinery, such as a team of workers hand-making bricks. A capital-intensive method uses a large amount of machinery relative to labour, such as a factory that makes bricks with automated machines and only a few operators." },
    { number: 18, kind: "Theory", prompt: "A farm harvests 100 bags of grain using hand labour at a cost of ₦20,000, or using a machine at a total cost of ₦12,000. Calculate the cost per bag for each method and state which method is cheaper per bag.", answer: "Hand labour: ₦20,000 ÷ 100 = ₦200 per bag. Machine: ₦12,000 ÷ 100 = ₦120 per bag. The machine method is cheaper per bag, at ₦120 compared with ₦200." },
    { number: 19, kind: "Theory", prompt: "Distinguish between productive efficiency and allocative efficiency.", answer: "Productive efficiency means producing goods at the lowest possible cost per unit, so resources are not wasted in making them. Allocative efficiency means producing the goods that consumers most want from the resources available. A firm can be productively efficient and still make goods nobody wants, so both kinds of efficiency are needed." },
    { number: 20, kind: "Theory", prompt: "Explain how waste of resources can occur in an economy, and give two ways it can be reduced.", answer: "Waste occurs when resources are left idle, such as unused land or machines standing still, or when goods are made that nobody wants. It can also occur through poor planning. Waste can be reduced by using modern technology, training workers, planning production carefully, and removing corruption and delays in government projects." },
  ] as PracticeQuestion[],
};
