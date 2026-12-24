import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFinancialAccountingWeek9: Lesson = {
  id: "ss2-second-financial-accounting-week-9",
  week: "Week 09",
  title: "Partners’ capital, current and appropriation accounts",
  subtitle: "Prepare the capital and current accounts of partners under the fixed and fluctuating methods, and share the profit through the appropriation account.",
  source: "Written by Edify for the SS2 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Prepare the capital accounts and current accounts of partners under the fixed capital method.",
    "Prepare an appropriation account that shares the net profit among the partners.",
    "Calculate interest on capital, salaries and the share of profit from a partnership deed.",
    "Prepare the capital accounts of partners under the fluctuating capital method.",
    "Explain what a debit or credit balance on a current account means.",
  ],
  sections: [
    {
      heading: "1. The order of the final accounts",
      paragraphs: [
        "A partnership prepares its trading account, then its profit and loss account, which gives the net profit. Interest on a partner’s loan is an expense, so it is charged in the profit and loss account before the net profit is found. The net profit is then carried to the appropriation account, which shares it out among the partners.",
        "Under the fixed capital method, the capital accounts stay at the same amount. The current accounts record the items that change: interest on capital, salaries, the share of profit and drawings. Under the fluctuating method, the one capital account records every item.",
      ],
      points: [
        "Trading account, then profit and loss account, which gives the net profit.",
        "Appropriation account: interest on capital, salaries and share of profit are taken out of the net profit.",
        "Current accounts (fixed method): credit the appropriations, debit the drawings.",
      ],
    },
    {
      heading: "2. The data for Ade and Bola",
      paragraphs: [
        "Ade and Bola are partners. Their deed sets interest on capital at 10% a year, a salary of ₦24,000 to Bola, and profits shared in the ratio 3:2 between Ade and Bola. Bola also lent the firm ₦60,000, on which interest of 5% a year is payable, which is ₦3,000 for the year. The fixed capital method is used.",
        "The gross profit for the year is ₦190,000. The expenses are ₦70,000, and the interest on Bola’s loan is ₦3,000, which is an expense. Net profit = ₦190,000 − ₦70,000 − ₦3,000 = ₦117,000.",
      ],
      table: {
        caption: "Capital accounts of Ade and Bola: fixed capital method (₦)",
        head: ["Partner", "Capital at the start", "Capital at the end"],
        rows: [
          ["Ade", "₦200,000", "₦200,000"],
          ["Bola", "₦100,000", "₦100,000"],
          ["Total", "₦300,000", "₦300,000"],
        ],
      },
    },
    {
      heading: "3. The appropriation account",
      paragraphs: [
        "Interest on capital: Ade’s ₦200,000 at 10% is ₦20,000, and Bola’s ₦100,000 at 10% is ₦10,000. Salary to Bola is ₦24,000. These total ₦54,000, which is taken out of the net profit. The remaining profit is ₦117,000 − ₦54,000 = ₦63,000.",
        "The remaining ₦63,000 is shared in the ratio 3:2. Ade receives 3/5 of ₦63,000 = ₦37,800, and Bola receives 2/5 of ₦63,000 = ₦25,200. Check: ₦37,800 + ₦25,200 = ₦63,000.",
      ],
      table: {
        caption: "Ade and Bola: appropriation account for the year (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Interest on capital: Ade", "₦20,000", "Net profit brought down", "₦117,000"],
          ["Interest on capital: Bola", "₦10,000", "", ""],
          ["Salary: Bola", "₦24,000", "", ""],
          ["Share of profit: Ade (3/5)", "₦37,800", "", ""],
          ["Share of profit: Bola (2/5)", "₦25,200", "", ""],
          ["Total", "₦117,000", "Total", "₦117,000"],
        ],
      },
    },
    {
      heading: "4. Ade’s current account",
      paragraphs: [
        "Ade’s appropriations are credited to his current account: interest on capital of ₦20,000 and his share of profit of ₦37,800, a total of ₦57,800. He took out drawings of ₦40,000, which are debited. The balance carried down is ₦57,800 − ₦40,000 = ₦17,800, a credit balance, which means the firm owes Ade this amount.",
      ],
      table: {
        caption: "Ade’s current account for the year (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Drawings", "₦40,000", "Interest on capital", "₦20,000"],
          ["Balance carried down", "₦17,800", "Share of profit", "₦37,800"],
          ["Total", "₦57,800", "Total", "₦57,800"],
        ],
      },
    },
    {
      heading: "5. Bola’s current account",
      paragraphs: [
        "Bola’s appropriations are interest on capital of ₦10,000, salary of ₦24,000 and share of profit of ₦25,200, a total of ₦59,200. His drawings are ₦30,000. The balance carried down is ₦59,200 − ₦30,000 = ₦29,200, which is also a credit balance.",
      ],
      table: {
        caption: "Bola’s current account for the year (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Drawings", "₦30,000", "Interest on capital", "₦10,000"],
          ["Balance carried down", "₦29,200", "Salary", "₦24,000"],
          ["", "", "Share of profit", "₦25,200"],
          ["Total", "₦59,200", "Total", "₦59,200"],
        ],
      },
    },
    {
      heading: "6. The fluctuating capital method: Ade",
      paragraphs: [
        "Under the fluctuating method there is no current account. Ade’s capital account starts at ₦200,000, and his interest on capital and share of profit are credited to it, while his drawings are debited. His closing capital is ₦200,000 + ₦20,000 + ₦37,800 − ₦40,000 = ₦217,800.",
      ],
      table: {
        caption: "Ade’s capital account, fluctuating method, for the year (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Drawings", "₦40,000", "Balance brought down", "₦200,000"],
          ["Balance carried down", "₦217,800", "Interest on capital", "₦20,000"],
          ["", "", "Share of profit", "₦37,800"],
          ["Total", "₦257,800", "Total", "₦257,800"],
        ],
      },
    },
    {
      heading: "7. The fluctuating capital method: Bola",
      paragraphs: [
        "Bola’s capital account starts at ₦100,000. The interest on capital, salary and share of profit are credited to it, a total of ₦59,200, and his drawings of ₦30,000 are debited. His closing capital is ₦100,000 + ₦59,200 − ₦30,000 = ₦129,200.",
        "The total closing capital of both partners is ₦217,800 + ₦129,200 = ₦347,000. This equals the fixed capital of ₦300,000 plus the two current account balances of ₦17,800 and ₦29,200, which is ₦347,000. So the two methods agree on the same total.",
      ],
      table: {
        caption: "Bola’s capital account, fluctuating method, for the year (₦)",
        head: ["Debit", "Amount", "Credit", "Amount"],
        rows: [
          ["Drawings", "₦30,000", "Balance brought down", "₦100,000"],
          ["Balance carried down", "₦129,200", "Interest on capital", "₦10,000"],
          ["", "", "Salary", "₦24,000"],
          ["", "", "Share of profit", "₦25,200"],
          ["Total", "₦159,200", "Total", "₦159,200"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Interest on a partner’s loan is an expense, charged before the net profit is found.",
    "The appropriation account begins with the net profit and debits the interest, salaries and shares of profit.",
    "Interest on capital is 10% of the capital in this example: ₦200,000 gives ₦20,000.",
    "A credit balance on a current account means the firm owes the partner.",
    "In the fixed capital method, drawings are debited to the current account. In the fluctuating method, they are debited to the capital account.",
    "The total of the closing capital under both methods should give the same overall figure.",
  ],
  summary:
    "The net profit is first found after expenses, including interest on a partner’s loan. The appropriation account then shares it out as interest on capital, salaries and profit shares in the ratio agreed. Under the fixed capital method the appropriations and drawings go through the current accounts, and under the fluctuating method they go through the capital accounts. The two methods give the same total of partners’ capital.",
  quick: {
    intro: "Week 9 revision sheet. Appropriation account, current accounts and the fluctuating method.",
    blocks: [
      {
        heading: "1. Order",
        points: [
          "Net profit (after loan interest) → appropriation account → current or capital accounts.",
          "Interest on capital = capital × rate.",
        ],
      },
      {
        heading: "2. Appropriation account",
        points: [
          "Net profit is on the credit side. Appropriations are on the debit side.",
          "Remaining profit is shared in the profit-sharing ratio.",
        ],
        warning: "Salary and interest on capital are not expenses.",
      },
      {
        heading: "3. Current and capital accounts",
        points: [
          "Fixed method: appropriations credited, drawings debited, in the current account.",
          "Fluctuating method: the same items go through the capital account.",
        ],
      },
    ],
    likely: [
      { question: "Where does the appropriation account start?", answer: "With the net profit brought down." },
      { question: "What is the profit remaining after appropriations shared by?", answer: "The profit-sharing ratio agreed in the deed." },
      { question: "What does a credit balance on a current account mean?", answer: "The firm owes the partner that amount." },
      { question: "Where are drawings recorded under the fixed capital method?", answer: "In the current account, as a debit." },
      { question: "Where are appropriations recorded under the fluctuating method?", answer: "In the capital account, as credits." },
      { question: "Is interest on a partner’s loan an appropriation?", answer: "No. It is an expense charged before the net profit is found." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "In the fixed capital method, the item that is recorded in a partner’s current account is", options: ["capital introduced at the start", "the cost of the fixed assets", "the share of profit", "the opening capital"], answer: "C", explanation: "The share of profit is a change that happens each year, so it goes through the current account while the capital account stays fixed." },
    { number: 2, kind: "Objective", prompt: "The appropriation account begins with", options: ["the net profit from the profit and loss account", "the gross profit for the year before expenses", "the opening capital of the partners", "the closing stock"], answer: "A", explanation: "The net profit is shared out in the appropriation account, so it is the first figure in that account." },
    { number: 3, kind: "Objective", prompt: "In the appropriation account, interest on capital is shown on the", options: ["credit side, as an addition to the profit", "balance sheet", "trading account", "debit side, as a share of the profit"], answer: "D", explanation: "The net profit is on the credit side, and the appropriations taken out of it are on the debit side." },
    { number: 4, kind: "Objective", prompt: "A partnership has a net profit of ₦117,000. Interest on capital of ₦30,000 and a salary of ₦24,000 are to be taken out first. The profit left to be shared is", options: ["₦87,000", "₦63,000", "₦93,000", "₦117,000"], answer: "B", explanation: "Profit left = ₦117,000 − ₦30,000 − ₦24,000 = ₦63,000." },
    { number: 5, kind: "Objective", prompt: "Ade and Bola share the remaining profit in the ratio 3:2. The remaining profit is ₦80,000. Ade’s share is", options: ["₦32,000", "₦48,000", "₦40,000", "₦60,000"], answer: "B", explanation: "Ade’s share = 3/5 of ₦80,000 = ₦48,000. Bola receives 2/5, which is ₦32,000." },
    { number: 6, kind: "Objective", prompt: "A partner has lent ₦60,000 to the firm, and interest is 5% a year. The interest for one year is", options: ["₦6,000", "₦300", "₦30,000", "₦3,000"], answer: "D", explanation: "Interest = 5% of ₦60,000 = ₦3,000, which is an expense of the business." },
    { number: 7, kind: "Objective", prompt: "Interest on capital of ₦150,000 at 8% a year is", options: ["₦12,000", "₦8,000", "₦1,200", "₦15,000"], answer: "A", explanation: "Interest = 8% of ₦150,000 = ₦12,000." },
    { number: 8, kind: "Objective", prompt: "The net profit of a partnership is found after deducting", options: ["the appropriation account items", "the share of profit", "the interest on a partner’s loan", "the drawings of the partners"], answer: "C", explanation: "Interest on a partner’s loan is an expense, so it is deducted before the net profit is found. Appropriations and drawings come after." },
    { number: 9, kind: "Objective", prompt: "A partner’s current account has a credit balance at the year end. This means", options: ["the business owes the partner money", "the partner owes the business money", "the partner has made a loss", "the partner has taken more out than was earned"], answer: "A", explanation: "A credit balance is a sum the firm owes to the partner, because the appropriations were more than the drawings." },
    { number: 10, kind: "Objective", prompt: "In the fixed capital method, a partner’s drawings of ₦40,000 are debited to the", options: ["trading account", "capital account", "current account", "appropriation account"], answer: "C", explanation: "Drawings change each year, so they are debited to the current account in the fixed capital method." },
    { number: 11, kind: "Objective", prompt: "In the fluctuating capital method, a partner’s share of profit is credited to the", options: ["trading account", "capital account", "drawings account", "loan account"], answer: "B", explanation: "In the fluctuating method all items, including the share of profit, go through the capital account." },
    { number: 12, kind: "Objective", prompt: "Under the fluctuating method, a partner’s capital at the start is ₦150,000. Interest on capital is ₦12,000, the share of profit is ₦30,000 and drawings are ₦25,000. The closing capital is", options: ["₦192,000", "₦137,000", "₦167,000", "₦150,000"], answer: "C", explanation: "Closing capital = ₦150,000 + ₦12,000 + ₦30,000 − ₦25,000 = ₦167,000." },
    { number: 13, kind: "Objective", prompt: "Which is the correct order for preparing the final accounts of a partnership?", options: ["current accounts, then trading account", "appropriation account, trading account, then profit and loss account", "balance sheet, then trading account", "trading, profit and loss, appropriation, then current or capital accounts"], answer: "D", explanation: "The net profit must be found before it can be shared, so the appropriation account follows the profit and loss account." },
    { number: 14, kind: "Objective", prompt: "Under the fixed capital method, the capital account balance at the end of the year", options: ["changes by the share of profit each year, plus interest", "is the same as at the start, unless capital is introduced or withdrawn", "equals the drawings taken out by the partner for the year", "equals the net profit shown in the accounts for the year"], answer: "B", explanation: "The fixed capital method keeps the capital account at the same amount, so only new capital or withdrawn capital change it." },
    { number: 15, kind: "Objective", prompt: "A partner’s share of profit is 2/5 of ₦90,000. The amount is", options: ["₦36,000", "₦54,000", "₦45,000", "₦18,000"], answer: "A", explanation: "Share = 2/5 × ₦90,000 = ₦36,000." },
    { number: 16, kind: "Theory", prompt: "Explain what is meant by the fixed capital method, and name the items recorded in the current account.", answer: "In the fixed capital method each partner’s capital account is kept at the same amount from year to year. The current account records the items that change each year: interest on capital, salary, share of profit, and drawings." },
    { number: 17, kind: "Theory", prompt: "Explain why interest on capital is shown in the appropriation account and not in the profit and loss account.", answer: "Interest on capital is a share of the profit paid to the partners for the capital they put in. It is not a cost of running the business, so it is not an expense. It is therefore taken out of the net profit in the appropriation account, after the net profit has been found." },
    { number: 18, kind: "Theory", prompt: "Explain how the share of profit is calculated after interest on capital and salary have been deducted from the net profit.", answer: "First, the interest on capital and the salary are deducted from the net profit to give the profit left to be shared. This remaining profit is then divided between the partners in the profit-sharing ratio agreed in the deed. Each partner’s share is the ratio part, out of the total of the ratio parts, multiplied by the profit left." },
    { number: 19, kind: "Theory", prompt: "Explain how the fluctuating capital method records drawings differently from the fixed capital method.", answer: "In the fixed capital method, drawings are debited to the current account, and the capital account stays the same. In the fluctuating capital method, there is no current account, so drawings are debited to the capital account, which then changes each year." },
    { number: 20, kind: "Theory", prompt: "A partner’s current account has a debit balance at the year end. Explain what this means.", answer: "A debit balance means that the partner has taken out more than the appropriations credited to the account. The partner therefore owes the business that amount, and the balance is shown as an amount due from the partner." },
  ] as PracticeQuestion[],
};
