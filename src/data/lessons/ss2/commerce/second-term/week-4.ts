import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondCommerceWeek4: Lesson = {
  id: "ss2-second-commerce-week-4",
  week: "Week 04",
  title: "Consortium, cartel, merger and other combinations",
  subtitle: "How firms combine through consortiums, cartels, syndicates, price rings and mergers, with the reasons for merging and the criticisms of it.",
  source: "Written by Edify for the SS2 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Discuss consortiums, cartels, syndicates and price rings, and give a practical example of each.",
    "Mention and describe the types of merger.",
    "Justify the reasons why companies merge.",
    "Discuss the criticisms made against mergers.",
  ],
  sections: [
    {
      heading: "1. Forms of combination between firms",
      paragraphs: [
        "Firms combine in several ways. Some combinations are temporary and some are permanent. In a combination, firms agree to work together to gain some benefit that none could gain alone, such as a large contract, a lower cost of production or control of the market.",
        "A consortium is a temporary association of firms that join together to carry out a large project, such as building a bridge or a power plant. Each firm keeps its own identity and shares the cost, the risk and the profit according to the agreement. When the project is finished, the consortium ends.",
      ],
    },
    {
      heading: "2. Cartels, price rings and syndicates",
      paragraphs: [
        "A cartel is an agreement between producers of the same product to control the market. The members may agree to fix a common price, to limit output, or to divide the market between them. A cartel reduces competition, so buyers usually pay more. Cartels are regarded as harmful to consumers, and many countries forbid them.",
        "A price ring is a group of sellers who agree to charge the same price for a product, so that no one undercuts the others. It is a form of collusion, and it works in much the same way as a cartel. A syndicate is a group of firms or persons who pool resources to carry out a large transaction, such as buying and selling a big consignment of goods, and share the risk and the profit.",
      ],
      points: [
        "Cartel: producers agree to control price, output or markets.",
        "Price ring: sellers agree to charge the same price.",
        "Syndicate: a pool of firms or persons for one large business deal.",
      ],
    },
    {
      heading: "3. Meaning of a merger",
      paragraphs: [
        "A merger is the joining of two or more firms to form one new business. Usually one firm takes over the others, or the firms agree to combine their assets and their shareholders. After the merger, the firms are no longer separate businesses in the market.",
      ],
      table: {
        caption: "Types of merger",
        head: ["Type", "What joins", "Example"],
        rows: [
          ["Horizontal merger", "Two firms making the same product at the same stage", "Two bottling companies join"],
          ["Vertical merger", "Firms at different stages of production or distribution", "A cocoa processor joins a firm that sells its products to shops"],
          ["Conglomerate merger", "Firms in unrelated businesses", "A bank joins a firm that makes soft drinks"],
        ],
      },
    },
    {
      heading: "4. Reasons why companies merge",
      paragraphs: [
        "Firms merge to gain economies of scale. A bigger firm can buy raw materials in bulk, spread its fixed costs over more output and borrow money on better terms. A merger can also give a firm access to new markets, since the other firm may already have customers or distribution in another area.",
        "Merging can reduce competition, which gives the new firm more control over price. It can also help a firm to spread its risk across different products, as in a conglomerate merger. Sometimes a firm merges to gain technology, skilled staff or a brand name that would take years to build.",
      ],
    },
    {
      heading: "5. Criticisms of mergers",
      paragraphs: [
        "Critics say that a merger that reduces competition can lead to a monopoly, where one firm controls the market and can raise prices. Consumers then have less choice. A merger may also lead to job losses, since the new firm often closes duplicate offices and factories and cuts staff.",
        "Mergers are sometimes criticised because the benefits of lower costs do not always reach the customer. The new firm may keep the savings as extra profit. For these reasons, competition authorities examine large mergers before they are allowed. In Nigeria, the Federal Competition and Consumer Protection Act 2018 deals with competition matters, including mergers, and the Federal Competition and Consumer Protection Commission enforces it.",
      ],
    },
    {
      heading: "6. A worked example",
      paragraphs: [
        "Two bakeries in the same town, Mrs Bello’s Bakery and Adeyemi Bakes, agree to merge to form one company. Before the merger, each bakery buys flour in small amounts. After the merger, the new company buys flour in bulk and gets a lower price per bag, which lowers its cost of production. Because the two bakeries were in the same business at the same stage, this is a horizontal merger. The merged company may now have a larger share of the town’s market, which is one of the criticisms a regulator would examine.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A consortium is temporary. Each firm keeps its identity and it ends when the project is finished.",
    "A cartel is an agreement between producers to control price, output or markets.",
    "A horizontal merger joins firms at the same stage making the same product.",
    "A vertical merger joins firms at different stages of production or distribution.",
    "A conglomerate merger joins firms in unrelated businesses.",
    "The main criticism of mergers is that they can create a monopoly and reduce consumer choice.",
  ],
  summary:
    "A consortium is a temporary group of firms working on one large project. A cartel or price ring is an agreement among sellers to control price or output, and it reduces competition. A merger joins two or more firms into one and may be horizontal, vertical or conglomerate. Firms merge to gain economies of scale and access to markets, but critics fear monopoly, higher prices and job losses.",
  quick: {
    intro: "Week 4 revision sheet. Combinations between firms and mergers.",
    blocks: [
      {
        heading: "1. Temporary and agreed combinations",
        points: [
          "Consortium: temporary, for one project.",
          "Syndicate: pooled resources for one big deal.",
          "Cartel and price ring: agreements to control price or output.",
        ],
        warning: "Cartels and price rings reduce competition. A consortium does not.",
      },
      {
        heading: "2. Types of merger",
        points: [
          "Horizontal: same product, same stage.",
          "Vertical: different stages of production or distribution.",
          "Conglomerate: unrelated businesses.",
        ],
      },
      {
        heading: "3. Reasons and criticisms",
        points: [
          "Reasons: economies of scale, new markets, less risk, technology.",
          "Criticisms: monopoly, higher prices, job losses, less choice.",
        ],
      },
    ],
    likely: [
      { question: "What is a consortium?", answer: "A temporary association of firms that join together for one large project." },
      { question: "What is a cartel?", answer: "An agreement between producers of the same product to control price, output or markets." },
      { question: "What is a price ring?", answer: "A group of sellers who agree to charge the same price for a product." },
      { question: "What is a horizontal merger?", answer: "A merger between firms making the same product at the same stage." },
      { question: "What is a conglomerate merger?", answer: "A merger between firms in unrelated businesses." },
      { question: "Name one criticism of mergers.", answer: "They can create a monopoly, which raises prices and reduces choice for consumers." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A consortium is best described as a", options: ["temporary association of firms formed for one large project", "rival sellers’ agreement to fix prices", "group of shops in one street", "government agency that sets the price of every good"], answer: "A", explanation: "A consortium is a temporary association formed to carry out a large project, and it ends when the project is finished." },
    { number: 2, kind: "Objective", prompt: "In a consortium, each member firm normally", options: ["is controlled by a single shareholder", "gives up its name and becomes a department", "is paid a fixed wage by the others", "keeps its own identity and shares cost, risk and profit"], answer: "D", explanation: "Member firms in a consortium keep their identity and share the cost, risk and profit under the agreement." },
    { number: 3, kind: "Objective", prompt: "A cartel is an agreement between producers to", options: ["share the profits of a single shop in a town", "control the price, output or markets of a product", "merge into one company and sell its shares", "lower the wages of their workers"], answer: "B", explanation: "A cartel is an agreement between producers to control price, output or markets, which reduces competition." },
    { number: 4, kind: "Objective", prompt: "A cartel is harmful to consumers mainly because it", options: ["increases the number of sellers in the market", "reduces competition, so prices are usually higher", "makes goods cheaper by cutting the cost of production", "forces buyers to pay in advance"], answer: "B", explanation: "With less competition, cartel members can keep prices higher than competition would allow." },
    { number: 5, kind: "Objective", prompt: "A group of sellers who agree to charge the same price for a product is called a", options: ["consortium of schools", "syndicate of banks", "price ring", "cooperative society"], answer: "C", explanation: "A price ring is a group of sellers who agree on one price so that no one undercuts the others." },
    { number: 6, kind: "Objective", prompt: "A syndicate is a group of firms or persons that", options: ["pool resources to carry out one large transaction and share the profit", "compete with each other for every customer in the town", "fix the national wage rate", "sell only second-hand goods"], answer: "A", explanation: "A syndicate pools resources for a large deal and shares the risk and the profit." },
    { number: 7, kind: "Objective", prompt: "A merger is best defined as", options: ["a loan given by one bank to another", "the splitting of one firm into two shops", "the joining of two or more firms to form one business", "a temporary project between two schools"], answer: "C", explanation: "A merger joins two or more firms, so that they become one business." },
    { number: 8, kind: "Objective", prompt: "A merger between two firms making the same product at the same stage of production is called a", options: ["vertical merger", "horizontal merger", "conglomerate merger", "cartel"], answer: "B", explanation: "A horizontal merger joins firms at the same stage making the same or similar products." },
    { number: 9, kind: "Objective", prompt: "A merger between a firm that processes cocoa and a firm that sells its products to shops is a", options: ["consortium", "horizontal merger", "conglomerate merger", "vertical merger"], answer: "D", explanation: "Firms at different stages of the same production chain join in a vertical merger." },
    { number: 10, kind: "Objective", prompt: "A conglomerate merger joins firms that are", options: ["owned by one family", "making the same product", "at different stages of one process", "in unrelated businesses"], answer: "D", explanation: "In a conglomerate merger the firms are in unrelated businesses, which can spread the risk." },
    { number: 11, kind: "Objective", prompt: "One reason why companies merge is to gain", options: ["economies of scale, which lower the cost per unit", "a separate legal identity for every branch", "a smaller share of the market", "a guarantee of higher wages for every worker"], answer: "A", explanation: "A larger firm can buy in bulk and spread fixed costs, which lowers the cost per unit." },
    { number: 12, kind: "Objective", prompt: "Firms that merge may gain access to", options: ["a government ban on competitors", "new markets and customers of the other firm", "free raw materials from the state", "a loan with no need to repay"], answer: "B", explanation: "The other firm may already have customers or distribution in areas the first firm did not reach." },
    { number: 13, kind: "Objective", prompt: "A main criticism of mergers is that they may create a", options: ["consortium for every project in the country", "cooperative society in every town", "monopoly, which gives one firm control over price", "trade fair in every market"], answer: "C", explanation: "A merger that removes competitors can leave one firm controlling the market and its price." },
    { number: 14, kind: "Objective", prompt: "After a merger, a common criticism is that", options: ["the new firm must cut the quality of its products", "every worker is paid a higher wage automatically", "the new firm may close duplicate offices and cut jobs", "the old firms must pay a tax on the merger itself"], answer: "C", explanation: "Merged firms often remove duplicate jobs, which is one of the main complaints about mergers." },
    { number: 15, kind: "Objective", prompt: "Which of these is a combination that reduces competition by agreement rather than by merging?", options: ["consortium for a bridge", "cartel", "temporary joint venture to build a school", "conglomerate that makes soft drinks and banking"], answer: "B", explanation: "A cartel is an agreement between separate producers to control price or output, which reduces competition without a merger." },
    { number: 16, kind: "Theory", prompt: "Explain the difference between a consortium and a cartel.", answer: "A consortium is a temporary association of firms formed to carry out one large project, and it ends when the project is finished. Each firm keeps its identity. A cartel is an agreement between producers of the same product to control price, output or markets, which reduces competition, and it is usually not temporary." },
    { number: 17, kind: "Theory", prompt: "Describe the three types of merger, giving one example of each.", answer: "A horizontal merger joins firms making the same product at the same stage, such as two bottling companies. A vertical merger joins firms at different stages of production or distribution, such as a cocoa processor and a firm that sells to shops. A conglomerate merger joins firms in unrelated businesses, such as a bank and a soft drinks maker." },
    { number: 18, kind: "Theory", prompt: "Justify two reasons why companies merge.", answer: "Companies merge to gain economies of scale, because a bigger firm can buy in bulk and spread its fixed costs over more output. They also merge to gain access to new markets and customers that the other firm already has." },
    { number: 19, kind: "Theory", prompt: "Discuss two criticisms made against mergers.", answer: "A merger that reduces competition can create a monopoly, which lets one firm raise prices and reduce consumer choice. A merger may also cause job losses, because the new firm often closes duplicate offices and factories and cuts staff." },
    { number: 20, kind: "Theory", prompt: "Explain why a price ring harms buyers, and say how it is different from a syndicate.", answer: "A price ring is a group of sellers who agree to charge the same price, so buyers cannot find a lower price from another seller, and this reduces competition. A syndicate is a group of firms or persons who pool resources to carry out one large transaction and share the profit. A syndicate does not necessarily fix a price for the whole market." },
  ] as PracticeQuestion[],
};
