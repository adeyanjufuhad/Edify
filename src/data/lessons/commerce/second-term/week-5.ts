import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondCommerceWeek5: Lesson = {
  id: "ss1-second-commerce-week-5",
  week: "Week 05",
  title: "Wholesale trade",
  subtitle: "Explain wholesale trade, the channels of distribution, the work of wholesalers and agents, why wholesalers survive and why some producers bypass them, warehouses and home trade documents.",
  source: "Written by Edify for the SS1 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define wholesale trade and explain the functions of a wholesaler to the producer and to retailers.",
    "Describe the channels of distribution from producer to consumer.",
    "Explain why wholesalers survive in the chain of distribution, and why some producers bypass them.",
    "Describe the functions of an agent, including commission and del credere agents.",
    "Describe the types of warehouse and the documents used in home trade.",
  ],
  sections: [
    {
      heading: "1. Wholesale trade and the channels of distribution",
      paragraphs: [
        "Wholesale trade is the selling of goods in large quantities to retailers, other traders and institutions, who then sell on or use the goods. A wholesaler is the trader who does this. Wholesalers seldom sell to the final consumer in ordinary amounts.",
        "The channel of distribution is the route that goods take from the producer to the consumer. The shortest channel is the direct channel, where the producer sells straight to the consumer, for example a farmer selling eggs at the farm gate. In the longer channel, a wholesaler and a retailer both stand between the producer and the consumer.",
      ],
      diagram: "Draw three rows of boxes with arrows pointing right. Row 1: PRODUCER, then CONSUMER (the direct channel). Row 2: PRODUCER, RETAILER, CONSUMER. Row 3: PRODUCER, WHOLESALER, RETAILER, CONSUMER. Label row 3 as the longest channel, with two intermediaries.",
    },
    {
      heading: "2. The functions of a wholesaler",
      paragraphs: [
        "A wholesaler does work that the producer and the retailer would otherwise have to do themselves. For the producer, the wholesaler takes large quantities off its hands, stores them and finds buyers across a wide area. For the retailer, the wholesaler sells in lots that suit the retailer’s size, delivers the goods and often gives credit.",
      ],
      table: {
        caption: "Functions of a wholesaler to the producer and to the retailer",
        head: ["Function", "To the producer", "To the retailer"],
        rows: [
          ["Assembling goods", "Gathers output from many producers in one place", "Brings many kinds of goods to one place"],
          ["Storage", "Keeps the goods until buyers are ready", "Keeps stock ready for quick delivery"],
          ["Distribution", "Spreads the goods over a wide area", "Delivers the goods to the retailer’s shop"],
          ["Credit", "Pays the producer, so cash flows back", "Allows the retailer to pay after the sale"],
          ["Bearing risk", "Takes stock off the producer, who is paid even if the goods sell slowly", "Lets the retailer hold a smaller stock"],
          ["Market information", "Reports what buyers want", "Advises on new goods and on price changes"],
        ],
      },
    },
    {
      heading: "3. Why wholesalers survive, and why some producers bypass them",
      paragraphs: [
        "Wholesalers survive because they do a job that many producers and retailers find cheaper and easier than doing it themselves. A small producer with scattered buyers cannot easily reach every retailer, but a wholesaler can collect the goods and sell them over a wide area. A small retailer cannot buy from a distant producer in full lorry loads, but a wholesaler sells it the quantity it needs and may give credit. The wholesaler therefore keeps its place by reducing the cost and effort of getting goods from the producer to the retailer.",
        "Some producers bypass wholesalers for good reasons. A large producer with a big output may sell straight to supermarkets or chain stores, which buy in very large amounts. A producer who wants control over the price and the brand may sell through its own shops. Goods that spoil quickly, such as fresh fish or vegetables, may go direct to reduce the risk of damage. A producer may also bypass a wholesaler that gives poor service, pays late or keeps unreliable stock. Modern telephones, transport and online ordering have made direct selling easier than before.",
      ],
    },
    {
      heading: "4. Agents",
      paragraphs: [
        "An agent is a person who acts on behalf of another person, called the principal, to sell or buy goods. The agent brings buyers and sellers together and, in most cases, does not own the goods. The agent is paid a commission, which is a percentage of the value of the sales made.",
        "A del credere agent is an agent who, for an extra commission, guarantees to the principal that the buyer will pay. If the buyer does not pay, the del credere agent must make the payment. This shifts the risk of bad debts from the principal to the agent.",
      ],
    },
    {
      heading: "5. Types of warehouse",
      paragraphs: [
        "A warehouse is a building for storing goods. A public warehouse is run by a business that rents space to any trader who wants to store goods. A private warehouse is owned and used by a single business to store its own goods. A bonded warehouse is a warehouse approved by customs where imported goods can be stored until the import duty is paid. A cold store keeps perishable goods, such as fish, meat and some drugs, at low temperatures.",
      ],
      table: {
        caption: "Types of warehouse",
        head: ["Type", "Who uses it", "Main purpose"],
        rows: [
          ["Public warehouse", "Any trader who rents space", "Storage for hire"],
          ["Private warehouse", "One business for its own goods", "Storage for the owner’s stock"],
          ["Bonded warehouse", "Importers, under customs control", "Holds imports until duty is paid"],
          ["Cold store", "Traders with perishable goods", "Keeps food and drugs cool"],
        ],
      },
    },
    {
      heading: "6. Documents used in home trade",
      paragraphs: [
        "Trade is recorded on paper so that both sides know what was agreed and what is owed. An order is the buyer’s request for goods. A price list or catalogue shows the prices. An invoice is the seller’s bill, showing the goods, quantities, prices and the total due. A delivery note travels with the goods and shows what was delivered. A receipt is issued when payment is made. A credit note is sent by the seller to reduce the amount the buyer owes, for example when goods are returned. A debit note increases the amount owed. A statement of account lists all the transactions and the balance owed over a period.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Wholesalers sell in large quantities to retailers and other traders, not mainly to final consumers.",
    "A channel of distribution is the route goods take from producer to consumer.",
    "A del credere agent guarantees that the buyer will pay, for an extra commission.",
    "A bonded warehouse holds imported goods until the import duty is paid.",
    "A credit note reduces the amount owed; a debit note increases it.",
    "Producers who sell to supermarkets or through their own shops may bypass wholesalers.",
  ],
  summary:
    "Wholesale trade sells goods in bulk to retailers and other traders. Wholesalers survive because they gather, store, deliver, finance and inform at a cost lower than producers or retailers would bear alone, while some large or perishable goods go direct from producer to consumer. Agents act for a principal and earn commission, and a del credere agent guarantees payment. Warehouses store goods, and home trade documents such as invoices, delivery notes and credit notes record every transaction.",
  quick: {
    intro: "Week 5 revision sheet. Channels, wholesalers, agents, warehouses and documents.",
    blocks: [
      {
        heading: "1. Channels and wholesalers",
        points: [
          "Direct channel: producer to consumer. Longer channel: producer, wholesaler, retailer, consumer.",
          "A wholesaler sells in bulk, stores goods and may give credit.",
        ],
      },
      {
        heading: "2. Survival and bypassing",
        points: [
          "Wholesalers survive by reaching scattered buyers at lower cost.",
          "Producers bypass them to control price and brand, or to sell perishable goods fast.",
        ],
      },
      {
        heading: "3. Agents, warehouses and documents",
        points: [
          "Agent: acts for a principal and earns commission. Del credere agent guarantees payment.",
          "Bonded warehouse: imports held until duty is paid. Cold store: perishable goods.",
          "Credit note reduces the amount owed; debit note increases it.",
        ],
        warning: "The agent usually does not own the goods; the principal does.",
      },
    ],
    likely: [
      { question: "What is wholesale trade?", answer: "Selling goods in large quantities to retailers and other traders." },
      { question: "What is a channel of distribution?", answer: "The route goods take from producer to consumer." },
      { question: "Why do wholesalers survive?", answer: "They reach scattered buyers, store goods and give credit at a lower cost than producers or retailers would bear." },
      { question: "Why might a producer bypass a wholesaler?", answer: "To control price and brand, to sell to large buyers directly, or to get perishable goods to market quickly." },
      { question: "What does a del credere agent do?", answer: "Guarantees to the principal that the buyer will pay, for extra commission." },
      { question: "What is a bonded warehouse?", answer: "A customs-approved store for imported goods held until the duty is paid." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A wholesaler sells mainly to", options: ["final consumers in small quantities","the producer who made the goods","customers in small amounts through a mail-order catalogue","retailers and other businesses in bulk"], answer: "D", explanation: "Wholesalers buy and sell large lots, which retailers then break down for consumers." },
    { number: 2, kind: "Objective", prompt: "In the chain producer, wholesaler, retailer, consumer, how many intermediaries lie between producer and consumer?", options: ["two", "one", "none", "three"], answer: "A", explanation: "The wholesaler and the retailer are the two intermediaries." },
    { number: 3, kind: "Objective", prompt: "In a direct channel of distribution, goods pass", options: ["from producer straight to the consumer","through two wholesalers before the retailer","back to the factory through consumer returns","from the retailer back to the wholesaler"], answer: "A", explanation: "There is no middleman in a direct channel." },
    { number: 4, kind: "Objective", prompt: "A commission agent is paid by", options: ["a fixed salary from the government", "the buyer alone, through a fixed fee", "a commission on the sales made for the principal", "the bank that lends the money"], answer: "C", explanation: "The agent earns a percentage of the value of the sales it makes." },
    { number: 5, kind: "Objective", prompt: "A bonded warehouse is used to store", options: ["fresh vegetables and fruit only","imports on which the import duty is unpaid","goods for one retailer’s own use","catalogues for mail-order houses to send"], answer: "B", explanation: "Customs control holds the goods until the duty is paid." },
    { number: 6, kind: "Objective", prompt: "A cold store is best suited to storing", options: ["cement in sealed bags for building","heavy machinery and building tools","perishable goods such as fish and meat","written business records and files"], answer: "C", explanation: "Low temperatures slow the spoiling of perishable food and drugs." },
    { number: 7, kind: "Objective", prompt: "A wholesaler stores goods for a producer so that the producer", options: ["can sell in bulk to buyers when they are ready","has no need to make more goods","can avoid all dealings with retailers","has no need to pay any transport costs"], answer: "A", explanation: "Storage lets the producer keep producing while the wholesaler finds buyers." },
    { number: 8, kind: "Objective", prompt: "A credit note is sent by a seller to", options: ["ask the buyer to pay in advance", "reduce the amount the buyer owes", "confirm that an order has been placed", "show that the goods have been delivered"], answer: "B", explanation: "A credit note is used when goods are returned or a price is reduced." },
    { number: 9, kind: "Objective", prompt: "A delivery note accompanies goods and shows", options: ["the interest rate charged on a bank loan","the price the buyer must pay in full","the total owed by the buyer for the month","what was delivered and in what quantity"], answer: "D", explanation: "It is a record of goods handed over, not a bill for payment." },
    { number: 10, kind: "Objective", prompt: "A statement of account lists", options: ["a warehouse licence for the year","a single cash payment for one sale","all transactions and the balance owed","a new order from a customer"], answer: "C", explanation: "It shows what the buyer has bought, paid and still owes." },
    { number: 11, kind: "Objective", prompt: "A receipt is issued by the seller when", options: ["the price of goods changes", "goods are first ordered", "goods are returned to the seller", "payment has been made"], answer: "D", explanation: "The receipt proves that the buyer has paid." },
    { number: 12, kind: "Objective", prompt: "A producer may bypass a wholesaler in order to", options: ["control the price and the brand of its goods", "make the wholesaler buy in smaller amounts", "send goods through a bonded warehouse", "hand all its sales to a del credere agent"], answer: "A", explanation: "Selling direct gives the producer more control over price and image." },
    { number: 13, kind: "Objective", prompt: "Small retailers often rely on wholesalers because wholesalers", options: ["sell in lots that suit small retailers, on credit","sell only to producers as their agents","replace the retailers in every town","set the prices paid by final consumers"], answer: "A", explanation: "A small retailer cannot buy in full lorry loads, and it needs credit to trade." },
    { number: 14, kind: "Objective", prompt: "An agent who guarantees to the principal that the buyer will pay is called a", options: ["customs officer","commission agent","bonded agent","del credere agent"], answer: "D", explanation: "The del credere agent takes on the risk of bad debts for an extra commission." },
    { number: 15, kind: "Objective", prompt: "A public warehouse is one in which", options: ["space is hired to any business that stores goods","only the owner’s own goods may be stored","goods are kept only for export sales","goods are sold to customers at the door"], answer: "A", explanation: "A public warehouse is run for hire, unlike a private one." },
    { number: 16, kind: "Theory", prompt: "Describe the three channels of distribution from producer to consumer. Which channel is the shortest?", answer: "The direct channel runs from producer to consumer with no middlemen. A second channel runs from producer to retailer to consumer. The longest channel runs from producer to wholesaler to retailer to consumer. The direct channel is the shortest." },
    { number: 17, kind: "Theory", prompt: "Explain three functions a wholesaler performs for retailers.", answer: "A wholesaler sells in lots that suit the retailer’s size, so the retailer does not have to buy in large amounts. It stores goods, so the retailer can get stock quickly. It delivers the goods to the retailer’s shop. It often gives credit, so the retailer can pay after the sale. It also gives market information on new goods and price changes." },
    { number: 18, kind: "Theory", prompt: "Explain why wholesalers survive in the chain of distribution, and why some producers choose to bypass them.", answer: "Wholesalers survive because they reach many scattered retailers at a lower cost than a producer could, and they sell small lots to small retailers on credit. Some producers bypass them because large producers can sell straight to supermarkets that buy in bulk, producers want control of price and brand, perishable goods must reach buyers fast, or a wholesaler gives poor service or pays late." },
    { number: 19, kind: "Theory", prompt: "Explain the work of a commission agent. How does a del credere agent differ from it?", answer: "A commission agent acts on behalf of a principal to sell goods and brings buyers and sellers together. The agent does not usually own the goods and is paid a percentage of the sales as commission. A del credere agent does the same work but also guarantees that the buyer will pay. If the buyer does not pay, the del credere agent pays the principal, for an extra commission." },
    { number: 20, kind: "Theory", prompt: "Explain the difference between a public warehouse and a private warehouse. Give the purpose of a credit note.", answer: "A public warehouse is run for hire, so any trader can rent space to store goods. A private warehouse is owned and used by one business only, for its own stock. A credit note is sent by the seller to reduce the amount the buyer owes, for example when goods are returned or a price is lowered." },
  ] as PracticeQuestion[],
};
