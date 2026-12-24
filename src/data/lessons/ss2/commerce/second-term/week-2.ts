import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondCommerceWeek2: Lesson = {
  id: "ss2-second-commerce-week-2",
  week: "Week 02",
  title: "Credit",
  subtitle: "What credit means, where buyers get it, the instruments that record it, and its merits and demerits for buyers and sellers.",
  source: "Written by Edify for the SS2 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define credit and explain the parties involved in a credit transaction.",
    "Mention and discuss the sources of credit available to buyers.",
    "Link each source of credit to the credit instrument that records it.",
    "Discuss the functions of credit to both buyers and sellers.",
    "Discuss the disadvantages of credit to both buyers and sellers.",
  ],
  sections: [
    {
      heading: "1. Meaning of credit",
      paragraphs: [
        "Credit is the arrangement by which goods, services or money are given now and paid for later. The person who receives the benefit now is the debtor. The person who gives it, and waits for payment, is the creditor. Credit is based on trust. The creditor believes that the debtor will pay on the agreed date.",
        "A credit sale is a sale where the buyer takes the goods now and pays later. A buyer who takes goods on credit is said to be buying on account or buying on trade credit. Credit can also mean a loan of money, which is given by a bank or a finance house and repaid with interest.",
      ],
    },
    {
      heading: "2. Sources of credit to buyers",
      paragraphs: [
        "Trade credit is given by a supplier, who allows the buyer to pay for goods within an agreed period, such as 30 days. It is a widely used source of credit for traders. A bank overdraft allows a customer to withdraw more money than is in the current account, up to an agreed limit. Interest is charged only on the amount overdrawn.",
        "A bank loan is a fixed sum lent for a fixed period and repaid in instalments with interest. A mortgage is a loan to buy property, where the property itself is given to the lender as security. Hire purchase lets a buyer take goods by paying a deposit and then instalments, and the goods remain the property of the seller until the last instalment is paid. Credit cards and cooperative or microfinance loans are other sources.",
      ],
      table: {
        caption: "Sources of credit and the instruments that record them",
        head: ["Source of credit", "Credit instrument", "Typical use"],
        rows: [
          ["Trade credit from a supplier", "Invoice, trade bill or bill of exchange", "Buying stock for resale"],
          ["Bank overdraft", "Agreed overdraft facility", "Short-term cash needs"],
          ["Bank loan", "Promissory note or loan agreement", "A fixed sum for a fixed period"],
          ["Mortgage", "Mortgage deed", "Buying a house or land"],
          ["Hire purchase", "Hire purchase agreement", "Buying furniture, vehicles or equipment"],
          ["Credit card", "Credit card agreement", "Small purchases within a limit"],
        ],
      },
    },
    {
      heading: "3. Functions of credit",
      paragraphs: [
        "For buyers, credit lets them obtain goods and services without paying all the cash at once. It helps a trader to buy stock, sell it and pay from the proceeds. It spreads the cost of expensive items over time, so a family can own a car or a home sooner.",
        "For sellers, credit helps to increase sales, because customers who cannot pay cash can still buy. It helps a business to compete with other sellers who offer credit. It builds customer loyalty, since regular customers are likely to return. Credit sales can also help a seller to sell at a higher price, because the buyer is paying for the convenience of time.",
      ],
    },
    {
      heading: "4. Instruments that record credit",
      paragraphs: [
        "A credit instrument is a written document that records a credit agreement. A bill of exchange is an order written by the seller, asking the buyer to pay a fixed sum on a fixed future date. The buyer accepts it by signing it. A promissory note is a written promise by the buyer to pay a fixed sum at a stated date. A hire purchase agreement sets out the deposit, the instalments and the ownership terms.",
        "An overdraft is a facility rather than an instrument, but it is agreed in writing between the bank and the customer. Each instrument matches the type of credit it supports, so a student who is asked which instrument goes with which source should think about who is lending and what is being bought.",
      ],
    },
    {
      heading: "5. Disadvantages of credit",
      paragraphs: [
        "For buyers, credit can lead to debt, especially when repayments are more than the income can bear. Interest can make the final price much higher than the cash price. A buyer who fails to pay a mortgage can lose the property. Buyers may also be tempted to spend more than they need.",
        "For sellers, credit can lead to bad debts, where a customer never pays. Money is tied up in debtors, which can cause cash-flow problems, so that the business cannot pay its own bills. The seller also bears the cost of sending reminders and collecting debts, and of keeping records of who owes what.",
      ],
    },
    {
      heading: "6. Worked example: interest on an overdraft",
      paragraphs: [
        "Mrs Bello’s provision shop has an overdraft of ₦200,000 at an interest rate of 20% a year. The interest for one year is 20% of ₦200,000, which is ₦40,000. If she is overdrawn for only half the year, the interest is 20% of ₦200,000 × ½ = ₦20,000, provided the overdraft stays at the same amount.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Credit is goods, services or money given now and paid for later.",
    "Trade credit is the credit a supplier gives by letting the buyer pay for goods later.",
    "A bill of exchange is written by the seller and accepted by the buyer.",
    "A promissory note is a written promise by the buyer to pay.",
    "In hire purchase, the goods remain the property of the seller until the last instalment is paid.",
    "Interest on an overdraft is charged only on the amount overdrawn.",
  ],
  summary:
    "Credit gives goods, services or money now and collects payment later, and it is based on trust. Buyers can get credit from suppliers, banks, mortgage lenders, hire purchase firms and credit cards. Each source is recorded in a credit instrument, such as a bill of exchange, a promissory note or a hire purchase agreement. Credit helps buyers to obtain goods and helps sellers to increase sales, but it can lead to debt and bad debts.",
  quick: {
    intro: "Week 2 revision sheet. Credit, its sources, instruments, merits and demerits.",
    blocks: [
      {
        heading: "1. Meaning and sources",
        points: [
          "Credit: goods, services or money now, payment later.",
          "Sources: trade credit, bank overdraft, bank loan, mortgage, hire purchase, credit card.",
        ],
      },
      {
        heading: "2. Instruments",
        points: [
          "Bill of exchange: written by the seller, accepted by the buyer.",
          "Promissory note: written by the buyer, a promise to pay.",
          "Hire purchase agreement: deposit, instalments and ownership terms.",
        ],
        warning: "A bill of exchange is written by the seller. A promissory note is written by the buyer.",
      },
      {
        heading: "3. Merits and demerits",
        points: [
          "Buyers: get goods now and spread payments. Risk: debt and high interest.",
          "Sellers: increase sales and loyalty. Risk: bad debts and cash-flow problems.",
        ],
      },
    ],
    likely: [
      { question: "What is credit?", answer: "The supply of goods, services or money now, with payment made later." },
      { question: "Which source of credit comes from a supplier who lets the buyer pay later?", answer: "Trade credit from a supplier." },
      { question: "Who writes a bill of exchange?", answer: "The seller, and the buyer accepts it." },
      { question: "What is a promissory note?", answer: "A written promise by the buyer to pay a fixed sum on a stated date." },
      { question: "Who owns the goods in hire purchase until the last instalment?", answer: "The seller." },
      { question: "What is one disadvantage of credit to a seller?", answer: "Bad debts, where customers never pay." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Credit is best defined as", options: ["money paid in advance for goods not yet ordered", "goods, services or money given now and paid for later", "a free gift given by a seller to a customer", "the price of goods in the market"], answer: "B", explanation: "Credit is the supply of goods, services or money now, with payment made later." },
    { number: 2, kind: "Objective", prompt: "The person who receives goods on credit and pays later is called the", options: ["banker", "creditor", "debtor", "agent"], answer: "C", explanation: "The debtor receives the benefit now and owes payment. The creditor gives the credit and waits for payment." },
    { number: 3, kind: "Objective", prompt: "Which source of credit comes from a supplier who lets the buyer pay for goods later?", options: ["a government grant", "trade credit from a supplier", "a loan from a friend abroad", "a loan from a cooperative society"], answer: "B", explanation: "Trade credit from a supplier lets a trader pay for stock after the goods are received." },
    { number: 4, kind: "Objective", prompt: "A bank overdraft allows a customer to", options: ["withdraw more money than is in the account, up to an agreed limit", "receive a long-term loan from the bank with fixed instalments", "buy shares in the bank", "avoid paying interest on all money"], answer: "A", explanation: "An overdraft lets a customer withdraw beyond the balance, up to an agreed limit, and pay interest on the amount overdrawn." },
    { number: 5, kind: "Objective", prompt: "A mortgage is a loan given to buy property, and the property is", options: ["exempt from any repayment", "sold to the bank for cash", "rented out by the bank", "given to the lender as security"], answer: "D", explanation: "In a mortgage the property is held as security for the loan." },
    { number: 6, kind: "Objective", prompt: "In hire purchase, the goods remain the property of the", options: ["buyer, once the deposit has been paid", "buyer from the first day", "bank that lends the money", "seller until the last instalment is paid"], answer: "D", explanation: "In hire purchase the seller keeps ownership until the buyer has paid all the instalments." },
    { number: 7, kind: "Objective", prompt: "A bill of exchange is written by the", options: ["bank, as a receipt for cash", "buyer, promising to pay on demand", "seller, asking the buyer to pay on a fixed future date", "shipping company, as a receipt for goods"], answer: "C", explanation: "A bill of exchange is an order written by the seller and accepted by the buyer." },
    { number: 8, kind: "Objective", prompt: "A promissory note is a written", options: ["promise by the buyer to pay a fixed sum at a stated date", "order by the seller to a shipping company", "receipt for cash paid to a supplier", "instruction to a bank to pay regular bills"], answer: "A", explanation: "A promissory note is a written promise by the buyer to pay a fixed sum on a stated date." },
    { number: 9, kind: "Objective", prompt: "An overdraft of ₦200,000 charged at 20% a year costs in interest for one year", options: ["₦20,000", "₦40,000", "₦4,000", "₦400,000"], answer: "B", explanation: "20% of ₦200,000 is 0.20 × ₦200,000 = ₦40,000 for one year." },
    { number: 10, kind: "Objective", prompt: "A function of credit to a seller is that it", options: ["reduces the number of sales returns from customers", "helps to increase sales to customers who cannot pay cash", "guarantees that every debt is paid", "stops the seller from selling on credit"], answer: "B", explanation: "Credit allows customers without cash to buy, which can increase the seller’s sales." },
    { number: 11, kind: "Objective", prompt: "A function of credit to a buyer is that it", options: ["lets the buyer obtain goods without paying all the cash at once", "makes the buyer pay the cash price at the start", "gives the buyer a fixed profit on each purchase made", "gives the buyer ownership of the seller’s shop"], answer: "A", explanation: "Credit spreads the payment for goods or services over time, so buyers can obtain them sooner." },
    { number: 12, kind: "Objective", prompt: "A disadvantage of credit to a seller is", options: ["a fall in the cost of stock", "a rise in the number of customers", "bad debts, where a customer never pays", "an end to all competition"], answer: "C", explanation: "Bad debts and tied-up cash are the main risks of credit to a seller." },
    { number: 13, kind: "Objective", prompt: "A disadvantage of credit to a buyer is that it can", options: ["make the buyer’s bank balance grow each month", "reduce the price of goods by the amount of interest", "make the goods free of charge", "lead to debt and a total cost higher than the cash price"], answer: "D", explanation: "Interest and repayments can make the total cost higher than the cash price, and debt can build up." },
    { number: 14, kind: "Objective", prompt: "A written document that records a credit agreement is called a", options: ["stock card", "credit instrument", "bank statement", "price list"], answer: "B", explanation: "A credit instrument, such as a bill of exchange or promissory note, records a credit agreement in writing." },
    { number: 15, kind: "Objective", prompt: "A mortgage is most closely linked with which purpose?", options: ["buying office stationery", "paying daily wages", "buying a house or land", "paying a telephone bill"], answer: "C", explanation: "A mortgage is a long-term loan to buy property such as a house or land." },
    { number: 16, kind: "Theory", prompt: "Explain what is meant by credit, and identify the debtor and the creditor in a credit sale.", answer: "Credit is the supply of goods, services or money now, with payment made later, and it is based on trust. In a credit sale, the buyer who takes the goods and pays later is the debtor. The seller who supplies the goods and waits for payment is the creditor." },
    { number: 17, kind: "Theory", prompt: "Explain the link between two sources of credit and the credit instruments that record them.", answer: "A supplier who gives trade credit may record the sale with an invoice or a bill of exchange, which the buyer accepts. A bank loan is usually recorded in a loan agreement and a promissory note signed by the borrower. Each instrument matches the source of credit that it records." },
    { number: 18, kind: "Theory", prompt: "Discuss two functions of credit to sellers.", answer: "Credit helps sellers to increase sales, because customers who have no cash can still buy. It also helps a business to compete with other sellers who offer credit, and it can build customer loyalty, since regular customers are likely to come back." },
    { number: 19, kind: "Theory", prompt: "Discuss two disadvantages of credit to buyers.", answer: "Credit can lead to debt, especially if repayments are more than the buyer can afford. Interest and charges can make the total price much higher than the cash price. A buyer who cannot pay a mortgage or hire purchase may lose the property." },
    { number: 20, kind: "Theory", prompt: "Mrs Bello’s shop has an overdraft of ₦200,000 at 20% a year. Calculate the interest for six months, and explain one reason a bank might ask for security.", answer: "Interest for a full year is 20% of ₦200,000, which is ₦40,000. For six months it is half of this, which is ₦20,000, if the overdraft stays at ₦200,000. A bank may ask for security, such as property or a guarantee, so that it can recover the money if the customer does not repay." },
  ] as PracticeQuestion[],
};
