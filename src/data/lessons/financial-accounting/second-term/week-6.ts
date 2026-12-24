import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondFinancialAccountingWeek6: Lesson = {
  id: "ss1-second-financial-accounting-week-6",
  week: "Week 06",
  title: "Accounting concepts and conventions",
  subtitle: "Learn the basic rules that guide how a business records transactions, and apply them to short cases.",
  source: "Written by Edify for the SS1 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define an accounting concept and an accounting convention, and say how they differ.",
    "Name the main accounting concepts and explain each one with an example.",
    "Name the main accounting conventions and explain how each one guides judgement.",
    "Apply a concept or convention to a short business case and state the correct treatment.",
    "Explain why these rules make the accounts of different periods comparable and reliable.",
  ],
  sections: [
    {
      heading: "1. Concepts and conventions",
      paragraphs: [
        "Accounting concepts are the basic assumptions on which all accounts are built. They tell the accountant what to record and how to see a transaction. Accounting conventions are generally accepted customs and practices. They guide the accountant where there is room for judgement, such as how much detail to show or whether a small item should be treated as an expense. Together they make accounts understandable and comparable.",
        "The concepts and conventions in this lesson are set out in plain words. You should learn the name of each one, its meaning and one example.",
      ],
    },
    {
      heading: "2. The main accounting concepts",
      paragraphs: [
        "The table lists the main concepts. Read the meaning first, then the example, and try to think of a second example from your own surroundings.",
      ],
      table: {
        caption: "Accounting concepts, their meaning and an example",
        head: ["Concept", "Meaning", "Example"],
        rows: [
          ["Business entity", "The business is separate from its owner", "Mrs Bello’s private school fees paid from shop cash are drawings, not an expense of the shop"],
          ["Money measurement", "Only items that can be stated in naira are recorded", "The good health of a staff member is not recorded as an asset"],
          ["Going concern", "The business is assumed to continue operating", "Equipment is not valued at scrap price, because the shop is expected to keep trading"],
          ["Historical cost", "Assets are recorded at the price originally paid", "A generator bought for ₦250,000 is recorded at ₦250,000"],
          ["Dual aspect", "Every transaction has two effects, a debit and a credit of equal amount", "Buying stock for ₦20,000 cash increases stock and reduces cash by ₦20,000"],
          ["Accrual (matching)", "Income and expenses are recorded in the period they belong to, not when cash moves", "December’s electricity bill, paid in January, is an expense of December"],
          ["Realisation", "A sale is recognised when the goods are sold, not when an order is placed", "An order taken in March for goods delivered in April is a sale in April"],
          ["Periodicity", "Accounts are prepared for a fixed period, such as one year", "Final accounts are prepared for the year ended 31 December"],
        ],
      },
    },
    {
      heading: "3. The main accounting conventions",
      paragraphs: [
        "Conventions are the practical rules that the accountant applies when a judgement is needed. Four are important at this level. Consistency means the business uses the same method from one period to the next, so that the results of different years can be compared. Materiality means that a small item can be treated in a simple way if it does not change a reader’s decision. For example, a ₦300 stapler is written off as an expense in full.",
        "Conservatism, also called prudence, means that losses are recognised as soon as they are expected, but profits are not anticipated until they are earned. So stock is valued at the lower of its cost and the amount it can be sold for. Full disclosure means that all important information is shown in the accounts or in notes to them, so that a reader is not misled.",
      ],
    },
    {
      heading: "4. Applying concepts to a case",
      paragraphs: [
        "Consider Mrs Bello’s shop. In March she takes ₦50,000 from the till for her family’s needs. Under the business entity concept this is drawings, which reduces her capital, and it is not a business expense. In the same month a customer places an order for goods that will be delivered in April. Under the realisation concept the sale is recorded only in April, when the goods are delivered.",
        "Finally, the shop used ₦45,000 of generator fuel in December and paid for it in January. Under the accrual concept the expense belongs to the year in which it was used, so the accountant records it in that year, not when the cash was paid.",
      ],
    },
    {
      heading: "5. Why these rules matter",
      paragraphs: [
        "The concepts and conventions make accounts reliable. A reader who knows the rules can understand the profit and the balance sheet without being told how each figure was produced. Consistency allows the reader to compare one year with the next, and conservatism stops the owner from overstating the value of the business.",
        "When an accountant departs from a convention, the change should be disclosed and explained. Otherwise the figures may look better than they are, and the owner, a bank or a tax officer could be misled.",
      ],
    },
  ],
  hiddenFacts: [
    "The business entity concept keeps the owner’s private payments out of the business expenses.",
    "Money measurement: only items that can be given a value in naira are recorded.",
    "Accrual records income and expenses in the period they belong to, not when cash moves.",
    "Realisation: a sale is recognised when goods are sold, not when the order is placed.",
    "Conservatism: anticipate losses, but never anticipate profits.",
    "Consistency and full disclosure keep accounts comparable from year to year and open to the reader.",
  ],
  summary:
    "Accounting concepts are the basic assumptions behind every record, such as business entity, going concern, historical cost, accrual and realisation. Conventions are the practical rules for judgement, such as consistency, materiality, conservatism and full disclosure. Applying them correctly means owner’s payments are drawings, expenses are placed in the year they belong to, and profits are not recognised early. Together they make the accounts reliable and comparable.",
  quick: {
    intro: "Week 6 revision sheet. Concepts, conventions and how to apply them.",
    blocks: [
      {
        heading: "1. Concepts",
        points: [
          "Business entity, money measurement, going concern and historical cost.",
          "Dual aspect, accrual, realisation and periodicity.",
        ],
      },
      {
        heading: "2. Conventions",
        points: [
          "Consistency: the same method from one period to the next.",
          "Materiality: small items may be treated simply.",
          "Conservatism: anticipate losses, not profits. Full disclosure: show important information.",
        ],
        warning: "Conservatism does not mean understating the business for its own sake. It means not overstating profit or assets.",
      },
      {
        heading: "3. Applying them",
        points: [
          "The owner’s private payments are drawings.",
          "An expense is recorded in the year it was used, not the year it was paid.",
        ],
      },
    ],
    likely: [
      { question: "What does the business entity concept say?", answer: "The business is separate from its owner." },
      { question: "What does the going concern concept assume?", answer: "The business will continue to operate." },
      { question: "What is the accrual concept?", answer: "Income and expenses are recorded in the period they belong to." },
      { question: "What does conservatism require?", answer: "Anticipate losses, but not profits." },
      { question: "What is materiality?", answer: "Small items may be treated in a simple way if they do not affect a reader’s decision." },
      { question: "What is full disclosure?", answer: "Showing all important information in the accounts or the notes." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which concept says that the business is separate from its owner?", options: ["historical cost", "going concern", "business entity", "accrual"], answer: "C", explanation: "The business entity concept treats the business as a separate unit from its owner." },
    { number: 2, kind: "Objective", prompt: "The concept that only items that can be measured in naira are recorded is", options: ["dual aspect", "money measurement", "realisation", "periodicity"], answer: "B", explanation: "Money measurement limits the accounts to items that have a naira value." },
    { number: 3, kind: "Objective", prompt: "The assumption that a business will continue to operate for the foreseeable future is", options: ["going concern", "materiality", "consistency", "money measurement"], answer: "A", explanation: "Under the going concern concept, assets are not valued as if the business were about to close." },
    { number: 4, kind: "Objective", prompt: "Under the historical cost concept, an asset is recorded at", options: ["nil", "its market value on the day of sale", "the owner’s own estimate of its worth", "the price originally paid for it"], answer: "D", explanation: "Historical cost means the asset is recorded at the cost of acquiring it." },
    { number: 5, kind: "Objective", prompt: "The concept that every transaction has two effects, a debit and a credit of equal amount, is the", options: ["periodicity concept", "business entity concept", "dual aspect concept", "realisation concept"], answer: "C", explanation: "The dual aspect concept is the basis of double entry: each transaction affects two accounts equally." },
    { number: 6, kind: "Objective", prompt: "Electricity used in December but paid in January is recorded as an expense of December. This applies the", options: ["money measurement concept", "accrual concept", "going concern concept", "consistency convention"], answer: "B", explanation: "The accrual concept records expenses in the period in which they are incurred, not when cash is paid." },
    { number: 7, kind: "Objective", prompt: "A profit on a sale is recognised when the goods are sold, not when the order is placed. This follows the", options: ["realisation concept", "historical cost concept", "business entity concept", "dual aspect concept"], answer: "A", explanation: "Under the realisation concept, income is recognised when the sale takes place." },
    { number: 8, kind: "Objective", prompt: "Accounts are prepared for a fixed period, such as one year. This follows the", options: ["materiality convention", "realisation concept", "periodicity concept", "conservatism convention"], answer: "C", explanation: "The periodicity concept divides the life of the business into accounting periods." },
    { number: 9, kind: "Objective", prompt: "Using the same method of valuing stock from one year to the next applies the convention of", options: ["full disclosure", "materiality", "conservatism", "consistency"], answer: "D", explanation: "Consistency means the same method is used each period, so the results can be compared." },
    { number: 10, kind: "Objective", prompt: "A ₦300 stapler that will last several years is written off as an expense in full. This applies the convention of", options: ["materiality", "conservatism", "full disclosure", "historical cost"], answer: "A", explanation: "The amount is too small to affect a reader’s decision, so it is treated simply under materiality." },
    { number: 11, kind: "Objective", prompt: "Valuing closing stock at the lower of its cost and the amount it can be sold for applies the convention of", options: ["materiality", "conservatism", "consistency", "full disclosure"], answer: "B", explanation: "Conservatism avoids overstating stock and profit, so the lower value is used." },
    { number: 12, kind: "Objective", prompt: "Showing important facts in the notes to the accounts applies the convention of", options: ["periodicity", "materiality", "consistency", "full disclosure"], answer: "D", explanation: "Full disclosure requires all important information to be shown so that the reader is not misled." },
    { number: 13, kind: "Objective", prompt: "The owner pays her children’s school fees from the business bank account. Under the business entity concept, this is recorded as", options: ["a purchase of stock", "an expense of the business", "drawings", "a loan to the business"], answer: "C", explanation: "The payment is for the owner’s private use, so it is drawings and reduces her capital." },
    { number: 14, kind: "Objective", prompt: "Which of these is the best example of money measurement?", options: ["the skill of the staff recorded as an asset", "the reputation of the owner recorded as an asset", "a building bought for ₦5,000,000 recorded at that naira amount", "the owner’s plans for expansion recorded as a liability"], answer: "C", explanation: "The building has a naira value, so it can be recorded. The other items cannot be measured in naira in a reliable way." },
    { number: 15, kind: "Objective", prompt: "Conservatism means that a business should", options: ["anticipate profits but not losses", "anticipate losses but not anticipate profits", "anticipate both profits and losses", "anticipate neither profits nor losses"], answer: "B", explanation: "Losses are recognised as soon as they are expected, while profits are recognised only when they are earned." },
    { number: 16, kind: "Theory", prompt: "Explain the business entity concept and give an example from a Nigerian shop.", answer: "The business entity concept treats the business as separate from its owner. Only transactions of the business are recorded in its books. For example, when Mrs Bello pays her son’s school fees from the shop cash, the payment is drawings, not an expense of the shop." },
    { number: 17, kind: "Theory", prompt: "Explain the accrual concept and show how it applies to electricity used in December and paid in January.", answer: "The accrual concept records income and expenses in the period in which they are earned or incurred, not when cash is paid or received. Electricity used in December is therefore an expense of December, even though the bill is paid in January. It is recorded in December as an accrued expense." },
    { number: 18, kind: "Theory", prompt: "Explain why stock is valued at the lower of its cost and its selling value, and name the convention involved.", answer: "This applies the convention of conservatism. Losses should be recognised as soon as they are expected, but profits should not be anticipated. If the stock can only be sold for less than it cost, the lower value is used, so that the stock and the profit are not overstated." },
    { number: 19, kind: "Theory", prompt: "Describe the consistency convention and state why it matters when two years of accounts are compared.", answer: "Consistency means that a business uses the same accounting methods and policies from one period to the next. If methods change, profits of different years cannot be compared fairly. Where a change is unavoidable, it should be disclosed and explained." },
    { number: 20, kind: "Theory", prompt: "Explain the materiality convention and give an example of how it affects the recording of a small item.", answer: "Materiality means that items too small to affect a reader’s decision may be treated in a simple way. For example, a ₦300 stapler is recorded as an expense in full, even though it could be used for several years, because the amount is not material to the accounts." },
  ] as PracticeQuestion[],
};
