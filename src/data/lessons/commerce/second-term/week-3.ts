import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondCommerceWeek3: Lesson = {
  id: "ss1-second-commerce-week-3",
  week: "Week 03",
  title: "Features and advantages of large and small retailers",
  subtitle: "Describe the main features of small-scale and large-scale retailers, and explain the advantages and disadvantages each one has.",
  source: "Written by Edify for the SS1 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the main features of a small-scale retailer.",
    "Describe the main features of a large-scale retailer.",
    "Explain the advantages a small-scale retailer has over a large-scale retailer.",
    "Explain the advantages a large-scale retailer has over a small-scale retailer.",
    "State one disadvantage of each type of retailer and explain why it arises.",
  ],
  sections: [
    {
      heading: "1. Features of small-scale retailers",
      paragraphs: [
        "A feature is a characteristic that describes how a business is run. Small-scale retailers are usually owned and managed by one person, who does the buying, selling and keeping of accounts. Capital is small, so the stock is small and the range of goods is limited. The owner often knows the customers by name.",
        "Because the owner makes every decision, the business can change quickly. If a customer in a market asks for a new product, the trader can order it the same day. Prices are often agreed by bargaining, and the trader may be willing to sell on credit to a trusted customer.",
      ],
      points: [
        "Owner-managed, with the owner doing most of the work.",
        "Small capital, small stock and a limited range of goods.",
        "Personal contact with customers, and prices that can be bargained.",
        "Quick decisions, because there is no head office to consult.",
      ],
    },
    {
      heading: "2. Features of large-scale retailers",
      paragraphs: [
        "A large-scale retailer has a formal organisation. The business is divided into departments, such as purchasing, sales, accounts and personnel, and each department has its own manager. Decisions are recorded in writing and the accounts are kept by trained staff.",
        "Large-scale retailers have large capital, so they can hold big stocks and a wide range of goods. They buy in bulk, sell at fixed prices shown on the goods, and can spend money on advertising and on the design of their stores. Many have a brand that is known across the country.",
      ],
      points: [
        "Formal organisation with departments and managers.",
        "Large capital, big stocks and a wide range of goods.",
        "Bulk buying, fixed prices and branding.",
      ],
    },
    {
      heading: "3. Advantages of small-scale retailers",
      paragraphs: [
        "Small-scale retailers are close to the customer. They are easy to set up, need little capital and can start with a few goods. They can open at times that suit local people, and they can serve customers who cannot travel to a supermarket. The table sets out their main advantages and the reason for each.",
      ],
      table: {
        caption: "Advantages of small-scale retailers",
        head: ["Advantage", "Reason"],
        rows: [
          ["Personal service", "The owner knows the customers and can give advice"],
          ["Easy to start", "Little capital and few formal rules are needed"],
          ["Flexible hours", "The owner can open and close when customers need the goods"],
          ["Nearness to customers", "Goods are sold at the doorstep, a roadside or a market"],
        ],
      },
    },
    {
      heading: "4. Advantages of large-scale retailers",
      paragraphs: [
        "Large-scale retailers gain from their size. Because they buy in large quantities, they can often get lower prices from producers and wholesalers, and this can allow them to sell at lower prices to customers. A wide range of goods under one roof saves the customer time, since everything can be bought in one visit.",
        "A chain store can spread the cost of advertising and head office services across all its branches, so each branch pays only a part of that cost. Large businesses can also employ specialists, such as accountants and buyers, who may make better decisions than a single owner with little time.",
      ],
      points: [
        "Bulk buying can lower the unit cost of goods.",
        "A wide range of goods under one roof saves the customer time.",
        "Shared advertising and head office costs across many branches.",
        "Specialist staff, such as accountants and buyers.",
      ],
    },
    {
      heading: "5. Disadvantages of each type",
      paragraphs: [
        "Small-scale retailers have limited capital, so they cannot hold large stocks or survive a long period with few sales. They may also have poor records, which makes it hard to know whether they are making a profit. Large-scale retailers need large capital and must pay many staff, so high costs can cause losses if sales fall. Their size can also make them slow to respond to the tastes of a particular area.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Small-scale retailers are usually owner-managed, so decisions can be made quickly.",
    "Large-scale retailers have a formal organisation with departments and managers.",
    "Bulk buying can lower the cost of goods to a large-scale retailer.",
    "A chain store shares advertising and head office costs across its branches.",
    "Small-scale retailers can offer personal service and bargaining with customers.",
    "High fixed costs such as wages and rent can cause a large retailer to lose money if sales fall.",
  ],
  summary:
    "Small-scale retailers are owner-managed, with small capital, personal service and flexible hours. Large-scale retailers have formal organisation, large capital, bulk buying and a wide range of goods. The small trader wins on closeness and flexibility, and the large retailer wins on lower unit costs and a wider choice. Each type has a weakness: limited capital for the small trader, and high costs and slow response for the large one.",
  quick: {
    intro: "Week 3 revision sheet. Features, advantages and disadvantages of both types.",
    blocks: [
      {
        heading: "1. Features",
        points: [
          "Small-scale: owner-managed, small capital, limited range, bargaining.",
          "Large-scale: departments, large capital, wide range, fixed prices, branding.",
        ],
      },
      {
        heading: "2. Advantages",
        points: [
          "Small-scale: personal service, easy to start, flexible hours.",
          "Large-scale: bulk buying, shared costs, one-stop shopping, specialist staff.",
        ],
      },
      {
        heading: "3. Disadvantages",
        points: [
          "Small-scale: limited capital, small stock, weak records.",
          "Large-scale: high fixed costs, slow to respond to local tastes.",
        ],
        warning: "Fixed costs are paid whether sales are high or low.",
      },
    ],
    likely: [
      { question: "Who usually manages a small-scale retailer?", answer: "The owner, often with help from family members." },
      { question: "How is a large-scale retailer organised?", answer: "In departments, each with its own manager, and with written records." },
      { question: "Why can a large retailer sell at lower prices?", answer: "It buys in bulk, so the unit cost of goods is lower." },
      { question: "What is one advantage of a small retailer?", answer: "Personal service, since the owner knows the customers." },
      { question: "What is one disadvantage of a small retailer?", answer: "Limited capital, so only a small stock can be held." },
      { question: "What is one disadvantage of a large retailer?", answer: "High fixed costs such as wages and rent, which must be paid even when sales fall." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A small-scale retailer is usually managed by", options: ["a board of directors", "a government agency", "a team of departmental managers", "the owner, often with family help"], answer: "D", explanation: "One person makes most of the decisions in a small business." },
    { number: 2, kind: "Objective", prompt: "Which feature is typical of a small-scale retailer?", options: ["decisions made quickly by the owner", "a large stock held in several warehouses", "a formal board meeting for each purchase", "prices fixed by a head office abroad"], answer: "A", explanation: "There is no head office to consult, so the owner can act at once." },
    { number: 3, kind: "Objective", prompt: "A key advantage of a small-scale retailer is that it allows", options: ["a board of directors to approve each sale","a stock of goods held in several states","personal contact and bargaining with customers","prices to be fixed by the government"], answer: "C", explanation: "The owner can talk to the customer and agree a price." },
    { number: 4, kind: "Objective", prompt: "A large-scale retailer can often sell at lower prices because it", options: ["pays higher prices to producers","sells only to regular customers on credit","buys in bulk and gets discounts from suppliers","has no competitors in its area"], answer: "C", explanation: "Buying in large quantities lowers the cost of each unit." },
    { number: 5, kind: "Objective", prompt: "Large-scale retailers can employ specialist managers because they have", options: ["a single owner who keeps no records","large capital and many staff","only one kind of goods to sell","a small shop with no staff"], answer: "B", explanation: "Specialists are paid from the capital and income of the larger business." },
    { number: 6, kind: "Objective", prompt: "A main disadvantage of a small-scale retailer is its", options: ["limited capital, so only a small stock","a need for a large number of trained managers","need to employ a board of directors","an inability to serve a large crowd each day"], answer: "A", explanation: "A small capital base means a small stock and little room for losses." },
    { number: 7, kind: "Objective", prompt: "A disadvantage of large-scale retailers is that they", options: ["are very flexible in what they choose to sell","have no shop premises or fixed address","sell only in small amounts to households","need large capital and respond slowly to local tastes"], answer: "D", explanation: "A big organisation takes longer to change its stock and its decisions." },
    { number: 8, kind: "Objective", prompt: "Which of these is an advantage of a large-scale store to customers?", options: ["goods are sold only on credit","the store charges higher prices than hawkers","customers must pay in advance for every item","a wide range of goods is found under one roof"], answer: "D", explanation: "The customer can buy many kinds of goods in one visit." },
    { number: 9, kind: "Objective", prompt: "Bargaining over prices is more common with", options: ["large-scale retailers with fixed price tags", "small-scale retailers such as market traders", "mail-order houses that publish catalogues", "chain stores in shopping malls"], answer: "B", explanation: "Prices in a market are often agreed between the buyer and the trader." },
    { number: 10, kind: "Objective", prompt: "A small-scale retailer can change its stock quickly because it", options: ["holds a small stock and the owner decides quickly", "must follow a fixed plan from head office", "has many branches to coordinate", "cannot buy goods without a bank loan"], answer: "A", explanation: "A small stock is easier to change, and the owner needs no approval." },
    { number: 11, kind: "Objective", prompt: "A large-scale retailer usually has a formal organisation with", options: ["one trader making all decisions alone","only family members as workers","no written rules for its staff","departments and managers responsible for them"], answer: "D", explanation: "Departments such as purchasing and accounts each have a manager." },
    { number: 12, kind: "Objective", prompt: "Why do large-scale retailers often open many branches?", options: ["so that goods can be sold at a higher price","so that they can pay lower wages to staff","so one branch’s loss does not close the rest","so that they can compete with hawkers in the street"], answer: "C", explanation: "Spreading the business across many places reduces the risk of one bad location." },
    { number: 13, kind: "Objective", prompt: "The main weakness of a hawker’s business is that it has", options: ["a large number of fixed shop premises","very small capital, so only a small stock","high rent for a fixed shop in town","no way to reach customers by road"], answer: "B", explanation: "A hawker carries only what can be bought and carried by one person." },
    { number: 14, kind: "Objective", prompt: "A chain store can spread the cost of advertising across", options: ["all its branches, so each pays less","the customers who buy the goods","the wholesaler’s warehouse only","the government’s annual budget"], answer: "A", explanation: "One advertising campaign can promote every branch at once." },
    { number: 15, kind: "Objective", prompt: "Which feature belongs to a small-scale retailer rather than a large one?", options: ["many branches share one stock list", "a board of directors approves every purchase", "the store is divided into departments", "the owner often does the buying and selling personally"], answer: "D", explanation: "A small business is often run hands on by its owner." },
    { number: 16, kind: "Theory", prompt: "Describe three main features of a small-scale retailer.", answer: "A small-scale retailer is owner-managed, so the owner does most of the buying, selling and record keeping. It has small capital, so its stock and range of goods are limited. It offers personal contact with customers, and prices can often be bargained. Decisions are quick because there is no head office to consult." },
    { number: 17, kind: "Theory", prompt: "Describe three main features of a large-scale retailer.", answer: "A large-scale retailer has a formal organisation divided into departments, each with a manager. It has large capital, which allows a big stock and a wide range of goods. It buys in bulk, sells at fixed prices shown on the goods, and often has a brand known across the country." },
    { number: 18, kind: "Theory", prompt: "Explain two advantages a small-scale retailer has over a large-scale retailer.", answer: "First, the small retailer gives personal service, because the owner knows the customers and can advise them. Second, it is easy to start and flexible, since it needs little capital and the owner can open at hours that suit local people. The owner can also change the stock quickly without waiting for approval." },
    { number: 19, kind: "Theory", prompt: "Explain two advantages a large-scale retailer has over a small-scale retailer.", answer: "First, the large retailer can buy in bulk and so pay a lower unit cost, which allows it to offer lower prices. Second, it offers a wide range of goods under one roof, so customers can buy everything in one visit. It can also share advertising and head office costs across its branches." },
    { number: 20, kind: "Theory", prompt: "State one disadvantage of a small-scale retailer and one disadvantage of a large-scale retailer. Explain why each arises.", answer: "A small-scale retailer has limited capital, so it cannot hold large stocks or survive a long period of low sales. A large-scale retailer has high fixed costs such as wages and rent, which must be paid even when sales fall, so it can make losses. Its size can also make it slow to respond to the tastes of a particular area." },
  ] as PracticeQuestion[],
};
