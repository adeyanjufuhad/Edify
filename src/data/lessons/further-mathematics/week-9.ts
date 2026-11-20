import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const fmWeek9: Lesson = {
  id: "ss1-first-further-mathematics-week-9",
  week: "Week 09",
  title: "Arithmetic progressions",
  subtitle: "Find the common difference, any term and the number of terms of an arithmetic progression, find unknowns from two given terms, insert arithmetic means and sum an AP.",
  source: "Written by Edify for the SS1 First Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recognise an arithmetic progression (AP) and find its common difference.",
    "Use Tₙ = a + (n − 1)d to find a term or the number of terms.",
    "Find the first term and common difference from two given terms.",
    "Find the arithmetic mean and insert arithmetic means between two numbers.",
    "Use Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l) to sum an AP and solve problems.",
  ],
  sections: [
    {
      heading: "1. What an AP is",
      paragraphs: [
        "An arithmetic progression (AP) is a sequence in which each term is found by adding the same number, the common difference d, to the term before. 3, 7, 11, 15, … is an AP with d = 4, and 10, 7, 4, 1, … is an AP with d = −3. To find d, subtract any term from the next one: d = T₂ − T₁.",
        "Three numbers x, y and z are in AP when y − x = z − y, that is 2y = x + z. Example: if x − 1, x + 3 and 3x − 1 are in AP, then 2(x + 3) = (x − 1) + (3x − 1), so 2x + 6 = 4x − 2 and x = 4.",
      ],
    },
    {
      heading: "2. The nth term",
      paragraphs: [
        "If the first term is a, the terms are a, a + d, a + 2d, …, so the nth term is Tₙ = a + (n − 1)d. Example: the 10th term of 3, 7, 11, … is 3 + 9(4) = 39. Example: with a = 8 and d = −3, Tₙ = 8 + (n − 1)(−3) = 11 − 3n.",
        "To find the number of terms, put the last term into the formula. For 5, 8, 11, …, 62: 62 = 5 + (n − 1)3, so n − 1 = 19 and n = 20.",
      ],
    },
    {
      heading: "3. Finding a and d from two terms",
      paragraphs: [
        "When two terms are given, write each with the formula and solve the two equations together. Example: the 3rd term is 11 and the 7th term is 27. Then a + 2d = 11 and a + 6d = 27. Subtracting, 4d = 16, so d = 4 and a = 3.",
        "Example: the 5th term is 23 and the 12th term is 58. a + 4d = 23 and a + 11d = 58, so 7d = 35, d = 5 and a = 3.",
      ],
    },
    {
      heading: "4. Arithmetic means",
      paragraphs: [
        "The arithmetic mean of two numbers a and b is (a + b)/2, the middle term of a three-term AP. The arithmetic mean of 6 and 20 is 13.",
        "To insert k arithmetic means between a and b, you are making an AP with k + 2 terms, so b = a + (k + 1)d. Example: insert four means between 3 and 28. Then 28 = 3 + 5d, so d = 5 and the means are 8, 13, 18 and 23.",
      ],
    },
    {
      heading: "5. The sum of an AP",
      paragraphs: [
        "The sum of the first n terms is Sₙ = n/2 [2a + (n − 1)d]. If the last term l is known, use Sₙ = n/2 (a + l). Both come from writing the series forwards and backwards and adding: each pair of terms adds to a + l, and there are n pairs, so 2Sₙ = n(a + l).",
        "Example: the sum of the first 10 terms of 2, 5, 8, … is 10/2 [4 + 9(3)] = 5 × 31 = 155. Example: 1 + 2 + … + 20 = 20/2 (1 + 20) = 210. Example: 4 + 9 + 14 + … + 99 has n = 20 terms, so the sum is 20/2 (4 + 99) = 1030.",
        "Example: how many terms of 3, 7, 11, … add up to 210? n/2 [6 + 4(n − 1)] = 210, so n(2n + 1) = 210, 2n² + n − 210 = 0 and (2n + 21)(n − 10) = 0. n must be a positive whole number, so n = 10.",
      ],
      points: [
        "Tₙ = a + (n − 1)d",
        "Sₙ = n/2 [2a + (n − 1)d]",
        "Sₙ = n/2 (a + l)",
        "Arithmetic mean of a and b = (a + b)/2",
      ],
    },
    {
      heading: "6. Everyday problems",
      paragraphs: [
        "Steady increases form an AP. A worker earns ₦50,000 a month and gets a ₦5,000 raise every year. In the 6th year the monthly salary is 50,000 + 5(5,000) = ₦75,000. A student saves ₦200 in the first week and ₦50 more each week after that. In week 12 she saves 200 + 11(50) = ₦750, and over the 12 weeks she saves 12/2 (200 + 750) = ₦5,700.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The nth term uses (n − 1)d, not nd. The first term has no d added.",
    "d can be negative: in 10, 7, 4, …, d = −3.",
    "To count terms, solve a + (n − 1)d = last term. Do not just divide the last term by d.",
    "With two given terms, subtract the equations to find d first.",
    "Inserting k means between a and b gives k + 2 terms, so b = a + (k + 1)d.",
    "When a quadratic in n gives a negative or fractional root, reject it: the number of terms is a positive whole number.",
    "Use Sₙ = n/2 (a + l) whenever the last term is known; it is quicker.",
  ],
  summary:
    "An arithmetic progression adds a fixed common difference d to each term. Its nth term is Tₙ = a + (n − 1)d, which also finds the number of terms, and two given terms give two equations for a and d. The arithmetic mean of a and b is (a + b)/2, and inserting k means between a and b uses b = a + (k + 1)d. The sum of n terms is Sₙ = n/2 [2a + (n − 1)d] or n/2 (a + l). APs model steady increases such as yearly salary raises and weekly savings.",
  quick: {
    intro: "Week 9 revision sheet. Two formulas do almost everything.",
    blocks: [
      {
        heading: "1. Terms",
        points: [
          "Tₙ = a + (n − 1)d; d = T₂ − T₁.",
          "10th term of 3, 7, 11, … = 39.",
          "Number of terms in 5, 8, …, 62 = 20.",
        ],
        warning: "It is (n − 1)d, not nd.",
      },
      {
        heading: "2. Unknowns and means",
        points: [
          "T₃ = 11, T₇ = 27 ⇒ d = 4, a = 3.",
          "x, y, z in AP ⇔ 2y = x + z.",
          "Insert 4 means between 3 and 28: 8, 13, 18, 23.",
        ],
      },
      {
        heading: "3. Sums",
        points: [
          "Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l).",
          "1 + 2 + … + 20 = 210.",
          "4 + 9 + … + 99 = 1030.",
        ],
        memory: "Average of first and last, times the number of terms.",
      },
    ],
    likely: [
      { question: "Find the 10th term of 3, 7, 11, … .", answer: "3 + 9(4) = 39." },
      { question: "How many terms are in 5, 8, 11, …, 62?", answer: "62 = 5 + 3(n − 1), so n = 20." },
      { question: "The 3rd term of an AP is 11 and the 7th is 27. Find a and d.", answer: "d = 4 and a = 3." },
      { question: "If x − 1, x + 3 and 3x − 1 are in AP, find x.", answer: "2(x + 3) = 4x − 2, so x = 4." },
      { question: "Find the sum of the first 10 terms of 2, 5, 8, … .", answer: "155." },
      { question: "Insert four arithmetic means between 3 and 28.", answer: "d = 5: 8, 13, 18, 23." },
      { question: "How many terms of 3, 7, 11, … must be added to give 210?", answer: "n(2n + 1) = 210, so n = 10." },
      { question: "Find the sum of all multiples of 3 between 1 and 100.", answer: "33 terms from 3 to 99: 33/2 × 102 = 1683." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Find the common difference of the AP 7, 4, 1, −2, … .", options: ["−3", "3", "−2", "4"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Find the 10th term of the AP 3, 7, 11, … .", options: ["43", "39", "40", "35"], answer: "B", explanation: "3 + 9 × 4 = 39." },
    { number: 3, kind: "Objective", prompt: "How many terms are in the AP 5, 8, 11, …, 62?", options: ["19", "21", "20", "18"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Find the sum of the first 10 terms of the AP 2, 5, 8, … .", options: ["145", "160", "150", "155"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Find the arithmetic mean of 6 and 20.", options: ["13", "14", "7", "26"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "The 3rd term of an AP is 11 and the 7th term is 27. Find the common difference.", options: ["2", "4", "3", "16"], answer: "B", explanation: "4d = 27 − 11 = 16." },
    { number: 7, kind: "Objective", prompt: "The 3rd term of an AP is 11 and the 7th term is 27. Find the first term.", options: ["7", "4", "3", "11"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Find the sum of the first 20 positive integers.", options: ["200", "400", "420", "210"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "If x − 1, x + 3 and 3x − 1 are consecutive terms of an AP, find x.", options: ["4", "2", "3", "5"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Find the sum of the AP 4 + 9 + 14 + … + 99.", options: ["1003", "1030", "2060", "1000"], answer: "B", explanation: "There are 20 terms, so the sum is 20/2 × (4 + 99) = 1030." },
    { number: 11, kind: "Objective", prompt: "Which of these is an arithmetic progression?", options: ["2, 4, 8, 16", "1, 4, 9, 16", "10, 7, 4, 1", "1, 1, 2, 3"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "A worker’s monthly salary starts at ₦50,000 and rises by ₦5,000 each year. What is the monthly salary in the 6th year?", options: ["₦80,000", "₦70,000", "₦55,000", "₦75,000"], answer: "D", explanation: "50,000 + 5 × 5,000 = 75,000." },
    { number: 13, kind: "Objective", prompt: "An AP has first term 8 and common difference −3. Find its nth term.", options: ["11 − 3n", "8 − 3n", "5 + 3n", "3n − 11"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "The nth term of an AP is 4n − 1. Find the 15th term.", options: ["61", "59", "55", "60"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Show that the nth term of an AP with first term a and common difference d is a + (n − 1)d, and that the sum of the first n terms is n/2 [2a + (n − 1)d].", answer: "The terms are a, a + d, a + 2d, …, so the nth term has (n − 1) differences added: Tₙ = a + (n − 1)d. Write Sₙ = a + (a + d) + … + l and, in reverse, Sₙ = l + (l − d) + … + a. Adding the two lines term by term, each pair adds to a + l and there are n pairs, so 2Sₙ = n(a + l) and Sₙ = n/2 (a + l). Since l = a + (n − 1)d, Sₙ = n/2 [2a + (n − 1)d]." },
    { number: 16, kind: "Theory", prompt: "The 5th term of an AP is 23 and the 12th term is 58. Find the first term, the common difference and the sum of the first 20 terms.", answer: "a + 4d = 23 and a + 11d = 58. Subtracting, 7d = 35, so d = 5 and a = 3. S₂₀ = 20/2 [2(3) + 19(5)] = 10 × 101 = 1010." },
    { number: 17, kind: "Theory", prompt: "Insert four arithmetic means between 3 and 28.", answer: "The AP has six terms, so 28 = 3 + 5d and d = 5. The means are 8, 13, 18 and 23." },
    { number: 18, kind: "Theory", prompt: "How many terms of the AP 3, 7, 11, … must be taken for the sum to be 210?", answer: "n/2 [6 + 4(n − 1)] = 210, so n(2n + 1) = 210 and 2n² + n − 210 = 0. This factorises as (2n + 21)(n − 10) = 0. n = −21/2 is rejected, so n = 10. Check: S₁₀ = 5(6 + 36) = 210." },
    { number: 19, kind: "Theory", prompt: "A student saves ₦200 in the first week and ₦50 more each week than the week before. How much does she save in the 12th week, and how much altogether in 12 weeks?", answer: "a = 200 and d = 50. T₁₂ = 200 + 11(50) = ₦750. S₁₂ = 12/2 (200 + 750) = 6 × 950 = ₦5,700." },
    { number: 20, kind: "Theory", prompt: "Find the sum of all the multiples of 3 between 1 and 100.", answer: "The multiples are 3, 6, …, 99, an AP with a = 3 and d = 3. 99 = 3 + 3(n − 1) gives n = 33. The sum is 33/2 (3 + 99) = 33 × 51 = 1683." },
  ] as PracticeQuestion[],
};
