import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFinancialAccountingWeek6: Lesson = {
  id: "ss2-second-financial-accounting-week-6",
  week: "Week 06",
  title: "Income and expenditure account and balance sheet",
  subtitle: "Prepare an income and expenditure account with adjustments, find the surplus or deficit, and prepare a balance sheet that shows the accumulated fund.",
  source: "Written by Edify for the SS2 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Identify the procedures for preparing an income and expenditure account from receipts and payments and the adjustments.",
    "Draw up an income and expenditure account that includes subscriptions adjustments and depreciation.",
    "Determine the surplus or deficit from the account.",
    "Prepare a balance sheet for a non-profit organisation that shows the accumulated fund.",
    "Check a balance sheet by confirming that total assets equal the accumulated fund plus liabilities.",
  ],
  sections: [
    {
      heading: "1. The procedure",
      paragraphs: [
        "An income and expenditure account is prepared from the cash records and the adjustments. The cash records show what was received and paid. The adjustments change the cash figures into the income earned and the expenditure incurred in the year. The statements of affairs at the start and the end give the assets and liabilities needed for the balance sheet.",
      ],
      points: [
        "Find the income: cash received, adjusted for subscriptions in arrears and in advance at both dates, and other income such as donations.",
        "Find the expenditure: cash paid, adjusted for expenses owed and paid in advance at both dates.",
        "Add depreciation of non-current assets as an expense. Leave out capital items.",
        "The difference between income and expenditure is the surplus or deficit for the year.",
        "Prepare the balance sheet from the closing statement of affairs, and check that it balances.",
      ],
    },
    {
      heading: "2. Greenfield Tennis Club: the income and expenditure account",
      paragraphs: [
        "The receipts and payments account and the subscription schedule for Greenfield Tennis Club were prepared in Week 4. The subscription income is ₦94,000 and the donations are ₦10,000, so the income is ₦104,000. The expenditure is ground maintenance of ₦30,000 and tournament costs of ₦25,000, which total ₦55,000. The club has no depreciation, because its furniture is not depreciated in this example.",
        "Surplus = ₦104,000 − ₦55,000 = ₦49,000. The surplus is placed on the expenditure side, so the two sides total ₦104,000.",
      ],
      table: {
        caption: "Greenfield Tennis Club: income and expenditure account for the year (₦)",
        head: ["Expenditure", "Amount", "Income", "Amount"],
        rows: [
          ["Ground maintenance", "₦30,000", "Subscriptions (adjusted for arrears and advances)", "₦94,000"],
          ["Tournament costs", "₦25,000", "Donations", "₦10,000"],
          ["Surplus for the year", "₦49,000", "", ""],
          ["Total", "₦104,000", "Total", "₦104,000"],
        ],
      },
    },
    {
      heading: "3. The accumulated fund and the surplus",
      paragraphs: [
        "The accumulated fund at the end of the year is the accumulated fund at the start, plus the surplus, less any deficit. For Greenfield Tennis Club, the accumulated fund at the start was ₦80,000, so the accumulated fund at the end is ₦80,000 + ₦49,000 = ₦129,000.",
        "A deficit works the other way. If the club had a deficit of ₦6,500 on a starting fund of ₦54,000, its closing fund would be ₦54,000 − ₦6,500 = ₦47,500.",
      ],
    },
    {
      heading: "4. The balance sheet of Greenfield Tennis Club",
      paragraphs: [
        "The balance sheet lists the assets on the left, and the accumulated fund and the liabilities on the right. The subscriptions in arrears of ₦7,000 are an asset, because members owe them. The subscriptions in advance of ₦3,000 are a liability, because the club owes the service for next year. The total of the assets is ₦132,000, and the accumulated fund plus the liability is ₦129,000 + ₦3,000 = ₦132,000. The two sides agree.",
      ],
      table: {
        caption: "Greenfield Tennis Club: balance sheet at the end of the year (₦)",
        head: ["Assets", "Amount", "Accumulated fund and liabilities", "Amount"],
        rows: [
          ["Furniture", "₦50,000", "Accumulated fund at the start", "₦80,000"],
          ["Subscriptions in arrears", "₦7,000", "Add: surplus for the year", "₦49,000"],
          ["Cash and bank", "₦75,000", "Accumulated fund at the end", "₦129,000"],
          ["", "", "Liability: subscriptions in advance", "₦3,000"],
          ["Total", "₦132,000", "Total", "₦132,000"],
        ],
      },
    },
    {
      heading: "5. Sunrise Debating Society: depreciation in the account",
      paragraphs: [
        "Sunrise Debating Society also bought a projector for ₦45,000 in cash during the year. The projector is expected to last five years, so it is depreciated at ₦9,000 for the year, which is ₦45,000 ÷ 5. Depreciation is an expense of the year, even though no cash was paid for it, so it is included in the expenditure. The printing bill of ₦3,000 owed at the end is also included, as the cash figures were adjusted for it in Week 5.",
        "Expenditure = ₦24,000 + ₦12,000 + ₦6,000 + ₦9,000 = ₦51,000. Surplus = ₦111,000 − ₦51,000 = ₦60,000. The surplus is lower than the ₦69,000 found in Week 5, because of the depreciation.",
      ],
      table: {
        caption: "Sunrise Debating Society: income and expenditure account for the year (₦)",
        head: ["Expenditure", "Amount", "Income", "Amount"],
        rows: [
          ["Hall hire", "₦24,000", "Subscriptions (₦80,000 cash + ₦4,000 owed)", "₦84,000"],
          ["Printing and stationery (₦9,000 paid + ₦3,000 owed)", "₦12,000", "Donations", "₦12,000"],
          ["Honorarium to secretary", "₦6,000", "Sale of T-shirts", "₦15,000"],
          ["Depreciation of projector", "₦9,000", "", ""],
          ["Surplus for the year", "₦60,000", "", ""],
          ["Total", "₦111,000", "Total", "₦111,000"],
        ],
      },
    },
    {
      heading: "6. The balance sheet of Sunrise Debating Society",
      paragraphs: [
        "At the start of the year the society had only ₦10,000 in cash and bank, so its accumulated fund was ₦10,000. At the end, the projector is shown at its cost less depreciation: ₦45,000 − ₦9,000 = ₦36,000. The total assets are ₦36,000 + ₦4,000 + ₦33,000 = ₦73,000. The printing owed of ₦3,000 is a current liability.",
        "The accumulated fund at the end is ₦10,000 + ₦60,000 = ₦70,000. The accumulated fund plus the liability is ₦70,000 + ₦3,000 = ₦73,000, which equals the total assets. The balance sheet is correct.",
      ],
      table: {
        caption: "Sunrise Debating Society: balance sheet at the end of the year (₦)",
        head: ["Assets", "Amount", "Accumulated fund and liabilities", "Amount"],
        rows: [
          ["Projector at cost", "₦45,000", "Accumulated fund at the start", "₦10,000"],
          ["Less: depreciation", "(₦9,000)", "Add: surplus for the year", "₦60,000"],
          ["Projector at net book value", "₦36,000", "Accumulated fund at the end", "₦70,000"],
          ["Subscriptions in arrears", "₦4,000", "Current liability: printing owed", "₦3,000"],
          ["Cash and bank", "₦33,000", "", ""],
          ["Total", "₦73,000", "Total", "₦73,000"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The accumulated fund at the end = accumulated fund at the start + surplus − deficit.",
    "The balance sheet balances when total assets equal the accumulated fund plus liabilities.",
    "Depreciation is deducted in the income and expenditure account, and it reduces the asset on the balance sheet.",
    "Subscriptions in arrears are an asset on the balance sheet. Subscriptions in advance are a liability.",
    "A surplus is shown on the expenditure side of the income and expenditure account, so that both sides total the same amount.",
    "Expenses owed at the year end are a current liability on the balance sheet.",
  ],
  summary:
    "An income and expenditure account is prepared from the cash records, adjusted for subscriptions, amounts owed and depreciation. Its surplus or deficit changes the accumulated fund. The balance sheet shows the non-current and current assets, the accumulated fund and the liabilities, and its two sides must agree.",
  quick: {
    intro: "Week 6 revision sheet. Income and expenditure account and balance sheet of a non-profit organisation.",
    blocks: [
      {
        heading: "1. Income and expenditure",
        points: [
          "Income = cash received adjusted for subscriptions, plus other income.",
          "Expenditure = cash paid adjusted for amounts owed, plus depreciation.",
        ],
        warning: "Capital items, such as a projector bought, are not expenses.",
      },
      {
        heading: "2. Accumulated fund",
        points: [
          "Closing accumulated fund = opening accumulated fund + surplus − deficit.",
        ],
      },
      {
        heading: "3. Balance sheet",
        points: [
          "Total assets = accumulated fund + liabilities.",
          "Assets: net book value of fixed assets, arrears and cash. Liabilities: advance subscriptions and amounts owed.",
        ],
        warning: "Net book value is cost less depreciation.",
      },
    ],
    likely: [
      { question: "What is the net book value of an asset?", answer: "Its cost less accumulated depreciation." },
      { question: "How is the closing accumulated fund found when there is a surplus?", answer: "Opening accumulated fund + surplus." },
      { question: "Where is a surplus shown in the income and expenditure account?", answer: "On the expenditure side, so both sides total the same." },
      { question: "Are subscriptions in advance an asset or a liability?", answer: "A liability." },
      { question: "When does the balance sheet balance?", answer: "When total assets equal the accumulated fund plus liabilities." },
      { question: "Is depreciation a cash payment?", answer: "No. It is an expense of the year that does not involve cash." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "In preparing an income and expenditure account from cash records, subscriptions in arrears at the end of the year are", options: ["deducted from income", "added to expenditure", "added to income", "shown as a liability"], answer: "C", explanation: "Arrears are income earned this year that has not yet been received in cash, so they are added to income." },
    { number: 2, kind: "Objective", prompt: "Depreciation of a non-current asset is", options: ["shown on the receipts side of the cash book", "a liability on the balance sheet", "a receipt for the year", "an expense deducted in the income and expenditure account"], answer: "D", explanation: "Depreciation is the cost of using an asset during the year. It is an expense of the year, which reduces the surplus." },
    { number: 3, kind: "Objective", prompt: "On the balance sheet of a non-profit organisation, the accumulated fund at the end is equal to", options: ["the accumulated fund at the start plus the surplus, less any deficit", "the accumulated fund at the start minus the surplus", "the income for the year", "the total assets"], answer: "A", explanation: "A surplus increases the accumulated fund, and a deficit reduces it. The fund at the start is the starting point." },
    { number: 4, kind: "Objective", prompt: "A club has an accumulated fund of ₦54,000 at the start of the year and a deficit of ₦6,500 for the year. The accumulated fund at the end is", options: ["₦60,500", "₦47,500", "₦54,000", "₦6,500"], answer: "B", explanation: "Accumulated fund at the end = ₦54,000 − ₦6,500 = ₦47,500, because a deficit reduces the fund." },
    { number: 5, kind: "Objective", prompt: "Which of these is a current liability on a club’s balance sheet?", options: ["subscriptions in advance", "subscriptions in arrears", "furniture", "cash and bank"], answer: "A", explanation: "Subscriptions in advance are money the club must give back in service, so they are a liability." },
    { number: 6, kind: "Objective", prompt: "Which of these is a current asset on a club’s balance sheet?", options: ["subscriptions in advance", "creditors for expenses", "the accumulated fund", "subscriptions in arrears"], answer: "D", explanation: "Subscriptions in arrears are owed to the club, so they are a current asset. The other three are liabilities or a fund, not assets." },
    { number: 7, kind: "Objective", prompt: "A projector costing ₦60,000 is depreciated by ₦12,000 for the year. Its net book value at the end of the year is", options: ["₦48,000", "₦72,000", "₦60,000", "₦12,000"], answer: "A", explanation: "Net book value = cost − depreciation = ₦60,000 − ₦12,000 = ₦48,000." },
    { number: 8, kind: "Objective", prompt: "An income and expenditure account shows income of ₦84,500 and expenditure of ₦91,000. The result is a", options: ["surplus of ₦6,500", "deficit of ₦6,500", "surplus of ₦175,500", "deficit of ₦175,500"], answer: "B", explanation: "Expenditure is greater than income by ₦91,000 − ₦84,500 = ₦6,500, which is a deficit." },
    { number: 9, kind: "Objective", prompt: "Expenses owed at the end of the year appear on the balance sheet as", options: ["a current liability", "an asset", "an addition to the accumulated fund", "an expense of the next year"], answer: "A", explanation: "The club owes the amount at the year end, so it is a current liability." },
    { number: 10, kind: "Objective", prompt: "The balance sheet of a non-profit organisation balances when", options: ["the surplus equals the cash balance", "total assets equal the income for the year", "total liabilities equal the cash balance", "total assets equal the accumulated fund plus liabilities"], answer: "D", explanation: "The balance sheet is a list of what the club owns, set against what it owes plus its fund. Both sides must total the same amount." },
    { number: 11, kind: "Objective", prompt: "A club has total assets of ₦138,000 and liabilities of ₦9,000. Its accumulated fund is", options: ["₦138,000", "₦147,000", "₦129,000", "₦9,000"], answer: "C", explanation: "Accumulated fund = total assets − total liabilities = ₦138,000 − ₦9,000 = ₦129,000." },
    { number: 12, kind: "Objective", prompt: "Advance subscriptions held at the start of the year are included in the income for that year because", options: ["they are donations", "they are owed by members", "they were paid last year for this year", "they are expenses of the year"], answer: "C", explanation: "The money was received last year but the service is given this year, so the subscription belongs to this year’s income." },
    { number: 13, kind: "Objective", prompt: "A club’s income for the year is ₦104,000 and its expenditure is ₦65,000, including depreciation of ₦6,000. Its surplus is", options: ["₦33,000", "₦39,000", "₦169,000", "₦59,000"], answer: "B", explanation: "Surplus = income − expenditure = ₦104,000 − ₦65,000 = ₦39,000. The depreciation is already part of the ₦65,000." },
    { number: 14, kind: "Objective", prompt: "When a club has a deficit for the year, its accumulated fund", options: ["increases", "falls", "doubles", "is unchanged"], answer: "B", explanation: "A deficit means expenditure was greater than income, which reduces the net worth of the club." },
    { number: 15, kind: "Objective", prompt: "In the income and expenditure account, a surplus is shown on the", options: ["income side", "payments side", "receipts side", "expenditure side"], answer: "D", explanation: "The surplus is placed on the expenditure side, so that both sides total the same amount." },
    { number: 16, kind: "Theory", prompt: "Explain how the accumulated fund at the end of the year is found when a club has a surplus.", answer: "Start with the accumulated fund at the beginning of the year. Add the surplus for the year to it. The result is the accumulated fund at the end of the year. A deficit would be taken away instead of added." },
    { number: 17, kind: "Theory", prompt: "Describe two adjustments to subscriptions that must be made when an income and expenditure account is prepared from cash records.", answer: "First, subscriptions in arrears at the end of the year are added to income, because they are earned but not yet received. Second, subscriptions in advance at the end of the year are taken away from income, because they relate to next year. Subscriptions in arrears and advance at the start are adjusted in the same way, with arrears at the start taken away and advance at the start added." },
    { number: 18, kind: "Theory", prompt: "Explain why depreciation reduces both the surplus and the value of an asset on the balance sheet.", answer: "Depreciation is the cost of using an asset during the year. It is charged as an expense in the income and expenditure account, so it reduces the surplus. The same amount is taken off the cost of the asset on the balance sheet, which gives its net book value. Both changes come from the same amount." },
    { number: 19, kind: "Theory", prompt: "Name two current assets and one current liability that may appear on a club’s balance sheet.", answer: "Two current assets are subscriptions in arrears, and cash and bank. One current liability is subscriptions in advance, or an amount owed for expenses." },
    { number: 20, kind: "Theory", prompt: "Explain how to check that a club’s balance sheet is correct.", answer: "Add the total assets, then add the accumulated fund and the liabilities. The two totals must be equal. If they are not equal, check the figures for the accumulated fund, the assets and the liabilities, and look for an amount that was left out or entered on the wrong side." },
  ] as PracticeQuestion[],
};
