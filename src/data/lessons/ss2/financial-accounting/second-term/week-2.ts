import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFinancialAccountingWeek2: Lesson = {
  id: "ss2-second-financial-accounting-week-2",
  week: "Week 02",
  title: "Incomplete records: profit, trading account and balance sheet",
  subtitle: "Find profit from statements of affairs, use a cash summary and control accounts to find sales and purchases, then prepare the final accounts and convert single entry to double entry.",
  source: "Written by Edify for the SS2 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Determine the profit or loss from opening and closing statements of affairs.",
    "Prepare a cash and bank summary to find the receipts and payments for the year.",
    "Use debtors and creditors control accounts to find credit sales and credit purchases.",
    "Prepare a trading account, a profit and loss account and a balance sheet from incomplete records.",
    "List the steps for converting single entry records to double entry.",
  ],
  sections: [
    {
      heading: "1. Incomplete records and the steps of conversion",
      paragraphs: [
        "Incomplete records are records that do not follow the full double entry system. The trader may keep a cash book or a bank statement, a note of what customers and suppliers owe, and a list of expenses paid. The accounts for the year cannot be prepared straight from these records, so the missing figures have to be worked out first.",
        "Converting single entry records to double entry means building up the missing ledger accounts from the figures the trader has. The conversion follows a set order, and each step gives a figure that the next step needs.",
      ],
      points: [
        "Prepare a statement of affairs at the start of the year, and another at the end.",
        "Prepare a summary of cash and bank, showing all the receipts and payments for the year.",
        "Prepare debtors and creditors control accounts to find credit sales and credit purchases.",
        "Prepare the trading account, the profit and loss account and the balance sheet.",
        "Check the profit by comparing it with the change in capital.",
      ],
    },
    {
      heading: "2. Finding the profit from the statements of affairs",
      paragraphs: [
        "The profit can be found from the statements of affairs alone, using the capital method. Mr Eze runs a small bakery. The table shows his statements of affairs at the start and the end of the year. The equipment is valued at the end of the year after depreciation of ₦15,000, and no new equipment was bought during the year.",
        "Profit = closing capital + drawings − additional capital − opening capital = ₦255,000 + ₦30,000 − ₦0 − ₦245,000 = ₦40,000. Mr Eze put in no extra capital, so additional capital is nil.",
      ],
      table: {
        caption: "Mr Eze’s statements of affairs (₦)",
        head: ["Item", "Start of year", "End of year"],
        rows: [
          ["Equipment", "₦150,000", "₦135,000"],
          ["Stock", "₦60,000", "₦75,000"],
          ["Debtors", "₦25,000", "₦40,000"],
          ["Cash and bank", "₦40,000", "₦50,000"],
          ["Total assets", "₦275,000", "₦300,000"],
          ["Less: creditors", "₦30,000", "₦45,000"],
          ["Capital", "₦245,000", "₦255,000"],
        ],
      },
    },
    {
      heading: "3. The cash and bank summary",
      paragraphs: [
        "The cash and bank summary lists every receipt and payment in cash and in the bank for the year. The opening balances are brought down on the receipts side, and the closing balances are carried down on the payments side. The closing balance is the figure that makes the two totals equal.",
        "Mr Eze’s receipts from debtors were ₦330,000, and his cash sales banked were ₦70,000. He paid creditors ₦300,000, paid expenses of ₦60,000 and took out drawings of ₦30,000. The closing cash and bank balance of ₦50,000 is found from the totals, and it agrees with the statement of affairs.",
      ],
      table: {
        caption: "Mr Eze’s cash and bank summary for the year (₦)",
        head: ["Receipts", "Amount", "Payments", "Amount"],
        rows: [
          ["Balance brought down", "₦40,000", "Payments to creditors", "₦300,000"],
          ["Receipts from debtors", "₦330,000", "Expenses paid", "₦60,000"],
          ["Cash sales banked", "₦70,000", "Drawings", "₦30,000"],
          ["", "", "Balance carried down", "₦50,000"],
          ["Total", "₦440,000", "Total", "₦440,000"],
        ],
      },
    },
    {
      heading: "4. Debtors and creditors control accounts",
      paragraphs: [
        "Sales on credit and purchases on credit do not appear in the cash summary, so they are found from the control accounts. In the debtors account, the balance brought down and the credit sales sit on the debit side. The cash received from debtors and the balance carried down sit on the credit side. The credit sales figure is the balancing figure. Mr Eze’s credit sales are ₦330,000 + ₦40,000 − ₦25,000 = ₦345,000.",
        "The creditors account works the other way round. Payments to creditors and the balance carried down sit on the debit side. The balance brought down and the credit purchases sit on the credit side. Credit purchases are the balancing figure, so Mr Eze’s credit purchases are ₦300,000 + ₦45,000 − ₦30,000 = ₦315,000.",
      ],
      table: {
        caption: "Mr Eze’s debtors control account (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Balance brought down", "₦25,000", "Cash received from debtors", "₦330,000"],
          ["Credit sales (balancing figure)", "₦345,000", "Balance carried down", "₦40,000"],
          ["Total", "₦370,000", "Total", "₦370,000"],
        ],
      },
    },
    {
      heading: "5. The trading account",
      paragraphs: [
        "The trading account finds the gross profit. Total sales are the cash sales plus the credit sales: ₦70,000 + ₦345,000 = ₦415,000. The cost of goods sold is the opening stock plus the purchases, less the closing stock: ₦60,000 + ₦315,000 − ₦75,000 = ₦300,000. The gross profit is the difference between sales and the cost of goods sold, which is ₦415,000 − ₦300,000 = ₦115,000.",
        "Gross profit is the balancing figure on the debit side. It is then carried to the profit and loss account.",
      ],
      table: {
        caption: "Mr Eze’s trading account for the year (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Opening stock", "₦60,000", "Sales (₦70,000 cash + ₦345,000 credit)", "₦415,000"],
          ["Purchases (₦315,000 on credit)", "₦315,000", "Closing stock", "₦75,000"],
          ["Gross profit", "₦115,000", "", ""],
          ["Total", "₦490,000", "Total", "₦490,000"],
        ],
      },
    },
    {
      heading: "6. The profit and loss account",
      paragraphs: [
        "The profit and loss account starts with the gross profit brought down from the trading account. The expenses paid and the depreciation of equipment are deducted from it. Depreciation is not paid in cash, but it is an expense because the equipment has lost value during the year. Net profit is ₦115,000 − ₦60,000 − ₦15,000 = ₦40,000.",
        "The net profit agrees with the profit found from the statements of affairs. If the two figures differ, one of the records or workings contains an error.",
      ],
      table: {
        caption: "Mr Eze’s profit and loss account for the year (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Expenses paid", "₦60,000", "Gross profit", "₦115,000"],
          ["Depreciation of equipment", "₦15,000", "", ""],
          ["Net profit", "₦40,000", "", ""],
          ["Total", "₦115,000", "Total", "₦115,000"],
        ],
      },
    },
    {
      heading: "7. The balance sheet",
      paragraphs: [
        "The balance sheet shows the assets, and the capital and liabilities, at the end of the year. The capital at the end is the capital at the start, plus the net profit, less the drawings. Here it is ₦245,000 + ₦40,000 − ₦30,000 = ₦255,000. The creditors are then added to the capital, and the total must equal the total of the assets.",
      ],
      table: {
        caption: "Mr Eze’s balance sheet at the end of the year (₦)",
        head: ["Assets", "Amount", "Capital and liabilities", "Amount"],
        rows: [
          ["Equipment (after depreciation)", "₦135,000", "Capital at the start", "₦245,000"],
          ["Stock", "₦75,000", "Add: net profit", "₦40,000"],
          ["Debtors", "₦40,000", "Less: drawings", "(₦30,000)"],
          ["Cash and bank", "₦50,000", "Capital at the end", "₦255,000"],
          ["", "", "Creditors", "₦45,000"],
          ["Total", "₦300,000", "Total", "₦300,000"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Credit sales are the balancing figure in the debtors control account.",
    "Credit purchases are the balancing figure in the creditors control account.",
    "Cash sales banked are part of total sales, and must be added to credit sales.",
    "Depreciation is an expense in the profit and loss account, and it reduces the equipment on the balance sheet.",
    "Drawings are deducted from capital on the balance sheet at the end of the year.",
    "The profit from the capital method must agree with the net profit from the profit and loss account.",
  ],
  summary:
    "With incomplete records, the statements of affairs give the capital at two dates, and the capital method gives the profit. A cash summary and the debtors and creditors control accounts give the receipts, payments, credit sales and credit purchases. The trading account, profit and loss account and balance sheet are then prepared in that order. The net profit must agree with the change in capital, and the balance sheet totals must agree.",
  quick: {
    intro: "Week 2 revision sheet. Profit from statements of affairs, control accounts and the final accounts.",
    blocks: [
      {
        heading: "1. Profit and capital",
        points: [
          "Profit = closing capital + drawings − additional capital − opening capital.",
          "Capital = assets − liabilities at each date.",
        ],
      },
      {
        heading: "2. Control accounts",
        points: [
          "Credit sales = cash received from debtors + closing debtors − opening debtors.",
          "Credit purchases = payments to creditors + closing creditors − opening creditors.",
        ],
        warning: "The control account figures are balancing figures, so both sides must agree.",
      },
      {
        heading: "3. Final accounts",
        points: [
          "Gross profit = sales − cost of goods sold.",
          "Cost of goods sold = opening stock + purchases − closing stock.",
          "Net profit = gross profit − expenses − depreciation.",
        ],
      },
    ],
    likely: [
      { question: "How are credit sales found from incomplete records?", answer: "Cash received from debtors + closing debtors − opening debtors." },
      { question: "What is the cost of goods sold?", answer: "Opening stock + purchases − closing stock." },
      { question: "Is depreciation an expense?", answer: "Yes. It is deducted in the profit and loss account and reduces the asset on the balance sheet." },
      { question: "How are drawings shown on the balance sheet?", answer: "As a deduction from capital at the end of the year." },
      { question: "What must agree with the net profit?", answer: "The profit found from the change in capital." },
      { question: "Are cash sales part of total sales?", answer: "Yes. Total sales = cash sales + credit sales." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A trader’s capital at the start of the year was ₦80,000 and at the end was ₦104,000. She took out ₦12,000 for personal use and put in no capital. Her profit for the year is", options: ["₦12,000", "₦36,000", "₦24,000", "₦92,000"], answer: "B", explanation: "Profit = closing capital + drawings − additional capital − opening capital. ₦104,000 + ₦12,000 − ₦80,000 = ₦36,000." },
    { number: 2, kind: "Objective", prompt: "A cash summary shows receipts from debtors of ₦286,000. Debtors were ₦18,000 at the start of the year and ₦27,000 at the end, with no bad debts. Credit sales for the year were", options: ["₦295,000", "₦277,000", "₦313,000", "₦259,000"], answer: "A", explanation: "Credit sales = cash received from debtors + closing debtors − opening debtors. ₦286,000 + ₦27,000 − ₦18,000 = ₦295,000." },
    { number: 3, kind: "Objective", prompt: "Credit purchases are found from the creditors control account using which formula?", options: ["payments to creditors + closing creditors − opening creditors", "payments to creditors + opening creditors − closing creditors", "payments to creditors − closing creditors", "opening creditors + closing creditors + payments"], answer: "A", explanation: "The closing creditors are owed for purchases still unpaid, so they are added to the payments. The opening creditors were paid this year for earlier purchases, so they are taken away." },
    { number: 4, kind: "Objective", prompt: "In a cash and bank summary, the closing balance is found by", options: ["total payments − total receipts", "total receipts − total payments − opening balance", "opening balance + total receipts − total payments", "total receipts + total payments"], answer: "C", explanation: "The closing balance is the figure that makes the two sides of the summary equal. Adding the opening balance and receipts, then taking away payments, gives that figure." },
    { number: 5, kind: "Objective", prompt: "Cash sales banked by a trader are", options: ["not part of total sales, because they are not on credit", "part of total sales, to be added to credit sales", "deducted from the purchases for the year", "shown only on the balance sheet"], answer: "B", explanation: "Cash sales are sales of goods, so they are part of total sales. They are added to credit sales to get the total." },
    { number: 6, kind: "Objective", prompt: "Cost of goods sold is found by", options: ["sales − purchases − closing stock", "opening stock − purchases + closing stock", "opening stock + purchases − closing stock", "opening stock + purchases + closing stock"], answer: "C", explanation: "Stock held at the end of the year was not sold, so it is taken away from the goods available for sale." },
    { number: 7, kind: "Objective", prompt: "A trader’s sales are ₦260,000, opening stock is ₦48,000, purchases are ₦190,000 and closing stock is ₦52,000. Gross profit is", options: ["₦80,000", "₦186,000", "₦70,000", "₦74,000"], answer: "D", explanation: "Cost of goods sold = ₦48,000 + ₦190,000 − ₦52,000 = ₦186,000. Gross profit = ₦260,000 − ₦186,000 = ₦74,000." },
    { number: 8, kind: "Objective", prompt: "In the profit and loss account, depreciation of equipment is", options: ["added to the gross profit", "ignored, because no cash is paid", "shown as an addition to stock", "an expense, deducted from the gross profit"], answer: "D", explanation: "Depreciation is the fall in the value of an asset over the year. It is an expense, so it is deducted in the profit and loss account, even though no cash is paid." },
    { number: 9, kind: "Objective", prompt: "A trader’s equipment was worth ₦90,000 at the start of the year and ₦78,000 at the end. No new equipment was bought. The depreciation for the year is", options: ["₦78,000", "₦12,000", "₦168,000", "₦90,000"], answer: "B", explanation: "Depreciation is the fall in value. ₦90,000 − ₦78,000 = ₦12,000, since no equipment was added during the year." },
    { number: 10, kind: "Objective", prompt: "On a balance sheet at the end of the year, drawings appear as", options: ["an addition to the capital at the end", "a deduction from the capital at the end", "a liability", "an asset"], answer: "B", explanation: "Drawings reduce the capital, so they are deducted from the capital shown on the balance sheet." },
    { number: 11, kind: "Objective", prompt: "Which of these is a step in converting single entry records to double entry?", options: ["preparing a statement of affairs only at the end of the year", "leaving creditors out of the records", "treating drawings as an expense of the business", "preparing a statement of affairs at the start and at the end of the year"], answer: "D", explanation: "Statements of affairs at both dates give the opening and closing capital, which the conversion needs. The other options either remove information or leave out a needed figure." },
    { number: 12, kind: "Objective", prompt: "A trader’s opening capital is ₦245,000. Her net profit is ₦40,000, her drawings are ₦30,000 and she puts in no more capital. Her closing capital is", options: ["₦255,000", "₦215,000", "₦275,000", "₦285,000"], answer: "A", explanation: "Closing capital = opening capital + net profit − drawings. ₦245,000 + ₦40,000 − ₦30,000 = ₦255,000." },
    { number: 13, kind: "Objective", prompt: "In a debtors control account, credit sales are shown as", options: ["a debit, because they increase what debtors owe", "a credit, because they increase what debtors owe", "a debit in the creditors account", "ignored in the account"], answer: "A", explanation: "A sale on credit increases the amount debtors owe, so the debtors account is debited with it." },
    { number: 14, kind: "Objective", prompt: "Which of these is NOT a receipt in a cash and bank summary?", options: ["cash received from debtors", "payments to creditors", "cash sales banked", "the balance brought down at the start"], answer: "B", explanation: "Payments to creditors are money going out of the business, so they are a payment, not a receipt." },
    { number: 15, kind: "Objective", prompt: "Stock held at the end of the year is shown on the balance sheet as", options: ["a drawing", "a liability", "an expense", "an asset"], answer: "D", explanation: "Stock is something the business owns, so it is an asset. It is not an expense until it has been sold." },
    { number: 16, kind: "Theory", prompt: "Explain how profit is found from the opening and closing statements of affairs when the records are incomplete.", answer: "Prepare a statement of affairs at the start and at the end of the year to find the opening and closing capital. Add the drawings to the closing capital, take away any additional capital, and take away the opening capital. The answer is the profit for the year. A negative answer means a loss." },
    { number: 17, kind: "Theory", prompt: "Describe how the debtors control account is used to find credit sales.", answer: "Enter the opening debtors and the credit sales on the debit side, and the cash received from debtors and the closing debtors on the credit side. The credit sales figure is the balancing figure that makes the two sides equal." },
    { number: 18, kind: "Theory", prompt: "Explain why the profit from the capital method should agree with the net profit from the profit and loss account.", answer: "Both methods measure the same change in the business. The capital method uses the change in net assets, adjusted for drawings and additional capital. The profit and loss account counts the income and the expenses. If the records are correct, the two methods give the same profit. If they disagree, an error or a missing item must be found." },
    { number: 19, kind: "Theory", prompt: "A trader banked cash sales of ₦52,000 and had credit sales of ₦168,000. Calculate total sales, and explain why both figures are included.", answer: "Total sales = ₦52,000 + ₦168,000 = ₦220,000. Cash sales and credit sales are both sales of goods during the year, so both are included in the sales figure in the trading account." },
    { number: 20, kind: "Theory", prompt: "State, in order, the steps for converting single entry records to double entry.", answer: "First, prepare a statement of affairs at the start of the year. Second, prepare a statement of affairs at the end of the year. Third, prepare a summary of cash and bank. Fourth, prepare the debtors and creditors control accounts to find credit sales and credit purchases. Fifth, prepare the trading account, the profit and loss account and the balance sheet. Last, check the profit against the change in capital." },
  ] as PracticeQuestion[],
};
