import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondCommerceWeek7: Lesson = {
  id: "ss2-second-commerce-week-7",
  week: "Week 07",
  title: "Mid-term review",
  subtitle: "A recap of weeks 1 to 6: First Term revision, credit, trade associations, combinations, the principles of insurance and types of insurance.",
  source: "Written by Edify for the SS2 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the main First Term topics that matter for companies, cooperatives and trade documents.",
    "Calculate interest on credit, trade discounts and contribution between insurers.",
    "Explain the roles of trade associations and chambers of commerce.",
    "Identify consortiums, cartels, syndicates and the types of merger.",
    "State and apply the principles of insurance and distinguish the types of life policy.",
  ],
  sections: [
    {
      heading: "1. Companies, cooperatives and trade documents",
      paragraphs: [
        "A private limited company is written Ltd and cannot offer its shares to the public. A public limited company is written Plc and can. The memorandum of association sets out the company’s external details, such as its name and objects. The articles of association set out its internal rules, such as how directors are appointed and how meetings are run.",
        "In trade, a letter of enquiry starts the process. The seller answers with a quotation or proforma invoice. The buyer’s order is followed by an invoice and a delivery note. In foreign trade, the shipping company issues a bill of lading as a receipt for the goods.",
      ],
    },
    {
      heading: "2. Discounts and credit: worked examples",
      paragraphs: [
        "Worked example 1: a wholesaler lists goods at ₦60,000 and allows a trade discount of 15%. The discount is 0.15 × ₦60,000 = ₦9,000, so the net price is ₦60,000 − ₦9,000 = ₦51,000. The discount may be shown on the invoice, but the books record only the net amount.",
        "Worked example 2: a shop has an overdraft of ₦300,000 at 15% a year and is overdrawn for 4 months. The interest is 0.15 × ₦300,000 × 4/12 = ₦15,000. Credit gives buyers the goods now, but the interest adds to the total cost. A seller who gives credit gains sales but risks bad debts.",
      ],
    },
    {
      heading: "3. Trade associations and chambers of commerce",
      paragraphs: [
        "A trade association is formed by businesses in one trade to protect and promote their interests. It speaks to government for members, sets standards, gives information and settles disputes. A chamber of commerce covers businesses of many kinds in one area. Its work includes trade promotion, trade fairs and the issue of certificates of origin, which are often needed for exports.",
      ],
    },
    {
      heading: "4. Combinations between firms",
      paragraphs: [
        "A consortium is a temporary group of firms for one large project. A cartel or price ring is an agreement among sellers to control price or output, and it reduces competition. A syndicate pools resources for one large transaction. A merger joins firms into one business. A horizontal merger joins firms at the same stage making the same product, a vertical merger joins firms at different stages, and a conglomerate merger joins firms in unrelated businesses.",
        "Criticisms of mergers include the risk of monopoly, higher prices, less choice for consumers and job losses.",
      ],
    },
    {
      heading: "5. Principles of insurance: worked example",
      paragraphs: [
        "The six principles are insurable interest, utmost good faith, indemnity, proximate cause, contribution and subrogation. Insurable interest means the insured stands to lose financially. Utmost good faith requires full and honest disclosure of material facts. Indemnity puts the insured back in the same position and no better.",
        "Worked example 3: a trader’s stock worth ₦800,000 is destroyed by fire. The stock is insured for ₦1,000,000. Under indemnity the claim is limited to the actual loss, so the insurer pays ₦800,000, not ₦1,000,000. If the same stock were insured with two insurers for ₦500,000 each, each would pay half of the ₦800,000 loss, which is ₦400,000, under contribution.",
      ],
    },
    {
      heading: "6. Types of insurance and life policies",
      paragraphs: [
        "Fire insurance covers damage to property by fire. Fidelity guarantee insurance protects an employer against the dishonesty of an employee. Motor vehicle and marine insurance cover vehicles and ships with their cargo. Life cover is called assurance because death is certain, and only its timing is uncertain.",
        "A whole life policy pays the sum assured on death, whenever it happens, and has no maturity date. An endowment policy pays at the end of its term if the insured is alive, or on death within the term. Underwriting is the process of assessing a risk, and the underwriter is the person who carries it out. Reinsurance passes part of a large risk to another insurer.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A trade discount may be shown on the invoice, but the books record only the net amount.",
    "Under indemnity an insurer cannot pay more than the actual loss.",
    "Under contribution, insurers share a loss in proportion to the sums they insure.",
    "A cartel reduces competition. A consortium is temporary and built for one project.",
    "Life cover is called assurance because death is certain. Only its timing is not.",
    "An endowment policy pays at the end of its term. A whole life policy has no maturity date.",
  ],
  summary:
    "Weeks 1 to 6 cover companies, cooperatives and trade documents, discounts and credit, trade associations and chambers of commerce, combinations between firms, the principles of insurance and types of insurance. Calculations on discount, interest and contribution follow the same steps each time. Principles such as indemnity and contribution decide how much an insurer pays. Trade bodies and combinations explain how businesses protect themselves and how competition can be reduced.",
  quick: {
    intro: "Mid-term review sheet. The main points from weeks 1 to 6.",
    blocks: [
      {
        heading: "1. Calculations",
        points: [
          "Trade discount: discount = rate × list price, then net price = list price − discount.",
          "Interest: rate × amount × time in years.",
          "Contribution: each insurer pays (its sum insured ÷ total sums insured) × loss.",
        ],
        warning: "Check the time unit. Four months is 4/12 of a year.",
      },
      {
        heading: "2. Institutions and combinations",
        points: [
          "Trade association: one trade. Chamber of commerce: many trades in one area.",
          "Consortium: temporary. Cartel: fixes price or output. Merger: firms become one.",
        ],
      },
      {
        heading: "3. Insurance",
        points: [
          "Six principles: insurable interest, utmost good faith, indemnity, proximate cause, contribution, subrogation.",
          "Whole life: no maturity date. Endowment: fixed term.",
        ],
        warning: "Life assurance pays a fixed sum assured. It is not a contract of indemnity.",
      },
    ],
    likely: [
      { question: "What is the net price of goods listed at ₦60,000 with a 15% trade discount?", answer: "₦51,000." },
      { question: "What is the interest on ₦300,000 at 15% a year for 4 months?", answer: "₦15,000." },
      { question: "What is the difference between a consortium and a cartel?", answer: "A consortium is temporary and built for one project. A cartel is an agreement to control price or output." },
      { question: "Which principle limits an insurer’s payment to the actual loss?", answer: "Indemnity." },
      { question: "What is a horizontal merger?", answer: "A merger between firms at the same stage making the same product." },
      { question: "Which policy pays at the end of its term if the insured is alive?", answer: "An endowment policy." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A shop has an overdraft of ₦300,000 at 15% a year and is overdrawn for 4 months. The interest charged is", options: ["₦15,000", "₦45,000", "₦4,500", "₦150,000"], answer: "A", explanation: "Interest is 0.15 × ₦300,000 × 4/12 = ₦15,000." },
    { number: 2, kind: "Objective", prompt: "Goods are invoiced at ₦50,000 with a trade discount of 5%. The amount the trader pays is", options: ["₦45,000", "₦2,500", "₦52,500", "₦47,500"], answer: "D", explanation: "The discount is 5% of ₦50,000 = ₦2,500. ₦50,000 − ₦2,500 = ₦47,500." },
    { number: 3, kind: "Objective", prompt: "The discount that a seller allows for prompt payment and that is entered in the books as discount allowed is the", options: ["list discount", "trade discount", "quantity discount", "cash discount"], answer: "D", explanation: "Cash discount is recorded in the books as discount allowed by the seller and discount received by the buyer." },
    { number: 4, kind: "Objective", prompt: "The shipping company issues which document as a receipt for goods shipped and as evidence of the contract of carriage?", options: ["letter of enquiry", "bill of lading", "delivery note", "standing order"], answer: "B", explanation: "A bill of lading is issued by the shipping company as a receipt for the goods and evidence of the contract of carriage." },
    { number: 5, kind: "Objective", prompt: "Two firms at the same stage of production, making the same product, agree to combine into one company. This is a", options: ["vertical merger", "horizontal merger", "conglomerate merger", "price ring"], answer: "B", explanation: "Firms at the same stage making the same product that combine form a horizontal merger." },
    { number: 6, kind: "Objective", prompt: "Several construction firms join for one bridge project, each keeping its own name, and the group ends when the bridge is finished. The group is a", options: ["syndicate of banks", "cartel", "consortium", "chamber of commerce"], answer: "C", explanation: "A consortium is a temporary association of firms formed for one large project." },
    { number: 7, kind: "Objective", prompt: "A man insures his neighbour’s house, to which he has no financial link. Which principle does this breach?", options: ["contribution", "indemnity, which limits the claim to the actual loss", "subrogation", "insurable interest"], answer: "D", explanation: "The insured must stand to lose financially. A person with no financial link to the house has no insurable interest." },
    { number: 8, kind: "Objective", prompt: "After paying a fire claim, an insurer recovers the cost from the person whose negligence caused the fire. This right is the principle of", options: ["subrogation", "utmost good faith", "proximate cause", "insurable interest"], answer: "A", explanation: "Subrogation lets the insurer take over the insured’s right to recover from a third party after paying the claim." },
    { number: 9, kind: "Objective", prompt: "A building insured for ₦600,000 with insurer A and ₦300,000 with insurer B suffers a loss of ₦450,000. Under contribution, insurer A pays", options: ["₦150,000", "₦300,000", "₦450,000", "₦225,000"], answer: "B", explanation: "A pays 600,000 ÷ 900,000 × ₦450,000 = ₦300,000. B pays ₦150,000, which totals ₦450,000." },
    { number: 10, kind: "Objective", prompt: "A policy under which the sum is paid at the end of ten years if the insured is still alive is known as", options: ["fire policy", "whole life policy", "endowment policy", "marine policy"], answer: "C", explanation: "An endowment policy pays at the end of a fixed term if the insured survives to that date." },
    { number: 11, kind: "Objective", prompt: "A borrower takes a loan to buy land and gives the land to the lender as security. The loan is a", options: ["standing order", "bank overdraft", "trade credit", "mortgage"], answer: "D", explanation: "A mortgage is a loan to buy property, with the property held as security for the loan." },
    { number: 12, kind: "Objective", prompt: "Which statement about a public limited company is correct?", options: ["It may offer its shares to the general public", "It cannot have more than one shareholder", "It is never allowed to employ more than ten staff", "Its shares may be sold only to the government"], answer: "A", explanation: "A public limited company may offer its shares to the general public." },
    { number: 13, kind: "Objective", prompt: "The internal rules dealing with how a company’s meetings, votes and directors are run are contained in its", options: ["prospectus", "memorandum of association", "articles of association", "bill of lading"], answer: "C", explanation: "The articles of association contain the internal rules of the company." },
    { number: 14, kind: "Objective", prompt: "An employer who wants protection against a storekeeper stealing stock should take out", options: ["marine insurance", "fidelity guarantee insurance", "life assurance", "public liability insurance"], answer: "B", explanation: "Fidelity guarantee insurance covers loss caused by an employee’s dishonesty, such as theft." },
    { number: 15, kind: "Objective", prompt: "A chamber of commerce issues a document stating the country in which exported goods were made. The document is a", options: ["delivery note", "letter of credit", "bank draft", "certificate of origin"], answer: "D", explanation: "A certificate of origin states the country where the goods were made, and it is often needed for exports." },
    { number: 16, kind: "Theory", prompt: "A wholesaler lists a carton of drinks at ₦60,000 and allows a trade discount of 15%. Calculate the net price and explain how the trade discount is shown in the accounts.", answer: "The discount is 0.15 × ₦60,000 = ₦9,000. The net price is ₦60,000 − ₦9,000 = ₦51,000. The discount may be shown on the invoice as a deduction from the list price, but the books record only the net amount of ₦51,000." },
    { number: 17, kind: "Theory", prompt: "Explain two advantages and two disadvantages of giving trade credit to customers, from the point of view of the seller.", answer: "Advantages: credit increases sales, because customers without cash can still buy, and it helps the seller to keep regular customers. Disadvantages: the seller may suffer bad debts, and money is tied up in debtors, which can cause cash-flow problems." },
    { number: 18, kind: "Theory", prompt: "Explain how a chamber of commerce could help a business that wants to export goods.", answer: "A chamber of commerce can issue a certificate of origin, which states the country where the goods were made and is often needed for exports. It can also provide trade information, advice on markets and the chance to show products at trade fairs or exhibitions." },
    { number: 19, kind: "Theory", prompt: "A trader’s stock worth ₦800,000 is destroyed by fire. The stock is insured for ₦1,000,000. Explain how the principle of indemnity affects the amount the insurer must pay.", answer: "Under indemnity the insured is put back in the same financial position as before the loss, and no better. The insurer therefore pays only the actual loss of ₦800,000, not the sum insured of ₦1,000,000. The insured cannot profit from the fire." },
    { number: 20, kind: "Theory", prompt: "Explain why a cartel harms buyers, and contrast it with a consortium.", answer: "A cartel is an agreement between producers to control price or output. With less competition, buyers usually pay more and have less choice. A consortium is a temporary association of firms formed to carry out one large project. It is not formed to control the market, and it ends when the project is finished." },
  ] as PracticeQuestion[],
};
