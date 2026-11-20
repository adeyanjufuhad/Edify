import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const fmWeek4: Lesson = {
  id: "ss1-first-further-mathematics-week-4",
  week: "Week 04",
  title: "Surds",
  subtitle: "Recognise surds, simplify them, add, subtract, multiply and divide them, and rationalise denominators, including those with two terms.",
  source: "Written by Edify for the SS1 First Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a surd and tell surds apart from rational roots.",
    "Simplify surds by taking out square factors.",
    "Add, subtract, multiply and divide surds.",
    "Rationalise the denominator of a fraction with one or two terms.",
    "Compare rational and irrational parts to find unknowns in surd equations.",
  ],
  sections: [
    {
      heading: "1. What a surd is",
      paragraphs: [
        "A surd is a root that cannot be written as an exact fraction, such as √2, √5 or ∛4. Its decimal never ends and never repeats, so it is an irrational number. √49 = 7, ∛27 = 3 and √(9/4) = 3/2 are not surds, because they come out exactly.",
        "We keep surds in root form because any decimal would only be an approximation. √2 is exact; 1.414 is not.",
      ],
    },
    {
      heading: "2. Simplifying surds",
      paragraphs: [
        "Use √(ab) = √a × √b and take out the largest square factor. √72 = √(36 × 2) = 6√2. √50 = √(25 × 2) = 5√2. √75 = √(25 × 3) = 5√3. A surd is in its simplest form when the number under the root has no square factor other than 1.",
        "Also √(a/b) = √a/√b, so √75/√3 = √25 = 5.",
      ],
      points: [
        "√(ab) = √a × √b",
        "√(a/b) = √a ÷ √b",
        "√a × √a = a",
      ],
    },
    {
      heading: "3. Adding, subtracting and multiplying",
      paragraphs: [
        "Only like surds (the same number under the root) can be added or subtracted, just like like terms in algebra. Simplify first so that like surds appear. Example: √50 + √18 − √8 = 5√2 + 3√2 − 2√2 = 6√2. But √2 + √3 cannot be combined.",
        "To multiply, multiply the numbers outside together and the numbers inside together: 2√3 × 3√6 = 6√18 = 6 × 3√2 = 18√2. Expand brackets as in algebra: (√5 + √2)² = 5 + 2√10 + 2 = 7 + 2√10. And (2 + √3)(2 − √3) = 4 − 3 = 1, by the difference of two squares.",
      ],
    },
    {
      heading: "4. Rationalising the denominator",
      paragraphs: [
        "A fraction is easier to use when its denominator is rational. If the denominator is a single surd √a, multiply top and bottom by √a: 6/√3 = 6√3/3 = 2√3.",
        "If the denominator has two terms, multiply top and bottom by the conjugate, which is the same two terms with the sign between them changed. The conjugate of a + √b is a − √b, and of √a − √b is √a + √b. This works because (a + √b)(a − √b) = a² − b, which has no surd.",
        "Example: 1/(√3 − 1) = (√3 + 1)/[(√3 − 1)(√3 + 1)] = (√3 + 1)/(3 − 1) = (√3 + 1)/2. Example: (√3 + √2)/(√3 − √2) = (√3 + √2)²/(3 − 2) = 3 + 2√6 + 2 = 5 + 2√6.",
      ],
    },
    {
      heading: "5. Equal surd expressions",
      paragraphs: [
        "If a + b√c = p + q√c, where a, b, p and q are rational and √c is a surd, then a = p and b = q: the rational parts are equal and the surd parts are equal.",
        "Example: find a and b if (√2 + 1)/(√2 − 1) = a + b√2. Multiply top and bottom by √2 + 1: (√2 + 1)²/(2 − 1) = 2 + 2√2 + 1 = 3 + 2√2. So a = 3 and b = 2.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "√a + √b is not √(a + b). √9 + √16 = 7, but √25 = 5.",
    "Always simplify each surd before adding: √50 and √8 only look unlike until you write them as 5√2 and 2√2.",
    "The conjugate changes only the sign between the two terms: the conjugate of 3 − 2√5 is 3 + 2√5, not −3 + 2√5.",
    "(a + √b)² = a² + 2a√b + b. Do not forget the middle term.",
    "√49, ∛27 and √(9/4) are not surds, because they are exact.",
    "When rationalising, multiply the top and the bottom by the same thing, and simplify the final fraction.",
    "To compare a + b√c with p + q√c, match the rational parts and the surd parts separately.",
  ],
  summary:
    "A surd is a root that is not exact, such as √2. Simplify surds by taking out square factors (√72 = 6√2), add or subtract only like surds, and multiply outside numbers together and inside numbers together. To rationalise a denominator, multiply by √a for a single surd or by the conjugate for a two-term denominator, using (a + √b)(a − √b) = a² − b. In an equation of the form a + b√c = p + q√c, the rational parts and the surd parts are equal separately.",
  quick: {
    intro: "Week 4 revision sheet. Simplify first, then rationalise.",
    blocks: [
      {
        heading: "1. Simplify",
        points: [
          "√72 = 6√2; √50 = 5√2; √75 = 5√3; √48 = 4√3.",
          "Like surds add: 5√2 + 3√2 − 2√2 = 6√2.",
        ],
        warning: "√a + √b ≠ √(a + b).",
      },
      {
        heading: "2. Multiply and expand",
        points: [
          "2√3 × 3√6 = 6√18 = 18√2.",
          "(√5 + √2)² = 7 + 2√10.",
          "(2 + √3)(2 − √3) = 1.",
        ],
      },
      {
        heading: "3. Rationalise",
        points: [
          "a/√b: multiply by √b/√b.",
          "Two terms: multiply by the conjugate.",
          "1/(√3 − 1) = (√3 + 1)/2.",
        ],
        memory: "Conjugate: same terms, opposite sign in the middle.",
      },
    ],
    likely: [
      { question: "Simplify √50 + √18 − √8.", answer: "5√2 + 3√2 − 2√2 = 6√2." },
      { question: "Rationalise 6/√3.", answer: "6√3/3 = 2√3." },
      { question: "Rationalise 1/(√3 − 1).", answer: "(√3 + 1)/2." },
      { question: "Expand (√5 + √2)².", answer: "7 + 2√10." },
      { question: "Simplify (√3 + √2)/(√3 − √2).", answer: "5 + 2√6." },
      { question: "Find a and b if (√2 + 1)/(√2 − 1) = a + b√2.", answer: "a = 3 and b = 2." },
      { question: "Simplify 1/(2 + √3) + 1/(2 − √3).", answer: "[(2 − √3) + (2 + √3)]/(4 − 3) = 4." },
      { question: "Which of √49, √12 and ∛27 is a surd?", answer: "√12 = 2√3. The others are exact (7 and 3)." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Simplify √72.", options: ["6√2", "3√8", "36√2", "2√6"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Simplify √50 + √18 − √8.", options: ["√60", "6√2", "4√2", "8√2"], answer: "B", explanation: "5√2 + 3√2 − 2√2 = 6√2." },
    { number: 3, kind: "Objective", prompt: "Which of the following is a surd?", options: ["√49", "∛27", "√12", "√(9/4)"], answer: "C", explanation: "√12 = 2√3 is not exact. The others equal 7, 3 and 3/2." },
    { number: 4, kind: "Objective", prompt: "Simplify √3 × √12.", options: ["3√2", "2√3", "36", "6"], answer: "D", explanation: "√36 = 6." },
    { number: 5, kind: "Objective", prompt: "Rationalise 6/√3.", options: ["2√3", "6√3", "√3/2", "3√2"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Rationalise 1/(√3 − 1).", options: ["√3 + 1", "(√3 + 1)/2", "(√3 − 1)/2", "(√3 + 1)/4"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Simplify (2 + √3)(2 − √3).", options: ["7", "4 − √3", "1", "4 + 2√3"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Expand (√5 + √2)².", options: ["7", "7 + √10", "10", "7 + 2√10"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Simplify 2√3 × 3√6.", options: ["18√2", "6√3", "5√9", "36√2"], answer: "A", explanation: "Multiply outside and inside: 6√18 = 6 × 3√2 = 18√2." },
    { number: 10, kind: "Objective", prompt: "What is the conjugate of 3 − 2√5?", options: ["−3 + 2√5", "3 + 2√5", "2√5 − 3", "−3 − 2√5"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Simplify √75 ÷ √3.", options: ["25", "5√3", "5", "√72"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "If (√2 + 1)/(√2 − 1) = a + b√2, find a and b.", options: ["a = 1, b = 2", "a = 2, b = 3", "a = 3, b = 1", "a = 3, b = 2"], answer: "D", explanation: "(√2 + 1)²/(2 − 1) = 3 + 2√2." },
    { number: 13, kind: "Objective", prompt: "Simplify 3√2 + √32.", options: ["7√2", "√34", "12√2", "4√2"], answer: "A", explanation: "√32 = 4√2." },
    { number: 14, kind: "Objective", prompt: "If √x = 2√5, find x.", options: ["10", "20", "25", "100"], answer: "B", explanation: "Square both sides: x = 4 × 5 = 20." },
    { number: 15, kind: "Theory", prompt: "Simplify (a) √98 − √50 + √32 and (b) (3√2 − √3)(3√2 + √3).", answer: "(a) 7√2 − 5√2 + 4√2 = 6√2. (b) A difference of two squares: (3√2)² − (√3)² = 18 − 3 = 15." },
    { number: 16, kind: "Theory", prompt: "Rationalise and simplify (√3 + √2)/(√3 − √2).", answer: "Multiply top and bottom by √3 + √2: (√3 + √2)²/(3 − 2) = 3 + 2√6 + 2 = 5 + 2√6." },
    { number: 17, kind: "Theory", prompt: "Simplify 1/(2 + √3) + 1/(2 − √3).", answer: "Common denominator (2 + √3)(2 − √3) = 4 − 3 = 1. Numerator: (2 − √3) + (2 + √3) = 4. So the sum is 4." },
    { number: 18, kind: "Theory", prompt: "Find rational numbers p and q such that (1 + 2√3)² = p + q√3.", answer: "(1 + 2√3)² = 1 + 4√3 + 12 = 13 + 4√3. Comparing parts, p = 13 and q = 4." },
    { number: 19, kind: "Theory", prompt: "Given that √2 = 1.414, find the value of 4/√2 correct to 3 decimal places without dividing by a decimal.", answer: "Rationalise: 4/√2 = 4√2/2 = 2√2 = 2 × 1.414 = 2.828." },
    { number: 20, kind: "Theory", prompt: "Simplify 2/(√5 − √3) − 2/(√5 + √3).", answer: "Common denominator (√5 − √3)(√5 + √3) = 5 − 3 = 2. Numerator: 2(√5 + √3) − 2(√5 − √3) = 4√3. So the result is 4√3/2 = 2√3." },
  ] as PracticeQuestion[],
};
