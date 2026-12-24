import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEconomicsWeeks1213: Lesson = {
  id: "ss2-second-economics-weeks-12-13",
  week: "Weeks 12–13",
  title: "Revision & examination: the whole second term",
  subtitle: "Revise production, costs, revenue, market structures, the labour market, economic systems, industry and location, with worked examples and exam-style questions.",
  source: "Written by Edify for the SS2 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the formulas for TP, AP, MP, TC, FC, VC, AFC, AVC, ATC, MC, TR, AR and MR.",
    "Apply the equilibrium rules for perfect competition and for a monopolist.",
    "Explain economic systems, the labour market, unemployment and trade unions.",
    "Explain industrialisation, the location of industry and localisation.",
    "Plan revision, and answer exam-style questions with full working and units.",
  ],
  sections: [
    {
      heading: "1. Production and the law of variable proportions",
      paragraphs: [
        "The production possibility curve shows the efficient combinations of two goods. Its outward bow reflects rising opportunity cost. The law of variable proportions says that when one factor is varied and the others are fixed, marginal product eventually falls. Output therefore passes through three stages: Stage I, where average product rises; Stage II, where total product rises at a decreasing rate and marginal product is positive; and Stage III, where marginal product is negative.",
        "Worked example. A farm’s total product is 40 bags with 4 workers and 46 bags with 5 workers. AP with 5 workers = 46 ÷ 5 = 9.2 bags per worker. MP of the fifth worker = 46 − 40 = 6 bags.",
      ],
      table: {
        caption: "Production schedule used for revision (bags of output)",
        head: ["Workers", "Total product (TP)", "Marginal product (MP)", "Average product (AP)"],
        rows: [
          ["3", "18", "8", "6"],
          ["4", "25", "7", "6.25"],
          ["5", "30", "5", "6"],
          ["6", "33", "3", "5.5"],
        ],
      },
    },
    {
      heading: "2. Costs",
      paragraphs: [
        "Total cost is fixed cost plus variable cost. Average fixed cost is FC ÷ output, average variable cost is VC ÷ output, and average total cost is TC ÷ output, which is also AFC + AVC. Marginal cost is the change in TC when output rises by one unit.",
        "Worked example. Fixed cost is ₦80,000 and variable cost is ₦45,000 for 500 units. TC = 80,000 + 45,000 = ₦125,000. ATC = 125,000 ÷ 500 = ₦250. If TC then rises to ₦125,400 at 501 units, MC = 125,400 − 125,000 = ₦400.",
      ],
      table: {
        caption: "Cost schedule used for revision (₦; fixed cost ₦100)",
        head: ["Output", "Total cost (TC)", "AFC", "ATC", "MC"],
        rows: [
          ["2", "200", "50", "100", "40"],
          ["3", "230", "33.33", "76.67", "30"],
          ["4", "250", "25", "62.5", "20"],
          ["5", "280", "20", "56", "30"],
        ],
      },
    },
    {
      heading: "3. Revenue and market equilibrium",
      paragraphs: [
        "Total revenue is price multiplied by quantity sold, average revenue equals price, and marginal revenue is the change in total revenue from one more unit. Under perfect competition P = AR = MR, because the firm is a price taker. A monopolist’s MR is below its AR, because it must lower the price on all units to sell one more.",
        "The equilibrium rule for any firm is MR = MC, with MC rising. A perfectly competitive firm in the long run earns normal profit only, because free entry and exit push the price to the lowest point of ATC. A monopolist can keep supernormal profit, because barriers to entry stop rivals from competing it away.",
        "Worked example. A monopolist faces demand P = 80 − 4Q and MC = 20 + 2Q. TR = 80Q − 4Q², so MR = 80 − 8Q. Setting MR = MC gives 80 − 8Q = 20 + 2Q, so Q = 6. Price = 80 − 4(6) = ₦56.",
      ],
    },
    {
      heading: "4. Economic systems and the labour market",
      paragraphs: [
        "An economic system answers what to produce, how to produce and for whom. Capitalism relies on private ownership and prices; socialism relies on state ownership and central planning; the mixed economy combines both; welfarism is a government commitment to citizens’ welfare, usually added to another system.",
        "The labour market brings workers and employers together. The demand for labour is derived and falls as the wage rises; the supply usually rises with the wage. The equilibrium wage is where the two are equal. Unemployment may be frictional, structural, cyclical, seasonal or technological. Trade unions bargain collectively for their members over pay and conditions.",
      ],
    },
    {
      heading: "5. Industry, location and localisation",
      paragraphs: [
        "A plant is one production unit at one site; a firm may own several plants; an industry is the group of firms making similar goods; an industrial estate is a planned area with services set aside for industries. Industrialisation builds up manufacturing and related industry, using strategies such as import substitution, export promotion and industrial estates.",
        "Location is the choice of a plant’s site, based on the lowest total cost and the market. A weight-losing raw material pulls industry towards its source; a bulky or perishable product pulls it towards the market. Localisation is the concentration of firms of one industry in one area. It brings shared suppliers, skilled labour and infrastructure, but also congestion, high rents, pollution and regional imbalance.",
      ],
    },
    {
      heading: "6. How to revise and sit the paper",
      paragraphs: [
        "Start by listing the formulas on one sheet and practising each one with a small schedule. For each calculation, write the formula, substitute the figures, give the answer and its unit. Check every average and marginal figure by recalculating it from the totals. Then work through past questions under time, and mark them against the answer key, paying attention to where you lost marks.",
        "In theory answers, state the definition or rule first, then give the reason, then give the example. Diagrams should be labelled, and each curve should have its name written beside it. Never leave a calculation without its unit.",
      ],
      points: [
        "Formulas first, then figures, then the answer with its unit.",
        "Define, explain, then give an example.",
        "Label every axis and every curve on a diagram.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "MR = MC, with MC rising, is the equilibrium rule for a firm; under perfect competition P = AR = MR.",
    "A monopolist’s MR is below its AR, and it reads its price from the demand curve at the output where MR = MC.",
    "In the long run under perfect competition firms earn normal profit only, and under monopolistic competition too.",
    "MC is the change in TC for one more unit, while ATC is TC divided by output.",
    "Welfarism is a government aim added to another system, not a complete system on its own.",
    "A plant is one production unit at one site; a firm may own several plants.",
  ],
  summary:
    "The term covers production, costs, revenue, market structures, the labour market, economic systems and industrial location. A firm produces where MR equals MC with MC rising, under perfect competition P = AR = MR, and a monopolist’s MR is below its AR. The labour market settles the wage where demand and supply are equal, and location and localisation explain where industry is found. Revise each formula with a worked example, and show the working and units in every answer.",
  quick: {
    intro: "Revision sheet for the whole second term. Formulas, equilibrium rules and the key terms.",
    blocks: [
      {
        heading: "1. Formulas",
        points: [
          "AP = TP ÷ units; MP = change in TP ÷ change in units.",
          "TC = FC + VC; ATC = AFC + AVC; MC = change in TC.",
          "TR = P × Q; AR = P; MR = change in TR.",
        ],
      },
      {
        heading: "2. Equilibrium rules",
        points: [
          "Any firm: MR = MC, with MC rising.",
          "Perfect competition: P = AR = MR; normal profit only in the long run.",
          "Monopoly: MR below AR; price read from the demand curve.",
        ],
        warning: "Using AR instead of MR for a monopolist is a common error. Check the schedule.",
      },
      {
        heading: "3. Terms",
        points: [
          "Economic systems, labour force, equilibrium wage, unemployment types, trade unions.",
          "Plant, firm, industry, industrial estate, location, localisation.",
        ],
      },
    ],
    likely: [
      { question: "What is the equilibrium rule for a firm?", answer: "MR = MC, with MC rising." },
      { question: "What is the relationship between P, AR and MR under perfect competition?", answer: "P = AR = MR." },
      { question: "Why is a monopolist’s MR below its AR?", answer: "To sell one more unit it must lower the price on all the units it sells." },
      { question: "What is the equilibrium wage?", answer: "The wage at which the demand for labour equals the supply of labour." },
      { question: "What is localisation of industry?", answer: "The concentration of firms of the same industry in one area." },
      { question: "What is the difference between a plant and a firm?", answer: "A plant is one production unit at one site; a firm may own one or more plants." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Stage III of production begins at the point where", options: ["average product is at its maximum", "total product is at its lowest", "marginal product becomes negative", "marginal product equals average product"], answer: "C", explanation: "In Stage III each extra worker reduces total product, which means marginal product has become negative." },
    { number: 2, kind: "Objective", prompt: "Which cost is zero when output is zero?", options: ["variable cost", "fixed cost", "total cost", "marginal cost"], answer: "A", explanation: "Variable cost depends on output, so it is zero when nothing is produced. Fixed cost is still paid." },
    { number: 3, kind: "Objective", prompt: "A firm has fixed cost of ₦80,000 and variable cost of ₦45,000 for 500 units. Its average total cost is", options: ["₦90", "₦125,000", "₦160", "₦250"], answer: "D", explanation: "Total cost is 80,000 + 45,000 = ₦125,000, and ATC = 125,000 ÷ 500 = ₦250." },
    { number: 4, kind: "Objective", prompt: "Total cost rises from ₦1,200 to ₦1,450 when output rises by one unit. The marginal cost of that unit is", options: ["₦50", "₦2,650", "₦1,325", "₦250"], answer: "D", explanation: "Marginal cost is the change in total cost: 1,450 − 1,200 = ₦250." },
    { number: 5, kind: "Objective", prompt: "A firm sells 9 units at ₦120 each. Its total revenue is", options: ["₦1,080", "₦129", "₦1,200", "₦108"], answer: "A", explanation: "Total revenue is price times quantity: 9 × 120 = ₦1,080." },
    { number: 6, kind: "Objective", prompt: "A firm sells 10 units at ₦15 each, then 11 units at ₦14 each. The marginal revenue of the 11th unit is", options: ["₦14", "₦1", "₦154", "₦4"], answer: "D", explanation: "Total revenue at 10 units is ₦150 and at 11 units is ₦154, so MR = 154 − 150 = ₦4." },
    { number: 7, kind: "Objective", prompt: "A perfectly competitive firm earns supernormal profit in the short run. In the long run, what is most likely to happen?", options: ["new firms enter and the price falls", "the firm leaves the market at once", "the government raises the price", "the firm keeps its supernormal profit forever"], answer: "A", explanation: "Supernormal profit attracts new entrants, which increases supply and pushes the price down until only normal profit remains." },
    { number: 8, kind: "Objective", prompt: "Which feature distinguishes a monopolist from a firm in perfect competition?", options: ["a horizontal demand curve", "a marginal revenue equal to the price", "a downward-sloping demand curve for its product", "a price set by the market"], answer: "C", explanation: "A monopolist faces the whole market demand, which slopes downward. A perfectly competitive firm faces a horizontal demand curve." },
    { number: 9, kind: "Objective", prompt: "A monopolist faces demand P = 50 − Q and marginal cost MC = 2Q + 10. Its equilibrium output is", options: ["20 units", "10 units", "5 units", "40 units"], answer: "B", explanation: "TR = 50Q − Q², so MR = 50 − 2Q. Setting MR = MC gives 50 − 2Q = 2Q + 10, so 4Q = 40 and Q = 10." },
    { number: 10, kind: "Objective", prompt: "A monopolist faces demand P = 50 − Q. If it sells 10 units, its price is", options: ["₦10", "₦40", "₦50", "₦20"], answer: "B", explanation: "Price = 50 − 10 = ₦40, read from the demand curve at 10 units." },
    { number: 11, kind: "Objective", prompt: "A monopoly can keep supernormal profit in the long run mainly because", options: ["its product is identical to rivals’ products", "its firms have perfect knowledge", "barriers stop new firms from entering", "there are many buyers"], answer: "C", explanation: "Barriers to entry prevent rivals from competing the supernormal profit away." },
    { number: 12, kind: "Objective", prompt: "Which of these is an opportunity cost?", options: ["the rent a farmer could earn by leasing out land he farms himself", "cash paid to suppliers for seeds, fertiliser and other inputs", "interest paid to a bank on a loan taken for the farm", "wages paid to casual workers who help on the farm"], answer: "A", explanation: "Opportunity cost is the value of the best alternative given up. Payments made in cash are explicit costs." },
    { number: 13, kind: "Objective", prompt: "Which change shifts the supply of labour to the right?", options: ["a fall in the number of workers willing to work", "an increase in the working-age population", "a rise in the school-leaving age", "a fall in the wage rate"], answer: "B", explanation: "More people of working age increase the number willing to work at every wage, shifting supply right. A fall in the wage moves along the curve instead." },
    { number: 14, kind: "Objective", prompt: "A graduate has been searching for a first job for three months. This unemployment is", options: ["seasonal", "structural", "cyclical", "frictional"], answer: "D", explanation: "Frictional unemployment is short-term unemployment while a worker searches for or moves to a job." },
    { number: 15, kind: "Objective", prompt: "A trade union negotiates pay for all its members together. This is called", options: ["a monopoly", "import substitution", "collective bargaining", "opportunity cost"], answer: "C", explanation: "Collective bargaining is negotiation by a union on behalf of all its members." },
    { number: 16, kind: "Objective", prompt: "In a mixed economy, which statement is true?", options: ["only the state owns firms, and private firms are not allowed", "private and state sectors both operate", "no firm is privately owned, and all firms belong to the state", "prices are never used to decide what is produced in the market"], answer: "B", explanation: "A mixed economy has both a private sector and a state sector." },
    { number: 17, kind: "Objective", prompt: "A business that owns three flour mills in three different towns is best described as", options: ["an industrial estate", "three separate industries", "one plant", "a firm with three plants"], answer: "D", explanation: "A firm may own several plants. Here one business owns three production units at three sites." },
    { number: 18, kind: "Objective", prompt: "Firms of the same industry clustering in one town, sharing suppliers and skilled workers, is called", options: ["monopoly", "import substitution", "localisation of industry", "opportunity cost"], answer: "C", explanation: "Localisation is the concentration of firms of one industry in one area." },
    { number: 19, kind: "Objective", prompt: "A bakery that needs its bread to reach customers while it is fresh will usually locate", options: ["near its customers", "far from all roads", "in any place, since location does not matter", "only at the mouth of a river"], answer: "A", explanation: "Perishable goods must reach buyers quickly, so the firm locates near its market." },
    { number: 20, kind: "Objective", prompt: "Which statement shows the price mechanism at work?", options: ["the government fixes every price", "prices rise when demand exceeds supply", "a firm sets its own wage without any market", "the central bank fixes prices by printing money"], answer: "B", explanation: "When demand exceeds supply, prices rise, which signals producers to supply more and consumers to buy less." },
    { number: 21, kind: "Objective", prompt: "A government gives incentives to local firms so that they sell their products abroad. This strategy is", options: ["export promotion", "import substitution", "cyclical unemployment", "frictional unemployment"], answer: "A", explanation: "Export promotion encourages producers to sell their goods overseas." },
    { number: 22, kind: "Objective", prompt: "An economy moves to a new, higher production possibility curve when", options: ["unemployment rises sharply in the economy over the year", "the average price of goods falls in the economy", "its resources grow or its technology improves", "firms leave the market because costs have risen"], answer: "C", explanation: "Growth in resources or better technology lets the economy produce more of both goods." },
    { number: 23, kind: "Theory", prompt: "A farm’s total product is 40 bags with 4 workers and 46 bags with 5 workers. Calculate the average product with 5 workers, and the marginal product of the fifth worker, showing your working.", answer: "Average product with 5 workers = 46 ÷ 5 = 9.2 bags per worker. Marginal product of the fifth worker = 46 − 40 = 6 bags." },
    { number: 24, kind: "Theory", prompt: "Define an economic system, and compare capitalism and socialism on who owns the means of production and who decides what is produced.", answer: "An economic system is the way a society organises the production, distribution and consumption of goods and services. In capitalism, private individuals and firms own the means of production, and consumers and firms decide what is produced through the market. In socialism, the state owns the major means of production, and state planners decide what is produced." },
    { number: 25, kind: "Theory", prompt: "A firm sells 25 units at ₦40 each, then 26 units at ₦38 each. Calculate its total revenue at 26 units, its average revenue at 26 units, and the marginal revenue of the 26th unit.", answer: "Total revenue at 26 units = 26 × 38 = ₦988. Average revenue = 988 ÷ 26 = ₦38. Total revenue at 25 units = 25 × 40 = ₦1,000, so the marginal revenue of the 26th unit = 988 − 1,000 = −₦12. Total revenue falls." },
    { number: 26, kind: "Theory", prompt: "A monopolist faces demand P = 80 − 4Q and marginal cost MC = 20 + 2Q. Calculate its equilibrium output and price, showing your working.", answer: "TR = PQ = 80Q − 4Q², so MR = 80 − 8Q. Setting MR = MC: 80 − 8Q = 20 + 2Q, so 10Q = 60 and Q = 6 units. Price = 80 − 4 × 6 = ₦56." },
    { number: 27, kind: "Theory", prompt: "Explain how marginal revenue and the price charged differ between a firm in perfect competition and a monopolist.", answer: "A firm in perfect competition is a price taker. It sells every unit at the market price, so P = AR = MR, and it cannot charge more than the market price. A monopolist faces a downward-sloping demand curve. It must lower the price to sell more, so its MR is below its AR, and it sets its price from the demand curve at the output where MR = MC." },
    { number: 28, kind: "Theory", prompt: "Explain the three stages of production with reference to marginal product.", answer: "In Stage I marginal product rises and then falls, while average product rises up to its maximum. In Stage II marginal product is positive but falling, so total product still rises at a decreasing rate. In Stage III marginal product is negative, so total product falls. A rational producer works in Stage II." },
    { number: 29, kind: "Theory", prompt: "Explain why a cement plant is usually located near its limestone deposit, and what would happen to its transport cost if it were located far away.", answer: "Limestone loses weight when it is processed into cement, so carrying the heavy raw material over a long distance would be costly. Locating near the deposit cuts transport costs. If the plant were located far away, transport costs for the limestone would rise, raising the total cost of cement." },
    { number: 30, kind: "Theory", prompt: "Explain the link between agriculture and industrial development, and give one way in which the two can be promoted together.", answer: "Agriculture supplies raw materials, such as cassava, cotton and palm fruit, and food to industrial workers. Industry supplies farmers with inputs such as fertiliser, tools and packaging. The two can be promoted together by setting up agro-allied industries, such as cassava processing plants, near farming areas." },
  ] as PracticeQuestion[],
};
