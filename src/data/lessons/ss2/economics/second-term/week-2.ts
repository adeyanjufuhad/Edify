import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEconomicsWeek2: Lesson = {
  id: "ss2-second-economics-week-2",
  week: "Week 02",
  title: "Cost concepts: fixed, variable, total, average and marginal cost",
  subtitle: "Compare the accountant’s and the economist’s view of cost, calculate TC, AFC, AVC, ATC and MC, and separate short-run from long-run cost.",
  source: "Written by Edify for the SS2 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Evaluate the accountant’s view of cost against the economist’s view.",
    "Define fixed cost, variable cost and total cost, and show that TC = FC + VC.",
    "Calculate AFC, AVC, ATC and MC from a cost schedule.",
    "Explain the shape of the AFC, AVC, ATC and MC curves.",
    "Distinguish between short-run and long-run cost.",
  ],
  sections: [
    {
      heading: "1. The accountant’s and the economist’s view of cost",
      paragraphs: [
        "An accountant counts explicit costs, which are the cash payments a business actually makes: wages, rent paid, raw materials, transport and interest on loans. These appear in the firm’s books. The accountant’s view is useful for keeping records and paying tax, but it leaves out some real sacrifices.",
        "An economist counts opportunity cost, which is the value of the best alternative given up. This includes implicit costs that never leave the bank account. Take Mrs Bello, who runs a provision shop in a building she owns. She pays no rent, so the accountant records no rent cost. The economist counts the rent she could earn by leasing the shop to someone else, because that income is given up. The economist also treats normal profit, the minimum reward needed to keep the owner in the business, as a cost.",
      ],
    },
    {
      heading: "2. Types of cost",
      paragraphs: [
        "Fixed cost (FC) is the cost that does not change with the level of output in the short run. Rent for a factory, insurance and loan interest are fixed costs. They must be paid even if output is zero.",
        "Variable cost (VC) is the cost that changes directly with output. Raw materials, fuel and the wages of casual workers paid by the unit are variable costs. Total cost (TC) is the sum of both: TC = FC + VC.",
        "The schedule below is for a small bakery with fixed cost of ₦100. Each row is one month’s output in units. Marginal cost is the change in total cost when one more unit is produced, so MC for 3 units is 230 − 200 = 30.",
      ],
      table: {
        caption: "Cost schedule for a bakery with fixed cost of ₦100 (all amounts in ₦)",
        head: ["Output (units)", "Variable cost (VC)", "Total cost (TC)", "AFC", "AVC", "ATC", "MC"],
        rows: [
          ["0", "0", "100", "", "", "", ""],
          ["1", "60", "160", "100", "60", "160", "60"],
          ["2", "100", "200", "50", "50", "100", "40"],
          ["3", "130", "230", "33.33", "43.33", "76.67", "30"],
          ["4", "150", "250", "25", "37.5", "62.5", "20"],
          ["5", "180", "280", "20", "36", "56", "30"],
          ["6", "240", "340", "16.67", "40", "56.67", "60"],
        ],
      },
    },
    {
      heading: "3. Calculating the average and marginal costs",
      paragraphs: [
        "Average fixed cost (AFC) = FC ÷ output. Average variable cost (AVC) = VC ÷ output. Average total cost (ATC) = TC ÷ output, and it is also equal to AFC + AVC. Marginal cost (MC) = change in TC ÷ change in output.",
        "Worked example at 5 units. TC = 100 + 180 = ₦280. ATC = 280 ÷ 5 = ₦56. AFC = 100 ÷ 5 = ₦20. AVC = 180 ÷ 5 = ₦36. Check: 20 + 36 = 56, so ATC is confirmed. MC at 5 units = 280 − 250 = ₦30, using the TC at 4 units.",
        "Worked example at 6 units. MC = 340 − 280 = ₦60. Notice that MC jumps quickly at this level, because the sixth unit needs much more variable input than the fifth.",
      ],
    },
    {
      heading: "4. The shape of the cost curves",
      paragraphs: [
        "AFC falls continuously as output rises, because the same fixed cost is spread over more units. The AFC curve never rises and never touches the horizontal axis.",
        "AVC and ATC fall at first, because the firm gains from using its fixed plant more fully, and then rise, because of diminishing returns to the variable input. This gives both curves a U-shape. In the schedule, ATC is lowest at 5 units, at ₦56.",
        "MC falls first and then rises. Where MC is below ATC, ATC is falling; where MC is above ATC, ATC is rising. So MC cuts both the AVC and the ATC curves at their lowest points.",
      ],
      diagram: "Draw a graph with output on the horizontal axis and cost in naira on the vertical axis. Draw four curves: AFC falling steadily towards the horizontal axis; AVC and ATC as U-shaped curves, with ATC above AVC and the gap between them narrowing as output rises; and MC as a U-shaped curve that cuts AVC and ATC at their lowest points. Label each curve.",
    },
    {
      heading: "5. Short-run and long-run cost",
      paragraphs: [
        "The short run is a period in which at least one factor of production is fixed, so the firm has fixed cost. The long run is a period long enough for the firm to change all its factors, including its plant and equipment. In the long run there are no fixed costs, because every cost can be varied.",
        "For example, a bakery cannot build a second oven in a month, so for that month the oven is fixed. Over several years the owner can buy a larger oven, rent a bigger shop and hire more staff. Fixed cost is therefore a short-run idea.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The economist counts opportunity cost and normal profit as costs; the accountant counts only the money actually paid out.",
    "Total cost is always fixed cost plus variable cost: TC = FC + VC.",
    "AFC falls continuously as output rises, because the same fixed cost is shared over more units.",
    "MC is the change in TC for one more unit, not TC divided by output.",
    "ATC equals AFC plus AVC.",
    "In the long run all costs are variable, so there are no fixed costs.",
  ],
  summary:
    "The accountant counts only explicit, cash costs, while the economist also counts opportunity costs and normal profit. Total cost is fixed cost plus variable cost, and the average and marginal costs are calculated from it: AFC, AVC, ATC = AFC + AVC, and MC is the change in TC. AFC falls continuously, while AVC, ATC and MC are U-shaped, with MC cutting them at their lowest points. Fixed cost exists in the short run only, because in the long run every factor can be varied.",
  quick: {
    intro: "Week 2 revision sheet. Cost concepts, the formulas, and the shape of the cost curves.",
    blocks: [
      {
        heading: "1. Accountant and economist",
        points: [
          "Accountant: explicit costs (money paid out).",
          "Economist: explicit costs plus opportunity costs and normal profit.",
        ],
      },
      {
        heading: "2. Formulas",
        points: [
          "TC = FC + VC.",
          "AFC = FC ÷ Q; AVC = VC ÷ Q; ATC = TC ÷ Q = AFC + AVC.",
          "MC = change in TC ÷ change in Q.",
        ],
        warning: "MC is not TC divided by output. It is the extra cost of the last unit.",
      },
      {
        heading: "3. Shape and time",
        points: [
          "AFC falls continuously; AVC, ATC and MC are U-shaped.",
          "Short run: at least one factor fixed. Long run: all costs variable.",
        ],
      },
    ],
    likely: [
      { question: "What does the accountant’s view of cost include?", answer: "Explicit costs, meaning the cash payments the business actually makes." },
      { question: "What does the economist add to the accountant’s view?", answer: "Opportunity costs, such as the rent the owner could earn elsewhere, and normal profit." },
      { question: "State the formula for total cost.", answer: "TC = FC + VC." },
      { question: "How is average total cost found?", answer: "ATC = TC ÷ output, which also equals AFC + AVC." },
      { question: "Why does AFC fall as output rises?", answer: "The same fixed cost is spread over more units of output." },
      { question: "Are there fixed costs in the long run?", answer: "No. In the long run all factors, and so all costs, are variable." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "An accountant’s view of cost counts only", options: ["explicit costs, meaning the money actually paid out", "normal profit", "the opportunity cost of the owner’s time", "the rent the owner could earn by leasing the building"], answer: "A", explanation: "The accountant records the cash payments a business makes. Opportunity costs and normal profit are not recorded in the books." },
    { number: 2, kind: "Objective", prompt: "An economist includes in cost the", options: ["opportunity cost of the resources used", "cash paid for raw materials only", "price at which the product is sold", "total revenue of the firm"], answer: "A", explanation: "The economist counts the value of the best alternative given up, which is the opportunity cost of resources used." },
    { number: 3, kind: "Objective", prompt: "Fixed cost is a cost that", options: ["changes directly with output", "is paid only when the firm makes a profit", "does not change as output changes in the short run", "is the cost of one more unit of output"], answer: "C", explanation: "Fixed cost stays the same as output changes, in the short run. Rent and insurance are examples." },
    { number: 4, kind: "Objective", prompt: "Variable cost is", options: ["a cost that stays the same whatever the output", "the cost of the last unit only", "the sum of fixed cost and profit", "a cost that changes directly with the level of output"], answer: "D", explanation: "Variable cost rises or falls with the level of output, for example raw materials and fuel." },
    { number: 5, kind: "Objective", prompt: "Total cost equals", options: ["fixed cost plus variable cost", "fixed cost divided by variable cost", "fixed cost minus variable cost", "variable cost multiplied by output"], answer: "A", explanation: "Total cost is the sum of fixed cost and variable cost, so TC = FC + VC." },
    { number: 6, kind: "Objective", prompt: "Average fixed cost is calculated as", options: ["fixed cost multiplied by output", "fixed cost divided by output", "total cost multiplied by output", "variable cost divided by output"], answer: "B", explanation: "Average fixed cost is the fixed cost per unit of output, so it is FC divided by output." },
    { number: 7, kind: "Objective", prompt: "A firm’s total cost at 4 units of output is ₦250. Its average total cost is", options: ["₦40", "₦1,000", "₦250", "₦62.50"], answer: "D", explanation: "Average total cost is total cost divided by output: 250 ÷ 4 = ₦62.50." },
    { number: 8, kind: "Objective", prompt: "Total cost rises from ₦280 to ₦340 when output rises from 5 units to 6 units. The marginal cost of the sixth unit is", options: ["₦340", "₦60", "₦56.67", "₦620"], answer: "B", explanation: "Marginal cost is the change in total cost: 340 − 280 = ₦60." },
    { number: 9, kind: "Objective", prompt: "A firm’s variable cost at 3 units of output is ₦90. Its average variable cost is", options: ["₦90", "₦270", "₦30", "₦3"], answer: "C", explanation: "Average variable cost is variable cost divided by output: 90 ÷ 3 = ₦30." },
    { number: 10, kind: "Objective", prompt: "In the short run, a firm", options: ["has all its factors of production variable", "has no fixed cost", "has at least one factor of production fixed", "cannot produce any output"], answer: "C", explanation: "The short run is a period in which at least one factor cannot be changed, so the firm has fixed cost." },
    { number: 11, kind: "Objective", prompt: "In the long run, all costs", options: ["are variable", "are fixed", "are marginal", "are paid only once"], answer: "A", explanation: "In the long run every factor can be varied, so every cost is variable." },
    { number: 12, kind: "Objective", prompt: "The average fixed cost curve", options: ["falls continuously as output rises", "rises continuously as output rises", "is U-shaped", "is horizontal at all levels of output"], answer: "A", explanation: "The same fixed cost is shared over more units, so AFC falls continuously as output rises." },
    { number: 13, kind: "Objective", prompt: "Marginal cost is", options: ["total cost divided by the number of units produced", "variable cost divided by the amount of fixed cost", "fixed cost plus variable cost for the whole output", "the change in total cost from producing one more unit"], answer: "D", explanation: "Marginal cost is the extra cost of producing one more unit of output." },
    { number: 14, kind: "Objective", prompt: "The average total cost curve is U-shaped because", options: ["average fixed cost rises steadily as output increases", "average fixed cost falls, and average variable cost later rises", "total fixed cost increases as output is increased", "marginal cost stays at zero for every level of output"], answer: "B", explanation: "At first the falling AFC pulls ATC down; later the rising AVC, from diminishing returns, pushes ATC up." },
    { number: 15, kind: "Objective", prompt: "Average fixed cost added to average variable cost gives", options: ["fixed cost per unit of the output", "marginal cost of the last unit", "total cost of the whole output", "average total cost"], answer: "D", explanation: "ATC = AFC + AVC, because total cost divided by output is the sum of the two average costs." },
    { number: 16, kind: "Theory", prompt: "Explain the difference between the accountant’s view of cost and the economist’s view of cost, using a small example.", answer: "The accountant counts only explicit costs, which are the cash payments a business makes. The economist also counts opportunity costs, such as the rent a shop owner could earn by leasing a building they use themselves, and normal profit. For example, an owner who uses her own shop pays no rent in cash, so the accountant records none, but the economist counts the rent given up." },
    { number: 17, kind: "Theory", prompt: "Distinguish between fixed cost and variable cost, giving one example of each.", answer: "Fixed cost does not change with the level of output in the short run, for example the rent of a factory or the insurance premium. Variable cost changes directly with output, for example the raw materials and fuel used in production." },
    { number: 18, kind: "Theory", prompt: "Mr Ade’s bakery has fixed cost of ₦50,000 a month. In one month it produces 200 loaves with a variable cost of ₦120,000. Calculate the average total cost per loaf, showing your working.", answer: "Total cost = 50,000 + 120,000 = ₦170,000. Average total cost = 170,000 ÷ 200 = ₦850 per loaf." },
    { number: 19, kind: "Theory", prompt: "Explain why the marginal cost curve cuts the average total cost curve at the lowest point of ATC.", answer: "When MC is below ATC, the extra unit costs less than the average, so ATC is falling. When MC is above ATC, the extra unit costs more than the average, so ATC is rising. MC therefore passes through the lowest point of ATC, where it equals ATC." },
    { number: 20, kind: "Theory", prompt: "Distinguish between short-run and long-run cost, and say which kind of cost exists only in the short run.", answer: "In the short run at least one factor is fixed, so there are fixed costs as well as variable costs. In the long run every factor can be varied, so all costs are variable. Fixed cost is therefore a short-run cost." },
  ] as PracticeQuestion[],
};
