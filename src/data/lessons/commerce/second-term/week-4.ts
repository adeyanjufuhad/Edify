import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondCommerceWeek4: Lesson = {
  id: "ss1-second-commerce-week-4",
  week: "Week 04",
  title: "Why retail businesses fail",
  subtitle: "Explain what business failure means, and go through the financial, management, stock, location and external causes that make retail businesses fail.",
  source: "Written by Edify for the SS1 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define business failure and explain how a retailer gets into difficulty.",
    "Explain the financial causes of failure, such as inadequate capital, bad debts and selling below cost.",
    "Explain the management causes of failure, such as poor records, poor planning and lack of training.",
    "Explain how poor stock control and a poor location cause a retailer to fail.",
    "Explain the external causes of failure, such as competition and economic conditions.",
  ],
  sections: [
    {
      heading: "1. What business failure means",
      paragraphs: [
        "A retail business fails when it can no longer meet its obligations. The clearest sign is that it cannot pay its debts as they fall due, such as the rent, the wages or the money owed to suppliers. Failure is often the end of a long period in which the business made losses or ran short of cash.",
        "Most failures do not happen suddenly. A trader who sells slowly, collects money slowly and keeps no records may not notice the trouble until the cash is gone. Knowing the causes helps a trader spot the warning signs early.",
      ],
    },
    {
      heading: "2. Financial causes",
      paragraphs: [
        "Inadequate capital is a common financial cause. A trader who starts with too little money may be unable to buy enough stock, pay the rent or survive a slow month. Borrowing too much is also dangerous, because the loan repayments must be met even when sales are poor.",
        "Bad debts occur when customers buy goods on credit and never pay. If a retailer gives too much credit, its money is tied up with customers who do not pay. Selling goods below their cost price is another financial cause. Each sale then produces a loss, and the business shrinks even when it appears busy. Mixing the owner’s personal money with the business money also makes it hard to know whether the business is making a profit.",
      ],
    },
    {
      heading: "3. Management causes",
      paragraphs: [
        "Poor management is a common cause of failure. An owner with no training in trade or accounts may not know how to price goods, control costs or read the signs of trouble. Without records of sales, purchases and expenses, the owner cannot tell whether the business is profitable.",
        "Poor planning is also harmful. A retailer with no budget does not know how much money is needed for each week or month. Lack of planning can lead to running out of cash just when the business needs it most.",
      ],
      points: [
        "No records: the owner cannot tell whether the business makes a profit or a loss.",
        "No budget: the owner cannot plan the cash needed for stock, rent and wages.",
        "No training: the owner may price goods or control costs badly.",
      ],
    },
    {
      heading: "4. Stock and location",
      paragraphs: [
        "Stock control means keeping the right amount of goods at the right time. Overstocking ties up cash in goods that are not selling, and goods can go out of fashion or spoil. Understocking means that customers cannot buy what they want, so sales are lost. Theft by customers or staff also reduces stock and profit.",
        "Location matters because customers must be able to find and reach the shop. A shop in a place where few people pass, or where parking and transport are hard, will struggle however good its goods are.",
      ],
      table: {
        caption: "Causes of retail failure and their effects",
        head: ["Cause", "Example", "Effect on the business"],
        rows: [
          ["Inadequate capital", "Too little money to buy stock", "Shelves run empty and sales fall"],
          ["Bad debts", "Customers take goods on credit and do not pay", "Cash is tied up and cannot buy new stock"],
          ["Selling below cost", "A bag of rice sold for less than it cost", "Each sale produces a loss"],
          ["Poor stock control", "Old goods kept on the shelves for months", "Cash is tied up and goods spoil"],
          ["Poor location", "A shop on a quiet road with no parking", "Few customers come in"],
        ],
      },
    },
    {
      heading: "5. External causes",
      paragraphs: [
        "Some causes come from outside the business and are beyond the trader’s control. Competition from a new shop nearby can take customers away, especially if the new shop offers lower prices or better service. Changes in customers’ tastes can make the goods on sale unwanted.",
        "Economic conditions also matter. High inflation raises the cost of stock and transport, while a rise in interest rates makes loans more expensive. Frequent power failures force a shop to pay for generator fuel, and insecurity or robbery can cause losses and drive customers away. A trader who plans for these changes is better able to survive them.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A business fails when it cannot pay its debts as they fall due.",
    "Bad debts are sales on credit that customers never pay, and they tie up the trader’s cash.",
    "Selling below cost price makes a loss on every sale.",
    "Without records, a trader cannot tell whether the business is making a profit.",
    "Overstocking ties up cash in goods that are not selling, and goods can spoil or go out of fashion.",
    "Inflation raises the cost of stock and transport, which is an external cause of failure.",
  ],
  summary:
    "A retail business fails when it cannot meet its debts as they fall due. The main financial causes are inadequate capital, bad debts and selling below cost. Management causes include poor records, poor planning and lack of training. Poor stock control and a poor location also drive customers away, while external causes such as competition, changing tastes and inflation are often outside the trader’s control.",
  quick: {
    intro: "Week 4 revision sheet. The causes of retail failure, grouped so they are easy to remember.",
    blocks: [
      {
        heading: "1. Financial causes",
        points: [
          "Inadequate capital, over-borrowing, bad debts, selling below cost.",
          "Mixing personal money with business money.",
        ],
      },
      {
        heading: "2. Management, stock and location",
        points: [
          "Poor records, no budget, lack of training.",
          "Overstocking, understocking, theft, poor location.",
        ],
      },
      {
        heading: "3. External causes",
        points: [
          "Competition, changing tastes, inflation, high interest rates.",
          "Power failures, insecurity and robbery.",
        ],
        warning: "Keeping good records helps a trader spot trouble before it becomes a failure.",
      },
    ],
    likely: [
      { question: "When does a retail business fail?", answer: "When it cannot pay its debts as they fall due." },
      { question: "What is a bad debt?", answer: "A sale on credit that the customer never pays." },
      { question: "Why is selling below cost dangerous?", answer: "Every sale produces a loss." },
      { question: "Why are records important?", answer: "They show whether the business is making a profit or a loss." },
      { question: "What is overstocking?", answer: "Keeping more goods than can be sold, which ties up cash." },
      { question: "Name one external cause of failure.", answer: "Competition, changing tastes, inflation, power failure or insecurity." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A retail business fails when it", options: ["is registered with the government", "employs more than five workers", "cannot pay its debts as they fall due", "sells its goods in bulk"], answer: "C", explanation: "Failure means the business cannot meet its obligations, such as rent and wages." },
    { number: 2, kind: "Objective", prompt: "Overstocking is harmful mainly because it", options: ["reduces the cost of storing goods","ties up cash in goods that are not selling","increases sales in the first month","lowers the risk of theft by staff"], answer: "B", explanation: "Money spent on goods that do not move is not available for other needs." },
    { number: 3, kind: "Objective", prompt: "Which cause of failure comes from customers who take goods on credit and never pay?", options: ["bad debts", "good record keeping", "bulk purchasing", "fixed price tags"], answer: "A", explanation: "Credit sales that are never paid are bad debts, and they drain the trader’s cash." },
    { number: 4, kind: "Objective", prompt: "Mixing the owner’s personal money with business money makes it", options: ["easy to spot every expense in the books","hard to know the true profit or loss","unnecessary to open a bank account","certain to attract more customers"], answer: "B", explanation: "Separate accounts show exactly what the business earns and spends." },
    { number: 5, kind: "Objective", prompt: "Selling goods below their cost price will usually lead to", options: ["a higher level of stock", "a bigger profit on each sale", "a loss on each sale", "a lower cost of buying"], answer: "C", explanation: "If the selling price is lower than the cost, the seller loses money on that sale." },
    { number: 6, kind: "Objective", prompt: "A shop that few people pass by is suffering from", options: ["self-service", "a good brand", "bulk buying", "a poor location"], answer: "D", explanation: "Customers cannot buy from a shop they do not reach." },
    { number: 7, kind: "Objective", prompt: "A retailer that keeps no records of sales and expenses will", options: ["sell more goods each week than before","always make a profit each month","stop paying its rent on time","be unable to tell if it makes a profit"], answer: "D", explanation: "Without records, the owner has no reliable picture of the business." },
    { number: 8, kind: "Objective", prompt: "Inadequate capital at the start of a business often leads to", options: ["a large number of branches", "a surplus of cash for emergencies", "an inability to buy enough stock", "freedom from competition"], answer: "C", explanation: "A trader who cannot buy stock cannot sell goods, and sales fall." },
    { number: 9, kind: "Objective", prompt: "Which of these is an external cause of retail failure?", options: ["poor stock control in the store", "high inflation that raises the cost of stock", "the owner’s lack of training", "too much credit given to customers"], answer: "B", explanation: "Inflation comes from the economy, not from the trader’s own decisions." },
    { number: 10, kind: "Objective", prompt: "Theft of goods by staff or customers leads to", options: ["stock losses that reduce profit","higher profit margins on every sale","lower operating costs for the shop","more cash in the till each day"], answer: "A", explanation: "Goods that disappear are paid for by the business but never sold." },
    { number: 11, kind: "Objective", prompt: "A new shop opening nearby can cause a retailer to fail if it", options: ["has too many customers to serve", "cannot keep customers with better price or service", "sells only in bulk to wholesalers", "has a well-known brand and good records"], answer: "B", explanation: "Customers move to the shop that offers better value." },
    { number: 12, kind: "Objective", prompt: "A retailer that keeps selling goods customers no longer want is failing to", options: ["reduce its stock of goods quickly","show strong management and planning","respond to the needs of the market","use branding on its shelves"], answer: "C", explanation: "Successful retailers change their goods as tastes change." },
    { number: 13, kind: "Objective", prompt: "A large loan repaid in a short time can cause failure because", options: ["loans make the stock cheaper to buy","repayments may leave no cash for daily trade","loans remove the need to keep records","loans can be spent on personal items only"], answer: "B", explanation: "Repayments must be paid from the same cash used to run the shop." },
    { number: 14, kind: "Objective", prompt: "Poor planning, such as having no budget, is a cause of failure because the owner", options: ["can set prices without checking costs","gets more customers from having a budget","has no need to keep a bank account","cannot tell how much money is needed in each period"], answer: "D", explanation: "A budget shows the cash needed for stock, rent and wages each period." },
    { number: 15, kind: "Objective", prompt: "Which of these is an example of poor stock control?", options: ["keeping a record of every item bought","keeping old goods that have gone out of fashion","counting goods at regular intervals","ordering goods in line with sales"], answer: "B", explanation: "Old stock that does not sell ties up cash and loses its value." },
    { number: 16, kind: "Theory", prompt: "Explain what is meant by business failure. Why does a retail business that makes losses for a long time face danger?", answer: "Business failure is when a business cannot meet its obligations, such as paying its debts, rent and wages as they fall due. A business that makes losses for a long time uses up its cash and its capital, so it eventually cannot pay its bills and must stop trading." },
    { number: 17, kind: "Theory", prompt: "Explain three financial causes of the failure of a retail business.", answer: "First, inadequate capital means the trader cannot buy enough stock or meet costs. Second, bad debts arise when customers buy on credit and never pay, which ties up cash. Third, selling below cost price makes a loss on each sale. Over-borrowing, with repayments that leave no cash for trade, is also a financial cause." },
    { number: 18, kind: "Theory", prompt: "Explain two management causes of the failure of a retail business.", answer: "The first is poor record keeping, because the owner cannot tell whether the business is making a profit or a loss. The second is poor planning, such as having no budget, so the owner cannot tell how much cash is needed for stock, rent and wages. Lack of training in pricing and cost control is another management cause." },
    { number: 19, kind: "Theory", prompt: "Explain how poor stock control and a poor location can each cause a retail business to fail.", answer: "Poor stock control causes failure when overstocking ties up cash in goods that do not sell, or when old goods spoil or go out of fashion. Understocking loses sales. A poor location causes failure because customers cannot find or reach the shop, so there are few sales, even when the goods are good." },
    { number: 20, kind: "Theory", prompt: "Explain two external causes of the failure of a retail business and how each affects the trader.", answer: "Competition from a new shop nearby can take customers away if it offers lower prices or better service, so the trader loses sales. High inflation raises the cost of stock and transport, so the trader’s costs rise while the selling prices may not keep pace. Changing tastes, power failures and insecurity are other external causes." },
  ] as PracticeQuestion[],
};
