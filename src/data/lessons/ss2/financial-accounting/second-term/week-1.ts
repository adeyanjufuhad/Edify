import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFinancialAccountingWeek1: Lesson = {
  id: "ss2-second-financial-accounting-week-1",
  week: "Week 01",
  title: "Single entry: opening and closing capital",
  subtitle: "Find capital from a statement of affairs, adjust it for drawings and additional capital, and work out the profit or loss in single entry.",
  source: "Written by Edify for the SS2 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain what capital is and calculate it as assets less liabilities.",
    "Prepare a statement of affairs and use it to find opening and closing capital.",
    "Explain drawings and additional capital, and adjust capital for each of them.",
    "Calculate the profit or loss of a single entry business using the capital formula.",
    "Check a profit figure by working back from opening capital to closing capital.",
  ],
  sections: [
    {
      heading: "1. What single entry records are",
      paragraphs: [
        "Single entry is a simple way of keeping business records. A trader using single entry records only one side of most transactions. The records usually show cash and bank transactions, the amounts customers owe to the business (debtors), and the amounts the business owes to suppliers (creditors). There are no full ledger accounts with a debit and a credit for every transaction. Many small traders keep records this way, so single entry records are also called incomplete records.",
        "Because the records are incomplete, the profit cannot be read straight from them. Instead, the trader compares the capital at the start of the year with the capital at the end, and then makes adjustments for money the owner put in and took out during the year.",
      ],
    },
    {
      heading: "2. Capital, assets and liabilities",
      paragraphs: [
        "Capital is the owner’s interest in the business. It is what the business is worth to the owner. It is found by taking the value of what the business owns and subtracting what it owes.",
      ],
      points: [
        "Capital = assets − liabilities.",
        "Assets are things the business owns, such as equipment, stock, debtors, cash and bank balances.",
        "Liabilities are amounts the business owes, such as creditors and bank loans.",
      ],
    },
    {
      heading: "3. The statement of affairs",
      paragraphs: [
        "A statement of affairs is a list of the assets and liabilities of a business on one particular date. The total of the assets less the total of the liabilities is the capital on that date. A trader prepares one at the start of the year to find the opening capital, and one at the end of the year to find the closing capital.",
        "The table below shows a statement of affairs at the start and at the end of the year for Mrs Bello’s provision shop. Both totals are added up and checked. Notice that the capital is the total of assets less creditors on each date.",
      ],
      table: {
        caption: "Mrs Bello’s statements of affairs (₦)",
        head: ["Item", "Start of year", "End of year"],
        rows: [
          ["Shop equipment", "₦120,000", "₦120,000"],
          ["Stock", "₦80,000", "₦95,000"],
          ["Debtors", "₦30,000", "₦45,000"],
          ["Cash and bank", "₦20,000", "₦60,000"],
          ["Total assets", "₦250,000", "₦320,000"],
          ["Less: creditors", "₦40,000", "₦35,000"],
          ["Capital (assets less creditors)", "₦210,000", "₦285,000"],
        ],
      },
    },
    {
      heading: "4. Drawings, additional capital and profit",
      paragraphs: [
        "Drawings are money or goods the owner takes out of the business for personal use. Drawings reduce the capital during the year. Additional capital is money or goods the owner puts into the business during the year. It increases the capital, but it is not profit, because it came from outside the business.",
        "Working back from the two capital figures gives the profit for the year. Drawings are added back to closing capital, because they reduced it. Additional capital is taken out, because it increased it without any trading.",
      ],
      points: [
        "Profit = closing capital + drawings − additional capital − opening capital.",
        "A negative answer means the business made a loss.",
        "Check: opening capital + profit + additional capital − drawings = closing capital.",
      ],
    },
    {
      heading: "5. Worked example: Mrs Bello’s shop",
      paragraphs: [
        "At the start of the year, Mrs Bello’s assets were ₦250,000 and her creditors were ₦40,000. Her opening capital is ₦250,000 − ₦40,000 = ₦210,000.",
        "During the year she took ₦36,000 out of the shop for household use, and she put in ₦15,000 of her own savings. At the end of the year her assets were ₦320,000 and her creditors were ₦35,000, so her closing capital is ₦320,000 − ₦35,000 = ₦285,000.",
        "Profit = ₦285,000 + ₦36,000 − ₦15,000 − ₦210,000 = ₦96,000.",
        "Check: ₦210,000 + ₦96,000 + ₦15,000 − ₦36,000 = ₦285,000. The two sides agree, so the profit for the year is ₦96,000.",
      ],
    },
    {
      heading: "6. Common mistakes",
      paragraphs: [
        "The most common mistake is to add drawings to capital in the wrong place, or to treat additional capital as profit. Both mistakes make the profit look larger than it really is. Use the check above every time. If the check does not agree, one of the signs is wrong.",
        "Keep the formula in the same order every time you use it. Write the opening capital last, so you can see it has been subtracted.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Capital is assets less liabilities, not assets plus liabilities.",
    "Drawings are added back to closing capital when the profit is calculated, because they reduced the capital.",
    "Additional capital is subtracted from closing capital, because it did not come from trading.",
    "A negative answer from the profit formula means a loss.",
    "A statement of affairs lists assets and liabilities at one date. It does not cover a period.",
    "Check the answer by working from opening capital to closing capital.",
  ],
  summary:
    "Single entry records show only one side of most transactions, so profit is found by comparing capital at two dates. Capital is assets less liabilities, and a statement of affairs is used to find it at the start and the end of the year. Profit equals closing capital plus drawings, less additional capital and opening capital. A negative figure means a loss.",
  quick: {
    intro: "Week 1 revision sheet. Capital, the statement of affairs and the profit formula.",
    blocks: [
      {
        heading: "1. Capital",
        points: [
          "Capital = assets − liabilities.",
          "A statement of affairs lists the assets and liabilities at one date.",
        ],
        warning: "Capital is not the same as total assets.",
      },
      {
        heading: "2. The profit formula",
        points: [
          "Profit = closing capital + drawings − additional capital − opening capital.",
          "Drawings are added back. Additional capital is taken out.",
        ],
      },
      {
        heading: "3. Loss and check",
        points: [
          "A negative answer means a loss.",
          "Check: opening capital + profit + additional capital − drawings = closing capital.",
        ],
        warning: "Never add additional capital to the profit.",
      },
    ],
    likely: [
      { question: "What is capital?", answer: "The owner’s interest in the business: assets less liabilities." },
      { question: "What is a statement of affairs?", answer: "A list of the assets and liabilities of a business at one date." },
      { question: "What are drawings?", answer: "Money or goods the owner takes out of the business for personal use." },
      { question: "How is profit found in single entry?", answer: "Closing capital + drawings − additional capital − opening capital." },
      { question: "What does a negative profit figure mean?", answer: "The business made a loss." },
      { question: "Why is additional capital subtracted?", answer: "It came from outside the business, not from trading." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Capital of a sole trader is the", options: ["total of all the business’s assets", "total of all amounts the business owes", "the owner’s interest: assets less liabilities", "cash kept in the business bank account"], answer: "C", explanation: "Capital is what the owner has in the business, found as assets less liabilities. It is not the total of the assets, and cash is only one of the assets." },
    { number: 2, kind: "Objective", prompt: "Single entry records are usually kept as", options: ["a full set of ledgers with a debit and a credit for every transaction", "a list of the owner’s drawings only", "a record of cash and bank transactions and of amounts owed to and by the business", "a trial balance prepared at the end of each month"], answer: "C", explanation: "Single entry records one side of most transactions, mainly cash and bank, debtors and creditors. Double entry is the system that records both sides of every transaction." },
    { number: 3, kind: "Objective", prompt: "A statement of affairs is", options: ["a list of income and expenses for a period", "a list of assets and liabilities at a particular date", "a record of receipts and payments for a period", "a schedule of the partners’ shares of profit"], answer: "B", explanation: "A statement of affairs is a snapshot of what the business owns and owes on one date. Income and expenses for a period belong to a different statement." },
    { number: 4, kind: "Objective", prompt: "A trader has assets of ₦250,000 and liabilities of ₦40,000 at the start of the year. Her opening capital is", options: ["₦210,000", "₦290,000", "₦250,000", "₦40,000"], answer: "A", explanation: "Capital = assets − liabilities. ₦250,000 − ₦40,000 = ₦210,000." },
    { number: 5, kind: "Objective", prompt: "On 31 December, a trader’s assets total ₦168,000 and her liabilities total ₦23,000. Her closing capital is", options: ["₦191,000", "₦23,000", "₦168,000", "₦145,000"], answer: "D", explanation: "Closing capital = ₦168,000 − ₦23,000 = ₦145,000." },
    { number: 6, kind: "Objective", prompt: "Which formula correctly gives the profit of a single entry business?", options: ["closing capital − opening capital + drawings + additional capital", "closing capital − drawings − opening capital − additional capital", "opening capital + drawings − closing capital", "closing capital + drawings − additional capital − opening capital"], answer: "D", explanation: "Drawings are added back because they reduced capital. Additional capital is taken out because it did not come from trading. Opening capital is then removed to leave the profit." },
    { number: 7, kind: "Objective", prompt: "Drawings are", options: ["money the owner puts into the business from outside", "money or goods the owner takes out of the business for personal use", "amounts owed by customers at the end of the year", "the value of the business premises"], answer: "B", explanation: "Drawings are withdrawals by the owner for personal use. They reduce the capital of the business." },
    { number: 8, kind: "Objective", prompt: "Additional capital introduced by the owner during the year is", options: ["deducted from the closing capital when the profit is calculated", "added to the profit for the year", "added to the closing capital before the profit is calculated", "ignored, because it is not recorded"], answer: "A", explanation: "Additional capital came from outside the business, not from trading. It must be removed from the closing capital before the profit is found." },
    { number: 9, kind: "Objective", prompt: "When the profit formula gives a negative figure, the business has", options: ["made a profit", "paid off all its creditors", "received a loan", "made a loss"], answer: "D", explanation: "A negative figure means the closing capital, after allowing for drawings and additional capital, is lower than the opening capital. That is a loss." },
    { number: 10, kind: "Objective", prompt: "Which of these is a liability of a trader?", options: ["stock of goods held for resale", "money owed to the business by a customer", "money owed to a supplier for goods bought on credit", "shop equipment used for selling"], answer: "C", explanation: "A liability is money the business owes. A supplier who has not yet been paid is a creditor, and the amount owed is a liability." },
    { number: 11, kind: "Objective", prompt: "A debtor is", options: ["a person to whom the business owes money", "a partner who has left the business", "a bank that lends money to the business", "a customer who owes money to the business"], answer: "D", explanation: "A debtor owes money to the business and is an asset. A creditor is someone the business owes money to, and is a liability." },
    { number: 12, kind: "Objective", prompt: "A trader’s opening capital is ₦90,000. Her profit for the year is ₦40,000, and she took ₦18,000 out for personal use. She put in no more capital. Her closing capital is", options: ["₦112,000", "₦148,000", "₦130,000", "₦72,000"], answer: "A", explanation: "Closing capital = opening capital + profit − drawings + additional capital. ₦90,000 + ₦40,000 − ₦18,000 = ₦112,000." },
    { number: 13, kind: "Objective", prompt: "A trader’s closing capital is ₦154,000. She took out ₦24,000 for personal use, put in ₦10,000 more capital, and her opening capital was ₦120,000. Her profit for the year is", options: ["₦48,000", "₦68,000", "₦24,000", "₦58,000"], answer: "A", explanation: "Profit = closing capital + drawings − additional capital − opening capital. ₦154,000 + ₦24,000 − ₦10,000 − ₦120,000 = ₦48,000." },
    { number: 14, kind: "Objective", prompt: "Closing capital is found by", options: ["adding all liabilities to all assets", "subtracting liabilities from assets", "subtracting assets from liabilities", "adding drawings to liabilities"], answer: "B", explanation: "Capital is the value of the assets less the liabilities. Liabilities are never added to assets to find capital." },
    { number: 15, kind: "Objective", prompt: "Which item is an asset in a statement of affairs?", options: ["creditors", "a bank overdraft", "shop equipment", "a loan from a relative"], answer: "C", explanation: "Shop equipment is owned by the business, so it is an asset. Creditors, a bank overdraft and a loan are all amounts owed, so they are liabilities." },
    { number: 16, kind: "Theory", prompt: "Explain what single entry bookkeeping is, and why a statement of affairs is needed to find the profit.", answer: "Single entry bookkeeping records only one side of most transactions, usually cash and bank, and the amounts owed to and by the business. It has no full set of double entry ledgers, so the profit cannot be read directly from the records. A statement of affairs lists the assets and liabilities at a date, so the capital can be found at the start and at the end of the year. The change in capital, adjusted for drawings and additional capital, gives the profit or loss." },
    { number: 17, kind: "Theory", prompt: "Define capital, and show how the opening capital is calculated from a statement of affairs.", answer: "Capital is the owner’s interest in the business, which is the value of the assets less the liabilities. To find opening capital, list all the assets and all the liabilities at the start of the year, add up the assets, add up the liabilities, and subtract the total liabilities from the total assets." },
    { number: 18, kind: "Theory", prompt: "Explain why drawings are added to closing capital, and why additional capital is subtracted, when the profit is calculated.", answer: "Drawings reduce the capital during the year, but they are not a loss from trading. Adding them back to closing capital gives the capital the business would have had if the owner had not taken them out. Additional capital increases the capital but it came from outside the business, so it is subtracted. That leaves only the increase in capital that came from trading." },
    { number: 19, kind: "Theory", prompt: "In Mrs Bello’s shop, name two assets and one liability that would appear in her statement of affairs.", answer: "Any two of shop equipment, stock, debtors, or cash and bank are assets. Creditors, which are the amounts owed to suppliers for goods bought on credit, are a liability." },
    { number: 20, kind: "Theory", prompt: "A trader uses the profit formula and gets a negative answer. What does this tell you, and how should the answer be shown?", answer: "A negative answer means the business made a loss for the year, because its capital fell after allowing for drawings and additional capital. The loss should be shown as a negative figure, or stated clearly as a loss, and it reduces the owner’s capital." },
  ] as PracticeQuestion[],
};
