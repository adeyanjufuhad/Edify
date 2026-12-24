import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondCommerceWeek7: Lesson = {
  id: "ss1-second-commerce-week-7",
  week: "Week 07",
  title: "Imports, exports, balance of trade and balance of payments",
  subtitle: "Divide foreign trade into visible and invisible trade, follow the steps of a foreign trade deal, and work out the balance of trade and the balance of payments.",
  source: "Written by Edify for the SS1 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Distinguish between visible and invisible trade, with examples of each.",
    "Describe the main steps in the procedure for a foreign trade transaction.",
    "Calculate the balance of trade and state whether it is a surplus or a deficit.",
    "Explain the parts of the balance of payments, including the current account and the capital account.",
    "Calculate the current account balance and the overall balance of payments from given figures.",
  ],
  sections: [
    {
      heading: "1. Visible and invisible trade",
      paragraphs: [
        "Foreign trade is divided into two parts. Visible trade is the trade in physical goods, which can be seen, counted and weighed as they cross the border. Invisible trade is the trade in services, which cannot be touched. Services include shipping, insurance, banking, tourism and the fees paid to foreign consultants or schools.",
        "The difference matters because visible trade is recorded at the port or the border, while invisible trade is recorded through payments and receipts between banks and firms. Both affect the money a country earns and spends abroad.",
      ],
      table: {
        caption: "Visible and invisible trade with examples",
        head: ["Type", "What it covers", "Examples"],
        rows: [
          ["Visible trade", "Physical goods", "Cocoa exported; rice and machinery imported"],
          ["Invisible trade", "Services", "Shipping, insurance, banking, tourism"],
        ],
      },
    },
    {
      heading: "2. Procedure for a foreign trade deal",
      paragraphs: [
        "A foreign trade deal follows a series of steps, and each step has a document attached to it. The buyer usually begins with an enquiry to a supplier about the goods, price and delivery time. The supplier replies with a quotation, often a pro forma invoice, which is a preliminary bill showing the price and terms. The buyer then places a firm order.",
        "The buyer and seller agree how payment will be made. A letter of credit is a promise by a bank to pay the seller once the required documents are presented in the correct form. The goods are then shipped, and the carrier issues a bill of lading, which is a receipt for the goods and a document of title. The goods are insured, and the buyer clears them through customs before they are released. Payment and delivery are completed when the goods reach the buyer.",
      ],
      points: [
        "1. Enquiry and quotation (pro forma invoice).",
        "2. Firm order and agreement on payment, often by letter of credit.",
        "3. Shipment, with a bill of lading issued by the carrier.",
        "4. Insurance of the goods during transit.",
        "5. Customs clearance at the port or airport, then delivery and payment.",
      ],
    },
    {
      heading: "3. Balance of trade",
      paragraphs: [
        "The balance of trade is the difference between the value of a country’s visible exports and the value of its visible imports over a period, usually a year. Where exports are greater than imports, the balance is a surplus. Where imports are greater than exports, it is a deficit. A surplus is a sign that the country sold more goods abroad than it bought.",
        "Worked example. Take a country with visible exports of ₦4,500 million and visible imports of ₦5,200 million. Balance of trade = exports − imports = 4,500 − 5,200 = −700. The answer is negative, so there is a deficit of ₦700 million. Check: 5,200 − 4,500 = 700, so imports exceed exports by ₦700 million.",
      ],
      table: {
        caption: "Balance of trade: worked example (₦ million)",
        head: ["Item", "Calculation", "Amount"],
        rows: [
          ["Visible exports", "Given", "4,500"],
          ["Visible imports", "Given", "5,200"],
          ["Balance of trade", "4,500 − 5,200", "−700"],
        ],
      },
    },
    {
      heading: "4. Balance of payments",
      paragraphs: [
        "The balance of payments is a record of all the economic transactions between the residents of a country and the rest of the world over a period. It is wider than the balance of trade, because it includes invisible trade, transfers and movements of money for loans and investment. It has two main parts. The current account records the balance of trade, the net invisible trade and net transfers, such as money sent home by citizens working abroad. The capital account records money moving in and out for loans, investment and other long-term capital.",
        "Worked example. Use the same visible trade figures as before. Invisible receipts are ₦300 million and invisible payments are ₦500 million, so net invisible trade = 300 − 500 = −200. The current account balance = balance of trade + net invisible trade = −700 − 200 = −900. If capital inflows are ₦1,000 million and capital outflows are ₦600 million, the net capital account = 1,000 − 600 = 400. The overall balance = −900 + 400 = −500, a deficit of ₦500 million.",
      ],
      table: {
        caption: "Balance of payments: worked example (₦ million)",
        head: ["Item", "Calculation", "Amount"],
        rows: [
          ["Balance of trade", "Carried from the previous table", "−700"],
          ["Net invisible trade", "300 − 500", "−200"],
          ["Current account balance", "−700 − 200", "−900"],
          ["Net capital account", "1,000 − 600", "400"],
          ["Overall balance of payments", "−900 + 400", "−500"],
        ],
      },
    },
    {
      heading: "5. Reading the results",
      paragraphs: [
        "A deficit means the country paid out more money than it received from abroad over the period. It must be financed, either by drawing on its foreign reserves or by borrowing from abroad. A deficit that continues for a long time can weaken the currency and make imports dearer. A surplus means the country received more than it paid, which can strengthen its reserves. The balance of trade is only one part of the picture, so both the current account and the overall balance should be read together.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Visible trade is trade in goods; invisible trade is trade in services such as shipping, insurance and banking.",
    "Balance of trade = visible exports minus visible imports.",
    "A bill of lading is issued by the carrier and is a receipt for goods shipped.",
    "The current account = balance of trade + net invisible trade + net transfers.",
    "The capital account records long-term money movements, such as loans and investment.",
    "A deficit must be financed from foreign reserves or by borrowing from abroad.",
  ],
  summary:
    "Foreign trade divides into visible trade in goods and invisible trade in services. A foreign trade deal moves through enquiry, order, payment, shipment, insurance and customs clearance. The balance of trade is visible exports minus visible imports, and the balance of payments adds invisible trade, transfers and capital movements. A surplus means more money came in than went out, and a deficit means more went out than came in.",
  quick: {
    intro: "Week 7 revision sheet. Visible and invisible trade, the steps of a deal, and the two balances.",
    blocks: [
      {
        heading: "1. Visible and invisible trade",
        points: [
          "Visible: goods. Invisible: services such as shipping, insurance, banking and tourism.",
          "The deal runs: enquiry, quotation, order, payment, shipment, insurance, customs.",
        ],
      },
      {
        heading: "2. Balance of trade",
        points: [
          "Balance of trade = visible exports − visible imports.",
          "Exports greater than imports is a surplus. Imports greater than exports is a deficit.",
        ],
      },
      {
        heading: "3. Balance of payments",
        points: [
          "Current account = balance of trade + net invisible trade + net transfers.",
          "Overall balance = current account + net capital account.",
        ],
        warning: "Use the minus sign for a deficit. A deficit of ₦700 million is written −700.",
      },
    ],
    likely: [
      { question: "What is visible trade?", answer: "Trade in physical goods that can be seen and counted." },
      { question: "What is invisible trade?", answer: "Trade in services such as shipping, insurance, banking and tourism." },
      { question: "What is a bill of lading?", answer: "A receipt for goods shipped, issued by the carrier." },
      { question: "How is the balance of trade found?", answer: "Visible exports minus visible imports." },
      { question: "What does the current account include?", answer: "The balance of trade, net invisible trade and net transfers." },
      { question: "What is the capital account?", answer: "The record of money moving in and out for loans, investment and other long-term capital." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Visible trade means trade in", options: ["services such as banking and insurance", "goods that can be seen and counted", "shares sold on the stock exchange", "loans borrowed from abroad"], answer: "B", explanation: "Visible trade is physical goods crossing the border." },
    { number: 2, kind: "Objective", prompt: "Invisible trade includes", options: ["crude oil carried in tankers by sea","rice and cement sold locally","machinery imported in crates","shipping, insurance and banking services"], answer: "D", explanation: "Services are invisible because they cannot be touched or counted at the border." },
    { number: 3, kind: "Objective", prompt: "The first step in a foreign trade deal is usually", options: ["an enquiry to a possible supplier", "shipping the goods to the buyer", "clearing the goods at customs", "paying the insurance premium"], answer: "A", explanation: "The buyer first asks about the goods, the price and the delivery time." },
    { number: 4, kind: "Objective", prompt: "A pro forma invoice is", options: ["a preliminary bill sent with the quotation", "a receipt issued after payment", "a delivery note for goods", "a credit note for returned goods"], answer: "A", explanation: "It shows the price and terms before the firm order is placed." },
    { number: 5, kind: "Objective", prompt: "A bill of lading is issued by the", options: ["insurance company on payment of a premium", "bank when a loan is approved", "customs officer at the border", "carrier, as a receipt for goods shipped"], answer: "D", explanation: "It records that the carrier has received the goods for shipment." },
    { number: 6, kind: "Objective", prompt: "Balance of trade is", options: ["the total of all capital inflows", "the value of all invisible trade", "visible exports minus visible imports", "the total of foreign loans received"], answer: "C", explanation: "It leaves out services, transfers and capital movements." },
    { number: 7, kind: "Objective", prompt: "A country has visible exports of ₦6,800 million and visible imports of ₦4,250 million. Its balance of trade is", options: ["a surplus of ₦11,050 million", "a deficit of ₦2,550 million", "a surplus of ₦2,550 million", "a deficit of ₦11,050 million"], answer: "C", explanation: "6,800 − 4,250 = 2,550, and the result is positive, so it is a surplus." },
    { number: 8, kind: "Objective", prompt: "A surplus on the balance of trade means that", options: ["exports exceed imports","imports exceed exports","exports are equal to imports","imports are cheaper than exports"], answer: "A", explanation: "A surplus is the excess of visible exports over visible imports." },
    { number: 9, kind: "Objective", prompt: "The balance of payments records", options: ["the stock of goods held in all warehouses","only goods traded with neighbouring countries","all economic transactions with the rest of the world","the budget of a state government"], answer: "C", explanation: "It is a broad record covering goods, services, transfers and capital." },
    { number: 10, kind: "Objective", prompt: "The current account of the balance of payments includes", options: ["only loans received from abroad by banks","balance of trade, net invisible trade and transfers","only shares bought by foreign investors","only the gold held by the central bank"], answer: "B", explanation: "The current account covers trade in goods, services and transfers." },
    { number: 11, kind: "Objective", prompt: "Invisible receipts of ₦1,200 million and invisible payments of ₦1,450 million give net invisible trade of", options: ["a surplus of ₦2,650 million", "a surplus of ₦250 million", "a deficit of ₦2,650 million", "a deficit of ₦250 million"], answer: "D", explanation: "1,200 − 1,450 = −250, which is a deficit of ₦250 million." },
    { number: 12, kind: "Objective", prompt: "A balance of trade deficit of ₦600 million and a net invisible deficit of ₦150 million, with no transfers, give a current account of", options: ["a deficit of ₦750 million", "a surplus of ₦750 million", "a deficit of ₦450 million", "a surplus of ₦450 million"], answer: "A", explanation: "−600 − 150 = −750, a deficit of ₦750 million." },
    { number: 13, kind: "Objective", prompt: "A capital inflow means", options: ["goods leaving the country for sale abroad","money flowing in from foreign loans or investment","a payment for shipping services abroad","a fall in the price of imported goods"], answer: "B", explanation: "Capital inflows are money coming in for loans and investment." },
    { number: 14, kind: "Objective", prompt: "A deficit in the overall balance of payments is most likely to be covered by", options: ["a fall in the number of visible imports","increasing exports of services only","raising the price of crude oil at home","drawing on foreign reserves or borrowing from abroad"], answer: "D", explanation: "A country that paid out more than it received must find the difference from reserves or loans." },
    { number: 15, kind: "Objective", prompt: "Which of these is a visible export?", options: ["a bank loan from a foreign bank overseas","crude oil sent by tanker to a buyer abroad","insurance cover for a cargo in transit","tourism spending by visitors to Nigeria"], answer: "B", explanation: "Crude oil is a physical good that crosses the border." },
    { number: 16, kind: "Theory", prompt: "Explain the difference between visible and invisible trade. Give two examples of each.", answer: "Visible trade is trade in physical goods that can be seen and counted as they cross the border, such as cocoa exported or machinery imported. Invisible trade is trade in services that cannot be touched, such as shipping, insurance, banking and tourism. Visible trade examples include cocoa exported and machinery imported, while invisible trade examples include shipping and insurance services." },
    { number: 17, kind: "Theory", prompt: "Describe three steps in the procedure for a foreign trade transaction and state the document used at each step.", answer: "At the enquiry stage, the buyer asks the supplier about goods, price and delivery, and the supplier replies with a quotation, often a pro forma invoice. When goods are shipped, the carrier issues a bill of lading as a receipt for the goods. At customs clearance, the buyer presents the customs declaration with the invoice, packing list and insurance certificate, pays the duty, and the goods are released." },
    { number: 18, kind: "Theory", prompt: "A country exports goods worth ₦3,000 million and imports goods worth ₦3,800 million. Calculate its balance of trade and state whether it is a surplus or a deficit.", answer: "Balance of trade = exports − imports = 3,000 − 3,800 = −800. The result is negative, so the country has a deficit of ₦800 million. Check: 3,800 − 3,000 = 800, and imports exceed exports by ₦800 million." },
    { number: 19, kind: "Theory", prompt: "Explain what the balance of payments records, and name its two main parts.", answer: "The balance of payments records all economic transactions between the residents of a country and the rest of the world over a period. Its two main parts are the current account, which records the balance of trade, net invisible trade and net transfers, and the capital account, which records money moving in and out for loans, investment and other long-term capital." },
    { number: 20, kind: "Theory", prompt: "A country has a current account deficit. Explain what this means and how the deficit may be financed.", answer: "A current account deficit means that over the period the country paid out more for its imports, services and transfers than it received from abroad. The deficit must be financed, either by drawing on the country’s foreign reserves or by borrowing from abroad or receiving capital inflows, such as foreign loans and investment." },
  ] as PracticeQuestion[],
};
