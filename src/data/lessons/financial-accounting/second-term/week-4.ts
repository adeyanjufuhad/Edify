import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondFinancialAccountingWeek4: Lesson = {
  id: "ss1-second-financial-accounting-week-4",
  week: "Week 04",
  title: "Posting subsidiary books to the ledger",
  subtitle: "Transfer entries from the day books, returns books and cash book to the ledger, balance the accounts and set out a journal entry.",
  source: "Written by Edify for the SS1 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Name the subsidiary books and state which transactions each one records.",
    "Post the sales day book and the purchases day book to the ledger, individually and in total.",
    "Post the returns books and the discount columns of the cash book to the correct ledger accounts.",
    "Balance a ledger account and bring the balance down.",
    "Set out a journal entry in the correct format, with a narration.",
  ],
  sections: [
    {
      heading: "1. The subsidiary books",
      paragraphs: [
        "A business with many transactions does not write each one straight into the ledger. It first records them in subsidiary books, also called books of prime entry. The sales day book records credit sales of goods. The purchases day book records credit purchases of goods. The returns inward book records goods returned by customers, and the returns outward book records goods returned to suppliers. The cash book records all cash and bank transactions.",
        "After the subsidiary books are completed, their entries are posted to the ledger. A ledger account is one page or one account for a customer, a supplier, an expense or an income. Posting moves each figure from the day book into the right account.",
      ],
    },
    {
      heading: "2. Posting the sales and purchases day books",
      paragraphs: [
        "Each credit sale in the sales day book is posted to the customer’s account in the ledger, one customer at a time. The customer is debited, because the customer now owes more. At the end of the month the total of the sales day book is credited to the sales account, because sales are income. Individual customers are posted one by one, and only the total goes to the sales account.",
        "The purchases day book works the other way round. Each supplier is credited separately, because the business owes more to each supplier. The total of the purchases day book is debited to the purchases account. Example for March: the sales day book shows Ada ₦40,000 and Musa ₦25,000. Ada’s account is debited with ₦40,000, Musa’s account with ₦25,000, and the sales account is credited with the total of ₦65,000.",
      ],
    },
    {
      heading: "3. Posting returns and the cash book discount columns",
      paragraphs: [
        "The returns inward book records goods a customer sent back. Each customer’s account is credited individually, because the customer owes less. The total is debited to the sales returns account. The returns outward book is the mirror image: each supplier is debited individually and the total is credited to the purchases returns account.",
        "Receipts and payments in the cash book are posted to the customer and supplier accounts one at a time. The total of the discount column on the debit side is debited to the discount allowed account, because discount allowed is an expense. The total of the discount column on the credit side is credited to the discount received account, because discount received is income. The cash and bank accounts are not posted again, because the cash book is the cash and bank accounts.",
      ],
      points: [
        "Sales day book: each customer debited; total credited to sales.",
        "Purchases day book: each supplier credited; total debited to purchases.",
        "Returns inward: each customer credited; total debited to sales returns.",
        "Returns outward: each supplier debited; total credited to purchases returns.",
      ],
    },
    {
      heading: "4. Balancing a ledger account",
      paragraphs: [
        "To balance a ledger account, total the debit side and the credit side. Enter the difference as Balance c/d on the side with the smaller total, so that both sides agree. Then bring the balance down as Balance b/d on the side where it belongs for the next period. A customer’s account with a debit balance is money the customer still owes.",
        "The table below is Ada’s account for March. The opening debt is ₦15,000. Her sales of ₦40,000 are added to the debit side. Her return of ₦5,000, her payment of ₦38,000 and the discount of ₦2,000 are on the credit side. The debit total is ₦55,000 and the credit total, including the balance, is ₦55,000. Ada still owes ₦10,000 at 1 April.",
      ],
      table: {
        caption: "Ada’s account in the ledger for March (amounts in ₦)",
        head: ["Date", "Details", "₦", "Date", "Details", "₦"],
        rows: [
          ["1 Mar", "Balance b/d", "15,000", "6 Mar", "Returns inward book", "5,000"],
          ["4 Mar", "Sales day book", "40,000", "9 Mar", "Cash book", "38,000"],
          ["", "", "", "9 Mar", "Cash book, discount allowed", "2,000"],
          ["", "", "", "31 Mar", "Balance c/d", "10,000"],
          ["", "Total", "55,000", "", "Total", "55,000"],
          ["1 Apr", "Balance b/d", "10,000", "", "", ""],
        ],
      },
    },
    {
      heading: "5. The journal paper",
      paragraphs: [
        "The journal is used for entries that do not belong in any day book or in the cash book. Examples are an asset bought on credit, the opening entries of a new business, and corrections of errors. The journal has five columns: the date, the particulars, the folio, the debit amount and the credit amount.",
        "In each journal entry the account to be debited is written first, with its amount in the debit column. The account to be credited is written below, with its amount in the credit column and indented in print. A short narration explains why the entry was made. The table shows two entries. The first corrects ₦5,000 of stationery that was wrongly debited to purchases. The second records a motor van bought on credit from Obi.",
      ],
      table: {
        caption: "Journal of Mrs Bello’s shop, March (amounts in ₦)",
        head: ["Date", "Particulars", "Folio", "Dr (₦)", "Cr (₦)"],
        rows: [
          ["31 Mar", "Stationery account", "L 2", "5,000", ""],
          ["", "Purchases account", "L 3", "", "5,000"],
          ["", "Being stationery wrongly debited to purchases, now corrected", "", "", ""],
          ["31 Mar", "Motor van account", "L 7", "80,000", ""],
          ["", "Obi’s account", "L 9", "", "80,000"],
          ["", "Being a motor van bought on credit from Obi", "", "", ""],
          ["", "Total", "", "85,000", "85,000"],
        ],
      },
    },
  ],
  hiddenFacts: [
    "The total of the sales day book is credited to the sales account, and each customer is debited separately.",
    "The total of the purchases day book is debited to the purchases account, and each supplier is credited separately.",
    "Returns inward credit each customer and debit sales returns; returns outward do the reverse.",
    "Discount allowed total is debited and discount received total is credited in the ledger.",
    "The cash and bank accounts are not posted again, because the cash book is those accounts.",
    "A journal entry always has a narration, and its debit total equals its credit total.",
  ],
  summary:
    "Entries from the subsidiary books are posted to the ledger, with individual customers and suppliers posted one at a time and the totals posted to the sales, purchases, returns and discount accounts. A ledger account is balanced by finding the difference between its two sides and carrying it down. The journal records entries that belong in no day book, such as credit purchases of assets and corrections, and each entry has a narration.",
  quick: {
    intro: "Week 4 revision sheet. Posting the day books, returns and cash book, balancing a ledger account and the journal.",
    blocks: [
      {
        heading: "1. Day books",
        points: [
          "Sales day book: each customer debited, total credited to sales.",
          "Purchases day book: each supplier credited, total debited to purchases.",
        ],
      },
      {
        heading: "2. Returns and discount",
        points: [
          "Returns inward: each customer credited, total debited to sales returns.",
          "Returns outward: each supplier debited, total credited to purchases returns.",
          "Cash book discount: allowed debited, received credited, both in total.",
        ],
        warning: "Individual items are posted one at a time. Only the totals go to the sales and purchases accounts.",
      },
      {
        heading: "3. Balancing and the journal",
        points: [
          "Balance c/d goes on the side with the smaller total.",
          "The journal shows the debit first, then the credit, with a narration.",
        ],
      },
    ],
    likely: [
      { question: "Which book records credit sales?", answer: "The sales day book." },
      { question: "How is each customer posted from the sales day book?", answer: "Each customer is debited separately in his or her own account." },
      { question: "Where is the total of the sales day book posted?", answer: "A credit in the sales account." },
      { question: "Where is the total of the purchases day book posted?", answer: "A debit in the purchases account." },
      { question: "What does a returns inward entry do to a customer’s account?", answer: "It credits the customer’s account." },
      { question: "What is a narration in a journal entry?", answer: "A short explanation of why the entry was made." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which subsidiary book records credit sales of goods?", options: ["Purchases day book", "Sales day book", "Returns outward book", "Petty cash book"], answer: "B", explanation: "Credit sales of goods are first recorded in the sales day book." },
    { number: 2, kind: "Objective", prompt: "Which book records goods that customers have sent back to the business?", options: ["Purchases day book", "Returns outward book", "Returns inward book", "Cash book"], answer: "C", explanation: "Goods returned by customers come back into the business, so they are recorded in the returns inward book." },
    { number: 3, kind: "Objective", prompt: "Goods that the business sends back to a supplier are recorded in the", options: ["cash book", "returns inward book", "sales day book", "returns outward book"], answer: "D", explanation: "Goods sent back to suppliers are returns outward, so they are recorded in the returns outward book." },
    { number: 4, kind: "Objective", prompt: "In posting the sales day book, the total of the sales is", options: ["credited to the bank account", "debited to the sales account", "credited to the sales account", "debited to the discount allowed account"], answer: "C", explanation: "Sales is income, so the total of the sales day book is credited to the sales account." },
    { number: 5, kind: "Objective", prompt: "In posting the purchases day book, the total of the purchases is", options: ["debited to the purchases account", "credited to the purchases account", "debited to the bank account", "credited to the discount received account"], answer: "A", explanation: "Purchases are an expense, so the total of the purchases day book is debited to the purchases account." },
    { number: 6, kind: "Objective", prompt: "A credit sale to one customer in the sales day book is posted to the ledger by", options: ["debiting the sales account", "crediting the customer’s account", "debiting the bank account", "debiting that customer’s account"], answer: "D", explanation: "Each customer is debited in his or her own account, because the customer now owes more." },
    { number: 7, kind: "Objective", prompt: "The total of discount allowed in the cash book is posted to the ledger as", options: ["a debit in the discount received account", "a credit in the discount allowed account", "a debit in the discount allowed account", "a debit in the sales account"], answer: "C", explanation: "Discount allowed is an expense, so its total is debited to the discount allowed account." },
    { number: 8, kind: "Objective", prompt: "A customer’s account is debited when", options: ["the business pays a supplier", "the customer returns goods", "the customer pays cash", "the business sells goods to the customer on credit"], answer: "D", explanation: "A credit sale increases what the customer owes, so the customer’s account is debited. Returns and payments reduce the debt and are credits." },
    { number: 9, kind: "Objective", prompt: "The total of the returns inward book is posted to the ledger as", options: ["a debit in the sales returns account", "a credit in the sales returns account", "a credit in the sales account", "a debit in the purchases account"], answer: "A", explanation: "Sales returns reduce sales, so the total is debited to the sales returns account." },
    { number: 10, kind: "Objective", prompt: "The total of the returns outward book is posted to the ledger as", options: ["a debit in the purchases returns account", "a credit in the purchases returns account", "a debit in the sales account", "a credit in the bank account"], answer: "B", explanation: "Purchases returns reduce the cost of purchases, so the total is credited to the purchases returns account." },
    { number: 11, kind: "Objective", prompt: "When both sides of a ledger account have entries, how is its balance found?", options: ["by adding the two sides together", "by finding the difference between the two sides", "by copying the side with more entries", "by taking the smaller side as the balance"], answer: "B", explanation: "The balance is the difference between the two totals, carried down so that both sides agree." },
    { number: 12, kind: "Objective", prompt: "When a ledger account is balanced, the Balance c/d is entered on which side?", options: ["the debit side, whatever the totals", "the side with the larger total", "the side that has no entries", "the side with the smaller total"], answer: "D", explanation: "The balance is placed on the short side so that both totals agree." },
    { number: 13, kind: "Objective", prompt: "In a journal entry, the amount in the Dr column is entered against", options: ["the narration", "the account to be credited", "the account to be debited", "the folio number"], answer: "C", explanation: "The Dr column holds the amount of the account that is debited." },
    { number: 14, kind: "Objective", prompt: "A journal entry is used mainly for", options: ["correcting errors and recording entries that have no day book", "recording cash sales every day", "recording discount received on cheques", "recording petty cash vouchers"], answer: "A", explanation: "The journal is used for entries that do not belong in any day book or in the cash book, such as corrections and an asset bought on credit." },
    { number: 15, kind: "Objective", prompt: "The narration in a journal entry is", options: ["the amount of the entry", "a short explanation of why the entry was made", "the name of the bank", "the total of the discount column"], answer: "B", explanation: "The narration explains the reason for the entry and is written below it." },
    { number: 16, kind: "Theory", prompt: "Explain why each customer in the sales day book is posted separately, but the total is posted to the sales account.", answer: "Each customer has a separate account in the ledger, so each credit sale is debited to that customer’s account. The sales account is one account for all sales, so only the total of the sales day book is credited to it. This keeps each customer’s debt correct and the sales total in one place." },
    { number: 17, kind: "Theory", prompt: "Describe how the discount columns of the cash book are posted to the ledger.", answer: "The total of the discount column on the debit side is debited to the discount allowed account, because discount allowed is an expense. The total of the discount column on the credit side is credited to the discount received account, because discount received is income. The cash and bank accounts are not posted again, because the cash book holds those accounts." },
    { number: 18, kind: "Theory", prompt: "A customer owed ₦15,000 on 1 March. Sales were ₦40,000, returns ₦5,000, cash received ₦38,000 and discount allowed ₦2,000. Calculate the balance c/d.", answer: "Debit side: ₦15,000 + ₦40,000 = ₦55,000. Credit side: ₦5,000 + ₦38,000 + ₦2,000 = ₦45,000. Balance c/d = ₦55,000 − ₦45,000 = ₦10,000, which is a debit balance still owed by the customer." },
    { number: 19, kind: "Theory", prompt: "Explain the purpose of the journal and what each journal entry must show.", answer: "The journal records transactions that do not belong in any day book or in the cash book, such as opening entries, the purchase of an asset on credit and corrections of errors. Each entry shows the account to be debited and the account to be credited, the equal amounts of the debit and credit, and a narration that explains the entry." },
    { number: 20, kind: "Theory", prompt: "Explain why the cash and bank accounts are not posted again from the cash book to the ledger.", answer: "The cash book is itself the cash account and the bank account, so every receipt and payment is already recorded there. Posting them again would count them twice. Only items that affect other ledger accounts, such as the customers, suppliers and discount accounts, are posted from the cash book." },
  ] as PracticeQuestion[],
};
