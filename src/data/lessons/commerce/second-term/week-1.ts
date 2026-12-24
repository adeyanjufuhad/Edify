import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondCommerceWeek1: Lesson = {
  id: "ss1-second-commerce-week-1",
  week: "Week 01",
  title: "Home trade: small-scale and large-scale retailers",
  subtitle: "Define trade, home trade and retail trade, then compare small-scale retailers such as hawkers and mobile shops with large-scale retailers such as supermarkets and mail-order houses.",
  source: "Written by Edify for the SS1 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define trade, home trade and retail trade, and explain how they are linked.",
    "Identify small-scale retailers and describe how each one operates.",
    "Identify large-scale retailers and describe how each one operates.",
    "Compare small-scale and large-scale retailers using their capital, staff, premises and goods.",
    "Explain why retailers are needed between producers, wholesalers and consumers.",
  ],
  sections: [
    {
      heading: "1. Key terms: trade, home trade and retail trade",
      paragraphs: [
        "Trade is the buying and selling of goods and services. Goods are things you can touch, such as rice, shoes or cement. Services are work done for a person, such as transport, banking or hairdressing.",
        "Home trade is trade carried on within a country’s own borders. A trader in Kano who sells to a customer in Kano is taking part in home trade. Foreign trade, which is trade between countries, is taught in later weeks.",
        "Retail trade is the selling of goods in small quantities directly to the final consumer. A consumer is the person who buys goods for his or her own use. A retailer is the trader who does this. Mrs Bello buys a carton of 24 bottles of soft drink from a wholesaler and sells the bottles one at a time from her shop. She is a retailer, and her customers are consumers.",
      ],
    },
    {
      heading: "2. Small-scale retailers",
      paragraphs: [
        "Small-scale retailers sell small quantities to the public. They usually need little capital, are often run by the owner with the help of family members, and keep few records. Many of them are found in every town and village in Nigeria, so they are close to the customer.",
        "Hawkers are small-scale retailers who move from place to place, often on foot, carrying their goods on the head, in a tray or on a hand cart. They sell door to door or at busy roadsides. A mobile shop is a van, cart or bicycle stocked with goods and driven or pushed to where customers live. Both give customers the goods at their doorstep.",
        "Kiosks and table-top traders have a fixed place but a very small one. A kiosk is a small stall or box from which airtime, drinks and household items are sold. A table-top trader sets out goods on a table in a market.",
      ],
      points: [
        "Hawker: moves from place to place with goods on the head, a tray or a hand cart.",
        "Mobile shop: a van, cart or bicycle that takes goods to the customer.",
        "Kiosk or table-top trader: a fixed but small place of sale.",
      ],
    },
    {
      heading: "3. Large-scale retailers",
      paragraphs: [
        "Large-scale retailers buy in bulk, have large capital, employ many workers and sell a wide range of goods. They usually have a large store or a chain of stores. Their prices are often shown on the goods or on shelf labels.",
        "A supermarket is a self-service store that sells foodstuffs, drinks and household goods under one roof. Customers pick goods from the shelves and pay at a till. A departmental store is divided into sections, such as clothing, footwear and electronics, each with its own staff. A chain store is one owner running many branches that sell the same goods.",
        "A mail-order house sells goods to customers who are far away. The customer chooses from a catalogue, places an order by post or by a written form, and the goods are delivered to the customer’s address. The customer usually pays on delivery or in advance.",
      ],
    },
    {
      heading: "4. Comparing small-scale and large-scale retailers",
      paragraphs: [
        "The table below sets the two types side by side. Notice that the differences come from one main fact: the small-scale retailer deals in small amounts, so it needs less money, fewer staff and less space.",
      ],
      table: {
        caption: "Small-scale and large-scale retailers compared",
        head: ["Feature", "Small-scale retailer", "Large-scale retailer"],
        rows: [
          ["Capital needed", "Small, often the owner’s savings", "Large, from shareholders or bank loans"],
          ["Quantity sold at a time", "Small", "Large"],
          ["Premises", "None for hawkers; a small stall or kiosk for others", "A large store or a chain of stores"],
          ["Range of goods", "Limited", "Wide"],
          ["Staff", "The owner, family or a few helpers", "Many workers, organised into departments"],
          ["Prices", "Often bargained with the customer", "Fixed price tags on the goods"],
        ],
      },
    },
    {
      heading: "5. Why retailers matter",
      paragraphs: [
        "Producers make goods in large amounts, often in factories far from the customer. Wholesalers buy these goods in bulk and sell them in larger lots to retailers. Retailers are the last trader in this chain. They break bulk, which means they divide large quantities into small units that a consumer can afford. They also put goods where customers are, and they tell wholesalers and producers which goods sell well and which do not.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Retail trade means selling in small quantities directly to the final consumer.",
    "A hawker moves from place to place; a mobile shop is a van, cart or bicycle that takes goods to customers.",
    "Large-scale retailers buy in bulk, have large capital and employ many staff.",
    "A chain store is one owner with many branches selling the same goods.",
    "A mail-order house delivers goods to the customer after an order from a catalogue.",
    "Retailers break bulk, which means dividing large quantities into small units.",
  ],
  summary:
    "Trade is buying and selling, and home trade is trade within a country’s borders. Retail trade sells in small quantities to the final consumer. Small-scale retailers such as hawkers, mobile shops and kiosks need little capital, while large-scale retailers such as supermarkets, departmental stores, chain stores and mail-order houses need large capital, space and staff. Retailers link producers and wholesalers to the consumer by breaking bulk.",
  quick: {
    intro: "Week 1 revision sheet. Terms, small-scale retailers and large-scale retailers.",
    blocks: [
      {
        heading: "1. Key terms",
        points: [
          "Trade: buying and selling of goods and services.",
          "Home trade: trade within a country’s borders.",
          "Retail trade: selling in small quantities to the final consumer.",
        ],
      },
      {
        heading: "2. Small-scale retailers",
        points: [
          "Hawker: moves from place to place with goods.",
          "Mobile shop: a van, cart or bicycle that takes goods to customers.",
          "Kiosk and table-top trader: small fixed places of sale.",
        ],
      },
      {
        heading: "3. Large-scale retailers",
        points: [
          "Supermarket: self-service store selling foodstuffs and household goods.",
          "Departmental store, chain store and mail-order house.",
        ],
        warning: "A chain store has many branches under one owner. A mail-order house delivers goods to the customer.",
      },
    ],
    likely: [
      { question: "What is retail trade?", answer: "Selling goods in small quantities directly to the final consumer." },
      { question: "What is home trade?", answer: "Trade carried on within a country’s own borders." },
      { question: "How does a hawker sell goods?", answer: "By moving from place to place with goods on the head, in a tray or on a hand cart." },
      { question: "What is a chain store?", answer: "One owner running many branches that sell the same goods." },
      { question: "How does a mail-order house sell?", answer: "Customers choose from a catalogue, order by post or form, and goods are delivered to them." },
      { question: "What does it mean to break bulk?", answer: "Dividing large quantities into small units that consumers can buy." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Retail trade is the selling of goods in small quantities directly to the", options: ["wholesaler", "foreign buyer", "producer", "final consumer"], answer: "D", explanation: "A retailer sells in small amounts to the person who will use the goods." },
    { number: 2, kind: "Objective", prompt: "Home trade is trade that is carried on", options: ["within a country’s own borders","between two or more countries","only in the largest towns","only by registered limited companies"], answer: "A", explanation: "Home trade stays inside the country. Trade between countries is foreign trade." },
    { number: 3, kind: "Objective", prompt: "A hawker is a small-scale retailer who", options: ["owns a large chain of stores", "sells goods only by mail order", "buys goods only from producers abroad", "moves from place to place selling goods"], answer: "D", explanation: "Hawkers carry their goods to the customer, often on foot or with a hand cart." },
    { number: 4, kind: "Objective", prompt: "A mobile shop is best described as", options: ["a shop built inside a large supermarket","a warehouse for storing bulk goods","a van or cart that takes goods to customers","a catalogue used for placing mail orders"], answer: "C", explanation: "A mobile shop carries stock to where the customers live." },
    { number: 5, kind: "Objective", prompt: "A supermarket is a large-scale retailer that", options: ["sells goods only through the post to homes","is run as one small shop with few goods","sells foodstuffs and household goods in self-service","sells only to other wholesale traders"], answer: "C", explanation: "Customers select goods from shelves in a supermarket and pay at a till." },
    { number: 6, kind: "Objective", prompt: "A mail-order house sells goods by letting customers", options: ["bid for goods in a street auction", "choose from a catalogue and order by post", "buy from hawkers at their doors", "exchange goods for other goods"], answer: "B", explanation: "The goods are delivered to the customer after the order is received." },
    { number: 7, kind: "Objective", prompt: "A chain store is a retail business in which one owner runs", options: ["many branches that sell the same goods", "one large shop selling many kinds of goods", "a store that sells only on credit", "a store owned by the government"], answer: "A", explanation: "The branches are under one ownership and sell the same range of goods." },
    { number: 8, kind: "Objective", prompt: "The feature most typical of a small-scale retailer is that it", options: ["raises large capital from shareholders", "sells small quantities at each sale", "employs many staff organised in departments", "has a large store in every state"], answer: "B", explanation: "Small-scale retailers sell small amounts, so they need less capital and space." },
    { number: 9, kind: "Objective", prompt: "A departmental store is a store that is", options: ["devoted to a single kind of goods only","split into sections, such as clothing and shoes","run by a trader who moves from town to town","owned by a farmers’ cooperative society"], answer: "B", explanation: "Each section, or department, is looked after by its own staff." },
    { number: 10, kind: "Objective", prompt: "When retailers break bulk, they", options: ["increase the size of the goods sold","store goods for producers free of charge","divide large quantities into small units for buyers","sell goods to buyers in other countries"], answer: "C", explanation: "A carton of 24 bottles is broken down so that a customer can buy one bottle." },
    { number: 11, kind: "Objective", prompt: "Which of these is a large-scale retailer?", options: ["a supermarket chain", "a hawker with a tray", "a kiosk selling airtime", "a roadside stall"], answer: "A", explanation: "A supermarket chain has large premises, large capital and many branches." },
    { number: 12, kind: "Objective", prompt: "Compared with a small-scale retailer, a large-scale retailer usually", options: ["has less capital", "sells in smaller quantities", "employs more staff", "has no fixed premises"], answer: "C", explanation: "A larger business needs more workers to run its stores and departments." },
    { number: 13, kind: "Objective", prompt: "A small-scale retailer is often funded by", options: ["the owner’s savings or a small loan", "a board of directors", "many branches in different states", "shares sold on the stock market"], answer: "A", explanation: "Small businesses usually start with the owner’s own money." },
    { number: 14, kind: "Objective", prompt: "Which of these is a small-scale retailer with a fixed place of sale?", options: ["a chain of supermarkets", "a table-top trader in a market", "a mail-order house", "a departmental store"], answer: "B", explanation: "A table-top trader has a fixed spot but a very small one." },
    { number: 15, kind: "Objective", prompt: "A customer who orders a dress from a catalogue and receives it by post is dealing with a", options: ["hawker", "kiosk", "table-top trader", "mail-order house"], answer: "D", explanation: "Mail-order houses sell from catalogues and deliver the goods to the buyer." },
    { number: 16, kind: "Theory", prompt: "Define trade, home trade and retail trade. Explain how retail trade is part of home trade.", answer: "Trade is the buying and selling of goods and services. Home trade is trade carried on within a country’s own borders. Retail trade is the selling of goods in small quantities directly to the final consumer. Retail trade is part of home trade because the retailer and the customer are both inside the same country." },
    { number: 17, kind: "Theory", prompt: "Describe how a hawker and a mobile shop sell goods. State one advantage each gives to customers.", answer: "A hawker moves from place to place, often on foot or with a hand cart, and sells door to door or at busy roadsides. A mobile shop is a van, cart or bicycle stocked with goods that is taken to where the customers live. A hawker’s advantage is that goods reach the customer at home or at the roadside. A mobile shop’s advantage is that customers do not have to travel to buy goods." },
    { number: 18, kind: "Theory", prompt: "Give three differences between small-scale and large-scale retailers, using capital, staff and premises.", answer: "Capital: a small-scale retailer needs little capital, often the owner’s savings, while a large-scale retailer needs large capital from shareholders or bank loans. Staff: a small-scale retailer is run by the owner, family or a few helpers, while a large-scale retailer employs many workers in departments. Premises: a small-scale retailer may have no premises or a small stall, while a large-scale retailer has a large store or a chain of stores." },
    { number: 19, kind: "Theory", prompt: "Explain the steps in the work of a mail-order house, from the customer’s choice of goods to delivery.", answer: "The customer looks through the catalogue and chooses the goods. The customer places an order by post or on a written form, giving the name and address for delivery. The mail-order house checks the order, packs the goods and sends them to the customer. The customer pays on delivery or in advance, as the house has stated." },
    { number: 20, kind: "Theory", prompt: "Explain why retailers are important to producers and wholesalers. Give two functions of retailers.", answer: "Retailers are the final link between producers, wholesalers and consumers, so they make the goods available where customers are. Two functions are breaking bulk, which divides large quantities into small units, and giving information about what customers want, so that producers and wholesalers can plan what to make and stock." },
  ] as PracticeQuestion[],
};
