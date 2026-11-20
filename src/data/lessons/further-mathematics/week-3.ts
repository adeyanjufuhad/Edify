import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const fmWeek3: Lesson = {
  id: "ss1-first-further-mathematics-week-3",
  week: "Week 03",
  title: "Indices and logarithms",
  subtitle: "Use the laws of indices and logarithms together, solve indicial equations up to quadratic form, change the base of a logarithm and solve logarithmic equations.",
  source: "Written by Edify for the SS1 First Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Apply the laws of indices, including fractional and negative indices.",
    "Solve indicial equations, including those that reduce to a quadratic.",
    "Convert between index form and logarithm form.",
    "Apply the laws of logarithms and the change-of-base formula.",
    "Solve logarithmic equations and reject solutions that are not allowed.",
  ],
  sections: [
    {
      heading: "1. The laws of indices (a quick review)",
      paragraphs: [
        "For any non-zero base a: a^m × a^n = a^(m + n), a^m ÷ a^n = a^(m − n), (a^m)^n = a^(mn), a⁰ = 1, a^(−n) = 1/a^n, a^(1/n) is the nth root of a, and a^(m/n) = (nth root of a)^m.",
        "Example. 32^(3/5) = (⁵√32)³ = 2³ = 8. Example. (x^(1/2) y^(−1))⁴ = x² y^(−4) = x²/y⁴. In Further Maths the same laws are used with letters and with harder powers, so practise writing every number as a power of a prime base: 4 = 2², 8 = 2³, 9 = 3², 27 = 3³, 125 = 5³.",
      ],
    },
    {
      heading: "2. Indicial equations",
      paragraphs: [
        "Method 1: write both sides with the same base and equate the indices. Example: 2^(2x + 1) = 8^(x − 1). Write 8 = 2³, so 2^(2x + 1) = 2^(3x − 3). Then 2x + 1 = 3x − 3 and x = 4.",
        "Method 2: equations that are quadratic in disguise. Spot a term like 4^x = (2^x)² or 9^x = (3^x)², substitute y for the smaller power, solve the quadratic, and then return to x. Example: 4^x − 3(2^x) − 4 = 0. Let y = 2^x, so y² − 3y − 4 = 0 and (y − 4)(y + 1) = 0. y = 4 gives 2^x = 4 and x = 2. y = −1 is rejected, because 2^x is always positive.",
        "Example with a coefficient: 3^(2x + 1) − 28(3^x) + 9 = 0. Since 3^(2x + 1) = 3 × (3^x)², let y = 3^x to get 3y² − 28y + 9 = 0, which factorises as (3y − 1)(y − 9) = 0. So y = 1/3 or y = 9, giving x = −1 or x = 2.",
      ],
    },
    {
      heading: "3. What a logarithm is",
      paragraphs: [
        "A logarithm is an index. If a^x = N, then log_a N = x, read ‘log of N to base a equals x’. So 2⁵ = 32 means log₂ 32 = 5, and 10³ = 1000 means log₁₀ 1000 = 3. The base must be positive and not 1, and we can only take the logarithm of a positive number.",
        "Useful facts: log_a a = 1, log_a 1 = 0 and log_a (a^k) = k. Example: log₃ (1/27) = log₃ 3^(−3) = −3. Logarithms to base 10 are common logarithms, usually written log without a base.",
      ],
    },
    {
      heading: "4. The laws of logarithms",
      paragraphs: [
        "Product law: log_a (xy) = log_a x + log_a y. Quotient law: log_a (x/y) = log_a x − log_a y. Power law: log_a (x^k) = k log_a x. Each one comes from a law of indices. For the product law, let log_a x = p and log_a y = q, so x = a^p and y = a^q. Then xy = a^(p + q), which means log_a (xy) = p + q.",
        "Example: log 8 + log 5 − log 4 = log (8 × 5 ÷ 4) = log 10 = 1. Example: given log 2 = 0.3010 and log 3 = 0.4771, log 12 = log (2² × 3) = 2(0.3010) + 0.4771 = 1.0791, and log 1.5 = log 3 − log 2 = 0.1761.",
      ],
      points: [
        "log_a (xy) = log_a x + log_a y",
        "log_a (x/y) = log_a x − log_a y",
        "log_a (x^k) = k log_a x",
        "log_a a = 1 and log_a 1 = 0",
      ],
    },
    {
      heading: "5. Change of base",
      paragraphs: [
        "To change a logarithm to a new base c: log_a N = log_c N ÷ log_c a. Example: log₄ 8 = log₂ 8 ÷ log₂ 4 = 3 ÷ 2 = 3/2. A special case: log_b a = 1 ÷ log_a b.",
        "Change of base also lets chains of logs collapse. log₂ 3 × log₃ 4 × log₄ 8 = (log 3/log 2) × (log 4/log 3) × (log 8/log 4) = log 8/log 2 = log₂ 8 = 3.",
      ],
    },
    {
      heading: "6. Logarithmic equations",
      paragraphs: [
        "Combine the logs into a single log, then change to index form. Example: log₂ (x + 3) = 4 gives x + 3 = 2⁴ = 16, so x = 13.",
        "Example: log₃ x + log₃ (x − 6) = 3. Combine: log₃ [x(x − 6)] = 3, so x(x − 6) = 27, x² − 6x − 27 = 0 and (x − 9)(x + 3) = 0. x = −3 must be rejected, because log₃ (−3) does not exist. So x = 9. Always check each answer in the original equation.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A logarithm is just an index: log_a N = x means a^x = N. Switch to index form when you are stuck.",
    "log (x + y) is not log x + log y. The product law is about log (xy).",
    "(log x)² is not 2 log x. Only log (x²) = 2 log x.",
    "In equations like 4^x − 3(2^x) − 4 = 0, reject any value where 2^x is negative or zero: a power of a positive base is always positive.",
    "After solving a log equation, reject any x that makes the number inside a log zero or negative.",
    "log_a 1 = 0 and log_a a = 1 for every valid base a.",
    "For change of base, the old base goes to the bottom: log_a N = log N ÷ log a.",
    "Write numbers as powers of a prime before using any law: 8 = 2³, 27 = 3³, 125 = 5³.",
  ],
  summary:
    "The laws of indices let you simplify powers and solve indicial equations by matching bases; equations such as 4^x − 3(2^x) − 4 = 0 become quadratics after the substitution y = 2^x, and negative values of y are rejected. A logarithm is an index: log_a N = x means a^x = N. The product, quotient and power laws come from the laws of indices, change of base gives log_a N = log_c N ÷ log_c a, and logarithmic equations are solved by combining logs and changing to index form, rejecting any answer that would need the log of a non-positive number.",
  quick: {
    intro: "Week 3 revision sheet. Learn the two sets of laws side by side.",
    blocks: [
      {
        heading: "1. Indices",
        points: [
          "a^m × a^n = a^(m + n); a^m ÷ a^n = a^(m − n); (a^m)^n = a^(mn).",
          "a⁰ = 1; a^(−n) = 1/a^n; a^(m/n) = (ⁿ√a)^m.",
          "Indicial equation: same base, equate indices.",
        ],
      },
      {
        heading: "2. Quadratic form",
        points: [
          "4^x = (2^x)²: let y = 2^x.",
          "3^(2x + 1) = 3(3^x)².",
          "Solve for y, then x. Reject y ≤ 0.",
        ],
        warning: "2^x can never be negative.",
      },
      {
        heading: "3. Logarithms",
        points: [
          "log_a N = x ⇔ a^x = N.",
          "log(xy) = log x + log y; log(x/y) = log x − log y; log(x^k) = k log x.",
          "Change of base: log_a N = log N ÷ log a; log_b a = 1/log_a b.",
        ],
        memory: "Logs turn multiplying into adding, just as indices do.",
      },
      {
        heading: "4. Log equations",
        points: [
          "Combine into one log, then change to index form.",
          "Reject answers that put a zero or negative number inside a log.",
        ],
      },
    ],
    likely: [
      { question: "Evaluate 32^(3/5).", answer: "(⁵√32)³ = 2³ = 8." },
      { question: "Solve 2^(2x + 1) = 8^(x − 1).", answer: "2^(2x + 1) = 2^(3x − 3), so 2x + 1 = 3x − 3 and x = 4." },
      { question: "Solve 2^(2x) − 6(2^x) + 8 = 0.", answer: "Let y = 2^x: y² − 6y + 8 = 0, y = 2 or 4, so x = 1 or 2." },
      { question: "Evaluate log₃ (1/27).", answer: "1/27 = 3^(−3), so the answer is −3." },
      { question: "Simplify log 8 + log 5 − log 4.", answer: "log (8 × 5 ÷ 4) = log 10 = 1." },
      { question: "Find log₄ 8 by changing the base.", answer: "log₂ 8 ÷ log₂ 4 = 3/2." },
      { question: "Prove that log_a (xy) = log_a x + log_a y.", answer: "Let x = a^p and y = a^q. Then xy = a^(p + q), so log_a (xy) = p + q = log_a x + log_a y." },
      { question: "Solve log₃ x + log₃ (x − 6) = 3.", answer: "x(x − 6) = 27 gives x = 9 or −3; reject −3, so x = 9." },
      { question: "Given log 2 = 0.3010 and log 3 = 0.4771, find log 18.", answer: "log 2 + 2 log 3 = 0.3010 + 0.9542 = 1.2552." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Evaluate 32^(3/5).", options: ["8", "6", "16", "4"], answer: "A", explanation: "The fifth root of 32 is 2, and 2³ = 8." },
    { number: 2, kind: "Objective", prompt: "Simplify (x^(1/2) y^(−1))⁴.", options: ["x²y⁴", "x²/y⁴", "x/y⁴", "x⁴/y²"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "Solve 3^(x − 1) = 1/81.", options: ["x = 3", "x = −4", "x = −3", "x = −5"], answer: "C", explanation: "1/81 = 3^(−4), so x − 1 = −4 and x = −3." },
    { number: 4, kind: "Objective", prompt: "Solve 2^(2x + 1) = 8^(x − 1).", options: ["x = 2", "x = −4", "x = 1", "x = 4"], answer: "D", explanation: "8^(x − 1) = 2^(3x − 3), so 2x + 1 = 3x − 3." },
    { number: 5, kind: "Objective", prompt: "Evaluate log₂ 32.", options: ["5", "6", "16", "4"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Evaluate log₃ (1/27).", options: ["3", "−3", "1/3", "−1/3"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Simplify log 8 + log 5 − log 4.", options: ["log 9", "2", "1", "log 49"], answer: "C", explanation: "log (8 × 5 ÷ 4) = log 10 = 1." },
    { number: 8, kind: "Objective", prompt: "Given log 2 = 0.3010 and log 3 = 0.4771, find log 12.", options: ["0.7781", "1.3801", "0.9542", "1.0791"], answer: "D", explanation: "log 12 = 2 log 2 + log 3 = 0.6020 + 0.4771." },
    { number: 9, kind: "Objective", prompt: "Evaluate log₄ 8.", options: ["3/2", "2", "2/3", "1/2"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Solve log₂ (x + 3) = 4.", options: ["x = 1", "x = 13", "x = 5", "x = 19"], answer: "B", explanation: "x + 3 = 2⁴ = 16." },
    { number: 11, kind: "Objective", prompt: "If log_x 64 = 3, find x.", options: ["3", "16", "4", "8"], answer: "C", explanation: "x³ = 64, so x = 4." },
    { number: 12, kind: "Objective", prompt: "Simplify log₅ 125 − log₅ 5.", options: ["log₅ 120", "25", "3", "2"], answer: "D", explanation: "3 − 1 = 2, or log₅ 25 = 2." },
    { number: 13, kind: "Objective", prompt: "Solve 4^x − 3(2^x) − 4 = 0.", options: ["x = 2", "x = 2 or x = −1", "x = −1", "x = 4"], answer: "A", explanation: "With y = 2^x, (y − 4)(y + 1) = 0. 2^x = −1 is impossible, so only x = 2." },
    { number: 14, kind: "Objective", prompt: "log_b a is equal to", options: ["log_a b", "1 ÷ log_a b", "−log_a b", "b log a"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "State the three main laws of logarithms and prove that log_a (xy) = log_a x + log_a y.", answer: "log_a (xy) = log_a x + log_a y; log_a (x/y) = log_a x − log_a y; log_a (x^k) = k log_a x. Proof: let log_a x = p and log_a y = q, so x = a^p and y = a^q. Then xy = a^p × a^q = a^(p + q), so log_a (xy) = p + q = log_a x + log_a y." },
    { number: 16, kind: "Theory", prompt: "Solve 2^(2x) − 6(2^x) + 8 = 0.", answer: "Let y = 2^x, so y² − 6y + 8 = 0 and (y − 2)(y − 4) = 0. y = 2 gives 2^x = 2 and x = 1; y = 4 gives 2^x = 4 and x = 2. So x = 1 or x = 2." },
    { number: 17, kind: "Theory", prompt: "Solve 3^(2x + 1) − 28(3^x) + 9 = 0.", answer: "3^(2x + 1) = 3(3^x)². Let y = 3^x: 3y² − 28y + 9 = 0, which factorises as (3y − 1)(y − 9) = 0. y = 1/3 gives 3^x = 3^(−1), so x = −1; y = 9 gives 3^x = 3², so x = 2." },
    { number: 18, kind: "Theory", prompt: "Solve log₃ x + log₃ (x − 6) = 3.", answer: "log₃ [x(x − 6)] = 3, so x(x − 6) = 27, x² − 6x − 27 = 0 and (x − 9)(x + 3) = 0. x = −3 is rejected because log₃ (−3) is undefined, so x = 9. Check: log₃ 9 + log₃ 3 = 2 + 1 = 3." },
    { number: 19, kind: "Theory", prompt: "Use the change-of-base formula to show that log₂ 3 × log₃ 4 × log₄ 8 = 3.", answer: "log₂ 3 × log₃ 4 × log₄ 8 = (log 3/log 2) × (log 4/log 3) × (log 8/log 4) = log 8/log 2 = log₂ 8 = 3." },
    { number: 20, kind: "Theory", prompt: "Given log 2 = 0.3010 and log 3 = 0.4771, find without tables (a) log 1.5 and (b) log 18.", answer: "(a) log 1.5 = log (3/2) = 0.4771 − 0.3010 = 0.1761. (b) log 18 = log (2 × 3²) = 0.3010 + 2(0.4771) = 1.2552." },
  ] as PracticeQuestion[],
};
