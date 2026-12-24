import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondEconomicsWeek5: Lesson = {
  id: "ss1-second-economics-week-5",
  week: "Week 05",
  title: "Quoted companies, shares, debentures and bonds",
  subtitle: "Distinguish quoted from unquoted companies, and explain shares, debentures and bonds as ways of raising money.",
  source: "Written by Edify for the SS1 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Distinguish between a quoted company and an unquoted company.",
    "Define a share and explain the return a shareholder can receive.",
    "Define a debenture and explain how it differs from a share.",
    "Define a bond and explain how it differs from a share and a debenture.",
    "Calculate simple dividends and interest on shares and debentures.",
  ],
  sections: [
    {
      heading: "1. Quoted and unquoted companies",
      paragraphs: [
        "A stock exchange is a market where shares, debentures and bonds are bought and sold. A company whose shares are listed on a stock exchange and can be bought and sold there is called a quoted company. Its share prices are published and change with demand and supply.",
        "An unquoted company is one whose shares are not listed on a stock exchange. Its shares cannot be bought and sold through the exchange, so buyers and sellers must find one another privately, and the price is agreed between them. Private companies are always unquoted, because they cannot offer their shares to the public. Some public companies are also unquoted.",
      ],
      table: {
        caption: "Quoted and unquoted companies compared",
        head: ["Feature", "Quoted company", "Unquoted company"],
        rows: [
          ["Shares listed on a stock exchange", "Yes", "No"],
          ["How shares are traded", "Through the stock exchange", "Privately between buyer and seller"],
          ["Price of shares", "Published and changes with demand and supply", "Agreed privately between the parties"],
          ["Can be a private company", "No", "Yes"],
        ],
      },
    },
    {
      heading: "2. Shares",
      paragraphs: [
        "A share is a unit of ownership in a company. A person who buys shares becomes a shareholder and a part owner of the company. The nominal value of a share is its face value, while its market price is the price at which it is bought and sold.",
        "Ordinary shareholders share in the profit through a dividend, which is paid per share and depends on the company’s profit and its decision to pay. Ordinary shareholders usually have the right to vote at general meetings. Shareholders may receive nothing if the company does not make a profit or chooses not to pay a dividend.",
        "Example: a shareholder owns 2,000 shares of ₦50 nominal value, and the company declares a dividend of 10 per cent. The dividend per share is 10 per cent of ₦50, which is ₦5. The shareholder receives 2,000 × ₦5 = ₦10,000.",
      ],
    },
    {
      heading: "3. Debentures",
      paragraphs: [
        "A debenture is a long-term loan made to a company. The lender is a creditor of the company, not one of its owners. The company agrees to pay a fixed rate of interest each year and to repay the loan on a set date. Debentures are often secured on the company’s assets, which means the lender has a claim on those assets if the company cannot pay.",
        "Interest on a debenture is payable whether or not the company makes a profit, because it is a contractual obligation. Debenture holders have no vote at company meetings, because they do not own shares.",
        "Example: a debenture of ₦100,000 paying 12 per cent interest a year earns 12 per cent of ₦100,000, which is ₦12,000 each year.",
      ],
    },
    {
      heading: "4. Bonds",
      paragraphs: [
        "A bond is a long-term loan certificate. The bondholder lends money to the issuer, which may be a government or a large organisation, and the issuer promises to pay fixed interest and repay the amount at a set date, called maturity. Bonds are often bought and sold on the market, so the holder can sell before maturity.",
        "A bond is like a debenture in that the holder is a lender, not an owner. A share is different, because the shareholder owns part of the company and shares in its profit and votes.",
      ],
      points: [
        "Share: ownership, dividend, usually a vote.",
        "Debenture: loan to a company, fixed interest, creditor, no vote.",
        "Bond: long-term loan certificate, fixed interest, repaid at maturity.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A quoted company’s shares are listed and traded on a stock exchange; an unquoted company’s shares are not.",
    "A share makes the holder a part owner, while a debenture or bond makes the holder a lender.",
    "Ordinary shareholder dividends depend on profit, but debenture interest is payable whether or not a profit is made.",
    "Dividend per share is a percentage of the nominal value, not of the market price.",
    "A debenture is often secured on the company’s assets, which gives the lender a claim on them.",
    "A bond is repaid at maturity, and it is usually bought and sold on the market before that date.",
  ],
  summary:
    "A quoted company has shares listed on a stock exchange, while an unquoted company does not. A share is a unit of ownership that earns a dividend when the company makes profit and pays one. A debenture is a long-term loan to a company that earns fixed interest and does not give ownership. A bond is a long-term loan certificate, often issued by a government or large organisation, that pays fixed interest and is repaid at maturity.",
  quick: {
    intro: "Week 5 revision sheet. Quoted and unquoted companies, shares, debentures and bonds.",
    blocks: [
      {
        heading: "1. Quoted and unquoted",
        points: [
          "Quoted: shares listed and traded on a stock exchange.",
          "Unquoted: shares not listed on a stock exchange.",
        ],
      },
      {
        heading: "2. Share, debenture, bond",
        points: [
          "Share: part ownership; earns a dividend that depends on profit.",
          "Debenture: loan to a company; earns fixed interest; no ownership.",
          "Bond: long-term loan certificate; fixed interest; repaid at maturity.",
        ],
        warning: "Interest on a debenture is paid even when there is no profit. A dividend on a share may not be paid.",
      },
      {
        heading: "3. Calculations",
        points: [
          "Dividend per share = dividend rate × nominal value.",
          "Debenture interest = amount lent × interest rate.",
        ],
      },
    ],
    likely: [
      { question: "What is a quoted company?", answer: "A company whose shares are listed and traded on a stock exchange." },
      { question: "What is a share?", answer: "A unit of ownership in a company." },
      { question: "What is a debenture?", answer: "A long-term loan to a company, paying fixed interest." },
      { question: "Is a debenture holder an owner of the company?", answer: "No. The holder is a creditor and does not own shares." },
      { question: "What is a bond?", answer: "A long-term loan certificate that pays fixed interest and is repaid at maturity." },
      { question: "What is maturity?", answer: "The date on which a bond or loan is repaid." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A quoted company is one whose shares are", options: ["listed and traded on a stock exchange", "owned only by its directors and their families", "kept in a family vault at home", "given free to all employees each year"], answer: "A", explanation: "A quoted company has its shares listed on a stock exchange." },
    { number: 2, kind: "Objective", prompt: "An unquoted company is one whose shares", options: ["are listed on a stock exchange every day", "have a fixed price set by law", "cannot be owned by ordinary people", "are not listed on a stock exchange"], answer: "D", explanation: "Unquoted shares are not listed, so they are not traded on the exchange." },
    { number: 3, kind: "Objective", prompt: "A share is best defined as", options: ["a government certificate of debt", "a loan made to a company", "a unit of ownership in a company", "the profit made by a firm"], answer: "C", explanation: "A share gives the holder part ownership of the company." },
    { number: 4, kind: "Objective", prompt: "The reward an ordinary shareholder may receive from the company’s profit is called", options: ["interest", "rent", "wages", "dividend"], answer: "D", explanation: "A dividend is a payment to shareholders out of profit." },
    { number: 5, kind: "Objective", prompt: "A debenture is best defined as", options: ["a regular monthly wage paid to a company director", "a share certificate that gives voting rights at meetings", "a long-term loan to a company, usually paying fixed interest", "a tax paid by a company on its profit each year"], answer: "C", explanation: "A debenture is a loan that pays fixed interest." },
    { number: 6, kind: "Objective", prompt: "A debenture holder is best described as", options: ["a director who runs the company day to day", "a part owner of the company, entitled to vote", "a creditor of the company, not one of its owners", "a government official who audits the company"], answer: "C", explanation: "The debenture holder lends money and does not own shares." },
    { number: 7, kind: "Objective", prompt: "A bond is best described as", options: ["a bank account for traders and business owners", "a unit of ownership in a private company that is not listed", "a daily price list of shares on the market", "a long-term loan certificate, often issued by a government"], answer: "D", explanation: "A bond is a long-term loan certificate with fixed interest and repayment at maturity." },
    { number: 8, kind: "Objective", prompt: "The main difference between a share and a debenture is that", options: ["a share gives part ownership, while a debenture is a loan", "a share is always repaid at a fixed date by the company", "a debenture gives ownership of the whole company to its holder", "a debenture pays dividends but a share does not"], answer: "A", explanation: "Shareholders own part of the company, while debenture holders are lenders." },
    { number: 9, kind: "Objective", prompt: "Preference shareholders usually receive", options: ["a salary paid by the company to its shareholders", "a share of the company’s land and buildings", "no payment at all until the company is wound up", "a fixed dividend paid before ordinary shareholders"], answer: "D", explanation: "Preference shares carry a fixed dividend that is paid before ordinary dividends." },
    { number: 10, kind: "Objective", prompt: "A stock exchange is a market where", options: ["only land and buildings are sold", "shares, debentures and bonds are bought and sold", "shares are sold only to the government", "loans are issued to traders"], answer: "B", explanation: "Stock exchanges trade shares, debentures and bonds." },
    { number: 11, kind: "Objective", prompt: "A debenture of ₦100,000 pays 12 per cent interest a year. The yearly interest is", options: ["₦12,000", "₦8,333", "₦1,200", "₦120,000"], answer: "A", explanation: "12 per cent of ₦100,000 = 0.12 × ₦100,000 = ₦12,000." },
    { number: 12, kind: "Objective", prompt: "A company pays a dividend of 10 per cent on shares of ₦50 nominal value. The dividend per share is", options: ["₦10", "₦5", "₦50", "₦500"], answer: "B", explanation: "10 per cent of ₦50 = 0.10 × ₦50 = ₦5." },
    { number: 13, kind: "Objective", prompt: "The interest on a debenture is payable", options: ["only when the company makes a profit", "only in years when there is a dividend", "only when the shares are sold", "whether or not the company makes a profit"], answer: "D", explanation: "Debenture interest is a fixed obligation, so it is paid even without profit." },
    { number: 14, kind: "Objective", prompt: "Which of these normally gives its holder a vote at company meetings?", options: ["debenture", "ordinary share", "bond", "insurance policy"], answer: "B", explanation: "Ordinary shareholders usually have voting rights." },
    { number: 15, kind: "Objective", prompt: "Which of these is an unquoted company?", options: ["a company whose shares are listed in the financial press", "a public company whose shares trade on the stock exchange", "a private company", "a company whose shares are quoted on the stock exchange"], answer: "C", explanation: "A private company cannot offer its shares to the public, so its shares are not quoted." },
    { number: 16, kind: "Theory", prompt: "Explain the difference between a quoted company and an unquoted company.", answer: "A quoted company has its shares listed on a stock exchange, where they are bought and sold and their prices are published. An unquoted company has shares that are not listed, so they are traded privately between buyer and seller and the price is agreed between the parties. Private companies are always unquoted." },
    { number: 17, kind: "Theory", prompt: "Distinguish between a share and a debenture, giving two differences.", answer: "A share is a unit of ownership, so the holder is a part owner who may vote and receives a dividend that depends on profit. A debenture is a long-term loan to the company, so the holder is a creditor who receives fixed interest whether or not the company makes a profit and does not have a vote." },
    { number: 18, kind: "Theory", prompt: "Explain what a bond is, and how it differs from a share.", answer: "A bond is a long-term loan certificate. The holder lends money to the issuer, such as a government or large organisation, which pays fixed interest and repays the amount at maturity. A share makes the holder a part owner of a company and gives a dividend that depends on profit. The bondholder is a lender and not an owner." },
    { number: 19, kind: "Theory", prompt: "A company has a debenture of ₦250,000 paying 8 per cent interest a year. Calculate the yearly interest, and state whether the debenture holder becomes an owner of the company.", answer: "Yearly interest = 0.08 × ₦250,000 = ₦20,000. The debenture holder does not become an owner, because a debenture is a loan to the company. The holder is a creditor and receives fixed interest, and does not own shares." },
    { number: 20, kind: "Theory", prompt: "Explain why a company might raise money by issuing debentures rather than new shares.", answer: "Issuing debentures does not give lenders ownership or a vote, so the existing owners keep control of the company. Interest is a fixed cost that is known in advance, which helps planning. A company may choose debentures when it expects profits high enough to pay the interest and wants to avoid sharing its profits with new owners." },
  ] as PracticeQuestion[],
};
