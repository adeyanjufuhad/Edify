import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondFinancialAccountingWeek10: Lesson = {
  id: "ss1-second-financial-accounting-week-10",
  week: "Week 10",
  title: "Simple accounting ratios: mark-up and margin",
  subtitle: "Calculate mark-up on cost and margin on sales, convert one into the other, and solve problems on selling price and commission.",
  source: "Written by Edify for the SS1 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define mark-up as profit on cost and margin as profit on selling price.",
    "Calculate the mark-up and the margin from the cost price, the selling price and the profit.",
    "Convert a mark-up into the equivalent margin, and a margin into the equivalent mark-up.",
    "Calculate a manager’s commission that is a percentage of profit, before or after the commission is deducted.",
    "Solve problems that combine cost, selling price, profit, mark-up and margin.",
  ],
  sections: [
    {
      heading: "1. Mark-up and margin defined",
      paragraphs: [
        "The cost price is what the trader paid for the goods. The selling price is what the goods are sold for. The profit is the selling price less the cost price, so selling price equals cost price plus profit. Two ratios describe the same profit in different ways. Mark-up is the profit as a percentage of the cost price. Margin is the profit as a percentage of the selling price.",
        "Mark-up % = profit ÷ cost price × 100. Margin % = profit ÷ selling price × 100. The profit is the same in both, but the figure it is divided by is different. The selling price is always larger than the cost price, so the margin is always smaller than the mark-up for the same profit.",
      ],
    },
    {
      heading: "2. Mark-up on cost",
      paragraphs: [
        "Take an article that costs ₦400 and is sold for ₦500. The profit is ₦500 − ₦400 = ₦100. The mark-up is ₦100 ÷ ₦400 × 100, which is 25 per cent. The cost price was increased by 25 per cent to reach the selling price, and the check is ₦400 × 1.25 = ₦500.",
        "Mark-up questions often give the cost price and the mark-up, and ask for the selling price. The profit is then cost × mark-up ÷ 100, and the selling price is cost plus profit. A cost of ₦200 with a mark-up of 40 per cent gives a profit of ₦80 and a selling price of ₦280.",
      ],
    },
    {
      heading: "3. Margin on sales",
      paragraphs: [
        "Using the same article, the margin is the profit as a percentage of the selling price: ₦100 ÷ ₦500 × 100, which is 20 per cent.",
        "Margin questions give the selling price and the margin, and ask for the profit. The profit is selling price × margin ÷ 100. A selling price of ₦750 with a margin of 20 per cent gives a profit of ₦150, and the cost price is ₦600.",
      ],
    },
    {
      heading: "4. Converting mark-up into margin, and back",
      paragraphs: [
        "If the cost price is taken as 100, a mark-up of m per cent gives a selling price of 100 + m. The margin is then m ÷ (100 + m) × 100. This is the rule for converting a mark-up into a margin. To go the other way, a margin of m per cent gives a mark-up of m ÷ (100 − m) × 100. Each conversion is checked by using the other formula.",
        "The table gives four conversions. Each check column shows the margin worked out from the mark-up, to confirm the result.",
      ],
      table: {
        caption: "Converting mark-up on cost into margin on sales",
        head: ["Mark-up on cost", "Margin on sales", "Check"],
        rows: [
          ["25%", "20%", "25 ÷ 125 × 100 = 20"],
          ["60%", "37.5%", "60 ÷ 160 × 100 = 37.5"],
          ["100%", "50%", "100 ÷ 200 × 100 = 50"],
          ["150%", "60%", "150 ÷ 250 × 100 = 60"],
        ],
      },
    },
    {
      heading: "5. Manager’s commission",
      paragraphs: [
        "A manager is often paid a commission, which is a percentage of the profit. Read the question carefully, because the calculation changes with the wording. If the commission is a percentage of the net profit before the commission is deducted, it is found directly. Example: net profit before commission is ₦200,000 and the commission rate is 5 per cent, so the commission is 5% × ₦200,000 = ₦10,000.",
        "If the commission is a percentage of the profit after the commission is deducted, the profit before commission is not the base. Let the rate be r per cent. The commission is then r ÷ (100 + r) × profit before commission. Example: profit before commission is ₦110,000 and the rate is 10 per cent. The commission is 10 ÷ 110 × ₦110,000 = ₦10,000, and the profit after commission is ₦100,000. Check: 10 per cent of ₦100,000 is ₦10,000.",
      ],
    },
    {
      heading: "6. Worked problem",
      paragraphs: [
        "Mrs Bello’s shop buys goods for ₦480,000 and marks them up by 25 per cent on cost. The table works through the problem. The margin is then found from the selling price, and it matches the conversion in Section 4.",
      ],
      table: {
        caption: "Worked problem: cost ₦480,000, mark-up 25 per cent (amounts in ₦)",
        head: ["Item", "Working", "Amount"],
        rows: [
          ["Cost price", "given", "480,000"],
          ["Profit (mark-up)", "480,000 × 25 ÷ 100", "120,000"],
          ["Selling price", "480,000 + 120,000", "600,000"],
          ["Margin on sales", "120,000 ÷ 600,000 × 100", "20%"],
        ],
      },
    },
  ],
  hiddenFacts: [
    "Mark-up is profit on cost; margin is profit on selling price.",
    "Selling price equals cost price plus profit.",
    "For the same profit, mark-up is always larger than margin.",
    "Margin = mark-up ÷ (100 + mark-up) × 100, and mark-up = margin ÷ (100 − margin) × 100.",
    "A 25 per cent mark-up gives a 20 per cent margin, and a 20 per cent margin gives a 25 per cent mark-up.",
    "Commission on profit after commission = rate ÷ (100 + rate) × profit before commission.",
  ],
  summary:
    "Mark-up is the profit as a percentage of cost, and margin is the profit as a percentage of selling price. The same profit gives a larger mark-up than margin, and the two convert by the formulas margin = mark-up ÷ (100 + mark-up) × 100 and mark-up = margin ÷ (100 − margin) × 100. A manager’s commission is found directly when it is a percentage of profit before commission, and by the r ÷ (100 + r) rule when it is a percentage of profit after commission. Each answer should be checked by working it back.",
  quick: {
    intro: "Week 10 revision sheet. Mark-up, margin, conversions and commission.",
    blocks: [
      {
        heading: "1. Definitions",
        points: [
          "Mark-up % = profit ÷ cost × 100.",
          "Margin % = profit ÷ selling price × 100.",
          "Selling price = cost + profit.",
        ],
      },
      {
        heading: "2. Conversions",
        points: [
          "Margin = mark-up ÷ (100 + mark-up) × 100.",
          "Mark-up = margin ÷ (100 − margin) × 100.",
        ],
        warning: "Do not swap the two formulas. Check each answer by working it back.",
      },
      {
        heading: "3. Commission",
        points: [
          "Percentage of profit before commission: rate × profit.",
          "Percentage of profit after commission: rate ÷ (100 + rate) × profit before commission.",
        ],
      },
    ],
    likely: [
      { question: "What is mark-up?", answer: "Profit as a percentage of cost price." },
      { question: "What is margin?", answer: "Profit as a percentage of selling price." },
      { question: "What is the margin equivalent to a 25 per cent mark-up?", answer: "20 per cent." },
      { question: "What is the mark-up equivalent to a 20 per cent margin?", answer: "25 per cent." },
      { question: "Which is larger for the same profit, mark-up or margin?", answer: "Mark-up." },
      { question: "How is selling price found from cost and mark-up?", answer: "Cost plus the profit, where profit is cost × mark-up ÷ 100." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Mark-up is the profit expressed as a percentage of the", options: ["capital", "selling price", "cost price", "drawings"], answer: "C", explanation: "Mark-up = profit ÷ cost price × 100." },
    { number: 2, kind: "Objective", prompt: "Margin is the profit expressed as a percentage of the", options: ["purchases", "cost price", "opening stock", "selling price"], answer: "D", explanation: "Margin = profit ÷ selling price × 100." },
    { number: 3, kind: "Objective", prompt: "An article costing ₦400 is sold for ₦500. What is the mark-up?", options: ["25 per cent", "20 per cent", "100 per cent", "80 per cent"], answer: "A", explanation: "The profit is ₦100. The mark-up is ₦100 ÷ ₦400 × 100 = 25 per cent." },
    { number: 4, kind: "Objective", prompt: "The same article, costing ₦400 and sold for ₦500, has a margin of", options: ["25 per cent", "20 per cent", "80 per cent", "125 per cent"], answer: "B", explanation: "The margin is ₦100 ÷ ₦500 × 100 = 20 per cent." },
    { number: 5, kind: "Objective", prompt: "The selling price of an article equals its", options: ["cost price plus expenses only", "cost price less profit", "profit divided by cost", "cost price plus profit"], answer: "D", explanation: "The profit is what is added to the cost price to reach the selling price." },
    { number: 6, kind: "Objective", prompt: "A mark-up of 60 per cent is equivalent to a margin of", options: ["40 per cent", "60 per cent", "37.5 per cent", "160 per cent"], answer: "C", explanation: "Margin = 60 ÷ (100 + 60) × 100 = 60 ÷ 160 × 100 = 37.5 per cent." },
    { number: 7, kind: "Objective", prompt: "A margin of 50 per cent is equivalent to a mark-up of", options: ["25 per cent", "50 per cent", "100 per cent", "150 per cent"], answer: "C", explanation: "Mark-up = 50 ÷ (100 − 50) × 100 = 50 ÷ 50 × 100 = 100 per cent." },
    { number: 8, kind: "Objective", prompt: "A mark-up of 150 per cent is equivalent to a margin of", options: ["150 per cent", "60 per cent", "37.5 per cent", "40 per cent"], answer: "B", explanation: "Margin = 150 ÷ (100 + 150) × 100 = 150 ÷ 250 × 100 = 60 per cent." },
    { number: 9, kind: "Objective", prompt: "A margin of 20 per cent is equivalent to a mark-up of", options: ["25 per cent", "20 per cent", "16.67 per cent", "80 per cent"], answer: "A", explanation: "Mark-up = 20 ÷ (100 − 20) × 100 = 20 ÷ 80 × 100 = 25 per cent." },
    { number: 10, kind: "Objective", prompt: "Goods costing ₦480,000 are marked up by 25 per cent. The selling price is", options: ["₦600,000", "₦505,000", "₦580,000", "₦120,000"], answer: "A", explanation: "The profit is ₦480,000 × 25 ÷ 100 = ₦120,000, and ₦480,000 + ₦120,000 = ₦600,000." },
    { number: 11, kind: "Objective", prompt: "A trader sells goods for ₦600,000 with a margin of 20 per cent. The gross profit is", options: ["₦100,000", "₦120,000", "₦480,000", "₦150,000"], answer: "B", explanation: "The gross profit is ₦600,000 × 20 ÷ 100 = ₦120,000." },
    { number: 12, kind: "Objective", prompt: "A manager receives 5 per cent of the net profit before his commission is deducted. If that net profit is ₦200,000, the commission is", options: ["₦10,000", "₦5,000", "₦20,000", "₦9,500"], answer: "A", explanation: "The commission is 5% × ₦200,000 = ₦10,000." },
    { number: 13, kind: "Objective", prompt: "A manager receives 10 per cent of the profit after his commission is deducted. The profit before commission is ₦110,000. What is the commission?", options: ["₦9,000", "₦11,000", "₦100,000", "₦10,000"], answer: "D", explanation: "The commission is 10 ÷ 110 × ₦110,000 = ₦10,000. The profit after commission is ₦100,000, and 10 per cent of that is ₦10,000." },
    { number: 14, kind: "Objective", prompt: "The margin on a sale is 20 per cent. If the selling price is ₦750, the profit is", options: ["₦187.50", "₦600", "₦150", "₦200"], answer: "C", explanation: "The profit is 20 per cent of the selling price: 20% × ₦750 = ₦150." },
    { number: 15, kind: "Objective", prompt: "For the same profit, the mark-up on cost compared with the margin on sales is always", options: ["smaller", "larger", "equal", "unrelated to profit"], answer: "B", explanation: "The cost price is smaller than the selling price, so the same profit divided by cost gives a larger percentage." },
    { number: 16, kind: "Theory", prompt: "Define mark-up and margin, and state the formula for each.", answer: "Mark-up is the profit expressed as a percentage of the cost price: mark-up % = profit ÷ cost price × 100. Margin is the profit expressed as a percentage of the selling price: margin % = profit ÷ selling price × 100. Both use the same profit, but the figure they are divided by is different." },
    { number: 17, kind: "Theory", prompt: "An article costs ₦400 and is sold for ₦500. Calculate the mark-up and the margin, and explain why they are different.", answer: "Profit = ₦500 − ₦400 = ₦100. Mark-up = ₦100 ÷ ₦400 × 100 = 25 per cent. Margin = ₦100 ÷ ₦500 × 100 = 20 per cent. They differ because the mark-up divides by the smaller figure, the cost, and the margin divides by the larger figure, the selling price." },
    { number: 18, kind: "Theory", prompt: "A margin of 20 per cent is given. Show how to find the equivalent mark-up, and check your answer.", answer: "Mark-up = margin ÷ (100 − margin) × 100 = 20 ÷ 80 × 100 = 25 per cent. Check: a cost of ₦400 with a 25 per cent mark-up gives a profit of ₦100 and a selling price of ₦500, and ₦100 ÷ ₦500 × 100 = 20 per cent, which is the given margin." },
    { number: 19, kind: "Theory", prompt: "Explain the difference between a manager’s commission on profit before commission and a commission on profit after commission.", answer: "When the commission is a percentage of profit before commission, it is found directly as the rate multiplied by the profit. When it is a percentage of profit after commission, the commission is part of the profit it is based on. It is found by rate ÷ (100 + rate) × profit before commission." },
    { number: 20, kind: "Theory", prompt: "A shop has a gross profit of ₦60,000 on sales of ₦300,000. Calculate the margin on sales and the mark-up on cost, showing your working.", answer: "Margin = ₦60,000 ÷ ₦300,000 × 100 = 20 per cent. Cost = ₦300,000 − ₦60,000 = ₦240,000. Mark-up = ₦60,000 ÷ ₦240,000 × 100 = 25 per cent. The mark-up of 25 per cent and the margin of 20 per cent agree with the conversion formulas." },
  ] as PracticeQuestion[],
};
