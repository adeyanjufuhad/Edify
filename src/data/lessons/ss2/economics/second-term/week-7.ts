import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEconomicsWeek7: Lesson = {
  id: "ss2-second-economics-week-7",
  week: "Week 07",
  title: "Mid-term review: weeks 1 to 6",
  subtitle: "A tight recap of the production curve, costs, revenue, economic systems and the labour market, with worked examples.",
  source: "Written by Edify for the SS2 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the production possibility curve and the three stages of production, and calculate TP, AP and MP.",
    "Calculate TC, FC, VC, AFC, AVC, ATC and MC from a cost schedule.",
    "Calculate TR, AR and MR from a price and quantity schedule.",
    "Compare capitalism, socialism, the mixed economy and welfarism.",
    "Explain the labour market, the equilibrium wage, unemployment and trade unions.",
  ],
  sections: [
    {
      heading: "1. Production: the curve and the three stages",
      paragraphs: [
        "A production possibility curve shows the efficient combinations of two goods that an economy can produce. Points inside it are inefficient and points outside it cannot be reached with present resources. The curve is bowed outward because resources are not equally suited to every good.",
        "Worked example. A farm produces 18 bags with 3 workers and 33 bags with 6 workers. Total product (TP) is the total output. Average product (AP) with 6 workers is 33 ÷ 6 = 5.5 bags. The marginal product (MP) of the sixth worker is 33 − 30 = 3 bags, using the 30 bags produced by 5 workers. Because MP is positive but falling, output is still rising, at a decreasing rate.",
      ],
      table: {
        caption: "Recap schedule for a farm with fixed land (bags of maize)",
        head: ["Workers", "Total product (TP)", "Marginal product (MP)", "Average product (AP)"],
        rows: [
          ["2", "10", "6", "5"],
          ["3", "18", "8", "6"],
          ["4", "25", "7", "6.25"],
          ["6", "33", "3", "5.5"],
        ],
      },
    },
    {
      heading: "2. Costs",
      paragraphs: [
        "Total cost (TC) = fixed cost (FC) + variable cost (VC). Average fixed cost is FC ÷ output, average variable cost is VC ÷ output, and average total cost is TC ÷ output, which equals AFC + AVC. Marginal cost (MC) is the change in TC when output rises by one unit.",
        "Worked example. A firm has fixed cost of ₦100. At 3 units its variable cost is ₦130, so TC = 100 + 130 = ₦230. ATC = 230 ÷ 3 = ₦76.67. AFC = 100 ÷ 3 = ₦33.33 and AVC = 130 ÷ 3 = ₦43.33. Check: 33.33 + 43.33 = 76.67, to two decimal places. MC of the third unit = 230 − 200 = ₦30, because TC at 2 units is ₦200.",
      ],
      table: {
        caption: "Recap cost schedule with fixed cost of ₦100 (all amounts in ₦)",
        head: ["Output (units)", "Total cost (TC)", "Marginal cost (MC)"],
        rows: [
          ["2", "200", "40"],
          ["3", "230", "30"],
          ["4", "250", "20"],
        ],
      },
    },
    {
      heading: "3. Revenue and market types",
      paragraphs: [
        "Total revenue (TR) = price × quantity. Average revenue (AR) = TR ÷ quantity, which equals price. Marginal revenue (MR) is the change in TR when one more unit is sold.",
        "Worked example. A firm sells the first unit at ₦10, then sells 2 units at ₦9 each. TR at 2 units = 2 × 9 = ₦18, and MR of the second unit = 18 − 10 = ₦8. This firm must cut its price to sell more, so MR is below AR. A firm in perfect competition, by contrast, sells every unit at the market price, so P = AR = MR. A monopolist’s MR is always below its AR, and a firm produces where MR = MC with MC rising.",
      ],
    },
    {
      heading: "4. Economic systems",
      paragraphs: [
        "An economic system answers three questions: what to produce, how to produce, and for whom. Capitalism is based on private ownership and the price mechanism. Socialism is based on state ownership and central planning. A mixed economy combines private and state ownership. Welfarism is a government commitment to the welfare of citizens, usually added to another system.",
        "In an exam answer, state the basis of each system, give one advantage and one disadvantage, and link the answer to the country or the question asked.",
      ],
    },
    {
      heading: "5. The labour market",
      paragraphs: [
        "The labour market is where workers offer labour and employers demand it, and the wage is the price of labour. The labour force is the working-age population that is willing and able to work. The demand for labour is derived from the demand for goods, and it falls as the wage rises. The supply of labour usually rises with the wage.",
        "Worked example. At a wage of ₦2,000 a day, 60 workers are demanded and 60 are supplied, so ₦2,000 is the equilibrium wage. At a higher wage there is a surplus of labour, and at a lower wage there is a shortage. Unemployment has five main types: frictional, structural, cyclical, seasonal and technological. Trade unions bargain collectively for members over pay and conditions.",
      ],
    },
    {
      heading: "6. Approach to the mid-term test",
      paragraphs: [
        "Write the formula first, then substitute the figures, then give the answer with its unit. Most lost marks come from mixing up AP and MP, or from dividing MC by output instead of finding the change in cost. Read each question for the word ‘average’ or ‘marginal’ before you start calculating.",
      ],
      points: [
        "Always write the formula before the figures.",
        "Give units: bags, units or ₦.",
        "Check each average and marginal figure against the schedule once more.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "MP is the change in TP for one more unit of the variable factor; AP is TP divided by the number of units.",
    "ATC equals AFC plus AVC, and MC is the change in TC, not TC divided by output.",
    "Under perfect competition P = AR = MR; a monopolist’s MR is below its AR.",
    "Welfarism is a goal of government, not a complete system of ownership.",
    "The labour force excludes full-time students and people who are retired.",
    "The equilibrium wage is where the demand and supply of labour are equal.",
  ],
  summary:
    "The production curve, the law of variable proportions and the three stages of production explain how output responds to inputs. Total, average and marginal cost and revenue are calculated from schedules, and the firm produces where MR equals MC with MC rising. The four economic systems differ in ownership and in the role of prices and the state. The labour market settles the wage where demand and supply are equal, and unemployment and trade unions complete the picture.",
  quick: {
    intro: "Week 7 revision sheet. Weeks 1 to 6 on one page.",
    blocks: [
      {
        heading: "1. Production and costs",
        points: [
          "AP = TP ÷ units; MP = change in TP ÷ change in units.",
          "TC = FC + VC; ATC = AFC + AVC; MC = change in TC.",
        ],
      },
      {
        heading: "2. Revenue and systems",
        points: [
          "TR = P × Q; AR = P; MR = change in TR.",
          "Capitalism, socialism, mixed economy, welfarism.",
        ],
        warning: "MC is not TC divided by output.",
      },
      {
        heading: "3. Labour market",
        points: [
          "Equilibrium wage: demand equals supply.",
          "Unemployment: frictional, structural, cyclical, seasonal, technological.",
        ],
      },
    ],
    likely: [
      { question: "Calculate AP with 4 workers producing 25 units.", answer: "25 ÷ 4 = 6.25 units." },
      { question: "State the formula for marginal cost.", answer: "MC = change in TC ÷ change in output, that is the extra cost of one more unit." },
      { question: "Calculate TR at a price of ₦9 for 2 units.", answer: "2 × 9 = ₦18." },
      { question: "Name the four economic systems.", answer: "Capitalism, socialism, the mixed economy and welfarism." },
      { question: "What is the equilibrium wage?", answer: "The wage at which the demand for labour equals the supply of labour." },
      { question: "What is structural unemployment?", answer: "Unemployment caused by a mismatch of skills or the decline of an industry." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A firm employs 2 workers and produces 9 units. With 3 workers it produces 16 units. The marginal product of the third worker is", options: ["25 units", "16 units", "9 units", "7 units"], answer: "D", explanation: "Marginal product is the change in total product: 16 − 9 = 7 units." },
    { number: 2, kind: "Objective", prompt: "A firm produces 24 units with 4 workers. The average product per worker is", options: ["20 units", "28 units", "6 units", "96 units"], answer: "C", explanation: "Average product is total product divided by the number of workers: 24 ÷ 4 = 6 units." },
    { number: 3, kind: "Objective", prompt: "The three stages of production are mainly distinguished by the behaviour of", options: ["the marginal product", "the price of the product", "the number of firms in the industry", "the wage rate"], answer: "A", explanation: "Stage I, II and III are defined by whether marginal product is rising, falling but positive, or negative." },
    { number: 4, kind: "Objective", prompt: "A firm has fixed cost of ₦500 and variable cost of ₦1,200 at 60 units. Its total cost is", options: ["₦700", "₦1,700", "₦600", "₦1,200"], answer: "B", explanation: "Total cost is fixed cost plus variable cost: 500 + 1,200 = ₦1,700." },
    { number: 5, kind: "Objective", prompt: "A firm has total cost of ₦1,700 at 60 units of output. Its average total cost is", options: ["₦20", "₦28.33", "₦8.33", "₦60"], answer: "B", explanation: "Average total cost is total cost divided by output: 1,700 ÷ 60 = ₦28.33, to two decimal places." },
    { number: 6, kind: "Objective", prompt: "Average fixed cost falls as output rises because", options: ["total cost falls as output rises", "variable cost falls as output rises", "the same fixed cost is spread over more units", "marginal cost is fixed"], answer: "C", explanation: "Fixed cost does not change, so dividing it by a larger output gives a smaller figure per unit." },
    { number: 7, kind: "Objective", prompt: "A firm should keep producing an extra unit as long as", options: ["fixed cost is rising faster than the output of the firm", "average cost is greater than the price of the product", "marginal revenue is greater than marginal cost", "total revenue is falling as more units are sold each day"], answer: "C", explanation: "Each extra unit adds more to revenue than to cost while MR is above MC, so output should be expanded." },
    { number: 8, kind: "Objective", prompt: "A trader sells 12 bags at ₦250 each. Her total revenue is", options: ["₦2,988", "₦262", "₦3,250", "₦3,000"], answer: "D", explanation: "Total revenue is price multiplied by quantity: 12 × 250 = ₦3,000." },
    { number: 9, kind: "Objective", prompt: "For a monopolist, the price charged is", options: ["less than marginal revenue at every output", "equal to average revenue at each output", "equal to marginal cost at all times", "zero"], answer: "B", explanation: "Average revenue is the price per unit, so the monopolist’s price equals its average revenue at each output." },
    { number: 10, kind: "Objective", prompt: "Under perfect competition, the price of the product equals", options: ["marginal revenue", "total revenue", "fixed cost", "marginal product"], answer: "A", explanation: "A price taker sells each extra unit at the same price, so price equals marginal revenue." },
    { number: 11, kind: "Objective", prompt: "An economic system based on private ownership and the price mechanism is", options: ["socialism", "central planning", "capitalism", "subsistence farming"], answer: "C", explanation: "Capitalism relies on private ownership and on prices to decide what is produced." },
    { number: 12, kind: "Objective", prompt: "A system in which the state owns the major industries and plans what is produced is", options: ["capitalism", "a free trade zone", "welfarism", "socialism"], answer: "D", explanation: "Socialism combines state ownership of the major means of production with central planning." },
    { number: 13, kind: "Objective", prompt: "Unemployment that arises when workers’ skills do not match the jobs available is", options: ["structural", "frictional", "seasonal", "cyclical"], answer: "A", explanation: "Structural unemployment comes from a mismatch of skills with the jobs available." },
    { number: 14, kind: "Objective", prompt: "The main reason workers join a trade union is to", options: ["cut the wages of managers in the company they belong to", "gain bargaining power with employers", "own the company and take over its management completely", "avoid paying taxes on the income they earn from work"], answer: "B", explanation: "A union gives workers collective strength when negotiating pay and conditions with employers." },
    { number: 15, kind: "Objective", prompt: "The number of workers a firm demands depends most directly on", options: ["the number of schools in the town", "the colour of the factory walls", "the date of the trade union meeting", "the demand for the goods the workers produce"], answer: "D", explanation: "The demand for labour is derived from the demand for the goods and services that labour helps to produce." },
    { number: 16, kind: "Theory", prompt: "A firm’s total product rises from 18 units to 25 units when it adds one worker, and from 25 units to 30 units when it adds another. Calculate the marginal product of each added worker, and say whether total product is still rising.", answer: "The first added worker has marginal product 25 − 18 = 7 units, and the second has 30 − 25 = 5 units. Both are positive, so total product is still rising, though at a decreasing rate." },
    { number: 17, kind: "Theory", prompt: "A firm sells 40 units at ₦500 each. It then sells 41 units at ₦490 each. Calculate its total revenue at 40 units and at 41 units, and the marginal revenue of the 41st unit.", answer: "Total revenue at 40 units = 40 × 500 = ₦20,000. Total revenue at 41 units = 41 × 490 = ₦20,090. Marginal revenue of the 41st unit = 20,090 − 20,000 = ₦90." },
    { number: 18, kind: "Theory", prompt: "Explain why the average total cost curve is U-shaped.", answer: "At low output, average fixed cost falls steeply as output rises, so ATC falls. At higher output, diminishing returns to the variable factor make average variable cost rise, and this eventually outweighs the fall in average fixed cost, so ATC rises. The result is a U-shape." },
    { number: 19, kind: "Theory", prompt: "Describe the main features of socialism and of welfarism, and state one difference between them.", answer: "Socialism features state ownership of the major means of production and central planning of output and distribution. Welfarism features government responsibility for citizens’ welfare, through health, education and social security. A difference is that socialism is a complete system of ownership and planning, while welfarism is a goal that is usually added to another system." },
    { number: 20, kind: "Theory", prompt: "Explain why a person may be unemployed even though the economy has many vacancies. Give two reasons.", answer: "One reason is structural unemployment: the person’s skills do not match the vacancies. Another is frictional unemployment: the person is taking time to search for a job or to move to where the vacancy is. A geographical mismatch, with jobs in a different area, is also a valid reason." },
  ] as PracticeQuestion[],
};
