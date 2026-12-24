import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondEconomicsWeek3: Lesson = {
  id: "ss1-second-economics-week-3",
  week: "Week 03",
  title: "Firms, industry and business enterprises",
  subtitle: "Define firms and industry, classify industries, compare the main types of business enterprise, and describe their problems.",
  source: "Written by Edify for the SS1 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a firm and an industry, and give examples of each.",
    "Classify industries as primary, secondary or tertiary.",
    "Describe the main types of business enterprise and their basic features.",
    "Explain the difference between limited and unlimited liability.",
    "Identify general and specific problems faced by business enterprises.",
  ],
  sections: [
    {
      heading: "1. What a firm is",
      paragraphs: [
        "A firm is a unit that brings together the factors of production (land, labour, capital and enterprise) to produce goods or services for sale. A firm can be as small as a tailoring shop run by one person, or as large as a company with thousands of workers. Firms are sometimes called business enterprises. Most private firms aim to make profit, which is the amount left when total costs are taken away from total revenue.",
        "Example: Mrs Bello runs a provision shop. She buys goods from wholesalers, sells them to customers and keeps the difference after costs. Her shop is a firm, and she is its owner and manager.",
      ],
    },
    {
      heading: "2. What an industry is",
      paragraphs: [
        "An industry is a group of firms that produce the same or similar goods or services. The brewing industry, the banking industry and the poultry industry are examples. Firms in one industry usually compete with one another for the same customers. When we talk about an industry, we look at the whole group, not one firm.",
      ],
      table: {
        caption: "The three types of industry",
        head: ["Type of industry", "What it does", "Examples"],
        rows: [
          ["Primary", "Obtains raw materials from nature", "Farming, fishing, mining, forestry"],
          ["Secondary", "Processes raw materials into finished or semi-finished goods", "Manufacturing, building and construction"],
          ["Tertiary", "Provides services", "Banking, transport, education, trade, health care"],
        ],
      },
    },
    {
      heading: "3. Types of business enterprise",
      paragraphs: [
        "A sole proprietorship is owned and run by one person, who keeps all the profit and bears all the losses. It is the easiest form to start, but it usually has limited capital, because the capital comes mainly from the owner’s savings and borrowing. The business often ends when the owner dies or stops trading.",
        "A partnership is owned by two or more partners who share the profit, the losses and the work according to their agreement. Partnerships can raise more capital than a sole proprietorship, but disagreements between partners are a common problem.",
        "A cooperative society is formed by people who share a common need, such as farmers or traders. The members own and control it, and any surplus is shared among them according to the rules. Each member has one vote, whatever the amount of capital he or she has put in.",
        "A public enterprise is owned and run by the government on behalf of the public. Examples include government-owned utilities and transport corporations. Its aim is often to provide an essential service, not only to make profit.",
        "A company is a separate legal person, owned by its shareholders. Shareholders are the owners, and they usually have limited liability. A multinational company is a large company that operates in more than one country.",
      ],
    },
    {
      heading: "4. Limited and unlimited liability",
      paragraphs: [
        "Liability means the legal responsibility for the debts of a business. With unlimited liability, the owner can be made to pay all the business debts from personal property, if the business cannot pay. Sole proprietors and partners have unlimited liability. With limited liability, owners risk only the amount they have invested in the business. Shareholders in a company usually have limited liability, which is one reason companies can attract investors.",
      ],
      points: [
        "Unlimited liability: personal property can be used to pay business debts.",
        "Limited liability: owners risk only the amount they invested.",
      ],
    },
    {
      heading: "5. Problems of business enterprises",
      paragraphs: [
        "General problems are faced by most businesses. These include poor infrastructure, such as unreliable electricity supply and bad roads, which increase costs. Others are shortage of capital, competition from cheaper imports, multiple taxes and levies, changes in government policy, insecurity and delays in getting licences and government approvals.",
        "Specific problems depend on the type of enterprise. A sole proprietor may find it hard to borrow money or expand. Partners may quarrel over decisions. A cooperative may suffer from poor management and weak financial control. A public enterprise may be inefficient or may face political interference, which can make it hard to run on sound business lines.",
      ],
      points: [
        "General: infrastructure, capital shortage, taxes, insecurity, policy changes.",
        "Specific: depends on type, such as partner disputes or political interference.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A firm combines factors of production to make goods or services for sale; an industry is a group of firms making the same or similar goods.",
    "Primary industries take from nature, secondary industries process, and tertiary industries provide services.",
    "A sole proprietorship has one owner and unlimited liability, and it usually ends when the owner dies or stops trading.",
    "In a cooperative, each member has one vote whatever the amount of capital he or she put in.",
    "Shareholders in a company usually have limited liability, which means they risk only what they invested.",
    "A public enterprise is government owned, and its aim is often to provide an essential service, not only profit.",
  ],
  summary:
    "A firm brings together the factors of production to make goods or services for sale, and an industry is a group of firms making similar products. Industries are primary, secondary or tertiary, depending on whether they take from nature, process goods or provide services. Business enterprises include sole proprietorships, partnerships, cooperatives, public enterprises and companies, and their liability and problems differ. Unlimited liability puts personal property at risk, while limited liability restricts the owner’s risk to the amount invested.",
  quick: {
    intro: "Week 3 revision sheet. Firms, industries, the types of business enterprise and their problems.",
    blocks: [
      {
        heading: "1. Firm and industry",
        points: [
          "Firm: a unit that combines factors of production to make goods or services for sale.",
          "Industry: a group of firms making the same or similar goods or services.",
        ],
      },
      {
        heading: "2. Types of industry",
        points: [
          "Primary: farming, fishing, mining.",
          "Secondary: manufacturing, construction.",
          "Tertiary: banking, transport, education.",
        ],
      },
      {
        heading: "3. Business enterprises",
        points: [
          "Sole proprietorship: one owner, unlimited liability.",
          "Partnership: two or more partners sharing profit and losses.",
          "Cooperative: members own and control it.",
          "Public enterprise: owned by government.",
        ],
        warning: "Do not describe a sole proprietorship as having limited liability. Its owner’s personal property is at risk.",
      },
    ],
    likely: [
      { question: "What is a firm?", answer: "A unit that combines the factors of production to produce goods or services for sale." },
      { question: "What is an industry?", answer: "A group of firms that produce the same or similar goods or services." },
      { question: "Give an example of a tertiary industry.", answer: "Banking, transport, education or trade." },
      { question: "Who owns a cooperative society?", answer: "Its members." },
      { question: "What is limited liability?", answer: "Owners risk only the amount they invested in the business." },
      { question: "Name one general problem faced by business enterprises.", answer: "Poor infrastructure, shortage of capital, taxes or insecurity." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A firm is best defined as", options: ["a unit that combines factors of production to make goods or services", "a group of firms making similar goods for the same market", "a government office that sets prices for goods and services", "a bank that lends money to traders and farmers"], answer: "A", explanation: "A firm is a single unit that organises production for sale." },
    { number: 2, kind: "Objective", prompt: "An industry is", options: ["one firm that is very large and well known", "a group of firms producing the same or similar goods or services", "a list of the taxes and levies paid by a business each year", "a government department that regulates firms"], answer: "B", explanation: "An industry is a group of firms, not one firm." },
    { number: 3, kind: "Objective", prompt: "Farming, fishing and mining are examples of", options: ["tertiary industries", "secondary industries", "primary industries", "public enterprises"], answer: "C", explanation: "Primary industries obtain raw materials from nature." },
    { number: 4, kind: "Objective", prompt: "Manufacturing belongs to which type of industry?", options: ["primary industry", "quaternary industry", "tertiary industry", "secondary industry"], answer: "D", explanation: "Secondary industries process raw materials into goods." },
    { number: 5, kind: "Objective", prompt: "Banking and transport are examples of", options: ["primary industries", "tertiary industries", "secondary industries", "cooperative societies"], answer: "B", explanation: "Tertiary industries provide services." },
    { number: 6, kind: "Objective", prompt: "A sole proprietorship is owned by", options: ["a group of several shareholders", "the government", "its employees", "one person"], answer: "D", explanation: "A sole proprietorship has a single owner." },
    { number: 7, kind: "Objective", prompt: "In a sole proprietorship, the owner’s liability for business debts is", options: ["unlimited", "limited to a fixed sum set by the government", "limited to the value of the shares", "shared equally with the government"], answer: "A", explanation: "The owner can be made to pay business debts from personal property." },
    { number: 8, kind: "Objective", prompt: "A cooperative society is owned and controlled by", options: ["foreign investors only", "the government", "its members", "a single manager"], answer: "C", explanation: "Members of a cooperative own and control it together." },
    { number: 9, kind: "Objective", prompt: "A public enterprise is owned by", options: ["the government", "a single shareholder", "a partnership", "private investors only"], answer: "A", explanation: "Public enterprises are owned and run by government on behalf of the public." },
    { number: 10, kind: "Objective", prompt: "A specific problem of a partnership is", options: ["a shortage of electricity in the area", "disagreement between the partners over decisions", "a rise in government taxes", "competition from cheap imports"], answer: "B", explanation: "Partners can quarrel, which is a problem particular to partnerships." },
    { number: 11, kind: "Objective", prompt: "A general problem faced by most business enterprises is", options: ["the death of the sole owner of the business", "disagreement between partners over decisions", "poor roads and unreliable electricity supply", "members voting on decisions at the annual meeting"], answer: "C", explanation: "Poor infrastructure raises costs for most businesses." },
    { number: 12, kind: "Objective", prompt: "A sole proprietorship often has limited capital because", options: ["it depends mainly on the owner’s savings and borrowing", "the government forbids it from borrowing", "it has too many owners", "it is not allowed to make a profit"], answer: "A", explanation: "Capital comes mainly from the owner, so the amount available is often small." },
    { number: 13, kind: "Objective", prompt: "A multinational company is one that", options: ["sells goods only to its members", "is owned by the government", "has only one shareholder", "operates in more than one country"], answer: "D", explanation: "Multinationals operate across national borders." },
    { number: 14, kind: "Objective", prompt: "Limited liability means that owners risk", options: ["their personal property in full", "the business debts of their partners", "nothing, because the business has no debts", "only the amount they invested in the business"], answer: "D", explanation: "The owners’ risk is limited to what they invested." },
    { number: 15, kind: "Objective", prompt: "A cooperative has a surplus of ₦600,000 shared equally among 60 members. Each member’s share is", options: ["₦1,000", "₦6,000", "₦10,000", "₦100,000"], answer: "C", explanation: "₦600,000 ÷ 60 = ₦10,000 for each member." },
    { number: 16, kind: "Theory", prompt: "Define a firm and an industry, and give one example of each.", answer: "A firm is a unit that brings together the factors of production to produce goods or services for sale, for example a provision shop. An industry is a group of firms that produce the same or similar goods or services, for example the banking industry, which is made up of many banks." },
    { number: 17, kind: "Theory", prompt: "Explain the difference between a primary industry and a tertiary industry, with an example of each.", answer: "A primary industry obtains raw materials from nature, such as farming, fishing or mining. A tertiary industry provides services rather than goods, such as banking, transport or education." },
    { number: 18, kind: "Theory", prompt: "Compare a sole proprietorship with a partnership, giving two differences.", answer: "A sole proprietorship has one owner, who keeps all the profit and bears all the losses. A partnership has two or more partners who share profit, losses and work under their agreement. A partnership can usually raise more capital than a sole proprietorship, but partners can disagree, which a sole proprietor does not face." },
    { number: 19, kind: "Theory", prompt: "Explain what is meant by unlimited liability, and why it is a risk for the owners of a business.", answer: "Unlimited liability means the owners of a business are legally responsible for all its debts, so if the business cannot pay, creditors can claim the owner’s personal property. This is a risk because an owner can lose more than the amount invested in the business." },
    { number: 20, kind: "Theory", prompt: "Describe two general problems faced by business enterprises in an economy.", answer: "Poor infrastructure, such as unreliable electricity and bad roads, raises the cost of production and transport. Shortage of capital makes it hard for businesses to buy equipment or expand. Other general problems include multiple taxes, insecurity and changes in government policy." },
  ] as PracticeQuestion[],
};
