import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const fmWeek10: Lesson = {
  id: "ss1-first-further-mathematics-week-10",
  week: "Week 10",
  title: "Geometric progressions",
  subtitle: "Find the common ratio, any term and the sum of a geometric progression, insert geometric means, find the sum to infinity, and apply GPs to growth and depreciation.",
  source: "Written by Edify for the SS1 First Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recognise a geometric progression (GP) and find its common ratio.",
    "Use Tₙ = arⁿ⁻¹ to find a term, the position of a term, or the first term and ratio.",
    "Find the geometric mean and insert geometric means between two numbers.",
    "Use the formulas for the sum of n terms and the sum to infinity.",
    "Solve growth, depreciation and recurring-decimal problems with GPs.",
  ],
  sections: [
    {
      heading: "1. What a GP is",
      paragraphs: [
        "A geometric progression (GP) is a sequence in which each term is the one before multiplied by the same number, the common ratio r. 3, 6, 12, 24, … is a GP with r = 2; 81, 27, 9, 3, … has r = 1/3; 27, −9, 3, −1, … has r = −1/3. To find r, divide any term by the one before it: r = T₂ ÷ T₁.",
        "Three numbers x, y and z are in GP when y/x = z/y, that is y² = xz. Example: if x, x + 2 and x + 8 are in GP, then (x + 2)² = x(x + 8), so x² + 4x + 4 = x² + 8x, 4 = 4x and x = 1. The terms are 1, 3, 9.",
      ],
    },
    {
      heading: "2. The nth term",
      paragraphs: [
        "The terms are a, ar, ar², ar³, …, so Tₙ = arⁿ⁻¹. Example: the 6th term of 2, 6, 18, … is 2 × 3⁵ = 486. To find a term’s position, solve arⁿ⁻¹ = value: in 2, 4, 8, …, Tₙ = 2ⁿ, and 2ⁿ = 512 gives n = 9.",
        "From two given terms, divide the equations to remove a. Example: the 2nd term is 6 and the 5th is 162. Then ar = 6 and ar⁴ = 162, so r³ = 27, r = 3 and a = 2.",
      ],
    },
    {
      heading: "3. Geometric means",
      paragraphs: [
        "The geometric mean of two positive numbers a and b is √(ab). The geometric mean of 4 and 16 is √64 = 8, giving the GP 4, 8, 16.",
        "To insert k geometric means between a and b, use b = arᵏ⁺¹. Example: insert two means between 5 and 135. 135 = 5r³, so r³ = 27, r = 3 and the means are 15 and 45.",
      ],
    },
    {
      heading: "4. The sum of a GP",
      paragraphs: [
        "The sum of the first n terms is Sₙ = a(rⁿ − 1)/(r − 1), which is convenient when r > 1, or Sₙ = a(1 − rⁿ)/(1 − r) when r < 1. To see why, write Sₙ = a + ar + … + arⁿ⁻¹, multiply by r to get rSₙ = ar + ar² + … + arⁿ, and subtract: rSₙ − Sₙ = arⁿ − a.",
        "Example: 1 + 2 + 4 + 8 + 16 = 1(2⁵ − 1)/(2 − 1) = 31. Example: the 3rd term is 12 and the 6th is 96. Then r³ = 8, r = 2 and a = 3, so S₈ = 3(2⁸ − 1)/(2 − 1) = 765.",
      ],
      points: [
        "Tₙ = arⁿ⁻¹",
        "Sₙ = a(rⁿ − 1)/(r − 1) or a(1 − rⁿ)/(1 − r)",
        "S∞ = a/(1 − r), only when −1 < r < 1",
        "Geometric mean of a and b = √(ab)",
      ],
    },
    {
      heading: "5. The sum to infinity",
      paragraphs: [
        "When −1 < r < 1, the terms get smaller and smaller and the sum settles towards a fixed value, the sum to infinity: S∞ = a/(1 − r). Example: 8 + 4 + 2 + … = 8/(1 − 1/2) = 16. Example: 1 − 1/3 + 1/9 − … = 1/(1 + 1/3) = 3/4. If r ≥ 1 or r ≤ −1, the sum to infinity does not exist.",
        "Recurring decimals are GPs. 0.444… = 0.4 + 0.04 + 0.004 + … = 0.4/(1 − 0.1) = 4/9. And 0.2727… = 27/100 + 27/10000 + … = (27/100)/(1 − 1/100) = 27/99 = 3/11.",
        "If S∞ = 24 and a = 8, then 8/(1 − r) = 24, so 1 − r = 1/3 and r = 2/3.",
      ],
    },
    {
      heading: "6. Growth and depreciation",
      paragraphs: [
        "A quantity that grows by a fixed percentage each period forms a GP. A town of 20,000 people growing by 10% a year has 20,000 × 1.1³ = 26,620 people after 3 years. A machine bought for ₦800,000 that loses 25% of its value each year is worth 800,000 × 0.75² = ₦450,000 after 2 years. The ratio is 1 + rate for growth and 1 − rate for depreciation.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The nth term is arⁿ⁻¹, not arⁿ. The first term has no r.",
    "r can be negative or a fraction: 27, −9, 3, … has r = −1/3.",
    "From two terms, divide the equations to get a power of r, then find a.",
    "The sum to infinity a/(1 − r) only exists when −1 < r < 1. State this condition when you use it.",
    "For growth by p%, multiply by (1 + p/100) each period; for depreciation, by (1 − p/100). Do not add a fixed amount.",
    "x, y, z in GP means y² = xz; in AP it means 2y = x + z. Do not mix them up.",
    "A recurring decimal is a GP with ratio 1/10, 1/100, … : use a/(1 − r).",
  ],
  summary:
    "A geometric progression multiplies each term by a fixed common ratio r. Its nth term is Tₙ = arⁿ⁻¹, and two given terms are divided to find r. The geometric mean of a and b is √(ab), and inserting k means uses b = arᵏ⁺¹. The sum of n terms is a(rⁿ − 1)/(r − 1) or a(1 − rⁿ)/(1 − r), and when −1 < r < 1 the sum to infinity is a/(1 − r), which also turns recurring decimals into fractions. Percentage growth and depreciation are GPs with ratio 1 ± rate.",
  quick: {
    intro: "Week 10 revision sheet. Multiply, don’t add, and check |r| < 1 before using S∞.",
    blocks: [
      {
        heading: "1. Terms",
        points: [
          "Tₙ = arⁿ⁻¹; r = T₂ ÷ T₁.",
          "6th term of 2, 6, 18, … = 486.",
          "ar = 6, ar⁴ = 162 ⇒ r = 3, a = 2.",
        ],
        warning: "It is rⁿ⁻¹, not rⁿ.",
      },
      {
        heading: "2. Means",
        points: [
          "Geometric mean of 4 and 16 = 8.",
          "x, y, z in GP ⇔ y² = xz.",
          "Two means between 5 and 135: 15, 45.",
        ],
      },
      {
        heading: "3. Sums",
        points: [
          "Sₙ = a(rⁿ − 1)/(r − 1).",
          "S∞ = a/(1 − r), for −1 < r < 1.",
          "8 + 4 + 2 + … = 16; 0.444… = 4/9.",
        ],
        memory: "Infinity needs a shrinking ratio.",
      },
      {
        heading: "4. Growth and depreciation",
        points: [
          "20,000 growing 10% a year: 20,000 × 1.1³ = 26,620.",
          "₦800,000 losing 25% a year: 800,000 × 0.75² = ₦450,000.",
        ],
      },
    ],
    likely: [
      { question: "Find the 6th term of 2, 6, 18, … .", answer: "2 × 3⁵ = 486." },
      { question: "Find the sum of the first five terms of 1, 2, 4, … .", answer: "2⁵ − 1 = 31." },
      { question: "Find the sum to infinity of 8 + 4 + 2 + … .", answer: "8/(1 − 1/2) = 16." },
      { question: "If x, x + 2 and x + 8 are in GP, find x.", answer: "(x + 2)² = x(x + 8), so x = 1." },
      { question: "Insert two geometric means between 5 and 135.", answer: "r = 3: 15 and 45." },
      { question: "Express 0.272727… as a fraction.", answer: "(27/100)/(1 − 1/100) = 27/99 = 3/11." },
      { question: "When does the sum to infinity of a GP exist?", answer: "Only when −1 < r < 1." },
      { question: "A machine bought for ₦800,000 loses 25% of its value each year. Find its value after 2 years.", answer: "800,000 × 0.75² = ₦450,000." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Find the common ratio of the GP 3, 6, 12, … .", options: ["2", "3", "1/2", "6"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Find the 6th term of the GP 2, 6, 18, … .", options: ["1458", "486", "162", "96"], answer: "B", explanation: "2 × 3⁵ = 486." },
    { number: 3, kind: "Objective", prompt: "Find the geometric mean of 4 and 16.", options: ["10", "12", "8", "64"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Find the sum of the first five terms of the GP 1, 2, 4, … .", options: ["16", "32", "15", "31"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Find the sum to infinity of 8 + 4 + 2 + … .", options: ["16", "14", "32", "It does not exist"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Which of these is a geometric progression?", options: ["2, 5, 8, 11", "81, 27, 9, 3", "1, 4, 9, 16", "1, 2, 3, 5"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Find the common ratio of 27, −9, 3, −1, … .", options: ["3", "1/3", "−1/3", "−3"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "The sum to infinity of a GP with common ratio r exists only when", options: ["r > 1", "r = 1", "r < −1", "−1 < r < 1"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "If x, x + 2 and x + 8 are consecutive terms of a GP, find x.", options: ["1", "2", "4", "−1"], answer: "A", explanation: "(x + 2)² = x(x + 8) gives 4 = 4x." },
    { number: 10, kind: "Objective", prompt: "The 2nd term of a GP is 6 and the 5th term is 162. Find the first term.", options: ["3", "2", "6", "1"], answer: "B", explanation: "r³ = 162/6 = 27, so r = 3 and a = 6/3 = 2." },
    { number: 11, kind: "Objective", prompt: "A machine bought for ₦800,000 loses 25% of its value each year. Find its value after 2 years.", options: ["₦400,000", "₦600,000", "₦450,000", "₦500,000"], answer: "C", explanation: "800,000 × 0.75 × 0.75 = 450,000." },
    { number: 12, kind: "Objective", prompt: "Which term of the GP 2, 4, 8, … is 512?", options: ["8th", "10th", "256th", "9th"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Find the sum to infinity of 1 − 1/3 + 1/9 − … .", options: ["3/4", "3/2", "2/3", "4/3"], answer: "A", explanation: "r = −1/3, so S∞ = 1/(1 + 1/3) = 3/4." },
    { number: 14, kind: "Objective", prompt: "Express 0.444… as a fraction.", options: ["2/5", "4/9", "9/4", "11/25"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Show that the sum of the first n terms of a GP with first term a and common ratio r (r ≠ 1) is a(rⁿ − 1)/(r − 1).", answer: "Sₙ = a + ar + ar² + … + arⁿ⁻¹. Multiply by r: rSₙ = ar + ar² + … + arⁿ. Subtract the first line from the second: rSₙ − Sₙ = arⁿ − a, so Sₙ(r − 1) = a(rⁿ − 1) and Sₙ = a(rⁿ − 1)/(r − 1)." },
    { number: 16, kind: "Theory", prompt: "The 3rd term of a GP is 12 and the 6th term is 96. Find the first term, the common ratio and the sum of the first 8 terms.", answer: "ar² = 12 and ar⁵ = 96. Dividing, r³ = 8, so r = 2 and a = 12/4 = 3. S₈ = 3(2⁸ − 1)/(2 − 1) = 3 × 255 = 765." },
    { number: 17, kind: "Theory", prompt: "Insert two geometric means between 5 and 135.", answer: "The GP has four terms, so 135 = 5r³, r³ = 27 and r = 3. The means are 15 and 45." },
    { number: 18, kind: "Theory", prompt: "Use a GP to express 0.272727… as a fraction in its lowest terms.", answer: "0.2727… = 27/100 + 27/10000 + …, a GP with a = 27/100 and r = 1/100. S∞ = (27/100)/(1 − 1/100) = 27/99 = 3/11." },
    { number: 19, kind: "Theory", prompt: "The population of a town is 20,000 and grows by 10% each year. Find the population after 3 years.", answer: "Each year the population is multiplied by 1.1, so after 3 years it is 20,000 × 1.1³ = 20,000 × 1.331 = 26,620." },
    { number: 20, kind: "Theory", prompt: "The sum to infinity of a GP is 24 and its first term is 8. Find the common ratio and the second term.", answer: "8/(1 − r) = 24, so 1 − r = 1/3 and r = 2/3. The second term is 8 × 2/3 = 16/3." },
  ] as PracticeQuestion[],
};
