import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondCommerceWeek8: Lesson = {
  id: "ss2-second-commerce-week-8",
  week: "Week 08",
  title: "Consumer protection I: rights and means",
  subtitle: "What consumer protection means, why it is needed, the rights of consumers, and the means by which consumers can be protected.",
  source: "Written by Edify for the SS2 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define consumer protection and say who a consumer is.",
    "Give reasons why consumers need protection.",
    "State the rights of consumers and give an example of each.",
    "Discuss the means by which consumers can be protected, including their own action, consumer associations and sellers’ guarantees.",
  ],
  sections: [
    {
      heading: "1. Meaning of consumer protection",
      paragraphs: [
        "A consumer is a person who buys goods or services for personal use, rather than for resale. Consumer protection is the set of measures taken to protect consumers against unfair trade practices, poor quality goods, unsafe products, false descriptions and cheating in weight or measure. It covers the actions of the buyer, of sellers and of the government.",
        "Consumer protection is needed because the seller usually knows more about the goods than the buyer does. A buyer may not be able to tell whether medicine is genuine, whether food has gone bad or whether a machine is safe. The protection rules try to close this gap in knowledge.",
      ],
    },
    {
      heading: "2. Why consumers need protection",
      paragraphs: [
        "Consumers can be harmed by unsafe goods, such as food that is contaminated or electrical appliances that can cause fire. They can be cheated by short weight, by adulteration, where a cheaper substance is mixed into a product, and by false labels. They can be misled by advertisements that make claims the product cannot meet. Sellers that dominate a market may charge unfair prices.",
        "Protection also helps honest sellers. When cheating is punished, honest traders are not forced out of business by those who cut corners, and the market works more fairly for everyone.",
      ],
      points: [
        "Unsafe goods can harm health or cause injury.",
        "Short weight and adulteration cheat the buyer of value.",
        "Misleading advertising leads buyers to make the wrong choice.",
      ],
    },
    {
      heading: "3. The rights of consumers",
      paragraphs: [
        "Consumers are generally recognised as having several rights. The right to safety means that goods should not harm the health or life of the buyer when used normally. The right to information means that the buyer should be given the facts needed to choose, such as the price, the ingredients and the expiry date on a label.",
        "The right to choose means that buyers should have access to a range of goods at competitive prices, so that they can decide what to buy. The right to be heard means that complaints should be listened to and taken seriously. The right to redress means that a buyer who has suffered from faulty goods can seek compensation, repair or replacement. The right to consumer education means that people should learn how to make wise choices and how to use their rights.",
      ],
      table: {
        caption: "Consumer rights and an example of each",
        head: ["Right", "Example"],
        rows: [
          ["Right to safety", "A bottle of drink that is sealed and fit to drink"],
          ["Right to information", "A label showing the price, ingredients and expiry date"],
          ["Right to choose", "Several brands of rice at different prices in one market"],
          ["Right to be heard", "A customer care desk that answers a written complaint"],
          ["Right to redress", "Replacement of a faulty kettle, or a refund"],
          ["Right to consumer education", "A school lesson on how to read a product label"],
        ],
      },
    },
    {
      heading: "4. Means of consumer protection",
      paragraphs: [
        "Consumers protect themselves by keeping receipts, reading labels, checking the weight and the expiry date before they pay, and buying from reputable sellers. They should complain promptly, in writing where possible, and keep a copy of the complaint. A buyer who keeps the receipt can prove the purchase, which is often needed for a refund or a repair.",
        "Consumer associations are groups formed to inform consumers, to test goods and to speak for consumers to sellers and government. Sellers protect consumers through guarantees and warranties, which are written promises that goods will work properly for a stated period, and through codes of conduct that they agree to follow. Government protects consumers through agencies and laws, which are covered in the next lesson.",
      ],
    },
    {
      heading: "5. Worked example",
      paragraphs: [
        "Mrs Bello buys a sealed packet of biscuits from a shop. When she opens it at home, the biscuits smell stale and the expiry date has passed. She has the right to safety, because the food is not fit to eat. She has the right to information, because the date was shown on the packet. She keeps the receipt, returns to the shop and makes a written complaint. The shop should replace the packet or refund her money, which is her right to redress.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A consumer buys goods or services for personal use, not for resale.",
    "Adulteration is the mixing of a cheaper substance into a product.",
    "The right to information covers price, ingredients and expiry date.",
    "The right to redress covers compensation, repair or replacement.",
    "A receipt is the buyer’s proof of purchase when claiming a refund.",
    "A warranty is a written promise that goods will work properly for a stated period.",
  ],
  summary:
    "Consumer protection guards buyers against unsafe goods, cheating, false labels and misleading advertising. Consumers have rights to safety, information, choice, being heard, redress and consumer education. Consumers protect themselves by keeping receipts, reading labels and complaining promptly. Consumer associations, sellers’ warranties and codes of conduct add to the protection that government provides.",
  quick: {
    intro: "Week 8 revision sheet. Consumer protection, its reasons and rights.",
    blocks: [
      {
        heading: "1. Meaning and reasons",
        points: [
          "A consumer buys for personal use. Consumer protection guards against unfair practices.",
          "Reasons: unsafe goods, short weight, adulteration, misleading adverts.",
        ],
      },
      {
        heading: "2. Rights",
        points: [
          "Safety, information, choice, being heard, redress, consumer education.",
          "Redress: compensation, repair or replacement.",
        ],
        warning: "The right to information is about the facts on a label. It is not about the seller’s profit.",
      },
      {
        heading: "3. Means of protection",
        points: [
          "The consumer: receipts, labels, prompt complaints in writing.",
          "The seller: warranties and codes of conduct.",
          "Others: consumer associations, government agencies and laws.",
        ],
      },
    ],
    likely: [
      { question: "What is a consumer?", answer: "A person who buys goods or services for personal use, not for resale." },
      { question: "What is adulteration?", answer: "Mixing a cheaper substance into a product." },
      { question: "What does the right to safety mean?", answer: "Goods should not harm the health or life of the buyer when used normally." },
      { question: "What does the right to redress give a buyer?", answer: "Compensation, repair or replacement for faulty goods." },
      { question: "Why should a buyer keep a receipt?", answer: "It is the proof of purchase needed for a refund or repair." },
      { question: "What is a warranty?", answer: "A written promise that goods will work properly for a stated period." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Consumer protection is best described as", options: ["a tax on the goods bought by households every month", "measures that guard buyers against unfair practices and unsafe goods", "a system that sets the wages of sellers", "a method of printing price lists"], answer: "B", explanation: "Consumer protection covers the measures that protect buyers against unfair practices, poor quality and unsafe goods." },
    { number: 2, kind: "Objective", prompt: "A consumer is a person who buys goods or services", options: ["for use in a factory to make other goods", "only for export to another country", "for personal use rather than for resale", "only from a government shop"], answer: "C", explanation: "A consumer buys for personal use. A trader who buys to resell is not a consumer in that transaction." },
    { number: 3, kind: "Objective", prompt: "One main reason consumers need protection is that sellers usually", options: ["pay tax on every sale made to a buyer", "have fewer workers than the buyers", "are not allowed to sell goods", "know more about the goods than the buyers do"], answer: "D", explanation: "Buyers often cannot judge the quality or safety of goods, so the seller’s knowledge gives it an advantage." },
    { number: 4, kind: "Objective", prompt: "The right that means goods should not harm the health or life of the buyer is the right to", options: ["safety", "choice", "redress", "information"], answer: "A", explanation: "The right to safety means that goods should not harm the buyer when used normally." },
    { number: 5, kind: "Objective", prompt: "A label that shows the price, ingredients and expiry date meets which right?", options: ["the right to choose", "the right to information", "the right to be heard", "the right to redress"], answer: "B", explanation: "The right to information means buyers should have the facts they need to decide, such as those shown on a label." },
    { number: 6, kind: "Objective", prompt: "The right to choose means that buyers should have access to", options: ["goods chosen for them by the government", "only one brand of each product", "a range of goods at competitive prices", "goods that cannot be returned"], answer: "C", explanation: "The right to choose depends on a range of goods and competition, so that buyers can decide what to buy." },
    { number: 7, kind: "Objective", prompt: "A customer care desk that listens to and answers written complaints is meeting the right to", options: ["be heard", "safety", "choice", "consumer education"], answer: "A", explanation: "The right to be heard means complaints should be listened to and taken seriously." },
    { number: 8, kind: "Objective", prompt: "A buyer whose new kettle is faulty asks for a replacement. This is an example of the right to", options: ["choice", "safety", "information", "redress"], answer: "D", explanation: "Redress covers compensation, repair or replacement when goods are faulty." },
    { number: 9, kind: "Objective", prompt: "A school lesson on how to read a product label and make wise choices meets the right to", options: ["safety", "consumer education", "redress", "a healthy environment"], answer: "B", explanation: "Consumer education helps people make wise choices and know how to use their rights." },
    { number: 10, kind: "Objective", prompt: "The document that best proves a purchase when a buyer claims a refund is the", options: ["warranty of a different product", "advertisement", "price list of the seller", "receipt"], answer: "D", explanation: "A receipt is the buyer’s proof of purchase. It is often needed for a refund or repair." },
    { number: 11, kind: "Objective", prompt: "A written promise by a seller that goods will work properly for a stated period is a", options: ["bill of exchange", "price list", "warranty", "standing order"], answer: "C", explanation: "A warranty is a written promise that goods will work properly for a stated period." },
    { number: 12, kind: "Objective", prompt: "A group formed to inform consumers, test goods and speak for buyers to sellers and government is a", options: ["consumer association", "trade union of traders", "chamber of commerce", "cartel"], answer: "A", explanation: "Consumer associations inform, test and speak for consumers." },
    { number: 13, kind: "Objective", prompt: "An advertisement that claims a product can do what it cannot do is an example of", options: ["a receipt for goods bought on credit", "a warranty", "misleading advertising", "a standing order"], answer: "C", explanation: "Misleading advertising makes claims that the product cannot meet, and consumer protection aims to stop it." },
    { number: 14, kind: "Objective", prompt: "Selling a bag of rice that weighs less than the weight shown on the bag is", options: ["a quantity discount given for a large order", "short weight, a form of cheating", "a trade discount", "a cash discount"], answer: "B", explanation: "Short weight cheats the buyer of the value paid for, and consumer protection tries to stop it." },
    { number: 15, kind: "Objective", prompt: "Mixing a cheaper substance into a food product in order to increase profit is called", options: ["adulteration", "warranty", "redress", "consumer education"], answer: "A", explanation: "Adulteration is the mixing of a cheaper substance into a product, which harms the buyer and the value paid for." },
    { number: 16, kind: "Theory", prompt: "Give three reasons why consumers need protection.", answer: "Consumers need protection because unsafe goods can harm their health or cause injury. They can be cheated by short weight, adulteration or false labels. They can also be misled by advertisements that make claims the product cannot meet. Protection also helps honest sellers, since cheats cannot undercut them." },
    { number: 17, kind: "Theory", prompt: "Explain the right to information, and give two examples of how it is met in practice.", answer: "The right to information means buyers should be given the facts they need to choose. Two examples are a label that shows the price, ingredients and expiry date, and a clear statement of the terms of a warranty or the conditions of a sale." },
    { number: 18, kind: "Theory", prompt: "Explain the right to redress and describe how a buyer can use it.", answer: "The right to redress means a buyer who has suffered loss from faulty goods can seek compensation, repair or replacement. The buyer can use it by keeping the receipt, returning the goods promptly and making a written complaint to the seller, asking for a refund or replacement." },
    { number: 19, kind: "Theory", prompt: "Explain two ways in which a consumer can protect himself or herself before and after buying goods.", answer: "Before buying, the consumer can read labels, check the weight and expiry date, and buy from reputable sellers. After buying, the consumer should keep the receipt and complain promptly, in writing where possible, if the goods are faulty." },
    { number: 20, kind: "Theory", prompt: "Explain the role of consumer associations in protecting buyers.", answer: "Consumer associations inform buyers about their rights and about the quality of goods. Some test products and publish the results. They speak for consumers to sellers and government, so that one buyer does not have to fight a complaint alone." },
  ] as PracticeQuestion[],
};
