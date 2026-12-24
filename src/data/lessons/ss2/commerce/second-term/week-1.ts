import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondCommerceWeek1: Lesson = {
  id: "ss2-second-commerce-week-1",
  week: "Week 01",
  title: "Revision of First Term work",
  subtitle: "Public enterprises, companies, cooperatives, commodity exchanges, trade documents, discounts and means of payment.",
  source: "Written by Edify for the SS2 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a public enterprise and give reasons for setting one up.",
    "Distinguish between a private limited company and a public limited company.",
    "Explain the difference between the memorandum and the articles of association.",
    "Describe the features of a cooperative society and a commodity exchange.",
    "Identify the documents used in home and foreign trade and state what each one does.",
    "Calculate trade and cash discounts and explain the means of payment used in business.",
  ],
  sections: [
    {
      heading: "1. Public enterprises",
      paragraphs: [
        "A public enterprise is a business that is owned and controlled wholly or partly by the government. Examples include a government-owned electricity company, a rail corporation or a national postal service. Other names used for it are public corporation and parastatal.",
        "Governments set up public enterprises to provide services that are essential to the public but may not be profitable enough to attract private investors, to control industries of national importance, and to create jobs. Their capital usually comes from government grants and loans, and from money the enterprise earns from its services. Common problems are poor management, political interference, low productivity and dependence on government funds.",
      ],
    },
    {
      heading: "2. Companies: private and public limited",
      paragraphs: [
        "A company is a registered association of people with a separate legal existence from its owners. Its members have limited liability, which means that their loss is limited to the amount they have agreed to pay for their shares.",
        "A private limited company, written Ltd, is not allowed to offer its shares to the general public. Its shares are transferred only with the consent of the other shareholders. A public limited company, written Plc, may offer its shares to the public and its shares may be bought and sold on the stock exchange. Every company must have a memorandum of association and articles of association before it can be registered.",
      ],
      points: [
        "Memorandum of association: the external document. It gives the company’s name, objects, registered office and share capital.",
        "Articles of association: the internal rules. They deal with meetings, voting, the powers of directors and how shares are transferred.",
      ],
    },
    {
      heading: "3. Cooperative societies and commodity exchanges",
      paragraphs: [
        "A cooperative society is an association of people who join together voluntarily to meet a common economic or social need. Members usually have one vote each, whatever the number of shares or savings they hold. Membership is open to anyone who accepts the responsibilities of membership. Cooperative societies may be marketing, thrift and credit, consumer or farming societies.",
        "A commodity exchange is a market where standard goods, such as cocoa, rubber and crude oil, are bought and sold. Goods must be graded to a set standard before they can be traded, so that buyers know exactly what they are buying. Trading may be on the spot, for immediate delivery, or on a future contract, for delivery at an agreed later date. Benefits include steadier prices and a way for producers and buyers to manage the risk of price changes. Critics point out that speculators can push prices up or down for their own gain.",
      ],
    },
    {
      heading: "4. Documents in home and foreign trade",
      paragraphs: [
        "A buyer starts with a letter of enquiry, which asks the seller for prices, terms and the goods available. The seller replies with a quotation or a proforma invoice. The buyer then places an order or, in foreign trade, an indent, which is an order placed through an agent or importer to buy goods from abroad.",
        "When goods are sent, the seller issues an invoice showing the goods, the quantity, the prices and the discounts. A delivery note goes with the goods. In foreign trade, a bill of lading is issued by the shipping company as a receipt for the goods and as evidence of the contract of carriage. A consular invoice is an invoice certified by the consul of the importing country, which records the value and origin of the goods for customs purposes. When the buyer pays, a receipt is issued.",
      ],
    },
    {
      heading: "5. Discounts and trade abbreviations",
      paragraphs: [
        "A trade discount is a reduction from the list price, given to traders who buy goods to resell. It may be shown on the invoice as a deduction from the list price, but the books record only the net amount. A cash discount is given to a buyer who pays within an agreed time. It is recorded in the books as discount allowed by the seller and discount received by the buyer. A quantity discount is given when a buyer orders a large quantity.",
        "Worked example: a manufacturer lists a crate of soap at ₦80,000 and gives a trade discount of 10%. The discount is 10% of ₦80,000, which is ₦8,000. The trader pays ₦80,000 − ₦8,000 = ₦72,000. If the trader then pays within 30 days and the seller allows a cash discount of 2% on ₦72,000, the cash discount is ₦1,440 and the amount paid is ₦70,560.",
      ],
      table: {
        caption: "Common trade abbreviations",
        head: ["Abbreviation", "Full meaning"],
        rows: [
          ["C.O.D", "Cash on delivery"],
          ["C.I.F", "Cost, insurance and freight"],
          ["F.O.B", "Free on board"],
          ["E. & O.E", "Errors and omissions excepted"],
        ],
      },
    },
    {
      heading: "6. Means of payment",
      paragraphs: [
        "Cash is money in notes and coins. Legal tender is money that the law requires a creditor to accept in payment of a debt. Naira notes and coins are legal tender in Nigeria. A cheque is a written order to a bank to pay a sum from the account of the drawer. A bank draft is a cheque drawn by a bank on itself, bought from the bank with cash or from an account, so it is safer than an ordinary cheque for a large payment.",
        "A standing order is an instruction the account holder gives to the bank to pay a fixed amount at regular intervals, for example monthly rent. A credit card lets the holder buy now and pay later, within an agreed limit. Each means of payment suits different amounts and different places.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A private limited company cannot offer its shares to the general public. A public limited company can.",
    "The memorandum of association is the external document. The articles of association are the internal rules.",
    "The books record only the net amount after trade discount. Cash discount is recorded separately.",
    "C.I.F means cost, insurance and freight. C.O.D means cash on delivery.",
    "A consular invoice is certified by the consul of the importing country.",
    "Naira notes and coins are legal tender in Nigeria.",
  ],
  summary:
    "A public enterprise is owned wholly or partly by the government and provides services that matter to the public. A private limited company cannot sell shares to the public, while a public limited company can. Trade discount reduces the list price, and the books record only the net amount, while cash discount rewards prompt payment and is recorded separately. Means of payment such as bank drafts, standing orders and credit cards each suit different transactions.",
  quick: {
    intro: "Week 1 revision sheet. The main First Term topics in one page.",
    blocks: [
      {
        heading: "1. Companies and cooperatives",
        points: [
          "Ltd cannot sell shares to the public. Plc can.",
          "Memorandum: external document. Articles: internal rules.",
          "Cooperative: one member, one vote.",
        ],
      },
      {
        heading: "2. Trade and documents",
        points: [
          "Letter of enquiry, quotation, order, invoice, delivery note, receipt.",
          "Bill of lading: shipping receipt. Consular invoice: certified by the importing country’s consul.",
        ],
      },
      {
        heading: "3. Discounts and payment",
        points: [
          "Trade discount: off the list price. Books record the net amount only.",
          "Cash discount: for prompt payment, recorded in the books.",
          "Bank draft: a bank’s cheque on itself.",
        ],
        warning: "The books record the net amount after trade discount. Cash discount is recorded separately.",
      },
    ],
    likely: [
      { question: "Who can a public limited company offer its shares to?", answer: "The general public." },
      { question: "What is the difference between the memorandum and the articles of association?", answer: "The memorandum is the external document, with the name and objects. The articles are the internal rules." },
      { question: "What is a commodity exchange?", answer: "A market where standard goods are bought and sold." },
      { question: "What does C.I.F stand for?", answer: "Cost, insurance and freight." },
      { question: "What do the books record after a trade discount?", answer: "Only the net amount, after the trade discount has been deducted from the list price." },
      { question: "What is a standing order?", answer: "An instruction to the bank to pay a fixed amount at regular intervals." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A public enterprise is a business owned and controlled wholly or partly by", options: ["a single family", "the government", "a foreign investor only", "a trade union"], answer: "B", explanation: "A public enterprise is owned wholly or partly by government." },
    { number: 2, kind: "Objective", prompt: "One reason for setting up a public enterprise is to", options: ["avoid paying the tax that private firms are charged on profits", "supply essential services that private investors may not find profitable", "remove all competition from the market", "pay dividends only to foreign shareholders"], answer: "B", explanation: "Governments set up public enterprises to provide essential services that may not attract private investors." },
    { number: 3, kind: "Objective", prompt: "The main difference between a private limited company and a public limited company is that a private limited company", options: ["cannot offer its shares to the general public", "has its shares traded only on the stock exchange", "is not allowed to make a profit", "must be owned by the government"], answer: "A", explanation: "A private limited company cannot offer its shares to the general public, while a public limited company can." },
    { number: 4, kind: "Objective", prompt: "The memorandum of association of a company states its", options: ["internal rules for holding meetings and voting", "audited accounts for the year", "salaries paid to the directors each year", "name, objects and share capital"], answer: "D", explanation: "The memorandum is the external document and gives the name, objects, registered office and share capital." },
    { number: 5, kind: "Objective", prompt: "In a cooperative society, each member normally has", options: ["votes in proportion to the savings made", "votes equal to the number of shares held", "one vote, whatever the number of shares held", "votes allocated by the chairman"], answer: "C", explanation: "In a cooperative society each member usually has one vote, whatever the number of shares or savings held." },
    { number: 6, kind: "Objective", prompt: "A source of capital for a public corporation is", options: ["government grants and loans", "donations from members of a trade association", "fees paid by private shareholders only", "savings from a single family"], answer: "A", explanation: "Public corporations are financed mainly by government grants and loans and by their own earnings." },
    { number: 7, kind: "Objective", prompt: "A commodity exchange is a market where", options: ["the government sets the price of every good", "goods are sold one at a time in a retail shop", "money is lent to traders by a bank", "standard goods are bought and sold in bulk"], answer: "D", explanation: "A commodity exchange trades standard goods, such as cocoa, rubber and crude oil, usually in bulk." },
    { number: 8, kind: "Objective", prompt: "The document a buyer sends to a seller to ask for prices and terms of supply is a", options: ["bill of lading", "consular invoice", "letter of enquiry", "bank draft"], answer: "C", explanation: "A letter of enquiry asks the seller for prices, terms and the goods available." },
    { number: 9, kind: "Objective", prompt: "A consular invoice is an invoice that is", options: ["a discount slip given to the buyer", "paid in advance by the seller", "issued by the ship that carries the goods", "certified by the consul of the importing country"], answer: "D", explanation: "A consular invoice is certified by the consul of the importing country and records the value and origin of goods." },
    { number: 10, kind: "Objective", prompt: "Trade discount is given to", options: ["traders who buy goods to resell", "customers who pay within the agreed time", "buyers who order in advance", "employees of the seller"], answer: "A", explanation: "Trade discount is given to traders buying for resale. Cash discount is for prompt payment." },
    { number: 11, kind: "Objective", prompt: "A seller offers a cash discount of 2% on an invoice of ₦50,000 paid promptly. The cash discount is", options: ["₦2,000", "₦500", "₦1,000", "₦10,000"], answer: "C", explanation: "2% of ₦50,000 is 0.02 × ₦50,000 = ₦1,000." },
    { number: 12, kind: "Objective", prompt: "A trader buys goods with a list price of ₦80,000 and receives a trade discount of 10%. The trader pays", options: ["₦70,000", "₦8,000", "₦88,000", "₦72,000"], answer: "D", explanation: "10% of ₦80,000 is ₦8,000. ₦80,000 − ₦8,000 = ₦72,000." },
    { number: 13, kind: "Objective", prompt: "The abbreviation C.I.F stands for", options: ["carriage inwards and freight", "cash in full", "cost, insurance and freight", "charges, insurance and freight"], answer: "C", explanation: "C.I.F means cost, insurance and freight, so the price includes goods, insurance and transport to the port of destination." },
    { number: 14, kind: "Objective", prompt: "The abbreviation C.O.D means", options: ["cost of delivery", "cash on delivery", "credit on demand", "confirmed order date"], answer: "B", explanation: "C.O.D means cash on delivery: the buyer pays when the goods are delivered." },
    { number: 15, kind: "Objective", prompt: "A standing order is", options: ["an instruction to the bank to pay a fixed amount at regular intervals", "a cheque written for a fixed amount that is paid only once", "a cash payment made on delivery of goods", "a receipt issued by a bank for a deposit"], answer: "A", explanation: "A standing order is an instruction to the bank to pay a fixed amount at regular intervals, such as monthly rent." },
    { number: 16, kind: "Theory", prompt: "Explain the difference between trade discount and cash discount, and state how each is recorded in the books.", answer: "Trade discount is a reduction from the list price given to traders who buy goods to resell. It may be shown on the invoice as a deduction from the list price, but the books record only the net amount. Cash discount is a reduction given to a buyer who pays within an agreed time. It is recorded in the books as discount allowed by the seller and discount received by the buyer." },
    { number: 17, kind: "Theory", prompt: "Give three reasons why a government sets up a public enterprise, and name one problem that such enterprises often face.", answer: "Three reasons are to provide essential services that private investors may not find profitable, to control industries of national importance, and to create jobs. A common problem is poor management, and others include political interference and dependence on government funds." },
    { number: 18, kind: "Theory", prompt: "Explain the difference between the memorandum of association and the articles of association of a company.", answer: "The memorandum of association is the external document. It states the company’s name, objects, registered office and share capital, and it shows the public what the company can do. The articles of association are the internal rules. They deal with meetings, voting, the powers of directors and the transfer of shares." },
    { number: 19, kind: "Theory", prompt: "Describe the documents a foreign buyer and seller would use, from the first enquiry to the shipment of the goods.", answer: "The buyer first sends a letter of enquiry asking for prices and terms. The seller replies with a quotation or proforma invoice. The buyer places an indent through an agent or importer. The seller sends the goods with an invoice and delivery note, and the shipping company issues a bill of lading as a receipt for the goods. A consular invoice certified by the importing country’s consul may also be required." },
    { number: 20, kind: "Theory", prompt: "Explain two advantages of a cooperative society to its members.", answer: "One advantage is that members have a say in running the society, because each member usually has one vote whatever the number of shares held. Another is that members can share the benefits of joint buying or selling, such as lower prices for inputs or a better price for their produce, because the society deals in bulk." },
  ] as PracticeQuestion[],
};
