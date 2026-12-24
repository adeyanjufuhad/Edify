import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondCommerceWeek8: Lesson = {
  id: "ss1-second-commerce-week-8",
  week: "Week 08",
  title: "Tariffs, trade tools and foreign trade documents",
  subtitle: "Define tariffs, calculate specific and ad valorem duties, explain why governments impose them, describe tools for restricting trade and promoting exports, and identify the documents used in foreign trade.",
  source: "Written by Edify for the SS1 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a tariff and distinguish between a specific tariff and an ad valorem tariff.",
    "Calculate the duty payable under each type of tariff from given figures.",
    "Give reasons why a government may impose tariffs.",
    "Describe the tools used to restrict foreign trade and the tools used to promote exports.",
    "Identify the main documents used in foreign trade and state the purpose of each.",
  ],
  sections: [
    {
      heading: "1. What a tariff is",
      paragraphs: [
        "A tariff is a tax charged on goods as they enter a country. Most tariffs are charged on imports. The tax is paid to the customs authority at the port or border, and it raises the price of the imported goods to the buyer. A tariff is therefore a tool that can protect local producers, because imported goods become dearer than similar goods made at home.",
        "There are two main types of tariff. A specific tariff is a fixed amount charged for each unit of goods, such as ₦2,500 per carton. An ad valorem tariff is a percentage of the value of the goods, such as 15% of their value.",
      ],
    },
    {
      heading: "2. Calculating the duty",
      paragraphs: [
        "Worked example. A trader imports 10 cartons of cooking oil, each valued at ₦20,000. The total value is 10 × 20,000 = 200,000. Under a 15% ad valorem tariff, the duty is 15% × 200,000 = 30,000, so the duty payable is ₦30,000. Under a specific tariff of ₦2,500 per carton, the duty is 10 × 2,500 = 25,000, so the duty payable is ₦25,000. The percentage tariff gives the larger duty here because the value of the goods is high.",
      ],
      table: {
        caption: "Duty on 10 cartons valued at ₦20,000 each",
        head: ["Type of tariff", "Calculation", "Duty payable"],
        rows: [
          ["Ad valorem, 15%", "15% × 200,000", "₦30,000"],
          ["Specific, ₦2,500 per carton", "10 × 2,500", "₦25,000"],
        ],
      },
    },
    {
      heading: "3. Reasons for imposing tariffs",
      paragraphs: [
        "A government may impose tariffs to raise revenue for public spending. It may also protect an infant industry, which is a new local industry that is not yet strong enough to compete with established foreign producers. Tariffs can protect local jobs, reduce imports to improve the balance of payments, and act as a response to goods sold unfairly at low prices.",
      ],
      points: [
        "Raise revenue for the government.",
        "Protect infant industries and local jobs.",
        "Reduce imports and improve the balance of payments.",
        "Respond to unfair trade, such as dumping.",
      ],
    },
    {
      heading: "4. Tools for restricting trade",
      paragraphs: [
        "Apart from tariffs, governments use several tools to limit imports. A quota is a limit on the quantity of a particular good that may be imported in a period. An embargo is a complete ban on trade with a particular country or in particular goods. An import licence is official permission to bring certain goods into the country, and the government can refuse it. Anti-dumping duties are extra charges on goods sold below their normal price.",
      ],
      table: {
        caption: "Tools for restricting foreign trade",
        head: ["Tool", "How it works", "Aim"],
        rows: [
          ["Tariff", "A tax on imported goods", "Raise revenue and protect local producers"],
          ["Quota", "A limit on the quantity imported", "Control the supply of a good from abroad"],
          ["Embargo", "A complete ban on trade", "Stop trade for political or economic reasons"],
          ["Import licence", "Permission needed before importing", "Allow the government to control what comes in"],
          ["Anti-dumping duty", "An extra charge on dumped goods", "Protect local producers from unfair prices"],
        ],
      },
    },
    {
      heading: "5. Tools for promoting exports",
      paragraphs: [
        "Governments also help exporters. An export subsidy is a payment that lowers the cost of producing goods for sale abroad. Tax relief on export earnings reduces the tax that an exporter pays. Export credit guarantees protect exporters against non-payment by buyers abroad. Trade fairs and trade missions let exporters show their goods to foreign buyers. Export processing zones offer special facilities to firms that make goods for export.",
      ],
    },
    {
      heading: "6. Documents used in foreign trade",
      paragraphs: [
        "A commercial invoice is the seller’s bill for the goods, showing their description, quantity, price and terms. A packing list shows the contents, the number of packages and the weight of each package. A certificate of origin states the country in which the goods were made, and it is needed to claim the correct tariff rate. A customs declaration gives customs the details of the goods, and it is used to calculate the duty. An import licence is the government’s permission to bring goods in. An insurance certificate shows that the goods are covered against loss or damage during transit. Together, these documents allow the goods to be cleared and the deal to be completed.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A specific tariff is a fixed amount per unit; an ad valorem tariff is a percentage of the value.",
    "Duty under an ad valorem tariff = rate × value of the goods.",
    "A quota limits the quantity imported; an embargo is a complete ban on trade.",
    "An infant industry is a new local industry protected by tariffs until it can compete.",
    "A certificate of origin states the country in which the goods were made.",
    "A packing list shows the contents, number of packages and weight, not the price.",
  ],
  summary:
    "A tariff is a tax on imported goods, either a fixed amount per unit or a percentage of value. Governments impose tariffs to raise revenue, protect infant industries and jobs, and improve the balance of payments. Other restrictive tools include quotas, embargoes, import licences and anti-dumping duties, while export subsidies, tax relief, export credit guarantees and trade fairs promote exports. Commercial invoices, packing lists, certificates of origin and customs declarations are the main documents in foreign trade.",
  quick: {
    intro: "Week 8 revision sheet. Tariffs, the tools for restricting and promoting trade, and the documents.",
    blocks: [
      {
        heading: "1. Tariffs",
        points: [
          "Specific tariff: a fixed amount per unit. Ad valorem tariff: a percentage of the value.",
          "Reasons: raise revenue, protect infant industries and jobs, improve the balance of payments.",
        ],
      },
      {
        heading: "2. Trade tools",
        points: [
          "Restricting: quota, embargo, import licence, anti-dumping duty.",
          "Promoting exports: subsidy, tax relief, export credit guarantee, trade fairs.",
        ],
      },
      {
        heading: "3. Documents",
        points: [
          "Commercial invoice: the seller’s bill. Packing list: contents, packages and weight.",
          "Certificate of origin: where the goods were made. Customs declaration: details for duty.",
        ],
        warning: "A packing list does not show the price. The invoice does.",
      },
    ],
    likely: [
      { question: "What is a tariff?", answer: "A tax charged on goods as they enter a country, usually imports." },
      { question: "What is a specific tariff?", answer: "A fixed amount charged for each unit of goods." },
      { question: "What is an ad valorem tariff?", answer: "A percentage of the value of the goods." },
      { question: "What is a quota?", answer: "A limit on the quantity of a particular good that may be imported." },
      { question: "What is a certificate of origin?", answer: "A document stating the country in which the goods were made." },
      { question: "What is an export subsidy?", answer: "A government payment that lowers the cost of producing goods for sale abroad." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A tariff is", options: ["a payment for shipping services", "a fee for storing goods in a warehouse", "a tax charged on goods entering a country", "a loan given to exporters"], answer: "C", explanation: "A tariff is charged as goods cross the border, usually when they are imported." },
    { number: 2, kind: "Objective", prompt: "An ad valorem tariff is charged as", options: ["a percentage of the value of the goods", "a fixed amount per unit", "a fixed monthly fee", "a fee for each document issued"], answer: "A", explanation: "Ad valorem means according to value, so the duty rises with the value of the goods." },
    { number: 3, kind: "Objective", prompt: "A specific tariff is charged as", options: ["a fixed amount for each unit of goods","a percentage of the importer’s profit","a charge based on the weight of the ship","a charge per ship that enters port"], answer: "A", explanation: "A specific tariff does not change with the value of the goods." },
    { number: 4, kind: "Objective", prompt: "Ten cartons valued at ₦20,000 each attract a 15% ad valorem tariff. The duty payable is", options: ["₦20,000", "₦3,000", "₦300,000", "₦30,000"], answer: "D", explanation: "The value is 10 × 20,000 = 200,000, and 15% of that is 30,000." },
    { number: 5, kind: "Objective", prompt: "A quota is", options: ["a licence to store goods in a warehouse","a ban on all trade with one country","a tax paid on goods that are exported","a limit on how much of a good can be imported"], answer: "D", explanation: "A quota controls how much of a good enters, rather than its price." },
    { number: 6, kind: "Objective", prompt: "An embargo is", options: ["a limit on the price charged for imports","a complete ban on trade with a country or in goods","a discount offered to bulk buyers","a payment made in foreign currency"], answer: "B", explanation: "An embargo stops trade entirely, rather than limiting it." },
    { number: 7, kind: "Objective", prompt: "An infant industry is protected by a tariff because it", options: ["needs no capital to start production","can then lower the price of all imports","needs time to compete with foreign producers","is always larger than foreign firms"], answer: "C", explanation: "A new local industry needs protection until it can match foreign prices and quality." },
    { number: 8, kind: "Objective", prompt: "A government raises tariffs mainly to", options: ["reduce imports and protect local producers", "increase the quantity of imported goods", "reduce its own revenue", "remove all barriers to trade"], answer: "A", explanation: "Higher tariffs make imports dearer, so local goods become more competitive." },
    { number: 9, kind: "Objective", prompt: "An export subsidy is", options: ["a loan repaid by importers to banks","a tax paid on goods that leave the country","a fee charged for an export licence","a government payment that cuts the cost of exporting"], answer: "D", explanation: "The subsidy helps the exporter compete on price in foreign markets." },
    { number: 10, kind: "Objective", prompt: "Trade fairs help exporters by", options: ["removing the need for export documents","reducing the price of imports","showing their goods to foreign buyers","reducing taxes on imports"], answer: "C", explanation: "Trade fairs bring sellers and foreign buyers into contact." },
    { number: 11, kind: "Objective", prompt: "A certificate of origin shows", options: ["the insurance cover for the cargo", "the price the buyer must pay", "the name of the carrier", "the country in which the goods were made"], answer: "D", explanation: "It establishes where the goods come from, which affects the tariff rate." },
    { number: 12, kind: "Objective", prompt: "A packing list shows", options: ["the amount of insurance cover on the cargo","the bank that will pay the seller in full","the contents, packages and weights of a shipment","the rate of exchange on the day of sale"], answer: "C", explanation: "It helps the customs and the buyer check the shipment against the goods ordered." },
    { number: 13, kind: "Objective", prompt: "An import licence is", options: ["official permission to bring certain goods into the country", "a receipt for goods stored in a bonded warehouse", "a certificate of insurance for shipping", "a list of prices for exporters"], answer: "A", explanation: "Without the licence, the government can refuse entry to the goods." },
    { number: 14, kind: "Objective", prompt: "A commercial invoice is", options: ["a receipt issued by a shipping company", "the seller’s bill for the goods, showing price and terms", "a permission to import goods", "a quotation sent before an order is placed"], answer: "B", explanation: "It is the bill that the buyer pays for the goods." },
    { number: 15, kind: "Objective", prompt: "Which of these is a tool for promoting exports?", options: ["an embargo placed on a whole country","export credit guarantees against non-payment","a quota placed on imports of rice","an anti-dumping duty on cheap goods"], answer: "B", explanation: "Export credit guarantees make exporters more willing to sell to buyers abroad." },
    { number: 16, kind: "Theory", prompt: "Define a tariff. Distinguish between a specific tariff and an ad valorem tariff.", answer: "A tariff is a tax charged on goods as they enter a country, usually on imports. A specific tariff is a fixed amount charged for each unit of goods, so the duty does not change with the value of the goods. An ad valorem tariff is a percentage of the value of the goods, so the duty rises as the value rises." },
    { number: 17, kind: "Theory", prompt: "Give three reasons why a government may impose tariffs.", answer: "First, tariffs raise revenue for the government. Second, they protect infant industries and local jobs by making imports dearer than local goods. Third, they reduce imports, which can improve the balance of payments. Tariffs can also be used to respond to goods sold unfairly at low prices." },
    { number: 18, kind: "Theory", prompt: "Describe two tools used to restrict foreign trade and two tools used to promote exports.", answer: "Two tools that restrict trade are a quota, which limits the quantity of a good that may be imported, and an embargo, which is a complete ban on trade with a country or in particular goods. Two tools that promote exports are an export subsidy, which lowers the cost of producing goods for sale abroad, and export credit guarantees, which protect exporters against non-payment by buyers abroad." },
    { number: 19, kind: "Theory", prompt: "Explain why an importer needs an insurance certificate for a shipment, and state what it covers.", answer: "An insurance certificate shows that the goods are insured against loss or damage while they are in transit, from the seller’s port to the buyer. The importer needs it because a shipment can be lost, damaged or destroyed on the voyage, and the cover protects the buyer from that loss." },
    { number: 20, kind: "Theory", prompt: "A trader imports 50 units valued at ₦8,000 each. Calculate the duty under a 10% ad valorem tariff and under a specific tariff of ₦600 per unit. Which gives the larger duty, and by how much?", answer: "Total value = 50 × 8,000 = 400,000. Ad valorem duty = 10% × 400,000 = 40,000. Specific duty = 50 × 600 = 30,000. The ad valorem tariff gives the larger duty, by 40,000 − 30,000 = 10,000." },
  ] as PracticeQuestion[],
};
