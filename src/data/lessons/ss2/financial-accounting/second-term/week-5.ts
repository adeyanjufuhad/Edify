import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFinancialAccountingWeek5: Lesson = {
  id: "ss2-second-financial-accounting-week-5",
  week: "Week 05",
  title: "Income and expenditure compared with receipts and payments",
  subtitle: "Learn what an income and expenditure account shows, compare it with the receipts and payments account, and explain why the surplus and the change in cash differ.",
  source: "Written by Edify for the SS2 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the meaning of an income and expenditure account and the surplus or deficit it shows.",
    "State the rules that apply to the receipts and payments account and to the income and expenditure account.",
    "Give the similarities between a receipts and payments account and an income and expenditure account.",
    "Distinguish between the two accounts by their basis, their contents and their result.",
    "Explain why the surplus for the year can differ from the change in cash, using capital items and amounts owed.",
  ],
  sections: [
    {
      heading: "1. What an income and expenditure account is",
      paragraphs: [
        "An income and expenditure account is the main account of a non-profit organisation for a period. It lists the income earned during the year and the expenditure incurred during the year, whether or not the cash has moved. It is kept on the accrual basis. The result is a surplus when income is greater than expenditure, and a deficit when expenditure is greater than income. Some textbooks call the deficit a defect.",
        "The account is the non-profit version of the profit and loss account of a business. The word surplus replaces profit because a club does not share its results with owners.",
      ],
    },
    {
      heading: "2. Comparing the two accounts",
      paragraphs: [
        "The receipts and payments account and the income and expenditure account are both prepared for a period, and both use the same basic records. Both show subscriptions and donations, and both can be prepared from the same cash book. They differ in the basis on which they are prepared and in what they show.",
      ],
      table: {
        caption: "Receipts and payments account compared with income and expenditure account",
        head: ["Feature", "Receipts and payments account", "Income and expenditure account"],
        rows: [
          ["Basis", "Cash basis: only money received and paid", "Accrual basis: income earned and expenditure incurred in the year"],
          ["Capital items", "Included, such as furniture or a projector bought for cash", "Excluded: only the income and expenditure of the year appear"],
          ["Depreciation", "Not shown, because it is not a cash payment", "Included as an expense"],
          ["Amounts owed and due", "Not shown", "Included through adjustments"],
          ["Result", "Closing cash and bank balance", "Surplus or deficit for the year"],
        ],
      },
    },
    {
      heading: "3. Worked example: Sunrise Debating Society",
      paragraphs: [
        "Sunrise Debating Society had ₦10,000 in cash and bank at the start of the year. During the year it received ₦80,000 in subscriptions, ₦12,000 in donations and ₦15,000 from selling T-shirts. It paid ₦24,000 for hall hire, ₦9,000 for printing and stationery, ₦45,000 for a projector and ₦6,000 as an honorarium to the secretary. The closing balance is ₦117,000 − ₦84,000 = ₦33,000.",
      ],
      table: {
        caption: "Sunrise Debating Society: receipts and payments account for the year (₦)",
        head: ["Receipts", "Amount", "Payments", "Amount"],
        rows: [
          ["Balance brought down", "₦10,000", "Hall hire", "₦24,000"],
          ["Subscriptions received", "₦80,000", "Printing and stationery paid", "₦9,000"],
          ["Donations", "₦12,000", "Purchase of projector", "₦45,000"],
          ["Sale of T-shirts", "₦15,000", "Honorarium to secretary", "₦6,000"],
          ["", "", "Balance carried down", "₦33,000"],
          ["Total", "₦117,000", "Total", "₦117,000"],
        ],
      },
    },
    {
      heading: "4. Why the cash and the surplus differ",
      paragraphs: [
        "At the end of the year, the society is owed ₦4,000 in subscriptions for this year, and it owes ₦3,000 for printing that has been used but not yet paid for. These two amounts are part of the year’s income and expenditure, but they are not in the cash. The projector cost ₦45,000 in cash, but it is an asset that will last for several years, so it is not an expense of this year.",
        "Income for the year = ₦80,000 + ₦4,000 + ₦12,000 + ₦15,000 = ₦111,000. Expenditure for the year = ₦24,000 + (₦9,000 + ₦3,000) + ₦6,000 = ₦42,000. Surplus = ₦111,000 − ₦42,000 = ₦69,000.",
        "The change in cash is ₦33,000 − ₦10,000 = ₦23,000. The surplus is larger than the change in cash by the projector payment and the arrears, less the printing owed: ₦23,000 + ₦45,000 + ₦4,000 − ₦3,000 = ₦69,000.",
      ],
    },
    {
      heading: "5. Converting receipts and payments into income and expenditure",
      paragraphs: [
        "To move from cash to the accrual figures, the cash received is adjusted for amounts earned but not yet received, and for amounts received but not yet earned. The cash paid is adjusted in the same way for expenses owed and expenses paid in advance. Depreciation is added as an expense, and capital items are left out.",
      ],
      points: [
        "Income: add subscriptions in arrears at the end, and take away subscriptions in advance at the end. Take away arrears at the start, and add advances at the start.",
        "Expenditure: add expenses owed at the end, and take away expenses paid in advance at the end.",
        "Expenditure: include depreciation, which is not a cash payment.",
        "Leave out capital items, such as a projector or furniture bought for use over several years.",
      ],
    },
    {
      heading: "6. The income and expenditure account",
      paragraphs: [
        "The income and expenditure account for Sunrise Debating Society is shown below. The surplus is placed on the expenditure side, so that both sides total the same amount. The printing expense is ₦12,000, because the ₦3,000 owed is included.",
      ],
      table: {
        caption: "Sunrise Debating Society: income and expenditure account for the year (₦)",
        head: ["Expenditure", "Amount", "Income", "Amount"],
        rows: [
          ["Hall hire", "₦24,000", "Subscriptions (₦80,000 cash + ₦4,000 owed)", "₦84,000"],
          ["Printing and stationery (₦9,000 paid + ₦3,000 owed)", "₦12,000", "Donations", "₦12,000"],
          ["Honorarium to secretary", "₦6,000", "Sale of T-shirts", "₦15,000"],
          ["Surplus for the year", "₦69,000", "", ""],
          ["Total", "₦111,000", "Total", "₦111,000"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "An income and expenditure account is prepared on the accrual basis, so it records income earned and expenditure incurred.",
    "Capital items such as a projector or furniture are not expenses in the income and expenditure account.",
    "Depreciation is an expense in the income and expenditure account, but it is not a cash payment.",
    "A surplus means income is greater than expenditure. A deficit means expenditure is greater than income.",
    "The receipts and payments account shows cash balances. The income and expenditure account does not.",
    "An expense owed at the year end is added to the expenditure for the year.",
  ],
  summary:
    "An income and expenditure account shows the income earned and the expenditure incurred in a year, on the accrual basis. The result is a surplus or a deficit, and it excludes capital items but includes depreciation and amounts owed. A receipts and payments account is on the cash basis and shows the cash balances instead. The surplus and the change in cash can differ, and the difference is explained by capital items and amounts owed or due.",
  quick: {
    intro: "Week 5 revision sheet. Income and expenditure account compared with receipts and payments.",
    blocks: [
      {
        heading: "1. Basis and result",
        points: [
          "Receipts and payments: cash basis. Result: closing cash and bank.",
          "Income and expenditure: accrual basis. Result: surplus or deficit.",
        ],
      },
      {
        heading: "2. What is included",
        points: [
          "Income and expenditure includes depreciation and amounts owed.",
          "Capital items, such as a projector bought, are left out of income and expenditure.",
        ],
        warning: "Surplus is shown on the expenditure side of the account.",
      },
      {
        heading: "3. Adjustments",
        points: [
          "Expenses owed at the end are added to expenditure.",
          "Subscriptions in arrears at the end are added to income.",
        ],
      },
    ],
    likely: [
      { question: "What basis is the income and expenditure account kept on?", answer: "The accrual basis." },
      { question: "What is a surplus?", answer: "Income greater than expenditure in the year." },
      { question: "What is a deficit?", answer: "Expenditure greater than income in the year." },
      { question: "Is a projector bought for cash an expense of the year?", answer: "No. It is a capital item, shown as a payment in the receipts and payments account." },
      { question: "Which account shows the closing cash and bank balance?", answer: "The receipts and payments account." },
      { question: "Is depreciation shown in the income and expenditure account?", answer: "Yes, as an expense, although it is not a cash payment." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "An income and expenditure account is prepared mainly on the", options: ["cash basis", "stock basis", "partners’ basis", "accrual basis"], answer: "D", explanation: "The accrual basis records income earned and expenditure incurred in the year, whether or not cash has moved." },
    { number: 2, kind: "Objective", prompt: "A surplus in an income and expenditure account means", options: ["the club has no cash", "expenditure is greater than income", "income is greater than expenditure", "the closing cash is zero"], answer: "C", explanation: "A surplus is the excess of income over expenditure for the year." },
    { number: 3, kind: "Objective", prompt: "When expenditure is greater than income in an income and expenditure account, the difference is called a", options: ["surplus", "deficit", "donation", "balance brought down"], answer: "B", explanation: "Expenditure greater than income gives a deficit. Income greater than expenditure gives a surplus." },
    { number: 4, kind: "Objective", prompt: "Which of these is NOT shown in an income and expenditure account?", options: ["subscriptions earned for the year", "purchase of a new projector for cash", "depreciation of furniture", "donations received"], answer: "B", explanation: "A projector bought for cash is a capital item. It is left out of the income and expenditure account." },
    { number: 5, kind: "Objective", prompt: "The receipts and payments account differs from the income and expenditure account because it shows", options: ["the closing cash and bank balance", "the surplus for the year", "depreciation of equipment", "expenses owed at the year end"], answer: "A", explanation: "The receipts and payments account ends with the cash and bank balance carried down. The income and expenditure account ends with a surplus or deficit." },
    { number: 6, kind: "Objective", prompt: "An expense owed at the year end but not yet paid is", options: ["shown as income for the year", "ignored, because no cash has left", "added to the expenditure for the year", "left out of both accounts"], answer: "C", explanation: "Expenses used in the year are charged to that year even if they are not paid yet, so the amount owed is added to expenditure." },
    { number: 7, kind: "Objective", prompt: "A club has income of ₦96,000 and expenditure of ₦58,500 for the year. Its surplus is", options: ["₦154,500", "₦37,500", "₦58,500", "₦96,000"], answer: "B", explanation: "Surplus = income − expenditure = ₦96,000 − ₦58,500 = ₦37,500." },
    { number: 8, kind: "Objective", prompt: "A club has income of ₦52,000 and expenditure of ₦58,500 for the year. It has a", options: ["deficit of ₦6,500", "surplus of ₦6,500", "surplus of ₦110,500", "deficit of ₦110,500"], answer: "A", explanation: "Expenditure is greater than income by ₦58,500 − ₦52,000 = ₦6,500, which is a deficit." },
    { number: 9, kind: "Objective", prompt: "A projector bought for cash by a club is", options: ["an expense of the year, charged in full", "a receipt on the receipts side of the account for the year", "a payment in the receipts and payments account, not an expense", "a liability of the club at the year end"], answer: "C", explanation: "A capital item is paid for in cash, so it appears as a payment in the receipts and payments account. It is not charged as an expense of the year." },
    { number: 10, kind: "Objective", prompt: "Which statement about the receipts and payments account and the income and expenditure account is correct?", options: ["both use the accrual basis", "neither shows subscriptions", "both show depreciation", "both cover a period of time"], answer: "D", explanation: "Both accounts are prepared for a period, such as a year. The receipts and payments account uses the cash basis and does not show depreciation." },
    { number: 11, kind: "Objective", prompt: "A club received ₦70,000 in subscriptions in cash. Subscriptions in arrears at the end of the year are ₦3,000, and there were none at the start. Subscription income for the year is", options: ["₦67,000", "₦73,000", "₦70,000", "₦3,000"], answer: "B", explanation: "Subscription income = cash received + arrears at the end = ₦70,000 + ₦3,000 = ₦73,000." },
    { number: 12, kind: "Objective", prompt: "The income and expenditure account includes", options: ["the opening cash and bank balance", "the purchase of furniture for cash", "the closing cash and bank balance", "depreciation of furniture"], answer: "D", explanation: "Depreciation is an expense of the year, so it is included. The cash balances and capital purchases are not part of this account." },
    { number: 13, kind: "Objective", prompt: "Which is the correct reason why a club’s cash balance can differ from its surplus?", options: ["the club pays no expenses at all", "the club never receives cash", "some income is not yet received and some expenses are not yet paid", "the surplus is always the same as the cash balance"], answer: "C", explanation: "Income earned but not yet received and expenses incurred but not yet paid change the surplus without changing the cash." },
    { number: 14, kind: "Objective", prompt: "A club paid ₦45,000 in cash for a projector in the year. The receipts and payments account shows this as a payment, but the income and expenditure account does not. This is because the projector", options: ["was bought by a donor for the club’s use", "was given to the club free of charge by a member", "is a type of subscription paid by members", "is a capital item that will last for several years"], answer: "D", explanation: "A projector is an asset that lasts for several years. Its cost is shown as a payment in cash, but it is not an expense of the year." },
    { number: 15, kind: "Objective", prompt: "The surplus of an income and expenditure account is found by", options: ["adding expenditure to income", "subtracting expenditure from income", "subtracting income from expenditure", "adding the opening cash to the closing cash"], answer: "B", explanation: "The surplus is income less expenditure. If the answer is negative, there is a deficit." },
    { number: 16, kind: "Theory", prompt: "Define an income and expenditure account, and explain what it shows.", answer: "An income and expenditure account is the main account of a non-profit organisation for a period. It is kept on the accrual basis and lists the income earned and the expenditure incurred in the year. The difference between them is the surplus, if income is greater, or the deficit, if expenditure is greater." },
    { number: 17, kind: "Theory", prompt: "State three rules that distinguish an income and expenditure account from a receipts and payments account.", answer: "First, the income and expenditure account is on the accrual basis, while the receipts and payments account is on the cash basis. Second, capital items are left out of the income and expenditure account but appear as payments in the receipts and payments account. Third, depreciation and amounts owed are included in the income and expenditure account, but the receipts and payments account shows only cash balances." },
    { number: 18, kind: "Theory", prompt: "Give three similarities between a receipts and payments account and an income and expenditure account.", answer: "Both are prepared for a period, such as a year. Both use the same basic records, such as the cash book and the list of subscriptions. Both show subscriptions and donations, and both are used to report on the activities of a non-profit organisation." },
    { number: 19, kind: "Theory", prompt: "Explain how depreciation of equipment affects the income and expenditure account but not the receipts and payments account.", answer: "Depreciation is the fall in the value of equipment over the year. It is an expense of the year, so it is included in the income and expenditure account and reduces the surplus. It is not a cash payment, so it does not appear in the receipts and payments account." },
    { number: 20, kind: "Theory", prompt: "Explain how an expense owed at the year end is treated in the income and expenditure account.", answer: "The expense was used during the year, so it belongs to that year. The amount owed is added to the expenditure for the year, even though no cash has been paid. It is also shown as a liability on the balance sheet, because the club owes it." },
  ] as PracticeQuestion[],
};
