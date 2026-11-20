import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const fmWeek8: Lesson = {
  id: "ss1-first-further-mathematics-week-8",
  week: "Week 08",
  title: "Sequences and series",
  subtitle: "Find terms from a general formula, find the formula for the nth term of a pattern, use recurrence relations, and write and add series in sigma notation.",
  source: "Written by Edify for the SS1 First Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a sequence, a term, a finite and an infinite sequence, and a series.",
    "Find any term of a sequence from its nth-term formula.",
    "Find the nth-term formula of a simple pattern.",
    "Generate terms from a recurrence relation.",
    "Write a series in sigma notation and find its sum.",
  ],
  sections: [
    {
      heading: "1. Sequences",
      paragraphs: [
        "A sequence is a list of numbers in a definite order that follows a rule: 2, 5, 8, 11, … is a sequence. Each number is a term. We write T₁ for the first term, T₂ for the second and Tₙ for the nth (general) term.",
        "A finite sequence stops, such as 1, 3, 5, …, 99. An infinite sequence goes on for ever, such as 1, 1/2, 1/4, 1/8, … . A sequence can increase, decrease or alternate in sign: 2, −4, 6, −8, … alternates.",
      ],
    },
    {
      heading: "2. Finding terms from the nth term",
      paragraphs: [
        "If the rule for the nth term is given, substitute the term number for n. If Tₙ = 3n + 2, then T₁ = 5, T₂ = 8 and T₅ = 17. If Tₙ = n² − 1, then T₄ = 15. If Tₙ = (−1)ⁿ × 2n, then T₃ = (−1)³ × 6 = −6, because an odd power of −1 is −1.",
        "To find which term has a given value, set Tₙ equal to the value and solve for n. If Tₙ = 5n − 3 and Tₙ = 47, then 5n = 50 and n = 10, so 47 is the 10th term. If n does not come out as a positive whole number, the value is not a term of the sequence.",
      ],
    },
    {
      heading: "3. Finding the nth term of a pattern",
      paragraphs: [
        "If the terms go up by the same amount each time (a constant difference d), the nth term is dn + c. For 4, 7, 10, 13, … the difference is 3, so Tₙ = 3n + c. Put n = 1: 3 + c = 4, so c = 1 and Tₙ = 3n + 1.",
        "Recognise other common patterns. Square numbers 1, 4, 9, 16, … have Tₙ = n². For 2, 5, 10, 17, … the differences are 3, 5, 7, 9, so the next term is 26, and in fact Tₙ = n² + 1. For 1/2, 2/3, 3/4, 4/5, …, Tₙ = n/(n + 1). For 1, 3, 7, 15, 31, …, Tₙ = 2ⁿ − 1.",
      ],
    },
    {
      heading: "4. Recurrence relations",
      paragraphs: [
        "A recurrence relation gives each term from the one before it, together with a starting value. Example: u₁ = 3 and u_(n + 1) = 2uₙ − 1. Then u₂ = 2(3) − 1 = 5, u₃ = 2(5) − 1 = 9 and u₄ = 17. Example: u₁ = 2 and u_(n + 1) = 3uₙ − 2 gives 2, 4, 10, 28, … .",
      ],
    },
    {
      heading: "5. Series and sigma notation",
      paragraphs: [
        "A series is the sum of the terms of a sequence: 3 + 5 + 7 + 9 is a series. The Greek capital letter Σ (sigma) means ‘add up’. Σ from r = 1 to 4 of (2r + 1) means put r = 1, 2, 3 and 4 into 2r + 1 and add: 3 + 5 + 7 + 9 = 24.",
        "To write a series in sigma notation, find the general term and the first and last values of r. 2 + 4 + 6 + … + 20 has general term 2r, from r = 1 to r = 10, so it is Σ from r = 1 to 10 of 2r. Example: Σ from r = 1 to 5 of (r² + 1) = (1 + 4 + 9 + 16 + 25) + 5 = 60. Example: the sum of the first five terms of Tₙ = n² is 1 + 4 + 9 + 16 + 25 = 55.",
        "Two special kinds of sequence, arithmetic and geometric progressions, have simple formulas for their terms and sums. They are the topics of the next two weeks.",
      ],
      points: [
        "Sequence: an ordered list of terms",
        "Series: the sum of the terms",
        "Σ from r = 1 to n of Tᵣ = T₁ + T₂ + … + Tₙ",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A sequence is a list; a series is a sum. Do not mix up the two words.",
    "To find which term has a value, solve Tₙ = value. If n is not a positive whole number, the value is not a term.",
    "(−1)ⁿ is +1 for even n and −1 for odd n. It makes a sequence alternate in sign.",
    "For a constant difference d, the nth term starts with dn. Then fix the constant using the first term.",
    "In a recurrence relation, each new term uses the previous one. Work in order and do not skip terms.",
    "In sigma notation, check the first and last values of r by substituting them into the general term.",
    "Σ (r² + 1) from 1 to 5 adds 1 five times, so the extra is 5, not 1.",
  ],
  summary:
    "A sequence is an ordered list of terms following a rule, and a series is the sum of its terms. Substitute n into the nth-term formula to find a term, and solve Tₙ = value to find a term’s position. A constant difference d gives Tₙ = dn + c; other common patterns are n², n² + 1, n/(n + 1) and 2ⁿ − 1. A recurrence relation builds each term from the previous one. Sigma notation writes a series compactly: Σ from r = 1 to n of Tᵣ means T₁ + T₂ + … + Tₙ.",
  quick: {
    intro: "Week 8 revision sheet. Substitute for n, solve for n, and read sigma notation carefully.",
    blocks: [
      {
        heading: "1. Terms",
        points: [
          "Tₙ = 3n + 2: T₅ = 17.",
          "Tₙ = 5n − 3 = 47 ⇒ n = 10, the 10th term.",
          "(−1)ⁿ alternates the sign.",
        ],
      },
      {
        heading: "2. Patterns",
        points: [
          "4, 7, 10, 13, … ⇒ 3n + 1.",
          "1, 4, 9, 16, … ⇒ n². 2, 5, 10, 17, … ⇒ n² + 1.",
          "1/2, 2/3, 3/4, … ⇒ n/(n + 1).",
        ],
        memory: "Constant difference d: start with dn, then adjust.",
      },
      {
        heading: "3. Recurrence and sigma",
        points: [
          "u₁ = 3, u_(n + 1) = 2uₙ − 1 ⇒ 3, 5, 9, 17.",
          "Σ from r = 1 to 4 of (2r + 1) = 24.",
          "2 + 4 + … + 20 = Σ from r = 1 to 10 of 2r.",
        ],
      },
    ],
    likely: [
      { question: "Find the 5th term of Tₙ = 3n + 2.", answer: "17." },
      { question: "Find the nth term of 4, 7, 10, 13, … .", answer: "3n + 1." },
      { question: "Which term of Tₙ = 5n − 3 is 47?", answer: "The 10th term." },
      { question: "Find the next term of 2, 5, 10, 17, … .", answer: "26 (the differences are 3, 5, 7, 9)." },
      { question: "u₁ = 3 and u_(n + 1) = 2uₙ − 1. Find u₃.", answer: "u₂ = 5, so u₃ = 9." },
      { question: "Evaluate Σ from r = 1 to 4 of (2r + 1).", answer: "3 + 5 + 7 + 9 = 24." },
      { question: "Write 2 + 4 + 6 + … + 20 in sigma notation.", answer: "Σ from r = 1 to 10 of 2r." },
      { question: "What is the difference between a sequence and a series?", answer: "A sequence is a list of terms; a series is their sum." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The nth term of a sequence is Tₙ = 3n + 2. Find T₅.", options: ["17", "15", "13", "20"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "If Tₙ = n² − 1, find T₄.", options: ["16", "15", "9", "7"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "Find the next term of 2, 5, 10, 17, … .", options: ["24", "25", "26", "27"], answer: "C", explanation: "The differences are 3, 5, 7, so the next difference is 9: 17 + 9 = 26." },
    { number: 4, kind: "Objective", prompt: "Find the nth term of 4, 7, 10, 13, … .", options: ["4n + 3", "n + 3", "3n + 4", "3n + 1"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Find the nth term of 1, 4, 9, 16, … .", options: ["n²", "2n − 1", "3n − 2", "n² + 1"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "If Tₙ = (−1)ⁿ × 2n, find T₃.", options: ["6", "−6", "−8", "8"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Evaluate Σ from r = 1 to 4 of (2r + 1).", options: ["20", "25", "24", "16"], answer: "C", explanation: "3 + 5 + 7 + 9 = 24." },
    { number: 8, kind: "Objective", prompt: "Which term of the sequence Tₙ = 5n − 3 is 47?", options: ["9th", "11th", "50th", "10th"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Find the nth term of 1/2, 2/3, 3/4, 4/5, … .", options: ["n/(n + 1)", "(n + 1)/n", "n/(n + 2)", "1/(n + 1)"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "A sequence is defined by u₁ = 3 and u_(n + 1) = 2uₙ − 1. Find u₃.", options: ["7", "9", "17", "5"], answer: "B", explanation: "u₂ = 5 and u₃ = 2(5) − 1 = 9." },
    { number: 11, kind: "Objective", prompt: "The sequence 1, 3, 5, …, 99 is", options: ["infinite", "constant", "finite", "alternating"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Find the sum of the first five terms of the sequence Tₙ = n².", options: ["25", "50", "30", "55"], answer: "D", explanation: "1 + 4 + 9 + 16 + 25 = 55." },
    { number: 13, kind: "Objective", prompt: "If Tₙ = 2ⁿ − 1, find T₆.", options: ["63", "64", "31", "11"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Which of these is 2 + 4 + 6 + … + 20 in sigma notation?", options: ["Σ from r = 1 to 20 of r", "Σ from r = 1 to 10 of 2r", "Σ from r = 2 to 20 of 2r", "Σ from r = 1 to 10 of (r + 2)"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Explain the meaning of (a) a sequence, (b) a series, (c) the nth term and (d) a finite and an infinite sequence, giving an example of each.", answer: "(a) A sequence is an ordered list of numbers following a rule, e.g. 2, 5, 8, 11, … . (b) A series is the sum of the terms of a sequence, e.g. 2 + 5 + 8 + 11. (c) The nth term Tₙ is a formula that gives any term from its position, e.g. Tₙ = 3n − 1. (d) A finite sequence stops, e.g. 1, 3, 5, …, 99; an infinite sequence goes on for ever, e.g. 1, 2, 3, 4, … ." },
    { number: 16, kind: "Theory", prompt: "The nth term of a sequence is Tₙ = 2n² − n. Find the first four terms and the 10th term.", answer: "T₁ = 2 − 1 = 1, T₂ = 8 − 2 = 6, T₃ = 18 − 3 = 15, T₄ = 32 − 4 = 28. T₁₀ = 200 − 10 = 190." },
    { number: 17, kind: "Theory", prompt: "For the sequence 5, 9, 13, 17, …, find (a) the nth term, (b) the 20th term and (c) which term is 101.", answer: "(a) The difference is 4, so Tₙ = 4n + c; T₁ = 5 gives c = 1, so Tₙ = 4n + 1. (b) T₂₀ = 81. (c) 4n + 1 = 101 gives n = 25, so 101 is the 25th term." },
    { number: 18, kind: "Theory", prompt: "Evaluate Σ from r = 1 to 5 of (r² + 1).", answer: "(1 + 1) + (4 + 1) + (9 + 1) + (16 + 1) + (25 + 1) = 2 + 5 + 10 + 17 + 26 = 60." },
    { number: 19, kind: "Theory", prompt: "A sequence is defined by u₁ = 2 and u_(n + 1) = 3uₙ − 2. Find u₂, u₃ and u₄.", answer: "u₂ = 3(2) − 2 = 4, u₃ = 3(4) − 2 = 10 and u₄ = 3(10) − 2 = 28." },
    { number: 20, kind: "Theory", prompt: "The nth term of a sequence is Tₙ = 7 − 2n. Show that the sequence is decreasing, and find its first negative term.", answer: "T_(n + 1) − Tₙ = (7 − 2n − 2) − (7 − 2n) = −2, so each term is 2 less than the one before, and the sequence decreases. Tₙ < 0 when 7 − 2n < 0, that is n > 3.5, so the first negative term is T₄ = 7 − 8 = −1." },
  ] as PracticeQuestion[],
};
