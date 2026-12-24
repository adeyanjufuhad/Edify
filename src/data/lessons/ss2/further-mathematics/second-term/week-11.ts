import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFurtherMathematicsWeek11: Lesson = {
  id: "ss2-second-further-mathematics-week-11",
  week: "Week 11",
  title: "Operations research: the inventory model",
  subtitle: "Explain inventory and its costs, define the terms of the model, and compute the optimal order quantity and total cost.",
  source: "Written by Edify for the SS2 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the concept of inventory and why a business holds stock.",
    "Define the terms of the inventory model: annual demand, order quantity, ordering cost, holding cost, lead time and reorder level.",
    "Compute the optimal order quantity Q = √(2DC₀ ÷ h) in an inventory model.",
    "Calculate the number of orders, the cycle time, the average stock and the total annual cost.",
    "Interpret the results of the model for a business decision.",
  ],
  sections: [
    {
      heading: "1. What inventory is",
      paragraphs: [
        "Inventory is the stock of goods a business keeps so that it can meet demand. A bakery keeps flour, a provision store keeps rice and sugar, and a bookshop keeps textbooks on its shelves. Operations research is the use of mathematical models to make decisions like these, and the inventory model answers two questions: how much to order each time, and how often to order.",
        "Stock has a cost either way. If the business orders too often, it pays a large total of ordering costs. If it orders in very large amounts, it pays a large total of holding costs, because the goods sit in store. The inventory model finds the order size where these two costs balance.",
      ],
    },
    {
      heading: "2. The terms of the model",
      paragraphs: [
        "The model uses these symbols. D is the annual demand, in units per year. Q is the order quantity, in units per order. C₀ is the ordering cost, in naira per order, which covers paperwork, transport and receiving. h is the holding cost, in naira per unit per year, which covers storage, insurance and the money tied up in stock. All quantities must use the same unit of time.",
        "The number of orders in a year is N = D ÷ Q. The cycle time, the time between two orders, is Q ÷ D years. When stock falls evenly from Q to zero, the average stock is Q ÷ 2. The lead time is the time between placing an order and receiving the goods. The reorder level is the stock level at which a new order is placed, so that the goods arrive as the stock runs out.",
      ],
      points: [
        "Annual ordering cost = C₀ × D ÷ Q.",
        "Annual holding cost = h × Q ÷ 2.",
        "Total annual cost (ordering plus holding) = C₀D/Q + hQ/2.",
      ],
    },
    {
      heading: "3. The optimal order quantity",
      paragraphs: [
        "The total cost C₀D/Q + hQ/2 is smallest when the two parts are equal. Solving gives the economic order quantity, Q = √(2DC₀ ÷ h). At this quantity, the annual ordering cost equals the annual holding cost, and the minimum total cost is √(2DC₀h).",
        "Worked example. A shop has annual demand D = 4,000 units, an ordering cost of ₦5,000 per order, and a holding cost of ₦200 per unit per year. Step 1: Q = √(2 × 4,000 × 5,000 ÷ 200) = √(40,000,000 ÷ 200) = √200,000 = 447.21 units, to 2 decimal places. Step 2: the number of orders is 4,000 ÷ 447.21 = 8.944 orders a year. Step 3: the annual ordering cost is 8.944 × ₦5,000 = ₦44,721, to the nearest naira. Step 4: the annual holding cost is (447.21 ÷ 2) × ₦200 = ₦44,721, to the nearest naira. Step 5: the total cost is about ₦89,443, which is the sum of the two parts using the exact values.",
        "Check: the minimum total cost formula gives √(2 × 4,000 × 5,000 × 200) = √8,000,000,000 = ₦89,442.72, which rounds to ₦89,443 and agrees ✓. The two parts are equal, as the theory says ✓.",
      ],
    },
    {
      heading: "4. Cycle time and the reorder level",
      paragraphs: [
        "The cycle time for the economic order quantity in the example is Q ÷ D = 447.2 ÷ 4,000 = 0.1118 years. Using 365 days a year, this is 0.1118 × 365 = 40.8 days. Check: 8.94 orders in 365 days means one order about every 365 ÷ 8.94 = 40.8 days ✓.",
        "The reorder level uses the daily demand and the lead time. Daily demand is 4,000 ÷ 365 = 10.96 units. If the lead time is 14 days, the reorder level is 10.96 × 14 = 153.4, so the shop places a new order when the stock falls to about 153 units. Check: 153.4 ÷ 10.96 = 14 days ✓.",
      ],
    },
    {
      heading: "5. Using the model",
      paragraphs: [
        "The formula Q = √(2DC₀ ÷ h) shows how each quantity affects the order size. A higher holding cost h makes the economic order quantity smaller, because stock is more expensive to keep. A higher demand D or a higher ordering cost C₀ makes it larger, because each order is more costly to place and more stock is needed.",
        "A manager should not treat the answer as exact. The number of orders, such as 8.94, is rounded to a whole number in practice, and the figures depend on the cost estimates used. The model gives a sound starting point, which the manager then adjusts for supplier discounts, storage limits and the risk of running out.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The economic order quantity is Q = √(2DC₀ ÷ h), where D is the annual demand.",
    "At the economic order quantity, the annual ordering cost equals the annual holding cost.",
    "The average stock is Q ÷ 2 when stock falls evenly, so the annual holding cost is hQ ÷ 2.",
    "The number of orders is D ÷ Q, not Q ÷ D, and the cycle time is Q ÷ D years.",
    "Reorder level = daily demand × lead time, with all units and days matching.",
    "A higher holding cost lowers the economic order quantity; a higher ordering cost raises it.",
  ],
  summary:
    "Inventory is the stock a business keeps, and the inventory model balances ordering cost against holding cost. The economic order quantity is Q = √(2DC₀ ÷ h), and at that order size the two annual costs are equal. The number of orders is D ÷ Q, the average stock is Q ÷ 2, and the reorder level is daily demand multiplied by lead time.",
  quick: {
    intro: "Week 11 revision sheet. Inventory terms, the economic order quantity, total cost and the reorder level.",
    blocks: [
      {
        heading: "1. Terms",
        points: [
          "D: annual demand. Q: order quantity. C₀: ordering cost per order. h: holding cost per unit per year.",
          "Lead time: time from ordering to delivery. Reorder level: stock level when a new order is placed.",
        ],
      },
      {
        heading: "2. Formulas",
        points: [
          "Optimal order quantity Q = √(2DC₀ ÷ h).",
          "Number of orders D ÷ Q. Average stock Q ÷ 2. Cycle time Q ÷ D years.",
          "Minimum total cost √(2DC₀h).",
        ],
        warning: "The number of orders is D ÷ Q. Do not invert it.",
      },
      {
        heading: "3. Reorder level",
        points: [
          "Reorder level = daily demand × lead time (same days and units).",
        ],
      },
    ],
    likely: [
      { question: "What is inventory?", answer: "The stock of goods a business keeps to meet demand." },
      { question: "What is the economic order quantity formula?", answer: "Q = √(2DC₀ ÷ h)." },
      { question: "At the economic order quantity, which two annual costs are equal?", answer: "The ordering cost and the holding cost." },
      { question: "What is the average stock when stock falls evenly from Q to zero?", answer: "Q ÷ 2." },
      { question: "What is the reorder level for daily demand of 15 units and a lead time of 6 days?", answer: "90 units." },
      { question: "What is the effect of a higher holding cost on the economic order quantity?", answer: "It makes the economic order quantity smaller." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Inventory means", options: ["the cost of transport only", "a list of customers", "the selling price of an item", "the stock of goods held by a business"], answer: "D", explanation: "Inventory is the stock a business keeps to meet demand." },
    { number: 2, kind: "Objective", prompt: "The holding (carrying) cost of stock is the cost of", options: ["advertising the goods", "placing each order", "delivering goods to customers", "keeping goods in store for a year"], answer: "D", explanation: "Holding cost covers storage, insurance and money tied up in stock, per unit per year." },
    { number: 3, kind: "Objective", prompt: "The ordering (set-up) cost is", options: ["the total demand in a year", "the cost of holding one unit for a year", "the cost of placing one order", "the price paid for one unit"], answer: "C", explanation: "Ordering cost is incurred each time an order is placed, in naira per order." },
    { number: 4, kind: "Objective", prompt: "The formula for the economic order quantity is", options: ["Q = √(h ÷ 2DC₀)", "Q = √(DC₀h)", "Q = 2DC₀ ÷ h", "Q = √(2DC₀ ÷ h)"], answer: "D", explanation: "Setting ordering cost C₀D/Q equal to holding cost hQ/2 gives Q² = 2DC₀/h." },
    { number: 5, kind: "Objective", prompt: "When stock falls evenly from an order quantity Q to zero, the average stock is", options: ["Q", "Q ÷ 2", "2Q", "Q ÷ 4"], answer: "B", explanation: "The stock falls in a straight line from Q to 0, so the average is Q ÷ 2." },
    { number: 6, kind: "Objective", prompt: "A business has annual demand of 3,000 units and orders 300 units each time. The number of orders in a year is", options: ["10", "300", "0.1", "3,000"], answer: "A", explanation: "The number of orders is D ÷ Q = 3,000 ÷ 300 = 10." },
    { number: 7, kind: "Objective", prompt: "The lead time of an order is", options: ["the time the stock lasts", "the time between placing an order and receiving the goods", "the time between two sales", "the delay in receiving payment"], answer: "B", explanation: "Lead time is the delivery time from ordering to receiving the goods." },
    { number: 8, kind: "Objective", prompt: "The reorder level is", options: ["the order quantity", "the largest stock held", "the orders per year", "the stock level at which a new order is placed"], answer: "D", explanation: "The reorder level is the stock level that triggers a new order." },
    { number: 9, kind: "Objective", prompt: "At the economic order quantity, the annual ordering cost is equal to", options: ["the annual purchase cost", "twice the annual holding cost", "the annual holding cost", "zero"], answer: "C", explanation: "The minimum of C₀D/Q + hQ/2 occurs when the two parts are equal." },
    { number: 10, kind: "Objective", prompt: "If the order quantity Q increases and the other quantities stay the same, the annual ordering cost", options: ["decreases", "increases", "stays the same", "doubles"], answer: "A", explanation: "A larger order means fewer orders in the year, so the ordering cost C₀D/Q falls." },
    { number: 11, kind: "Objective", prompt: "A shop has annual demand of 4,000 units, an ordering cost of ₦5,000 per order and a holding cost of ₦200 per unit per year. The economic order quantity is", options: ["89,443 units", "200 units", "8.9 units", "447.2 units"], answer: "D", explanation: "Q = √(2 × 4,000 × 5,000 ÷ 200) = √200,000 = 447.2 units." },
    { number: 12, kind: "Objective", prompt: "A shop has annual demand of 4,000 units, an ordering cost of ₦5,000 per order and a holding cost of ₦200 per unit per year. Its minimum total annual cost of ordering and holding is about", options: ["₦44,721", "₦200,000", "₦89,443", "₦400,000"], answer: "C", explanation: "The total is √(2 × 4,000 × 5,000 × 200) = ₦89,443. Each of the two parts is ₦44,721." },
    { number: 13, kind: "Objective", prompt: "A firm has annual demand of 4,000 units and orders 500 units each time. Using 365 days a year, the cycle time is about", options: ["8 days", "0.125 days", "365 days", "45.6 days"], answer: "D", explanation: "The cycle time is Q ÷ D = 500 ÷ 4,000 = 0.125 years, and 0.125 × 365 = 45.6 days." },
    { number: 14, kind: "Objective", prompt: "A shop orders 600 units at a time and the holding cost is ₦30 per unit per year. The annual holding cost is", options: ["₦9,000", "₦18,000", "₦600", "₦30,000"], answer: "A", explanation: "The average stock is 600 ÷ 2 = 300 units, so the holding cost is 300 × ₦30 = ₦9,000." },
    { number: 15, kind: "Objective", prompt: "Which change makes the economic order quantity smaller?", options: ["an increase in annual demand", "an increase in the holding cost per unit", "an increase in the ordering cost", "a decrease in the holding cost per unit"], answer: "B", explanation: "Q = √(2DC₀ ÷ h) falls when h rises, and rises when D or C₀ rises." },
    { number: 16, kind: "Theory", prompt: "A shop sells 1,200 units a year. Ordering costs ₦2,000 per order and holding costs ₦60 per unit per year. Find the economic order quantity and the number of orders per year.", answer: "Q = √(2 × 1,200 × 2,000 ÷ 60) = √80,000 = 282.8 units. The number of orders is 1,200 ÷ 282.8 = 4.24 a year, so in practice about 4 or 5 orders are placed. Check: 2 × 1,200 × 2,000 ÷ 60 = 80,000, and 282.84² = 80,000 to rounding ✓." },
    { number: 17, kind: "Theory", prompt: "Show that at the economic order quantity, the annual ordering cost equals the annual holding cost.", answer: "Let Q² = 2DC₀ ÷ h. Then hQ² = 2DC₀, so hQ ÷ 2 = DC₀ ÷ Q. The annual holding cost hQ ÷ 2 equals the annual ordering cost C₀D ÷ Q. Check with D = 4,000, C₀ = ₦5,000 and h = ₦200: Q = 447.2, and both costs are about ₦44,721." },
    { number: 18, kind: "Theory", prompt: "A shop has annual demand of 1,200 units, an ordering cost of ₦2,000 per order and a holding cost of ₦60 per unit per year. Find the minimum total annual cost of ordering and holding.", answer: "The minimum total cost is √(2 × 1,200 × 2,000 × 60) = √288,000,000 = ₦16,971, to the nearest naira. Check: at Q = 282.8 units, the ordering cost is 1,200 ÷ 282.8 × 2,000 = ₦8,485 and the holding cost is 141.4 × 60 = ₦8,485, and the sum is ₦16,970 to rounding." },
    { number: 19, kind: "Theory", prompt: "A shop has a daily demand of 15 units and a lead time of 6 days. Explain what the reorder level means, and find it.", answer: "The reorder level is the stock level at which a new order is placed, so that the goods arrive just as the stock runs out. Stock used during the lead time is 15 units a day × 6 days = 90 units. The shop should reorder when its stock falls to 90 units. Check: 90 ÷ 15 = 6 days." },
    { number: 20, kind: "Theory", prompt: "Explain why a business that orders very large quantities at a time may end up with a higher total cost, even though it orders less often.", answer: "Ordering less often reduces the ordering cost, but the average stock is Q ÷ 2, so the holding cost hQ ÷ 2 rises in proportion to Q. Beyond the economic order quantity, the extra holding cost is greater than the saving on ordering, so the total cost rises. The optimum balances the two costs." },
  ] as PracticeQuestion[],
};
