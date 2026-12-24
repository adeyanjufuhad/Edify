import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFinancialAccountingWeek4: Lesson = {
  id: "ss2-second-financial-accounting-week-4",
  week: "Week 04",
  title: "Accumulated fund and subscriptions",
  subtitle: "Find the accumulated fund from a statement of affairs, adjust subscriptions for arrears and advances at both dates, and use the figures in a receipts and payments account.",
  source: "Written by Edify for the SS2 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define the accumulated fund and find it from a statement of affairs.",
    "Explain subscriptions received in arrears and subscriptions received in advance.",
    "Calculate the subscription income for the year, adjusting for arrears and advances at the start and at the end.",
    "Prepare a receipts and payments account for a club that has subscriptions in arrears and in advance.",
    "Use the change in accumulated fund to check the surplus for the year when there are no capital items.",
  ],
  sections: [
    {
      heading: "1. The accumulated fund",
      paragraphs: [
        "A non-profit organisation has no capital account, because it has no owners. Instead, the net worth of the club is called the accumulated fund. It is the total assets less the total liabilities at a date, so it works in exactly the same way as the capital of a sole trader.",
        "A club has an accumulated fund at the start of the year, found from its opening statement of affairs, and another at the end, found from its closing statement of affairs. The difference between the two shows whether the club has grown or shrunk over the year.",
      ],
      points: [
        "Accumulated fund = total assets − total liabilities at a date.",
        "An increase in the accumulated fund is a surplus. A decrease is a deficit.",
      ],
    },
    {
      heading: "2. Subscriptions in arrears and in advance",
      paragraphs: [
        "A subscription is for a period, usually a year. Members do not always pay on time, so at any year end some subscriptions are not yet paid, and some are paid early for the next year. The club must adjust the cash it received, so that the subscription income matches the year it belongs to.",
        "Subscriptions in arrears are amounts owed by members for the year, but not yet paid. They are an asset of the club, because the club is owed the money. Subscriptions in advance are amounts paid before the year they belong to. They are a liability of the club, because it owes the members the service for the next year.",
        "A subscription in arrears at the start of the year is an amount for the previous year. If it is paid during this year, the cash received includes it, but it is not income of this year. A subscription in advance at the start of the year was paid last year for this year, so it is income of this year, even though no cash came in during this year.",
      ],
    },
    {
      heading: "3. Worked example: Greenfield Tennis Club",
      paragraphs: [
        "Greenfield Tennis Club has an opening cash and bank balance of ₦28,000. During the year it received ₦92,000 in subscriptions and ₦10,000 in donations. It paid ₦30,000 for ground maintenance and ₦25,000 for tournament costs. Its closing cash and bank balance is ₦28,000 + ₦102,000 − ₦55,000 = ₦75,000.",
        "The receipts and payments account for the year is shown below. It records cash only, so the arrears and advances are not shown here. They are adjusted in the next section.",
      ],
      table: {
        caption: "Greenfield Tennis Club: receipts and payments account for the year (₦)",
        head: ["Receipts", "Amount", "Payments", "Amount"],
        rows: [
          ["Balance brought down", "₦28,000", "Ground maintenance", "₦30,000"],
          ["Subscriptions received", "₦92,000", "Tournament costs", "₦25,000"],
          ["Donations", "₦10,000", "Balance carried down", "₦75,000"],
          ["Total", "₦130,000", "Total", "₦130,000"],
        ],
      },
    },
    {
      heading: "4. Calculating subscription income",
      paragraphs: [
        "The club had subscriptions in arrears of ₦6,000 at the start and ₦7,000 at the end. It had subscriptions in advance of ₦4,000 at the start and ₦3,000 at the end. The subscription income for the year is found by adjusting the cash received:",
        "Subscription income = ₦92,000 + ₦7,000 + ₦4,000 − ₦6,000 − ₦3,000 = ₦94,000.",
        "The cash received includes the ₦6,000 owed from last year, so this is taken away. It does not include the ₦7,000 still owed for this year, so this is added. It does not include the ₦4,000 paid last year for this year, so this is added. It includes the ₦3,000 paid this year for next year, so this is taken away.",
      ],
      table: {
        caption: "Subscription income schedule for Greenfield Tennis Club (₦)",
        head: ["Item", "Amount"],
        rows: [
          ["Cash received for subscriptions", "₦92,000"],
          ["Add: arrears at the end of the year", "₦7,000"],
          ["Add: advance received at the start of the year", "₦4,000"],
          ["Less: arrears at the start of the year", "(₦6,000)"],
          ["Less: advance received at the end of the year", "(₦3,000)"],
          ["Subscription income for the year", "₦94,000"],
        ],
      },
    },
    {
      heading: "5. The statements of affairs and the accumulated fund",
      paragraphs: [
        "The accumulated fund is found from the statements of affairs at both dates. Subscriptions in arrears are listed as assets, and subscriptions in advance are listed as liabilities. The furniture is valued at ₦50,000 on both dates, because no furniture was bought or sold during the year.",
        "At the start, total assets are ₦50,000 + ₦28,000 + ₦6,000 = ₦84,000, and the accumulated fund is ₦84,000 − ₦4,000 = ₦80,000. At the end, total assets are ₦50,000 + ₦75,000 + ₦7,000 = ₦132,000, and the accumulated fund is ₦132,000 − ₦3,000 = ₦129,000.",
      ],
      table: {
        caption: "Greenfield Tennis Club: statements of affairs (₦)",
        head: ["Item", "Start of year", "End of year"],
        rows: [
          ["Furniture", "₦50,000", "₦50,000"],
          ["Cash and bank", "₦28,000", "₦75,000"],
          ["Subscriptions in arrears", "₦6,000", "₦7,000"],
          ["Total assets", "₦84,000", "₦132,000"],
          ["Less: subscriptions in advance", "₦4,000", "₦3,000"],
          ["Accumulated fund", "₦80,000", "₦129,000"],
        ],
      },
    },
    {
      heading: "6. Checking the surplus",
      paragraphs: [
        "The increase in the accumulated fund is ₦129,000 − ₦80,000 = ₦49,000. This is the surplus for the year, provided that no capital items were bought or sold, and that no capital was given to the club. The surplus is also the subscription income plus the donations, less the expenditure: ₦94,000 + ₦10,000 − ₦55,000 = ₦49,000.",
        "The income and expenditure account, which you will prepare in Week 5 and Week 6, is the formal way to show this surplus. The check here is a useful way of finding an error.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The accumulated fund is total assets less total liabilities at a date, like capital in a sole trader’s books.",
    "Subscriptions in arrears are an asset, because members owe them to the club.",
    "Subscriptions in advance are a liability, because the club owes the members the service for the next period.",
    "Subscription income = cash received + arrears at the end + advance at the start − arrears at the start − advance at the end.",
    "Cash received during the year can include arrears from last year and advances for next year.",
    "The change in accumulated fund matches the surplus only when no capital items are bought, sold or given.",
  ],
  summary:
    "The accumulated fund of a non-profit organisation is its total assets less its total liabilities at a date. Subscriptions in arrears are assets and subscriptions in advance are liabilities. Subscription income is found by adjusting the cash received for arrears and advances at the start and the end of the year. The change in the accumulated fund gives the surplus when there are no capital items.",
  quick: {
    intro: "Week 4 revision sheet. Accumulated fund and the subscription adjustments.",
    blocks: [
      {
        heading: "1. Accumulated fund",
        points: [
          "Accumulated fund = total assets − total liabilities at a date.",
          "An increase in the accumulated fund is a surplus.",
        ],
      },
      {
        heading: "2. Arrears and advance",
        points: [
          "Arrears (owed to the club) are an asset. Advance (paid early) is a liability.",
          "Subscription income = cash received + arrears at end + advance at start − arrears at start − advance at end.",
        ],
        warning: "Adjust for both dates. Missing one date gives the wrong income.",
      },
      {
        heading: "3. Checking",
        points: [
          "Change in accumulated fund = surplus, when there are no capital items.",
        ],
      },
    ],
    likely: [
      { question: "What is the accumulated fund?", answer: "Total assets less total liabilities at a date, the net worth of a club." },
      { question: "Are subscriptions in arrears an asset or a liability?", answer: "An asset, because members owe them to the club." },
      { question: "Are subscriptions in advance an asset or a liability?", answer: "A liability, because the club owes the service for the next period." },
      { question: "What is subscription income?", answer: "Cash received, adjusted for arrears and advances at the start and end of the year." },
      { question: "What does an increase in accumulated fund show?", answer: "A surplus for the year, when there are no capital items." },
      { question: "Does an arrears payment for last year count as this year’s income?", answer: "No. It is not income of this year." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The accumulated fund of a club is", options: ["the total of its income for the year", "the cash it received in subscriptions", "total assets less total liabilities at a date", "the total of its expenses for the year"], answer: "C", explanation: "The accumulated fund is the net worth of a non-profit organisation at a date: its total assets less its total liabilities." },
    { number: 2, kind: "Objective", prompt: "Subscriptions in arrears at the end of the year are", options: ["a payment made in advance for a later year", "a liability of the club to its members", "an expense of the year for the club", "an asset of the club, because members owe the money"], answer: "D", explanation: "Members owe these subscriptions to the club, so they are an asset of the club." },
    { number: 3, kind: "Objective", prompt: "Subscriptions received in advance at the end of the year are", options: ["an asset of the club", "a liability of the club", "income of the year", "an expense of the year"], answer: "B", explanation: "The club has received money for the next year and owes the members the service, so the amount is a liability." },
    { number: 4, kind: "Objective", prompt: "Which formula gives the subscription income for the year?", options: ["cash received + arrears at end + advance at start − arrears at start − advance at end", "cash received − arrears at end − advance at start + arrears at start + advance at end", "cash received + arrears at start − advance at end", "cash received + advance at end − arrears at end"], answer: "A", explanation: "Arrears at the end and advance at the start are added. Arrears at the start and advance at the end are taken away, because the cash received relates to other years." },
    { number: 5, kind: "Objective", prompt: "A club received ₦45,000 in subscriptions. Arrears were ₦5,000 at the start and ₦8,000 at the end, and there were no advances. Subscription income for the year is", options: ["₦48,000", "₦42,000", "₦58,000", "₦45,000"], answer: "A", explanation: "Subscription income = ₦45,000 + ₦8,000 − ₦5,000 = ₦48,000." },
    { number: 6, kind: "Objective", prompt: "A club received ₦30,000 in subscriptions. Advance subscriptions were ₦4,000 at the start and ₦2,000 at the end, and there were no arrears. Subscription income for the year is", options: ["₦30,000", "₦28,000", "₦36,000", "₦32,000"], answer: "D", explanation: "Subscription income = ₦30,000 + ₦4,000 − ₦2,000 = ₦32,000. The advance at the start was earned this year, and the advance at the end belongs to next year." },
    { number: 7, kind: "Objective", prompt: "In a receipts and payments account, the opening balance brought down is ₦12,000. Receipts for the year, excluding the opening balance, total ₦48,000, and payments before the closing balance total ₦41,000. The closing balance is", options: ["₦101,000", "₦7,000", "₦19,000", "₦60,000"], answer: "C", explanation: "Closing balance = ₦12,000 + ₦48,000 − ₦41,000 = ₦19,000." },
    { number: 8, kind: "Objective", prompt: "A member pays the subscription for next year during this year. In this year’s accounts, the payment is shown as", options: ["income of this year from the members", "a donation from a member of the club", "an arrears subscription, which is an asset", "an advance subscription, a liability at year end"], answer: "D", explanation: "The payment belongs to next year, so it is not income of this year. It is held as a liability until that year begins." },
    { number: 9, kind: "Objective", prompt: "The accumulated fund of a club increases during a year when", options: ["the club buys new furniture for cash", "the club makes a deficit for the year", "the club makes a surplus for the year", "the club repays a loan with cash"], answer: "C", explanation: "A surplus adds to the net worth. Buying furniture for cash and repaying a loan with cash swap one asset or liability for another, so the net worth does not change." },
    { number: 10, kind: "Objective", prompt: "Subscriptions for last year, received in this year, are", options: ["income of this year", "an arrears receipt, not income of this year", "a liability at the end of this year", "an expense of this year"], answer: "B", explanation: "The subscription belongs to last year, so the cash is received this year but it is not income of this year." },
    { number: 11, kind: "Objective", prompt: "A club’s accumulated fund at the start of the year is ₦65,000. It has a surplus of ₦12,500 for the year, and there are no capital items. The accumulated fund at the end of the year is", options: ["₦52,500", "₦77,500", "₦12,500", "₦65,000"], answer: "B", explanation: "Accumulated fund at the end = ₦65,000 + ₦12,500 = ₦77,500, when there are no capital items." },
    { number: 12, kind: "Objective", prompt: "Which of these would NOT change the accumulated fund?", options: ["buying a generator for ₦60,000 in cash", "an expense of ₦5,000 paid in cash", "income of ₦20,000 from subscriptions earned this year", "a donation of ₦8,000 received"], answer: "A", explanation: "Buying a generator with cash swaps one asset for another of the same value. The income and the donation increase the fund, and the expense reduces it." },
    { number: 13, kind: "Objective", prompt: "When the subscriptions in advance at the end of the year increase, the subscription income for the year", options: ["increases", "doubles", "stays the same, whatever the cash received", "decreases"], answer: "D", explanation: "Advance at the end is taken away from cash received in the formula, so a larger figure lowers the income for the year." },
    { number: 14, kind: "Objective", prompt: "When the subscriptions in arrears at the end of the year increase, the subscription income for the year", options: ["increases", "decreases", "is not affected", "is always equal to the cash received"], answer: "A", explanation: "Arrears at the end are added to cash received, because they are income of this year that has not been paid yet." },
    { number: 15, kind: "Objective", prompt: "A club received ₦60,000 in subscriptions. There were no arrears at the start or end, and advance subscriptions at the end were ₦5,000 with none at the start. Subscription income for the year is", options: ["₦60,000", "₦65,000", "₦55,000", "₦5,000"], answer: "C", explanation: "Subscription income = ₦60,000 − ₦5,000 = ₦55,000. The advance at the end belongs to next year, so it is taken away." },
    { number: 16, kind: "Theory", prompt: "Define the accumulated fund, and explain how it is found from a statement of affairs.", answer: "The accumulated fund is the net worth of a non-profit organisation at a date. It is found from a statement of affairs by adding up all the assets, including subscriptions in arrears, and subtracting the total of the liabilities, including subscriptions in advance." },
    { number: 17, kind: "Theory", prompt: "Explain what subscriptions in arrears and subscriptions in advance are, and how each is shown on a statement of affairs.", answer: "Subscriptions in arrears are amounts owed by members for the year but not yet paid. They are shown as an asset on the statement of affairs, because the club is owed the money. Subscriptions in advance are amounts paid before the year they belong to. They are shown as a liability, because the club owes the members the service for that later year." },
    { number: 18, kind: "Theory", prompt: "Explain why the cash received for subscriptions is not the same as the subscription income for the year.", answer: "Cash received in the year can include arrears from the previous year and advances for the next year, and it leaves out amounts still owed for this year and advances received last year. The subscription income for the year is found by adjusting the cash for the arrears and advances at the start and the end of the year." },
    { number: 19, kind: "Theory", prompt: "A club’s statement of affairs shows furniture of ₦40,000, cash and bank of ₦22,500, subscriptions in arrears of ₦2,500 and subscriptions in advance of ₦1,500. Find the accumulated fund.", answer: "Total assets = ₦40,000 + ₦22,500 + ₦2,500 = ₦65,000. Accumulated fund = ₦65,000 − ₦1,500 = ₦63,500." },
    { number: 20, kind: "Theory", prompt: "Explain how the change in the accumulated fund can be used to check the surplus for the year, and state when the check is valid.", answer: "The change in the accumulated fund is the closing accumulated fund less the opening accumulated fund. When no capital items are bought, sold or given, this change equals the surplus for the year, so the surplus can be checked against the income and expenditure. The check is not valid if capital items were bought, sold or given during the year." },
  ] as PracticeQuestion[],
};
