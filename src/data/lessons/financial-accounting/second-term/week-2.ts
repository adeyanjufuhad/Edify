import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondFinancialAccountingWeek2: Lesson = {
  id: "ss1-second-financial-accounting-week-2",
  week: "Week 02",
  title: "The three-column cash book II",
  subtitle: "Work full exercises: dishonoured cheques, contra entries, an overdrawn bank account and balancing both columns.",
  source: "Written by Edify for the SS1 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Post a full set of receipts and payments, including discount, into the three-column cash book.",
    "Record a dishonoured cheque by reversing the earlier bank entry and debiting the customer again.",
    "Recognise a bank overdraft and carry it down correctly on the debit or credit side.",
    "Balance the cash and bank columns and check that the cash balance agrees with the cash on hand.",
  ],
  sections: [
    {
      heading: "1. Checking each entry before you post it",
      paragraphs: [
        "Most mistakes in the cash book come from posting an entry to the wrong place, not from bad arithmetic. Before writing any amount, ask three questions. Which account is affected: cash, bank or discount? Did money come in or go out? Which side does that put it on? Receipts go on the debit side, payments go on the credit side, and discount allowed and discount received go to the discount column on their own sides.",
        "Take a cheque for rent of ₦30,000 paid to a landlord. Money leaves the bank, so the bank column is credited on the credit side. No cash moves, so the cash column is not touched.",
      ],
    },
    {
      heading: "2. Dishonoured cheques",
      paragraphs: [
        "A cheque from a customer is first paid into the bank, which is entered as a debit in the bank column. If the bank later returns the cheque unpaid, the cheque is dishonoured. The money is not in the bank, so the earlier debit must be reversed. The reversal is a credit in the bank column on the credit side, with the description ‘Dishonoured cheque’.",
        "The customer still owes the money. So the customer’s account in the ledger is debited again with the same amount. This is why a dishonoured cheque is never simply ignored: the bank balance and the debtor balance both change.",
      ],
    },
    {
      heading: "3. Contra entries and a bank overdraft",
      paragraphs: [
        "A contra entry is still marked C on both sides. When cash is withdrawn from the bank, the cash column is debited and the bank column is credited. When the owner takes cash out of the business for personal use, this is drawings, not a contra, so only the cash column is credited.",
        "A bank overdraft means the business has taken more money out of the bank than it put in. When the credit total of the bank column is larger than the debit total, the bank account is overdrawn. The difference is entered as Balance c/d on the debit side, so both sides agree. At the start of the next period it is brought down as Balance b/d on the credit side, because an overdraft is a credit balance.",
      ],
    },
    {
      heading: "4. Worked example: Emeka’s bakery in February",
      paragraphs: [
        "The opening balances are cash ₦12,000 and bank ₦8,000. Read each row of the table and check the entries against the notes. Tunde owed ₦47,500 and paid by cheque ₦45,000, which means discount allowed of ₦2,500. Chidi was owed ₦10,500 and was paid ₦10,000 in cash, which means discount received of ₦500. Ruth’s cheque for ₦6,000 was dishonoured on 14 February.",
      ],
      table: {
        caption: "Three-column cash book of Emeka’s bakery, February (amounts in ₦)",
        head: ["Side", "Date", "Details", "Folio", "Discount", "Cash", "Bank"],
        rows: [
          ["Dr", "1 Feb", "Balance b/d", "", "", "12,000", "8,000"],
          ["Dr", "2 Feb", "Cash sales", "", "", "25,000", ""],
          ["Dr", "4 Feb", "Tunde, cheque in full settlement of 47,500", "", "2,500", "", "45,000"],
          ["Dr", "8 Feb", "Cash withdrawn from bank", "C", "", "40,000", ""],
          ["Dr", "9 Feb", "Ruth, cheque", "", "", "", "6,000"],
          ["Dr", "", "Balance c/d (bank overdrawn)", "", "", "", "17,000"],
          ["Dr", "", "Total", "", "2,500", "77,000", "76,000"],
          ["Cr", "5 Feb", "Rent paid by cheque", "", "", "", "30,000"],
          ["Cr", "6 Feb", "Chidi, cash in full settlement of 10,500", "", "500", "10,000", ""],
          ["Cr", "8 Feb", "Cash withdrawn from bank", "C", "", "", "40,000"],
          ["Cr", "11 Feb", "Stationery bought in cash", "", "", "4,000", ""],
          ["Cr", "14 Feb", "Ruth, cheque dishonoured", "", "", "", "6,000"],
          ["Cr", "", "Balance c/d", "", "", "63,000", ""],
          ["Cr", "", "Total", "", "500", "77,000", "76,000"],
        ],
      },
    },
    {
      heading: "5. Checking the balances",
      paragraphs: [
        "The cash column totals ₦77,000 on both sides. The cash balance carried down is ₦63,000 on the debit side of the next period. This should agree with the cash counted in the till on the last day. If it does not, look for a missing entry or a wrong amount before the accounts are prepared.",
        "The bank column totals ₦76,000 on both sides, once the overdraft of ₦17,000 is included on the debit side. The discount column is totalled separately: discount allowed ₦2,500 on the debit side and discount received ₦500 on the credit side. These are posted to the discount accounts in the ledger, and are not added to the bank or cash.",
      ],
    },
  ],
  hiddenFacts: [
    "A dishonoured cheque is credited to the bank column, which reverses the earlier debit.",
    "The customer’s account is debited again when a cheque is dishonoured, because the debt returns.",
    "An overdraft is a credit balance, so it is carried down as Balance c/d on the debit side.",
    "An overdraft is brought down on the credit side at the start of the next period.",
    "Cash withdrawn from the bank is a contra entry and is marked C on both sides.",
    "The cash balance in the book should agree with the cash counted on hand.",
  ],
  summary:
    "A full cash book exercise needs each entry checked for account, direction and side before it is posted. A dishonoured cheque reverses the bank entry and debits the customer again. A bank overdraft is a credit balance, carried down as Balance c/d on the debit side and brought down on the credit side. Both columns are balanced and the cash balance is checked against the cash on hand.",
  quick: {
    intro: "Week 2 revision sheet. Dishonoured cheques, overdrafts and checking the balances.",
    blocks: [
      {
        heading: "1. Dishonoured cheques",
        points: [
          "Reverse the earlier bank debit: credit the bank column.",
          "Debit the customer’s account again with the same amount.",
        ],
        warning: "A dishonoured cheque is not a discount and is not a cash payment.",
      },
      {
        heading: "2. Overdrafts",
        points: [
          "An overdraft is a credit balance on the bank account.",
          "Balance c/d goes on the debit side; Balance b/d on the credit side next period.",
        ],
      },
      {
        heading: "3. Checking the books",
        points: [
          "Both sides of the cash column must total the same after balancing.",
          "The cash balance should agree with the cash counted on hand.",
          "Discount totals are posted to the discount accounts, never to cash or bank.",
        ],
      },
    ],
    likely: [
      { question: "What entry reverses a dishonoured cheque in the bank column?", answer: "A credit in the bank column on the credit side." },
      { question: "Who is debited again when a cheque is dishonoured?", answer: "The customer, whose account is debited with the same amount." },
      { question: "Is a bank overdraft a debit or a credit balance?", answer: "A credit balance." },
      { question: "Where is an overdraft brought down at the start of the next period?", answer: "On the credit side, as Balance b/d." },
      { question: "What does Balance c/d on the debit side of a bank column show?", answer: "An overdraft, because the credit side was larger." },
      { question: "What should the cash balance in the book agree with?", answer: "The cash counted on hand." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A customer’s cheque that was paid into the bank is later dishonoured. The cash book records this as", options: ["a debit in the bank column", "a credit in the bank column", "a debit in the cash column", "a credit in the discount column"], answer: "B", explanation: "The earlier debit in the bank column is reversed by a credit in the bank column on the credit side." },
    { number: 2, kind: "Objective", prompt: "A business withdraws ₦40,000 from its bank for office use. The amount is entered in the cash column as", options: ["a credit of ₦40,000", "a debit of ₦40,000", "a debit of ₦4,000", "no entry, because it is not a payment"], answer: "B", explanation: "Cash comes into the business from the bank, so the cash column is debited with ₦40,000." },
    { number: 3, kind: "Objective", prompt: "When the credit total of a bank column is larger than its debit total, the bank account is", options: ["overdrawn, a credit balance", "in funds, a debit balance", "exactly balanced", "a surplus in the discount column"], answer: "A", explanation: "More money has gone out of the bank than has come in, so the account is overdrawn and is a credit balance." },
    { number: 4, kind: "Objective", prompt: "A bank overdraft brought down at the start of a new period is entered on which side?", options: ["The discount side", "The debit side", "The credit side", "Both sides"], answer: "C", explanation: "An overdraft is a credit balance, so it is brought down as Balance b/d on the credit side." },
    { number: 5, kind: "Objective", prompt: "Chidi, a supplier, was owed ₦10,500 and was paid ₦10,000 in cash. What is the discount received?", options: ["₦10,500", "₦10,000", "₦500", "₦5,000"], answer: "C", explanation: "The discount is the amount owed less the cash paid: ₦10,500 − ₦10,000 = ₦500." },
    { number: 6, kind: "Objective", prompt: "The cash column has a debit total of ₦77,000 and a credit total of ₦14,000 before the balance is entered. What is the cash balance?", options: ["₦63,000 debit", "₦91,000 debit", "₦14,000 credit", "₦77,000 credit"], answer: "A", explanation: "₦77,000 − ₦14,000 = ₦63,000. The debit side is larger, so the balance is a debit of ₦63,000." },
    { number: 7, kind: "Objective", prompt: "A customer paid ₦6,000 by cheque, and the cheque was later dishonoured. What happens to the customer’s account?", options: ["It is credited with ₦6,000", "It is debited again with ₦6,000", "It is left unchanged", "It is debited with ₦600"], answer: "B", explanation: "The customer again owes the ₦6,000, so the customer’s account is debited with the same amount." },
    { number: 8, kind: "Objective", prompt: "The owner takes ₦5,000 cash from the shop for personal use. Which entry is made in the cash book?", options: ["a credit of ₦5,000 in the discount column", "a debit of ₦5,000 in the cash column", "a debit of ₦5,000 in the bank column", "a credit of ₦5,000 in the cash column"], answer: "D", explanation: "Cash leaves the business for the owner, so the cash column is credited with ₦5,000." },
    { number: 9, kind: "Objective", prompt: "A cash book shows discount received of ₦500 on the credit side and discount allowed of ₦2,500 on the debit side. Which statement is correct?", options: ["Both are income of the business", "Discount received is ₦2,500 and discount allowed is ₦500", "Both are expenses of the business", "Discount received is ₦500 and discount allowed is ₦2,500"], answer: "D", explanation: "Discount received is income, shown on the credit side, and discount allowed is an expense, shown on the debit side." },
    { number: 10, kind: "Objective", prompt: "A business pays a supplier ₦20,000 by cheque. Which entry records the payment in the cash book?", options: ["a credit of ₦20,000 in the bank column", "a debit of ₦20,000 in the bank column", "a credit of ₦20,000 in the cash column", "a debit of ₦20,000 in the discount column"], answer: "A", explanation: "A payment by cheque reduces the bank balance, so the bank column is credited on the credit side." },
    { number: 11, kind: "Objective", prompt: "An overdraft is best described as money", options: ["owed to the bank by the business", "owed to the business by the bank", "held as a surplus in the bank", "allowed as a discount by the bank"], answer: "A", explanation: "An overdraft is borrowing from the bank, so the business owes that money to the bank." },
    { number: 12, kind: "Objective", prompt: "At the start of a period a business has ₦8,000 in its bank account. Where is this balance brought down in the bank column?", options: ["The cash column, credit side", "The bank column, credit side", "The discount column, debit side", "The bank column, debit side"], answer: "D", explanation: "A positive bank balance is a debit balance, so it is brought down as Balance b/d on the debit side." },
    { number: 13, kind: "Objective", prompt: "Stationery bought with cash is entered in the cash book as", options: ["a debit in the cash column", "a credit in the cash column", "a debit in the bank column", "a credit in the discount column"], answer: "B", explanation: "Cash goes out of the business, so the cash column is credited." },
    { number: 14, kind: "Objective", prompt: "A business has an overdraft at the end of a period. Where is the overdraft balance carried down in the bank column?", options: ["In the discount column", "Balance c/d on the credit side", "Balance c/d on the debit side", "It is not recorded"], answer: "C", explanation: "The credit side is larger, so the Balance c/d is placed on the debit side to make both sides agree." },
    { number: 15, kind: "Objective", prompt: "After balancing, the two sides of the cash column total the same amount. This is because", options: ["the contra entries are deducted", "the discount column is added in", "the balance c/d makes both sides agree", "the cheques are cancelled"], answer: "C", explanation: "The balance c/d is entered on the side with the smaller total, so the totals on both sides match." },
    { number: 16, kind: "Theory", prompt: "Explain what happens when a customer’s cheque is dishonoured after it has been paid into the bank. Show the entries in the cash book and in the customer’s account.", answer: "The bank column already has a debit for the cheque. When the cheque is dishonoured, the cash book shows a credit of the same amount in the bank column, reversing the earlier entry. The customer’s account is debited with the same amount, because the customer again owes the money." },
    { number: 17, kind: "Theory", prompt: "Explain why an overdraft is shown as a balance c/d on the debit side and brought down on the credit side.", answer: "An overdraft means the credit total of the bank column is larger than its debit total. The balance c/d is therefore placed on the debit side so that both sides agree. It is brought down on the credit side next period, because an overdraft is a credit balance." },
    { number: 18, kind: "Theory", prompt: "The debit side of a bank column totals ₦59,000 and the credit side totals ₦76,000 before the balance is entered. Calculate the overdraft and show where it is entered.", answer: "₦76,000 − ₦59,000 = ₦17,000. The overdraft of ₦17,000 is entered as Balance c/d on the debit side, so that both sides total ₦76,000. It is brought down as Balance b/d on the credit side in the next period." },
    { number: 19, kind: "Theory", prompt: "Explain why stationery bought in cash is credited to the cash column and not debited to the bank column.", answer: "Stationery is paid for in cash, so cash goes out of the business. Money leaving the cash account is a credit in the cash column. The bank is not involved in the payment, so the bank column is not changed." },
    { number: 20, kind: "Theory", prompt: "Explain how balancing the cash book helps a business check the cash it holds at the end of a period.", answer: "The cash column is totalled on both sides and the balance c/d is found. This balance should agree with the cash physically counted on hand. Any difference shows a missing entry or a wrong amount, which the business must find before preparing its accounts." },
  ] as PracticeQuestion[],
};
