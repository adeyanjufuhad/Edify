import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondFinancialAccountingWeek11: Lesson = {
  id: "ss1-second-financial-accounting-week-11",
  week: "Week 11",
  title: "Adjustments to final accounts",
  subtitle: "Adjust for bad debts, provisions on debtors, accrued and prepaid expenses, and tell provisions apart from reserves.",
  source: "Written by Edify for the SS1 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain why adjustments are made before the final accounts are prepared.",
    "Account for a bad debt and a provision for doubtful debts, and show debtors on the balance sheet.",
    "Calculate and account for a provision for discount on debtors.",
    "Adjust for accrued expenses and prepaid expenses, and show them on the balance sheet.",
    "Distinguish between provisions and reserves, and name the two main types of reserve.",
  ],
  sections: [
    {
      heading: "1. Why adjustments are needed",
      paragraphs: [
        "The trial balance shows what has been recorded so far. It may not yet show expenses that belong to the year but have not been paid, expenses that were paid in advance for next year, debts that will not be collected, or losses that can be estimated. Adjustments bring these items into the correct year, so that the profit and the balance sheet are fair. This is the accruals concept at work, and the convention of prudence guides the estimates.",
        "Adjustments are made after the trial balance, and they change the trading account, the profit and loss account and the balance sheet. Each adjustment has two sides, as every entry does, so the accounts still balance.",
      ],
    },
    {
      heading: "2. Bad debts and the provision for doubtful debts",
      paragraphs: [
        "A bad debt is a debt that the business has decided will not be recovered. It is written off by debiting bad debts, which is an expense in the profit and loss account, and crediting debtors. A provision for doubtful debts is an estimate of the debts that may not be paid. It is charged to the profit and loss account and is deducted from debtors on the balance sheet.",
        "Bad debts are written off first. The provision is then worked out on the debtors that remain. In the example, debtors of ₦80,000 include a bad debt of ₦3,000. Debtors become ₦77,000, and a provision of 5 per cent on this, which is ₦3,850, is made.",
      ],
      table: {
        caption: "Debtors shown on the balance sheet (amounts in ₦)",
        head: ["Item", "₦"],
        rows: [
          ["Debtors per trial balance", "80,000"],
          ["Less bad debt written off", "−3,000"],
          ["Debtors after bad debt", "77,000"],
          ["Less provision for doubtful debts (5% of 77,000)", "−3,850"],
          ["Less provision for discount on debtors (2% of 73,150)", "−1,463"],
          ["Net debtors shown on the balance sheet", "71,687"],
        ],
      },
    },
    {
      heading: "3. Provision for discount on debtors",
      paragraphs: [
        "Some customers who owe money will pay early and take a cash discount. The business expects this, so it sets aside a provision for discount on debtors. The provision is a percentage of the debtors left after the bad debts and the provision for doubtful debts are deducted. In the example, the debtors are ₦73,150 after the doubtful debt provision, and a 2 per cent provision gives ₦1,463.",
        "The entry is a debit to the profit and loss account and a credit to the provision for discount on debtors. On the balance sheet the provision is deducted from debtors, as shown in the table in Section 2. Like the other provisions, it reduces the asset to the amount the business expects to collect.",
      ],
    },
    {
      heading: "4. Accrued and prepaid expenses",
      paragraphs: [
        "An accrued expense is an expense that belongs to this year but has not been paid. It is added to the expense in the profit and loss account and shown as a current liability on the balance sheet. A prepaid expense is an expense paid in advance for next year. It is deducted from the expense for this year and shown as a current asset on the balance sheet.",
        "In the example, the trial balance shows rent paid of ₦42,000, but ₦6,000 of it is for next year, so the prepayment is ₦6,000 and the rent for the year is ₦36,000. Electricity paid is ₦44,000, but the December bill of ₦4,000 is unpaid, so the electricity expense is ₦48,000 and the accrued expense of ₦4,000 is a current liability.",
      ],
      points: [
        "Accrued expense: add to the expense; current liability.",
        "Prepaid expense: deduct from the expense; current asset.",
      ],
    },
    {
      heading: "5. Provisions and reserves",
      paragraphs: [
        "Provisions and reserves are often confused, but they are different. A provision is a charge against profit for a loss or debt that is known or estimated. It is an expense and reduces an asset. A reserve is part of the profit that is set aside after the net profit has been found. It strengthens the owner’s capital and is not an expense.",
        "The two main types of reserve are the general reserve, which is set aside for no particular purpose, and the specific reserve, which is set aside for a named purpose, such as replacing equipment in the future. Both are shown as part of capital on the balance sheet, and neither is a liability.",
      ],
      table: {
        caption: "Provisions compared with reserves",
        head: ["Feature", "Provision", "Reserve"],
        rows: [
          ["Purpose", "To cover a known or estimated loss or debt", "To set aside part of the profit for future use"],
          ["Where it appears in the accounts", "Profit and loss account, as an expense", "After net profit, in the appropriation of profit"],
          ["Balance sheet position", "Deducted from the asset it relates to", "Part of capital"],
          ["Is it a liability?", "No, it reduces an asset", "No, it is part of capital"],
        ],
      },
    },
  ],
  hiddenFacts: [
    "A bad debt is written off by debiting bad debts and crediting debtors.",
    "A provision for doubtful debts is charged to profit and loss and deducted from debtors.",
    "A provision for discount on debtors is worked out on the debtors left after the doubtful debt provision.",
    "An accrued expense is added to the expense and shown as a current liability.",
    "A prepayment is deducted from the expense and shown as a current asset.",
    "A provision reduces an asset or is an expense; a reserve is part of capital set aside from profit.",
  ],
  summary:
    "Adjustments bring each item into the year to which it belongs, following the accruals concept and prudence. Bad debts are written off first, and provisions for doubtful debts and for discount on debtors are then worked out on the debtors that remain. Accrued expenses are added to the expense and prepaid expenses are deducted, with the balances shown on the balance sheet as a current liability and a current asset. Provisions are charges against profit that reduce an asset, while reserves are parts of the owner’s capital set aside from profit.",
  quick: {
    intro: "Week 11 revision sheet. Bad debts, provisions, accruals, prepayments and reserves.",
    blocks: [
      {
        heading: "1. Debtors",
        points: [
          "Bad debt: debit bad debts, credit debtors.",
          "Provision for doubtful debts: debit profit and loss, credit the provision.",
          "Provision for discount: worked out on debtors after the doubtful debt provision.",
        ],
        warning: "Write off bad debts first. Work out the provisions on what is left.",
      },
      {
        heading: "2. Accruals and prepayments",
        points: [
          "Accrued expense: add to the expense; current liability.",
          "Prepaid expense: deduct from the expense; current asset.",
        ],
      },
      {
        heading: "3. Provisions and reserves",
        points: [
          "Provision: an expense that reduces an asset.",
          "Reserve: part of profit set aside; part of capital.",
          "General reserve: no particular purpose. Specific reserve: a named purpose.",
        ],
      },
    ],
    likely: [
      { question: "What entry writes off a bad debt?", answer: "Debit bad debts and credit debtors." },
      { question: "How is a provision for doubtful debts charged?", answer: "Debit profit and loss account, credit the provision." },
      { question: "What is an accrued expense?", answer: "An expense that belongs to the year but has not been paid." },
      { question: "What is a prepaid expense?", answer: "An expense paid in advance for next year, shown as a current asset." },
      { question: "Is a provision an expense or part of capital?", answer: "An expense, which reduces an asset." },
      { question: "What is a specific reserve?", answer: "A reserve set aside from profit for a named purpose." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A bad debt is", options: ["a provision for discount on debtors", "a debt paid early for a discount", "a debt written off as unrecoverable", "a prepaid expense"], answer: "C", explanation: "A bad debt is a debt the business has decided it will not collect, so it is written off." },
    { number: 2, kind: "Objective", prompt: "The entry to write off a bad debt is", options: ["debit debtors and credit sales", "debit debtors and credit bad debts", "debit bank and credit debtors", "debit bad debts and credit debtors"], answer: "D", explanation: "Bad debts is an expense, so it is debited. The debtor owes less, so debtors is credited." },
    { number: 3, kind: "Objective", prompt: "A provision for doubtful debts is", options: ["a liability to the bank", "a debt written off as paid", "a reserve of profit for the owner", "an estimate of debts that may not be paid"], answer: "D", explanation: "The provision is an estimate that reduces the value of debtors on the balance sheet." },
    { number: 4, kind: "Objective", prompt: "The entry to create a provision for doubtful debts is", options: ["debit provision for doubtful debts and credit profit and loss", "debit profit and loss account and credit provision for doubtful debts", "debit bank and credit provision for doubtful debts", "debit debtors and credit provision for doubtful debts"], answer: "B", explanation: "The provision is an expense charged to profit and loss, and the provision account is credited." },
    { number: 5, kind: "Objective", prompt: "On the balance sheet, debtors are shown as", options: ["a current liability", "debtors plus the provisions made against them", "debtors less the provisions made against them", "part of the owner’s capital"], answer: "C", explanation: "The provisions reduce debtors to the amount the business expects to collect." },
    { number: 6, kind: "Objective", prompt: "Debtors of ₦77,000 have a provision for doubtful debts of 5 per cent. The provision is", options: ["₦3,500", "₦3,850", "₦38,500", "₦7,700"], answer: "B", explanation: "5% × ₦77,000 = ₦3,850." },
    { number: 7, kind: "Objective", prompt: "Rent of ₦42,000 was paid for the year, and ₦6,000 of it relates to next year. The rent expense for this year is", options: ["₦48,000", "₦42,000", "₦36,000", "₦6,000"], answer: "C", explanation: "₦42,000 − ₦6,000 = ₦36,000. The rest is carried forward as a prepayment." },
    { number: 8, kind: "Objective", prompt: "The ₦6,000 of rent paid in advance for next year is shown on the balance sheet as", options: ["a prepayment, which is a current asset", "an accrual, which is a current liability", "a provision, which is a liability", "a reserve, which is part of capital"], answer: "A", explanation: "The business has paid in advance for a benefit it will receive next year, so this is a current asset." },
    { number: 9, kind: "Objective", prompt: "Electricity of ₦44,000 was paid, and a December bill of ₦4,000 is unpaid. The electricity expense for the year is", options: ["₦48,000", "₦44,000", "₦40,000", "₦4,000"], answer: "A", explanation: "₦44,000 + ₦4,000 = ₦48,000, because the unpaid bill belongs to this year." },
    { number: 10, kind: "Objective", prompt: "The unpaid December electricity bill of ₦4,000 at the year end is", options: ["a bad debt", "a prepayment, which is a current asset", "a reserve", "an accrued expense, which is a current liability"], answer: "D", explanation: "The expense belongs to this year but is still owed, so it is an accrued expense and a current liability." },
    { number: 11, kind: "Objective", prompt: "A provision for discount on debtors of 2 per cent is made on debtors of ₦73,150. The provision is", options: ["₦1,463", "₦1,430", "₦2,000", "₦14,630"], answer: "A", explanation: "2% × ₦73,150 = ₦1,463." },
    { number: 12, kind: "Objective", prompt: "Which of these is a reserve?", options: ["a provision for doubtful debts", "a general reserve set aside from profit", "a prepayment of rent", "an accrued electricity bill"], answer: "B", explanation: "A general reserve is part of profit set aside for no particular purpose. The other items are provisions, assets or liabilities." },
    { number: 13, kind: "Objective", prompt: "A reserve is shown on the balance sheet", options: ["in the capital section", "as a current liability", "as a deduction from debtors", "as a current asset"], answer: "A", explanation: "Reserves are parts of capital that have been set aside from profit, so they appear in the capital section." },
    { number: 14, kind: "Objective", prompt: "A specific reserve is", options: ["an expense of the year", "a provision for a known debt", "profit set aside for a named purpose", "a bank loan"], answer: "C", explanation: "A specific reserve is set aside from profit for a named purpose, such as replacing equipment." },
    { number: 15, kind: "Objective", prompt: "Which of these is charged as an expense in the profit and loss account?", options: ["the owner’s drawings for personal use", "a general reserve set aside from profit", "a specific reserve for a named purpose", "provision for doubtful debts"], answer: "D", explanation: "A provision for doubtful debts is charged against profit, while reserves are set aside after the profit is found." },
    { number: 16, kind: "Theory", prompt: "Explain why adjustments are made to the trial balance before the final accounts are prepared.", answer: "The trial balance does not yet include expenses that are owing, expenses paid in advance, bad debts found at the year end, or estimated losses on debtors. Adjustments bring these items into the year to which they belong, so the profit and the balance sheet are fair. This follows the accruals concept and the convention of prudence." },
    { number: 17, kind: "Theory", prompt: "Distinguish between a provision and a reserve.", answer: "A provision is a charge against profit for a known or estimated loss, such as doubtful debts. It is an expense in the profit and loss account and is deducted from the asset it relates to. A reserve is an amount of profit set aside after net profit is found, to strengthen the business. It is shown as part of capital and is not an expense." },
    { number: 18, kind: "Theory", prompt: "Explain the difference between a general reserve and a specific reserve.", answer: "A general reserve is set aside from profit for no particular purpose, and it adds to the strength of the business. A specific reserve is set aside for a named purpose, such as replacing equipment in the future. Both are parts of the owner’s capital and are not liabilities." },
    { number: 19, kind: "Theory", prompt: "The trial balance shows rent paid of ₦42,000, of which ₦6,000 is for next year. Calculate the rent expense for this year and state the balance sheet entry for the ₦6,000.", answer: "₦42,000 − ₦6,000 = ₦36,000 is the rent expense for this year. The ₦6,000 is a prepayment, shown as a current asset on the balance sheet, because the business has paid in advance for a benefit it will receive next year." },
    { number: 20, kind: "Theory", prompt: "A debtor of ₦3,000 cannot pay. Show the entries to write off the debt, and explain how the balance sheet changes.", answer: "Debit the bad debts account with ₦3,000 and credit the debtor’s account with ₦3,000. The bad debts account is then transferred to the profit and loss account, so the expense is charged to this year. On the balance sheet, debtors fall by ₦3,000, so the asset is reduced to the amount expected to be collected." },
  ] as PracticeQuestion[],
};
