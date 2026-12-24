import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondFinancialAccountingWeek3: Lesson = {
  id: "ss1-second-financial-accounting-week-3",
  week: "Week 03",
  title: "The petty cash book",
  subtitle: "Record small payments in an analysed petty cash book, work the imprest system and reimburse the amount spent.",
  source: "Written by Edify for the SS1 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "State what a petty cash book is, and explain the terms petty cashier, voucher, imprest and reimbursement.",
    "Explain the imprest system and how the fixed sum is restored at the end of a period.",
    "Show how a reimbursement is recorded in the petty cash book and in the main cash book.",
    "Prepare an analysed petty cash book from a list of payments and balance it.",
  ],
  sections: [
    {
      heading: "1. What a petty cash book is",
      paragraphs: [
        "A business pays many small bills in cash: bus fares, stationery, cleaning materials and postage stamps. Recording each of these in the main cash book would make it crowded and slow. So small payments are kept in a separate book called the petty cash book. Large payments still go through the main cash book or the bank.",
        "Some terms are used with the petty cash book. The petty cashier is the person who keeps the petty cash and makes the small payments. A voucher is a numbered document that proves a payment was made, and it is kept for checking. The imprest is the fixed sum of money given to the petty cashier at the start of a period. Another name for the imprest is the float. Reimbursement is the money paid to the petty cashier to replace what has been spent.",
      ],
    },
    {
      heading: "2. The imprest system",
      paragraphs: [
        "Under the imprest system, the petty cashier starts each period with the same fixed sum, say ₦10,000. Payments are made from this sum, and each one is recorded and supported by a voucher. At the end of the period, the total spent is found and the same amount is given back. This restores the imprest to its original figure.",
        "The system controls spending. The most cash that can be missing at any one time is the imprest, and every payment must have a voucher. If the petty cashier spent ₦6,200 in a week, the balance left is ₦3,800. The reimbursement of ₦6,200 restores the imprest, because ₦3,800 + ₦6,200 = ₦10,000.",
      ],
    },
    {
      heading: "3. Reimbursement in the two cash books",
      paragraphs: [
        "The imprest is first paid from the main cash book. In the main cash book it is entered on the credit side of the cash column, because money leaves the main cash. In the petty cash book it is entered on the receipts side, because money comes into the petty cash.",
        "Each later reimbursement follows the same pattern. The main cash book records the payment on its credit side, and the petty cash book records the amount received on its receipts side. The petty cash book is a separate book, not a second column of the main cash book, so the reimbursement is not a contra entry and is not marked C.",
      ],
    },
    {
      heading: "4. Analysing the payments",
      paragraphs: [
        "Each payment is entered in the total column and in one analysis column. The analysis columns sort the payments by type, such as travelling, stationery, cleaning and postage. A payment for a bus fare goes in the travelling column, and a payment for stationery goes in the stationery column.",
        "The total of the analysis columns must equal the total of the payments, without the balance c/d. The totals of the analysis columns are posted to the expense accounts in the ledger. This shows at the end of the period how much was spent on each type of small expense.",
      ],
      points: [
        "Enter every payment in the total column and one analysis column.",
        "The analysis totals must equal the total payments, excluding Balance c/d.",
        "The balance c/d goes on the payments side, so that both sides agree.",
      ],
    },
    {
      heading: "5. Worked example: a petty cash book for March",
      paragraphs: [
        "Mrs Eze, the petty cashier of Mrs Bello’s shop, received an imprest of ₦10,000 on 1 March. Five payments were made in the first week, each with a voucher numbered PC1 to PC5. The balance c/d is ₦4,600. Read the table, and check that the analysis columns add up to ₦5,400, which is the amount spent.",
      ],
      table: {
        caption: "Analysed petty cash book of Mrs Bello’s shop, March (amounts in ₦)",
        head: ["Date", "Details", "Voucher", "Receipts", "Total paid", "Travelling", "Stationery", "Cleaning", "Postage"],
        rows: [
          ["1 Mar", "Imprest received from the cashier", "", "10,000", "", "", "", "", ""],
          ["2 Mar", "Bus fare", "PC1", "", "1,200", "1,200", "", "", ""],
          ["3 Mar", "Stationery", "PC2", "", "1,800", "", "1,800", "", ""],
          ["4 Mar", "Cleaning materials", "PC3", "", "900", "", "", "900", ""],
          ["5 Mar", "Postage stamps", "PC4", "", "500", "", "", "", "500"],
          ["5 Mar", "Taxi fare", "PC5", "", "1,000", "1,000", "", "", ""],
          ["5 Mar", "Balance c/d", "", "", "4,600", "", "", "", ""],
          ["", "Total", "", "10,000", "10,000", "2,200", "1,800", "900", "500"],
          ["6 Mar", "Balance b/d", "", "4,600", "", "", "", "", ""],
          ["6 Mar", "Reimbursement from the main cash book", "", "5,400", "", "", "", "", ""],
          ["", "Total", "", "10,000", "", "", "", "", ""],
        ],
      },
    },
  ],
  hiddenFacts: [
    "The imprest is a fixed sum given to the petty cashier at the start of the period.",
    "The reimbursement equals the total amount spent, so that the imprest is restored.",
    "Balance c/d in the petty cash book goes on the payments side.",
    "Balance b/d in the petty cash book goes on the receipts side of the next period.",
    "The reimbursement is credited in the main cash book and entered on the receipts side of the petty cash book. It is not marked C.",
    "The analysis columns total the payments, excluding the balance c/d.",
  ],
  summary:
    "The petty cash book records small payments, supported by numbered vouchers, under the imprest system. A fixed sum is given to the petty cashier, and the amount spent is reimbursed at the end of each period to restore it. The reimbursement appears on the receipts side of the petty cash book and on the credit side of the main cash book, with no C. The analysis columns sort each payment by type, and their totals are posted to the expense accounts.",
  quick: {
    intro: "Week 3 revision sheet. Imprest, reimbursement and the analysed petty cash book.",
    blocks: [
      {
        heading: "1. Key terms",
        points: [
          "Petty cashier: keeps the petty cash and makes small payments.",
          "Voucher: numbered proof of a payment.",
          "Imprest or float: the fixed sum given at the start of a period.",
        ],
      },
      {
        heading: "2. The imprest system",
        points: [
          "Reimbursement = amount spent. It restores the imprest.",
          "Balance c/d on the payments side; Balance b/d on the receipts side.",
        ],
        warning: "The reimbursement is not the balance left in hand. It is the amount spent.",
      },
      {
        heading: "3. Analysis",
        points: [
          "Each payment goes in the total column and in one analysis column.",
          "The analysis columns total the payments, excluding Balance c/d.",
        ],
      },
    ],
    likely: [
      { question: "What is the imprest?", answer: "The fixed sum given to the petty cashier at the start of a period." },
      { question: "What is a voucher?", answer: "A numbered document that proves a payment was made." },
      { question: "How much is reimbursed at the end of a period?", answer: "The total amount spent, which restores the imprest." },
      { question: "Where is the reimbursement entered in the petty cash book?", answer: "On the receipts side." },
      { question: "Where is the reimbursement entered in the main cash book?", answer: "On the credit side of the cash column of the main cash book, with no C." },
      { question: "What must the analysis columns equal?", answer: "The total payments, excluding the balance c/d." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The person who keeps petty cash and makes small payments from it is the", options: ["chief accountant", "petty cashier", "receiving clerk", "external auditor"], answer: "B", explanation: "The petty cashier looks after the petty cash and makes the small payments." },
    { number: 2, kind: "Objective", prompt: "The fixed sum of money given to the petty cashier at the start of a period is called the", options: ["discount", "voucher", "reimbursement", "imprest"], answer: "D", explanation: "The imprest is the fixed amount that is restored at the end of each period." },
    { number: 3, kind: "Objective", prompt: "A numbered written proof of a small payment, kept for checking, is called a", options: ["voucher", "ledger", "day book", "contra entry"], answer: "A", explanation: "A voucher is the document that proves a payment was made and is kept so that it can be checked." },
    { number: 4, kind: "Objective", prompt: "The money paid into petty cash to bring the imprest back to its original amount is called", options: ["a bank overdraft", "discount received", "reimbursement", "a dishonoured cheque"], answer: "C", explanation: "Reimbursement is the money paid to the petty cashier to replace the amount spent." },
    { number: 5, kind: "Objective", prompt: "An imprest of ₦10,000 was given at the start of a period and ₦6,200 was spent. How much is reimbursed to restore the imprest?", options: ["₦3,800", "₦10,000", "₦6,200", "₦16,200"], answer: "C", explanation: "The reimbursement equals the amount spent, ₦6,200. The balance of ₦3,800 plus ₦6,200 restores the imprest to ₦10,000." },
    { number: 6, kind: "Objective", prompt: "An imprest of ₦10,000 was given and the balance c/d after payments is ₦4,600. How much was spent?", options: ["₦5,400", "₦4,600", "₦10,000", "₦14,600"], answer: "A", explanation: "₦10,000 − ₦4,600 = ₦5,400. This is the total of the payments made in the period." },
    { number: 7, kind: "Objective", prompt: "In a petty cash book, the balance carried down at the end of the period is entered on which side?", options: ["The receipts side only", "The payments side, so that the two sides agree", "The analysis columns only", "It is not entered"], answer: "B", explanation: "The balance c/d is placed on the payments side so that the total of the payments side equals the total of the receipts side." },
    { number: 8, kind: "Objective", prompt: "The reimbursement of petty cash is recorded in the main cash book on the", options: ["credit side, in the discount column", "debit side, in the bank column", "debit side, in the cash column", "credit side, in the cash column"], answer: "D", explanation: "Money leaves the main cash book to go to petty cash, so it is credited in the cash column, with no C." },
    { number: 9, kind: "Objective", prompt: "A bus fare of ₦1,200 paid from petty cash is entered in which columns?", options: ["the bank column of the main cash book", "the stationery column only", "the receipts column only", "the total column and the travelling column"], answer: "D", explanation: "Every payment is entered in the total column and in the analysis column that matches its type, here travelling." },
    { number: 10, kind: "Objective", prompt: "In an analysed petty cash book, the total of the analysis columns should equal", options: ["the imprest amount", "the total of the payments, excluding the balance c/d", "the total of the receipts column", "the balance brought down"], answer: "B", explanation: "The analysis columns share out the payments only, so their total equals the payments made, not the balance left in hand." },
    { number: 11, kind: "Objective", prompt: "The main reason for using an imprest system is to", options: ["increase the discount received", "avoid keeping any vouchers", "pay large suppliers in cash", "control small cash spending by keeping a fixed sum"], answer: "D", explanation: "A fixed sum limits the cash held for small payments, and every payment must be supported by a voucher." },
    { number: 12, kind: "Objective", prompt: "Which of these is most suitable to pay from petty cash?", options: ["bus fare for a messenger", "rent for a whole year", "a supplier’s account of ₦250,000", "a new delivery van"], answer: "A", explanation: "Small everyday expenses such as bus fares are paid from petty cash. Large payments go through the main cash book or the bank." },
    { number: 13, kind: "Objective", prompt: "At the start of a new period, the petty cash balance is brought down on which side of the petty cash book?", options: ["The receipts side", "The payments side", "The bank column", "The discount column"], answer: "A", explanation: "The balance brought down is money in hand for the new period, so it is entered on the receipts side." },
    { number: 14, kind: "Objective", prompt: "The main purpose of recording a voucher number against each petty cash payment is to", options: ["increase the cash held in hand", "allow each payment to be traced and checked", "record the discount received", "show the bank balance"], answer: "B", explanation: "A voucher number links each payment to its proof, so that the payment can be traced and checked." },
    { number: 15, kind: "Objective", prompt: "A petty cash imprest of ₦20,000 is given and ₦13,750 is paid out in the period. What is the balance carried down?", options: ["₦20,000", "₦13,750", "₦6,250", "₦33,750"], answer: "C", explanation: "₦20,000 − ₦13,750 = ₦6,250. This is the cash left in hand at the end of the period." },
    { number: 16, kind: "Theory", prompt: "Explain the imprest system and state two advantages of using it.", answer: "Under the imprest system, the petty cashier starts each period with a fixed sum. At the end of the period the amount spent is reimbursed, which restores the fixed sum. Two advantages are that the cash held is limited, and that every payment needs a voucher, which makes control and checking easier." },
    { number: 17, kind: "Theory", prompt: "Define the terms petty cashier, voucher and reimbursement.", answer: "The petty cashier is the person who keeps the petty cash and makes small payments. A voucher is a numbered document that proves a payment was made and is kept for checking. Reimbursement is the money paid into the petty cash to replace the amount spent, so that the imprest is restored." },
    { number: 18, kind: "Theory", prompt: "The imprest is ₦15,000 and payments in a week total ₦9,250. Calculate the balance c/d and the reimbursement needed.", answer: "₦15,000 − ₦9,250 = ₦5,750 is the balance c/d. The reimbursement needed is ₦9,250, the amount spent. The balance of ₦5,750 plus the reimbursement of ₦9,250 restores the imprest to ₦15,000." },
    { number: 19, kind: "Theory", prompt: "Explain how a reimbursement appears in both the petty cash book and the main cash book.", answer: "In the petty cash book the reimbursement is entered on the receipts side, because money comes into the petty cash. In the main cash book it is entered on the credit side of the cash column, because money leaves the main cash. It is not a contra entry, because the petty cash book is a separate book, so no C is written." },
    { number: 20, kind: "Theory", prompt: "Explain why the petty cash book is analysed into columns.", answer: "The analysis columns sort each small payment by type, such as travelling, stationery, cleaning and postage. The totals of these columns show how much was spent on each type of expense, and they are posted to the expense accounts in the ledger. This shows where the small amounts of cash are going." },
  ] as PracticeQuestion[],
};
