import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondFinancialAccountingWeek7: Lesson = {
  id: "ss1-second-financial-accounting-week-7",
  week: "Week 07",
  title: "Mid-term review",
  subtitle: "A recap of weeks 1 to 6: the cash book, the petty cash book, posting to the ledger, the trial balance and the accounting concepts.",
  source: "Written by Edify for the SS1 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Post discount, contra entries and a dishonoured cheque into a three-column cash book, and balance it.",
    "Work out the reimbursement needed to restore an imprest.",
    "Post the day books and the returns books to the ledger.",
    "Extract a trial balance and explain which errors it cannot reveal.",
    "Apply the accounting concepts and conventions to a short case.",
  ],
  sections: [
    {
      heading: "1. The cash book in one example",
      paragraphs: [
        "Chinedu’s store began the month with cash of ₦9,000 and bank of ₦40,000. Ola owed ₦25,000 at the start of the month and paid ₦24,000 by cheque in full settlement, so discount allowed of ₦1,000 is on the debit side. Femi was owed ₦6,400 at the start and was paid ₦6,000 in cash in full settlement, so discount received of ₦400 is on the credit side. Cash of ₦15,000 was withdrawn from the bank, a contra entry marked C on both sides. Rent of ₦12,000 was paid by cheque.",
        "The table shows the completed cash book. Both cash and bank columns total the same on each side, once the balances are carried down. Check each total with your own pencil before you rely on it.",
      ],
      table: {
        caption: "Three-column cash book of Chinedu’s store for the month (amounts in ₦)",
        head: ["Side", "Details", "Folio", "Discount", "Cash", "Bank"],
        rows: [
          ["Dr", "Balance b/d", "", "", "9,000", "40,000"],
          ["Dr", "Cash sales", "", "", "18,000", ""],
          ["Dr", "Ola, cheque in full settlement of 25,000", "", "1,000", "", "24,000"],
          ["Dr", "Cash withdrawn from bank", "C", "", "15,000", ""],
          ["Dr", "Total", "", "1,000", "42,000", "64,000"],
          ["Cr", "Femi, cash in full settlement of 6,400", "", "400", "6,000", ""],
          ["Cr", "Rent paid by cheque", "", "", "", "12,000"],
          ["Cr", "Cash withdrawn from bank", "C", "", "", "15,000"],
          ["Cr", "Balance c/d", "", "", "36,000", "37,000"],
          ["Cr", "Total", "", "400", "42,000", "64,000"],
        ],
      },
    },
    {
      heading: "2. Petty cash and the imprest",
      paragraphs: [
        "A petty cashier is given a fixed sum, the imprest, at the start of the period. Payments are made from it and each one is supported by a voucher. At the end of the period the amount spent is reimbursed, which restores the imprest to its fixed amount. If the imprest is ₦8,000 and ₦5,300 has been spent, the reimbursement is ₦5,300, and the balance of ₦2,700 plus ₦5,300 makes ₦8,000 again.",
        "The reimbursement is entered on the credit side of the main cash book and on the receipts side of the petty cash book. It is not a contra entry, because the petty cash book is a separate book, so no C is written. The analysis columns of the petty cash book must total the payments, excluding the balance c/d.",
      ],
    },
    {
      heading: "3. Day books and the ledger",
      paragraphs: [
        "Credit sales go first into the sales day book. For Chinedu’s store, the month’s sales day book shows Ola ₦30,000 and Ngozi ₦22,000, a total of ₦52,000. Each customer is debited separately in the ledger, and the total of ₦52,000 is credited to the sales account. Goods returned by a customer are recorded in the returns inward book. If Ola returns goods worth ₦3,000, her account is credited with ₦3,000 and the sales returns account is debited with ₦3,000.",
        "Each day book is therefore posted in two ways: the individual accounts one at a time, and the total to the account that holds all the sales, purchases or returns. The cash and bank accounts are not posted again from the cash book, because the cash book holds them.",
      ],
    },
    {
      heading: "4. The trial balance",
      paragraphs: [
        "A trial balance lists the balance of every ledger account in a debit column and a credit column. The table is the trial balance of Chinedu’s store after the month’s entries. Debtors of ₦49,000 are Ola ₦27,000 (₦25,000 owed at the start, plus ₦30,000 sales, less ₦3,000 returned, less the ₦25,000 she settled) and Ngozi ₦22,000. Femi’s opening debt of ₦6,400 was cleared in the cash book, so it does not appear. The purchases of ₦46,000 were on credit and are still unpaid, so they are shown as creditors. The debit total and the credit total are both ₦219,000. Assets, expenses and drawings are debits. Capital, liabilities and income are credits.",
        "Agreement does not prove the books are right. An omission, an error of principle, an error of commission or a pair of compensating errors all leave the totals equal. If the totals do not agree, the difference is placed in a suspense account while the error is found.",
      ],
      table: {
        caption: "Trial balance of Chinedu’s store at the end of the month (amounts in ₦)",
        head: ["Account", "Debit (₦)", "Credit (₦)"],
        rows: [
          ["Capital", "", "102,600"],
          ["Creditors", "", "46,000"],
          ["Sales", "", "70,000"],
          ["Discount received", "", "400"],
          ["Equipment", "35,000", ""],
          ["Debtors", "49,000", ""],
          ["Purchases", "46,000", ""],
          ["Sales returns", "3,000", ""],
          ["Rent", "12,000", ""],
          ["Discount allowed", "1,000", ""],
          ["Cash", "36,000", ""],
          ["Bank", "37,000", ""],
          ["Total", "219,000", "219,000"],
        ],
      },
    },
    {
      heading: "5. Concepts and conventions in brief",
      paragraphs: [
        "The accounting concepts and conventions explain the reasons behind each treatment. Use this list to check a case quickly, then state the rule in your answer.",
      ],
      points: [
        "Business entity: the owner’s private payments are drawings, not expenses of the store.",
        "Accrual and realisation: expenses are recorded in the year used, and a sale is recorded when the goods are sold.",
        "Conservatism: anticipate losses, not profits. Stock is valued at the lower of cost and selling value.",
        "Materiality and consistency: small items may be treated simply, and the same method is used from year to year.",
        "Full disclosure: important information is shown in the accounts or in notes.",
      ],
    },
  ],
  hiddenFacts: [
    "Cash withdrawn from the bank and cash paid into the bank are contra entries, marked C on both sides.",
    "A dishonoured cheque is reversed by a credit in the bank column, and the customer is debited again.",
    "The reimbursement equals the amount spent, so the imprest is restored.",
    "Each customer in the sales day book is debited separately, and the total is credited to sales.",
    "An agreeing trial balance does not prove that the books are free of errors.",
    "The owner’s private payments are drawings, not business expenses.",
  ],
  summary:
    "Weeks 1 to 6 come together in the cash book, the petty cash book, the day books and the trial balance. Discount allowed goes on the debit side and discount received on the credit side, and contra entries are marked C on both sides. Each day book is posted to the ledger, with individual accounts posted one at a time and totals posted to the sales or purchases accounts. The trial balance checks the arithmetic, but it cannot reveal every error, and the concepts and conventions guide the treatment of each item.",
  quick: {
    intro: "Mid-term review sheet. Weeks 1 to 6 in six points.",
    blocks: [
      {
        heading: "1. Cash book",
        points: [
          "Receipts on the debit side; payments on the credit side.",
          "Discount allowed on the debit side; discount received on the credit side.",
          "Contra entries are marked C on both sides.",
        ],
        warning: "Balance c/d goes on the side with the smaller total.",
      },
      {
        heading: "2. Petty cash",
        points: [
          "Imprest: the fixed sum. Reimbursement: the amount spent.",
          "Analysis columns total the payments, excluding Balance c/d.",
        ],
      },
      {
        heading: "3. Ledger and trial balance",
        points: [
          "Sales day book: each customer debited; total credited to sales.",
          "Trial balance: assets, expenses and drawings are debits; capital, liabilities and income are credits.",
          "A trial balance that agrees can still contain errors.",
        ],
      },
    ],
    likely: [
      { question: "On which side is discount allowed in the cash book?", answer: "The debit side." },
      { question: "How is a contra entry marked?", answer: "C, on both sides of the cash book." },
      { question: "What is the reimbursement?", answer: "The amount spent from the imprest, which restores the fixed sum." },
      { question: "How is the total of the sales day book posted?", answer: "As a credit to the sales account." },
      { question: "Which error leaves the trial balance in agreement?", answer: "An omission, a compensating error or an error of principle." },
      { question: "What is the business entity concept?", answer: "The business is separate from its owner." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The cash column of Chinedu’s store has a debit total of ₦42,000 and a credit total of ₦6,000 before the balance is entered. What is the balance?", options: ["₦48,000 debit", "₦36,000 debit", "₦6,000 credit", "₦42,000 credit"], answer: "B", explanation: "₦42,000 − ₦6,000 = ₦36,000. The debit side is larger, so the balance is a debit of ₦36,000." },
    { number: 2, kind: "Objective", prompt: "Femi was paid ₦6,000 in cash, and a discount of ₦400 was received for paying early. Which ledger entry is made for the ₦400?", options: ["credit the discount allowed account with ₦400", "debit the discount received account with ₦400", "credit the discount received account with ₦400", "debit the sales account with ₦400"], answer: "C", explanation: "Discount received is income, so the discount received account is credited with ₦400." },
    { number: 3, kind: "Objective", prompt: "The cash withdrawn from the bank of ₦15,000 is recorded as", options: ["a credit of ₦15,000 in bank and a debit in discount", "a debit of ₦15,000 in bank and a credit of ₦15,000 in cash, both marked C", "a debit of ₦15,000 in cash only", "a debit of ₦15,000 in cash and a credit of ₦15,000 in bank, both marked C"], answer: "D", explanation: "Money moves from the bank into the cash, so cash is debited and bank is credited, and both entries are marked C." },
    { number: 4, kind: "Objective", prompt: "A cheque of ₦24,000 from Ola is dishonoured after being paid into the bank. The entries are", options: ["a credit in the bank column and a debit to Ola’s account again", "a debit in the bank column and a credit to Ola’s account", "a credit in the discount column only", "a debit to the sales account"], answer: "A", explanation: "The earlier bank debit is reversed by a bank credit, and Ola again owes the money, so her account is debited." },
    { number: 5, kind: "Objective", prompt: "An imprest of ₦8,000 is given and ₦5,300 is spent in the period. How much is reimbursed?", options: ["₦5,300", "₦2,700", "₦8,000", "₦13,300"], answer: "A", explanation: "The reimbursement equals the amount spent: ₦2,700 + ₦5,300 = ₦8,000, so the imprest is restored." },
    { number: 6, kind: "Objective", prompt: "The sales day book for the month totals ₦52,000. In the ledger, this total is", options: ["a debit of ₦52,000 in the discount allowed account", "a debit of ₦52,000 in the sales account", "a credit of ₦52,000 in the purchases account", "a credit of ₦52,000 in the sales account"], answer: "D", explanation: "The total of the sales day book is credited to the sales account, because sales are income." },
    { number: 7, kind: "Objective", prompt: "A customer returns goods worth ₦3,000 that were sold on credit. The ledger entries are", options: ["credit the customer’s account and debit sales returns, ₦3,000 each", "debit the customer’s account and credit sales returns", "credit the sales account and debit the purchases account", "debit the bank account and credit the sales account"], answer: "A", explanation: "The returns reduce what the customer owes, so the customer is credited, and the sales returns account is debited." },
    { number: 8, kind: "Objective", prompt: "In the trial balance of Chinedu’s store, the balance on equipment of ₦35,000 is shown", options: ["as a liability", "on the credit side", "as income", "on the debit side"], answer: "D", explanation: "Equipment is an asset, and assets are debit balances." },
    { number: 9, kind: "Objective", prompt: "A trial balance has debit and credit totals of ₦219,000 each. Which error would still leave the two totals equal?", options: ["a balance written in the wrong column", "a wrong addition of ₦500 in one column", "an omission of a sale", "a one-sided entry with no second entry"], answer: "C", explanation: "An omission leaves out both the debit and the credit, so the totals still agree." },
    { number: 10, kind: "Objective", prompt: "Rent of ₦12,000 paid by cheque is an expense of the store. In the trial balance it is shown", options: ["in the capital column", "on the credit side", "on both sides", "on the debit side"], answer: "D", explanation: "Rent is an expense, and expenses are debit balances." },
    { number: 11, kind: "Objective", prompt: "Stock is recorded at the price the store paid for it, not at the higher price the owner hopes to get. This applies the", options: ["realisation concept", "historical cost concept", "periodicity concept", "dual aspect concept"], answer: "B", explanation: "Under historical cost, the asset is recorded at its original cost." },
    { number: 12, kind: "Objective", prompt: "The store adds a note explaining that a large debtor may not pay. This follows the", options: ["materiality convention", "full disclosure convention", "realisation concept", "dual aspect concept"], answer: "B", explanation: "Full disclosure requires important information to be shown, so the reader is not misled." },
    { number: 13, kind: "Objective", prompt: "Which of these is an asset?", options: ["capital of ₦102,600", "creditors of ₦46,000", "equipment of ₦35,000", "discount received of ₦400"], answer: "C", explanation: "Equipment is owned by the business and can be used to earn money, so it is an asset." },
    { number: 14, kind: "Objective", prompt: "The sales day book shows a credit sale to Musa of ₦9,000. Musa’s ledger account is", options: ["debited with ₦9,000", "credited with ₦9,000", "debited with ₦900", "left unchanged"], answer: "A", explanation: "A credit sale increases what Musa owes, so his account is debited with the full ₦9,000." },
    { number: 15, kind: "Objective", prompt: "Chinedu’s store pays Femi ₦6,000 in cash and receives a discount of ₦400. What did the store owe Femi before the payment?", options: ["₦6,400", "₦6,000", "₦400", "₦5,600"], answer: "A", explanation: "The debt before payment was the cash paid plus the discount: ₦6,000 + ₦400 = ₦6,400." },
    { number: 16, kind: "Theory", prompt: "Explain how the sales day book, the returns inward book and a customer’s ledger account work together for one credit customer.", answer: "A credit sale is entered in the sales day book and posted by debiting the customer’s account. If the customer returns goods, the returns inward book records it, and the customer’s account is credited while sales returns is debited. The balance left on the customer’s account is the amount still owed." },
    { number: 17, kind: "Theory", prompt: "Explain the difference between an error of principle and an error of commission, with an example of each.", answer: "An error of principle posts a transaction to the wrong class of account, such as a van bought being debited to purchases. An error of commission posts a correct amount to the wrong account of the same class, such as a payment for Ngozi being entered in the account of Ifeoma, another customer." },
    { number: 18, kind: "Theory", prompt: "A store owner wants to record a car she bought with her own money as an asset of the store. Which concept applies, and what should she do?", answer: "The business entity concept applies. The car belongs to the owner, not the store, so it must not be recorded as an asset of the store. If she puts money into the store to buy a car for the business, the money is capital introduced, and the car is then recorded as the business’s asset." },
    { number: 19, kind: "Theory", prompt: "Explain why the going concern concept affects the value given to equipment in the balance sheet.", answer: "Under the going concern concept the business is assumed to continue, so equipment is not valued at the lower amount it would fetch in a forced sale. It is recorded at its historical cost, and the balance sheet reports it on that basis." },
    { number: 20, kind: "Theory", prompt: "Explain why a trial balance is checked before the final accounts are prepared, and what the owner should do if it does not agree.", answer: "The trial balance checks that the ledger arithmetic is correct before the final accounts are prepared. If it does not agree, the difference is placed in a suspense account while the ledger is searched for the error. The error is corrected, and the suspense account is then cleared." },
  ] as PracticeQuestion[],
};
