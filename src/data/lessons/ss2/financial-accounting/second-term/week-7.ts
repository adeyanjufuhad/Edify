import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFinancialAccountingWeek7: Lesson = {
  id: "ss2-second-financial-accounting-week-7",
  week: "Week 07",
  title: "Mid-term review: weeks 1 to 6",
  subtitle: "A recap of single entry, incomplete records, receipts and payments, subscriptions, and the income and expenditure account, with worked examples.",
  source: "Written by Edify for the SS2 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Calculate opening and closing capital, and the profit or loss, for a single entry business.",
    "Find credit sales and credit purchases from control accounts, and prepare a trading account.",
    "Prepare a receipts and payments account for a non-profit organisation and balance it.",
    "Adjust subscriptions for arrears and advances, and prepare an income and expenditure account.",
    "Prepare a balance sheet that shows the accumulated fund, and check that it balances.",
  ],
  sections: [
    {
      heading: "1. Single entry: capital and profit",
      paragraphs: [
        "Capital is assets less liabilities at a date. In single entry, the profit is found from the change in capital, using the formula profit = closing capital + drawings − additional capital − opening capital. Each figure comes from a statement of affairs at the start and the end of the year.",
        "Worked example. At the start, Mr Ibrahim’s assets were ₦180,000 and his creditors were ₦30,000, so his opening capital is ₦150,000. At the end, his assets were ₦230,000 and his creditors were ₦25,000, so his closing capital is ₦205,000. He took out ₦40,000 for personal use and put in ₦20,000 more capital. Profit = ₦205,000 + ₦40,000 − ₦20,000 − ₦150,000 = ₦75,000.",
      ],
      table: {
        caption: "Mr Ibrahim’s statements of affairs (₦)",
        head: ["Item", "Start of year", "End of year"],
        rows: [
          ["Equipment", "₦90,000", "₦90,000"],
          ["Stock", "₦50,000", "₦70,000"],
          ["Debtors", "₦20,000", "₦35,000"],
          ["Cash and bank", "₦20,000", "₦35,000"],
          ["Total assets", "₦180,000", "₦230,000"],
          ["Less: creditors", "₦30,000", "₦25,000"],
          ["Capital", "₦150,000", "₦205,000"],
        ],
      },
    },
    {
      heading: "2. Incomplete records: control accounts and the trading account",
      paragraphs: [
        "Credit sales are found from the debtors control account: cash received from debtors + closing debtors − opening debtors. Here the figure is ₦136,000 + ₦22,000 − ₦18,000 = ₦140,000. Cash sales of ₦26,000 are added, so total sales are ₦166,000.",
        "Credit purchases are found from the creditors control account: payments to creditors + closing creditors − opening creditors. Here the figure is ₦98,000 + ₦14,000 − ₦11,000 = ₦101,000. Cost of goods sold is opening stock + purchases − closing stock = ₦35,000 + ₦101,000 − ₦28,000 = ₦108,000. Gross profit = ₦166,000 − ₦108,000 = ₦58,000.",
      ],
      table: {
        caption: "Trading account for the year (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Opening stock", "₦35,000", "Sales (₦26,000 cash + ₦140,000 credit)", "₦166,000"],
          ["Purchases (credit)", "₦101,000", "Closing stock", "₦28,000"],
          ["Gross profit", "₦58,000", "", ""],
          ["Total", "₦194,000", "Total", "₦194,000"],
        ],
      },
    },
    {
      heading: "3. The receipts and payments account",
      paragraphs: [
        "A receipts and payments account is a cash record for a non-profit organisation. The opening balance is brought down on the receipts side, and the closing balance is carried down on the payments side. Capital payments, such as furniture, are shown in the account. The two totals must be equal.",
        "Mrs Nwosu’s club had ₦8,000 in cash and bank at the start. It received ₦64,000 in subscriptions. It paid ₦38,000 for other running costs and ₦12,000 for new furniture. The closing balance is ₦72,000 − ₦50,000 = ₦22,000.",
      ],
      table: {
        caption: "Mrs Nwosu’s club: receipts and payments account for the year (₦)",
        head: ["Receipts", "Amount", "Payments", "Amount"],
        rows: [
          ["Balance brought down", "₦8,000", "Other running costs", "₦38,000"],
          ["Subscriptions received", "₦64,000", "Purchase of furniture", "₦12,000"],
          ["", "", "Balance carried down", "₦22,000"],
          ["Total", "₦72,000", "Total", "₦72,000"],
        ],
      },
    },
    {
      heading: "4. Subscriptions and the income and expenditure account",
      paragraphs: [
        "Subscription income = cash received + arrears at the end + advance at the start − arrears at the start − advance at the end. For the club, the arrears were ₦2,000 at the start and ₦5,000 at the end, and the advances were ₦1,000 at the start and ₦2,000 at the end. Subscription income = ₦64,000 + ₦5,000 + ₦1,000 − ₦2,000 − ₦2,000 = ₦66,000.",
        "The furniture is depreciated at 10% of its cost for the year, which is 10% of ₦12,000 = ₦1,200. Expenditure = ₦38,000 + ₦1,200 = ₦39,200. Surplus = ₦66,000 − ₦39,200 = ₦26,800. The furniture payment is not an expense, because the club owns the furniture as an asset.",
      ],
      table: {
        caption: "Mrs Nwosu’s club: income and expenditure account for the year (₦)",
        head: ["Expenditure", "Amount", "Income", "Amount"],
        rows: [
          ["Running costs", "₦38,000", "Subscriptions (adjusted)", "₦66,000"],
          ["Depreciation of furniture", "₦1,200", "", ""],
          ["Surplus for the year", "₦26,800", "", ""],
          ["Total", "₦66,000", "Total", "₦66,000"],
        ],
      },
    },
    {
      heading: "5. The balance sheet and the accumulated fund",
      paragraphs: [
        "At the start, the club’s assets were cash of ₦8,000 and arrears of ₦2,000, and its liability was an advance of ₦1,000. Its accumulated fund was ₦10,000 − ₦1,000 = ₦9,000. At the end, the accumulated fund is ₦9,000 + ₦26,800 = ₦35,800.",
        "On the balance sheet, the furniture is shown at cost less depreciation. The total of the assets is ₦12,000 − ₦1,200 + ₦5,000 + ₦22,000 = ₦37,800. The accumulated fund plus the advance is ₦35,800 + ₦2,000 = ₦37,800. The two sides agree.",
      ],
      table: {
        caption: "Mrs Nwosu’s club: balance sheet at the end of the year (₦)",
        head: ["Assets", "Amount", "Accumulated fund and liabilities", "Amount"],
        rows: [
          ["Furniture at cost", "₦12,000", "Accumulated fund at the start", "₦9,000"],
          ["Less: depreciation", "(₦1,200)", "Add: surplus for the year", "₦26,800"],
          ["Subscriptions in arrears", "₦5,000", "Accumulated fund at the end", "₦35,800"],
          ["Cash and bank", "₦22,000", "Liability: subscriptions in advance", "₦2,000"],
          ["Total", "₦37,800", "Total", "₦37,800"],
        ],
      },
    },
    {
      heading: "6. Checklist of common mistakes",
      paragraphs: [
        "Most marks are lost through signs and through items placed on the wrong side. Use this checklist before you hand in any answer from this topic.",
      ],
      points: [
        "Single entry: add drawings to closing capital, and take away additional capital and opening capital.",
        "Control accounts: the credit sales and purchases are balancing figures, so the account must total on both sides.",
        "Receipts and payments: opening balance on the receipts side, closing balance on the payments side.",
        "Capital items, such as furniture, appear in the receipts and payments account, but they are not expenses.",
        "Subscriptions: arrears and advances must be adjusted at both the start and the end of the year.",
        "Balance sheet: total assets must equal the accumulated fund plus liabilities.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Profit in single entry = closing capital + drawings − additional capital − opening capital.",
    "Credit sales = cash received from debtors + closing debtors − opening debtors.",
    "Cost of goods sold = opening stock + purchases − closing stock. Gross profit = sales − cost of goods sold.",
    "Subscription income = cash received + arrears at the end + advance at the start − arrears at the start − advance at the end.",
    "A capital payment, such as furniture, is a payment in the receipts and payments account but not an expense.",
    "The balance sheet balances when total assets = accumulated fund + liabilities.",
  ],
  summary:
    "Mid-term revision covers capital and profit in single entry, the control accounts used with incomplete records, and the receipts and payments account of a non-profit organisation. Subscriptions are adjusted for arrears and advances at both dates to find the income. The income and expenditure account, the accumulated fund and the balance sheet are linked, and each must agree with the others.",
  quick: {
    intro: "Week 7 revision sheet. Weeks 1 to 6 in one page.",
    blocks: [
      {
        heading: "1. Single entry and control accounts",
        points: [
          "Profit = closing capital + drawings − additional capital − opening capital.",
          "Credit sales and credit purchases are the balancing figures in the control accounts.",
        ],
      },
      {
        heading: "2. Receipts and payments and subscriptions",
        points: [
          "Receipts and payments account: cash basis, opening balance on the receipts side, closing on the payments side.",
          "Subscription income: cash received + arrears at end + advance at start − arrears at start − advance at end.",
        ],
        warning: "Capital items are not expenses.",
      },
      {
        heading: "3. Final accounts",
        points: [
          "Surplus = income − expenditure. Expenditure includes depreciation.",
          "Balance sheet: total assets = accumulated fund + liabilities.",
        ],
      },
    ],
    likely: [
      { question: "What is the formula for single entry profit?", answer: "Closing capital + drawings − additional capital − opening capital." },
      { question: "How is cost of goods sold found?", answer: "Opening stock + purchases − closing stock." },
      { question: "Which side carries the opening balance in a receipts and payments account?", answer: "The receipts side." },
      { question: "What adds arrears at the end to subscription income?", answer: "Arrears at the end are added to cash received, because they are income of the year." },
      { question: "Is furniture bought for cash an expense?", answer: "No. It is an asset, shown as a payment in the receipts and payments account." },
      { question: "What must the balance sheet show?", answer: "Total assets equal the accumulated fund plus liabilities." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A sole trader’s capital is ₦64,000 at the start and ₦88,000 at the end. Drawings are ₦20,000 and additional capital is ₦6,000. The profit for the year is", options: ["₦52,000", "₦24,000", "₦38,000", "₦32,000"], answer: "C", explanation: "Profit = closing capital + drawings − additional capital − opening capital = ₦88,000 + ₦20,000 − ₦6,000 − ₦64,000 = ₦38,000." },
    { number: 2, kind: "Objective", prompt: "A trader’s stock is ₦35,000 at the start and ₦28,000 at the end. Purchases for the year are ₦101,000. The cost of goods sold is", options: ["₦108,000", "₦94,000", "₦136,000", "₦164,000"], answer: "A", explanation: "Cost of goods sold = ₦35,000 + ₦101,000 − ₦28,000 = ₦108,000." },
    { number: 3, kind: "Objective", prompt: "A trader received ₦136,000 from debtors in cash. Debtors were ₦18,000 at the start and ₦22,000 at the end. Credit sales for the year are", options: ["₦140,000", "₦146,000", "₦190,000", "₦154,000"], answer: "A", explanation: "Credit sales = ₦136,000 + ₦22,000 − ₦18,000 = ₦140,000." },
    { number: 4, kind: "Objective", prompt: "A trader paid ₦87,000 to creditors in the year. Creditors were ₦12,000 at the start and ₦9,000 at the end. Credit purchases for the year are", options: ["₦108,000", "₦90,000", "₦84,000", "₦78,000"], answer: "C", explanation: "Credit purchases = payments + closing creditors − opening creditors = ₦87,000 + ₦9,000 − ₦12,000 = ₦84,000." },
    { number: 5, kind: "Objective", prompt: "A club has an opening cash balance of ₦9,500. Receipts for the year, excluding the opening balance, are ₦41,000 and payments are ₦36,250. The closing balance is", options: ["₦4,750", "₦14,250", "₦45,500", "₦31,500"], answer: "B", explanation: "Closing balance = ₦9,500 + ₦41,000 − ₦36,250 = ₦14,250." },
    { number: 6, kind: "Objective", prompt: "A club received ₦57,000 in subscriptions in cash. Arrears were ₦4,000 at the start and ₦2,500 at the end. Advances were ₦1,500 at the start and ₦3,000 at the end. The subscription income for the year is", options: ["₦50,000", "₦61,000", "₦57,000", "₦54,000"], answer: "D", explanation: "₦57,000 + ₦2,500 + ₦1,500 − ₦4,000 − ₦3,000 = ₦54,000." },
    { number: 7, kind: "Objective", prompt: "A non-profit club has income of ₦72,400 and expenditure of ₦68,900 for the year. The result is a", options: ["deficit of ₦3,500", "surplus of ₦3,500", "surplus of ₦141,300", "deficit of ₦141,300"], answer: "B", explanation: "Surplus = ₦72,400 − ₦68,900 = ₦3,500. Income is greater than expenditure." },
    { number: 8, kind: "Objective", prompt: "A club’s accumulated fund was ₦47,000 at the start of the year. It made a deficit of ₦5,000 for the year, with no capital items. The accumulated fund at the end is", options: ["₦42,000", "₦52,000", "₦47,000", "₦5,000"], answer: "A", explanation: "Accumulated fund at the end = ₦47,000 − ₦5,000 = ₦42,000, because a deficit reduces the fund." },
    { number: 9, kind: "Objective", prompt: "A trader’s opening capital is ₦150,000 and closing capital is ₦120,000. Drawings are ₦16,000 and no additional capital was put in. The result for the year is a", options: ["loss of ₦286,000", "profit of ₦14,000", "loss of ₦14,000", "profit of ₦286,000"], answer: "C", explanation: "Profit = ₦120,000 + ₦16,000 − ₦0 − ₦150,000 = −₦14,000, which is a loss of ₦14,000." },
    { number: 10, kind: "Objective", prompt: "A motor van costing ₦450,000 is depreciated at 20% of its cost for the year. The depreciation charge is", options: ["₦450,000", "₦45,000", "₦360,000", "₦90,000"], answer: "D", explanation: "Depreciation = 20% of ₦450,000 = ₦90,000." },
    { number: 11, kind: "Objective", prompt: "A balance sheet shows total assets of ₦96,500 and liabilities of ₦4,500. The accumulated fund is", options: ["₦4,500", "₦101,000", "₦96,500", "₦92,000"], answer: "D", explanation: "Accumulated fund = total assets − total liabilities = ₦96,500 − ₦4,500 = ₦92,000." },
    { number: 12, kind: "Objective", prompt: "Which of these is the correct formula for gross profit?", options: ["sales − cost of goods sold", "cost of goods sold − sales", "sales + purchases − closing stock", "sales − purchases"], answer: "A", explanation: "Gross profit = sales − cost of goods sold. Purchases alone do not give cost of goods sold, because the stock changes must be included." },
    { number: 13, kind: "Objective", prompt: "In a receipts and payments account, the opening balance brought down is equal to", options: ["the total of the payments for the year", "the total of the receipts for the year", "the closing balance of the previous period", "the surplus of the previous year"], answer: "C", explanation: "The cash held at the end of one period is the cash held at the start of the next, so it is brought down as the opening balance." },
    { number: 14, kind: "Objective", prompt: "A trader banked cash sales of ₦57,000 and had credit sales of ₦126,500. Total sales for the year are", options: ["₦69,500", "₦183,500", "₦57,000", "₦126,500"], answer: "B", explanation: "Total sales = cash sales + credit sales = ₦57,000 + ₦126,500 = ₦183,500." },
    { number: 15, kind: "Objective", prompt: "A club paid ₦15,000 in expenses during the year and owed ₦8,000 for expenses at the year end. Expenditure for the year, ignoring depreciation, is", options: ["₦23,000", "₦15,000", "₦7,000", "₦8,000"], answer: "A", explanation: "Expenditure = expenses paid + expenses owed = ₦15,000 + ₦8,000 = ₦23,000." },
    { number: 16, kind: "Theory", prompt: "Explain the difference between a receipts and payments account and an income and expenditure account, using one item that appears in only one of them.", answer: "A receipts and payments account is on the cash basis and shows the cash balances. An income and expenditure account is on the accrual basis and shows the surplus or deficit. Depreciation appears only in the income and expenditure account, because it is an expense that does not involve cash. A cash payment for furniture appears only in the receipts and payments account, because it is a capital item." },
    { number: 17, kind: "Theory", prompt: "Explain why a single entry trader prepares a statement of affairs at both the start and the end of the year.", answer: "The statement of affairs lists the assets and liabilities at a date, and the difference is the capital. A statement at the start gives the opening capital, and a statement at the end gives the closing capital. The change in capital, adjusted for drawings and additional capital, gives the profit or loss for the year." },
    { number: 18, kind: "Theory", prompt: "Explain why subscriptions in arrears at the start of the year are taken away when subscription income is calculated.", answer: "Arrears at the start are amounts owed for last year. If they are paid this year, the cash received includes them, but they are income of last year. Taking them away from the cash received leaves only the subscriptions that belong to this year." },
    { number: 19, kind: "Theory", prompt: "Explain how a club’s balance sheet is checked, and state what must be equal.", answer: "The balance sheet is checked by making sure the total assets equal the accumulated fund plus the liabilities. Both totals are added up, and they must be equal. If they are not equal, one of the figures is wrong, or an item has been left out or entered on the wrong side." },
    { number: 20, kind: "Theory", prompt: "Explain what is meant by cost of goods sold, and show how it is calculated.", answer: "Cost of goods sold is the cost of the goods that were sold during the year. It is calculated as opening stock plus purchases, less closing stock. The closing stock is taken away, because it has not been sold." },
  ] as PracticeQuestion[],
};
