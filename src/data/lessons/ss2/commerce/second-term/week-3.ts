import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondCommerceWeek3: Lesson = {
  id: "ss2-second-commerce-week-3",
  week: "Week 03",
  title: "Trade associations and chambers of commerce",
  subtitle: "What trade associations are, their aims and functions, and what chambers of commerce do for businesses.",
  source: "Written by Edify for the SS2 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a trade association and explain why businesses join one.",
    "Highlight the aims and functions of trade associations.",
    "Define a chamber of commerce and state its functions.",
    "Distinguish between a trade association and a chamber of commerce.",
    "Give practical examples of how trade associations protect the interests of their members.",
  ],
  sections: [
    {
      heading: "1. Meaning of a trade association",
      paragraphs: [
        "A trade association is an organisation formed by businesses that deal in the same trade or industry, such as bakers, printers or manufacturers. Members join so that they can act together and protect their common interests. Membership is usually voluntary, and members pay subscriptions to the association.",
        "A good example is the Manufacturers Association of Nigeria (MAN), which brings together manufacturing firms. Other associations are formed by traders in a particular product, such as a group of petrol station owners or a group of cocoa exporters. Each association speaks for its own trade.",
      ],
    },
    {
      heading: "2. Aims of trade associations",
      paragraphs: [
        "The main aims are to protect and promote the interests of members, to maintain standards in the trade, and to influence the government and other bodies on policies that affect the trade. An association may aim to stop unfair competition, to encourage fair dealing among members, and to improve the image of the trade with the public.",
      ],
      points: [
        "Protect members against unfair competition and unfair laws.",
        "Set and maintain standards of quality and conduct in the trade.",
        "Speak to government for members, for example on tax and import duties.",
        "Promote the trade and its products to the public.",
      ],
    },
    {
      heading: "3. Functions of trade associations",
      paragraphs: [
        "A trade association provides information to its members, such as market prices, changes in the law and new technology. It may organise training and workshops for members. It can settle disputes between members, sometimes through an agreed procedure, so that members do not need to go to court. It negotiates with trade unions and suppliers on behalf of members, and it may publish a journal or newsletter.",
        "An association can also give members a collective voice. A single bakery finds it hard to change a government policy, but an association of bakers can present one case for all its members.",
      ],
    },
    {
      heading: "4. Chambers of commerce",
      paragraphs: [
        "A chamber of commerce is an organisation of businesses in a town, a region or a country that works to promote trade and commerce. Unlike a trade association, which covers one trade, a chamber of commerce covers businesses of many different kinds in the same area. The Lagos Chamber of Commerce and Industry is an example in Nigeria.",
        "The main functions of a chamber of commerce are to promote trade and investment, to provide trade information and advice to members, to organise trade fairs and exhibitions, and to represent the business community to government. Chambers issue certificates of origin, which state the country in which goods were made, and these are often needed for exports. They may also help to settle commercial disputes.",
      ],
      table: {
        caption: "Trade association and chamber of commerce compared",
        head: ["Point of comparison", "Trade association", "Chamber of commerce"],
        rows: [
          ["Who joins", "Businesses in one trade or industry", "Businesses of many kinds in one area"],
          ["Main purpose", "Protect and promote one trade", "Promote trade and commerce generally"],
          ["Typical service", "Industry standards and lobbying", "Certificates of origin and trade fairs"],
        ],
      },
    },
    {
      heading: "5. Why businesses join",
      paragraphs: [
        "Mrs Bello runs a small printing business. She joins an association of printers so that she hears about new prices of paper and ink, learns of changes in the law, and can take part in training. When a government rule would hurt printers, the association can put the case for all of them, which is more effective than one printer writing alone.",
        "Membership also brings trust. A customer who sees that a business belongs to a recognised association may feel more confident that the business keeps to agreed standards.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A trade association covers one trade or industry. A chamber of commerce covers businesses of many kinds in one area.",
    "The Manufacturers Association of Nigeria (MAN) is an example of a trade association.",
    "A chamber of commerce issues certificates of origin, which state where goods were made.",
    "Trade associations can speak for members to government as one collective voice.",
    "Membership of a trade association is usually voluntary, and members pay subscriptions.",
  ],
  summary:
    "A trade association brings together businesses in the same trade to protect their interests, set standards and speak to government. A chamber of commerce brings together businesses of many kinds in one area to promote trade and investment. Chambers provide trade information, organise trade fairs and issue certificates of origin. Both bodies give small businesses a collective voice that they would not have alone.",
  quick: {
    intro: "Week 3 revision sheet. Trade associations and chambers of commerce.",
    blocks: [
      {
        heading: "1. Trade associations",
        points: [
          "Formed by businesses in the same trade.",
          "Aims: protect members, set standards, speak to government.",
          "Functions: information, training, dispute settlement, a collective voice.",
        ],
      },
      {
        heading: "2. Chambers of commerce",
        points: [
          "Covers businesses of many kinds in one area.",
          "Functions: trade promotion, trade fairs, trade information, certificates of origin.",
        ],
        warning: "A trade association covers one trade. A chamber of commerce covers many trades in an area.",
      },
    ],
    likely: [
      { question: "What is a trade association?", answer: "An organisation of businesses in the same trade, formed to protect and promote their common interests." },
      { question: "Name one aim of a trade association.", answer: "To protect members against unfair competition, or to set standards in the trade." },
      { question: "What is a chamber of commerce?", answer: "An organisation of businesses in an area that promotes trade and commerce." },
      { question: "What is a certificate of origin?", answer: "A document stating the country in which goods were made." },
      { question: "How does a chamber of commerce differ from a trade association?", answer: "A chamber covers businesses of many kinds in an area. A trade association covers one trade." },
      { question: "Why is a collective voice useful to small businesses?", answer: "One association can put one case to government for all its members, which is more effective than one business acting alone." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A trade association is an organisation formed by", options: ["businesses that deal in the same trade or industry", "all the businesses in one town or local government area", "government officers in one ministry", "customers who buy the same product"], answer: "A", explanation: "A trade association brings together businesses in one trade or industry to protect their common interests." },
    { number: 2, kind: "Objective", prompt: "The Manufacturers Association of Nigeria is an example of a", options: ["government ministry", "chamber of commerce", "cooperative bank", "trade association"], answer: "D", explanation: "The Manufacturers Association of Nigeria brings together manufacturing firms, so it is a trade association." },
    { number: 3, kind: "Objective", prompt: "One main aim of a trade association is to", options: ["make profit for the government", "protect and promote the interests of its members", "give loans to customers at no interest", "end all competition in the market"], answer: "B", explanation: "Protecting and promoting members’ interests is the central aim of a trade association." },
    { number: 4, kind: "Objective", prompt: "A trade association can influence policy by", options: ["setting the rate of interest for banks", "collecting taxes on behalf of the state", "printing the national currency", "speaking to government on behalf of its members"], answer: "D", explanation: "Trade associations speak to government on matters that affect their members, such as taxes and import duties." },
    { number: 5, kind: "Objective", prompt: "A chamber of commerce is best described as an organisation of", options: ["businesses of many kinds in one area that promote trade", "members of one trade only, such as printers", "workers who join a trade union", "farmers who grow the same crop"], answer: "A", explanation: "A chamber of commerce brings together businesses of many kinds in a town, region or country to promote trade." },
    { number: 6, kind: "Objective", prompt: "A certificate of origin is issued to show", options: ["the date a company was registered", "the price of goods on the market", "the number of workers in a factory", "the country in which goods were made"], answer: "D", explanation: "A certificate of origin states the country in which goods were made, and exporters often need one." },
    { number: 7, kind: "Objective", prompt: "A trade fair or exhibition is often organised by a chamber of commerce to", options: ["promote the products of members", "close businesses that fail to pay tax", "set the national budget", "fix the wages of all workers"], answer: "A", explanation: "Trade fairs and exhibitions help members to show and sell their products to buyers." },
    { number: 8, kind: "Objective", prompt: "Membership of a trade association is usually", options: ["compulsory for every citizen", "voluntary, with members paying subscriptions", "free of charge to every business", "restricted to government-owned firms"], answer: "B", explanation: "Membership is usually voluntary, and members pay subscriptions to support the association." },
    { number: 9, kind: "Objective", prompt: "A service a trade association commonly provides to its members is", options: ["free delivery of all goods", "a loan of the whole capital of the business", "information on prices, laws and new technology", "a guarantee of profit"], answer: "C", explanation: "Trade associations keep members informed about prices, legal changes and new technology." },
    { number: 10, kind: "Objective", prompt: "A trade association that sets standards of quality is doing so to", options: ["raise the price of goods without limit", "prevent any new business from starting", "maintain the good name of the trade", "avoid paying any tax"], answer: "C", explanation: "Standards protect customers and the good name of the trade, which helps all members." },
    { number: 11, kind: "Objective", prompt: "The main difference between a trade association and a chamber of commerce is that a trade association", options: ["deals only with foreign customers", "is owned by the government", "does not have members", "covers one trade or industry only"], answer: "D", explanation: "A trade association covers one trade or industry, while a chamber of commerce covers businesses of many kinds in an area." },
    { number: 12, kind: "Objective", prompt: "A function of a chamber of commerce is to", options: ["print the national currency", "provide trade information and advice to members", "register all new companies in the area", "organise national elections for traders"], answer: "B", explanation: "Chambers of commerce give members trade information and advice and represent the business community." },
    { number: 13, kind: "Objective", prompt: "Which of these is a benefit of joining a trade association?", options: ["members can act together and have a collective voice", "members pay no subscriptions and receive no service", "members are forced to sell at a fixed loss", "members lose the right to run their business"], answer: "A", explanation: "Acting together gives members a stronger voice than any one business has alone." },
    { number: 14, kind: "Objective", prompt: "A trade association settles disputes between members in order to", options: ["increase the cost of raw materials for every member", "stop members from selling to rival traders", "avoid costly court cases and keep members working together", "transfer the business to the government"], answer: "C", explanation: "Settling disputes within the association saves time and cost and keeps members on good terms." },
    { number: 15, kind: "Objective", prompt: "A chamber of commerce may help a business that wants to export goods by", options: ["shipping the goods on its own vessel", "lending the whole price of the goods", "issuing a certificate of origin", "printing the buyer’s receipt"], answer: "C", explanation: "Certificates of origin are often needed for exports, and chambers issue them." },
    { number: 16, kind: "Theory", prompt: "Define a trade association and give two aims of a trade association.", answer: "A trade association is an organisation formed by businesses that deal in the same trade or industry, to protect and promote their common interests. Two aims are to protect members against unfair competition and to set and maintain standards of quality and conduct in the trade." },
    { number: 17, kind: "Theory", prompt: "Explain why a small printer would benefit more from joining an association of printers than from acting alone.", answer: "The association gives the printer information on prices, changes in the law and training. It also gives the printer a collective voice, so that one case can be put to government for all printers. A single printer would find it hard to change a government policy alone, but the association can do so for all its members." },
    { number: 18, kind: "Theory", prompt: "Define a chamber of commerce and state two of its functions.", answer: "A chamber of commerce is an organisation of businesses in a town, region or country that works to promote trade and commerce. Two functions are providing trade information and advice to members, and organising trade fairs and exhibitions. It may also issue certificates of origin and represent the business community to government." },
    { number: 19, kind: "Theory", prompt: "Distinguish between a trade association and a chamber of commerce, giving one example of each type of body.", answer: "A trade association covers businesses in one trade or industry, such as an association of manufacturers, and its aim is to protect and promote that trade. A chamber of commerce covers businesses of many kinds in one area, and its aim is to promote trade and commerce generally. The Manufacturers Association of Nigeria is an example of a trade association, and the Lagos Chamber of Commerce and Industry is an example of a chamber of commerce." },
    { number: 20, kind: "Theory", prompt: "Explain two ways in which a trade association protects the interests of its members.", answer: "A trade association can speak to government for its members about taxes, import duties or laws that would harm the trade. It can also set standards of quality and conduct, which protect the good name of the trade and prevent unfair dealing among members." },
  ] as PracticeQuestion[],
};
