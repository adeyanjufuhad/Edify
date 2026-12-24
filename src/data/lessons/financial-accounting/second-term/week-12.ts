import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondFinancialAccountingWeek12: Lesson = {
  id: "ss1-second-financial-accounting-week-12",
  week: "Week 12",
  title: "Revision and examination",
  subtitle: "A full-term revision of the cash books, the ledger, the trial balance, the final accounts, the balance sheet, adjustments and ratios.",
  source: "Written by Edify for the SS1 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the layout and rules of the three-column cash book and the petty cash book, including discount, contra entries and the imprest.",
    "Post the day books, the returns books and the discount totals to the ledger, and balance a ledger account.",
    "Extract a trial balance and explain which errors it cannot reveal.",
    "Prepare a trading account, a profit and loss account and a balance sheet, and check that assets equal capital plus liabilities.",
    "Make adjustments for bad debts, provisions, accruals and prepayments, and convert between mark-up and margin.",
  ],
  sections: [
    {
      heading: "1. The cash books",
      paragraphs: [
        "Receipts go on the debit side of the cash book and payments on the credit side. Discount allowed is an expense and goes on the debit side of the discount column. Discount received is income and goes on the credit side. A transfer between cash and bank is a contra entry, marked C on both sides. Balance c/d goes on the side with the smaller total, so that both sides agree.",
        "A bank overdraft is a credit balance. It is carried down as Balance c/d on the debit side and brought down on the credit side. A dishonoured cheque is reversed by a credit in the bank column, and the customer’s account is debited again. In the petty cash book, the reimbursement equals the amount spent, which restores the imprest, and the analysis columns total the payments excluding the balance c/d.",
      ],
    },
    {
      heading: "2. Day books, returns and the ledger",
      paragraphs: [
        "Each day book is posted in two ways. Individual customers and suppliers are posted one at a time, and the total goes to the sales or purchases account. The sales day book debits each customer and credits sales with the total. The purchases day book credits each supplier and debits purchases with the total. Returns inward credit the customer and debit sales returns. Returns outward debit the supplier and credit purchases returns.",
        "A ledger account is balanced by finding the difference between its two sides, which is entered as Balance c/d, and then brought down. The cash and bank accounts are not posted again, because the cash book holds them. The journal is used for entries that belong in no day book, and each journal entry has a narration.",
      ],
    },
    {
      heading: "3. The trial balance and its limits",
      paragraphs: [
        "A trial balance lists every ledger balance in a debit column and a credit column. Assets, expenses, drawings, purchases and sales returns are debits. Capital, liabilities, sales, discount received and purchases returns are credits. If the two totals do not agree, the difference goes to a suspense account until the error is found.",
        "A trial balance that agrees can still contain errors. An omission, an error of principle, an error of commission and a pair of compensating errors all leave the totals equal. So agreement is good evidence of arithmetic accuracy, but it is not proof that every transaction is recorded in the right place.",
      ],
    },
    {
      heading: "4. Concepts and conventions",
      paragraphs: [
        "The business entity concept keeps the owner’s private payments out of the business. Money measurement records only items that can be given a naira value. Going concern assumes that the business continues, and historical cost records assets at their original price. The accrual concept places income and expenses in the period they belong to, and the realisation concept records a sale when goods are sold. Periodicity divides the business’s life into accounting periods.",
        "The conventions guide judgement. Consistency requires the same method from year to year. Materiality allows small items to be treated simply. Conservatism anticipates losses but not profits. Full disclosure requires important information to be shown.",
      ],
    },
    {
      heading: "5. Trading and profit and loss accounts",
      paragraphs: [
        "The trading account finds gross profit. Net sales (sales less returns inward) and closing stock are credits. Opening stock, net purchases (purchases less returns outward) and carriage inwards are debits. Gross profit is the balancing figure. The profit and loss account starts with gross profit and discount received on the credit side, and it lists expenses such as wages, rent, electricity, transport, carriage outwards, discount allowed and bad debts on the debit side. Net profit is the balancing figure, and it is added to capital.",
        "Drawings do not appear in either account. They reduce the owner’s capital in the balance sheet.",
      ],
    },
    {
      heading: "6. Balance sheet and adjustments",
      paragraphs: [
        "The balance sheet shows assets, liabilities and capital at one date, and assets always equal capital plus liabilities. Closing capital is opening capital plus net profit, less drawings. Fixed assets are kept for long-term use, and current assets change into cash within a year. Current liabilities are due within a year, and long-term liabilities are due later.",
        "Adjustments come before the balance sheet. A bad debt is debited to bad debts and credited to debtors. A provision for doubtful debts is charged to profit and loss, and it is deducted from debtors. An accrued expense is added to the expense and shown as a current liability, and a prepayment is deducted from the expense and shown as a current asset. A reserve is part of capital set aside from profit, while a provision is an expense that reduces an asset.",
      ],
    },
    {
      heading: "7. Ratios and exam technique",
      paragraphs: [
        "Mark-up is profit as a percentage of cost, and margin is profit as a percentage of selling price. Margin = mark-up ÷ (100 + mark-up) × 100, and mark-up = margin ÷ (100 − margin) × 100. A manager’s commission on profit after commission is rate ÷ (100 + rate) × profit before commission.",
        "In the examination, write each working step, show the units, and check the answer by working it back. If a question asks for a balance sheet or trial balance, check that the two sides agree before you write anything else.",
      ],
      table: {
        caption: "Common mistakes and the correct treatment",
        head: ["Mistake", "Correct treatment"],
        rows: [
          ["Discount allowed placed on the credit side of the cash book", "Discount allowed is an expense, placed on the debit side"],
          ["Mark-up divided by selling price", "Mark-up is profit ÷ cost; margin is profit ÷ selling price"],
          ["Drawings deducted in the profit and loss account", "Drawings reduce capital in the balance sheet only"],
          ["Prepayment shown as a liability", "A prepayment is a current asset"],
        ],
      },
    },
  ],
  hiddenFacts: [
    "Discount allowed is on the debit side of the discount column; discount received is on the credit side.",
    "An overdraft is a credit balance, carried down as Balance c/d on the debit side.",
    "A trial balance that agrees can still hide omissions, errors of principle and compensating errors.",
    "Assets always equal capital plus liabilities, and closing capital is opening capital plus net profit, less drawings.",
    "A provision for doubtful debts is an expense; a reserve is part of capital set aside from profit.",
    "Mark-up is measured on cost, margin on selling price, so margin is always the smaller percentage for the same profit.",
  ],
  summary:
    "The term’s work joins up: the cash books record the money, the day books and ledger record the credit transactions, and the trial balance checks the arithmetic. The trading and profit and loss accounts measure gross and net profit, and the balance sheet shows the position at a date, with assets equal to capital plus liabilities. Adjustments for bad debts, provisions, accruals and prepayments make the profit fair, and mark-up and margin show how the profit relates to cost and selling price.",
  quick: {
    intro: "Revision sheet for the whole term. Read it before each practice paper.",
    blocks: [
      {
        heading: "1. Books and ledger",
        points: [
          "Cash book: receipts debit, payments credit, contra marked C on both sides.",
          "Discount allowed debit; discount received credit. Overdraft is a credit balance.",
          "Day books: individual accounts one at a time; totals to sales or purchases.",
        ],
        warning: "The cash and bank accounts are not posted again from the cash book.",
      },
      {
        heading: "2. Final accounts",
        points: [
          "Gross profit from the trading account; net profit from the profit and loss account.",
          "Drawings reduce capital. They never appear in either account.",
          "Assets = capital + liabilities. Closing capital = opening capital + net profit − drawings.",
        ],
      },
      {
        heading: "3. Adjustments and ratios",
        points: [
          "Accrued expense: add to the expense, current liability. Prepayment: deduct, current asset.",
          "Margin = mark-up ÷ (100 + mark-up) × 100.",
        ],
      },
    ],
    likely: [
      { question: "Where is discount received entered in the cash book?", answer: "The credit side, in the discount column." },
      { question: "How is an overdraft carried down?", answer: "As Balance c/d on the debit side, and brought down on the credit side." },
      { question: "Where is gross profit found?", answer: "In the trading account." },
      { question: "Are drawings an expense?", answer: "No. They reduce the owner’s capital." },
      { question: "What is a prepayment?", answer: "An expense paid in advance, shown as a current asset." },
      { question: "What is the margin equal to when the mark-up is 25 per cent?", answer: "20 per cent." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A supplier allows a discount of ₦800 for paying ₦12,000 in cash early. The discount is entered in the cash book", options: ["in the cash column on the debit side", "on the debit side of the discount column", "on the credit side of the discount column", "in the bank column on the credit side"], answer: "C", explanation: "Discount received is income, so it is entered on the credit side of the discount column." },
    { number: 2, kind: "Objective", prompt: "A petty cash imprest of ₦20,000 is given, and payments in the week total ₦14,200. The reimbursement needed is", options: ["₦5,800", "₦14,200", "₦20,000", "₦34,200"], answer: "B", explanation: "The reimbursement equals the amount spent, ₦14,200. The balance of ₦5,800 plus ₦14,200 restores the imprest of ₦20,000." },
    { number: 3, kind: "Objective", prompt: "Which of these payments from petty cash is entered in the travelling analysis column?", options: ["cleaning soap of ₦400", "stationery of ₦1,500", "postage stamps of ₦300", "a taxi fare of ₦700"], answer: "D", explanation: "A taxi fare is a travelling expense, so it is entered in the travelling column." },
    { number: 4, kind: "Objective", prompt: "In the purchases day book, each supplier’s account is", options: ["not posted to the ledger", "debited separately", "credited with the total only", "credited separately"], answer: "D", explanation: "Each supplier is owed more, so each supplier’s account is credited individually, and the total is debited to purchases." },
    { number: 5, kind: "Objective", prompt: "The business returns goods worth ₦2,500 to a supplier. The ledger entries are", options: ["debit sales returns and credit the bank", "credit the supplier’s account and debit purchases returns", "debit the supplier’s account and credit purchases returns, ₦2,500 each", "credit the purchases account and debit the bank"], answer: "C", explanation: "The business owes less to the supplier, so the supplier’s account is debited. Purchases returns is credited because it reduces the cost of purchases." },
    { number: 6, kind: "Objective", prompt: "A ledger account has debits totalling ₦65,000 and credits totalling ₦52,000. The balance is", options: ["₦13,000 debit", "₦13,000 credit", "₦117,000 debit", "₦52,000 debit"], answer: "A", explanation: "₦65,000 − ₦52,000 = ₦13,000, and the debit side is larger, so the balance is a debit of ₦13,000." },
    { number: 7, kind: "Objective", prompt: "Which balance is placed on the credit side of the trial balance?", options: ["sales returns", "discount allowed", "discount received", "drawings"], answer: "C", explanation: "Discount received is income, which is a credit balance." },
    { number: 8, kind: "Objective", prompt: "A payment for a van is wrongly debited to the rent account. This is an error of", options: ["omission", "principle", "compensation", "commission"], answer: "B", explanation: "The van and rent belong to different types of account, so the entry is an error of principle." },
    { number: 9, kind: "Objective", prompt: "A trial balance does not agree, and the debit total is ₦2,000 more than the credit total. A suspense account is", options: ["debited with ₦2,000", "credited with ₦2,000", "credited with ₦20,000", "left at nil"], answer: "B", explanation: "A credit of ₦2,000 in the suspense account makes the two totals agree until the error is found." },
    { number: 10, kind: "Objective", prompt: "The personal car of the owner is not recorded in the business accounts. Which concept requires this?", options: ["materiality", "going concern", "accrual", "business entity"], answer: "D", explanation: "The business entity concept treats the business as separate from its owner, so private assets are not business assets." },
    { number: 11, kind: "Objective", prompt: "A business changes its method of valuing stock every year so that profits look higher. This breaks the convention of", options: ["consistency", "materiality", "conservatism", "periodicity"], answer: "A", explanation: "Consistency requires the same method each year, so the results of different years can be compared." },
    { number: 12, kind: "Objective", prompt: "Net sales are ₦850,000 after returns inward of ₦25,000. The sales before returns were", options: ["₦850,000", "₦825,000", "₦875,000", "₦25,000"], answer: "C", explanation: "Sales = net sales + returns inward = ₦850,000 + ₦25,000 = ₦875,000." },
    { number: 13, kind: "Objective", prompt: "Opening stock is ₦60,000, purchases are ₦300,000 and closing stock is ₦45,000. Ignoring returns and carriage, the cost of goods sold is", options: ["₦405,000", "₦285,000", "₦315,000", "₦345,000"], answer: "C", explanation: "₦60,000 + ₦300,000 − ₦45,000 = ₦315,000." },
    { number: 14, kind: "Objective", prompt: "Gross profit is ₦200,000, expenses are ₦145,000 and other income is ₦5,000. The net profit is", options: ["₦205,000", "₦50,000", "₦145,000", "₦60,000"], answer: "D", explanation: "₦200,000 + ₦5,000 − ₦145,000 = ₦60,000." },
    { number: 15, kind: "Objective", prompt: "Which of these is a credit item in the profit and loss account?", options: ["discount received", "discount allowed", "rent", "wages"], answer: "A", explanation: "Discount received is income, so it is a credit in the profit and loss account. The other items are expenses." },
    { number: 16, kind: "Objective", prompt: "A business has capital of ₦400,000 and liabilities of ₦120,000. Its total assets are", options: ["₦520,000", "₦280,000", "₦400,000", "₦120,000"], answer: "A", explanation: "Assets = capital + liabilities = ₦400,000 + ₦120,000 = ₦520,000." },
    { number: 17, kind: "Objective", prompt: "Opening capital is ₦150,000, net profit is ₦48,000 and drawings are ₦18,000. The closing capital is", options: ["₦216,000", "₦180,000", "₦120,000", "₦198,000"], answer: "B", explanation: "₦150,000 + ₦48,000 − ₦18,000 = ₦180,000." },
    { number: 18, kind: "Objective", prompt: "A December electricity bill of ₦4,000 is unpaid at the year end. The adjusting entry is", options: ["credit electricity expense and debit prepayments", "debit accrued expenses and credit electricity expense", "debit bank and credit electricity expense", "debit electricity expense and credit accrued expenses, ₦4,000 each"], answer: "D", explanation: "The expense belongs to this year, so it is added to electricity, and the amount owed is a current liability, the accrued expense." },
    { number: 19, kind: "Objective", prompt: "Insurance of ₦36,000 was paid for the year, and ₦9,000 of it relates to next year. The insurance expense for the year is", options: ["₦36,000", "₦27,000", "₦9,000", "₦45,000"], answer: "B", explanation: "₦36,000 − ₦9,000 = ₦27,000. The ₦9,000 is a prepayment, shown as a current asset." },
    { number: 20, kind: "Objective", prompt: "A provision for doubtful debts of 4 per cent is made on debtors of ₦200,000, after bad debts have been written off. The provision is", options: ["₦4,000", "₦800", "₦80,000", "₦8,000"], answer: "D", explanation: "4% × ₦200,000 = ₦8,000." },
    { number: 21, kind: "Objective", prompt: "An article costs ₦600 and is sold for ₦750. The margin on sales is", options: ["25 per cent", "20 per cent", "80 per cent", "150 per cent"], answer: "B", explanation: "Profit = ₦150. Margin = ₦150 ÷ ₦750 × 100 = 20 per cent. The 25 per cent figure is the mark-up on cost." },
    { number: 22, kind: "Objective", prompt: "An article costing ₦500 is marked up by 40 per cent on cost. Its selling price is", options: ["₦200", "₦540", "₦700", "₦900"], answer: "C", explanation: "Profit = ₦500 × 40 ÷ 100 = ₦200, and the selling price = ₦500 + ₦200 = ₦700." },
    { number: 23, kind: "Theory", prompt: "Explain why a cash book is both a book of prime entry and part of the ledger.", answer: "It is a book of prime entry because transactions are first recorded there in date order. It is part of the ledger because its cash and bank columns are the cash and bank accounts. Only the discount totals and the personal accounts of customers and suppliers need to be posted to other ledger accounts." },
    { number: 24, kind: "Theory", prompt: "Explain why agreement of a trial balance is not proof that the books are free of errors. Give two examples.", answer: "Agreement shows that the debit and credit balances are equal, but some errors leave the totals equal. For example, an omission leaves out both entries of a transaction, and a compensating error cancels two errors of equal size. An error of principle, such as a van debited to rent, also leaves the totals equal." },
    { number: 25, kind: "Theory", prompt: "A business has total assets of ₦482,000 and liabilities of ₦57,500. Calculate the capital and show that the balance sheet balances.", answer: "Capital = assets − liabilities = ₦482,000 − ₦57,500 = ₦424,500. Check: ₦424,500 + ₦57,500 = ₦482,000, which equals the total assets, so the balance sheet balances." },
    { number: 26, kind: "Theory", prompt: "Explain how a bad debt written off and a provision for doubtful debts differ in their effect on the balance sheet.", answer: "A bad debt written off is removed from debtors, so the asset falls by the amount written off. A provision for doubtful debts leaves the debtor’s account in the books, but the balance sheet shows debtors less the provision, so only the amount expected to be collected is reported. Both are charged to the profit and loss account." },
    { number: 27, kind: "Theory", prompt: "An item costs ₦360 and sells for ₦450. Calculate the mark-up and the margin, and check your answer.", answer: "Profit = ₦450 − ₦360 = ₦90. Mark-up = ₦90 ÷ ₦360 × 100 = 25 per cent. Margin = ₦90 ÷ ₦450 × 100 = 20 per cent. Check: a mark-up of 25 per cent gives a margin of 25 ÷ 125 × 100 = 20 per cent." },
    { number: 28, kind: "Theory", prompt: "Explain how a prepayment and an accrued expense change the profit for the year and the balance sheet.", answer: "A prepayment is an expense paid for next year. Deducting it reduces this year’s expense, which raises the profit, and the prepayment is shown as a current asset. An accrued expense is owed for this year. Adding it increases this year’s expense, which lowers the profit, and the accrued expense is shown as a current liability." },
    { number: 29, kind: "Theory", prompt: "A customer buys goods on credit for ₦40,000 and later returns goods worth ₦5,000. Describe the postings for the sale and the return, using the day books and the ledger.", answer: "The sale is entered in the sales day book. The customer’s account is debited with ₦40,000, and the sales account is credited with the total of ₦40,000. The return is entered in the returns inward book. The customer’s account is credited with ₦5,000, and the sales returns account is debited with ₦5,000." },
    { number: 30, kind: "Theory", prompt: "Explain why the going concern and periodicity concepts are both needed when final accounts are prepared.", answer: "The going concern concept assumes the business will continue, so assets are valued at cost rather than at a forced sale value. The periodicity concept divides the life of the business into accounting periods, such as one year, so that the profit for each period can be measured. Together they allow the final accounts to be prepared on a sensible basis." },
  ] as PracticeQuestion[],
};
