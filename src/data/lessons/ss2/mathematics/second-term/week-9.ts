import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondMathematicsWeek9: Lesson = {
  id: "ss2-second-mathematics-week-9",
  week: "Week 09",
  title: "Surds",
  subtitle: "Tell rational and irrational numbers apart, simplify surds, add, multiply and rationalise them, and use conjugates.",
  source: "Written by Edify for the SS2 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Differentiate between rational and irrational numbers, and recognise a surd.",
    "Simplify a surd by taking out the largest square factor.",
    "Add and subtract like surds, and multiply and divide surds using the rules for square roots.",
    "Rationalise the denominator of a fraction, using the conjugate of a binomial surd.",
    "Expand brackets containing surds and simplify the result.",
  ],
  sections: [
    {
      heading: "1. Rational and irrational numbers",
      paragraphs: [
        "A rational number can be written as a fraction p/q, where p and q are integers and q is not zero. Its decimal either stops or repeats. Examples are 3/4 = 0.75, 1/3 = 0.333... and 5. An irrational number cannot be written this way, and its decimal goes on forever without repeating. Examples are √2, √3 and π.",
        "A surd is the square root (or another root) of a rational number that is itself irrational. √2 and 3√5 are surds. √9 is not a surd, because √9 = 3 is rational. Check: 3 × 3 = 9, so √9 is a whole number, and 3 is rational.",
        "Check the decimal test: √2 = 1.41421356..., which goes on without repeating, so it is irrational.",
      ],
      points: [
        "A surd is an irrational root of a rational number.",
        "A perfect square has a rational square root.",
      ],
    },
    {
      heading: "2. Simplifying surds",
      paragraphs: [
        "To simplify a surd, find the largest square number that divides into the number under the root, then use √(ab) = √a × √b. Example: √50 = √(25 × 2) = √25 × √2 = 5√2. Check: (5√2)² = 25 × 2 = 50.",
        "Example: √72 = √(36 × 2) = 6√2. Check: 6√2 ≈ 6 × 1.4142 = 8.485, and √72 ≈ 8.485.",
      ],
      points: [
        "Take out the largest square factor, such as 4, 9, 16, 25 or 36.",
        "A simplified surd has no square factor left under the root.",
      ],
    },
    {
      heading: "3. Adding, subtracting and multiplying surds",
      paragraphs: [
        "Only like surds can be added or subtracted. Like surds have the same number under the root after simplifying. So 3√2 + 5√2 = 8√2. Surds with different numbers under the root cannot be combined, so √2 + √3 cannot be simplified further.",
        "Example: √8 + √18 = 2√2 + 3√2 = 5√2. Check: √8 ≈ 2.828 and √18 ≈ 4.243, so their sum is about 7.071, and 5√2 ≈ 7.071.",
        "To multiply surds, multiply the numbers under the roots: √a × √b = √(ab). Example: √3 × √12 = √36 = 6. Check: √3 ≈ 1.732 and √12 ≈ 3.464, and 1.732 × 3.464 ≈ 6.0.",
      ],
      table: {
        caption: "Rules for surds",
        head: ["Operation", "Rule", "Example"],
        rows: [
          ["Addition of like surds", "a√c + b√c = (a + b)√c", "3√2 + 5√2 = 8√2"],
          ["Multiplication", "√a × √b = √(ab)", "√3 × √12 = 6"],
          ["Division", "√a ÷ √b = √(a/b)", "√12 ÷ √3 = 2"],
        ],
      },
    },
    {
      heading: "4. Conjugates and rationalising the denominator",
      paragraphs: [
        "A binomial surd such as 2 + √3 has a conjugate, which is the same expression with the sign between the terms changed: 2 − √3. The product of a conjugate pair has no surd in it: (a + √b)(a − √b) = a² − b. Example: (2 + √3)(2 − √3) = 4 − 3 = 1.",
        "To rationalise a denominator, multiply the top and bottom by a suitable form of 1, so that the bottom becomes rational. Example: 1/√2 = (1 × √2)/(√2 × √2) = √2/2. Check: √2/2 ≈ 0.7071 and 1/√2 ≈ 0.7071.",
        "Example: 6/(2 + √3). Multiply top and bottom by the conjugate 2 − √3: 6(2 − √3)/((2 + √3)(2 − √3)) = (12 − 6√3)/1 = 12 − 6√3. Check: 6/(2 + √3) ≈ 6/3.732 = 1.608, and 12 − 6√3 ≈ 12 − 10.392 = 1.608.",
      ],
      points: [
        "The conjugate of a + √b is a − √b.",
        "Multiply the top and bottom by the conjugate of the denominator.",
      ],
    },
    {
      heading: "5. Expanding brackets with surds",
      paragraphs: [
        "Expand brackets in the usual way, then collect like terms and simplify any surds. Example: (√7 + 2)² = (√7 + 2)(√7 + 2) = 7 + 2√7 + 2√7 + 4 = 11 + 4√7. Check: √7 ≈ 2.6458, so (2.6458 + 2)² ≈ 21.583, and 11 + 4 × 2.6458 ≈ 21.583.",
        "Example: (√5 + 1)(√5 − 3) = 5 − 3√5 + √5 − 3 = 2 − 2√5. Check: √5 ≈ 2.236, so the left side is 3.236 × (−0.764) ≈ −2.472, and 2 − 2 × 2.236 ≈ −2.472.",
      ],
      points: [
        "Remember that √a × √a = a.",
        "Collect only like terms: the rational terms together, and the surd terms together.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "√9 is not a surd, because it equals the whole number 3.",
    "Only like surds can be added or subtracted.",
    "√a × √a = a, so (√7)² = 7.",
    "The conjugate of 2 + √3 is 2 − √3, and their product is rational.",
    "Rationalising changes the form of a fraction without changing its value.",
    "Take out the largest square factor when you simplify a surd.",
  ],
  summary:
    "A surd is an irrational root of a rational number, so √9 is not a surd. Simplify a surd by taking out a square factor, then add and subtract only like surds. Multiply surds by multiplying the numbers under the roots. To rationalise a denominator, multiply top and bottom by the conjugate, and use (a + √b)(a − √b) = a² − b to remove the surd from the bottom.",
  quick: {
    intro: "Week 9 revision sheet. Surds.",
    blocks: [
      {
        heading: "1. Recognising surds",
        points: [
          "Rational: p/q with integers and q not zero. Irrational: the decimal never repeats.",
          "A surd is an irrational root of a rational number.",
        ],
        warning: "√16 = 4 is rational, so it is not a surd.",
      },
      {
        heading: "2. Simplifying and combining",
        points: [
          "√50 = 5√2 because 50 = 25 × 2.",
          "Add only like surds: 3√2 + 5√2 = 8√2.",
        ],
      },
      {
        heading: "3. Rationalising",
        points: [
          "The conjugate of a + √b is a − √b.",
          "(a + √b)(a − √b) = a² − b.",
        ],
      },
    ],
    likely: [
      { question: "Simplify √50.", answer: "5√2" },
      { question: "Simplify 3√2 + 5√2.", answer: "8√2" },
      { question: "Find √3 × √12.", answer: "6" },
      { question: "What is the conjugate of 4 + √7?", answer: "4 − √7" },
      { question: "Find (2 + √3)(2 − √3).", answer: "1" },
      { question: "Simplify √20 + √45.", answer: "5√5" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which of these is an irrational number?", options: ["√9", "√2", "0.75", "1/3"], answer: "B", explanation: "√2 = 1.41421356..., and its decimal never ends or repeats, so it is irrational. Check: √9 = 3, 0.75 = 3/4 and 1/3 are all rational." },
    { number: 2, kind: "Objective", prompt: "Express √50 in its simplest surd form.", options: ["2√5", "25√2", "5√2", "√25"], answer: "C", explanation: "50 = 25 × 2, so √50 = √25 × √2 = 5√2. Check: (5√2)² = 25 × 2 = 50." },
    { number: 3, kind: "Objective", prompt: "Express √72 in its simplest surd form.", options: ["36√2", "8√3", "12√2", "6√2"], answer: "D", explanation: "72 = 36 × 2, so √72 = 6√2. Check: 6√2 ≈ 8.485 and √72 ≈ 8.485." },
    { number: 4, kind: "Objective", prompt: "Simplify 3√2 + 5√2.", options: ["15√2", "8√4", "8√2", "√10"], answer: "C", explanation: "These are like surds, so add the coefficients: (3 + 5)√2 = 8√2. Check: 3(1.414) + 5(1.414) = 4.243 + 7.071 = 11.314, and 8√2 ≈ 11.314." },
    { number: 5, kind: "Objective", prompt: "Simplify √8 + √18.", options: ["√26", "5√2", "4√2", "3√10"], answer: "B", explanation: "√8 = 2√2 and √18 = 3√2, so the sum is 5√2. Check: √8 + √18 ≈ 2.828 + 4.243 = 7.071, and 5√2 ≈ 7.071." },
    { number: 6, kind: "Objective", prompt: "Simplify √3 × √12.", options: ["6", "4√3", "√15", "3√2"], answer: "A", explanation: "√3 × √12 = √36 = 6. Check: 1.732 × 3.464 ≈ 6.0." },
    { number: 7, kind: "Objective", prompt: "Find the value of (2 + √3)(2 − √3).", options: ["7", "4 + √3", "4 − √3", "1"], answer: "D", explanation: "Use (a + √b)(a − √b) = a² − b: 4 − 3 = 1. Check: 2 × 2 − 2√3 + 2√3 − 3 = 1." },
    { number: 8, kind: "Objective", prompt: "Write 1/√2 with a rational denominator.", options: ["√2/2", "2√2", "√2", "2/√2"], answer: "A", explanation: "Multiply top and bottom by √2: (1 × √2)/(√2 × √2) = √2/2. Check: √2/2 ≈ 0.7071 and 1/√2 ≈ 0.7071." },
    { number: 9, kind: "Objective", prompt: "Rationalise the denominator of 6/(2 + √3).", options: ["12 + 6√3", "12 − 6√3", "2 − √3", "6 − 3√3"], answer: "B", explanation: "Multiply top and bottom by 2 − √3: 6(2 − √3)/(4 − 3) = 12 − 6√3. Check: 6/(2 + √3) ≈ 1.608 and 12 − 6√3 ≈ 1.608." },
    { number: 10, kind: "Objective", prompt: "Find the value of (3 + √5)(3 − √5).", options: ["14", "4 − 6√5", "6", "4"], answer: "D", explanation: "The product of a conjugate pair is 3² − 5 = 9 − 5 = 4. Check: 3 × 3 − 3√5 + 3√5 − 5 = 4." },
    { number: 11, kind: "Objective", prompt: "Expand and simplify (√7 + 2)².", options: ["7 + 4√7", "11 + 2√7", "11 + 4√7", "3 + 4√7"], answer: "C", explanation: "(√7 + 2)² = 7 + 2 × 2√7 + 4 = 11 + 4√7. Check: √7 ≈ 2.6458, so (4.6458)² ≈ 21.583, and 11 + 4 × 2.6458 ≈ 21.583." },
    { number: 12, kind: "Objective", prompt: "Expand and simplify (√5 + 1)(√5 − 3).", options: ["2 − 2√5", "8 − 2√5", "−2 − 2√5", "2 − 3√5"], answer: "A", explanation: "Expand: √5 × √5 − 3√5 + √5 − 3 = 5 − 3 + (−3√5 + √5) = 2 − 2√5. Check: the value is about −2.472 on both sides." },
    { number: 13, kind: "Objective", prompt: "What is the conjugate of 4 + √7?", options: ["4 + √7", "−4 − √7", "4 − √7", "7 − 4√7"], answer: "C", explanation: "The conjugate changes the sign of the surd term: 4 − √7. Check: (4 + √7)(4 − √7) = 16 − 7 = 9, which has no surd." },
    { number: 14, kind: "Objective", prompt: "Simplify √20 + √45.", options: ["√65", "5√5", "5√10", "9√5"], answer: "B", explanation: "√20 = 2√5 and √45 = 3√5, so the sum is 5√5. Check: √20 ≈ 4.472 and √45 ≈ 6.708, so the sum is about 11.18, and 5√5 ≈ 11.18." },
    { number: 15, kind: "Objective", prompt: "Which of these is equal to 3√2?", options: ["√6", "6√3", "√12", "√18"], answer: "D", explanation: "√18 = √(9 × 2) = 3√2. Check: 3√2 ≈ 4.243 and √18 ≈ 4.243." },
    { number: 16, kind: "Theory", prompt: "Rationalise the denominator of 5/(√7 − 2) and simplify your answer. Check your result numerically.", answer: "Multiply top and bottom by the conjugate √7 + 2: 5(√7 + 2)/((√7 − 2)(√7 + 2)) = 5(√7 + 2)/(7 − 4) = 5(√7 + 2)/3 = (5√7 + 10)/3. Check: 5/(√7 − 2) ≈ 5/0.6458 ≈ 7.743, and (5√7 + 10)/3 ≈ (13.229 + 10)/3 ≈ 7.743." },
    { number: 17, kind: "Theory", prompt: "Explain the difference between a rational number and an irrational number, and say why √16 is not a surd.", answer: "A rational number can be written as p/q with integers p and q, q not zero, and its decimal either ends or repeats. An irrational number cannot be written in this form, and its decimal goes on forever without repeating. A surd is an irrational root of a rational number. √16 is not a surd because 16 has the square root 4, which is a whole number, so the root is rational. Check: 4 × 4 = 16." },
    { number: 18, kind: "Theory", prompt: "Expand and simplify (2√3 + 1)(2√3 − 1). Show each step and check your answer.", answer: "Use the difference of two squares: (2√3)² − 1² = 4 × 3 − 1 = 12 − 1 = 11. Check: expanding fully gives 4√3 × √3 − 2√3 + 2√3 − 1 = 12 − 1 = 11. Numerically, 2√3 ≈ 3.464, and (4.464)(2.464) ≈ 11.0." },
    { number: 19, kind: "Theory", prompt: "Show that (√5 − √3)² = 8 − 2√15, and check the result numerically.", answer: "Expand: (√5 − √3)² = (√5)² − 2√5√3 + (√3)² = 5 − 2√15 + 3 = 8 − 2√15. Check: √5 − √3 ≈ 2.236 − 1.732 = 0.504, and 0.504² ≈ 0.254. Also 8 − 2√15 ≈ 8 − 7.746 = 0.254." },
    { number: 20, kind: "Theory", prompt: "Simplify √98 − √32 + √50, giving your answer as a simple surd, and check it.", answer: "Write each term in simplest surd form: √98 = 7√2, √32 = 4√2 and √50 = 5√2. So the expression is 7√2 − 4√2 + 5√2 = 8√2. Check: √98 − √32 + √50 ≈ 9.899 − 5.657 + 7.071 = 11.313, and 8√2 ≈ 11.314." },
  ] as PracticeQuestion[],
};
