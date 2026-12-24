import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFinancialAccountingWeek3: Lesson = {
  id: "ss2-second-financial-accounting-week-3",
  week: "Week 03",
  title: "Non-profit organisations: receipts and payments account",
  subtitle: "Learn the terms, features and format of the receipts and payments account, and prepare one for a club from its cash and bank transactions.",
  source: "Written by Edify for the SS2 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a non-profit making organisation and give examples of clubs and societies.",
    "Explain the terms used in a receipts and payments account, including subscriptions, entrance fees and donations.",
    "State the features and format of a receipts and payments account.",
    "Prepare a receipts and payments account from a list of cash and bank transactions.",
    "Explain why a receipts and payments account does not show a profit or a loss.",
  ],
  sections: [
    {
      heading: "1. What non-profit making organisations are",
      paragraphs: [
        "A non-profit making organisation is run for the benefit of its members or the public, and not to share profits among owners. A school debating club, a drama club, a students’ science society and a community association are examples. They raise money from members and well-wishers, and they spend it on the activities of the organisation.",
        "Because there are no owners who share profits, a non-profit organisation does not have a capital account in the way a sole trader does. Its net worth is called the accumulated fund, which you will meet again in Week 4.",
      ],
    },
    {
      heading: "2. Key terms",
      paragraphs: [
        "The receipts and payments account uses several terms that appear again in the rest of the topic. Learn the meaning of each one.",
      ],
      points: [
        "Subscription: the regular payment a member makes to belong to the club for a period, usually a year.",
        "Entrance fee: a one-time payment made by a new member when joining.",
        "Donation: a gift of money, usually from a person who is not a member, which is recorded as a receipt.",
        "Honorarium: a small payment made to an officer, such as the secretary, in return for voluntary service.",
        "Balance brought down (b/d): the opening cash and bank balance, shown at the start of the account.",
        "Balance carried down (c/d): the closing cash and bank balance, shown at the end of the account.",
      ],
    },
    {
      heading: "3. Features and format",
      paragraphs: [
        "A receipts and payments account is a summary of all the cash and bank transactions of an organisation during a period. It is kept on the cash basis, which means that only money actually received or paid is recorded. Cash in hand and money in the bank are combined into one column.",
        "The receipts are shown on the left, which is the debit side, and the payments are shown on the right, which is the credit side. The opening balance is brought down on the receipts side, and the closing balance is carried down on the payments side. Both sides must be totalled, and the two totals must be equal.",
      ],
      points: [
        "It records all cash and bank receipts and payments, including payments for items that will last for years, such as furniture.",
        "It does not record amounts owed, amounts due, or the value of items the club owns.",
        "The totals of the two sides are always equal, because the closing balance balances the account.",
      ],
    },
    {
      heading: "4. Worked example: Bright Stars Youth Club",
      paragraphs: [
        "The treasurer of Bright Stars Youth Club, Mrs Adeyemi, recorded the following for the year. At the start the club had ₦5,000 in cash and ₦45,000 in the bank. During the year it received ₦120,000 in subscriptions, ₦30,000 in entrance fees, ₦15,000 in donations and ₦25,000 from selling tickets for the annual dinner.",
        "It paid ₦40,000 for the hall rent, ₦36,000 for new chairs, ₦48,000 for refreshments and cleaning, ₦12,000 as an honorarium to the secretary and ₦8,000 for printing and stationery. The receipts total is ₦50,000 + ₦120,000 + ₦30,000 + ₦15,000 + ₦25,000 = ₦240,000. The payments before the closing balance total ₦40,000 + ₦36,000 + ₦48,000 + ₦12,000 + ₦8,000 = ₦144,000. The closing balance is ₦240,000 − ₦144,000 = ₦96,000.",
      ],
      table: {
        caption: "Bright Stars Youth Club: receipts and payments account for the year (₦)",
        head: ["Receipts", "Amount", "Payments", "Amount"],
        rows: [
          ["Balance brought down (cash ₦5,000 and bank ₦45,000)", "₦50,000", "Hall rent", "₦40,000"],
          ["Subscriptions", "₦120,000", "Purchase of chairs", "₦36,000"],
          ["Entrance fees", "₦30,000", "Refreshments and cleaning", "₦48,000"],
          ["Donations", "₦15,000", "Honorarium to secretary", "₦12,000"],
          ["Sale of dinner tickets", "₦25,000", "Printing and stationery", "₦8,000"],
          ["", "", "Balance carried down", "₦96,000"],
          ["Total", "₦240,000", "Total", "₦240,000"],
        ],
      },
    },
    {
      heading: "5. Capital items in the account",
      paragraphs: [
        "The purchase of chairs is a payment of cash, so it appears on the payments side. It is not an expense of the year, because the chairs will be used for several years. It is an asset of the club. The treatment of such items matters when the income and expenditure account is prepared in Week 5, so keep them separate in your mind from the day-to-day running costs.",
        "The entrance fees are also cash received, so they appear on the receipts side. At this stage, the account shows them only as money received.",
      ],
    },
    {
      heading: "6. Reading the result",
      paragraphs: [
        "The closing balance of ₦96,000 is the cash and bank the club has at the end of the year. It is not a profit. A club can have a large closing balance because it has collected money it has not yet spent, or because it bought fewer items than it needed. The account does not tell you whether the club is better or worse off than it was.",
        "To check your account, add the two sides. If the totals are not equal, a figure has been missed or copied wrongly.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A receipts and payments account records cash and bank transactions only.",
    "The receipts side is the debit side, and the payments side is the credit side.",
    "The opening balance is brought down on the receipts side, and the closing balance is carried down on the payments side.",
    "A payment for chairs or furniture appears in the account, but it is not an expense of the year.",
    "A receipts and payments account does not show a profit or a loss.",
    "A non-profit organisation exists to serve its members, not to share profits among owners.",
  ],
  summary:
    "A non-profit organisation such as a club or society keeps a receipts and payments account, which is a summary of cash and bank transactions for a period. Opening balances are brought down on the receipts side, and closing balances are carried down on the payments side. The account includes capital items such as furniture, but it does not show a profit or loss. The two sides must total the same amount.",
  quick: {
    intro: "Week 3 revision sheet. Non-profit organisations and the receipts and payments account.",
    blocks: [
      {
        heading: "1. Terms",
        points: [
          "Subscription: a member’s regular payment. Entrance fee: a new member’s one-time payment.",
          "Donation: a gift received. Honorarium: a small payment for voluntary service.",
        ],
      },
      {
        heading: "2. Format",
        points: [
          "Receipts on the left (debit), payments on the right (credit).",
          "Opening balance b/d on the receipts side. Closing balance c/d on the payments side.",
        ],
        warning: "Both totals must be equal.",
      },
      {
        heading: "3. What it shows",
        points: [
          "Cash and bank transactions only, on the cash basis.",
          "No profit or loss. Furniture bought is shown as a payment, not an expense.",
        ],
      },
    ],
    likely: [
      { question: "What is a non-profit making organisation?", answer: "An organisation run for the benefit of its members or the public, not to share profits among owners." },
      { question: "What is a subscription?", answer: "A regular payment by a member to belong to the club for a period." },
      { question: "Where is the opening balance shown?", answer: "On the receipts side, brought down." },
      { question: "Where is the closing balance shown?", answer: "On the payments side, carried down." },
      { question: "Is a receipts and payments account a profit statement?", answer: "No. It is a summary of cash and bank transactions only." },
      { question: "Are chairs bought by a club an expense of the year?", answer: "No. They are a payment shown in the account, and the club owns them as an asset." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A non-profit making organisation is one that", options: ["exists mainly to make profit for its owners", "is owned by one trader", "exists to serve its members and does not share profits", "is run by a partnership of two people"], answer: "C", explanation: "A non-profit making organisation exists to serve its members or the public. It does not share profits among owners." },
    { number: 2, kind: "Objective", prompt: "Which of these is a non-profit making organisation?", options: ["a sole proprietor’s provision shop", "a partnership of three architects", "a school debating club", "a limited company selling shoes"], answer: "C", explanation: "A school debating club is run for its members and does not share profits. The other three are businesses run to make profit for their owners." },
    { number: 3, kind: "Objective", prompt: "A receipts and payments account is a record of", options: ["the profit or loss for the year", "cash and bank receipts and payments during a period", "assets and liabilities at a particular date", "amounts owed to members at the year end"], answer: "B", explanation: "The account summarises all the cash and bank money received and paid during a period. It does not give profit, and it is not a list of assets at a date." },
    { number: 4, kind: "Objective", prompt: "A subscription is", options: ["the value of the club’s equipment", "a loan made to the club by a member", "a gift from a person who is not a member", "a payment by a member for membership for a period"], answer: "D", explanation: "A subscription is the regular payment a member makes to belong to the club, usually for a year." },
    { number: 5, kind: "Objective", prompt: "An entrance fee is paid by", options: ["a member who is leaving the club", "a donor to the club", "the club’s treasurer each year", "a new member who joins the club"], answer: "D", explanation: "An entrance fee is a one-time payment made when a person first joins the club." },
    { number: 6, kind: "Objective", prompt: "A donation received by a club is", options: ["a gift that is shown as a receipt", "a loan that must be repaid", "a payment to a member", "a liability of the club"], answer: "A", explanation: "A donation is a gift, not a loan. It is money received, so it is shown on the receipts side." },
    { number: 7, kind: "Objective", prompt: "An honorarium is", options: ["a fine paid by a member", "a fee for hiring the hall", "a token payment to an officer for voluntary service", "the amount of cash in hand at the year end"], answer: "C", explanation: "An honorarium is a small payment made in recognition of voluntary service, such as the work of the secretary." },
    { number: 8, kind: "Objective", prompt: "In a receipts and payments account, the opening cash and bank balance is shown", options: ["on the payments side", "on the receipts side", "as a liability", "in the balance sheet only"], answer: "B", explanation: "The opening balance is money the club has at the start, so it is brought down on the receipts side." },
    { number: 9, kind: "Objective", prompt: "The closing balance in a receipts and payments account is", options: ["shown as a liability", "carried down on the receipts side", "carried down on the payments side", "transferred to the expenses"], answer: "C", explanation: "The closing balance is carried down on the payments side. This makes the two totals equal, and it becomes the opening balance of the next period." },
    { number: 10, kind: "Objective", prompt: "A club paid ₦36,000 in cash for new chairs. In the receipts and payments account, this is", options: ["a payment on the payments side", "an expense on the receipts side", "a receipt on the receipts side", "not recorded in the account"], answer: "A", explanation: "The chairs were paid for in cash, so the payment is recorded on the payments side. It is a payment, not a receipt." },
    { number: 11, kind: "Objective", prompt: "A receipts and payments account is prepared mainly on the", options: ["accrual basis", "stock basis", "cash basis", "partners’ basis"], answer: "C", explanation: "The cash basis records only the money actually received and paid. Amounts owed and due are not recorded in this account." },
    { number: 12, kind: "Objective", prompt: "Which side of a receipts and payments account is the debit side?", options: ["the payments side", "both sides", "the side with the closing balance", "the receipts side"], answer: "D", explanation: "The receipts side is the debit side. Payments are on the credit side." },
    { number: 13, kind: "Objective", prompt: "A club’s receipts and payments account has a closing balance of ₦64,500 in cash and bank. This means that", options: ["the club has made a profit of ₦64,500 for the year", "the club holds ₦64,500 in cash and bank at the end", "the club owes its members ₦64,500 for the year", "members paid ₦64,500 in entrance fees this year"], answer: "B", explanation: "The closing balance is the cash and bank the club holds at the end. It is not a profit, and it does not show what members paid in any one category." },
    { number: 14, kind: "Objective", prompt: "Which of these is a payment, not a receipt, in a club’s receipts and payments account?", options: ["money paid for the hire of the hall", "a donation received", "subscriptions received from members", "the opening cash in hand"], answer: "A", explanation: "Money paid for the hire of the hall goes out of the club, so it is a payment. The other three are money coming in." },
    { number: 15, kind: "Objective", prompt: "The total of the receipts side must equal the total of the payments side because", options: ["the closing balance is included on the payments side", "the club must make a profit", "no donations can be received", "the closing balance is left out of both sides"], answer: "A", explanation: "The closing balance is carried down on the payments side, which brings the two totals to the same amount. This is how the account is checked." },
    { number: 16, kind: "Theory", prompt: "Define a non-profit making organisation, and give two examples found in a school.", answer: "A non-profit making organisation is run for the benefit of its members or the public, and does not share profits among owners. Two examples found in a school are the debating club and the drama club. A students’ science society and the press club are also examples." },
    { number: 17, kind: "Theory", prompt: "Explain what a receipts and payments account is, and state three of its main features.", answer: "A receipts and payments account is a summary of all the cash and bank receipts and payments of an organisation for a period. Three features are: it is kept on the cash basis, it combines cash and bank into one column, and it records the opening balance on the receipts side and the closing balance on the payments side." },
    { number: 18, kind: "Theory", prompt: "Explain the terms subscription, entrance fee and donation.", answer: "A subscription is a regular payment made by a member to belong to the club for a period, usually a year. An entrance fee is a one-time payment made by a new member when joining. A donation is a gift of money, often from a person who is not a member, and it is recorded as a receipt." },
    { number: 19, kind: "Theory", prompt: "Explain why the closing cash and bank balance is carried down on the payments side of the account.", answer: "The closing balance is the cash and bank left at the end of the period. Carrying it down on the payments side makes the totals of both sides equal, which shows that the receipts and payments have been recorded fully. It is then brought down on the receipts side at the start of the next period." },
    { number: 20, kind: "Theory", prompt: "A student says that a receipts and payments account shows whether a club made a profit. Explain whether this is correct.", answer: "This is not correct. The account only records cash and bank receipts and payments. It does not record amounts owed, the value of the club’s assets, or non-cash items, so it cannot show a profit or a loss. The surplus or deficit of a non-profit organisation is found from the income and expenditure account." },
  ] as PracticeQuestion[],
};
