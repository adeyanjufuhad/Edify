import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEconomicsWeek9: Lesson = {
  id: "ss2-second-economics-week-9",
  week: "Week 09",
  title: "Imperfect markets: monopoly, monopolistic competition and oligopoly",
  subtitle: "Describe the imperfect markets, show how a monopolist sets its output and price, and compare short-run and long-run equilibrium.",
  source: "Written by Edify for the SS2 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe imperfect markets and their types, with graphic illustration.",
    "Analyse how price is determined under monopoly, using the demand curve at the output where MR = MC.",
    "Explain why a monopolist’s MR is below its AR.",
    "Compare the long-run equilibrium of monopolistic competition with that of perfect competition.",
    "Distinguish between short-run and long-run equilibrium in imperfect markets.",
  ],
  sections: [
    {
      heading: "1. Imperfect markets and their types",
      paragraphs: [
        "An imperfect market is any market that is not perfectly competitive. In an imperfect market at least one firm has some control over its price, because its product is not identical to other products or because there are few sellers or barriers to entry. There are three main types, and a fourth type, duopoly, is a special case of oligopoly.",
        "A monopoly has one seller and no close substitute for its product. A barrier to entry stops or limits new firms from joining, for example a patent or a very large start-up cost. Monopolistic competition has many sellers whose products are differentiated by quality, brand, design or location, and firms can enter freely. Oligopoly has a few large sellers whose decisions affect one another. A duopoly is an oligopoly with two sellers.",
      ],
    },
    {
      heading: "2. Price and output under monopoly",
      paragraphs: [
        "A monopolist faces the whole market demand curve, which slopes downward. It chooses its output where MR = MC, and then reads the price from the demand curve at that output. It cannot choose both price and quantity freely, because a higher price sells fewer units.",
        "The schedule below uses a demand curve of P = 22 − 2Q. Check the workings: at 2 units, P = 22 − 4 = ₦18 and TR = 2 × 18 = ₦36. MR of the second unit = 36 − 20 = ₦16. At 3 units, MR = 48 − 36 = ₦12, and MC = ₦12, so the output is 3 units. Price is read from the demand curve as 22 − 6 = ₦16. At 4 units MC is ₦16 but MR is only ₦8, so the monopolist would lose money on the fourth unit.",
      ],
      table: {
        caption: "Monopolist’s demand, revenue and cost schedule (all amounts in ₦)",
        head: ["Units (Q)", "Price (P)", "Total revenue (TR)", "MR", "MC"],
        rows: [
          ["1", "20", "20", "20", "4"],
          ["2", "18", "36", "16", "8"],
          ["3", "16", "48", "12", "12"],
          ["4", "14", "56", "8", "16"],
          ["5", "12", "60", "4", "20"],
          ["6", "10", "60", "0", "24"],
        ],
      },
      diagram: "Draw output on the horizontal axis and naira on the vertical axis. Draw a downward-sloping demand curve labelled AR = D, a steeper MR curve starting from the same point on the vertical axis and lying below the demand curve, and a rising MC curve. Mark the output where MR cuts MC, draw a vertical line up from that output to the demand curve, and read the monopoly price from the point where the line meets the demand curve. Label the price above the MR at that output to show that P is greater than MR.",
    },
    {
      heading: "3. Why MR is below AR under monopoly",
      paragraphs: [
        "A monopolist’s average revenue is its price. To sell one more unit, it must lower the price on every unit it sells, so the extra revenue is less than the price of the extra unit. In the schedule, at 3 units the price is ₦16 but MR is ₦12. So MR is below AR, and the monopolist sets a price above its marginal revenue and marginal cost.",
        "A worked formula. If demand is P = 60 − 2Q and cost is TC = 100 + 12Q + Q², then TR = 60Q − 2Q², so MR = 60 − 4Q, and MC = 12 + 2Q. Setting MR = MC gives 60 − 4Q = 12 + 2Q, so 6Q = 48 and Q = 8. The price is 60 − 2(8) = ₦44. Total revenue is 44 × 8 = ₦352 and total cost is 100 + 96 + 64 = ₦260, so profit is 352 − 260 = ₦92.",
      ],
    },
    {
      heading: "4. Monopolistic competition",
      paragraphs: [
        "In monopolistic competition, many firms sell products that are close but not identical. Each firm has a little control over its price, and its demand curve slopes downward, but it is fairly elastic because the close substitutes are many. Advertising, branding and location are the main ways firms differentiate their products.",
        "In the short run a firm can make supernormal profit or a loss. In the long run, supernormal profit attracts new firms, which take customers from existing firms. Each firm’s demand curve shifts to the left and becomes more elastic, until the demand curve touches the ATC curve at one point. At that point firms earn normal profit only. Because the output is less than the output at the lowest point of ATC, the firm has excess capacity, and its price is above its marginal cost.",
      ],
    },
    {
      heading: "5. Oligopoly and interdependence",
      paragraphs: [
        "In an oligopoly, a few large firms dominate the market. They are interdependent, which means that each firm’s best decision depends on how its rivals will react. A price cut by one firm may start a price war, so oligopolists often avoid price changes. Some oligopolists form a cartel, which is a collusive agreement to fix prices or share the market. Cartels are often illegal, and they tend to break down when members cheat.",
        "Barriers to entry such as large capital needs, brand loyalty and control of a key supply help oligopolists keep their supernormal profit in the long run.",
      ],
    },
    {
      heading: "6. Short-run and long-run equilibrium compared",
      paragraphs: [
        "The table compares the profit outcomes of the market types in the short run and the long run. The key difference is whether entry by new firms can wear down supernormal profit.",
      ],
      table: {
        caption: "Profit outcomes in the short run and the long run",
        head: ["Market type", "Short run", "Long run"],
        rows: [
          ["Perfect competition", "Supernormal profit, normal profit or loss", "Normal profit only"],
          ["Monopolistic competition", "Supernormal profit or loss", "Normal profit only, with excess capacity"],
          ["Monopoly", "Supernormal profit possible", "Supernormal profit can continue, because of barriers to entry"],
          ["Oligopoly", "Supernormal profit possible", "Supernormal profit possible where barriers keep rivals out"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A monopolist sets output where MR = MC, then reads the price from the demand curve at that output.",
    "A monopolist’s MR is below its AR, because it must lower the price on all units to sell one more.",
    "Monopolistic competition has differentiated products, and in the long run its firms earn normal profit only.",
    "Under monopolistic competition in the long run, firms produce less than the output at the lowest point of ATC.",
    "Oligopolists are interdependent, so one firm’s price decision affects its rivals.",
    "Barriers to entry let a monopolist keep supernormal profit in the long run.",
  ],
  summary:
    "Imperfect markets include monopoly, monopolistic competition and oligopoly, and in each the firm has some control over price. A monopolist produces where MR = MC and charges the price shown on its demand curve at that output, and its MR is below its AR. In monopolistic competition, entry in the long run leads to normal profit only, with excess capacity. Oligopolists are interdependent, and barriers to entry can keep their supernormal profit in the long run.",
  quick: {
    intro: "Week 9 revision sheet. Imperfect markets, monopoly price, and the long run.",
    blocks: [
      {
        heading: "1. Types of imperfect market",
        points: [
          "Monopoly: one seller, no close substitute, barriers to entry.",
          "Monopolistic competition: many sellers, differentiated products.",
          "Oligopoly: few large sellers, interdependent decisions.",
        ],
      },
      {
        heading: "2. Monopoly equilibrium",
        points: [
          "Output: where MR = MC.",
          "Price: read from the demand curve at that output.",
          "MR is below AR.",
        ],
        warning: "The monopolist’s price is not the same as its marginal revenue. Read the price from the demand curve.",
      },
      {
        heading: "3. Long run",
        points: [
          "Monopolistic competition: normal profit; excess capacity.",
          "Monopoly and oligopoly: supernormal profit can continue if entry is blocked.",
        ],
      },
    ],
    likely: [
      { question: "What is a monopoly?", answer: "A market with one seller and no close substitute for its product." },
      { question: "What is a barrier to entry?", answer: "Anything that stops or limits new firms from entering the market." },
      { question: "How does a monopolist choose its output?", answer: "It produces where MR = MC, then reads the price from the demand curve at that output." },
      { question: "What does interdependence mean in oligopoly?", answer: "Each firm’s decisions depend on how its rival firms will react." },
      { question: "What happens to supernormal profit in monopolistic competition in the long run?", answer: "It is competed away by new entrants, so firms earn normal profit only." },
      { question: "What is excess capacity?", answer: "Producing less than the output at which average total cost is at its lowest." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A monopoly is a market with", options: ["many sellers of identical goods", "one seller and no close substitute", "two sellers only", "many sellers of different goods"], answer: "B", explanation: "A monopoly has a single seller of a product with no close substitute." },
    { number: 2, kind: "Objective", prompt: "Monopolistic competition is a market with", options: ["one seller", "no buyers", "a few sellers with identical products", "many sellers of differentiated products"], answer: "D", explanation: "Many firms sell products that are close but differentiated by quality, brand or location." },
    { number: 3, kind: "Objective", prompt: "Oligopoly is a market dominated by", options: ["a few large sellers whose decisions affect each other", "many small sellers who each sell a very small share", "one seller that controls the whole market for the product", "the government alone, which sets the price of each good"], answer: "A", explanation: "In an oligopoly a few large firms dominate, and each takes account of its rivals." },
    { number: 4, kind: "Objective", prompt: "A barrier to entry means", options: ["a price set by the government for a particular good", "a tax paid by consumers on goods they buy in the market", "something that stops or limits new firms joining the market", "a limit on how many workers a firm is allowed to hire"], answer: "C", explanation: "A barrier to entry is anything that makes it difficult for new firms to enter the market." },
    { number: 5, kind: "Objective", prompt: "A monopolist’s price is determined by", options: ["its marginal cost alone", "the wage rate of its workers", "the demand curve at the output where MR = MC", "the price charged by other firms only"], answer: "C", explanation: "The monopolist chooses its output where MR = MC and then reads the price from demand at that output." },
    { number: 6, kind: "Objective", prompt: "A monopolist’s marginal revenue at 4 units is ₦8 and its marginal cost is ₦16. To increase profit it should", options: ["increase output to 5 units", "raise its fixed cost", "keep output unchanged", "reduce output, since MC is above MR"], answer: "D", explanation: "The fourth unit costs more than it earns, so output should be reduced." },
    { number: 7, kind: "Objective", prompt: "The output at which a monopolist maximises profit is where", options: ["AR = AC", "MR = MC", "TC = TR", "MC = 0"], answer: "B", explanation: "Profit is maximised where marginal revenue equals marginal cost." },
    { number: 8, kind: "Objective", prompt: "A firm in monopolistic competition faces a demand curve that is", options: ["downward sloping but fairly elastic because of close substitutes", "horizontal at the market price, as in perfect competition", "vertical, because the firm can sell any quantity at one price", "upward sloping, because more firms attract more buyers"], answer: "A", explanation: "The firm faces a downward-sloping demand, but many close substitutes make it fairly elastic." },
    { number: 9, kind: "Objective", prompt: "In the long run, monopolistic competition gives", options: ["supernormal profit permanently", "a fixed market share", "losses permanently", "normal profit only, as new firms enter"], answer: "D", explanation: "Supernormal profit draws in new firms until firms earn only normal profit." },
    { number: 10, kind: "Objective", prompt: "Product differentiation means", options: ["firms make their products different by quality, brand or design", "all firms sell exactly the same product at the same price", "the government sets the price of every product in the market", "products are sold to buyers free of charge in the market"], answer: "A", explanation: "Differentiation means firms make their product look or perform differently from rivals." },
    { number: 11, kind: "Objective", prompt: "In oligopoly, firms are said to be interdependent because", options: ["they never compete", "each firm’s decisions affect its rivals", "they are all owned by the government", "they sell to no buyers"], answer: "B", explanation: "A price change or new product by one firm affects the others, so decisions depend on one another." },
    { number: 12, kind: "Objective", prompt: "A collusive agreement among oligopolists to fix prices is called", options: ["perfect competition", "a subsidy", "a cartel", "a tariff"], answer: "C", explanation: "A cartel is a group of firms that agree to restrict competition, for example by fixing prices." },
    { number: 13, kind: "Objective", prompt: "A duopoly is a market with", options: ["one seller and no rivals", "two buyers only", "two sellers", "many sellers"], answer: "C", explanation: "A duopoly is an oligopoly with just two sellers." },
    { number: 14, kind: "Objective", prompt: "In the short run, a monopolist can make", options: ["supernormal profit", "only losses", "only normal profit", "no profit under any condition"], answer: "A", explanation: "A monopolist can earn supernormal profit because it faces no close competitor." },
    { number: 15, kind: "Objective", prompt: "Excess capacity in monopolistic competition means that firms", options: ["produce more than the lowest-cost output, so costs are high", "earn supernormal profit in the long run from their output", "use no machines, relying only on labour in production", "produce less than the output at which average total cost is lowest"], answer: "D", explanation: "In the long run each firm produces below the output at which ATC is at its lowest, so it has unused capacity." },
    { number: 16, kind: "Theory", prompt: "Describe the main features of an oligopoly, and give one example of a barrier to entry.", answer: "An oligopoly has a few large sellers, whose decisions affect each other, so they are interdependent. Firms may compete on price or avoid price changes, and some may form a cartel. A barrier to entry is, for example, the very large capital cost of building a plant, which keeps new firms out." },
    { number: 17, kind: "Theory", prompt: "Explain why a monopolist’s marginal revenue is less than its average revenue.", answer: "The monopolist’s average revenue is its price. To sell one more unit it must lower the price on all the units it sells, not just the extra one. The gain from the extra unit is therefore less than the price, so MR is below AR." },
    { number: 18, kind: "Theory", prompt: "A monopolist faces demand P = 60 − 2Q and marginal cost MC = 12 + 2Q. Calculate its equilibrium output and price.", answer: "Total revenue = PQ = 60Q − 2Q², so MR = 60 − 4Q. Setting MR = MC: 60 − 4Q = 12 + 2Q, so 6Q = 48 and Q = 8 units. Price = 60 − 2 × 8 = ₦44." },
    { number: 19, kind: "Theory", prompt: "Explain why monopolistic competition, in the long run, leaves firms with excess capacity.", answer: "In the long run, new entrants shift each firm’s demand curve until it just touches the ATC curve. The tangency point lies on the falling part of the ATC curve, so the firm produces less than the output at which ATC is lowest. The firm therefore has unused capacity." },
    { number: 20, kind: "Theory", prompt: "Distinguish between the short-run and long-run equilibrium of a monopolist, and say why a monopolist can keep supernormal profit in the long run.", answer: "In the short run the monopolist produces where MR = MC and may earn supernormal profit. In the long run it can continue to earn supernormal profit, because barriers to entry prevent new firms from competing away the profit." },
  ] as PracticeQuestion[],
};
