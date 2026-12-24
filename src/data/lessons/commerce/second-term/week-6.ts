import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondCommerceWeek6: Lesson = {
  id: "ss1-second-commerce-week-6",
  week: "Week 06",
  title: "Foreign trade: types, advantages and barriers",
  subtitle: "Define foreign trade, explain bilateral and multilateral trade, weigh its advantages and disadvantages, and describe the barriers that restrict it.",
  source: "Written by Edify for the SS1 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define foreign trade and explain why countries trade with one another.",
    "Distinguish between bilateral and multilateral foreign trade, with examples.",
    "Explain the advantages and disadvantages of foreign trade to a country.",
    "Explain dumping and the risks it poses to local producers.",
    "Describe the barriers to foreign trade and explain how each one affects a trader.",
  ],
  sections: [
    {
      heading: "1. Meaning of foreign trade",
      paragraphs: [
        "Foreign trade, also called international trade, is the buying and selling of goods and services between countries. When goods leave a country and are sold abroad, they are exports. When goods come into a country from abroad, they are imports. Both are part of foreign trade.",
        "Countries trade because no country can produce everything it needs. Some countries have rich farmland, others have oil or minerals, and others have skilled workers or machinery. By trading the goods they produce well for the goods they lack, countries get more goods overall than they could produce alone.",
      ],
    },
    {
      heading: "2. Types of foreign trade",
      paragraphs: [
        "Foreign trade is classified by the number of countries involved. Bilateral trade takes place between two countries only. The two countries often agree the terms of trade, such as which goods may be traded and the tax to be charged, in a formal trade agreement.",
        "Multilateral trade takes place among several countries, often within a regional group that agrees common rules. The West African member states of the Economic Community of West African States (ECOWAS) trade with one another under shared arrangements. Multilateral trade lets a country deal with many partners under the same rules, rather than negotiating separately with each one.",
      ],
      table: {
        caption: "Bilateral and multilateral foreign trade",
        head: ["Feature", "Bilateral trade", "Multilateral trade"],
        rows: [
          ["Number of countries", "Two", "Several"],
          ["Basis of trade", "A deal between the two countries", "Shared rules within a group or agreement"],
          ["Negotiation", "Each pair of countries negotiates on its own", "One set of rules applies to all members"],
          ["Example", "Two countries agreeing terms for trade in particular goods", "Members of a regional group trading under common rules"],
        ],
      },
    },
    {
      heading: "3. Advantages and disadvantages of foreign trade",
      paragraphs: [
        "Foreign trade brings goods that cannot be made at home, so consumers have more choice. It gives access to larger markets, so producers can sell more than the home market would absorb. Exports earn foreign exchange, which is the foreign currency used to pay for imports. Foreign trade can also bring in new technology and machinery, create jobs in export industries and make home producers work harder to meet world standards.",
        "The disadvantages are equally real. A country that depends heavily on imported goods may find its money leaving the country faster than it comes in. Cheap imports can drive local producers out of business. Dumping, which is selling goods abroad at a price below their cost or below the price charged at home, is one way that foreign producers can harm local industry. A country that relies on a few exports is also exposed when world prices fall.",
      ],
      points: [
        "Advantages: more choice, larger markets, foreign exchange, new technology, jobs.",
        "Disadvantages: over-dependence on imports, pressure on local producers, dumping, exposure to world prices.",
      ],
    },
    {
      heading: "4. Barriers to foreign trade",
      paragraphs: [
        "A barrier to trade is anything that makes it harder, slower or more costly to trade with other countries. Some barriers are set by governments, such as tariffs, quotas and exchange control. Others arise from the conditions in which trade takes place, such as poor roads and ports, differences in language, and political instability. Traders must allow for these barriers when they price their goods and plan their shipments.",
      ],
      table: {
        caption: "Barriers to foreign trade and their effect on the trader",
        head: ["Barrier", "What it is", "Effect on the trader"],
        rows: [
          ["Customs procedures", "Many forms and checks before goods are cleared", "Delays and extra costs"],
          ["Language", "Differences in language on contracts and labels", "Misunderstandings and errors in orders"],
          ["Unfamiliar laws", "Different trade rules in the other country", "Extra cost to learn and follow the rules"],
          ["Exchange control", "Government rules on buying foreign currency", "Difficulty in paying for imports"],
          ["Poor infrastructure", "Bad roads, ports and unreliable power", "Delays and higher costs of moving goods"],
          ["Political instability", "Unrest or sudden changes of policy", "Risk to shipments and to payment"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Foreign trade is trade between countries; exports leave a country and imports come into it.",
    "Bilateral trade is between two countries; multilateral trade is among several countries under common rules.",
    "Dumping is selling goods abroad at a price below their cost or below the home price.",
    "Exports earn foreign exchange, which pays for imports.",
    "Poor roads, ports and power supply are barriers because they delay and raise the cost of trade.",
    "Exchange control makes it harder for a trader to get foreign currency to pay for imports.",
  ],
  summary:
    "Foreign trade is the buying and selling of goods and services between countries, and it exists because no country can produce everything it needs. Bilateral trade involves two countries, while multilateral trade involves several under shared rules. It brings choice, markets, foreign exchange and new technology, but it can also cause over-dependence and harm local producers through dumping. Barriers such as customs procedures, language, exchange control and poor infrastructure make trade harder and costlier.",
  quick: {
    intro: "Week 6 revision sheet. Foreign trade, its types, its gains and risks, and its barriers.",
    blocks: [
      {
        heading: "1. Meaning and types",
        points: [
          "Foreign trade: buying and selling between countries. Exports and imports.",
          "Bilateral: two countries. Multilateral: several countries under common rules.",
        ],
      },
      {
        heading: "2. Advantages and disadvantages",
        points: [
          "Advantages: choice, larger markets, foreign exchange, technology, jobs.",
          "Disadvantages: over-dependence on imports, dumping, harm to local producers.",
        ],
      },
      {
        heading: "3. Barriers",
        points: [
          "Customs procedures, language, unfamiliar laws and exchange control.",
          "Poor roads, ports, power and political instability.",
        ],
        warning: "Dumping is selling below cost abroad. It is not the same as a bargain sale at home.",
      },
    ],
    likely: [
      { question: "What is foreign trade?", answer: "The buying and selling of goods and services between countries." },
      { question: "What is bilateral trade?", answer: "Trade between two countries only." },
      { question: "What is multilateral trade?", answer: "Trade among several countries under shared rules or a common arrangement." },
      { question: "What is dumping?", answer: "Selling goods abroad at a price below their cost or below the home price." },
      { question: "What is foreign exchange?", answer: "Foreign currency earned from exports and used to pay for imports." },
      { question: "Name two barriers to foreign trade.", answer: "Customs procedures, language, unfamiliar laws, exchange control, poor infrastructure or political instability." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Foreign trade is the trade between", options: ["a shop and its neighbours","traders in the same town","two or more countries","a bank and its own depositors"], answer: "C", explanation: "The defining feature is that the buyer and seller are in different countries." },
    { number: 2, kind: "Objective", prompt: "Bilateral trade takes place between", options: ["a producer and a consumer", "many countries in one group", "a country and its own states", "two countries"], answer: "D", explanation: "Bi means two; the trade involves only two countries." },
    { number: 3, kind: "Objective", prompt: "Multilateral trade is trade among", options: ["two traders in one town or country","several countries trading under common rules","a retailer and a hawker in one market","a producer and its own raw material supplier"], answer: "B", explanation: "Multi means many, and the rules are shared by the group." },
    { number: 4, kind: "Objective", prompt: "Which of these is an advantage of foreign trade to a country?", options: ["foreign trade removes the need for import duties","local producers face no new competition","goods not produced at home become available","prices of home-made goods always fall"], answer: "C", explanation: "Trade brings in goods that the country cannot produce, or cannot produce cheaply." },
    { number: 5, kind: "Objective", prompt: "A disadvantage of foreign trade is that it can lead to", options: ["a fall in the number of customers at home","over-dependence on imported goods","the closure of local markets","a rise in local production"], answer: "B", explanation: "A country that imports too much may rely on other nations for basic goods." },
    { number: 6, kind: "Objective", prompt: "Dumping means", options: ["storing goods in a bonded warehouse","throwing unsold waste goods into the sea","selling goods abroad below cost or home price","buying goods from many countries together"], answer: "C", explanation: "Dumping is an unfair pricing practice that harms local producers." },
    { number: 7, kind: "Objective", prompt: "Exchange control is a barrier because it", options: ["increases the number of foreign buyers","lowers the cost of all imported goods","removes the need for any trade documents","makes it harder to get foreign currency for imports"], answer: "D", explanation: "Government limits on foreign currency can delay payment for imports." },
    { number: 8, kind: "Objective", prompt: "Unfamiliar trade laws in another country are a barrier because traders", options: ["gain more buyers in the local market","pay lower import duty on every item","must learn and follow the rules, at extra cost","can ship goods with fewer forms"], answer: "C", explanation: "Each country has its own requirements that the trader must understand." },
    { number: 9, kind: "Objective", prompt: "Poor roads and ports are barriers to foreign trade because they", options: ["raise the cost and delay the movement of goods","lower the cost of shipping and insurance","make goods cheaper for buyers abroad","increase exports for all firms"], answer: "A", explanation: "Slow and unreliable transport adds time and expense to every shipment." },
    { number: 10, kind: "Objective", prompt: "A trader who needs foreign currency to pay for imports may face a barrier called", options: ["bulk buying", "exchange control", "self-service", "after-sales service"], answer: "B", explanation: "Exchange control is the government’s rule on buying and selling foreign currency." },
    { number: 11, kind: "Objective", prompt: "The main reason countries trade with one another is that", options: ["shipping costs are the same everywhere","all countries have the same climate","trade within a country is limited to markets","no country can produce every good it needs"], answer: "D", explanation: "Countries trade to obtain goods they lack and to sell goods they produce well." },
    { number: 12, kind: "Objective", prompt: "Foreign exchange earned from exports is useful because it", options: ["pays for imports","is kept only as coins at home","can be spent only in the country of origin","lowers the price of local goods"], answer: "A", explanation: "The money earned from exports is used to buy goods from abroad." },
    { number: 13, kind: "Objective", prompt: "Political instability in a trading partner is a barrier because it", options: ["lowers the price of imports for buyers","creates risk to shipments and to payment","makes all trade cheaper for importers","makes shipments arrive ahead of schedule"], answer: "B", explanation: "Sudden changes of government or policy can stop or delay trade." },
    { number: 14, kind: "Objective", prompt: "Foreign trade can help a country by", options: ["raising the price of all its exports","closing its local ports","bringing in new technology and machinery","reducing its number of trade partners to one"], answer: "C", explanation: "Imports of machinery and know-how can raise a country’s productivity." },
    { number: 15, kind: "Objective", prompt: "Language differences are a barrier to foreign trade because", options: ["languages make ships travel faster","contracts and labels may be misunderstood","all buyers in the trade speak one language","they remove the need for customs checks"], answer: "B", explanation: "A wrong word in an order or a contract can lead to a costly mistake." },
    { number: 16, kind: "Theory", prompt: "Define foreign trade and explain why countries trade with one another.", answer: "Foreign trade is the buying and selling of goods and services between countries. Exports are goods sold to other countries, and imports are goods bought from them. Countries trade because no single country can produce everything it needs, so each sells the goods it produces well and buys the goods it lacks." },
    { number: 17, kind: "Theory", prompt: "Distinguish between bilateral and multilateral foreign trade, giving one example of each.", answer: "Bilateral trade takes place between two countries, usually under a trade agreement that they negotiate between themselves. Multilateral trade takes place among several countries, usually under common rules shared by a group. An example of bilateral trade is two countries agreeing terms for trade in particular goods. An example of multilateral trade is trade among members of a regional group such as ECOWAS." },
    { number: 18, kind: "Theory", prompt: "Give three advantages of foreign trade to a country.", answer: "First, consumers gain goods that cannot be produced at home, so they have more choice. Second, producers gain access to larger markets and can sell more. Third, exports earn foreign exchange that pays for imports. Foreign trade can also bring new technology and create jobs in export industries." },
    { number: 19, kind: "Theory", prompt: "Explain two disadvantages of foreign trade to a country.", answer: "First, over-dependence on imports can drain foreign exchange and leave the country exposed if supplies are cut. Second, cheap imports, or dumping, can drive local producers out of business, which leads to job losses at home. A country that depends on a few exports is also exposed to falls in world prices." },
    { number: 20, kind: "Theory", prompt: "Explain three barriers to foreign trade and state how each one affects a trader.", answer: "Customs procedures involve many forms and checks, which cause delays and extra costs. Exchange control limits the foreign currency a trader can obtain, which makes it difficult to pay for imports. Poor infrastructure, such as bad roads and ports, delays shipments and raises the cost of moving goods. Each barrier makes trade slower or more expensive." },
  ] as PracticeQuestion[],
};
