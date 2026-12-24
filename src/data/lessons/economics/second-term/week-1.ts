import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondEconomicsWeek1: Lesson = {
  id: "ss1-second-economics-week-1",
  week: "Week 01",
  title: "Economic systems: scarcity, choice and the three types of economy",
  subtitle: "Define economics, scarcity and opportunity cost, then explain capitalist, socialist and mixed economies with their advantages and disadvantages.",
  source: "Written by Edify for the SS1 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define economics, scarcity, choice and opportunity cost.",
    "Name the four factors of production and the reward each one earns.",
    "Explain why every society faces the basic economic problem.",
    "Describe the main features of capitalist, socialist and mixed economies.",
    "State the advantages and disadvantages of each type of economic system.",
  ],
  sections: [
    {
      heading: "1. What economics is",
      paragraphs: [
        "Economics is the study of how people use scarce resources to satisfy their wants. A want is a desire for something, such as food, clothes, a house, or a good school for your children. Wants are unlimited, because when one want is met another often appears. Resources are the things used to produce goods and services, and they are limited.",
        "Scarcity is the condition where resources are limited compared with the wants they could satisfy. Scarcity is the reason we must choose. A family with ₦20,000 for the month cannot buy everything it wants, so it has to decide what to buy first.",
        "Choice is the act of picking one option over others. Every choice has a cost, and the cost in economics is measured by opportunity cost. Opportunity cost is the value of the next best alternative given up when a choice is made.",
      ],
      points: [
        "Scarcity: resources are limited compared with wants.",
        "Choice: picking one option and giving up others.",
        "Opportunity cost: the value of the next best option given up.",
      ],
    },
    {
      heading: "2. The factors of production",
      paragraphs: [
        "The resources used to produce goods and services are called the factors of production. There are four of them. Each one earns a reward, which is the income it receives for its part in production.",
      ],
      table: {
        caption: "The four factors of production and their rewards",
        head: ["Factor of production", "What it is", "Reward it earns"],
        rows: [
          ["Land", "Natural resources, such as farmland, minerals and forests", "Rent"],
          ["Labour", "Human effort, both physical and mental", "Wages or salary"],
          ["Capital", "Man-made goods used to produce more goods, such as machines and tools", "Interest"],
          ["Enterprise", "The skill of organising production and taking the risk of losing money", "Profit"],
        ],
      },
    },
    {
      heading: "3. The basic economic problem",
      paragraphs: [
        "Because resources are scarce and wants are unlimited, every society faces the basic economic problem. Each society has to decide what goods and services to produce, how to produce them, and for whom they will be produced. These three decisions are called the basic economic questions. The way a society answers them depends on its economic system.",
        "An economic system is the way a society organises the production, distribution and consumption of goods and services. There are three main types: the capitalist (free market) economy, the socialist (command or centrally planned) economy, and the mixed economy.",
      ],
    },
    {
      heading: "4. The capitalist economy",
      paragraphs: [
        "In a capitalist economy, the factors of production are mainly owned by private individuals and firms. Prices are set by the forces of demand and supply in the market. This is called the price mechanism. Producers aim to make profit, and they compete with one another for customers. The government plays a small role and mostly protects property and enforces contracts.",
        "Advantages: competition encourages firms to produce goods at lower cost and to improve quality. Consumers have a wide variety of goods to choose from. The profit motive rewards hard work and new ideas, so innovation is common. Resources tend to move to where they are most wanted.",
        "Disadvantages: incomes can be very unequal, because people with more capital earn more. Some firms may become monopolies and charge high prices. Basic services that do not make a profit, such as rural roads, may be neglected. The economy can go through periods of boom and slump, which can cause unemployment.",
      ],
    },
    {
      heading: "5. The socialist economy",
      paragraphs: [
        "In a socialist economy, the state owns the major factors of production, such as land, mines and large industries. A central planning authority decides what to produce, how much to produce and how goods are shared out. The aim is to meet the needs of everyone rather than to make profit. This type of system is also called a command economy, because the government gives the orders to producers.",
        "Advantages: income differences are smaller, so the system aims at fairness and equality. Essential services such as health care and education can be given free or at low cost to everyone. Planning can prevent wasteful competition between firms that produce the same thing.",
        "Disadvantages: without the profit motive, workers and managers may have little incentive to work hard. Central planners may make wrong decisions, which leads to shortages, long queues and poor quality. Consumers have little choice. Bureaucracy can be slow and open to corruption.",
      ],
    },
    {
      heading: "6. The mixed economy",
      paragraphs: [
        "A mixed economy is an economy in which both private and public sectors operate together. Private individuals and firms own and run some businesses, while the government owns and runs others, such as power supply, rail services or important public utilities. The government also regulates private business to protect consumers and workers.",
        "Most countries today have mixed economies, including Nigeria, where private firms and government enterprises exist side by side. The aim is to keep the advantages of the market, such as choice and competition, while using government action to deal with its weaknesses, such as unequal incomes and the neglect of essential services.",
      ],
      table: {
        caption: "Comparing the three economic systems",
        head: ["Feature", "Capitalist", "Socialist", "Mixed"],
        rows: [
          ["Who owns the factors of production", "Private individuals and firms", "The state", "Both private and public"],
          ["Who decides what is produced", "Consumers and firms, through prices", "The central planning authority", "Both the market and the government"],
          ["Main motive", "Profit", "Meeting the needs of all", "A balance of profit and public need"],
          ["Main weakness", "Unequal incomes and monopoly", "Shortages and weak incentives", "Can be hard to balance well"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Scarcity, not a shortage of money alone, is the root of the basic economic problem.",
    "Opportunity cost is the next best alternative given up, not just the money spent.",
    "Land earns rent, labour earns wages or salary, capital earns interest and enterprise earns profit.",
    "Capitalism relies on private ownership and the profit motive, while socialism relies on state ownership and central planning.",
    "No country is purely capitalist or purely socialist in practice; a mixed economy uses both private and public sectors.",
    "Each system has advantages and disadvantages, and exam questions often ask for both.",
  ],
  summary:
    "Economics studies how scarce resources are used to satisfy unlimited wants, so every society must choose what to produce, how to produce it and for whom. The four factors of production earn rent, wages, interest and profit. A capitalist economy is privately owned and driven by profit, a socialist economy is state owned and centrally planned, and a mixed economy combines both. Each system has its own advantages and disadvantages.",
  quick: {
    intro: "Week 1 revision sheet. Scarcity, opportunity cost, the factors of production and the three economic systems.",
    blocks: [
      {
        heading: "1. Key terms",
        points: [
          "Economics: how scarce resources satisfy unlimited wants.",
          "Scarcity: resources are limited compared with wants.",
          "Opportunity cost: the next best alternative given up.",
        ],
      },
      {
        heading: "2. Factors of production and rewards",
        points: [
          "Land earns rent.",
          "Labour earns wages or salary.",
          "Capital earns interest.",
          "Enterprise earns profit.",
        ],
      },
      {
        heading: "3. Economic systems",
        points: [
          "Capitalist: private ownership, price mechanism, profit motive.",
          "Socialist: state ownership, central planning, needs before profit.",
          "Mixed: private and public sectors operate together.",
        ],
        warning: "Do not say that a mixed economy has no profit motive. Private firms in it still aim to make profit.",
      },
    ],
    likely: [
      { question: "What is economics?", answer: "The study of how people use scarce resources to satisfy their wants." },
      { question: "What is opportunity cost?", answer: "The value of the next best alternative given up when a choice is made." },
      { question: "What reward does capital earn?", answer: "Interest." },
      { question: "Who owns the factors of production in a capitalist economy?", answer: "Mainly private individuals and firms." },
      { question: "What is a command economy?", answer: "A socialist economy in which the state plans and directs production." },
      { question: "What is a mixed economy?", answer: "An economy in which private and public sectors operate together." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Economics is best described as the study of", options: ["how a government prints banknotes each year", "how a trader can become rich quickly", "the history of money and early banking", "how people use scarce resources to satisfy their wants"], answer: "D", explanation: "Economics deals with choices made because resources are limited compared with wants." },
    { number: 2, kind: "Objective", prompt: "The opportunity cost of a choice is", options: ["the price paid for the chosen good", "the total cost of all production", "the value of the next best alternative given up", "the profit made from selling the good"], answer: "C", explanation: "Opportunity cost is measured by the best option that is lost, not by the money spent." },
    { number: 3, kind: "Objective", prompt: "The reward earned by land is", options: ["wages", "interest", "profit", "rent"], answer: "D", explanation: "Land, as a factor of production, earns rent." },
    { number: 4, kind: "Objective", prompt: "The reward earned by labour is", options: ["wages or salary", "interest on capital invested", "rent paid for use of land", "profit made by the enterprise"], answer: "A", explanation: "Labour earns wages or salary for human effort." },
    { number: 5, kind: "Objective", prompt: "Capital, as a factor of production, earns", options: ["rent", "wages", "interest", "profit"], answer: "C", explanation: "Capital, such as machines and tools, earns interest." },
    { number: 6, kind: "Objective", prompt: "The factor of production that earns profit is", options: ["land", "enterprise", "capital", "labour"], answer: "B", explanation: "Enterprise organises production and takes the risk, and it earns profit." },
    { number: 7, kind: "Objective", prompt: "In a capitalist economy, the factors of production are mainly owned by", options: ["the state through its ministries", "private individuals and firms", "foreign governments and their agencies", "trade unions and workers’ groups"], answer: "B", explanation: "Private ownership is a central feature of a capitalist economy." },
    { number: 8, kind: "Objective", prompt: "In a socialist economy, what mainly decides what goods are produced?", options: ["the government’s central plan", "the price mechanism alone", "the profit motive of private firms", "chance"], answer: "A", explanation: "A central planning authority directs production in a socialist economy." },
    { number: 9, kind: "Objective", prompt: "The main motive for production in a capitalist economy is", options: ["the wish to share output equally", "central planning", "profit", "the state’s five-year plans"], answer: "C", explanation: "Private firms produce in order to make profit." },
    { number: 10, kind: "Objective", prompt: "A mixed economy is one in which", options: ["only private firms operate", "only the state operates", "private and public sectors operate together", "prices are fixed by the state alone"], answer: "C", explanation: "A mixed economy combines private and public ownership." },
    { number: 11, kind: "Objective", prompt: "A common weakness of a command economy is", options: ["shortages of goods and long queues", "very wide differences in income", "too many firms competing for profit", "monopoly by private firms"], answer: "A", explanation: "Central planning often fails to match supply to demand, which causes shortages." },
    { number: 12, kind: "Objective", prompt: "A major advantage of capitalism is that it", options: ["guarantees equal incomes for everyone", "prevents all monopolies", "keeps every price fixed by law", "encourages competition and innovation"], answer: "D", explanation: "Competition and the profit motive encourage firms to improve and invent." },
    { number: 13, kind: "Objective", prompt: "A socialist economy can give which advantage?", options: ["producers respond quickly to changes in consumer tastes", "essential services such as health and education can be free to all", "firms compete to lower their prices", "prices are set by supply and demand alone"], answer: "B", explanation: "The state can make essential services available to everyone, which is an aim of socialism." },
    { number: 14, kind: "Objective", prompt: "The basic economic problem arises because", options: ["there is too much money in circulation", "all goods are sold at fixed prices", "prices never change", "wants are unlimited while resources are limited"], answer: "D", explanation: "Limited resources set against unlimited wants force every society to make choices." },
    { number: 15, kind: "Objective", prompt: "Which of these is a want?", options: ["a desire for a television", "a farm tractor for hire", "a factory building in the city", "a bag of cement for building"], answer: "A", explanation: "A want is a desire. The other three are resources used to produce goods." },
    { number: 16, kind: "Theory", prompt: "Explain why every society faces the basic economic problem.", answer: "Every society has unlimited wants but only limited resources, which are land, labour, capital and enterprise. Because resources are scarce, a society cannot produce everything it wants at once. It must decide what to produce, how to produce it and for whom it is produced. These are the basic economic questions, and no society can avoid them." },
    { number: 17, kind: "Theory", prompt: "Explain opportunity cost, using a simple example.", answer: "Opportunity cost is the value of the next best alternative given up when a choice is made. For example, a student has a free afternoon and can either study or work at a shop for ₦1,500. If she chooses to study, the opportunity cost is the ₦1,500 she would have earned at the shop, because that is the best option she gave up." },
    { number: 18, kind: "Theory", prompt: "Describe the main features of a capitalist economy.", answer: "In a capitalist economy the factors of production are mainly privately owned. Prices are set by demand and supply through the price mechanism. Firms aim to make profit and compete with one another. Consumers and workers have freedom of choice, and the government plays a limited role, mainly protecting property and enforcing contracts." },
    { number: 19, kind: "Theory", prompt: "Give two advantages and two disadvantages of a socialist (command) economy.", answer: "Two advantages are that income differences are smaller, and that essential services such as health care and education can be provided free or at low cost to all. Two disadvantages are that the lack of profit motive can weaken incentives to work, and that central planning can lead to shortages, long queues and poor quality goods." },
    { number: 20, kind: "Theory", prompt: "Explain what a mixed economy is, and why Nigeria is often described as one.", answer: "A mixed economy is one in which both private and public sectors operate together. Private individuals and firms run some businesses, while the government owns and runs others, such as power supply and public utilities. Nigeria is often described as a mixed economy because private firms and government enterprises exist side by side, with the government also regulating private business." },
  ] as PracticeQuestion[],
};
