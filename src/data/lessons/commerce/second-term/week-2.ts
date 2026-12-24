import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondCommerceWeek2: Lesson = {
  id: "ss1-second-commerce-week-2",
  week: "Week 02",
  title: "Modern trends in retailing",
  subtitle: "Explain branding, self-service, after-sales service, vending machines, pre-packing and credit cards, and why retailers adopt them.",
  source: "Written by Edify for the SS1 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a modern trend in retailing and explain why retailers adopt trends.",
    "Explain branding and state how it helps a retailer and a customer.",
    "Describe self-service and pre-packing and state their advantages.",
    "Explain after-sales service and give examples of it.",
    "Describe how vending machines and credit cards are used in retail trade.",
  ],
  sections: [
    {
      heading: "1. What a retailing trend is",
      paragraphs: [
        "A trend is a new way of doing something that becomes popular and is copied by others. In retailing, a trend is a new method of selling, packing, serving or paying that helps a retailer sell more goods or serve customers better.",
        "Retailers adopt trends for three main reasons. Customers want faster and more convenient shopping. Competitors use new methods, and a shop that does not change may lose its customers. New methods can also cut costs, for example when fewer shop assistants are needed.",
      ],
    },
    {
      heading: "2. Branding",
      paragraphs: [
        "A brand is a name, sign, symbol, design or package that identifies a product and separates it from the products of rivals. A brand name such as a well-known soft drink or a bag of cement is recognised by the customer at once. Branding is the work of building a brand so that customers trust it and keep buying it.",
        "A retailer benefits because loyal customers come back and buy the branded goods again, and branded goods can often be sold at a higher price than unbranded goods of the same kind. The customer benefits because a brand is a guide to quality: the customer knows what to expect from it.",
      ],
    },
    {
      heading: "3. Self-service and pre-packing",
      paragraphs: [
        "In self-service, customers choose goods from the shelves themselves, put them in a basket or trolley, and pay at a till. Supermarkets use self-service. The retailer needs fewer shop assistants, so costs fall, and customers can take their time over their choice.",
        "Pre-packing means goods are packed in standard amounts before they are offered for sale. Examples are sugar in 1 kg bags, biscuits in sealed packets and tomatoes in labelled trays. Each pack carries its weight and price. Pre-packing speeds up service at the till, keeps the weight the same for every pack and protects the goods from handling and dust.",
      ],
      points: [
        "Self-service: the customer selects goods; fewer assistants are needed.",
        "Pre-packing: goods are sealed in standard amounts with a label showing weight and price.",
      ],
    },
    {
      heading: "4. After-sales service",
      paragraphs: [
        "After-sales service is the help a seller gives the customer after the goods have been bought. It is most important for goods that need installation, repair or regular care, such as televisions, refrigerators, generators and motor vehicles.",
        "Examples of after-sales service are free installation, repair visits, replacement of a faulty part, advice on use and a guarantee or warranty. A warranty is a written promise that the seller or maker will repair or replace the goods within a stated period if they fail. Good after-sales service keeps customers coming back and builds a good name for the business.",
      ],
    },
    {
      heading: "5. Vending machines and credit cards",
      paragraphs: [
        "A vending machine is a machine that delivers goods when the customer puts in the correct coins or notes or makes payment. Vending machines sell drinks, snacks and similar goods in small standard packs. They work at any hour, need no shop assistant, and can be placed in busy places such as offices, schools and bus stations. The disadvantage is that the machine must be filled and kept in working order, and it cannot give advice to the customer.",
        "A credit card is a plastic card issued by a bank that lets the holder buy goods now and pay later, up to an agreed limit. The retailer uses a card reader, sometimes called a point-of-sale terminal, to take the payment. The bank pays the retailer, and the customer repays the bank later. Credit cards make shopping easier, because the customer need not carry large amounts of cash. The customer must repay on time, because the bank charges interest on unpaid balances.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A brand identifies a product and separates it from the products of rivals.",
    "Self-service means the customer selects goods, so the retailer needs fewer assistants.",
    "Pre-packing puts goods in standard amounts with weight and price on the label before sale.",
    "After-sales service is help given after the sale, such as installation, repair and advice.",
    "A warranty is a written promise to repair or replace goods within a stated period.",
    "With a credit card, the bank pays the retailer and the customer repays the bank later.",
  ],
  summary:
    "A retailing trend is a new method of selling, packing, serving or paying that helps a retailer compete. Branding builds trust in a named product, while self-service lets customers choose goods and reduces the number of assistants needed. Pre-packing sells goods in standard, labelled amounts, and after-sales service keeps customers after the sale. Vending machines and credit cards add convenience, and each has its own limits.",
  quick: {
    intro: "Week 2 revision sheet. The six modern trends and what each one does.",
    blocks: [
      {
        heading: "1. Branding and self-service",
        points: [
          "Branding: a name or design that identifies a product and builds trust.",
          "Self-service: customers select goods from shelves and pay at a till.",
        ],
      },
      {
        heading: "2. Pre-packing and after-sales service",
        points: [
          "Pre-packing: standard, labelled amounts packed before sale.",
          "After-sales service: installation, repair, advice and warranty.",
        ],
      },
      {
        heading: "3. Vending machines and credit cards",
        points: [
          "Vending machine: delivers goods after the correct payment is put in.",
          "Credit card: buy now, pay the bank later, up to an agreed limit.",
        ],
        warning: "With a credit card the customer owes the bank, not the shop.",
      },
    ],
    likely: [
      { question: "What is a brand?", answer: "A name, sign, symbol or design that identifies a product and separates it from rivals." },
      { question: "What is self-service?", answer: "Customers choose goods from shelves themselves and pay at a till." },
      { question: "What is pre-packing?", answer: "Packing goods in standard amounts, with weight and price shown, before they are sold." },
      { question: "What is after-sales service?", answer: "Help given to the customer after the goods have been bought." },
      { question: "What is a warranty?", answer: "A written promise to repair or replace goods within a stated period." },
      { question: "How does a credit card help the customer?", answer: "It lets the customer buy now and pay the bank later, up to an agreed limit." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Branding means giving a product", options: ["the lowest price in the market","a copy of a rival’s product design","a special wrapper for delivery overseas","a name, design and identity that customers recognise"], answer: "D", explanation: "A brand is what makes a product recognisable to the customer." },
    { number: 2, kind: "Objective", prompt: "In self-service, the customer", options: ["picks goods from the shelves and pays at a till", "is served by an assistant at the counter", "orders goods by post", "buys from a hawker at the door"], answer: "A", explanation: "The customer does the selecting, and the till is where payment is made." },
    { number: 3, kind: "Objective", prompt: "After-sales service refers to help given", options: ["before the customer decides to buy","by the producer during manufacturing","only to people who buy on credit","once the goods have been bought"], answer: "D", explanation: "After-sales service begins when the sale is complete." },
    { number: 4, kind: "Objective", prompt: "A vending machine delivers goods when", options: ["the correct coins or notes are put in","a shop assistant hands them over","a bank approves a loan for the shop","a catalogue is posted to the buyer"], answer: "A", explanation: "The machine releases the goods after the correct payment is made." },
    { number: 5, kind: "Objective", prompt: "Pre-packing means packing goods", options: ["in containers for export overseas", "after the customer has chosen them at the counter", "in standard amounts before they are offered for sale", "as gifts wrapped at the customer’s request"], answer: "C", explanation: "Each pack has its weight and price on the label before it reaches the shelf." },
    { number: 6, kind: "Objective", prompt: "A credit card allows a customer to", options: ["borrow cash from the shop owner at no interest","buy goods now and pay later within an agreed limit","receive a discount from the bank that issued the card","pay no interest on any purchase"], answer: "B", explanation: "The customer repays the bank, and the bank charges interest on unpaid balances." },
    { number: 7, kind: "Objective", prompt: "Which is a benefit of pre-packing to the retailer?", options: ["the price can be changed at the till easily","no price labels are needed","service at the till is faster","the shop can display fewer goods on the shelves"], answer: "C", explanation: "The weight and price are already on each pack, so the till work is quicker." },
    { number: 8, kind: "Objective", prompt: "Branding helps a retailer mainly by", options: ["making every product look the same as its rivals","lowering the cost of production","removing the need for advertising","making customers loyal to a known product"], answer: "D", explanation: "Loyal customers come back and buy the branded goods again." },
    { number: 9, kind: "Objective", prompt: "After-sales service is most useful for goods that", options: ["are sold only to the government","need installing or repairing, like televisions","are sold only by hawkers and street traders","are paid for in cash only at the counter"], answer: "B", explanation: "Machines and appliances need setting up, servicing and sometimes repair." },
    { number: 10, kind: "Objective", prompt: "A vending machine is most suitable for goods that are", options: ["sold in small, standard packs such as drinks","large, heavy and expensive to move","sold only to wholesalers in large lots","made to order for each customer"], answer: "A", explanation: "The machine holds goods in fixed sizes that fit its slots." },
    { number: 11, kind: "Objective", prompt: "A retailer that accepts credit cards must have", options: ["a bank account for every customer","a warehouse for wholesale stock","a prepaid balance with the card company","a card reader or point-of-sale terminal"], answer: "D", explanation: "The card reader takes the payment; the bank then pays the retailer." },
    { number: 12, kind: "Objective", prompt: "Self-service helps a retailer mainly by", options: ["increasing the number of staff at the counter","reducing the number of shop assistants needed","stocking only one brand of each good","reducing the goods on sale"], answer: "B", explanation: "Customers do much of the work of selecting, so fewer assistants are needed." },
    { number: 13, kind: "Objective", prompt: "Which of these is an example of after-sales service?", options: ["a catalogue sent by post to customers","a large painted sign on the shop wall","a repair visit and replacement of a faulty part","a discount for buying a large quantity"], answer: "C", explanation: "A repair visit happens after the goods have been bought." },
    { number: 14, kind: "Objective", prompt: "A brand is best described as", options: ["the total cost of making a product","a name or design that identifies a product","a shop that sells only one kind of goods","a list of a retailer’s customers"], answer: "B", explanation: "Branding is what the customer recognises when choosing goods." },
    { number: 15, kind: "Objective", prompt: "Why do retailers adopt modern trends?", options: ["to keep prices higher than rivals’ prices","to stop paying rent for their shops","to attract customers and compete better","to sell only one product line"], answer: "C", explanation: "Trends help a retailer keep customers and stay in business." },
    { number: 16, kind: "Theory", prompt: "Explain what branding is, and describe two benefits of branding to a retailer.", answer: "Branding is the building of a name, sign, design or package that identifies a product and separates it from the products of rivals, so that customers recognise and trust it. Two benefits to the retailer are that loyal customers keep returning to buy the branded goods, and branded goods can often be sold at a higher price than unbranded goods of the same kind." },
    { number: 17, kind: "Theory", prompt: "Explain self-service and pre-packing. State one advantage of each to the retailer.", answer: "In self-service, customers select goods from the shelves themselves and pay at a till, so the retailer needs fewer shop assistants. In pre-packing, goods are sealed in standard amounts with the weight and price on the label before sale. One advantage of self-service is lower staff costs. One advantage of pre-packing is faster service at the till, because the weight and price are already shown." },
    { number: 18, kind: "Theory", prompt: "What is after-sales service? Give three examples and explain why a retailer should offer it.", answer: "After-sales service is the help a seller gives the customer after the goods have been bought. Examples are free installation, repair visits, replacement of faulty parts, advice on use, and a warranty. A retailer should offer it because it keeps customers satisfied, encourages them to come back and builds a good name for the business." },
    { number: 19, kind: "Theory", prompt: "Describe how a credit card works, showing the roles of the customer, the retailer and the bank.", answer: "The customer uses the card to buy goods now, up to an agreed limit. The retailer takes the payment with a card reader or point-of-sale terminal. The bank pays the retailer for the goods. The customer then repays the bank later, and the bank charges interest on any unpaid balance." },
    { number: 20, kind: "Theory", prompt: "Describe a vending machine. Give two advantages and one limitation of using one.", answer: "A vending machine delivers goods, usually drinks or snacks in standard packs, when the correct payment is put in. Two advantages are that it works at any hour and needs no shop assistant. A limitation is that the machine must be filled and kept in working order, and it cannot give the customer any advice." },
  ] as PracticeQuestion[],
};
