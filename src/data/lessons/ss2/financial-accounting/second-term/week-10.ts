import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFinancialAccountingWeek10: Lesson = {
  id: "ss2-second-financial-accounting-week-10",
  week: "Week 10",
  title: "Admission of a partner and goodwill",
  subtitle: "Work out the sacrificing ratio on admission, share out revaluation gains and losses, value goodwill, and show the capital accounts after a new partner joins.",
  source: "Written by Edify for the SS2 Second Term Financial Accounting scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the admission of a new partner and calculate the new profit-sharing ratio, the sacrificing ratio and the gaining ratio.",
    "Share a revaluation gain or loss on assets among the old partners in the old ratio.",
    "Value goodwill using the average profit method and years’ purchase, and explain the meaning of goodwill.",
    "Prepare the goodwill entries when goodwill is written off, and when it is retained in the books.",
    "Prepare the capital accounts of the partners after the admission of a new partner.",
  ],
  sections: [
    {
      heading: "1. Admission and the new ratio",
      paragraphs: [
        "When a new partner is admitted, the old partners give up part of their profit share to the new partner. The new profit-sharing ratio is the one agreed after admission. The amount each old partner gives up is called the sacrificing ratio, and it is worked out as the old share less the new share.",
        "Example. Chidi and Musa share profits 3:2, so their old shares are 3/5 and 2/5. After Ngozi is admitted, the new ratio is Chidi 2/5, Musa 1/5 and Ngozi 2/5. Chidi’s sacrifice is 3/5 − 2/5 = 1/5. Musa’s sacrifice is 2/5 − 1/5 = 1/5. The sacrificing ratio is therefore 1:1. Ngozi gains the whole 2/5 share. The shares total 2/5 + 1/5 + 2/5 = 1, as they must.",
      ],
      points: [
        "Sacrificing ratio = old share − new share, for each old partner who gives up profit.",
        "Gaining ratio: the new partner receives the share that the old partners give up.",
        "The new shares must add up to one whole.",
      ],
    },
    {
      heading: "2. Revaluation of assets at admission",
      paragraphs: [
        "Before a new partner joins, the assets are often revalued to their current values. The difference between the old and new values is recorded in a revaluation account. A gain on revaluation is credited to the old partners, and a loss is debited to them. The gain or loss is shared among the old partners in the old profit-sharing ratio, not the new one.",
        "Example. Stock valued at ₦60,000 is revalued to ₦52,000, which is a loss of ₦8,000. Chidi and Musa share in the old ratio of 3:2. Chidi’s share of the loss is 3/5 × ₦8,000 = ₦4,800, and Musa’s share is 2/5 × ₦8,000 = ₦3,200. Together they make ₦8,000, so the revaluation account is cleared.",
      ],
      table: {
        caption: "Sharing of the ₦8,000 stock loss in the old ratio (₦)",
        head: ["Partner", "Old ratio", "Share of loss"],
        rows: [
          ["Chidi", "3/5", "₦4,800"],
          ["Musa", "2/5", "₦3,200"],
          ["Total", "1", "₦8,000"],
        ],
      },
    },
    {
      heading: "3. What goodwill is and how it is valued",
      paragraphs: [
        "Goodwill is the value of a business’s reputation and its connection with customers. It is an intangible asset, which means it cannot be touched, but it has value because customers will keep coming to a business that is well known and trusted. Goodwill is usually recorded in the books only when a business is bought, or when a partner joins or leaves.",
        "One method used in schools is the average profit method. The average profit of the last few years is found and multiplied by the agreed number of years’ purchase. Years’ purchase is the number of years of average profit that a buyer agrees to pay for the goodwill. If the average profit is ₦90,000 and the agreed number of years’ purchase is 2, goodwill = ₦90,000 × 2 = ₦180,000.",
      ],
    },
    {
      heading: "4. Goodwill written off or retained",
      paragraphs: [
        "Goodwill is first raised in the books by debiting a goodwill account and crediting the old partners’ capital accounts in the old profit-sharing ratio, because the old partners built the goodwill. If goodwill is then written off, it is debited to the partners’ capital accounts in the new ratio and credited to the goodwill account, which clears it. If goodwill is retained, it stays on the balance sheet as an asset and is not written off.",
        "With goodwill of ₦180,000, the old partners are credited in the old ratio: Chidi 3/5 = ₦108,000 and Musa 2/5 = ₦72,000. The write-off is shared in the new ratio: Chidi 2/5 = ₦72,000, Musa 1/5 = ₦36,000 and Ngozi 2/5 = ₦72,000.",
      ],
      table: {
        caption: "Goodwill of ₦180,000 raised and written off (₦)",
        head: ["Partner", "Raised in old ratio (credit)", "Written off in new ratio (debit)", "Net effect"],
        rows: [
          ["Chidi", "₦108,000", "₦72,000", "₦36,000 credit"],
          ["Musa", "₦72,000", "₦36,000", "₦36,000 credit"],
          ["Ngozi", "Nil", "₦72,000", "₦72,000 debit"],
          ["Total", "₦180,000", "₦180,000", "Nil"],
        ],
      },
    },
    {
      heading: "5. The capital accounts after admission",
      paragraphs: [
        "Before the admission, Chidi’s capital was ₦240,000 and Musa’s was ₦160,000. Ngozi brings ₦200,000 in cash, which is credited to her capital account. The goodwill adjustments in the last section are then added. Ngozi’s share of the goodwill, ₦72,000, is paid privately to the old partners and not into the business, so her capital is debited with it.",
        "Chidi: ₦240,000 + ₦36,000 = ₦276,000. Musa: ₦160,000 + ₦36,000 = ₦196,000. Ngozi: ₦200,000 − ₦72,000 = ₦128,000. The total of the capital accounts is ₦276,000 + ₦196,000 + ₦128,000 = ₦600,000, which equals the capital before admission plus the cash introduced: ₦400,000 + ₦200,000.",
      ],
      table: {
        caption: "Capital accounts after the admission of Ngozi, goodwill written off (₦)",
        head: ["Partner", "Before admission", "Goodwill adjustment", "Cash introduced", "After admission"],
        rows: [
          ["Chidi", "₦240,000", "₦36,000", "Nil", "₦276,000"],
          ["Musa", "₦160,000", "₦36,000", "Nil", "₦196,000"],
          ["Ngozi", "Nil", "(₦72,000)", "₦200,000", "₦128,000"],
          ["Total", "₦400,000", "Nil", "₦200,000", "₦600,000"],
        ],
      },
    },
    {
      heading: "6. When goodwill is retained, and common mistakes",
      paragraphs: [
        "If the partners agree to keep goodwill in the books, the entry is only the first half: the goodwill account is debited and the old partners’ capital accounts are credited in the old ratio. Goodwill then stays on the balance sheet as an asset, and no write-off is made. This is shown in the balance sheet after admission.",
        "The commonest mistake is to share goodwill in the new ratio when it is first raised. Goodwill is credited to the old partners in the old ratio, and only the write-off uses the new ratio. Another mistake is to forget that the sacrificing ratio is the old share less the new share, and not the other way round.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Sacrificing ratio = old share − new share, for each old partner who gives up profit.",
    "Goodwill is first credited to the old partners in their old profit-sharing ratio.",
    "When goodwill is written off, it is debited to the partners’ capital accounts in the new ratio and credited to goodwill.",
    "Goodwill = average profit × years’ purchase, where the years’ purchase is the agreed number.",
    "A revaluation gain or loss is shared by the old partners in the old ratio.",
    "A premium paid privately to the old partners does not pass through the business bank account.",
  ],
  summary:
    "On admission, the old partners’ sacrifice is the old share less the new share, and the new partner gains that share. Assets are revalued, and any gain or loss is shared by the old partners in the old ratio. Goodwill is valued from average profits and years’ purchase, credited to the old partners, and written off in the new ratio or retained as an asset.",
  quick: {
    intro: "Week 10 revision sheet. Admission of a partner, revaluation and goodwill.",
    blocks: [
      {
        heading: "1. Ratios",
        points: [
          "Sacrificing ratio = old share − new share.",
          "The new partner gains the share given up by the old partners.",
        ],
      },
      {
        heading: "2. Revaluation and goodwill",
        points: [
          "Revaluation gain or loss: shared by the old partners in the old ratio.",
          "Goodwill = average profit × years’ purchase.",
        ],
        warning: "Goodwill is credited to the old partners in the old ratio.",
      },
      {
        heading: "3. Writing off goodwill",
        points: [
          "Write-off: debit capital accounts in the new ratio, credit goodwill.",
          "If retained, goodwill stays on the balance sheet as an asset.",
        ],
      },
    ],
    likely: [
      { question: "What is the sacrificing ratio?", answer: "Each old partner’s old share less the new share." },
      { question: "Who is credited with goodwill first?", answer: "The old partners, in the old profit-sharing ratio." },
      { question: "How is goodwill valued by the average profit method?", answer: "Average profit × years’ purchase." },
      { question: "How is a revaluation loss shared?", answer: "By the old partners in the old ratio." },
      { question: "What happens to goodwill when it is written off?", answer: "It is debited to the partners’ capital accounts in the new ratio and credited to goodwill." },
      { question: "What is a premium paid privately?", answer: "Money paid by the new partner to the old partners directly, not through the business bank account." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Chidi’s old share of profit is 3/5 and his new share is 2/5. Chidi’s sacrificing share is", options: ["1/10", "2/5", "3/5", "1/5"], answer: "D", explanation: "Sacrifice = old share − new share = 3/5 − 2/5 = 1/5." },
    { number: 2, kind: "Objective", prompt: "Ola’s share falls from 1/2 to 3/8 when Kemi is admitted. Ola’s sacrifice is", options: ["1/2", "3/8", "1/8", "1/4"], answer: "C", explanation: "Sacrifice = 1/2 − 3/8 = 4/8 − 3/8 = 1/8." },
    { number: 3, kind: "Objective", prompt: "Goodwill is best described as", options: ["the value of a business’s reputation and its connection with customers", "the value of all the stock of goods on hand at the year end", "the cash held in the bank at the end of the year", "the capital contributed by the partners at the start"], answer: "A", explanation: "Goodwill is an intangible asset. It reflects the reputation and customer connections a business has built up." },
    { number: 4, kind: "Objective", prompt: "When goodwill is first raised in the books, it is credited to the old partners in", options: ["the new profit-sharing ratio", "the ratio of their capital", "equal shares", "the old profit-sharing ratio"], answer: "D", explanation: "The old partners built the goodwill, so they are credited with it in the ratio they shared profits before the admission." },
    { number: 5, kind: "Objective", prompt: "When goodwill is written off after admission, the entry is", options: ["debit the partners’ capital accounts in the new ratio, credit goodwill", "debit goodwill and credit the bank account of the firm", "credit the partners’ capital accounts in the old ratio", "debit the profit and loss account with the goodwill balance"], answer: "A", explanation: "The write-off debits the partners in the new ratio and credits the goodwill account, which clears the goodwill balance." },
    { number: 6, kind: "Objective", prompt: "Stock valued at ₦60,000 is revalued to ₦52,000. The loss on revaluation is", options: ["credited to the revaluation account", "debited to the revaluation account", "added to the partners’ capital", "debited to the bank account"], answer: "B", explanation: "A fall in the value of an asset is a loss, which is debited to the revaluation account. The asset is credited with the same amount." },
    { number: 7, kind: "Objective", prompt: "A revaluation loss is shared among the old partners in the", options: ["new ratio", "old ratio", "equal shares", "ratio of their capital"], answer: "B", explanation: "Revaluation gains and losses are shared by the old partners in the old profit-sharing ratio, because they owned the assets before admission." },
    { number: 8, kind: "Objective", prompt: "A partner with an old share of 5/8 bears a revaluation loss of ₦12,000 shared in the old ratio. The partner’s share of the loss is", options: ["₦6,000", "₦4,500", "₦7,500", "₦12,000"], answer: "C", explanation: "Share = 5/8 × ₦12,000 = ₦7,500." },
    { number: 9, kind: "Objective", prompt: "When goodwill is retained in the books, it", options: ["is written off immediately", "is shown in the profit and loss account", "is paid out in cash to the old partners", "remains on the balance sheet as an asset"], answer: "D", explanation: "A retained goodwill balance stays in the books as an asset, and is not written off." },
    { number: 10, kind: "Objective", prompt: "A new partner with a 1/4 share of goodwill valued at ₦250,000 must account for a share of", options: ["₦125,000", "₦87,500", "₦62,500", "₦31,250"], answer: "C", explanation: "Share of goodwill = 1/4 × ₦250,000 = ₦62,500." },
    { number: 11, kind: "Objective", prompt: "Goodwill is valued at 3 years’ purchase of an average profit of ₦45,000. The goodwill is", options: ["₦90,000", "₦45,000", "₦15,000", "₦135,000"], answer: "D", explanation: "Goodwill = ₦45,000 × 3 = ₦135,000." },
    { number: 12, kind: "Objective", prompt: "Before admission, the partners’ capital is ₦240,000 and ₦160,000. The new partner brings ₦200,000 in cash. The total capital after admission, before goodwill adjustments, is", options: ["₦600,000", "₦400,000", "₦440,000", "₦640,000"], answer: "A", explanation: "Total capital = ₦240,000 + ₦160,000 + ₦200,000 = ₦600,000." },
    { number: 13, kind: "Objective", prompt: "When the new partner pays a goodwill premium privately to the old partners, the premium", options: ["is paid into the business bank account", "does not pass through the business bank account", "is shown as income of the year", "is a liability of the firm"], answer: "B", explanation: "A private payment goes directly from the new partner to the old partners, so the business bank account is not affected." },
    { number: 14, kind: "Objective", prompt: "The new profit-sharing ratio is the", options: ["shares agreed after the new partner is admitted", "shares before the new partner is admitted", "shares of the capital put in", "average of the old shares"], answer: "A", explanation: "The new ratio is the one agreed for sharing profit after the admission of the new partner." },
    { number: 15, kind: "Objective", prompt: "On admission, a new partner’s capital account is credited with", options: ["the sacrifice made by the old partners", "the goodwill she receives", "her gaining share of the profits", "the capital she brings in"], answer: "D", explanation: "The capital the new partner brings in is credited to her capital account. Goodwill is dealt with separately." },
    { number: 16, kind: "Theory", prompt: "Explain what is meant by the sacrificing ratio, and show how it is calculated.", answer: "The sacrificing ratio is the share of profit that each old partner gives up to the new partner on admission. It is calculated for each old partner as the old share less the new share. The result shows how the profit given up is divided between the old partners." },
    { number: 17, kind: "Theory", prompt: "Explain why goodwill is credited to the old partners in their old profit-sharing ratio when it is first raised.", answer: "The old partners built up the goodwill of the business before the new partner joined. They are therefore credited with it in the ratio in which they shared profits before the admission. The new partner has not yet become entitled to any of it." },
    { number: 18, kind: "Theory", prompt: "Describe the entries needed to write off goodwill after the admission of a new partner.", answer: "The goodwill account is credited with the amount written off, to clear it. The partners’ capital accounts, including the new partner, are debited in the new profit-sharing ratio. The total of the debits must equal the total of the credit to goodwill." },
    { number: 19, kind: "Theory", prompt: "Explain how the average profit method values goodwill, and what years’ purchase means.", answer: "The average profit method finds the average profit of recent years and multiplies it by an agreed number of years’ purchase. Years’ purchase is the number of years of average profit that is agreed as the price of the goodwill. For example, an average profit of ₦90,000 and 2 years’ purchase give goodwill of ₦180,000." },
    { number: 20, kind: "Theory", prompt: "Explain how a revaluation loss on assets, arising on the admission of a new partner, is treated.", answer: "The loss is debited to the revaluation account. The revaluation account is then cleared by sharing the loss among the old partners in the old profit-sharing ratio, by debiting each old partner’s capital account. The new partner does not share in the loss, because the assets were revalued before the admission." },
  ] as PracticeQuestion[],
};
