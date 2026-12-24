import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondFinancialAccountingWeek8: Lesson = {
  id: "ss1-second-financial-accounting-week-8",
  week: "Week 08",
  title: "Trading and profit and loss account of a sole trader",
  subtitle: "Prepare a trading account and a profit and loss account from an illustration, find gross and net profit, and interpret the result.",
  source: "Written by Edify for the SS1 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define the trading account and the profit and loss account, and state why each is prepared.",
    "Construct a trading account, showing opening and closing stock, net purchases and net sales.",
    "Construct a profit and loss account that brings down the gross profit and deducts the expenses.",
    "Decide which items belong in the trading account and which belong in the profit and loss account.",
    "Interpret gross profit and net profit as percentages of net sales.",
  ],
  sections: [
    {
      heading: "1. Why the two accounts are prepared",
      paragraphs: [
        "A sole trader is a business owned and run by one person. At the end of each year the trader prepares final accounts to find out how much the business made. The first of these is the trading account, which finds the gross profit. The second is the profit and loss account, which takes the gross profit, adds any other income, deducts the expenses of running the business, and finds the net profit.",
        "Net profit is the reward to the owner. It is added to the owner’s capital in the balance sheet, which is the subject of the next lesson. Drawings, the money or goods the owner takes out for personal use, do not appear in either account.",
      ],
    },
    {
      heading: "2. The trading account",
      paragraphs: [
        "The trading account compares the net sales with the cost of the goods sold. The debit side holds opening stock, net purchases and carriage inwards, which is the cost of bringing goods into the shop. The credit side holds net sales and closing stock. Closing stock is the value of goods unsold at the year end, so it reduces the cost of goods sold.",
        "Net sales are sales less returns inward, and net purchases are purchases less returns outward. The table below is the trading account of Mrs Bello’s shop for the year ended 31 December 2025. The gross profit is the balancing figure, placed on the debit side. Check each total: the debit side is ₦780,000 and the credit side is ₦780,000.",
      ],
      table: {
        caption: "Trading account of Mrs Bello’s shop for the year ended 31 December 2025 (amounts in ₦)",
        head: ["Debit", "₦", "Credit", "₦"],
        rows: [
          ["Opening stock", "80,000", "Net sales (sales 700,000 less returns inward 15,000)", "685,000"],
          ["Net purchases (purchases 420,000 less returns outward 10,000)", "410,000", "Closing stock", "95,000"],
          ["Carriage inwards", "6,000", "", ""],
          ["Gross profit to profit and loss account", "284,000", "", ""],
          ["Total", "780,000", "Total", "780,000"],
        ],
      },
    },
    {
      heading: "3. The profit and loss account",
      paragraphs: [
        "The profit and loss account starts with the gross profit brought down from the trading account, on the credit side. It then lists the expenses on the debit side. Wages of ₦90,000, rent of ₦36,000, electricity and generator fuel of ₦48,000, transport of ₦12,000, discount allowed of ₦3,000 and bad debts of ₦2,000 total ₦191,000. Discount received of ₦2,000 is income and goes on the credit side.",
        "The credit side totals ₦286,000 (gross profit ₦284,000 plus discount received ₦2,000). The expenses total ₦191,000, so the net profit is ₦286,000 less ₦191,000, which is ₦95,000. The net profit is entered on the debit side as the balancing figure, and the total of both sides is ₦286,000.",
      ],
      table: {
        caption: "Profit and loss account of Mrs Bello’s shop for the year ended 31 December 2025 (amounts in ₦)",
        head: ["Debit", "₦", "Credit", "₦"],
        rows: [
          ["Wages", "90,000", "Gross profit from trading account", "284,000"],
          ["Rent", "36,000", "Discount received", "2,000"],
          ["Electricity and generator fuel", "48,000", "", ""],
          ["Transport", "12,000", "", ""],
          ["Discount allowed", "3,000", "", ""],
          ["Bad debts", "2,000", "", ""],
          ["Net profit to capital", "95,000", "", ""],
          ["Total", "286,000", "Total", "286,000"],
        ],
      },
    },
    {
      heading: "4. Where each item goes",
      paragraphs: [
        "The rule is simple: items that relate to buying and selling goods go in the trading account, and items that relate to running the business go in the profit and loss account.",
      ],
      points: [
        "Trading account, debit: opening stock, net purchases, carriage inwards.",
        "Trading account, credit: net sales, closing stock.",
        "Profit and loss account, debit: wages, rent, electricity, transport, carriage outwards, discount allowed, bad debts.",
        "Profit and loss account, credit: gross profit brought down, discount received, commission received.",
        "Returns inward reduce sales. Returns outward reduce purchases. Drawings appear in neither account.",
      ],
    },
    {
      heading: "5. Interpreting the result",
      paragraphs: [
        "Gross profit as a percentage of net sales is found by dividing the gross profit by net sales and multiplying by 100. For this shop, ₦284,000 ÷ ₦685,000 × 100 is about 41.5 per cent. This means about ₦41.50 of every ₦100 of net sales is left after paying for the goods. Net profit as a percentage of net sales is ₦95,000 ÷ ₦685,000 × 100, about 13.9 per cent.",
        "A change in these percentages from one year to the next is more useful than a single figure. If the gross profit percentage falls, the shop may be paying more for goods or charging less for them. If the gross profit percentage is steady but the net profit percentage falls, expenses such as wages or electricity are rising faster than sales.",
      ],
    },
  ],
  hiddenFacts: [
    "The trading account finds gross profit, and the profit and loss account finds net profit.",
    "Returns inward are deducted from sales; returns outward are deducted from purchases.",
    "Opening stock and carriage inwards are debits in the trading account, and closing stock is a credit.",
    "Carriage outwards, rent, wages and discount allowed all go in the profit and loss account.",
    "Drawings are never an expense, because they reduce the owner’s capital.",
    "Net profit is added to the owner’s capital, and it is the balancing figure on the debit side.",
  ],
  summary:
    "The trading account compares net sales with the cost of goods sold to find gross profit. The profit and loss account takes the gross profit, adds other income and deducts the expenses of running the business to find net profit. Returns are deducted from sales and purchases, carriage inwards belongs in the trading account, and drawings never appear in either account. Gross profit and net profit are expressed as percentages of net sales so that the result can be interpreted.",
  quick: {
    intro: "Week 8 revision sheet. The trading account, the profit and loss account and the interpretation of profit.",
    blocks: [
      {
        heading: "1. Trading account",
        points: [
          "Debit: opening stock, net purchases, carriage inwards.",
          "Credit: net sales, closing stock.",
          "Net sales = sales less returns inward. Net purchases = purchases less returns outward.",
        ],
      },
      {
        heading: "2. Profit and loss account",
        points: [
          "Credit: gross profit, discount received, other income.",
          "Debit: wages, rent, electricity, transport, discount allowed, bad debts.",
          "Net profit = gross profit plus other income, less expenses.",
        ],
        warning: "Drawings do not appear in the profit and loss account.",
      },
      {
        heading: "3. Interpreting",
        points: [
          "Gross profit percentage = gross profit ÷ net sales × 100.",
          "Net profit percentage = net profit ÷ net sales × 100.",
        ],
      },
    ],
    likely: [
      { question: "Which account finds gross profit?", answer: "The trading account." },
      { question: "Which account finds net profit?", answer: "The profit and loss account." },
      { question: "Where is closing stock entered?", answer: "On the credit side of the trading account." },
      { question: "Where is carriage inwards entered?", answer: "On the debit side of the trading account." },
      { question: "Where are drawings recorded in the final accounts?", answer: "Nowhere in the trading or profit and loss account. They reduce capital." },
      { question: "How is net sales found?", answer: "Sales less returns inward." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The trading account is prepared mainly to find the", options: ["net profit", "gross profit", "owner’s capital", "drawings"], answer: "B", explanation: "The trading account compares net sales with the cost of goods sold to find gross profit." },
    { number: 2, kind: "Objective", prompt: "The profit and loss account is prepared to find the", options: ["opening stock", "net profit", "closing cash", "gross profit only"], answer: "B", explanation: "The profit and loss account takes gross profit, adds other income and deducts expenses to find net profit." },
    { number: 3, kind: "Objective", prompt: "Which of these is placed on the debit side of the trading account?", options: ["discount received", "closing stock", "net sales", "opening stock"], answer: "D", explanation: "Opening stock is the cost of goods at the start of the year, so it is a debit in the trading account." },
    { number: 4, kind: "Objective", prompt: "Which of these is placed on the credit side of the trading account?", options: ["carriage inwards", "opening stock", "closing stock", "net purchases"], answer: "C", explanation: "Closing stock reduces the cost of goods sold, so it is a credit in the trading account." },
    { number: 5, kind: "Objective", prompt: "Net sales are found by", options: ["deducting returns inward from sales", "adding returns inward to sales", "deducting returns outward from sales", "adding purchases to sales"], answer: "A", explanation: "Net sales = sales less returns inward: ₦700,000 − ₦15,000 = ₦685,000." },
    { number: 6, kind: "Objective", prompt: "Net purchases are equal to", options: ["sales less purchases", "purchases plus returns outward", "purchases plus closing stock", "purchases less returns outward"], answer: "D", explanation: "Net purchases = purchases less returns outward: ₦420,000 − ₦10,000 = ₦410,000." },
    { number: 7, kind: "Objective", prompt: "Carriage inwards, the cost of bringing goods into the shop, is recorded in the", options: ["balance sheet only", "profit and loss account, on the credit side", "trading account, on the debit side", "sales account"], answer: "C", explanation: "Carriage inwards is part of the cost of the goods, so it is a debit in the trading account." },
    { number: 8, kind: "Objective", prompt: "Carriage outwards, the cost of delivering goods to customers, is recorded in the", options: ["trading account, on the credit side", "profit and loss account, on the debit side", "trading account, on the debit side", "balance sheet as a liability"], answer: "B", explanation: "Carriage outwards is a selling expense, so it is a debit in the profit and loss account." },
    { number: 9, kind: "Objective", prompt: "Gross profit is found by", options: ["capital plus the net profit for the year", "net sales less net purchases and all expenses", "net sales plus all expenses", "net sales plus closing stock, less opening stock, net purchases and carriage inwards"], answer: "D", explanation: "Gross profit = net sales + closing stock − (opening stock + net purchases + carriage inwards)." },
    { number: 10, kind: "Objective", prompt: "Net profit is found by", options: ["expenses less gross profit", "gross profit plus other income, less expenses", "gross profit plus expenses", "gross profit less drawings"], answer: "B", explanation: "Net profit is the gross profit plus other income, less the expenses of running the business." },
    { number: 11, kind: "Objective", prompt: "Drawings, the goods and cash the owner takes for personal use, are recorded in", options: ["neither the trading account nor the profit and loss account", "the trading account on the debit side", "the profit and loss account on the debit side", "the trading account on the credit side"], answer: "A", explanation: "Drawings reduce the owner’s capital, so they are shown in the balance sheet, not in either account." },
    { number: 12, kind: "Objective", prompt: "Discount received from suppliers is recorded in the profit and loss account on the", options: ["trading account", "debit side", "credit side", "balance sheet"], answer: "C", explanation: "Discount received is income, so it is a credit in the profit and loss account." },
    { number: 13, kind: "Objective", prompt: "The credit side of the profit and loss account holds gross profit of ₦284,000 and discount received of ₦2,000. The total is", options: ["₦286,000", "₦282,000", "₦284,000", "₦191,000"], answer: "A", explanation: "₦284,000 + ₦2,000 = ₦286,000." },
    { number: 14, kind: "Objective", prompt: "The credit side of a profit and loss account totals ₦286,000 and the expenses total ₦191,000. The net profit is", options: ["₦77,000", "₦191,000", "₦286,000", "₦95,000"], answer: "D", explanation: "₦286,000 − ₦191,000 = ₦95,000, which is entered on the debit side as the balancing figure." },
    { number: 15, kind: "Objective", prompt: "Gross profit is ₦284,000 and net sales are ₦685,000. The gross profit percentage is about", options: ["13.9 per cent", "58.5 per cent", "41.5 per cent", "24.8 per cent"], answer: "C", explanation: "₦284,000 ÷ ₦685,000 × 100 is about 41.5 per cent." },
    { number: 16, kind: "Theory", prompt: "Explain the difference between the trading account and the profit and loss account.", answer: "The trading account finds the gross profit by comparing net sales with the cost of goods sold. The profit and loss account takes this gross profit, adds other income and deducts the expenses of running the business to find the net profit. The net profit is then added to the owner’s capital." },
    { number: 17, kind: "Theory", prompt: "Calculate the cost of goods sold from these figures: opening stock ₦80,000, net purchases ₦410,000, carriage inwards ₦6,000 and closing stock ₦95,000.", answer: "₦80,000 + ₦410,000 + ₦6,000 − ₦95,000 = ₦401,000. The cost of goods sold is ₦401,000." },
    { number: 18, kind: "Theory", prompt: "Explain why closing stock is entered on the credit side of the trading account, and why it is also reported in the balance sheet.", answer: "Closing stock is the goods unsold at the end of the year. It reduces the cost of goods sold, so it is a credit in the trading account. Because the goods still belong to the business, it is also reported as an asset in the balance sheet." },
    { number: 19, kind: "Theory", prompt: "Name two expenses that are recorded on the debit side of the profit and loss account and explain why they are not part of the trading account.", answer: "Rent and wages are examples. Rent is paid to keep the shop open, and wages are paid to staff. Both are costs of running the business rather than costs of buying or bringing in the goods, so they are deducted after gross profit has been found." },
    { number: 20, kind: "Theory", prompt: "A sole trader has net sales of ₦685,000 and gross profit of ₦284,000. Explain what the gross profit percentage tells her.", answer: "The gross profit percentage is ₦284,000 ÷ ₦685,000 × 100, about 41.5 per cent. About ₦41.50 of every ₦100 of net sales is left after paying for the goods. A higher percentage than in earlier years suggests better buying or pricing, and a lower one suggests that costs have risen or prices have fallen." },
  ] as PracticeQuestion[],
};
