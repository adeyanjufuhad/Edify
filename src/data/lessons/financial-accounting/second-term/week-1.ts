import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondFinancialAccountingWeek1: Lesson = {
  id: "ss1-second-financial-accounting-week-1",
  week: "Week 01",
  title: "The three-column cash book I",
  subtitle: "Post receipts and payments into the cash, bank and discount columns, and balance the cash book.",
  source: "Written by Edify for the SS1 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the three money columns on each side of a three-column cash book: cash, bank and discount.",
    "Post cash and bank receipts and payments to the correct side of the cash book.",
    "Enter discount allowed on the debit side and discount received on the credit side.",
    "Record a contra entry and mark it C on both sides.",
    "Balance the cash and bank columns and bring the balances down.",
  ],
  sections: [
    {
      heading: "1. What the three-column cash book is",
      paragraphs: [
        "The cash book is a book of prime entry and a ledger account at the same time. It records every receipt and payment of cash, and every lodgement into and withdrawal from the bank. A three-column cash book has three money columns on each side: cash, bank and discount. The left-hand side is the debit side, where money comes in. The right-hand side is the credit side, where money goes out.",
        "The bank column holds money going in and out of the business’s bank account. The discount column does not hold money. It records discount allowed and discount received, so that these can be posted later to the discount accounts in the ledger.",
      ],
    },
    {
      heading: "2. Receipts on the debit side",
      paragraphs: [
        "Every receipt is entered on the debit side. Cash received from customers, such as cash sales, goes in the cash column. A cheque received from a customer is paid into the bank, so it goes in the bank column. Each entry needs a date, a short description and the amount.",
        "Example: on 2 January, Mrs Bello’s shop took ₦30,000 in cash from cash sales. The entry is a debit of ₦30,000 in the cash column. The cash book now shows that the shop has ₦30,000 more cash than before.",
      ],
    },
    {
      heading: "3. Discount allowed and discount received",
      paragraphs: [
        "Discount allowed is a reduction we give a customer who pays early or pays in full settlement. It is an expense to the business. In the cash book it is entered in the discount column on the debit side. Example: Ada owed ₦40,000 and paid ₦38,000 in cash. The cash column shows ₦38,000 on the debit side, and the discount column shows ₦2,000 on the debit side. Together they clear the debt of ₦40,000.",
        "Discount received is a reduction a supplier gives us when we pay early. It is income to the business. It is entered in the discount column on the credit side. Example: the shop owed Bayo ₦61,500 and paid ₦60,000 by cheque. The bank column shows ₦60,000 on the credit side, and the discount column shows ₦1,500 on the credit side.",
      ],
      points: [
        "Discount allowed: debit side, discount column. It is an expense.",
        "Discount received: credit side, discount column. It is income.",
        "The discount column is never added into the cash or bank balance.",
      ],
    },
    {
      heading: "4. Payments on the credit side and contra entries",
      paragraphs: [
        "Every payment is entered on the credit side. Cash paid to a worker goes in the cash column on the credit side. A cheque written to a supplier goes in the bank column on the credit side.",
        "A contra entry is a transfer between cash and bank, such as cash withdrawn from the bank for office use, or cash paid into the bank. Because the money only moves from one place to the other, the entry appears on both sides of the cash book. A withdrawal is a debit in the cash column and a credit in the bank column. A lodgement is a debit in the bank column and a credit in the cash column. Write C in the folio column on both sides to show that it is a contra.",
      ],
    },
    {
      heading: "5. Balancing the cash book",
      paragraphs: [
        "To balance a column, total the debit side and the credit side. Enter the difference as Balance c/d on the side with the smaller total, so that both sides agree. Then bring the balance down as Balance b/d on the next period. A balance on the debit side means the business has that money in hand or in the bank.",
        "The table below is a worked example for Mrs Bello’s shop. The opening balances are cash ₦20,000 and bank ₦150,000. Read each row, then check that the cash and bank totals agree on both sides.",
      ],
      table: {
        caption: "Three-column cash book of Mrs Bello’s shop, January (amounts in ₦)",
        head: ["Side", "Date", "Details", "Folio", "Discount", "Cash", "Bank"],
        rows: [
          ["Dr", "1 Jan", "Balance b/d", "", "", "20,000", "150,000"],
          ["Dr", "2 Jan", "Cash sales", "", "", "30,000", ""],
          ["Dr", "3 Jan", "Ada, owed 40,000, paid in cash in full settlement", "", "2,000", "38,000", ""],
          ["Dr", "7 Jan", "Cash withdrawn from bank", "C", "", "50,000", ""],
          ["Dr", "9 Jan", "Cash paid into bank", "C", "", "", "40,000"],
          ["Dr", "", "Total", "", "2,000", "138,000", "190,000"],
          ["Cr", "5 Jan", "Wages paid", "", "", "8,000", ""],
          ["Cr", "6 Jan", "Bayo, cheque in full settlement of 61,500", "", "1,500", "", "60,000"],
          ["Cr", "7 Jan", "Cash withdrawn from bank", "C", "", "", "50,000"],
          ["Cr", "9 Jan", "Cash paid into bank", "C", "", "40,000", ""],
          ["Cr", "9 Jan", "Balance c/d", "", "", "90,000", "80,000"],
          ["Cr", "", "Total", "", "1,500", "138,000", "190,000"],
        ],
      },
    },
  ],
  hiddenFacts: [
    "The debit side of the cash book holds receipts, and the credit side holds payments.",
    "Discount allowed is an expense and goes on the debit side of the discount column.",
    "Discount received is income and goes on the credit side of the discount column.",
    "A contra entry is written on both sides of the cash book and marked C on both sides.",
    "The discount column is totalled but never balanced into the cash or bank balance.",
    "Balance c/d goes on the side with the smaller total, so that both sides agree.",
  ],
  summary:
    "The three-column cash book has cash, bank and discount columns on each side, with receipts on the debit side and payments on the credit side. Discount allowed is entered on the debit side and discount received on the credit side, because one is an expense and the other is income. A transfer between cash and bank is a contra entry, written on both sides and marked C. The cash and bank columns are balanced by carrying the difference down as Balance c/d.",
  quick: {
    intro: "Week 1 revision sheet. Layout of the cash book, discount, contra entries and balancing.",
    blocks: [
      {
        heading: "1. Layout",
        points: [
          "Debit side: receipts. Credit side: payments.",
          "Each side has a cash column, a bank column and a discount column.",
        ],
      },
      {
        heading: "2. Discount",
        points: [
          "Discount allowed: debit side, discount column. An expense.",
          "Discount received: credit side, discount column. Income.",
          "Discount allowed plus cash paid equals the amount owed.",
        ],
        warning: "Allowed on the debit side, received on the credit side. Do not reverse them.",
      },
      {
        heading: "3. Contra entries and balancing",
        points: [
          "Cash withdrawn from bank: debit cash, credit bank, both marked C.",
          "Cash paid into bank: debit bank, credit cash, both marked C.",
          "Balance c/d goes on the side with the smaller total.",
        ],
      },
    ],
    likely: [
      { question: "On which side of the cash book are receipts entered?", answer: "The debit side." },
      { question: "On which side is discount allowed entered?", answer: "The debit side, in the discount column. It is an expense." },
      { question: "On which side is discount received entered?", answer: "The credit side, in the discount column. It is income." },
      { question: "How is a contra entry marked?", answer: "C, in the folio column on both sides of the cash book." },
      { question: "Where is Balance c/d placed?", answer: "On the side with the smaller total, so that both sides agree." },
      { question: "Is the discount column added into the cash balance?", answer: "No. Discount is posted to the discount accounts, not to cash." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Money received by a business and entered in its cash book is recorded on which side?", options: ["The credit side", "Neither side", "The discount side only", "The debit side"], answer: "D", explanation: "Money received is a debit entry in the cash book, so it goes on the debit side." },
    { number: 2, kind: "Objective", prompt: "A discount allowed to a customer is best described as", options: ["a payment to a supplier", "income of the business", "a loan to the customer", "an expense of the business"], answer: "D", explanation: "Discount allowed is a reduction given to a customer, so it is a cost to the business and is an expense." },
    { number: 3, kind: "Objective", prompt: "Discount received from a supplier is shown on which side of the cash book?", options: ["The debit side", "Both sides equally", "The credit side", "It is not shown in the cash book"], answer: "C", explanation: "Discount received is income, and income is entered on the credit side of the discount column." },
    { number: 4, kind: "Objective", prompt: "A customer owed ₦40,000 and paid ₦38,000 in cash in full settlement. What is the discount allowed?", options: ["₦1,000", "₦38,000", "₦2,000", "₦40,000"], answer: "C", explanation: "The discount is the amount owed less the cash paid: ₦40,000 − ₦38,000 = ₦2,000." },
    { number: 5, kind: "Objective", prompt: "A supplier was owed ₦61,500 and was paid ₦60,000 by cheque in full settlement. What is the discount received?", options: ["₦1,000", "₦1,500", "₦60,000", "₦61,500"], answer: "B", explanation: "The discount is the amount owed less the amount paid: ₦61,500 − ₦60,000 = ₦1,500." },
    { number: 6, kind: "Objective", prompt: "Cash withdrawn from the bank for office use is recorded in the cash book as", options: ["a debit in the bank column only", "a contra entry, debit in cash and credit in bank", "a credit in the cash column only", "a discount entry in the discount column"], answer: "B", explanation: "Money moves from the bank to the cash, so the cash column is debited and the bank column is credited. Both entries are marked C." },
    { number: 7, kind: "Objective", prompt: "Cash paid into the bank is recorded as", options: ["a debit in the bank column and a credit in the cash column", "a credit in the bank column and a debit in the cash column", "a debit in the discount column", "a credit in the bank column only"], answer: "A", explanation: "The bank receives the money, so the bank column is debited. The cash column is credited because the cash has gone out." },
    { number: 8, kind: "Objective", prompt: "Which of these entries is marked C on both sides of the cash book?", options: ["Cash withdrawn from the bank", "Wages paid in cash", "Discount allowed to a customer", "A cheque received from a customer"], answer: "A", explanation: "Cash withdrawn from the bank moves money between two parts of the business, so it is a contra entry marked C on both sides." },
    { number: 9, kind: "Objective", prompt: "The balance on the cash column of a three-column cash book is found by", options: ["adding the debit side and the credit side together", "subtracting the discount column from the cash column", "subtracting the credit total from the debit total", "multiplying the debit total by the credit total"], answer: "C", explanation: "The balance is the difference between the two sides, so the credit total is subtracted from the debit total." },
    { number: 10, kind: "Objective", prompt: "The debit side of a cash column totals ₦138,000 and the credit side totals ₦48,000 before the balance is entered. What is the balance?", options: ["₦186,000", "₦48,000 credit", "₦90,000 debit", "₦138,000 credit"], answer: "C", explanation: "₦138,000 − ₦48,000 = ₦90,000. The debit side is larger, so the balance is a debit balance of ₦90,000." },
    { number: 11, kind: "Objective", prompt: "Discount received is treated as income because it", options: ["reduces what the business has to pay its supplier","is money the business gives to its customers", "is a loan repaid to the bank", "is money the business pays to its workers"], answer: "A", explanation: "A supplier who allows a reduction for early payment gives the business a gain, which is income." },
    { number: 12, kind: "Objective", prompt: "When the cash book is balanced, what happens to the totals of the discount column?", options: ["They are added into the cash balance", "They are carried down as the bank balance", "They are cancelled by the contra entries", "They go to the discount accounts, not to cash"], answer: "D", explanation: "Discount is not money in hand. The totals are posted to the discount allowed and discount received accounts in the ledger." },
    { number: 13, kind: "Objective", prompt: "Where is the Balance c/d entered when a column is balanced?", options: ["On the side with the larger total", "On the side with the smaller total", "On the discount side only", "In the bank column of the debit side only"], answer: "B", explanation: "The balance is put on the side that is short, so that both sides then total the same amount." },
    { number: 14, kind: "Objective", prompt: "A cheque from a customer is paid into the bank. In which column and on which side is it entered?", options: ["Discount column, debit side", "Bank column, credit side", "Cash column, credit side", "Bank column, debit side"], answer: "D", explanation: "A cheque paid into the bank increases the bank balance, so it is a debit in the bank column." },
    { number: 15, kind: "Objective", prompt: "A customer’s cheque of ₦45,000 was paid into the bank after discount allowed of ₦2,500 was given. Where is the ₦2,500 entered?", options: ["Debit side, discount column", "Credit side, discount column", "Debit side, bank column", "Credit side, cash column"], answer: "A", explanation: "Discount allowed is an expense, so it is entered in the discount column on the debit side." },
    { number: 16, kind: "Theory", prompt: "Explain why a contra entry appears on both sides of the cash book and state how it is marked.", answer: "A contra entry moves money between cash and bank, so the business still has the same total money. It is recorded twice: once as a debit in one account and once as a credit in the other. Both entries are marked C in the folio column." },
    { number: 17, kind: "Theory", prompt: "Distinguish between discount allowed and discount received in the three-column cash book.", answer: "Discount allowed is given to a customer for early payment. It is an expense and is entered in the discount column on the debit side. Discount received is given by a supplier to the business for early payment. It is income and is entered in the discount column on the credit side." },
    { number: 18, kind: "Theory", prompt: "The debit side of a cash column totals ₦95,000 and the credit side, before the balance, totals ₦31,500. Calculate the balance and state where it is entered.", answer: "₦95,000 − ₦31,500 = ₦63,500. The balance is entered as Balance c/d on the credit side, so that both sides total ₦95,000. It is then brought down as Balance b/d on the debit side, because the business has ₦63,500 cash in hand." },
    { number: 19, kind: "Theory", prompt: "Explain why the discount column is not added into the cash or bank balances.", answer: "The discount column does not hold money. Discount allowed and discount received are postings to discount accounts in the ledger, not to cash or bank. Adding them into the cash balance would overstate the money the business actually has." },
    { number: 20, kind: "Theory", prompt: "Describe how the business records a cheque for ₦60,000 paid to a supplier who allowed a discount of ₦1,500 for early payment.", answer: "The bank column on the credit side is credited with ₦60,000 for the cheque. The discount column on the credit side is credited with ₦1,500, which is discount received. Together they settle the debt of ₦61,500, so the supplier’s account is debited with ₦61,500 in the ledger." },
  ] as PracticeQuestion[],
};
