import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondEconomicsWeek4: Lesson = {
  id: "ss1-second-economics-week-4",
  week: "Week 04",
  title: "Private and public companies",
  subtitle: "Define a company, describe the characteristics of private and public companies, and distinguish between them.",
  source: "Written by Edify for the SS1 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a company and explain separate legal personality.",
    "Describe the characteristics of a private company.",
    "Describe the characteristics of a public company.",
    "Distinguish between private and public companies.",
    "Calculate the dividend and the nominal value of shares in simple cases.",
  ],
  sections: [
    {
      heading: "1. What a company is",
      paragraphs: [
        "A company is a business organisation that is registered under company law and has its own legal identity. In Nigeria, companies are formed and governed under the Companies and Allied Matters Act 2020. A registered company is a legal person in its own right, separate from the people who own it.",
        "This is called separate legal personality. A company can own property, enter into contracts, sue and be sued in its own name. Its shareholders can change, and the company can continue to exist. Owners are protected because the company’s debts are the company’s, not the personal debts of its shareholders.",
      ],
      points: [
        "A company is registered under company law.",
        "It has separate legal personality from its owners.",
        "It can own property, make contracts, and sue or be sued in its own name.",
      ],
    },
    {
      heading: "2. Private companies",
      paragraphs: [
        "A private company is a company that is not allowed to offer its shares to the general public. Its shares are usually held by a small group, such as family members, friends or business associates. A private company restricts the transfer of its shares, so an owner cannot simply sell shares to anyone; the other shareholders or the directors usually have to approve the sale.",
        "In Nigeria, the name of a private limited company ends with the word Limited or its abbreviation Ltd. Private companies suit family businesses and small firms that want the protection of limited liability without the cost and disclosure of being a public company.",
      ],
      points: [
        "Shares cannot be offered to the general public.",
        "Transfer of shares is restricted.",
        "The name ends with Limited or Ltd.",
      ],
    },
    {
      heading: "3. Public companies",
      paragraphs: [
        "A public company may offer its shares and debentures to the general public. Its shares can be bought and sold more freely, and in many cases they are quoted on a stock exchange, where prices are shown and trades take place. This allows a public company to raise large amounts of capital from many investors.",
        "In Nigeria, the name of a public limited company ends with the words Public Limited Company or its abbreviation Plc. Because it deals with the public, a public company has stricter rules on disclosure, meaning it must provide more information about its finances and management to its shareholders and regulators.",
      ],
      points: [
        "Shares may be offered to the general public.",
        "Shares may be quoted on a stock exchange.",
        "The name ends with Public Limited Company or Plc.",
      ],
    },
    {
      heading: "4. Distinguishing between the two",
      paragraphs: [
        "The main difference between the two types is who can invest in them. A private company keeps its ownership within a small group. A public company opens its ownership to the public. This difference affects how each type raises capital, how easily shares can change hands and how much information must be disclosed.",
      ],
      table: {
        caption: "Private company and public company compared",
        head: ["Feature", "Private company", "Public company"],
        rows: [
          ["Name ends with", "Limited or Ltd", "Public Limited Company or Plc"],
          ["Shares offered to the general public", "No", "Yes"],
          ["Transfer of shares", "Restricted", "Generally freer"],
          ["Quoted on a stock exchange", "No", "Often, yes"],
          ["Main source of capital", "Owners, family and friends", "Many investors, including the public"],
          ["Disclosure of information", "Less", "More"],
        ],
      },
    },
    {
      heading: "5. Dividends and nominal value",
      paragraphs: [
        "The nominal value of a share is the face value printed on it, for example ₦50 per share. The total nominal value of a company’s shares is the number of shares multiplied by the nominal value of each share. A dividend is the part of a company’s profit paid out to shareholders, usually as an amount per share. A shareholder’s dividend is the dividend per share multiplied by the number of shares held.",
        "Worked example: a company issues 200,000 shares of ₦50 each. The total nominal value is 200,000 × ₦50 = ₦10,000,000. If it declares a dividend of ₦4 per share, a shareholder with 2,500 shares receives 2,500 × ₦4 = ₦10,000.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A company has separate legal personality, so it can own property and make contracts in its own name.",
    "A private company restricts the transfer of its shares and does not offer them to the general public.",
    "A private company’s name ends with Limited or Ltd; a public company’s name ends with Public Limited Company or Plc.",
    "A public company can offer shares to the public, and its shares may be quoted on a stock exchange.",
    "Nominal value is the face value of a share, and total nominal value is the number of shares times that value.",
    "A dividend is paid per share, so a shareholder’s dividend is the dividend per share times the number of shares held.",
  ],
  summary:
    "A company is a registered legal person, separate from its owners, and governed in Nigeria by the Companies and Allied Matters Act 2020. A private company keeps its shares within a small group, restricts their transfer and uses the name ending Ltd. A public company may offer its shares to the public, may be quoted on a stock exchange, and uses the name ending Plc. The difference affects how each raises capital and how much information it must disclose.",
  quick: {
    intro: "Week 4 revision sheet. Companies, the features of private and public companies, and simple share calculations.",
    blocks: [
      {
        heading: "1. Company",
        points: [
          "A registered business with separate legal personality.",
          "Can own property and make contracts in its own name.",
        ],
      },
      {
        heading: "2. Private and public",
        points: [
          "Private: shares not offered to the public; transfer restricted; Ltd.",
          "Public: shares offered to the public; may be quoted on a stock exchange; Plc.",
        ],
        warning: "Do not say a private company can sell its shares freely to the public. That is what a public company does.",
      },
      {
        heading: "3. Share calculations",
        points: [
          "Total nominal value = number of shares × value per share.",
          "Dividend received = dividend per share × number of shares held.",
        ],
      },
    ],
    likely: [
      { question: "What is separate legal personality?", answer: "A company is a legal person distinct from its owners." },
      { question: "Which type of company may offer shares to the general public?", answer: "A public company." },
      { question: "How does a private company end its name?", answer: "With Limited or Ltd." },
      { question: "How does a public company end its name?", answer: "With Public Limited Company or Plc." },
      { question: "What is nominal value?", answer: "The face value printed on a share." },
      { question: "How is a shareholder’s dividend calculated?", answer: "Dividend per share multiplied by the number of shares held." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A company is best described as", options: ["a business registered under company law, separate from its owners", "a single trader who keeps all the profit and bears all the losses", "a group of farmers sharing a harvest and its costs", "a government ministry that sets national policy"], answer: "A", explanation: "A registered company is a legal person distinct from its shareholders." },
    { number: 2, kind: "Objective", prompt: "A private company is one that", options: ["is always quoted on a stock exchange, with its shares traded daily", "restricts transfer of its shares and does not offer them to the public", "does not need to be registered under company law", "is always owned by one person only"], answer: "B", explanation: "Private companies keep ownership within a limited group." },
    { number: 3, kind: "Objective", prompt: "The name of a private limited company usually ends with", options: ["Plc", "Ltd", "Cooperative Society", "Enterprises"], answer: "B", explanation: "The abbreviation Ltd marks a private limited company." },
    { number: 4, kind: "Objective", prompt: "The name of a public limited company usually ends with", options: ["Plc", "Ltd", "Cooperative", "and Sons"], answer: "A", explanation: "The words Public Limited Company are shortened to Plc." },
    { number: 5, kind: "Objective", prompt: "A public company is able to", options: ["keep its accounts secret from its shareholders", "invite the general public to buy its shares", "pay no tax on its profits", "sell shares only to its directors"], answer: "B", explanation: "Offering shares to the public is a key feature of a public company." },
    { number: 6, kind: "Objective", prompt: "Shares of a public company are often", options: ["limited to one owner", "kept secret from the public", "issued only to foreign governments", "quoted on a stock exchange"], answer: "D", explanation: "Quotation on a stock exchange is common for public companies." },
    { number: 7, kind: "Objective", prompt: "Which of these is most likely to be a private company?", options: ["a family business that keeps its shares within relatives", "a company whose shares are traded daily on the stock exchange", "a government-owned railway", "a company that invites thousands of new investors each year"], answer: "A", explanation: "A family business with shares kept in the family is typically a private company." },
    { number: 8, kind: "Objective", prompt: "Separate legal personality means that a company", options: ["has no shareholders", "cannot be sued", "can own property and make contracts in its own name", "is always the same as its directors personally"], answer: "C", explanation: "The company itself, not its owners, holds property and enters contracts." },
    { number: 9, kind: "Objective", prompt: "Who usually appoints the directors of a company?", options: ["the company’s auditors", "the general public", "the government", "the shareholders"], answer: "D", explanation: "Shareholders elect directors to manage the company on their behalf." },
    { number: 10, kind: "Objective", prompt: "A company’s continued existence is not affected when its shareholders change, because", options: ["its directors never change", "it has a separate legal personality", "its shares are always held by one owner", "its name is never registered"], answer: "B", explanation: "A company continues as a legal person even when ownership changes." },
    { number: 11, kind: "Objective", prompt: "A shareholder with 2,500 shares receives a dividend of ₦4 per share. The dividend received is", options: ["₦625", "₦6,500", "₦10,000", "₦100,000"], answer: "C", explanation: "2,500 × ₦4 = ₦10,000." },
    { number: 12, kind: "Objective", prompt: "A company issues 200,000 shares, each with a nominal value of ₦50. The total nominal value is", options: ["₦10,000,000", "₦4,000,000", "₦250,000", "₦1,000,000"], answer: "A", explanation: "200,000 × ₦50 = ₦10,000,000." },
    { number: 13, kind: "Objective", prompt: "Which type of business would most likely raise large sums from many small investors?", options: ["sole proprietorship", "public company", "private company", "partnership"], answer: "B", explanation: "A public company can offer shares to many investors, including the public." },
    { number: 14, kind: "Objective", prompt: "Which of these is NOT a feature of a private company?", options: ["it does not invite the public to buy its shares", "it restricts the transfer of its shares", "its shares are freely traded on the stock exchange", "its name ends with Ltd"], answer: "C", explanation: "Private companies do not have their shares freely traded on a stock exchange." },
    { number: 15, kind: "Objective", prompt: "Nominal value of a share means", options: ["the price a share sells for on the stock exchange", "the face value printed on the share", "the profit made on each share", "the number of shares a person owns"], answer: "B", explanation: "Nominal value is the printed face value, which may differ from the market price." },
    { number: 16, kind: "Theory", prompt: "Define a company and explain what is meant by separate legal personality.", answer: "A company is a business organisation registered under company law. Separate legal personality means that the company is a legal person in its own right, distinct from its shareholders. It can own property, enter contracts, and sue or be sued in its own name, and it continues to exist even when its owners change." },
    { number: 17, kind: "Theory", prompt: "Describe two characteristics of a private company.", answer: "A private company is not allowed to offer its shares to the general public, so its shares are held by a small group such as family or associates. It also restricts the transfer of its shares, so an owner cannot sell freely to anyone. Its name ends with Limited or Ltd." },
    { number: 18, kind: "Theory", prompt: "Describe two characteristics of a public company.", answer: "A public company may offer its shares and debentures to the general public, so it can raise capital from many investors. Its shares are often quoted on a stock exchange, and its name ends with Public Limited Company or Plc. It must also disclose more information to shareholders and regulators." },
    { number: 19, kind: "Theory", prompt: "Distinguish between a private company and a public company, giving three differences.", answer: "First, a private company cannot offer its shares to the general public, whereas a public company can. Second, a private company restricts the transfer of its shares, whereas a public company’s shares can be transferred more freely and are often quoted on a stock exchange. Third, the name of a private company ends with Ltd, while the name of a public company ends with Plc." },
    { number: 20, kind: "Theory", prompt: "Explain why a family business might choose to register as a private company rather than a public company.", answer: "A family business may want to keep ownership and control within the family, which a private company allows by restricting who can buy its shares. It can still enjoy limited liability for its shareholders. It also avoids the cost and extra disclosure that come with offering shares to the public." },
  ] as PracticeQuestion[],
};
