import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEconomicsWeek8: Lesson = {
  id: "ss2-second-economics-week-8",
  week: "Week 08",
  title: "Market structure: perfect competition",
  subtitle: "Describe the features of a perfectly competitive market, and show the equilibrium of a firm in the short run and the long run.",
  source: "Written by Edify for the SS2 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Analyse the meaning of a market and the types of market, perfect and imperfect.",
    "State the features of a perfectly competitive market.",
    "Explain the short-run equilibrium of a firm, where MR = MC and MC is rising.",
    "Explain the long-run equilibrium under perfect competition, where firms earn normal profit only.",
    "Show that P = AR = MR = D for a firm in perfect competition.",
  ],
  sections: [
    {
      heading: "1. Meaning of a market and types of market",
      paragraphs: [
        "A market is any arrangement through which buyers and sellers meet and exchange goods or services. Markets are classified by the number of sellers, the kind of product sold, and how easily firms can enter. The two broad types are perfect markets, where competition is complete, and imperfect markets, where at least one seller has some control over price.",
        "Imperfect markets include monopoly, monopolistic competition and oligopoly, which are covered in week 9.",
      ],
    },
    {
      heading: "2. Features of perfect competition",
      paragraphs: [
        "A perfectly competitive market has many buyers and many sellers, none of them large enough to affect the market price. The products are identical, so buyers have no reason to prefer one seller’s product. Firms can enter the market and leave it freely. Buyers and sellers have perfect knowledge of prices and conditions in the market.",
        "Because each seller is small and sells an identical product, each firm is a price taker. Mrs Ojo sells tomatoes at the market price of the day. If she asks for more than the going price, buyers go to the next stall, so she cannot charge more. If she sells below the going price, she gives away revenue she could have earned.",
      ],
    },
    {
      heading: "3. Revenue of a firm in perfect competition",
      paragraphs: [
        "Because the firm is a price taker, every unit sells at the market price. So P = AR = MR, and the firm’s demand curve is a horizontal line at the market price. The table shows a firm selling at ₦10 a unit. Check the workings: at 3 units, TR = 10 × 3 = ₦30, and MR of the third unit is 30 − 20 = ₦10.",
      ],
      table: {
        caption: "Revenue schedule for a firm in perfect competition at a market price of ₦10 (all amounts in ₦)",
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
      heading: "4. Short-run equilibrium",
      paragraphs: [
        "A firm is in short-run equilibrium where MR = MC and MC is rising. If MR is above MC at the current output, each extra unit adds more to revenue than to cost, so output should rise. If MC is above MR, output should fall.",
        "The schedule below has a fixed cost of ₦10 and a market price of ₦10. Check the workings: at 2 units, TC = 10 + 14 = ₦24, and MC of the second unit = 24 − 16 = ₦8, which is below MR of ₦10, so output should rise. At 3 units, MC = 34 − 24 = ₦10, which equals MR. At 4 units, MC = ₦13, which is above MR, so output should fall back. The equilibrium output is therefore 3 units. MC is rising at that point, so the condition is met.",
        "At 3 units, TR = ₦30 and TC = ₦34, so the firm makes a loss of 30 − 34 = ₦4. Its AVC is 24 ÷ 3 = ₦8, which is below the price of ₦10, so the firm covers all its variable cost and keeps producing in the short run. The loss at 2 units is also ₦4. Adding the third unit adds nothing to profit, because MR and MC are equal there; this is what the MR = MC rule tells us.",
      ],
      table: {
        caption: "Cost and revenue schedule for a firm in perfect competition (all amounts in ₦; fixed cost ₦10)",
        head: ["Output (units)", "Variable cost (VC)", "Total cost (TC)", "MC", "AVC", "Total revenue (TR)", "MR"],
        rows: [
          ["1", "6", "16", "6", "6", "10", "10"],
          ["2", "14", "24", "8", "7", "20", "10"],
          ["3", "24", "34", "10", "8", "30", "10"],
          ["4", "37", "47", "13", "9.25", "40", "10"],
        ],
      },
    },
    {
      heading: "5. Supernormal profit, loss and the shutdown point",
      paragraphs: [
        "In the short run a firm can earn supernormal profit, make normal profit, or make a loss. Supernormal profit occurs when the price is above average total cost. A loss occurs when the price is below ATC. A firm with a loss should keep producing as long as the price covers its average variable cost, because then it is paying part of its fixed cost. If the price falls below AVC, the firm should shut down, since every unit it makes adds to its losses.",
        "Worked example. In the schedule above, at 3 units ATC = 34 ÷ 3 = ₦11.33, which is above the price of ₦10, so the firm makes a loss. Its AVC of ₦8 is below ₦10, so it continues in the short run.",
      ],
    },
    {
      heading: "6. Long-run equilibrium",
      paragraphs: [
        "Normal profit is the minimum reward needed to keep an entrepreneur in the business. It is counted as a cost, so it is not supernormal profit. In the long run, firms can enter and leave the market freely. When firms earn supernormal profit, new firms enter, the market supply rises, and the price falls. When firms make losses, some leave, supply falls and the price rises.",
        "In long-run equilibrium, the price equals the minimum point of ATC, and firms earn normal profit only. So P = AR = MR = MC = minimum ATC. Students should remember this result, because it is the main difference between perfect competition and the imperfect markets of week 9.",
      ],
      diagram: "Draw a graph with output on the horizontal axis and naira on the vertical axis. Draw a horizontal line labelled P = AR = MR = D at the market price. Draw a U-shaped ATC curve and a rising MC curve that cuts the ATC curve at its lowest point. Mark the output where MR cuts MC, and show that in the long run the price line touches the lowest point of ATC.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Under perfect competition P = AR = MR, and the demand curve facing the firm is horizontal at the market price.",
    "The firm produces where MR = MC, and MC must be rising at that output.",
    "A firm with a loss keeps producing in the short run as long as the price covers its average variable cost.",
    "Normal profit is counted as a cost, so it is not supernormal profit.",
    "In the long run under perfect competition, firms earn normal profit only, because entry and exit push the price to the lowest point of ATC.",
    "A firm that charges above the market price sells nothing, because buyers switch to identical products.",
  ],
  summary:
    "A perfectly competitive market has many buyers and sellers, identical products, free entry and exit, and perfect knowledge, so each firm is a price taker and P = AR = MR. A firm in the short run produces where MR = MC with MC rising, and it may earn supernormal profit or make a loss, continuing to produce while the price covers AVC. In the long run, free entry and exit push the price to the lowest point of ATC, so firms earn normal profit only.",
  quick: {
    intro: "Week 8 revision sheet. Perfect competition: features, revenue, and equilibrium.",
    blocks: [
      {
        heading: "1. Features",
        points: [
          "Many buyers and sellers; identical products; free entry and exit; perfect knowledge.",
          "The firm is a price taker.",
        ],
      },
      {
        heading: "2. Revenue and equilibrium",
        points: [
          "P = AR = MR = demand.",
          "Equilibrium: MR = MC, with MC rising.",
          "Keep producing in the short run while P is at least AVC.",
        ],
        warning: "Check that MC is rising at the output where MR = MC. If MC is falling there, the rule does not identify the best output.",
      },
      {
        heading: "3. Long run",
        points: [
          "Free entry and exit.",
          "Price equals the lowest point of ATC; normal profit only.",
        ],
      },
    ],
    likely: [
      { question: "Name the features of perfect competition.", answer: "Many buyers and sellers, identical products, free entry and exit, perfect knowledge." },
      { question: "What does a price taker mean?", answer: "A firm that must accept the market price and cannot influence it." },
      { question: "What is the short-run equilibrium rule for a firm?", answer: "MR = MC, with MC rising." },
      { question: "When should a loss-making firm keep producing in the short run?", answer: "When the price covers its average variable cost." },
      { question: "What is normal profit?", answer: "The minimum reward needed to keep the entrepreneur in the business, treated as a cost." },
      { question: "What happens to price in the long run under perfect competition?", answer: "It falls to the lowest point of ATC, where firms earn normal profit only." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A perfectly competitive market has", options: ["a few large sellers who set prices", "only one seller", "many buyers and sellers of identical products", "products that are all different"], answer: "C", explanation: "Perfect competition needs many buyers and sellers, each too small to affect the price, and products that are identical." },
    { number: 2, kind: "Objective", prompt: "In perfect competition, the individual firm is a", options: ["price maker", "monopolist", "price taker", "price discriminator"], answer: "C", explanation: "Each firm is too small to affect the market price, so it takes the price as given." },
    { number: 3, kind: "Objective", prompt: "If a firm in perfect competition raises its price above the market price, it will", options: ["sell more than before, because the price is now higher", "face a rising demand curve as buyers want more of its goods", "earn more profit at once because revenue per unit rises", "sell nothing, because buyers switch to identical products"], answer: "D", explanation: "Because the products are identical, buyers have no reason to pay more than the market price." },
    { number: 4, kind: "Objective", prompt: "The condition for a firm’s short-run equilibrium is", options: ["MR = AR for every output level", "MR = MC with MC rising", "MC equals the fixed cost of the firm in the short run", "AR equals total cost at the output the firm chooses"], answer: "B", explanation: "The firm is in equilibrium where MR equals MC and MC is rising." },
    { number: 5, kind: "Objective", prompt: "When a firm’s MR is higher than its MC at the current output, the firm should", options: ["increase output", "reduce output", "shut down immediately", "raise its fixed cost"], answer: "A", explanation: "Each extra unit adds more to revenue than to cost, so output should rise." },
    { number: 6, kind: "Objective", prompt: "At the output where MR = MC, the marginal cost must also be", options: ["rising", "falling", "zero", "equal to fixed cost"], answer: "A", explanation: "The equilibrium needs MC to be rising, so that the firm does not expand beyond the point where cost rises faster than revenue." },
    { number: 7, kind: "Objective", prompt: "In the short run, the shutdown point of a firm is where the price falls to", options: ["average total cost", "average variable cost", "average fixed cost", "marginal revenue"], answer: "B", explanation: "A firm that cannot cover its average variable cost loses more by producing than by shutting down." },
    { number: 8, kind: "Objective", prompt: "A firm’s price is ₦10 and its average total cost is ₦11.33. The firm is", options: ["earning supernormal profit", "earning normal profit", "making a loss but able to cover its variable cost", "making no loss because the price is above ATC"], answer: "C", explanation: "The price is below ATC, so there is a loss; the price is above AVC, so the firm still covers its variable cost." },
    { number: 9, kind: "Objective", prompt: "Supernormal profit in a perfectly competitive market in the short run attracts", options: ["fewer firms into the industry", "new firms into the industry", "the government to fix prices", "no change in the number of firms"], answer: "B", explanation: "Supernormal profit draws new firms in, which increases supply and pushes the price down." },
    { number: 10, kind: "Objective", prompt: "In the long run under perfect competition, firms earn", options: ["only supernormal profit", "losses always", "only normal profit", "no revenue"], answer: "C", explanation: "Entry and exit drive profit to normal profit in the long run." },
    { number: 11, kind: "Objective", prompt: "Normal profit is", options: ["the profit left after paying all costs, including normal profit itself", "the minimum reward needed to keep the entrepreneur in business, counted as a cost", "the highest profit a firm can ever make in any type of market", "the profit that is earned only by monopolists in their markets"], answer: "B", explanation: "Normal profit is included in cost, so it is the reward that just keeps the firm in business." },
    { number: 12, kind: "Objective", prompt: "In long-run equilibrium under perfect competition, price equals", options: ["zero", "the maximum total revenue", "the fixed cost per unit only", "the minimum average total cost"], answer: "D", explanation: "Free entry and exit push the price to the lowest point of ATC, where firms earn normal profit." },
    { number: 13, kind: "Objective", prompt: "Which of these is NOT a feature of perfect competition?", options: ["free entry and exit of firms in the market", "perfect knowledge of the prices in the market", "identical products sold by every firm in the market", "firms with a strong brand that set their own prices"], answer: "D", explanation: "A firm with a strong brand that sets its own price is a price maker, which is not the case in perfect competition." },
    { number: 14, kind: "Objective", prompt: "Perfect knowledge in a market means that", options: ["buyers and sellers know the prices and conditions in the market", "only the government knows the prices charged by firms", "firms keep secrets about their costs from their rivals", "buyers never compare the prices charged by different sellers"], answer: "A", explanation: "Perfect knowledge means all participants know the prices and conditions, so no seller can charge more than the market price." },
    { number: 15, kind: "Objective", prompt: "If a firm produces where MC is greater than MR, it should", options: ["reduce output to raise profit", "increase output to raise profit", "stay at this output always", "raise its price above the market price"], answer: "A", explanation: "The last units cost more than they earn, so output should be reduced." },
    { number: 16, kind: "Theory", prompt: "State the features of perfect competition.", answer: "There are many buyers and sellers, none large enough to affect the price. The products are identical. Firms can enter and leave the market freely. Buyers and sellers have perfect knowledge of prices and conditions. As a result, each firm is a price taker." },
    { number: 17, kind: "Theory", prompt: "Explain why a perfectly competitive firm produces the output where MR equals MC, with MC rising.", answer: "MR is the extra revenue from one more unit and MC is the extra cost of producing it. While MR is greater than MC, each extra unit adds to profit, so output should rise. Once MC is above MR, extra units reduce profit. The firm therefore stops where MR equals MC. MC must be rising, because if MC were still falling beyond that output, the next units would add to profit and the point would not be the best output." },
    { number: 18, kind: "Theory", prompt: "A firm sells 3 units at ₦10 each and its total cost for those 3 units is ₦34. Calculate its total revenue and state whether it makes a profit or a loss.", answer: "Total revenue = 3 × 10 = ₦30. Profit = 30 − 34 = −₦4, so the firm makes a loss of ₦4." },
    { number: 19, kind: "Theory", prompt: "Explain the difference between normal profit and supernormal profit.", answer: "Normal profit is the minimum reward that keeps the entrepreneur in the business, and it is counted as a cost. Supernormal profit is any profit above normal profit. Supernormal profit attracts new firms in a competitive market, while a firm earning only normal profit has no reason to attract entry." },
    { number: 20, kind: "Theory", prompt: "Explain why, in the long run under perfect competition, firms earn only normal profit.", answer: "Firms are free to enter and leave. If firms earn supernormal profit, new firms enter, supply rises and price falls. If firms make losses, some leave, supply falls and price rises. This continues until price equals the lowest point of average total cost, so firms earn normal profit only." },
  ] as PracticeQuestion[],
};
