import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondCommerceWeek9: Lesson = {
  id: "ss2-second-commerce-week-9",
  week: "Week 09",
  title: "Consumer protection II: agencies and laws",
  subtitle: "The government agencies that protect consumers in Nigeria, what each one does, and the laws behind their work.",
  source: "Written by Edify for the SS2 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "List and discuss the agencies that protect consumers in Nigeria.",
    "Explain the Federal Competition and Consumer Protection Act 2018 and the body it created.",
    "Describe the work of the Standards Organisation of Nigeria (SON) and NAFDAC.",
    "Enumerate and discuss the laws that protect consumers, including the sale of goods laws.",
  ],
  sections: [
    {
      heading: "1. Why agencies are needed",
      paragraphs: [
        "A single buyer cannot test every product, check every factory or stop every false advert. Government agencies do these jobs on behalf of all consumers. They set standards, inspect goods, register products, investigate complaints and take action against offenders. Laws give them their powers, and the agencies use those powers to enforce the law.",
      ],
    },
    {
      heading: "2. The Federal Competition and Consumer Protection Commission",
      paragraphs: [
        "The Federal Competition and Consumer Protection Act 2018 is the main law on consumer protection and competition in Nigeria. It repealed the Consumer Protection Council Act and put in its place the Federal Competition and Consumer Protection Commission (FCCPC). The Act also set up the Federal Competition and Consumer Protection Tribunal, which hears cases brought under the Act.",
        "The FCCPC works to protect consumers against unfair and misleading trade practices, and it enforces the competition rules that stop firms from abusing their power in the market. A buyer who wants to complain about a deceptive practice that affects many consumers can bring the matter to the FCCPC.",
      ],
      points: [
        "Set up by the Federal Competition and Consumer Protection Act 2018.",
        "Replaced the Consumer Protection Council.",
        "Enforces consumer protection and competition rules.",
      ],
    },
    {
      heading: "3. The Standards Organisation of Nigeria",
      paragraphs: [
        "The Standards Organisation of Nigeria Act 2015 repealed the older law under which SON was first set up in 1971, and re-established SON and the Standards Council of Nigeria. SON prepares and enforces standards for products, processes, systems and services. A standard is an agreed specification of quality, size or performance that a product must meet.",
        "SON provides product certification, which is third-party assessment of the quality of products and processes. Its SON Conformity Assessment Programme, known as SONCAP, verifies that imported goods meet the required standards before they are shipped to Nigeria. Goods that do not meet standards may be stopped or withdrawn, which protects buyers from inferior products.",
      ],
    },
    {
      heading: "4. NAFDAC",
      paragraphs: [
        "The National Agency for Food and Drug Administration and Control, known as NAFDAC, regulates food, drugs, cosmetics and bottled water. It registers products before they can be sold, inspects factories and markets, tests samples and acts against fake, expired or unregistered products. Its work protects the health of consumers, which is the right to safety in practice.",
        "A pharmacy or market trader who finds expired or fake drugs on sale can report them to NAFDAC. The agency can seize the products and take legal action against the seller.",
      ],
    },
    {
      heading: "5. Laws that protect consumers",
      paragraphs: [
        "The Federal Competition and Consumer Protection Act 2018 and the Standards Organisation of Nigeria Act 2015 have been described above. Sale of goods laws also protect buyers. In Nigeria, courts have relied on the English Sale of Goods Act 1893, and several states have their own sale of goods laws. These laws imply certain conditions into a contract of sale, such as that goods must be of merchantable quality, meaning they are fit to be sold under their description, and that goods must be reasonably fit for the purpose the buyer has made known to the seller.",
        "Because the law implies these conditions, a seller cannot always avoid responsibility for poor goods by saying nothing about them. A buyer who receives goods that are unfit for their normal use can use the sale of goods law, as well as the consumer protection law, to seek a remedy.",
      ],
    },
    {
      heading: "6. Worked example",
      paragraphs: [
        "Mr Musa buys a tin of baby food from a shop. The tin is not sealed and the label has no registration number. He can report the product to NAFDAC, which regulates food. If the shop had also given a false claim about the product on an advert, the matter could also be brought to the FCCPC. Mr Musa keeps the tin and the receipt, so that the agency has evidence.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The Federal Competition and Consumer Protection Act 2018 replaced the Consumer Protection Council with the FCCPC.",
    "The Standards Organisation of Nigeria Act 2015 re-established SON, which had first been set up in 1971.",
    "SONCAP verifies imported goods before they are shipped to Nigeria.",
    "NAFDAC regulates food, drugs, cosmetics and bottled water.",
    "Sale of goods laws imply the condition that goods are of merchantable quality.",
    "The FCCPC enforces consumer protection and competition rules through the Federal Competition and Consumer Protection Tribunal.",
  ],
  summary:
    "Government agencies protect consumers on behalf of all buyers. The FCCPC, created by the Federal Competition and Consumer Protection Act 2018, enforces consumer protection and competition rules. SON sets and enforces standards and runs SONCAP for imports. NAFDAC regulates food, drugs, cosmetics and bottled water. Sale of goods laws imply conditions that goods must be of merchantable quality and fit for the buyer’s purpose.",
  quick: {
    intro: "Week 9 revision sheet. Agencies and laws that protect consumers.",
    blocks: [
      {
        heading: "1. Agencies",
        points: [
          "FCCPC: consumer protection and competition, set up by the 2018 Act.",
          "SON: standards, product certification, SONCAP for imports. Act of 2015, which re-established it.",
          "NAFDAC: food, drugs, cosmetics and bottled water.",
        ],
        warning: "The FCCPC replaced the Consumer Protection Council. SON and NAFDAC are different bodies with different work.",
      },
      {
        heading: "2. Laws",
        points: [
          "Federal Competition and Consumer Protection Act 2018.",
          "Standards Organisation of Nigeria Act 2015, which re-established SON.",
          "Sale of goods laws: merchantable quality and fitness for purpose are implied.",
        ],
      },
    ],
    likely: [
      { question: "Which Act established the FCCPC?", answer: "The Federal Competition and Consumer Protection Act 2018." },
      { question: "What body did the FCCPC replace?", answer: "The Consumer Protection Council." },
      { question: "What does SON do?", answer: "It prepares and enforces standards for products, processes, systems and services." },
      { question: "What does NAFDAC regulate?", answer: "Food, drugs, cosmetics and bottled water." },
      { question: "What does SONCAP do?", answer: "It verifies that imported goods meet the required standards before shipment." },
      { question: "What condition do sale of goods laws imply?", answer: "That goods are of merchantable quality." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The commission set up by the Federal Competition and Consumer Protection Act 2018 to protect consumers and enforce competition rules is the", options: ["FCCPC", "NAFDAC", "SON", "Federal Inland Revenue Service"], answer: "A", explanation: "The Federal Competition and Consumer Protection Commission was established by the 2018 Act." },
    { number: 2, kind: "Objective", prompt: "Which body took the place of the Consumer Protection Council under the 2018 consumer and competition law?", options: ["National Insurance Commission", "Standards Council of Nigeria", "Federal Competition and Consumer Protection Commission", "Federal Ministry of Finance"], answer: "C", explanation: "The Federal Competition and Consumer Protection Commission replaced the Consumer Protection Council." },
    { number: 3, kind: "Objective", prompt: "The main function of the Standards Organisation of Nigeria is to", options: ["collect import duties and customs fees at the ports of entry", "register companies and issue shares", "set the interest rate for loans", "prepare and enforce standards for products, processes, systems and services"], answer: "D", explanation: "SON prepares and enforces standards for products, processes, systems and services in Nigeria." },
    { number: 4, kind: "Objective", prompt: "NAFDAC is the government agency that regulates", options: ["land and buildings in the commercial centres", "motor vehicles and aircraft", "food, drugs, cosmetics and bottled water", "cement and steel bars"], answer: "C", explanation: "NAFDAC regulates food, drugs, cosmetics and bottled water, among other products." },
    { number: 5, kind: "Objective", prompt: "Product certification by the Standards Organisation of Nigeria is best described as", options: ["a loan given to manufacturers for their machines", "third-party assessment of the quality of products and processes", "a discount offered to wholesalers", "a licence to import foreign currency"], answer: "B", explanation: "SON’s product certification is a third-party assessment of product and process quality." },
    { number: 6, kind: "Objective", prompt: "The SON Conformity Assessment Programme, known as SONCAP, checks imported goods", options: ["after they have been sold to customers", "before they are shipped to Nigeria", "only when they are exported from Nigeria", "only when they have been damaged"], answer: "B", explanation: "SONCAP provides pre-shipment verification of imported goods against Nigerian standards." },
    { number: 7, kind: "Objective", prompt: "Under which law does the Standards Organisation of Nigeria operate today?", options: ["the Standards Organisation of Nigeria Act 2015", "the Consumer Protection Council Act", "the National Insurance Commission Act 1997", "the Federal Competition and Consumer Protection Act 2018"], answer: "A", explanation: "SON now operates under the Standards Organisation of Nigeria Act 2015, which repealed the older law and re-established it." },
    { number: 8, kind: "Objective", prompt: "Sale of goods law implies a condition that goods sold must be of", options: ["merchantable quality", "the lowest possible price", "a foreign origin", "the same packaging as the sample shown"], answer: "A", explanation: "Under sale of goods law, goods sold in the course of business must be of merchantable quality." },
    { number: 9, kind: "Objective", prompt: "Besides SON, which body does the Standards Organisation of Nigeria Act 2015 provide for?", options: ["the Federal Competition and Consumer Protection Tribunal", "the Consumer Protection Council", "the National Insurance Commission", "the Standards Council of Nigeria"], answer: "D", explanation: "The Act provides for the Standards Organisation of Nigeria and the Standards Council of Nigeria." },
    { number: 10, kind: "Objective", prompt: "The body that hears cases brought under the Federal Competition and Consumer Protection Act 2018 is the", options: ["Standards Council of Nigeria", "the National Assembly committee on trade", "Federal Competition and Consumer Protection Tribunal", "Central Bank of Nigeria"], answer: "C", explanation: "The 2018 Act set up the Federal Competition and Consumer Protection Tribunal to hear cases under the Act." },
    { number: 11, kind: "Objective", prompt: "A pharmacist who finds expired drugs on sale would report them to", options: ["the National Insurance Commission", "NAFDAC", "a chamber of commerce", "a trade association of bakers"], answer: "B", explanation: "NAFDAC regulates drugs and can seize products that are expired, fake or unregistered." },
    { number: 12, kind: "Objective", prompt: "A standard, as used by SON, is best defined as", options: ["a quality mark a manufacturer gives its own product for advertising", "an agreed specification of quality, size or performance that a product must meet", "a receipt issued for goods delivered", "a sum paid to an insurer for cover"], answer: "B", explanation: "A standard is an agreed specification of quality, size or performance that products must meet." },
    { number: 13, kind: "Objective", prompt: "A seller who uses misleading claims in advertisements and unfair trade practices would most likely be reported to the", options: ["National Insurance Commission", "SONCAP office at a port", "FCCPC", "trade association of the seller"], answer: "C", explanation: "The FCCPC protects consumers against unfair and misleading trade practices." },
    { number: 14, kind: "Objective", prompt: "A condition implied by sale of goods law that goods must suit the purpose the buyer has made known is called", options: ["fitness for purpose", "a trade discount", "a bill of lading", "a standing order"], answer: "A", explanation: "Sale of goods law implies that goods must be reasonably fit for the purpose the buyer has made known." },
    { number: 15, kind: "Objective", prompt: "Which is a government agency’s role, rather than a buyer’s own action?", options: ["registering products before they are sold", "keeping a receipt for a purchase", "reading a label before buying", "asking for a written complaint to be answered"], answer: "A", explanation: "Registering products is a regulatory task that belongs to the government agency." },
    { number: 16, kind: "Theory", prompt: "Explain the role of the Federal Competition and Consumer Protection Commission and state the law that created it.", answer: "The Federal Competition and Consumer Protection Commission was created by the Federal Competition and Consumer Protection Act 2018, which replaced the Consumer Protection Council. It protects consumers against unfair and misleading trade practices and enforces the competition rules that stop firms from abusing their market power." },
    { number: 17, kind: "Theory", prompt: "Explain how the Standards Organisation of Nigeria protects consumers through standards and certification.", answer: "SON prepares and enforces standards for products, processes, systems and services, so that goods meet an agreed quality. Its product certification is a third-party assessment of quality, which gives buyers confidence. SONCAP checks imported goods before shipment, so that substandard goods can be stopped before they reach the market." },
    { number: 18, kind: "Theory", prompt: "A buyer finds that a bottle of medicine on sale has no registration number and has expired. Explain what the buyer should do and which agency is responsible.", answer: "The buyer should keep the bottle and the receipt, and report the product to NAFDAC, which regulates drugs. NAFDAC can inspect the seller, seize the product and take legal action. Keeping the evidence helps the agency to act." },
    { number: 19, kind: "Theory", prompt: "Explain two conditions that sale of goods law implies into a contract of sale.", answer: "Sale of goods law implies that goods must be of merchantable quality, which means they are fit to be sold under their description. It also implies that goods must be reasonably fit for the purpose the buyer has made known to the seller. Because these conditions are implied, the seller cannot always avoid responsibility for poor goods by staying silent." },
    { number: 20, kind: "Theory", prompt: "Explain why a country needs agencies such as SON and NAFDAC, rather than relying on buyers to protect themselves.", answer: "A buyer cannot test every product, check every factory or know whether a drug is genuine. Agencies such as SON and NAFDAC set standards, inspect goods, register products and act against offenders on behalf of all consumers. This closes the gap in knowledge between sellers and buyers." },
  ] as PracticeQuestion[],
};
