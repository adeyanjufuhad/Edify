import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const eng2Week9: Lesson = {
  id: "ss1-second-english-week-9",
  week: "Week 09",
  title: "Stock exchange words; four-syllable stress; compound sentences",
  subtitle: "Learn the vocabulary of the stock exchange, place stress correctly on four-syllable words, and join main clauses into compound sentences.",
  source: "Written by Edify for the SS1 Second Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Use words associated with the stock exchange correctly.",
    "Place stress correctly on four-syllable words.",
    "Form compound sentences with coordinating conjunctions and semicolons.",
    "Avoid the comma splice when joining main clauses.",
  ],
  sections: [
    {
      heading: "1. Vocabulary: the stock exchange",
      paragraphs: [
        "A stock exchange is a market where shares in companies are bought and sold. In Nigeria it is the Nigerian Exchange (NGX), formerly called the Nigerian Stock Exchange, and the capital market is regulated by the Securities and Exchange Commission (SEC). A share is a unit of ownership in a company; a person who owns shares is a shareholder or investor. Stocks and securities are general words for shares and similar investments. A company whose shares are traded on the exchange is listed or quoted.",
        "A stockbroker buys and sells shares on behalf of investors. A dividend is the part of a company’s profit paid to shareholders, and bonus shares are extra shares given free to existing shareholders. When a company first offers its shares to the public, it is an initial public offering (IPO). A portfolio is the collection of investments a person owns. In a bull market, share prices are rising; in a bear market, they are falling. Shareholders meet once a year at the annual general meeting (AGM).",
      ],
      points: ["share, shareholder, investor, stockbroker", "dividend, bonus shares, portfolio, IPO", "bull market (rising) / bear market (falling)", "NGX (exchange), SEC (regulator), AGM"],
    },
    {
      heading: "2. Spoken English: stress on four-syllable words",
      paragraphs: [
        "Four-syllable words are most often stressed on the first, second or third syllable. First: NEcessary, CEremony, CAtegory, DICtionary. Second: eCOnomy, deMOcracy, phoTOgraphy, inTELligent, aBIlity. Third: eduCAtion, inforMAtion, poliTIcian, matheMAtics, ecoNOmic.",
        "Endings help. Words ending in -tion, -sion, -cian and -ic stress the syllable just before the ending (eduCAtion, poliTIcian, ecoNOmic). Words ending in -graphy, -logy and -ity stress the syllable before -graphy, -logy or -ity (phoTOgraphy, biOlogy, aBIlity). Notice how stress moves within a word family: PHOtograph, phoTOgrapher, photoGRAphic; economy is eCOnomy but economic is ecoNOmic.",
      ],
      points: ["1st: NEcessary, CEremony", "2nd: eCOnomy, phoTOgraphy", "3rd: eduCAtion, poliTIcian", "Family: PHOtograph → phoTOgrapher → photoGRAphic"],
    },
    {
      heading: "3. Grammar: compound sentences",
      paragraphs: [
        "A compound sentence has two or more main clauses of equal importance, each of which could stand alone. They are joined in one of three ways. (1) A comma and a coordinating conjunction, remembered as FANBOYS: for, and, nor, but, or, yet, so. ‘Share prices fell, so many investors sold their shares.’ (2) A semicolon: ‘The market opened late; trading was slow.’ (3) A semicolon, a linking adverb and a comma: ‘The company made a profit; however, it paid no dividend.’",
        "Joining two main clauses with only a comma is an error called the comma splice: ‘Prices rose, we bought more shares’ is wrong. Correct it with a conjunction, a semicolon or a full stop. Choose the conjunction that shows the right link: and (addition), but and yet (contrast), or (choice), so (result), for (reason), nor (a further negative: ‘He did not call, nor did he write.’).",
      ],
      points: ["FANBOYS: for, and, nor, but, or, yet, so", "Clause, + conjunction + clause", "Clause; clause", "Comma splice: two clauses with only a comma"],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Bull market: prices rising. Bear market: prices falling. Think of a bull tossing up, a bear swiping down.",
    "A dividend is paid from profit; bonus shares are extra shares, not cash.",
    "A stockbroker trades for investors; the SEC regulates the market.",
    "The Nigerian Stock Exchange was renamed the Nigerian Exchange (NGX) in 2021.",
    "‘Nor’ is followed by inverted word order: ‘nor did he write’.",
    "‘However’ cannot join two clauses with only a comma: use a semicolon before it.",
  ],
  summary:
    "Stock exchange vocabulary includes share, shareholder, investor, stockbroker, dividend, bonus shares, portfolio, IPO, listed company, AGM, and bull (rising) and bear (falling) markets; in Nigeria the exchange is the NGX and the regulator is the SEC. Four-syllable words are stressed on the first (NEcessary), second (eCOnomy) or third (eduCAtion) syllable, and endings such as -tion, -ic, -graphy and -ity help to place the stress. A compound sentence joins main clauses with a comma and a FANBOYS conjunction, a semicolon, or a semicolon with a linking adverb such as however; a comma alone is a comma splice.",
  quick: {
    intro: "Week 9 revision sheet. Stock exchange, four-syllable stress and compound sentences.",
    blocks: [
      {
        heading: "1. Stock exchange",
        points: ["share, shareholder, stockbroker, portfolio.", "dividend (profit share), bonus shares, IPO, AGM.", "bull = rising; bear = falling. NGX; SEC regulates."],
      },
      {
        heading: "2. Four-syllable stress",
        points: ["NEcessary, CEremony; eCOnomy, phoTOgraphy.", "eduCAtion, poliTIcian, ecoNOmic."],
        memory: "-tion, -ic, -ity: stress the syllable just before.",
      },
      {
        heading: "3. Compound sentences",
        points: ["Clause, FANBOYS clause.", "Clause; clause.", "Clause; however, clause."],
        warning: "Comma alone between two clauses = comma splice.",
      },
    ],
    likely: [
      { question: "What is a dividend?", answer: "The part of a company’s profit paid to shareholders." },
      { question: "What is a bear market?", answer: "A market in which share prices are falling." },
      { question: "Who is a stockbroker?", answer: "A person who buys and sells shares on behalf of investors." },
      { question: "Mark the stress: economy, education, necessary.", answer: "eCOnomy, eduCAtion, NEcessary." },
      { question: "What are the FANBOYS conjunctions?", answer: "for, and, nor, but, or, yet, so." },
      { question: "Correct the comma splice: ‘Prices rose, we bought more shares.’", answer: "‘Prices rose, so we bought more shares.’ (or use a semicolon)." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A person who buys and sells shares on behalf of investors is a", options: ["stockbroker", "shareholder", "regulator", "consumer"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The part of a company’s profit paid to its shareholders is the", options: ["portfolio", "dividend", "capital", "index"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "A market in which share prices are generally rising is a", options: ["bear market", "black market", "bull market", "flea market"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "The collection of investments that a person owns is the person’s", options: ["dividend", "share", "listing", "portfolio"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "In Nigeria, the body that regulates the capital market is the", options: ["Securities and Exchange Commission", "Central Bank of Nigeria", "Nigerian Exchange", "National Assembly"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Which word is stressed on the second syllable?", options: ["necessary", "economy", "education", "ceremony"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Which word is stressed on the third syllable?", options: ["photography", "category", "politician", "intelligent"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Which word is stressed on the first syllable?", options: ["ability", "democracy", "information", "dictionary"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "A compound sentence contains", options: ["two or more main clauses", "one main clause and a subordinate clause", "only one clause", "no verb"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Choose the correct option: ‘Share prices fell, ___ many investors sold their shares.’", options: ["nor", "so", "although", "unless"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Which sentence contains a comma splice?", options: ["Prices rose, so we bought more.", "Prices rose; we bought more.", "Prices rose, we bought more.", "Prices rose. We bought more."], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Choose the correctly punctuated sentence.", options: ["The company made a profit, however it paid no dividend.", "The company made a profit however, it paid no dividend.", "The company made a profit however it paid no dividend.", "The company made a profit; however, it paid no dividend."], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Choose the correct option: ‘He did not call, nor ___.’", options: ["did he write", "he wrote", "he did write", "wrote he"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "The first sale of a company’s shares to the public is called", options: ["an annual general meeting", "an initial public offering", "a dividend", "a bear market"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Explain the meaning of six words associated with the stock exchange.", answer: "Sample answers: share: a unit of ownership in a company; shareholder: a person who owns shares; stockbroker: one who buys and sells shares for investors; dividend: part of a company’s profit paid to shareholders; portfolio: a person’s collection of investments; bull market: a market with rising prices; bear market: a market with falling prices; IPO: the first sale of a company’s shares to the public; AGM: the yearly meeting of shareholders." },
    { number: 16, kind: "Theory", prompt: "Mark the stress on these words: necessary, economy, photography, education, politician, ceremony.", answer: "NEcessary, eCOnomy, phoTOgraphy, eduCAtion, poliTIcian, CEremony." },
    { number: 17, kind: "Theory", prompt: "Show how stress moves in these word families: (a) photograph, photographer, photographic; (b) economy, economic.", answer: "(a) PHOtograph, phoTOgrapher, photoGRAphic. (b) eCOnomy, ecoNOmic." },
    { number: 18, kind: "Theory", prompt: "Join each pair into a compound sentence, using a different method each time: (a) The market opened. Trading was slow. (b) He invested wisely. He became rich. (c) She studied hard. She failed the test.", answer: "Sample: (a) The market opened; trading was slow. (b) He invested wisely, so he became rich. (c) She studied hard; however, she failed the test. (Or: She studied hard, but she failed the test.)" },
    { number: 19, kind: "Theory", prompt: "What is a comma splice? Correct these: (a) It was late, we went home. (b) I called him, he did not answer.", answer: "A comma splice joins two main clauses with only a comma. (a) It was late, so we went home. / It was late; we went home. (b) I called him, but he did not answer. / I called him; he did not answer." },
    { number: 20, kind: "Theory", prompt: "Write five compound sentences about saving or investing money, each using a different FANBOYS conjunction.", answer: "Sample: (1) I saved my pocket money, and I opened a bank account. (2) Shares can rise, but they can also fall. (3) You can buy shares, or you can keep your money in the bank. (4) Prices were falling, so the investor waited. (5) He had no money, nor did he have a job. (Also ‘for’ and ‘yet’.)" },
  ] as PracticeQuestion[],
};
