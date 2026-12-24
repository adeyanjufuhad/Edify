import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEconomicsWeek3: Lesson = {
  id: "ss2-second-economics-week-3",
  week: "Week 03",
  title: "Revenue concepts: total, average and marginal revenue",
  subtitle: "Define revenue as an economist sees it, calculate TR, AR and MR from a schedule, and compare the revenue curves of a price taker and a price maker.",
  source: "Written by Edify for the SS2 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the economist’s meaning of revenue and relate it to the economist’s meaning of cost.",
    "State the formulas for total revenue, average revenue and marginal revenue.",
    "Calculate TR, AR and MR from a schedule of prices and quantities.",
    "Draw and read the revenue curves of a firm in perfect competition and of a monopolist.",
    "State the equilibrium rule MR = MC for a firm.",
  ],
  sections: [
    {
      heading: "1. Revenue to an economist",
      paragraphs: [
        "Revenue is the income a firm receives from selling its output. Cost is what a firm gives up to produce; revenue is what it receives from selling. An economist sees both as measures of value: cost is the value of the resources used, and revenue is the value of the goods sold. The two are compared to judge whether production is worth continuing.",
        "Example: Mama Chidi sells cooked beans at a roadside stall. If she sells 40 plates at ₦500 each in a day, her revenue for the day is 40 × 500 = ₦20,000. The figures are invented for teaching; the point is the method.",
      ],
    },
    {
      heading: "2. Total, average and marginal revenue",
      paragraphs: [
        "Total revenue (TR) = price (P) × quantity sold (Q). Average revenue (AR) = TR ÷ Q, and this is the same as the price per unit. Marginal revenue (MR) = change in TR ÷ change in Q, which is the extra revenue from selling one more unit.",
        "The schedule below is for a firm that cuts its price as it sells more. Check the workings: at 3 units, TR = 3 × 8 = ₦24 and AR = 24 ÷ 3 = ₦8. The MR of the third unit is 24 − 18 = ₦6. At 7 units the MR is 28 − 30 = −₦2, so TR falls.",
      ],
      table: {
        caption: "Revenue schedule for a firm that lowers its price to sell more (all amounts in ₦)",
        head: ["Units sold (Q)", "Price (P)", "Total revenue (TR)", "Average revenue (AR)", "Marginal revenue (MR)"],
        rows: [
          ["1", "10", "10", "10", "10"],
          ["2", "9", "18", "9", "8"],
          ["3", "8", "24", "8", "6"],
          ["4", "7", "28", "7", "4"],
          ["5", "6", "30", "6", "2"],
          ["6", "5", "30", "5", "0"],
          ["7", "4", "28", "4", "−2"],
        ],
      },
    },
    {
      heading: "3. Revenue under perfect competition",
      paragraphs: [
        "In perfect competition a firm is a price taker. It can sell any quantity at the market price, but it cannot sell anything above that price. So its demand curve is a horizontal line at the market price, and each extra unit sells for the same amount.",
        "This means P = AR = MR = demand. In the schedule below the price is ₦10. Each extra unit adds ₦10 to total revenue, so MR is ₦10 at every level of output. Worked example: at 3 units, TR = 10 × 3 = ₦30, AR = 30 ÷ 3 = ₦10, and MR = 30 − 20 = ₦10.",
      ],
      table: {
        caption: "Revenue schedule for a price taker at a market price of ₦10 (all amounts in ₦)",
        head: ["Units sold (Q)", "Price (P)", "Total revenue (TR)", "Average revenue (AR)", "Marginal revenue (MR)"],
        rows: [
          ["1", "10", "10", "10", "10"],
          ["2", "10", "20", "10", "10"],
          ["3", "10", "30", "10", "10"],
          ["4", "10", "40", "10", "10"],
        ],
      },
    },
    {
      heading: "4. Revenue under monopoly",
      paragraphs: [
        "A monopolist faces the whole market demand, which slopes downward. To sell one more unit it must lower the price, and the lower price applies to every unit it sells, not just the extra one. So MR is less than AR. In the first schedule, AR falls by ₦1 for each extra unit but MR falls by ₦2, which is why MR is always below AR after the first unit.",
        "Total revenue is at its highest where MR is zero. In the schedule, TR is ₦30 at both 5 and 6 units, and MR of the sixth unit is zero. Beyond 6 units MR is negative, so TR falls. A firm that is a price maker does not sell where MR is negative.",
      ],
    },
    {
      heading: "5. Using revenue with cost",
      paragraphs: [
        "A firm finds its best level of output by comparing marginal revenue with marginal cost. A firm that produces where MR = MC, and where MC is rising, is in equilibrium. If MR is greater than MC at its present output, the extra unit adds more to revenue than to cost, so the firm should produce more. If MC is greater than MR, the firm should produce less.",
        "The rule links weeks 2 and 3. Marginal cost comes from the cost schedule, and marginal revenue comes from the revenue schedule. Students should be able to name both curves on a diagram and point to the output where they cross.",
      ],
      diagram: "Draw output on the horizontal axis and naira on the vertical axis. Draw a horizontal line labelled P = AR = MR = D at the market price, for a firm in perfect competition. On a second diagram, draw a downward-sloping demand curve labelled AR = D, a steeper MR curve below it, and an MC curve that rises. Mark the output where MR cuts MC, and read the price from the demand curve at that output.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Total revenue is price multiplied by quantity sold: TR = P × Q.",
    "Average revenue is the same as the price per unit.",
    "Marginal revenue is the change in total revenue from selling one more unit.",
    "Under perfect competition P = AR = MR, and the demand curve is horizontal at the market price.",
    "A monopolist’s MR is below its AR, because it must lower the price on all units to sell one more.",
    "Total revenue is at its maximum where MR is zero.",
  ],
  summary:
    "Revenue is the income a firm receives from selling its output, and it is found as TR = P × Q. Average revenue equals price, and marginal revenue is the change in total revenue from one more unit. Under perfect competition P = AR = MR, while a monopolist’s MR is below its AR and reaches zero where total revenue is at its maximum. A firm produces where MR equals MC with MC rising.",
  quick: {
    intro: "Week 3 revision sheet. Total, average and marginal revenue, and the two market cases.",
    blocks: [
      {
        heading: "1. Formulas",
        points: [
          "TR = P × Q.",
          "AR = TR ÷ Q, which equals price.",
          "MR = change in TR ÷ change in Q.",
        ],
      },
      {
        heading: "2. Perfect competition",
        points: [
          "The firm is a price taker.",
          "P = AR = MR = demand, a horizontal line at the market price.",
        ],
      },
      {
        heading: "3. Monopoly",
        points: [
          "Downward-sloping demand.",
          "MR is below AR.",
          "TR is at its maximum where MR is zero.",
        ],
        warning: "A monopolist cannot sell an extra unit without lowering the price on the units it was already selling.",
      },
    ],
    likely: [
      { question: "State the formula for total revenue.", answer: "TR = price × quantity sold." },
      { question: "What is average revenue equal to?", answer: "Average revenue is TR ÷ Q, which is the same as the price per unit." },
      { question: "What is marginal revenue?", answer: "The change in total revenue from selling one more unit." },
      { question: "Under perfect competition, how are P, AR and MR related?", answer: "P = AR = MR." },
      { question: "Why is a monopolist’s MR below its AR?", answer: "To sell one more unit it must lower the price on all the units it sells." },
      { question: "When is total revenue at its maximum?", answer: "When marginal revenue is zero." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Total revenue is calculated as", options: ["price minus cost", "price divided by quantity sold", "price multiplied by quantity sold", "quantity sold minus price"], answer: "C", explanation: "Total revenue is the price of each unit multiplied by the number of units sold." },
    { number: 2, kind: "Objective", prompt: "Average revenue is", options: ["total revenue multiplied by quantity", "the same as the price per unit", "marginal revenue divided by quantity", "total cost divided by output"], answer: "B", explanation: "Average revenue is TR ÷ Q, which is the price per unit." },
    { number: 3, kind: "Objective", prompt: "Marginal revenue is", options: ["total revenue divided by the number of units", "the change in total revenue from selling one more unit", "price multiplied by output", "the difference between price and average cost"], answer: "B", explanation: "Marginal revenue is the extra revenue earned from selling one more unit of output." },
    { number: 4, kind: "Objective", prompt: "In perfect competition, a firm faces a demand curve that is", options: ["downward sloping, like the demand curve of a monopolist", "vertical, showing that the same quantity sells at any price", "upward sloping, because higher prices attract more sellers", "horizontal at the market price"], answer: "D", explanation: "A price taker can sell any amount at the market price, so its demand curve is horizontal at that price." },
    { number: 5, kind: "Objective", prompt: "Under perfect competition, the relationship between price, average revenue and marginal revenue is", options: ["price is less than average revenue, which is less than marginal revenue", "average revenue is always greater than price", "price, average revenue and marginal revenue are all equal", "marginal revenue is always zero"], answer: "C", explanation: "Each extra unit sells at the same price, so price, average revenue and marginal revenue are equal." },
    { number: 6, kind: "Objective", prompt: "A monopolist’s marginal revenue is", options: ["below average revenue", "above average revenue", "equal to average revenue at all levels of output", "always equal to the price"], answer: "A", explanation: "The monopolist must lower the price on all units to sell more, so MR falls below AR." },
    { number: 7, kind: "Objective", prompt: "A firm sells 4 units at ₦7 each. Its total revenue is", options: ["₦11", "₦4", "₦3", "₦28"], answer: "D", explanation: "Total revenue is 4 × 7 = ₦28." },
    { number: 8, kind: "Objective", prompt: "Total revenue rises from ₦18 to ₦24 when the firm sells one more unit. Marginal revenue is", options: ["₦3", "₦42", "₦6", "₦8"], answer: "C", explanation: "Marginal revenue is the change in total revenue: 24 − 18 = ₦6." },
    { number: 9, kind: "Objective", prompt: "A firm earns total revenue of ₦30 from selling 5 units. Its average revenue is", options: ["₦6", "₦150", "₦35", "₦25"], answer: "A", explanation: "Average revenue is total revenue divided by quantity: 30 ÷ 5 = ₦6." },
    { number: 10, kind: "Objective", prompt: "Total revenue is at its maximum when marginal revenue is", options: ["at its highest", "zero", "negative", "equal to average revenue"], answer: "B", explanation: "While MR is positive, total revenue rises. When MR reaches zero, total revenue stops rising at its highest point." },
    { number: 11, kind: "Objective", prompt: "A firm that is a price taker", options: ["can set any price it wants", "faces a downward-sloping demand curve", "accepts the market price as given", "has marginal revenue below average revenue"], answer: "C", explanation: "A price taker accepts the market price and sells whatever quantity it chooses at that price." },
    { number: 12, kind: "Objective", prompt: "When marginal revenue becomes negative, total revenue", options: ["falls", "stays the same", "rises", "is equal to total cost"], answer: "A", explanation: "A negative marginal revenue means each extra unit reduces total revenue." },
    { number: 13, kind: "Objective", prompt: "The economist’s meaning of revenue is", options: ["the cost of raw materials bought for production each month", "the money a firm receives from selling its output", "the profit a firm keeps after paying all of its taxes", "the total amount a firm spends on wages and salaries"], answer: "B", explanation: "Revenue is the income a firm receives from selling its goods or services." },
    { number: 14, kind: "Objective", prompt: "Under monopoly, the demand curve facing the firm is", options: ["horizontal at the market price, as for a price taker", "vertical, so that any quantity sells at the same price", "the firm’s own demand curve, which slopes downward", "the same as its marginal cost curve at every output"], answer: "C", explanation: "A monopolist is the only seller, so the demand curve it faces is the market demand curve, which slopes downward." },
    { number: 15, kind: "Objective", prompt: "A firm in perfect competition produces the quantity where", options: ["marginal cost is falling, so output can be expanded further", "total revenue is at its minimum, so the firm gains nothing", "average revenue is at its maximum for the whole market", "marginal revenue equals marginal cost and marginal cost is rising"], answer: "D", explanation: "The equilibrium condition is MR = MC with MC rising, so each extra unit adds as much to revenue as to cost." },
    { number: 16, kind: "Theory", prompt: "Explain the economist’s meaning of revenue and show how it relates to the economist’s meaning of cost.", answer: "Revenue is the income a firm receives from selling its output. Cost is the value of the resources a firm uses to produce. Both are measured in money, and the firm compares them to decide whether production is worth continuing; revenue above cost leaves a surplus." },
    { number: 17, kind: "Theory", prompt: "Mr Musa sells 5 units of a product at ₦40 each. Calculate his total revenue and his average revenue, showing your working.", answer: "Total revenue = 5 × 40 = ₦200. Average revenue = 200 ÷ 5 = ₦40, which is the same as the price per unit." },
    { number: 18, kind: "Theory", prompt: "Explain why, for a firm that faces a downward-sloping demand curve, marginal revenue is below average revenue.", answer: "To sell one more unit, the firm must lower the price. The lower price applies to all the units it sells, so the gain from the extra unit is partly offset by the loss on the earlier units. Marginal revenue is therefore less than the price, which is the average revenue." },
    { number: 19, kind: "Theory", prompt: "A firm sells 5 units at ₦6 each and 6 units at ₦5 each. Calculate the marginal revenue of the sixth unit, and say what this shows about total revenue.", answer: "Total revenue at 5 units = 5 × 6 = ₦30. Total revenue at 6 units = 6 × 5 = ₦30. Marginal revenue of the sixth unit = 30 − 30 = ₦0. Total revenue has stopped rising, so it has reached its maximum." },
    { number: 20, kind: "Theory", prompt: "State the condition under which a firm is in equilibrium, and explain why both MR and MC are needed to state it.", answer: "A firm is in equilibrium where MR = MC and MC is rising. MR shows the extra revenue from one more unit, and MC shows the extra cost of producing it. The firm expands output while MR is greater than MC and stops where the two are equal." },
  ] as PracticeQuestion[],
};
