import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEconomicsWeek4: Lesson = {
  id: "ss2-second-economics-week-4",
  week: "Week 04",
  title: "Economic systems: capitalism, socialism, mixed economy and welfarism",
  subtitle: "Define an economic system, distinguish the main types and their features, and weigh the advantages and disadvantages of each.",
  source: "Written by Edify for the SS2 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define an economic system and name the three basic economic questions it answers.",
    "Distinguish between capitalism, socialism, the mixed economy and welfarism, with their features.",
    "Outline the factors that affect a country’s choice of economic system.",
    "Justify the advantages and disadvantages of each economic system.",
  ],
  sections: [
    {
      heading: "1. Meaning of an economic system",
      paragraphs: [
        "An economic system is the way a society organises the production, distribution and consumption of goods and services. Every system must answer three basic questions: what to produce, how to produce it, and for whom it is produced. The answers depend on who owns the factors of production, how prices are set, and what role the government plays.",
        "There are four systems that students should know: capitalism, socialism, the mixed economy and welfarism. Welfarism is different from the other three, because it describes a government aim, the welfare of citizens, rather than a complete method of owning and allocating resources.",
      ],
    },
    {
      heading: "2. Capitalism",
      paragraphs: [
        "Capitalism is a system in which the means of production, such as land, factories and machines, are mainly owned by private individuals and firms. Decisions about what to produce are made through the price mechanism, where consumers’ demand and producers’ supply set prices. Firms are motivated by profit and compete with one another, and the government plays a limited role.",
        "The main advantages are efficiency, a wide choice of goods and services, and innovation, because firms that do not respond to demand lose customers. The main disadvantages are unequal incomes, the risk of monopoly, and the neglect of goods that the private sector finds unprofitable, such as roads in poor areas.",
      ],
    },
    {
      heading: "3. Socialism",
      paragraphs: [
        "Socialism is a system in which the state owns the major means of production, and a central planning authority decides what is produced, how much, and how it is shared. The aim is a fairer distribution of income and the provision of essential services for all, rather than profit for private owners.",
        "Its advantages are that it can reduce inequality and make sure essential goods such as health care are provided to everyone. Its disadvantages are that planners may misjudge what people want, shortages and queues can develop, and workers and managers may have little incentive to work hard or to innovate.",
      ],
    },
    {
      heading: "4. The mixed economy",
      paragraphs: [
        "A mixed economy combines private and state ownership. Private firms produce most ordinary goods and services, while the government provides public goods such as defence and basic infrastructure, regulates markets, and sometimes runs industries that are important to the nation. Nigeria is usually described as a mixed economy.",
        "The mixed economy tries to keep the efficiency of markets and the social protection provided by the state. Its weaknesses include the risk of conflict between public and private interests, bureaucracy, and corruption, which can make state-run enterprises inefficient.",
      ],
    },
    {
      heading: "5. Welfarism",
      paragraphs: [
        "Welfarism is the principle that the government should take responsibility for the welfare of its citizens. It is usually carried out through health services, free or subsidised education, and social security, paid for mainly through taxation. Welfarism is therefore best understood as a goal that a state pursues within another system, normally capitalism or a mixed economy.",
        "Its advantage is that it protects citizens from poverty and ill health. Its disadvantages are that high taxes may discourage work and investment, and that some people may depend on state support for too long.",
      ],
    },
    {
      heading: "6. Factors affecting the choice of system",
      paragraphs: [
        "A country’s choice of economic system depends on its history, its political ideology, its culture, its natural resources, its level of development and the capacity of its government to run services. A government that wants to control key sectors such as energy may choose state ownership of them, while a government that values private enterprise may rely more on markets. The choice is a matter of priorities, and no single system suits every country.",
      ],
      table: {
        caption: "Comparison of the main economic systems",
        head: ["System", "Who owns the means of production", "Who decides what is produced", "Main advantage", "Main disadvantage"],
        rows: [
          ["Capitalism", "Private individuals and firms", "Consumers and firms, through the market", "Efficiency and choice", "Unequal incomes"],
          ["Socialism", "The state", "State planners", "Reduces inequality", "Shortages and weak incentives"],
          ["Mixed economy", "Both private individuals and the state", "The market and the state together", "Combines market efficiency with state protection", "Conflict between sectors and risk of corruption"],
          ["Welfarism", "Depends on the system it is combined with", "Depends on the system it is combined with", "Protects citizens from poverty and ill health", "High taxes and dependence on state support"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "An economic system answers three questions: what to produce, how to produce, and for whom.",
    "Capitalism relies on private ownership and the price mechanism.",
    "Socialism relies on state ownership and central planning.",
    "A mixed economy combines private and state ownership, and Nigeria is usually described as one.",
    "Welfarism is a government aim to protect citizens’ welfare, not a complete economic system on its own.",
    "Every system has advantages and disadvantages, and the choice depends on a country’s circumstances.",
  ],
  summary:
    "An economic system is the way a society organises production, distribution and consumption, and it answers what, how and for whom. Capitalism relies on private ownership and the price mechanism, while socialism relies on state ownership and central planning. A mixed economy combines both, and welfarism is a government commitment to citizens’ welfare that is usually added to another system. Each system has advantages and disadvantages, and the choice depends on history, ideology, resources and government capacity.",
  quick: {
    intro: "Week 4 revision sheet. The economic systems, their features and their trade-offs.",
    blocks: [
      {
        heading: "1. Basic questions",
        points: [
          "What to produce, how to produce, for whom.",
          "Each system answers these through ownership, prices and government role.",
        ],
      },
      {
        heading: "2. The systems",
        points: [
          "Capitalism: private ownership, price mechanism, profit motive.",
          "Socialism: state ownership, central planning, fairer sharing.",
          "Mixed economy: private and state ownership together.",
          "Welfarism: government responsibility for welfare services.",
        ],
        warning: "Welfarism is not a complete system on its own. It is a goal added to another system.",
      },
      {
        heading: "3. Choosing a system",
        points: [
          "History, ideology, culture, natural resources, level of development, government capacity.",
        ],
      },
    ],
    likely: [
      { question: "What are the three basic economic questions?", answer: "What to produce, how to produce, and for whom to produce." },
      { question: "What is the main feature of capitalism?", answer: "Private ownership of the means of production and allocation of resources through the price mechanism." },
      { question: "What is the main feature of socialism?", answer: "State ownership of the major means of production and central planning." },
      { question: "What is a mixed economy?", answer: "A system that combines private and state ownership and activity." },
      { question: "What is welfarism?", answer: "The government’s responsibility for the welfare of citizens, through services such as health and education." },
      { question: "Name one factor that affects the choice of economic system.", answer: "Any one of: history, political ideology, culture, natural resources, level of development, government capacity." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "An economic system is best defined as", options: ["the way a society organises production, distribution and consumption", "a single government department that manages public money", "the money used in a country for buying and selling goods", "a list of the prices of goods sold in a particular market"], answer: "A", explanation: "An economic system is the overall method a society uses to produce, share and consume goods and services." },
    { number: 2, kind: "Objective", prompt: "In capitalism, the means of production are mainly owned by", options: ["the state, through its ministries and public corporations", "international bodies that lend money to governments", "trade unions that bargain on behalf of their members", "private individuals and firms"], answer: "D", explanation: "Capitalism is based on private ownership of land, factories and machines." },
    { number: 3, kind: "Objective", prompt: "In a pure capitalist economy, decisions about what to produce are mainly made through", options: ["a government planning office that sets output targets each year", "the price mechanism, guided by consumers and producers", "the trade union that negotiates pay for its members", "the central bank, through its monetary policy decisions"], answer: "B", explanation: "Demand from consumers and supply from producers set prices, and these signals guide what is produced." },
    { number: 4, kind: "Objective", prompt: "The central feature of socialism is", options: ["private ownership of land and of the major farms in the country", "unlimited competition between firms in every market", "state ownership of the major means of production", "the absence of any government involvement in the economy"], answer: "C", explanation: "Socialism places the major means of production under state ownership." },
    { number: 5, kind: "Objective", prompt: "A mixed economy is one in which", options: ["only private firms operate and the state takes no part", "only the state operates and private firms are not allowed", "no prices are charged for goods or services in the market", "both the private sector and the state operate"], answer: "D", explanation: "A mixed economy has both a private sector and a state sector." },
    { number: 6, kind: "Objective", prompt: "Welfarism is best described as", options: ["a system in which the state owns all industries", "a commitment by government to protect the welfare of citizens", "a system in which all trade is banned", "a system without taxation"], answer: "B", explanation: "Welfarism is the principle that government should provide for the welfare of its citizens." },
    { number: 7, kind: "Objective", prompt: "A major advantage of capitalism is", options: ["efficiency and a wide choice of goods", "equal incomes for all", "the absence of any need for prices", "guaranteed employment for every citizen"], answer: "A", explanation: "Competition between private firms encourages efficiency, and the range of goods available is usually wide." },
    { number: 8, kind: "Objective", prompt: "A major disadvantage of socialism is", options: ["high levels of competition that keep prices very low for buyers", "shortages and inefficiency that can arise from central planning", "rapid innovation driven by competition between private firms", "private ownership of the major industries of the country"], answer: "B", explanation: "Central planners may misjudge demand, and weak incentives can lead to shortages and inefficiency." },
    { number: 9, kind: "Objective", prompt: "Which factor is most likely to influence the adoption of an economic system?", options: ["the colour of the national flag", "the season of the year", "the number of cars in the capital", "a country’s history and political ideology"], answer: "D", explanation: "History, ideology, resources and development shape the economic system a country chooses." },
    { number: 10, kind: "Objective", prompt: "In a mixed economy, the government’s role typically includes", options: ["abolishing all private firms", "setting every price in every shop", "providing public goods and regulating the market", "stopping all trade with other countries"], answer: "C", explanation: "The government provides public goods and regulates markets, while private firms produce most ordinary goods." },
    { number: 11, kind: "Objective", prompt: "An advantage of a mixed economy is that it", options: ["combines the efficiency of markets with state provision of public services", "has no government involvement in the running of the economy at all", "prevents all inequality between rich and poor households in the country", "removes all taxes that households and firms would otherwise have to pay"], answer: "A", explanation: "The mixed economy keeps market efficiency while the state provides services that markets may neglect." },
    { number: 12, kind: "Objective", prompt: "The main source of finance for welfare services in a welfare state is", options: ["the sale of private shares", "taxation", "bank loans from private firms only", "donations from foreign firms"], answer: "B", explanation: "Welfare services are mainly paid for from taxes collected by the government." },
    { number: 13, kind: "Objective", prompt: "Central planning is a feature of", options: ["socialism", "capitalism", "a free market only", "private limited companies"], answer: "A", explanation: "In socialism, a central authority plans what is produced and how it is shared." },
    { number: 14, kind: "Objective", prompt: "In a capitalist system, the profit motive", options: ["is removed by the government through strict regulation of prices", "means that all prices are fixed by law for every product sold", "stops firms from investing in new machines and new products", "encourages firms to produce what consumers want"], answer: "D", explanation: "Firms seek profit, so they have reason to produce goods that consumers are willing to buy." },
    { number: 15, kind: "Objective", prompt: "Which question is answered by an economic system?", options: ["What is the exchange rate today?", "How many years a student stays in school?", "What is the name of the head of state?", "For whom are goods produced?"], answer: "D", explanation: "Deciding who receives the goods produced is one of the three basic economic questions." },
    { number: 16, kind: "Theory", prompt: "Define an economic system, and state the three basic economic questions that it answers.", answer: "An economic system is the way a society organises the production, distribution and consumption of goods and services. The three basic questions are: what to produce, how to produce, and for whom the goods are produced." },
    { number: 17, kind: "Theory", prompt: "Distinguish between capitalism and socialism, giving two features of each.", answer: "Capitalism is based on private ownership of the means of production and on the price mechanism, with firms motivated by profit. Socialism is based on state ownership of the major means of production and on central planning. Two features of capitalism are private ownership and competition; two features of socialism are state ownership and central planning of output." },
    { number: 18, kind: "Theory", prompt: "Outline three factors that a country may consider before it adopts an economic system.", answer: "A country may consider its history, for example a past of state control of industries; its political ideology; its natural resources; its level of development; its culture; and the capacity of its government to run public services. Any three of these are acceptable." },
    { number: 19, kind: "Theory", prompt: "Justify one advantage and one disadvantage of a mixed economy.", answer: "An advantage is that a mixed economy combines the efficiency of private firms with the protection of the state, which provides public goods and services. A disadvantage is that the two sectors may conflict, and state enterprises may suffer from bureaucracy or corruption, which reduces their efficiency." },
    { number: 20, kind: "Theory", prompt: "Explain why welfarism is not a complete economic system on its own, and say how it is usually combined with another system.", answer: "Welfarism sets out the government’s responsibility for citizens’ welfare, but it does not say who owns the means of production or how output is decided. It is therefore usually combined with capitalism or a mixed economy, which provide the ownership and market arrangements." },
  ] as PracticeQuestion[],
};
