import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFurtherMathematicsWeek8: Lesson = {
  id: "ss2-second-further-mathematics-week-8",
  week: "Week 08",
  title: "The binomial expansion",
  subtitle: "Expand (a + b)ⁿ for positive, negative and fractional powers, find the general term, state the range of x, and use the expansion to evaluate powers and roots.",
  source: "Written by Edify for the SS2 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Write out the binomial expansion of (a + b)ⁿ when n is a positive whole number.",
    "Expand (1 + x)ⁿ when n is negative or fractional, and state the range of x for which the expansion is valid.",
    "Find the general term, and a named term such as the coefficient of x³, in a binomial expansion.",
    "Expand (a + bx)ⁿ by taking out the factor aⁿ so that the expansion is in the form (1 + kx)ⁿ.",
    "Apply the binomial expansion to evaluate powers and roots of numbers approximately.",
  ],
  sections: [
    {
      heading: "1. Positive whole-number powers",
      paragraphs: [
        "When n is a positive whole number, (a + b)ⁿ can be multiplied out term by term. The coefficients are the combinations C(n, r), which are also the numbers in Pascal’s triangle. The expansion is (a + b)ⁿ = C(n, 0) aⁿ + C(n, 1) aⁿ⁻¹b + C(n, 2) aⁿ⁻²b² + … + C(n, n) bⁿ. It has n + 1 terms and is valid for all values of a and b.",
        "Worked example. Expand (2 + x)⁴. The coefficients are C(4, 0) = 1, C(4, 1) = 4, C(4, 2) = 6, C(4, 3) = 4 and C(4, 4) = 1. So (2 + x)⁴ = 1 × 2⁴ + 4 × 2³x + 6 × 2²x² + 4 × 2x³ + 1 × x⁴ = 16 + 32x + 24x² + 8x³ + x⁴.",
        "Check: put x = 1. The left side is 3⁴ = 81, and the right side is 16 + 32 + 24 + 8 + 1 = 81 ✓. Put x = −1: the left side is 1⁴ = 1, and 16 − 32 + 24 − 8 + 1 = 1 ✓.",
      ],
    },
    {
      heading: "2. The general term",
      paragraphs: [
        "The (r + 1)th term of (a + b)ⁿ, for a positive whole number n, is T(r+1) = C(n, r) aⁿ⁻ʳ bʳ. The first term is r = 0 and the last term is r = n. This formula saves writing out the whole expansion when only one term is needed.",
        "Worked example. Find the 5th term of (2x − 3)⁸. Here a = 2x, b = −3, n = 8, and the 5th term has r = 4. So T5 = C(8, 4)(2x)⁴(−3)⁴ = 70 × 16x⁴ × 81 = 70 × 1,296x⁴ = 90,720x⁴.",
        "Check: C(8, 4) = 8 × 7 × 6 × 5 ÷ 24 = 1,680 ÷ 24 = 70 ✓. The sign is positive because (−3)⁴ = 81 is positive. Check by the other way round: 16 × 81 = 1,296, and 70 × 1,296 = 90,720 ✓.",
      ],
    },
    {
      heading: "3. Negative powers and the range of x",
      paragraphs: [
        "When n is negative or a fraction, the expansion of (1 + x)ⁿ never stops. The general form is (1 + x)ⁿ = 1 + nx + [n(n − 1) ÷ 2!] x² + [n(n − 1)(n − 2) ÷ 3!] x³ + …, and the general term is [n(n − 1)…(n − r + 1) ÷ r!] xʳ. This expansion is valid only for |x| < 1, which means −1 < x < 1.",
        "Worked example. Expand (1 + 2x)⁻² as far as x³, and state the range of x. Here n = −2 and the variable is 2x, so the expansion is valid when |2x| < 1, that is −1/2 < x < 1/2. The coefficients are: 1; n = −2; n(n − 1)/2! = (−2)(−3)/2 = 3; n(n − 1)(n − 2)/3! = (−2)(−3)(−4)/6 = −4. Using 2x in place of x: (1 + 2x)⁻² = 1 + (−2)(2x) + 3(2x)² + (−4)(2x)³ = 1 − 4x + 12x² − 32x³.",
        "Check: multiply the answer by (1 + 2x)² = 1 + 4x + 4x². The product is 1 + 0x + 0x² + 0x³ + (terms in x⁴), so the expansion is correct up to x³. Also (1 + 2x)⁻² = 1/(1 + 2x)² and the expansion agrees with that at small values such as x = 0.1 when more terms are used.",
      ],
    },
    {
      heading: "4. Fractional powers and (a + bx)ⁿ",
      paragraphs: [
        "A square root is a fractional power: √(1 − x) = (1 − x)½. Using n = ½ in the general form with −x in place of x gives √(1 − x) = 1 − x/2 − x²/8 − x³/16 − …, valid for |x| < 1.",
        "Check: square the four-term answer. (1 − x/2 − x²/8 − x³/16)² = 1 − x + (x²/4 − x²/4) + (−x³/8 + x³/8) + … = 1 − x + (terms in x⁴), which is the original (1 − x) up to x³ ✓.",
        "For (a + bx)ⁿ, take out the factor aⁿ first: (a + bx)ⁿ = aⁿ(1 + (b/a)x)ⁿ. This is valid when |bx/a| < 1. Example: ∛(8 + 2x) = 2(1 + x/4) to the power 1/3. The expansion is valid when |x/4| < 1, so −4 < x < 4. Then (1 + y) to the power 1/3 = 1 + y/3 − y²/9 + …, with y = x/4, so ∛(8 + 2x) = 2 + x/6 − x²/72 + ….",
      ],
    },
    {
      heading: "5. Using the expansion to evaluate",
      paragraphs: [
        "Choose x so that the expansion converges quickly, then use only the first few terms. The answer is approximate, and the number of terms used controls the accuracy.",
        "Worked example 1. Find √0.99 to 4 decimal places. Write 0.99 = 1 − 0.01, so x = 0.01 and |x| < 1. Then √0.99 = 1 − 0.01/2 − (0.01)²/8 − … = 1 − 0.005 − 0.0000125 − … = 0.9949875 to 7 decimal places, so √0.99 = 0.9950 to 4 decimal places. Check: the calculator value is 0.99498744, which rounds to 0.9950 ✓.",
        "Worked example 2. Find 1.02⁻³ to 5 decimal places. Here 1.02⁻³ = (1 + 0.02)⁻³ = 1 − 3(0.02) + 6(0.02)² − 10(0.02)³ + … = 1 − 0.06 + 0.0024 − 0.00008 = 0.94232. Check: 1.02³ = 1.061208, and 1 ÷ 1.061208 = 0.942322, which agrees to 5 decimal places.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "For a positive whole-number n, the expansion of (a + b)ⁿ has n + 1 terms and needs no range for x.",
    "For (1 + x)ⁿ with n negative or fractional, the expansion is valid only for |x| < 1.",
    "Take out the factor aⁿ first when the bracket is (a + bx)ⁿ, and then find the range from |bx/a| < 1.",
    "The sign of a term depends on the sign of b and on the power of b; (−3)⁴ is positive.",
    "The coefficient of x in (1 + x)ⁿ is n, for any n.",
    "A square root is the power ½, so √(1 − x) = 1 − x/2 − x²/8 − …",
  ],
  summary:
    "For a positive whole-number power, the binomial expansion has n + 1 terms and the general term is C(n, r) aⁿ⁻ʳ bʳ. For a negative or fractional power of (1 + x), the expansion never stops and is valid only for |x| < 1. For (a + bx)ⁿ, take out aⁿ first and check the range using |bx/a| < 1. The expansion evaluates powers and roots approximately when the first few terms are used.",
  quick: {
    intro: "Week 8 revision sheet. Positive, negative and fractional powers, the general term, the range of x, and approximations.",
    blocks: [
      {
        heading: "1. Positive whole-number powers",
        points: [
          "(a + b)ⁿ = C(n, 0) aⁿ + C(n, 1) aⁿ⁻¹b + … + C(n, n) bⁿ, which has n + 1 terms.",
          "General term: T(r+1) = C(n, r) aⁿ⁻ʳ bʳ.",
        ],
      },
      {
        heading: "2. Negative and fractional powers",
        points: [
          "(1 + x)ⁿ = 1 + nx + n(n − 1)/2! x² + n(n − 1)(n − 2)/3! x³ + …",
          "General term for (1 + x)ⁿ: [n(n − 1)…(n − r + 1)/r!] xʳ.",
        ],
        warning: "Valid only for |x| < 1. For (a + bx)ⁿ, the range is |bx/a| < 1.",
      },
      {
        heading: "3. Approximations",
        points: [
          "Write the number as 1 + x or 1 − x with a small x, then use the first few terms.",
          "Square roots are powers ½; cube roots are powers 1/3.",
        ],
      },
    ],
    likely: [
      { question: "How many terms does the expansion of (a + b)⁶ have?", answer: "Seven, since n + 1 = 7." },
      { question: "For which values of x is the expansion of (1 + x)⁻¹ valid?", answer: "|x| < 1, that is −1 < x < 1." },
      { question: "What is the general term of (a + b)ⁿ for a positive whole number n?", answer: "C(n, r) aⁿ⁻ʳ bʳ." },
      { question: "What is the coefficient of x in (1 + x)ⁿ?", answer: "n." },
      { question: "Before expanding (a + bx)⁻², what do you take out?", answer: "The factor a⁻² (a to the power −2)." },
      { question: "What is √(1 − x) written as a series, to two terms?", answer: "1 − x/2." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The expansion of (a + b)⁷ has how many terms?", options: ["7", "14", "8", "49"], answer: "C", explanation: "For a positive whole number n, there are n + 1 terms, so 7 + 1 = 8." },
    { number: 2, kind: "Objective", prompt: "The coefficient of x² in the expansion of (1 + x)⁵ is", options: ["10", "5", "20", "25"], answer: "A", explanation: "C(5, 2) = 5 × 4 ÷ 2 = 10." },
    { number: 3, kind: "Objective", prompt: "The constant term in the expansion of (2 + x)⁴ is", options: ["16", "8", "24", "32"], answer: "A", explanation: "Setting x = 0 leaves 2⁴ = 16." },
    { number: 4, kind: "Objective", prompt: "In the expansion of (2 + x)⁴, the coefficient of x³ is", options: ["4", "8", "24", "32"], answer: "B", explanation: "The term is C(4, 3) × 2 × x³ = 4 × 2 = 8, so the coefficient is 8." },
    { number: 5, kind: "Objective", prompt: "The general term, the (r + 1)th term, of (a + b)ⁿ for a positive whole number n is", options: ["C(n, r) aʳ bⁿ⁻ʳ", "C(n, r) aⁿ⁻ʳ bʳ", "n! aⁿ bʳ", "C(n, r) (a + b)ʳ"], answer: "B", explanation: "Each term has C(n, r) with the power of a equal to n − r and the power of b equal to r." },
    { number: 6, kind: "Objective", prompt: "The 5th term of the expansion of (2x − 3)⁸ is", options: ["70x⁴", "−90,720x⁴", "1,296x⁴", "90,720x⁴"], answer: "D", explanation: "C(8, 4)(2x)⁴(−3)⁴ = 70 × 16 × 81 x⁴ = 90,720x⁴." },
    { number: 7, kind: "Objective", prompt: "For the expansion of (1 + 3x)⁻¹ to be valid, x must satisfy", options: ["x > 1", "x < 3", "−1/3 < x < 1/3", "−1 < x < 1"], answer: "C", explanation: "The expansion of (1 + y)⁻¹ needs |y| < 1, so |3x| < 1, which gives −1/3 < x < 1/3." },
    { number: 8, kind: "Objective", prompt: "The coefficient of x in the expansion of √(1 + x) is", options: ["1", "−1/2", "1/8", "1/2"], answer: "D", explanation: "For (1 + x)½, the coefficient of x is n = ½." },
    { number: 9, kind: "Objective", prompt: "The coefficient of x² in the expansion of √(1 − x) is", options: ["−1/8", "1/8", "−1/2", "1/4"], answer: "A", explanation: "The coefficient of x² is n(n − 1)/2! = (½)(−½)/2 = −1/8, and (−x)² = x²." },
    { number: 10, kind: "Objective", prompt: "The expansion of (1 − 2x) to the power 3/2 is valid for values of x where", options: ["x < 0", "|x| < 2", "|x| < 1/2", "all real values of x"], answer: "C", explanation: "The fractional power needs |2x| < 1, so |x| < 1/2." },
    { number: 11, kind: "Objective", prompt: "Which of these expansions is valid for all real values of x?", options: ["(1 + x)⁻¹", "(1 + x)⁵", "√(1 + x)", "(1 + 2x)⁻³"], answer: "B", explanation: "A positive whole-number power gives a finite expansion, with no restriction on x." },
    { number: 12, kind: "Objective", prompt: "The coefficient of x² in the expansion of (1 + x)⁻³ is", options: ["−3", "3", "6", "−6"], answer: "C", explanation: "n(n − 1)/2! = (−3)(−4)/2 = 6." },
    { number: 13, kind: "Objective", prompt: "Using the first two terms of √(1 − x) with x = 0.01, the value of √0.99 is approximately", options: ["0.99", "0.995", "0.985", "1.005"], answer: "B", explanation: "1 − 0.01/2 = 0.995, which agrees with √0.99 = 0.99499 to 3 decimal places." },
    { number: 14, kind: "Objective", prompt: "The first three terms of (1 + 2x)⁻² in ascending powers of x are", options: ["1 + 4x + 12x²", "1 − 4x + 4x²", "1 − 2x + 4x²", "1 − 4x + 12x²"], answer: "D", explanation: "The terms are 1, (−2)(2x) = −4x, and 3(2x)² = 12x²." },
    { number: 15, kind: "Objective", prompt: "The coefficient of x³ in the expansion of (1 − x)⁻¹ is", options: ["1", "0", "−1", "3"], answer: "A", explanation: "(1 − x)⁻¹ = 1 + x + x² + x³ + …, so the coefficient of x³ is 1." },
    { number: 16, kind: "Theory", prompt: "Expand (1 + x)⁵ and use the expansion to find 1.01⁵ correct to 4 decimal places.", answer: "The expansion is 1 + 5x + 10x² + 10x³ + 5x⁴ + x⁵. Put x = 0.01: 1 + 0.05 + 0.001 + 0.00001 + 0.00000005 = 1.05101005, which is 1.0510 to 4 decimal places. Check: 1.01² = 1.0201, 1.01³ = 1.030301, 1.01⁴ = 1.04060401 and 1.01⁵ = 1.0510100501." },
    { number: 17, kind: "Theory", prompt: "Find the coefficient of x⁴ in the expansion of (2 − x)⁶.", answer: "The general term is C(6, r) 2⁶⁻ʳ (−x)ʳ. For x⁴, r = 4, so the term is C(6, 4) × 2² × (−x)⁴ = 15 × 4 × x⁴. The coefficient is 60. Check: (−x)⁴ = x⁴ is positive, and C(6, 4) = C(6, 2) = 15." },
    { number: 18, kind: "Theory", prompt: "Expand (1 − 2x)⁻¹ as far as the term in x³, and state the range of x for which the expansion is valid.", answer: "Put y = −2x in (1 + y)⁻¹ = 1 − y + y² − y³ + …. This gives (1 − 2x)⁻¹ = 1 + 2x + 4x² + 8x³ + …. The expansion is valid for |2x| < 1, so −1/2 < x < 1/2. Check: (1 − 2x)(1 + 2x + 4x² + 8x³) = 1 − 16x⁴, which is 1 up to x³." },
    { number: 19, kind: "Theory", prompt: "Explain why the expansion of (1 + x)ⁿ for a positive whole number n has n + 1 terms, but the expansion for a negative or fractional n never stops.", answer: "The coefficient C(n, r) contains the factor (n − n) when r is greater than n, so it is zero, and the terms after the (n + 1)th all vanish. For a negative or fractional n, the factor (n − r + 1) is never zero, so every coefficient is non-zero and the series goes on without end. Check with C(4, 5) = 0, since the factor (4 − 4) appears." },
    { number: 20, kind: "Theory", prompt: "Use the first three terms of the expansion of ∛(8 + 2x) to estimate ∛10. Compare with the value 2.1544 from a calculator.", answer: "Write ∛(8 + 2x) = 2(1 + x/4) to the power 1/3. Put x = 1, which gives 8 + 2 = 10. The expansion is 2 + x/6 − x²/72 + …, valid for |x| < 4. With x = 1, the estimate is 2 + 1/6 − 1/72 = 2.1528, to 4 decimal places. The calculator value 2.1544 differs by about 0.002, which is the size of the omitted terms." },
  ] as PracticeQuestion[],
};
