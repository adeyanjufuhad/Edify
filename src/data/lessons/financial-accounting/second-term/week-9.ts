import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondFinancialAccountingWeek9: Lesson = {
  id: "ss1-second-financial-accounting-week-9",
  week: "Week 09",
  title: "The balance sheet",
  subtitle: "Describe the balance sheet, classify assets and liabilities, work out the closing capital, and draw up a balance sheet that balances.",
  source: "Written by Edify for the SS1 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe a balance sheet and state its purpose.",
    "Distinguish between fixed assets and current assets, with examples of each.",
    "Explain liabilities, distinguishing current liabilities from long-term liabilities.",
    "Work out the closing capital from the opening capital, the net profit and the drawings.",
    "Draw up a balance sheet in which total assets equal capital plus liabilities.",
  ],
  sections: [
    {
      heading: "1. What a balance sheet is",
      paragraphs: [
        "A balance sheet is a statement of the financial position of a business on one particular date, such as 31 December. It lists what the business owns, which are its assets, what it owes, which are its liabilities, and the owner’s stake, which is the capital. Unlike the trading account and the profit and loss account, which cover a whole period, the balance sheet is a snapshot of one day.",
        "The balance sheet is built on one equation: assets equal capital plus liabilities. Everything the business owns was paid for either by the owner, which is capital, or by borrowing, which is a liability. Rearranged, capital equals assets less liabilities. This is why the two sides of a balance sheet must always total the same amount.",
      ],
    },
    {
      heading: "2. Assets",
      paragraphs: [
        "Fixed assets, also called non-current assets, are kept in the business for long-term use and are not bought for resale. Premises, a motor van and equipment are fixed assets. Current assets are expected to change into cash within one year. Closing stock, debtors, the bank balance and the cash in hand are current assets. Closing stock comes from the trading account, and debtors are the customers who still owe money on credit.",
      ],
      points: [
        "Fixed assets: premises, motor van, equipment, furniture.",
        "Current assets: closing stock, debtors, bank, cash.",
      ],
    },
    {
      heading: "3. Liabilities and capital",
      paragraphs: [
        "Current liabilities are debts that must be paid within one year. Creditors, who are the suppliers still owed money, and a bank overdraft are current liabilities. Long-term liabilities are debts repayable after more than one year, such as a bank loan repayable over five years.",
        "Capital is the owner’s stake in the business. At the end of the year it is found by taking the opening capital, adding the net profit, and deducting the drawings. Drawings are the money or goods the owner takes out for personal use. Net current assets are the current assets less the current liabilities, and they show how much the business has to meet its short-term debts.",
      ],
    },
    {
      heading: "4. The format",
      paragraphs: [
        "The balance sheet can be laid out side by side, with the capital and liabilities on one side and the assets on the other. The left side shows where the money came from, and the right side shows where the money is now. Within the assets, fixed assets come first, followed by current assets. Within the capital and liabilities, the closing capital comes first, followed by the liabilities.",
      ],
    },
    {
      heading: "5. Worked example: the balance sheet of Mrs Bello’s shop",
      paragraphs: [
        "The example uses the net profit of ₦95,000 from the profit and loss account in Week 8. The opening capital was ₦250,000 and drawings were ₦15,000. The closing capital is ₦250,000 + ₦95,000 − ₦15,000 = ₦330,000. The total of the assets is ₦365,000, and the total of the capital and liabilities is also ₦365,000.",
        "Net current assets are current assets of ₦165,000 less current liabilities of ₦35,000, which is ₦130,000. Adding the fixed assets of ₦200,000 gives net assets of ₦330,000, which equals the closing capital. This is the check that the balance sheet is correct.",
      ],
      table: {
        caption: "Balance sheet of Mrs Bello’s shop as at 31 December 2025 (amounts in ₦)",
        head: ["Capital and liabilities", "₦", "Assets", "₦"],
        rows: [
          ["Capital at start", "250,000", "Equipment", "120,000"],
          ["Add net profit", "95,000", "Motor van", "80,000"],
          ["Less drawings", "−15,000", "Closing stock", "95,000"],
          ["Capital at end", "330,000", "Debtors", "42,000"],
          ["Creditors", "35,000", "Bank", "25,000"],
          ["", "", "Cash", "3,000"],
          ["Total", "365,000", "Total", "365,000"],
        ],
      },
    },
  ],
  hiddenFacts: [
    "A balance sheet is a statement at one date, not a statement over a period.",
    "Assets always equal capital plus liabilities, so both sides of the balance sheet agree.",
    "Premises, motor vans and equipment are fixed assets, used in the business over many years.",
    "Closing stock, debtors, bank and cash are current assets.",
    "Creditors and a bank overdraft are current liabilities; a loan repayable after one year is long-term.",
    "Closing capital equals opening capital plus net profit, less drawings.",
  ],
  summary:
    "A balance sheet is a statement of assets, liabilities and capital at one date, and it is built on the equation assets equal capital plus liabilities. Fixed assets are kept for long-term use, while current assets change into cash within a year. Current liabilities are due within a year, and long-term liabilities are due later. Closing capital is opening capital plus net profit, less drawings, and the balance sheet balances when total assets equal capital plus liabilities.",
  quick: {
    intro: "Week 9 revision sheet. The purpose, classification and the balance sheet equation.",
    blocks: [
      {
        heading: "1. Purpose and equation",
        points: [
          "A statement of assets, liabilities and capital at one date.",
          "Assets = capital + liabilities.",
        ],
      },
      {
        heading: "2. Classifying",
        points: [
          "Fixed assets: premises, motor van, equipment.",
          "Current assets: stock, debtors, bank, cash.",
          "Current liabilities: creditors, bank overdraft. Long-term: a loan repayable after one year.",
        ],
        warning: "Closing stock is a current asset, not a fixed asset.",
      },
      {
        heading: "3. Capital",
        points: [
          "Closing capital = opening capital + net profit − drawings.",
          "Net current assets = current assets − current liabilities.",
        ],
      },
    ],
    likely: [
      { question: "What is a balance sheet?", answer: "A statement of assets, liabilities and capital at one date." },
      { question: "What is the balance sheet equation?", answer: "Assets equal capital plus liabilities." },
      { question: "Is a motor van a fixed asset or a current asset?", answer: "A fixed asset." },
      { question: "Are creditors current or long-term liabilities?", answer: "Current liabilities." },
      { question: "How is closing capital found?", answer: "Opening capital plus net profit, less drawings." },
      { question: "What are net current assets?", answer: "Current assets less current liabilities." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A balance sheet is", options: ["a statement of assets, liabilities and capital at a particular date", "an account of sales for a year", "a list of cash receipts for a month", "a record of drawings only"], answer: "A", explanation: "The balance sheet shows the financial position on one date." },
    { number: 2, kind: "Objective", prompt: "The balance sheet equation is", options: ["assets equal capital minus liabilities", "capital equals assets plus liabilities", "assets equal capital plus liabilities", "liabilities equal assets plus capital"], answer: "C", explanation: "Everything the business owns is financed by the owner’s capital or by liabilities, so assets equal capital plus liabilities." },
    { number: 3, kind: "Objective", prompt: "Premises and motor vans kept for long-term use in the business are classed as", options: ["current assets", "fixed assets", "current liabilities", "drawings"], answer: "B", explanation: "Fixed assets are used in the business over many years and are not bought for resale." },
    { number: 4, kind: "Objective", prompt: "Closing stock is shown on the balance sheet as", options: ["part of capital", "a fixed asset", "a current liability", "a current asset"], answer: "D", explanation: "Closing stock is expected to be sold and turned into cash within a year, so it is a current asset." },
    { number: 5, kind: "Objective", prompt: "Debtors are shown on the balance sheet as", options: ["long-term liabilities", "fixed assets", "current liabilities", "current assets"], answer: "D", explanation: "Debtors owe money to the business and are expected to pay within a year, so they are current assets." },
    { number: 6, kind: "Objective", prompt: "Creditors are shown on the balance sheet as", options: ["current liabilities", "current assets", "fixed assets", "capital"], answer: "A", explanation: "Creditors are suppliers the business owes, and the debts are due within a year." },
    { number: 7, kind: "Objective", prompt: "A bank loan repayable over five years is a", options: ["current asset", "current liability", "long-term liability", "fixed asset"], answer: "C", explanation: "A debt repayable after more than one year is a long-term liability." },
    { number: 8, kind: "Objective", prompt: "The closing capital is found by", options: ["opening capital less net profit, plus drawings", "opening capital plus net profit, less drawings", "opening capital plus sales, less purchases", "net profit plus drawings"], answer: "B", explanation: "Net profit increases capital, and drawings reduce it." },
    { number: 9, kind: "Objective", prompt: "The closing capital of Mrs Bello’s shop is ₦330,000. This amount is equal to", options: ["the closing stock held at the year end", "the total of the creditors and the bank overdraft", "the gross profit earned in the year", "net assets, which are total assets less liabilities"], answer: "D", explanation: "₦365,000 − ₦35,000 = ₦330,000, which is the same as the closing capital." },
    { number: 10, kind: "Objective", prompt: "Net current assets are found by", options: ["capital less drawings", "fixed assets less current assets", "current assets plus current liabilities", "current assets less current liabilities"], answer: "D", explanation: "Net current assets show how much the business has to meet its short-term debts." },
    { number: 11, kind: "Objective", prompt: "Which of these is a fixed asset on a balance sheet?", options: ["a motor van of ₦80,000", "debtors of ₦42,000", "a bank balance of ₦25,000", "creditors of ₦35,000"], answer: "A", explanation: "A motor van used in the business for many years is a fixed asset. The other items are current assets or liabilities." },
    { number: 12, kind: "Objective", prompt: "A business has total assets of ₦365,000 and liabilities of ₦35,000. Its capital is", options: ["₦330,000", "₦400,000", "₦35,000", "₦365,000"], answer: "A", explanation: "Capital = assets − liabilities = ₦365,000 − ₦35,000 = ₦330,000." },
    { number: 13, kind: "Objective", prompt: "Which of these is a current liability?", options: ["debtors", "equipment", "a bank overdraft", "closing stock"], answer: "C", explanation: "A bank overdraft is money owed to the bank and is repayable within a year, so it is a current liability." },
    { number: 14, kind: "Objective", prompt: "The owner’s drawings of ₦15,000 are shown on the balance sheet by", options: ["adding them to net profit", "deducting them from capital", "showing them as a fixed asset", "showing them as income"], answer: "B", explanation: "Drawings reduce the owner’s capital, so they are deducted in the capital section." },
    { number: 15, kind: "Objective", prompt: "A balance sheet is drawn up as at", options: ["the start of the trading account", "a particular date, such as 31 December", "the end of each sale", "the moment a cheque is written"], answer: "B", explanation: "The balance sheet is a statement of the position on one date." },
    { number: 16, kind: "Theory", prompt: "Explain the purpose of a balance sheet.", answer: "The balance sheet shows the financial position of the business at a particular date. It lists what the business owns, which are its assets, what it owes, which are its liabilities, and the owner’s stake, which is the capital. It helps the owner, bankers and suppliers judge whether the business can pay its debts." },
    { number: 17, kind: "Theory", prompt: "Distinguish between fixed assets and current assets, giving two examples of each.", answer: "Fixed assets are kept for long-term use in the business and are not bought for resale, such as premises and a motor van. Current assets are expected to turn into cash within a year, such as closing stock and debtors. Fixed assets are used over many years, while current assets are used up or collected within a year." },
    { number: 18, kind: "Theory", prompt: "Explain the difference between a current liability and a long-term liability, with one example of each.", answer: "A current liability is a debt due for payment within a year, such as creditors or a bank overdraft. A long-term liability is due after more than a year, such as a bank loan repayable over five years." },
    { number: 19, kind: "Theory", prompt: "A business has opening capital of ₦120,000, net profit of ₦40,000 and drawings of ₦10,000. Calculate the closing capital.", answer: "₦120,000 + ₦40,000 − ₦10,000 = ₦150,000. The closing capital is ₦150,000." },
    { number: 20, kind: "Theory", prompt: "Explain why total assets must always equal capital plus liabilities on a balance sheet.", answer: "Everything the business owns was paid for either by the owner, which is capital, or by borrowing from others, which is liabilities. So assets equal capital plus liabilities. Rearranged, capital equals assets less liabilities, which is the net worth of the business." },
  ] as PracticeQuestion[],
};
