import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFinancialAccountingWeek8: Lesson = {
  id: "ss2-second-financial-accounting-week-8",
  week: "Week 08",
  title: "Introduction to partnership accounts",
  subtitle: "Define a partnership, read the terms of a partnership deed, apply the rules that apply without an agreement, and compare the fixed and fluctuating capital methods.",
  source: "Written by Edify for the SS2 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a partnership and describe the types a student is likely to meet.",
    "Explain the terms used in a partnership deed: profit-sharing ratio, interest on capital, salary, interest on drawings and interest on a partner’s loan.",
    "State the rules that apply to profits, salaries, interest on capital and loans when there is no agreement.",
    "Distinguish between appropriations of profit and expenses in a partnership.",
    "Differentiate between the fixed capital method and the fluctuating capital method.",
  ],
  sections: [
    {
      heading: "1. What a partnership is",
      paragraphs: [
        "A partnership is a business carried on by two or more persons together, with a view to making a profit. The partners bring in capital, share the work and share the profit or loss. Unlike a limited company, a partnership is not a separate legal body from its partners, so the partners are personally liable for the debts of the business in an ordinary partnership.",
        "Partnership accounts are prepared for the same reasons as sole trader accounts: to show the profit, the capital of each partner and what the business owns and owes. The extra work is in sharing the profit between the partners correctly.",
      ],
    },
    {
      heading: "2. Types of partnership",
      paragraphs: [
        "The ordinary partnership, also called a general partnership, is the type a student meets most often. Every partner takes part in the business and is liable for its debts without limit.",
        "A limited partnership has two kinds of partner. At least one partner runs the business and is liable without limit, while other partners, who put in money but do not take part in management, have their liability limited to the capital they put in. Schools mainly focus on the ordinary partnership in their accounts.",
      ],
    },
    {
      heading: "3. The partnership deed and its terms",
      paragraphs: [
        "The partnership deed, or partnership agreement, is the written agreement between the partners. It sets out how the business is run and how the profit is shared. Where the deed is silent on an item, the Partnership Act rules apply. The main terms are listed below, and each one changes the way the accounts are prepared.",
      ],
      points: [
        "Profit-sharing ratio: the agreed shares in which the partners divide the profit, such as 3:2 or 2:1:1.",
        "Interest on capital: an agreed percentage paid to each partner on the capital he or she has put in.",
        "Salary: a fixed amount agreed for a partner who works in the business.",
        "Interest on drawings: an agreed charge on money a partner takes out, which increases the profit shared.",
        "Interest on a partner’s loan: an agreed rate paid to a partner who has lent money to the business.",
      ],
    },
    {
      heading: "4. The rules when there is no agreement",
      paragraphs: [
        "When there is no partnership deed, or when the deed is silent, the rules in the Partnership Act are used in Nigerian schools. These rules are simple and must be learned exactly, because examiners often ask for them.",
      ],
      points: [
        "Profits and losses are shared equally between the partners.",
        "No partner is paid a salary.",
        "No partner receives interest on the capital he or she has put in.",
        "A partner who has lent money to the business receives interest on the loan at 5% a year.",
      ],
    },
    {
      heading: "5. Appropriations of profit and expenses",
      paragraphs: [
        "An expense is a cost of running the business, and it is charged in the trading or the profit and loss account before the net profit is found. An appropriation is a use of the net profit, which is shared out among the partners. Interest on capital, salaries and the share of profit are appropriations. They are not expenses, so they do not reduce the net profit that is found first.",
        "Interest on a partner’s loan is different. The loan is money the business owes to the partner, like any other borrowing, so the interest is an expense and it is charged before the net profit is found.",
      ],
      table: {
        caption: "Appropriations and expenses in a partnership",
        head: ["Item", "Type", "Where it is shown"],
        rows: [
          ["Interest on capital", "Appropriation of profit", "Appropriation account"],
          ["Salary to a partner", "Appropriation of profit", "Appropriation account"],
          ["Share of profit", "Appropriation of profit", "Appropriation account"],
          ["Interest on a partner’s loan", "Expense", "Profit and loss account, before net profit"],
          ["Drawings", "Not an expense; reduces the partner’s capital or current account", "Capital or current account"],
        ],
      },
    },
    {
      heading: "6. The fixed and fluctuating capital methods",
      paragraphs: [
        "A partnership can keep its capital accounts in one of two ways. In the fixed capital method, each partner’s capital account is kept at the same amount from year to year. All other items go through a separate current account. In the fluctuating capital method, there is one capital account for each partner, and every item, including profit, drawings and interest, goes through it, so the balance changes each year.",
      ],
      table: {
        caption: "Fixed capital method compared with fluctuating capital method",
        head: ["Feature", "Fixed capital method", "Fluctuating capital method"],
        rows: [
          ["Capital account", "Stays at the same amount", "Changes each year"],
          ["Current account", "Kept separately for profit, salary, interest and drawings", "Not kept; all items go through the capital account"],
          ["Drawings", "Recorded in the current account", "Recorded in the capital account"],
          ["Use", "The balance on the capital account is the same at each year end", "The balance on the capital account is the partner’s capital at the year end"],
        ],
      },
    },
    {
      heading: "7. Worked example: Ade and Bola",
      paragraphs: [
        "Ade’s capital is ₦200,000 under the fixed capital method. At the start of the year his current account had a credit balance of ₦5,000. His share of the profit for the year is ₦45,000, and he took ₦30,000 out for his own use. His current account at the end of the year is ₦5,000 + ₦45,000 − ₦30,000 = ₦20,000, which is carried down.",
      ],
      table: {
        caption: "Ade’s current account for the year (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Drawings", "₦30,000", "Balance brought down", "₦5,000"],
          ["Balance carried down", "₦20,000", "Share of profit", "₦45,000"],
          ["Total", "₦50,000", "Total", "₦50,000"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Without an agreement, partners share profits equally.",
    "Without an agreement, partners receive no salary and no interest on capital.",
    "Without an agreement, a partner who lends money to the business receives interest on the loan at 5% a year.",
    "Interest on capital, salaries and share of profit are appropriations of profit, not expenses.",
    "Interest on a partner’s loan is an expense, charged before the net profit is found.",
    "In the fixed capital method, the capital accounts stay the same, and the current accounts take the other items.",
  ],
  summary:
    "A partnership is a business carried on by two or more persons with a view to profit. The partnership deed sets out the profit-sharing ratio, interest, salaries and drawings, and the Partnership Act rules apply where the deed is silent. Interest on capital, salaries and share of profit are appropriations of profit, while interest on a partner’s loan is an expense. The fixed capital method keeps capital accounts constant and uses current accounts, while the fluctuating method uses one changing capital account.",
  quick: {
    intro: "Week 8 revision sheet. Partnership deed, rules without an agreement, and the two capital methods.",
    blocks: [
      {
        heading: "1. Without an agreement",
        points: [
          "Profits shared equally. No salary. No interest on capital.",
          "Interest on a partner’s loan is 5% a year.",
        ],
      },
      {
        heading: "2. Appropriation or expense",
        points: [
          "Appropriations: interest on capital, salary, share of profit.",
          "Expense: interest on a partner’s loan, charged before net profit.",
        ],
        warning: "Appropriations do not reduce net profit.",
      },
      {
        heading: "3. Capital methods",
        points: [
          "Fixed: capital stays the same. Current account takes the other items.",
          "Fluctuating: one capital account changes with every item.",
        ],
      },
    ],
    likely: [
      { question: "What is a partnership?", answer: "A business carried on by two or more persons together, with a view to profit." },
      { question: "How is profit shared when there is no agreement?", answer: "Equally between the partners." },
      { question: "What interest is paid on a partner’s loan without an agreement?", answer: "5% a year." },
      { question: "Is interest on capital an expense?", answer: "No. It is an appropriation of profit." },
      { question: "Is interest on a partner’s loan an expense?", answer: "Yes, charged before the net profit is found." },
      { question: "What changes in the fixed capital method?", answer: "Only the current account. The capital account stays the same." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A partnership is", options: ["a business owned and run by one person alone", "a club run for the benefit of its members", "a company with shares that can be bought and sold on the market", "a business carried on by two or more persons with a view to profit"], answer: "D", explanation: "A partnership is formed by two or more persons carrying on a business together to make a profit. A business owned by one person is a sole trader." },
    { number: 2, kind: "Objective", prompt: "A partnership deed is", options: ["a receipt given to the partners for their capital", "a written agreement setting out how the business is run", "a statement of affairs of the firm at a date", "a list of the firm’s customers and debtors"], answer: "B", explanation: "The partnership deed, or agreement, sets out the terms the partners have agreed for the business, such as profit sharing and interest." },
    { number: 3, kind: "Objective", prompt: "The profit-sharing ratio is", options: ["the ratio of drawings to capital", "the ratio of the firm’s debtors to its creditors", "the ratio in which the partners share the profit, as agreed", "the rate of interest charged on loans"], answer: "C", explanation: "The profit-sharing ratio is the agreed share of each partner, such as 3:2. It is used to share the profit left after the appropriations." },
    { number: 4, kind: "Objective", prompt: "Without a partnership agreement, the partners share profits", options: ["in proportion to their capital", "in proportion to their drawings", "equally", "according to the age of each partner"], answer: "C", explanation: "The Partnership Act rule used in schools is that profits and losses are shared equally when there is no agreement." },
    { number: 5, kind: "Objective", prompt: "Without an agreement, a partner who has lent money to the firm receives interest on the loan at", options: ["no rate, because interest on loans is not allowed", "the bank rate of the year", "10% a month", "5% a year"], answer: "D", explanation: "The rule for a partner’s loan without an agreement is 5% a year. A loan is not the same as capital." },
    { number: 6, kind: "Objective", prompt: "Without an agreement, a partner who puts capital into the firm", options: ["receives no interest on that capital", "receives a salary for the year", "receives interest on that capital at 5%", "is paid a fee by the other partners"], answer: "A", explanation: "Without an agreement, no interest is paid on capital, and no salary is paid to any partner." },
    { number: 7, kind: "Objective", prompt: "Interest on capital, salaries and a share of profit are", options: ["expenses charged before the gross profit", "appropriations of profit, shared out after the net profit is found", "liabilities shown on the balance sheet of the firm", "assets owned by the partnership at the year end"], answer: "B", explanation: "These items are uses of the profit. They are shared out in the appropriation account after the net profit is found." },
    { number: 8, kind: "Objective", prompt: "Interest on a partner’s loan to the firm is", options: ["an appropriation of profit shared by the partners", "an expense, charged before the net profit is found", "a drawing taken from the business by a partner", "a share of the capital put in by the partners"], answer: "B", explanation: "The money was borrowed from a partner, so the interest is a cost of the business. It is charged before the net profit is found." },
    { number: 9, kind: "Objective", prompt: "A partner’s salary is", options: ["an expense charged in the trading account", "a drawing taken from the business by a partner", "a payment made to an outside supplier for goods", "an appropriation of profit, shown in the appropriation account"], answer: "D", explanation: "A salary to a partner is a share of the profit, so it is an appropriation. It is not an expense of the business." },
    { number: 10, kind: "Objective", prompt: "The fixed capital method keeps", options: ["one capital account for each partner that changes every year", "no capital account at all, only a current account", "capital accounts kept at the same amount, with current accounts", "the drawings recorded in the capital account only"], answer: "C", explanation: "In the fixed capital method the capital stays the same, and the current account records profit shares, salaries, interest and drawings." },
    { number: 11, kind: "Objective", prompt: "In the fluctuating capital method, the capital account", options: ["stays the same every year, whatever the profit", "is kept as a current account only, with no capital", "is shown only on the balance sheet of the firm", "changes each year with profit share, drawings and interest"], answer: "D", explanation: "The fluctuating method uses one capital account for each partner, and every item goes through it, so the balance changes." },
    { number: 12, kind: "Objective", prompt: "A partner’s drawings are", options: ["amounts taken out of the business by the partner", "amounts the partner puts into the business", "the partner’s share of profit", "interest paid on the partner’s capital"], answer: "A", explanation: "Drawings are withdrawals by a partner. They reduce the capital or current account, and they are not an expense of the business." },
    { number: 13, kind: "Objective", prompt: "A limited partnership differs from an ordinary partnership because", options: ["all its partners must be companies", "it cannot make a profit from its trade", "some partners’ liability is limited to the capital they put in", "it has no written agreement between the partners"], answer: "C", explanation: "In a limited partnership, the liability of some partners is limited to their capital. In an ordinary partnership, all partners are liable without limit." },
    { number: 14, kind: "Objective", prompt: "A partner’s capital contribution is", options: ["the profit the partner shares each year", "the value a partner puts into the firm at the start", "the drawings the partner takes out each year", "the loan the firm makes to the partner"], answer: "B", explanation: "The capital contribution is what the partner brings into the business, and it is the starting point of the partner’s capital." },
    { number: 15, kind: "Objective", prompt: "A partner who puts ₦300,000 into the business, using the fixed capital method, has that amount shown in", options: ["the capital account", "the current account only", "the trading account", "the drawings account"], answer: "A", explanation: "In the fixed capital method, the capital put in is kept in the capital account, which stays at that amount." },
    { number: 16, kind: "Theory", prompt: "Define a partnership, and state two main features of an ordinary partnership.", answer: "A partnership is a business carried on by two or more persons together with a view to profit. Two main features of an ordinary partnership are that every partner takes part in the business, and every partner is liable for the debts of the business without limit." },
    { number: 17, kind: "Theory", prompt: "State what happens to the profit, salaries and interest on capital when a partnership has no agreement.", answer: "The profit is shared equally between the partners. No partner is paid a salary, and no interest is paid on capital. A partner who has lent money to the firm receives interest on the loan at 5% a year." },
    { number: 18, kind: "Theory", prompt: "Explain why interest on capital is an appropriation of profit, while interest on a partner’s loan is an expense.", answer: "Interest on capital is a reward to a partner for the capital put in, so it is a share of the profit, and it is shown after the net profit is found. Interest on a partner’s loan is the cost of borrowing money, like any loan from a bank, so it is charged as an expense before the net profit is found." },
    { number: 19, kind: "Theory", prompt: "Distinguish between the fixed capital method and the fluctuating capital method.", answer: "In the fixed capital method, each partner’s capital account stays at the same amount, and the profit shares, salaries, interest and drawings are recorded in a current account. In the fluctuating capital method, there is one capital account for each partner, and all items go through it, so the balance changes each year." },
    { number: 20, kind: "Theory", prompt: "Explain the purpose of the current account in the fixed capital method.", answer: "The current account records the items that change each year for a partner, including the share of profit, any salary, interest on capital, and drawings. Because these items are kept separate, the capital account stays at the same amount, and the balance of the current account shows what the partner has available or owes to the firm." },
  ] as PracticeQuestion[],
};
