import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondFinancialAccountingWeek5: Lesson = {
  id: "ss1-second-financial-accounting-week-5",
  week: "Week 05",
  title: "The trial balance",
  subtitle: "Define a trial balance, place each ledger balance on the correct side, extract one, and see what it cannot reveal.",
  source: "Written by Edify for the SS1 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a trial balance and state its purpose.",
    "State the rule for placing each type of ledger balance on the debit or credit side.",
    "Extract a trial balance from a list of ledger balances and check that both columns agree.",
    "Explain the errors that a trial balance does not reveal, and what to do when it does not agree.",
  ],
  sections: [
    {
      heading: "1. Meaning and purpose",
      paragraphs: [
        "A trial balance is a list of the balances of all the ledger accounts on one date. The balances are written in two columns: a debit column and a credit column. Every transaction was recorded twice, once as a debit and once as a credit. So when all the balances are listed correctly, the total of the debit column must equal the total of the credit column.",
        "The trial balance is prepared before the final accounts. It is a check on the arithmetic of the ledger. If the two totals do not agree, there is an error somewhere, and the final accounts must not be prepared until it is found. If the totals do agree, it is good evidence that the books are in order, but it is not proof, as Section 4 explains.",
      ],
    },
    {
      heading: "2. The rule for each balance",
      paragraphs: [
        "Each ledger balance is placed on the side that matches its nature. Assets and expenses are debits. Liabilities, capital and income are credits. Purchases is a debit, because it is a cost of goods bought. Sales returns is a debit, because goods sent back by customers reduce sales. Purchases returns is a credit, because goods sent back to suppliers reduce the cost of purchases. Drawings is a debit, because it reduces the owner’s capital.",
      ],
      table: {
        caption: "Which side each type of ledger balance goes on",
        head: ["Type of account", "Examples", "Balance on"],
        rows: [
          ["Assets", "Premises, equipment, motor van, debtors, bank, cash", "Debit"],
          ["Expenses", "Rent, wages, electricity, discount allowed", "Debit"],
          ["Purchases and sales returns", "Purchases, sales returns", "Debit"],
          ["Drawings", "Cash or goods taken by the owner", "Debit"],
          ["Liabilities", "Creditors, bank overdraft, loans", "Credit"],
          ["Capital", "The owner’s capital", "Credit"],
          ["Income", "Sales, discount received", "Credit"],
          ["Purchases returns", "Goods returned to suppliers", "Credit"],
        ],
      },
    },
    {
      heading: "3. Extracting a trial balance",
      paragraphs: [
        "To extract a trial balance, take the balance of each ledger account and enter it on the correct side. Do not add a balance to the wrong column because it looks similar to another balance. Once all the balances are entered, total each column. The example below is the trial balance of Mr Okon’s shop as at 31 December. Read each row and check the totals yourself.",
      ],
      table: {
        caption: "Trial balance of Mr Okon’s shop as at 31 December (amounts in ₦)",
        head: ["Account", "Debit (₦)", "Credit (₦)"],
        rows: [
          ["Capital", "", "300,000"],
          ["Premises", "150,000", ""],
          ["Motor van", "78,600", ""],
          ["Equipment", "60,000", ""],
          ["Debtors", "42,000", ""],
          ["Creditors", "", "35,000"],
          ["Sales", "", "220,000"],
          ["Purchases", "140,000", ""],
          ["Sales returns", "4,000", ""],
          ["Purchases returns", "", "3,000"],
          ["Rent", "18,000", ""],
          ["Wages", "22,000", ""],
          ["Discount allowed", "1,200", ""],
          ["Discount received", "", "800"],
          ["Bank", "25,000", ""],
          ["Cash", "3,000", ""],
          ["Drawings", "15,000", ""],
          ["Total", "558,800", "558,800"],
        ],
      },
    },
    {
      heading: "4. What a trial balance cannot reveal",
      paragraphs: [
        "A trial balance that agrees can still hide errors. Some errors leave both columns equal. An error of omission is a transaction that was not recorded at all. An error of principle is a transaction posted to the wrong type of account, such as the purchase of a van debited to purchases. An error of commission is a correct amount posted to the wrong person’s account of the same type. A compensating error is two errors of equal size that cancel each other out.",
        "A trial balance that does not agree shows that an error exists. Common causes are a single entry with no matching second entry, a wrong addition, or a balance copied into the wrong column.",
      ],
      points: [
        "Errors that leave the trial balance in agreement: omission, principle, commission, compensating errors.",
        "Errors that the trial balance will show: a one-sided entry, a wrong total, a balance in the wrong column.",
      ],
    },
    {
      heading: "5. When the trial balance does not agree",
      paragraphs: [
        "If the debit total is larger than the credit total, the business opens a suspense account and places a credit in it for the difference. This makes the trial balance agree for the time being. The error is then searched for in the ledger and the books, corrected, and the suspense account is cleared. The final accounts are prepared only after the trial balance agrees for the right reasons.",
        "Once the trial balance agrees, its balances are the starting point for the trading account, the profit and loss account and the balance sheet. Sales, purchases and expenses are taken into the accounts, and assets and liabilities are taken into the balance sheet.",
      ],
    },
  ],
  hiddenFacts: [
    "Assets, expenses, drawings and purchases are usually debit balances.",
    "Capital, liabilities, sales and other income are usually credit balances.",
    "Sales returns is a debit balance, and purchases returns is a credit balance.",
    "A trial balance that agrees does not prove that the books are free of errors.",
    "A suspense account holds the difference until the error is found and corrected.",
    "An error of omission and an error of principle both leave the two columns in agreement.",
  ],
  summary:
    "A trial balance lists every ledger balance in a debit column and a credit column, and its totals should agree because each transaction was recorded twice. Assets, expenses, drawings, purchases and sales returns are debits, while liabilities, capital, income and purchases returns are credits. Errors such as omission, principle, commission and compensating errors leave the totals equal, so agreement is not proof. A difference is placed in a suspense account until the error is found.",
  quick: {
    intro: "Week 5 revision sheet. Meaning, the rule for each balance, extraction and errors.",
    blocks: [
      {
        heading: "1. Meaning",
        points: [
          "A list of ledger balances on one date, in a debit and a credit column.",
          "Its totals should agree, because each transaction was entered twice.",
        ],
      },
      {
        heading: "2. Sides",
        points: [
          "Debit: assets, expenses, drawings, purchases, sales returns.",
          "Credit: liabilities, capital, sales, discount received, purchases returns.",
        ],
        warning: "Sales returns is a debit. Purchases returns is a credit.",
      },
      {
        heading: "3. Errors",
        points: [
          "Agreement does not prove the books are correct.",
          "Omission, principle, commission and compensating errors leave the totals equal.",
          "A difference goes to a suspense account until the error is found.",
        ],
      },
    ],
    likely: [
      { question: "What is a trial balance?", answer: "A list of all ledger balances in a debit and a credit column, on one date." },
      { question: "On which side does drawings go?", answer: "The debit side." },
      { question: "On which side does purchases returns go?", answer: "The credit side." },
      { question: "Does an agreeing trial balance prove the books are correct?", answer: "No. Some errors leave the totals equal." },
      { question: "What is a suspense account?", answer: "A temporary account that holds the difference until the error is found." },
      { question: "What is an error of principle?", answer: "A transaction posted to the wrong type of account." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A trial balance is", options: ["the final balance sheet itself", "a list of cash receipts only", "a list of ledger balances in a debit column and a credit column", "a list of discount allowed only"], answer: "C", explanation: "A trial balance lists the balances of all the ledger accounts on one date, in two columns." },
    { number: 2, kind: "Objective", prompt: "Which group of accounts usually has debit balances?", options: ["assets and expenses", "liabilities and capital", "sales and discount received", "creditors and bank overdraft"], answer: "A", explanation: "Assets and expenses are debit balances, while liabilities, capital and income are credit balances." },
    { number: 3, kind: "Objective", prompt: "The balance on a creditor’s account is placed on which side of the trial balance?", options: ["the discount side", "the debit side", "either side, as the clerk wishes", "the credit side"], answer: "D", explanation: "A creditor is a liability, and liabilities are credit balances." },
    { number: 4, kind: "Objective", prompt: "The balance on sales returns is placed on which side of the trial balance?", options: ["the credit side", "the debit side", "both sides", "it is not included"], answer: "B", explanation: "Sales returns reduces sales, so it is a debit balance." },
    { number: 5, kind: "Objective", prompt: "The balance on purchases returns is placed on which side of the trial balance?", options: ["the credit side", "the debit side", "the discount column", "neither side"], answer: "A", explanation: "Purchases returns reduces the cost of purchases, so it is a credit balance." },
    { number: 6, kind: "Objective", prompt: "Drawings, the cash taken out by the owner, is shown on which side of the trial balance?", options: ["the debit side", "the credit side", "as a liability", "as income"], answer: "A", explanation: "Drawings reduce the owner’s capital, so the balance is a debit." },
    { number: 7, kind: "Objective", prompt: "A trial balance agrees when", options: ["the bank balance equals the cash balance", "the total of the debit column equals the total of the credit column", "the sales equal the purchases", "the capital is nil"], answer: "B", explanation: "Each transaction was entered twice, so the debit and credit totals of the balances must be equal." },
    { number: 8, kind: "Objective", prompt: "The main purpose of a trial balance is to", options: ["calculate the depreciation charge", "record the owner’s personal bills", "pay the suppliers", "check the arithmetic of the double entry"], answer: "D", explanation: "The trial balance checks that the double entry has been recorded and added up correctly." },
    { number: 9, kind: "Objective", prompt: "Which of these balances is shown on the credit side of a trial balance?", options: ["drawings", "premises", "rent paid", "capital"], answer: "D", explanation: "Capital is the owner’s stake in the business, which is a credit balance." },
    { number: 10, kind: "Objective", prompt: "The balance on discount allowed is placed on which side of the trial balance?", options: ["neither side", "the credit side", "the debit side", "both sides"], answer: "C", explanation: "Discount allowed is an expense, so its balance is a debit." },
    { number: 11, kind: "Objective", prompt: "A trial balance has a debit total of ₦558,800 and a credit total of ₦558,800. What does this show?", options: ["the books are certainly correct", "the arithmetic agrees, errors may remain", "the business has made a profit", "the capital is ₦558,800"], answer: "B", explanation: "Agreement shows the arithmetic is consistent, but errors such as omission or principle would still leave the totals equal." },
    { number: 12, kind: "Objective", prompt: "The purchase of a van by cheque was wrongly debited to the purchases account. This is called an error of", options: ["compensation", "omission", "principle", "commission"], answer: "C", explanation: "The van belongs to a different type of account, so the entry is an error of principle." },
    { number: 13, kind: "Objective", prompt: "A transaction that was not entered in the books at all is an error of", options: ["omission", "commission", "principle", "compensation"], answer: "A", explanation: "Omission means the transaction was left out completely, so the trial balance still agrees." },
    { number: 14, kind: "Objective", prompt: "When two separate errors of equal size cancel each other out, the errors are called", options: ["one-sided errors", "errors of omission", "errors of principle", "compensating errors"], answer: "D", explanation: "Compensating errors offset each other, so the trial balance still agrees." },
    { number: 15, kind: "Objective", prompt: "When a trial balance does not agree, the difference is placed temporarily in an account called", options: ["a drawings account", "a suspense account", "a capital account", "a contra account"], answer: "B", explanation: "The suspense account holds the difference until the error is found and corrected." },
    { number: 16, kind: "Theory", prompt: "Explain why a trial balance is prepared before the final accounts.", answer: "A trial balance lists all the ledger balances in a debit column and a credit column. Each transaction was recorded twice, so the totals should agree. Checking this agreement confirms the arithmetic of the ledger before the trading account, profit and loss account and balance sheet are prepared." },
    { number: 17, kind: "Theory", prompt: "State three types of error that a trial balance will not reveal, and give an example of each.", answer: "Omission: a transaction is not recorded at all, so the totals still agree. Error of principle: a van bought is debited to purchases, which is the wrong type of account. Compensating error: a ₦500 overcharge to one account is cancelled by a ₦500 undercharge to another, so the totals still agree." },
    { number: 18, kind: "Theory", prompt: "The debit items in a trial balance are premises ₦150,000, equipment ₦60,000, debtors ₦42,000, bank ₦25,000 and cash ₦3,000. Calculate the total of the debit items.", answer: "₦150,000 + ₦60,000 + ₦42,000 + ₦25,000 + ₦3,000 = ₦280,000. This is the total of the debit items only. The credit items must be totalled separately before the two columns are compared." },
    { number: 19, kind: "Theory", prompt: "Explain why purchases is placed on the debit side of a trial balance, while sales is placed on the credit side.", answer: "Purchases is a cost of buying goods for resale, and costs and expenses are debits. Sales is income from selling goods, and income is a credit. A trial balance follows these rules: assets and expenses are debits, while liabilities, capital and income are credits." },
    { number: 20, kind: "Theory", prompt: "A trial balance has a debit total that is ₦5,000 more than its credit total. Explain what the business should do.", answer: "The business opens a suspense account and places a credit of ₦5,000 in it, so that the trial balance agrees for now. It then searches the ledger for the error, such as a one-sided entry or a wrong addition, corrects it, and clears the suspense account." },
  ] as PracticeQuestion[],
};
