import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const fmWeeks1112: Lesson = {
  id: "ss1-first-further-mathematics-weeks-11-12",
  week: "Weeks 11–12",
  title: "Revision & examination",
  subtitle: "Revise every First Term topic, from sets to geometric progressions, then practise with a 30-question exam-style paper.",
  source: "Written by Edify for the SS1 First Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the key facts and formulas for every topic of the term.",
    "Choose the right method quickly for each type of question.",
    "Avoid the common mistakes that cost marks in each topic.",
    "Answer a full set of objective and theory questions under exam conditions.",
  ],
  sections: [
    {
      heading: "1. Sets (Weeks 1–2)",
      paragraphs: [
        "A set of n elements has 2ⁿ subsets and 2ⁿ − 1 proper subsets. A ∪ B is in either set, A ∩ B is in both, A′ is outside A, and A − B = A ∩ B′. De Morgan: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′. Count with n(A ∪ B) = n(A) + n(B) − n(A ∩ B), and fill three-set Venn diagrams from the centre outwards.",
      ],
    },
    {
      heading: "2. Indices, logarithms and surds (Weeks 3–4)",
      paragraphs: [
        "Indices: add to multiply, subtract to divide, multiply for a power of a power; a⁰ = 1, a^(−n) = 1/a^n, a^(m/n) = (ⁿ√a)^m. For 4^x or 9^x terms, substitute y = 2^x or 3^x and reject non-positive y. Logarithms: log_a N = x means a^x = N; log(xy) = log x + log y, log(x/y) = log x − log y, log(x^k) = k log x; change of base log_a N = log N/log a. Reject solutions that need the log of a non-positive number.",
        "Surds: simplify by taking out square factors, add only like surds, and rationalise with √a or with the conjugate: (a + √b)(a − √b) = a² − b.",
      ],
    },
    {
      heading: "3. Inequalities, binary operations and functions (Weeks 5–7)",
      paragraphs: [
        "Inequalities: multiplying or dividing by a negative reverses the sign. Strict signs use open circles and broken lines; ≤ and ≥ use filled circles and solid lines. Test a point to find the wanted side.",
        "Binary operations: substitute in order; find the identity from a * e = a, then the inverse from a * y = e. One counterexample disproves commutativity or associativity. In a table, the identity’s row copies the headings.",
        "Functions: f∘g(x) = f(g(x)), so apply g first. For an inverse, make x the subject of y = f(x); only one-to-one functions have inverses.",
      ],
    },
    {
      heading: "4. Sequences, APs and GPs (Weeks 8–10)",
      paragraphs: [
        "Sequences: substitute n into Tₙ, or solve Tₙ = value to find a position. Σ adds the terms.",
        "AP: Tₙ = a + (n − 1)d, Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l); x, y, z in AP means 2y = x + z. GP: Tₙ = arⁿ⁻¹, Sₙ = a(rⁿ − 1)/(r − 1), S∞ = a/(1 − r) for −1 < r < 1; x, y, z in GP means y² = xz. Growth and depreciation use the ratio 1 ± rate.",
      ],
    },
    {
      heading: "5. Exam technique",
      paragraphs: [
        "Read every question twice and underline what is asked: a subset or a proper subset, a sum or a term, wanted or unwanted region. In objective questions, work the answer out before looking at the options, then check that your answer is one of them. In theory questions, show every step: the formula, the substitution and the answer with any units such as ₦. Check answers by substituting back, especially for logarithmic equations, inverses and inequalities.",
      ],
      points: [
        "Underline the key words of the question",
        "Work it out before reading the options",
        "Write the formula, substitute, then simplify",
        "Check by substituting your answer back",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Subsets 2ⁿ, proper subsets 2ⁿ − 1. Check which one the question wants.",
    "Reject values like 2^x = −1 and solutions that put a negative number inside a log.",
    "√a + √b ≠ √(a + b), and (a + √b)² has a middle term 2a√b.",
    "Dividing an inequality by a negative number reverses the sign.",
    "f∘g means do g first. f⁻¹ is the inverse function, not 1/f.",
    "AP terms use (n − 1)d and GP terms use rⁿ⁻¹, never nd or rⁿ.",
    "The sum to infinity exists only when −1 < r < 1.",
    "Depreciation multiplies by (1 − rate) each year; it does not subtract the same amount each year.",
  ],
  summary:
    "First Term Further Mathematics covers sets and Venn diagrams; indices, logarithms and surds; linear inequalities in one and two variables; binary operations with identity and inverse elements; functions, composites and inverses; and sequences, arithmetic progressions and geometric progressions. Learn each topic’s key formulas and its typical traps, show every step in theory answers, and check answers by substituting back.",
  quick: {
    intro: "Weeks 11–12 revision sheet. One block per topic: read it the night before the exam.",
    blocks: [
      {
        heading: "1. Sets",
        points: [
          "2ⁿ subsets; 2ⁿ − 1 proper subsets.",
          "n(A ∪ B) = n(A) + n(B) − n(A ∩ B).",
          "(A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.",
        ],
      },
      {
        heading: "2. Indices, logs and surds",
        points: [
          "y = 2^x turns 4^x − 3(2^x) − 4 = 0 into a quadratic.",
          "log(xy) = log x + log y; log_a N = log N/log a.",
          "Rationalise with the conjugate: (a + √b)(a − √b) = a² − b.",
        ],
      },
      {
        heading: "3. Inequalities, operations, functions",
        points: [
          "Negative multiplier: reverse the sign.",
          "Identity from a * e = a; inverse from a * y = e.",
          "f∘g(x) = f(g(x)); inverse: make x the subject.",
        ],
      },
      {
        heading: "4. Progressions",
        points: [
          "AP: Tₙ = a + (n − 1)d; Sₙ = n/2 (a + l).",
          "GP: Tₙ = arⁿ⁻¹; Sₙ = a(rⁿ − 1)/(r − 1); S∞ = a/(1 − r).",
          "AP: 2y = x + z. GP: y² = xz.",
        ],
        memory: "AP adds, GP multiplies.",
      },
    ],
    likely: [
      { question: "How many subsets has a set of 5 elements?", answer: "2⁵ = 32." },
      { question: "Solve 2^(2x + 1) − 9(2^x) + 4 = 0.", answer: "Let y = 2^x: 2y² − 9y + 4 = 0, y = 1/2 or 4, so x = −1 or 2." },
      { question: "Evaluate log₉ 27.", answer: "log₃ 27 ÷ log₃ 9 = 3/2." },
      { question: "Rationalise 4/(√5 + 1).", answer: "4(√5 − 1)/4 = √5 − 1." },
      { question: "Solve 3(x − 2) < 5x + 4 ≤ 2x + 13.", answer: "x > −5 and x ≤ 3, so −5 < x ≤ 3." },
      { question: "a * b = a + b − 4. Find the identity and the inverse of a.", answer: "e = 4; the inverse of a is 8 − a." },
      { question: "If f(x) = 5x − 4, find f⁻¹(x).", answer: "(x + 4)/5." },
      { question: "Find the 9th term of the AP 20, 17, 14, … .", answer: "20 + 8(−3) = −4." },
      { question: "Find the sum to infinity of 6 + 2 + 2/3 + … .", answer: "6/(1 − 1/3) = 9." },
      { question: "The 1st, 3rd and 7th terms of an AP with first term 6 and d ≠ 0 form a GP. Find d.", answer: "(6 + 2d)² = 6(6 + 6d) gives d = 3; the GP is 6, 12, 24." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A = {a, e, i, o, u} and B = {a, b, c, d, e}. Find n(A ∪ B).", options: ["8", "10", "2", "7"], answer: "A", explanation: "A ∪ B = {a, b, c, d, e, i, o, u}." },
    { number: 2, kind: "Objective", prompt: "How many subsets has a set with 5 elements?", options: ["25", "32", "10", "31"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "If n(A) = 20, n(B) = 17 and n(A ∪ B) = 30, find n(A ∩ B).", options: ["13", "37", "7", "3"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Evaluate log₂ 0.125.", options: ["3", "1/8", "−1/3", "−3"], answer: "D", explanation: "0.125 = 1/8 = 2^(−3)." },
    { number: 5, kind: "Objective", prompt: "Solve 5^(2x − 1) = 125.", options: ["x = 2", "x = 3", "x = 1", "x = 5/2"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Evaluate log₃ 81 + log₂ 16.", options: ["6", "8", "4", "16"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Simplify √48 − √12.", options: ["6", "√36", "2√3", "6√3"], answer: "C", explanation: "4√3 − 2√3 = 2√3." },
    { number: 8, kind: "Objective", prompt: "Rationalise 4/(√5 + 1).", options: ["√5 + 1", "(√5 − 1)/4", "4(√5 + 1)", "√5 − 1"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Solve 7 − 3x > 1.", options: ["x < 2", "x > 2", "x < −2", "x > −2"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Find the integer values of x for which −1 ≤ x − 2 < 2.", options: ["{1, 2, 3, 4}", "{1, 2, 3}", "{2, 3}", "{0, 1, 2, 3}"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "A binary operation is defined by a * b = ab − a. Find 4 * 3.", options: ["12", "9", "8", "1"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "A binary operation on the real numbers is defined by a * b = a + b + 2. Find the identity element.", options: ["0", "2", "1", "−2"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "If f(x) = x² − 2x, find f(−1).", options: ["3", "−1", "1", "−3"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "If f(x) = 5x − 4, find f⁻¹(x).", options: ["(x − 4)/5", "(x + 4)/5", "5x + 4", "1/(5x − 4)"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "The nth term of a sequence is 4n − 3. Find the 12th term.", options: ["49", "48", "45", "41"], answer: "C" },
    { number: 16, kind: "Objective", prompt: "Find the 9th term of the AP 20, 17, 14, … .", options: ["−1", "4", "−7", "−4"], answer: "D", explanation: "20 + 8(−3) = −4." },
    { number: 17, kind: "Objective", prompt: "Find the sum of the first 12 terms of the AP with first term 1 and common difference 2.", options: ["144", "132", "156", "24"], answer: "A", explanation: "12/2 [2 + 11(2)] = 6 × 24 = 144." },
    { number: 18, kind: "Objective", prompt: "Find the 7th term of the GP 5, 10, 20, … .", options: ["640", "320", "160", "70"], answer: "B" },
    { number: 19, kind: "Objective", prompt: "Find the sum to infinity of 6 + 2 + 2/3 + … .", options: ["8", "12", "9", "18"], answer: "C" },
    { number: 20, kind: "Objective", prompt: "Under multiplication modulo 7 on {1, 2, 3, 4, 5, 6}, find the inverse of 3.", options: ["3", "4", "6", "5"], answer: "D", explanation: "3 × 5 = 15 ≡ 1 (mod 7)." },
    { number: 21, kind: "Objective", prompt: "If f(x) = 2x and g(x) = x − 3, find g∘f(4).", options: ["5", "2", "8", "1"], answer: "A", explanation: "f(4) = 8, then g(8) = 5." },
    { number: 22, kind: "Objective", prompt: "(A ∩ B)′ is equal to", options: ["A′ ∩ B′", "A′ ∪ B′", "A ∪ B", "A ∩ B′"], answer: "B" },
    { number: 23, kind: "Objective", prompt: "Evaluate log₉ 27.", options: ["3", "2/3", "3/2", "1/3"], answer: "C" },
    { number: 24, kind: "Objective", prompt: "The third term of a GP is 18 and the common ratio is 3. Find the first term.", options: ["6", "54", "1", "2"], answer: "D", explanation: "a × 3² = 18, so a = 2." },
    { number: 25, kind: "Theory", prompt: "ξ = {1, 2, 3, …, 15}, P = {prime numbers} and Q = {odd numbers}. List P ∩ Q and P′ ∩ Q, and find n(P ∪ Q).", answer: "P = {2, 3, 5, 7, 11, 13} and Q = {1, 3, 5, 7, 9, 11, 13, 15}. P ∩ Q = {3, 5, 7, 11, 13}. P′ ∩ Q = {1, 9, 15}. P ∪ Q = {1, 2, 3, 5, 7, 9, 11, 13, 15}, so n(P ∪ Q) = 9." },
    { number: 26, kind: "Theory", prompt: "Solve 2^(2x + 1) − 9(2^x) + 4 = 0.", answer: "2^(2x + 1) = 2(2^x)². Let y = 2^x: 2y² − 9y + 4 = 0, which factorises as (2y − 1)(y − 4) = 0. y = 1/2 gives 2^x = 2^(−1), so x = −1; y = 4 gives x = 2." },
    { number: 27, kind: "Theory", prompt: "Simplify (√3 + 1)/(√3 − 1) − (√3 − 1)/(√3 + 1).", answer: "(√3 + 1)/(√3 − 1) = (√3 + 1)²/(3 − 1) = (4 + 2√3)/2 = 2 + √3. Similarly (√3 − 1)/(√3 + 1) = (4 − 2√3)/2 = 2 − √3. The difference is (2 + √3) − (2 − √3) = 2√3." },
    { number: 28, kind: "Theory", prompt: "A binary operation on the real numbers is defined by a * b = a + b − 4. (a) Show that * is commutative and associative. (b) Find the identity element and the inverse of a. (c) Solve x * 3 = 10.", answer: "(a) b * a = b + a − 4 = a * b, so * is commutative. (a * b) * c = (a + b − 4) + c − 4 = a + b + c − 8 = a + (b + c − 4) − 4 = a * (b * c), so * is associative. (b) a + e − 4 = a gives e = 4; a + y − 4 = 4 gives the inverse y = 8 − a. (c) x + 3 − 4 = 10, so x = 11." },
    { number: 29, kind: "Theory", prompt: "Solve 3(x − 2) < 5x + 4 ≤ 2x + 13, and state how many integers satisfy it.", answer: "From 3(x − 2) < 5x + 4: 3x − 6 < 5x + 4, so −10 < 2x and x > −5. From 5x + 4 ≤ 2x + 13: 3x ≤ 9, so x ≤ 3. Together −5 < x ≤ 3. The integers are −4, −3, −2, −1, 0, 1, 2 and 3: eight integers." },
    { number: 30, kind: "Theory", prompt: "The first, third and seventh terms of an AP with first term 6 and non-zero common difference form a GP. Find the common difference and the common ratio of the GP.", answer: "The terms are 6, 6 + 2d and 6 + 6d. For a GP, (6 + 2d)² = 6(6 + 6d), so 36 + 24d + 4d² = 36 + 36d and 4d² − 12d = 0, giving 4d(d − 3) = 0. Since d ≠ 0, d = 3. The terms are 6, 12 and 24, so the common ratio is 2." },
  ] as PracticeQuestion[],
};
