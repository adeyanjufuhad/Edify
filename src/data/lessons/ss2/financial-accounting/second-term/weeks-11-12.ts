import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFinancialAccountingWeeks1112: Lesson = {
  id: "ss2-second-financial-accounting-weeks-11-12",
  week: "Weeks 11–12",
  title: "Revision & examination",
  subtitle: "A full-term revision of single entry, incomplete records, non-profit accounts, the income and expenditure account, the balance sheet and partnership accounts, with exam technique.",
  source: "Written by Edify for the SS2 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall and apply the formulas for capital, profit and the change in capital in single entry.",
    "Find credit sales, credit purchases and cost of goods sold, and prepare a trading account from incomplete records.",
    "Prepare a receipts and payments account, adjust subscriptions, and prepare an income and expenditure account and a balance sheet for a non-profit organisation.",
    "Prepare an appropriation account and a partner’s current account, and explain admission, revaluation and goodwill.",
    "Check each answer for signs, totals and the balance of both sides before you finish.",
  ],
  sections: [
    {
      heading: "1. Single entry: capital and profit",
      paragraphs: [
        "Mr Okon runs a bookshop and keeps single entry records. His statements of affairs at the start and the end of the year are shown below. Capital is assets less liabilities at each date. His drawings were ₦30,000, and he put in ₦10,000 of additional capital.",
        "Profit = closing capital + drawings − additional capital − opening capital = ₦169,000 + ₦30,000 − ₦10,000 − ₦129,000 = ₦60,000.",
      ],
      table: {
        caption: "Mr Okon’s statements of affairs (₦)",
        head: ["Item", "Start of year", "End of year"],
        rows: [
          ["Equipment (after depreciation)", "₦60,000", "₦55,000"],
          ["Stock", "₦45,000", "₦60,000"],
          ["Debtors", "₦4,000", "₦16,000"],
          ["Cash and bank", "₦45,000", "₦58,000"],
          ["Total assets", "₦154,000", "₦189,000"],
          ["Less: creditors", "₦25,000", "₦20,000"],
          ["Capital", "₦129,000", "₦169,000"],
        ],
      },
    },
    {
      heading: "2. Incomplete records: control accounts and the trading account",
      paragraphs: [
        "Credit sales = cash received from debtors + closing debtors − opening debtors = ₦128,000 + ₦16,000 − ₦4,000 = ₦140,000. Total sales = ₦140,000 + ₦60,000 cash sales = ₦200,000.",
        "Cash paid to creditors = purchases + opening creditors − closing creditors = ₦110,000 + ₦25,000 − ₦20,000 = ₦115,000. Cost of goods sold = ₦45,000 + ₦110,000 − ₦60,000 = ₦95,000. Gross profit = ₦200,000 − ₦95,000 = ₦105,000. Expenses paid of ₦40,000 and depreciation of ₦5,000 give a net profit of ₦105,000 − ₦45,000 = ₦60,000, the same figure as the capital method.",
      ],
      table: {
        caption: "Mr Okon’s trading account for the year (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Opening stock", "₦45,000", "Sales (₦60,000 cash + ₦140,000 credit)", "₦200,000"],
          ["Purchases", "₦110,000", "Closing stock", "₦60,000"],
          ["Gross profit", "₦105,000", "", ""],
          ["Total", "₦260,000", "Total", "₦260,000"],
        ],
      },
    },
    {
      heading: "3. Receipts and payments: Riverside Club",
      paragraphs: [
        "Riverside Club is a non-profit organisation. It is kept on the cash basis. It had ₦6,000 in cash and bank at the start. It received ₦48,000 in subscriptions. It paid ₦30,000 for running costs and ₦9,000 for new cups. The closing balance is ₦54,000 − ₦39,000 = ₦15,000. The cups are capital items, so they are shown as a payment but not as an expense.",
      ],
      table: {
        caption: "Riverside Club: receipts and payments account for the year (₦)",
        head: ["Receipts", "Amount", "Payments", "Amount"],
        rows: [
          ["Balance brought down", "₦6,000", "Running costs", "₦30,000"],
          ["Subscriptions received", "₦48,000", "Purchase of cups", "₦9,000"],
          ["", "", "Balance carried down", "₦15,000"],
          ["Total", "₦54,000", "Total", "₦54,000"],
        ],
      },
    },
    {
      heading: "4. Subscriptions and the income and expenditure account",
      paragraphs: [
        "Riverside Club had subscriptions in arrears of ₦1,000 at the start and ₦3,000 at the end. It had subscriptions in advance of ₦2,000 at the start and ₦2,000 at the end. Subscription income = ₦48,000 + ₦3,000 + ₦2,000 − ₦1,000 − ₦2,000 = ₦50,000.",
        "Expenditure is the running costs of ₦30,000. The cups are not an expense. Surplus = ₦50,000 − ₦30,000 = ₦20,000. The surplus is shown on the expenditure side, so both sides total ₦50,000.",
      ],
      table: {
        caption: "Riverside Club: income and expenditure account for the year (₦)",
        head: ["Expenditure", "Amount", "Income", "Amount"],
        rows: [
          ["Running costs", "₦30,000", "Subscriptions (adjusted)", "₦50,000"],
          ["Surplus for the year", "₦20,000", "", ""],
          ["Total", "₦50,000", "Total", "₦50,000"],
        ],
      },
    },
    {
      heading: "5. The balance sheet and the accumulated fund",
      paragraphs: [
        "The accumulated fund at the start is the assets less liabilities: ₦6,000 + ₦1,000 − ₦2,000 = ₦5,000. The accumulated fund at the end is ₦5,000 + ₦20,000 = ₦25,000. On the balance sheet, the total assets are ₦9,000 + ₦3,000 + ₦15,000 = ₦27,000, and the fund plus the advance subscriptions is ₦25,000 + ₦2,000 = ₦27,000. The two sides agree.",
      ],
      table: {
        caption: "Riverside Club: balance sheet at the end of the year (₦)",
        head: ["Assets", "Amount", "Accumulated fund and liabilities", "Amount"],
        rows: [
          ["Cups", "₦9,000", "Accumulated fund at the start", "₦5,000"],
          ["Subscriptions in arrears", "₦3,000", "Add: surplus for the year", "₦20,000"],
          ["Cash and bank", "₦15,000", "Accumulated fund at the end", "₦25,000"],
          ["", "", "Liability: subscriptions in advance", "₦2,000"],
          ["Total", "₦27,000", "Total", "₦27,000"],
        ],
      },
    },
    {
      heading: "6. Partnership: the appropriation account",
      paragraphs: [
        "Tayo and Femi are partners. Their net profit after all expenses is ₦84,000. The deed gives interest on capital at 10% a year: Tayo has capital of ₦100,000, so ₦10,000, and Femi has ₦50,000, so ₦5,000. There is no salary. The profit left after these is ₦84,000 − ₦15,000 = ₦69,000, and the deed shares it equally, so each partner receives ₦34,500.",
        "Check: ₦10,000 + ₦5,000 + ₦34,500 + ₦34,500 = ₦84,000. The debit side equals the net profit on the credit side.",
      ],
      table: {
        caption: "Tayo and Femi: appropriation account for the year (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Interest on capital: Tayo", "₦10,000", "Net profit brought down", "₦84,000"],
          ["Interest on capital: Femi", "₦5,000", "", ""],
          ["Share of profit: Tayo (1/2)", "₦34,500", "", ""],
          ["Share of profit: Femi (1/2)", "₦34,500", "", ""],
          ["Total", "₦84,000", "Total", "₦84,000"],
        ],
      },
    },
    {
      heading: "7. Tayo’s current account and examination technique",
      paragraphs: [
        "Tayo’s current account is credited with the interest on capital of ₦10,000 and the share of profit of ₦34,500, a total of ₦44,500. He took out drawings of ₦25,000, which are debited. The balance carried down is ₦44,500 − ₦25,000 = ₦19,500, a credit balance, which means the firm owes Tayo this amount. Under the fixed capital method, his capital stays at ₦100,000.",
      ],
      table: {
        caption: "Tayo’s current account for the year (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Drawings", "₦25,000", "Interest on capital", "₦10,000"],
          ["Balance carried down", "₦19,500", "Share of profit", "₦34,500"],
          ["Total", "₦44,500", "Total", "₦44,500"],
        ],
      },
      points: [
        "Write the formula before the figures, and keep the signs in the same order every time.",
        "Work every figure twice: once by the account, and once by the second method, such as the capital method or the balance sheet.",
        "Check that both sides of every account, statement of affairs and balance sheet total the same amount.",
        "Use the naira sign and commas in every answer, and state the units.",
        "Answer every part of a theory question. A definition alone does not earn the full mark.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Profit in single entry = closing capital + drawings − additional capital − opening capital.",
    "Credit sales and cash paid to creditors are both found from control accounts, using balancing figures.",
    "Subscription income = cash received + arrears at the end + advance at the start − arrears at the start − advance at the end.",
    "Capital items are shown as payments in the receipts and payments account, but they are not expenses.",
    "Interest on capital, salaries and shares of profit are appropriations of profit, not expenses.",
    "Goodwill is credited to the old partners in the old ratio, and written off in the new ratio.",
  ],
  summary:
    "Revision of the term brings together capital and profit in single entry, the control accounts used with incomplete records, and the receipts and payments and income and expenditure accounts of non-profit organisations. The balance sheet shows the accumulated fund, and the partnership accounts use the appropriation account and current accounts. Each figure should be checked by a second method, and both sides of every account must agree.",
  quick: {
    intro: "Revision and examination sheet. The whole term on one page.",
    blocks: [
      {
        heading: "1. Single entry and incomplete records",
        points: [
          "Profit = closing capital + drawings − additional capital − opening capital.",
          "Credit sales = receipts from debtors + closing debtors − opening debtors.",
          "Cost of goods sold = opening stock + purchases − closing stock.",
        ],
      },
      {
        heading: "2. Non-profit organisations",
        points: [
          "Receipts and payments: cash basis. Income and expenditure: accrual basis.",
          "Subscription income = cash received + arrears at the end + advance at the start − arrears at the start − advance at the end.",
        ],
        warning: "Capital items and cash for furniture are not expenses.",
      },
      {
        heading: "3. Partnerships",
        points: [
          "No agreement: profit shared equally, no salary, no interest on capital, 5% a year on a partner’s loan.",
          "Appropriation account: interest on capital, salaries and share of profit. Goodwill: average profit × years’ purchase.",
        ],
      },
    ],
    likely: [
      { question: "What is the formula for single entry profit?", answer: "Closing capital + drawings − additional capital − opening capital." },
      { question: "How is cash paid to creditors found?", answer: "Purchases + opening creditors − closing creditors." },
      { question: "What is a surplus in a non-profit organisation?", answer: "Income greater than expenditure for the year." },
      { question: "What must the balance sheet show?", answer: "Total assets equal the accumulated fund plus liabilities." },
      { question: "Are interest on capital and salaries expenses?", answer: "No. They are appropriations of profit." },
      { question: "What is years’ purchase?", answer: "The agreed number of years of average profit paid as the price of goodwill." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A trader’s opening capital is ₦92,000 and her closing capital is ₦118,500. Her drawings were ₦21,000 and she put in ₦4,500 of additional capital. Her profit for the year is", options: ["₦51,000", "₦35,000", "₦43,000", "₦20,000"], answer: "C", explanation: "Profit = ₦118,500 + ₦21,000 − ₦4,500 − ₦92,000 = ₦43,000." },
    { number: 2, kind: "Objective", prompt: "A business has equipment of ₦70,000, stock of ₦25,000, debtors of ₦12,000 and cash of ₦8,000. It owes creditors ₦15,000. Its capital is", options: ["₦115,000", "₦100,000", "₦130,000", "₦85,000"], answer: "B", explanation: "Total assets = ₦70,000 + ₦25,000 + ₦12,000 + ₦8,000 = ₦115,000. Capital = ₦115,000 − ₦15,000 = ₦100,000." },
    { number: 3, kind: "Objective", prompt: "A trader received ₦84,000 from debtors in cash. Debtors were ₦9,000 at the start and ₦6,500 at the end, with no bad debts. Credit sales are", options: ["₦77,500", "₦86,500", "₦81,500", "₦99,500"], answer: "C", explanation: "Credit sales = ₦84,000 + ₦6,500 − ₦9,000 = ₦81,500." },
    { number: 4, kind: "Objective", prompt: "A trader paid ₦63,000 to creditors in the year. Creditors were ₦7,000 at the start and ₦10,000 at the end. Credit purchases are", options: ["₦66,000", "₦60,000", "₦80,000", "₦56,000"], answer: "A", explanation: "Credit purchases = payments + closing creditors − opening creditors = ₦63,000 + ₦10,000 − ₦7,000 = ₦66,000." },
    { number: 5, kind: "Objective", prompt: "Cost of goods sold for the year is ₦95,000, with opening stock of ₦45,000 and purchases of ₦110,000. The closing stock is", options: ["₦95,000", "₦155,000", "₦60,000", "₦30,000"], answer: "C", explanation: "Closing stock = opening stock + purchases − cost of goods sold = ₦45,000 + ₦110,000 − ₦95,000 = ₦60,000." },
    { number: 6, kind: "Objective", prompt: "A receipts and payments account has an opening balance of ₦7,000. Receipts for the year, excluding the opening balance, are ₦40,000, and payments before the closing balance are ₦31,500. The closing balance is", options: ["₦15,500", "₦33,000", "₦78,500", "₦8,500"], answer: "A", explanation: "Closing balance = ₦7,000 + ₦40,000 − ₦31,500 = ₦15,500." },
    { number: 7, kind: "Objective", prompt: "A club received ₦52,000 in subscriptions in cash. Arrears were ₦2,500 at the start and ₦4,000 at the end. Advances were ₦1,000 at the start and ₦3,500 at the end. Subscription income is", options: ["₦55,500", "₦53,000", "₦49,000", "₦51,000"], answer: "D", explanation: "Subscription income = ₦52,000 + ₦4,000 + ₦1,000 − ₦2,500 − ₦3,500 = ₦51,000." },
    { number: 8, kind: "Objective", prompt: "A club’s accumulated fund was ₦31,400 at the start of the year. It made a surplus of ₦6,250, with no capital items. The accumulated fund at the end is", options: ["₦25,150", "₦37,650", "₦31,400", "₦6,250"], answer: "B", explanation: "Accumulated fund at the end = ₦31,400 + ₦6,250 = ₦37,650." },
    { number: 9, kind: "Objective", prompt: "Furniture costing ₦36,000 is depreciated at 15% of its cost for one year. The depreciation charge is", options: ["₦36,000", "₦540", "₦3,600", "₦5,400"], answer: "D", explanation: "Depreciation = 15% of ₦36,000 = ₦5,400." },
    { number: 10, kind: "Objective", prompt: "Which of these is an expense of a club in its income and expenditure account?", options: ["purchase of new chairs for cash", "depreciation of the chairs", "subscriptions received in cash", "arrears of subscriptions owed by members"], answer: "B", explanation: "Depreciation is an expense of the year, even though no cash is paid. The purchase of chairs is a capital item, and the subscriptions and arrears are income." },
    { number: 11, kind: "Objective", prompt: "A club has income of ₦74,000 and expenditure of ₦79,500 for the year. The result is a", options: ["deficit of ₦5,500", "surplus of ₦5,500", "deficit of ₦153,500", "surplus of ₦153,500"], answer: "A", explanation: "₦79,500 − ₦74,000 = ₦5,500. Expenditure is greater than income, so the result is a deficit." },
    { number: 12, kind: "Objective", prompt: "A club’s balance sheet shows total assets of ₦81,250 and liabilities of ₦6,750. Its accumulated fund is", options: ["₦81,250", "₦88,000", "₦74,500", "₦6,750"], answer: "C", explanation: "Accumulated fund = total assets − total liabilities = ₦81,250 − ₦6,750 = ₦74,500." },
    { number: 13, kind: "Objective", prompt: "A partner has capital of ₦120,000 and is entitled to interest of ₦12,000 on it for the year. The rate of interest is", options: ["1%", "10%", "12%", "100%"], answer: "B", explanation: "Rate = ₦12,000 ÷ ₦120,000 = 0.10, which is 10%." },
    { number: 14, kind: "Objective", prompt: "After appropriations, a profit of ₦60,000 is shared between partners A and B in the ratio 2:1. Partner B receives", options: ["₦30,000", "₦40,000", "₦20,000", "₦15,000"], answer: "C", explanation: "The ratio has 2 + 1 = 3 parts. Partner B has 1 part, so B receives ₦60,000 × 1/3 = ₦20,000." },
    { number: 15, kind: "Objective", prompt: "In partnership final accounts, the appropriation account is prepared after", options: ["the balance sheet at the end of the year", "the profit and loss account", "the trading account for the same year", "the cash book of the firm for the year"], answer: "B", explanation: "The net profit must be found in the profit and loss account before it can be shared in the appropriation account." },
    { number: 16, kind: "Objective", prompt: "A partner’s current account is debited with", options: ["interest on capital", "a salary", "the share of profit", "drawings"], answer: "D", explanation: "Drawings reduce what the firm owes the partner, so they are debited. The other three items increase the partner’s balance and are credited." },
    { number: 17, kind: "Objective", prompt: "Goodwill of ₦120,000 is raised and credited to the old partners in the ratio 3:1. The first partner is credited with", options: ["₦60,000", "₦30,000", "₦120,000", "₦90,000"], answer: "D", explanation: "The first partner has 3 of 4 parts. 3/4 × ₦120,000 = ₦90,000." },
    { number: 18, kind: "Objective", prompt: "Before admission, the old partners together hold the whole profit share, which is 1. A new partner is admitted with a share of 1/3, and the old partners share the rest. The combined new share of the old partners is", options: ["2/3", "1/3", "1", "3/4"], answer: "A", explanation: "The old partners keep 1 − 1/3 = 2/3 of the profit." },
    { number: 19, kind: "Objective", prompt: "A building is revalued from ₦250,000 to ₦300,000 before a new partner joins. The increase is", options: ["credited to the stock account", "debited to the revaluation account", "debited to the bank account", "credited to the revaluation account"], answer: "D", explanation: "An increase in the value of an asset is a gain. The asset is debited with the increase, and the revaluation account is credited." },
    { number: 20, kind: "Objective", prompt: "Old partners share a revaluation gain of ₦36,000 in the ratio 1:2. The first partner receives", options: ["₦12,000", "₦24,000", "₦18,000", "₦36,000"], answer: "A", explanation: "The first partner has 1 of 3 parts. 1/3 × ₦36,000 = ₦12,000." },
    { number: 21, kind: "Objective", prompt: "Years’ purchase is", options: ["the age of the business at the year end", "the number of years a partner has worked in the firm", "the number of years of average profit agreed as the price of goodwill", "the number of years written in the partnership deed"], answer: "C", explanation: "Goodwill = average profit × years’ purchase. The number of years is agreed between the parties." },
    { number: 22, kind: "Objective", prompt: "A receipts and payments account is", options: ["an account of income earned and expenses incurred", "a list of assets and liabilities at a date", "a summary of cash and bank receipts and payments for a period", "a record of the partners’ appropriations"], answer: "C", explanation: "It is kept on the cash basis, so it lists money received and paid in the period. The other three describe a statement of affairs, an income and expenditure account and an appropriation account." },
    { number: 23, kind: "Theory", prompt: "A single entry trader has opening capital of ₦95,000 and closing capital of ₦140,000. Drawings were ₦18,000 and additional capital was ₦12,000. Calculate the profit or loss, and state which it is.", answer: "Profit = closing capital + drawings − additional capital − opening capital = ₦140,000 + ₦18,000 − ₦12,000 − ₦95,000 = ₦51,000. The result is a profit of ₦51,000, because the figure is positive." },
    { number: 24, kind: "Theory", prompt: "Explain how credit sales and cash paid to creditors are found when a trader keeps incomplete records.", answer: "Credit sales are found from the debtors control account. Cash received from debtors and the closing debtors are added, and the opening debtors are taken away. Cash paid to creditors is found from the creditors control account, as purchases plus opening creditors, less closing creditors. Both are balancing figures, so the accounts must total on both sides." },
    { number: 25, kind: "Theory", prompt: "Explain why subscriptions in advance at the end of a year are taken away when subscription income is calculated.", answer: "Subscriptions in advance at the end of the year were received this year for next year. They do not belong to the income of this year, so they are taken away from the cash received. They are shown as a liability on the balance sheet, because the club owes the service to the members for the next year." },
    { number: 26, kind: "Theory", prompt: "A club buys a van for ₦800,000 in cash during the year. Explain how this is shown in its receipts and payments account and in its income and expenditure account.", answer: "In the receipts and payments account, the ₦800,000 is a payment on the payments side, because cash has left the club. In the income and expenditure account it is not an expense, because the van is an asset that lasts for several years. Only the depreciation of the van for the year is charged as an expense, and the van appears on the balance sheet at its cost less depreciation." },
    { number: 27, kind: "Theory", prompt: "A partner’s current account has a credit balance of ₦9,000 at the year end. Explain what this means for the partner and for the business.", answer: "A credit balance means the appropriations credited to the partner, such as interest on capital and the share of profit, were more than the drawings. The business owes the partner ₦9,000, which is a liability of the business to that partner. The partner may take it out later." },
    { number: 28, kind: "Theory", prompt: "Explain the order in which a trader with incomplete records should prepare the figures and accounts, from the statements of affairs to the balance sheet.", answer: "First, prepare the statements of affairs at the start and the end of the year to find the capital. Second, prepare the cash and bank summary. Third, prepare the debtors and creditors control accounts to find credit sales and credit purchases. Fourth, prepare the trading account, then the profit and loss account. Last, prepare the balance sheet, and check that its two sides agree." },
    { number: 29, kind: "Theory", prompt: "Explain how the accumulated fund of a club is linked to its balance sheet, and how the balance sheet is checked.", answer: "The accumulated fund is the net worth of the club: its total assets less its total liabilities at a date. It is shown on the balance sheet with the liabilities, and the total of the two must equal the total of the assets. If the totals differ, one of the assets, liabilities or the fund has been wrongly recorded." },
    { number: 30, kind: "Theory", prompt: "Explain why the balance sheet of a partnership shows the partners’ capital and current accounts, and how these are added up.", answer: "The partners’ capital and current accounts together show what each partner has invested and is entitled to in the business, so they form the capital side of the balance sheet. Each partner’s capital is added to the balance on the current account, and the totals for all partners are then added. This total, together with any liabilities, must equal the total assets." },
  ] as PracticeQuestion[],
};
