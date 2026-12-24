import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondMathematicsWeek6: Lesson = {
  id: "ss2-second-mathematics-week-6",
  week: "Week 06",
  title: "Algebraic fractions",
  subtitle: "Simplify algebraic fractions, add, subtract, multiply and divide them, find values that make a fraction undefined, and solve equations with fractions.",
  source: "Written by Edify for the SS2 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Simplify an algebraic fraction to its lowest terms by factorising the numerator and the denominator.",
    "Add and subtract algebraic fractions by finding the lowest common denominator.",
    "Multiply and divide algebraic fractions, cancelling common factors first.",
    "Find the value of the variable that makes a fraction undefined.",
    "Solve equations that contain algebraic fractions, and check the answers against the restrictions.",
  ],
  sections: [
    {
      heading: "1. Simplifying an algebraic fraction",
      paragraphs: [
        "An algebraic fraction is a fraction whose numerator or denominator contains a variable. To simplify it, factorise the top and the bottom, then cancel any factor that appears in both. A factor is a quantity multiplied in the expression, so x − 3 is a factor of x² − 9, because x² − 9 = (x − 3)(x + 3).",
        "Example: simplify (x² − 9)/(x + 3). Step 1: factorise the numerator, x² − 9 = (x − 3)(x + 3). Step 2: cancel the factor (x + 3), giving x − 3. Restriction: the original fraction is undefined when x = −3, so x ≠ −3. Check: at x = 1, the original gives (1 − 9)/(1 + 3) = −8/4 = −2, and the simplified form gives 1 − 3 = −2, which agrees.",
        "Example: simplify (x² + 2x)/(x² − 4). Step 1: factorise, so x² + 2x = x(x + 2) and x² − 4 = (x − 2)(x + 2). Step 2: cancel (x + 2), giving x/(x − 2). Check: at x = 1, the original gives 3/(−3) = −1 and the result gives 1/(−1) = −1.",
      ],
      points: [
        "Only factors can be cancelled, not individual terms.",
        "State the values of x that make the original denominator zero.",
      ],
    },
    {
      heading: "2. Adding and subtracting algebraic fractions",
      paragraphs: [
        "To add or subtract fractions, write each over the lowest common denominator (LCD), which is the smallest expression that all the denominators divide into exactly. For denominators that have no common factor, the LCD is their product.",
        "Example: write 2/(x + 1) + 3/(x − 2) as a single fraction. Step 1: the LCD is (x + 1)(x − 2). Step 2: the numerator is 2(x − 2) + 3(x + 1) = 2x − 4 + 3x + 3 = 5x − 1. Step 3: the answer is (5x − 1)/((x + 1)(x − 2)). Check: at x = 0, the original gives 2/1 + 3/(−2) = 2 − 1.5 = 0.5, and the answer gives −1/((1)(−2)) = 0.5, which agrees.",
        "Example: 1/(x − 1) − 1/(x + 1). The LCD is (x − 1)(x + 1). The numerator is (x + 1) − (x − 1) = 2, so the answer is 2/(x² − 1). Check: at x = 2, the original gives 1 − 1/3 = 2/3, and 2/(4 − 1) = 2/3.",
      ],
      points: [
        "Multiply each numerator by the factor missing from its denominator.",
        "Take care with the minus sign in front of a whole numerator.",
      ],
    },
    {
      heading: "3. Multiplying and dividing algebraic fractions",
      paragraphs: [
        "To multiply fractions, multiply the numerators and multiply the denominators, cancelling common factors first. To divide, turn the second fraction upside down and multiply.",
        "Example: (x/(x + 2)) × ((x² − 4)/(3x)). Step 1: factorise x² − 4 = (x − 2)(x + 2). Step 2: the expression is x(x − 2)(x + 2)/((x + 2) × 3x). Cancel x and (x + 2), giving (x − 2)/3. Check: at x = 4, the original gives (4/6) × (12/12) = 2/3, and (4 − 2)/3 = 2/3.",
        "Example: (2/(x − 1)) ÷ (4/(x² − 1)). Turn the second fraction over: (2/(x − 1)) × ((x² − 1)/4). Factorise x² − 1 = (x − 1)(x + 1). Cancel (x − 1) and divide 2 by 4 to get the result (x + 1)/2. Check: at x = 3, the original gives 1 ÷ (4/8) = 2 and (3 + 1)/2 = 2.",
      ],
    },
    {
      heading: "4. Values that make a fraction undefined",
      paragraphs: [
        "A fraction is undefined when its denominator is zero, because division by zero is not allowed. For the expression y = b/(ax + c), the denominator is zero when ax + c = 0, so the value of x that makes y undefined is x = −c/a.",
        "Example: y = 6/(2x − 4) is undefined when 2x − 4 = 0, so 2x = 4 and x = 2. Check: substitute x = 2 into the denominator, 2(2) − 4 = 0, so the fraction is undefined there. Substitute x = −2 instead: 2(−2) − 4 = −8, which is not zero, so the fraction is defined.",
        "Example: y = (x + 3)/(x² − 9) is undefined when x² − 9 = 0, which gives (x − 3)(x + 3) = 0, so x = 3 or x = −3. Both values must be excluded. Check: 3² − 9 = 0 and (−3)² − 9 = 0.",
      ],
      points: [
        "Set the denominator equal to zero and solve.",
        "A factor that cancels does not stop the restriction from applying to the original fraction.",
      ],
    },
    {
      heading: "5. Equations involving fractions",
      paragraphs: [
        "To solve an equation with fractions, multiply both sides by the lowest common denominator to clear the fractions. Then solve the resulting equation as usual, and reject any value that makes an original denominator zero.",
        "Example: solve 3/(x + 1) = 2/(x − 1). Step 1: cross-multiply, so 3(x − 1) = 2(x + 1). Step 2: expand, giving 3x − 3 = 2x + 2, so x = 5. Check: at x = 5, the left side is 3/6 = ½ and the right side is 2/4 = ½, which agrees. The values x = 1 and x = −1 are excluded, and 5 is not one of them.",
        "Example: solve 1/x + 1/2 = 3/4. Multiply every term by 4x: 4 + 2x = 3x, so x = 4. Check: 1/4 + 1/2 = 3/4 ✓.",
        "Example: solve x/2 + 2/x = 3. Multiply every term by 2x to get x² + 4 = 6x, so x² − 6x + 4 = 0. The formula gives x = (6 ± √20)/2 = 3 ± √5. Check: for x = 3 + √5 ≈ 5.236, x/2 ≈ 2.618 and 2/x ≈ 0.382, and their sum is 3.000.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Only common factors can be cancelled; you cannot cancel terms that are added or subtracted.",
    "Restrictions on x come from the original denominator, even after cancelling.",
    "For b/(ax + c), the fraction is undefined when x = −c/a.",
    "Multiplying an equation by the LCD can create a false solution, so every answer must be checked.",
    "The expression (x − 3)(x + 3) is zero when x = 3 or x = −3.",
    "A minus sign before a whole numerator applies to every term in it.",
  ],
  summary:
    "Simplify an algebraic fraction by factorising and cancelling common factors, and state the values of x that make the denominator zero. Add and subtract by writing each fraction over the lowest common denominator, and multiply or divide by cancelling first. A fraction is undefined when its denominator is zero, so find those values before you solve. To solve an equation with fractions, multiply by the LCD, solve, and check every answer against the restrictions.",
  quick: {
    intro: "Week 6 revision sheet. Algebraic fractions.",
    blocks: [
      {
        heading: "1. Simplifying and combining",
        points: [
          "Factorise the top and bottom, then cancel common factors.",
          "Add or subtract over the lowest common denominator.",
        ],
        warning: "You cannot cancel a term that is added or subtracted, only a factor.",
      },
      {
        heading: "2. Multiplying and dividing",
        points: [
          "Cancel first, then multiply the tops and the bottoms.",
          "To divide, turn the second fraction over and multiply.",
        ],
      },
      {
        heading: "3. Undefined values and equations",
        points: [
          "A fraction is undefined when its denominator is zero.",
          "Multiply every term by the LCD, solve, then check the restrictions.",
        ],
      },
    ],
    likely: [
      { question: "Simplify (x² − 9)/(x + 3).", answer: "x − 3" },
      { question: "Simplify (x² + 2x)/(x² − 4).", answer: "x/(x − 2)" },
      { question: "For y = 6/(2x − 4), which value of x makes y undefined?", answer: "x = 2" },
      { question: "Solve 1/x + 1/2 = 3/4.", answer: "x = 4" },
      { question: "What is the lowest common denominator of 1/(x − 1) and 1/(x + 1)?", answer: "(x − 1)(x + 1)" },
      { question: "Find (x − 2)/3 when x = 4.", answer: "2/3" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Simplify (x² − 9)/(x + 3).", options: ["x + 3", "x − 9", "x² − 3", "x − 3"], answer: "D", explanation: "x² − 9 = (x − 3)(x + 3). Cancel the factor (x + 3) to get x − 3. Check: at x = 1, the original gives −8/4 = −2, and 1 − 3 = −2." },
    { number: 2, kind: "Objective", prompt: "Simplify (x² + 2x)/(x² − 4).", options: ["(x + 2)/(x − 2)", "x/(x − 2)", "x/(x + 2)", "2/(x − 2)"], answer: "B", explanation: "The numerator is x(x + 2) and the denominator is (x − 2)(x + 2). Cancel (x + 2) to get x/(x − 2). Check: at x = 1, both the original and x/(x − 2) give −1." },
    { number: 3, kind: "Objective", prompt: "Write 2/(x + 1) + 3/(x − 2) as a single fraction.", options: ["(5x − 1)/((x + 1)(x − 2))", "(5x + 1)/((x + 1)(x − 2))", "5/((x + 1)(x − 2))", "(5x − 1)/(x² − 1)"], answer: "A", explanation: "The numerator is 2(x − 2) + 3(x + 1) = 5x − 1, over the LCD (x + 1)(x − 2). Check: at x = 0, the original gives 2 − 1.5 = 0.5, and the answer gives −1/(−2) = 0.5." },
    { number: 4, kind: "Objective", prompt: "Simplify 1/(x − 1) − 1/(x + 1).", options: ["0", "−2/(x² − 1)", "2/(x² − 1)", "1/(x² − 1)"], answer: "C", explanation: "Over the LCD (x − 1)(x + 1), the numerator is (x + 1) − (x − 1) = 2. So the result is 2/(x² − 1). Check: at x = 2, the original gives 1 − 1/3 = 2/3, and 2/(4 − 1) = 2/3." },
    { number: 5, kind: "Objective", prompt: "Simplify (x/(x + 2)) × ((x² − 4)/(3x)).", options: ["(x + 2)/3", "(x − 2)/(3x)", "(x − 2)/3", "x/3"], answer: "C", explanation: "Factorise x² − 4 = (x − 2)(x + 2). Cancel x and (x + 2) to get (x − 2)/3. Check: at x = 4, the original gives (4/6)(12/12) = 2/3, and (4 − 2)/3 = 2/3." },
    { number: 6, kind: "Objective", prompt: "Simplify (2/(x − 1)) ÷ (4/(x² − 1)).", options: ["(x + 1)/2", "2(x + 1)", "(x − 1)/2", "(x + 1)/8"], answer: "A", explanation: "Turn the second fraction over: (2/(x − 1)) × ((x − 1)(x + 1)/4). Cancel (x − 1) to get 2(x + 1)/4 = (x + 1)/2. Check: at x = 3, the original gives 1 ÷ ½ = 2 and (3 + 1)/2 = 2." },
    { number: 7, kind: "Objective", prompt: "For the fraction 6/(2x − 4), which value of x makes it undefined?", options: ["−2", "4", "−4", "2"], answer: "D", explanation: "The fraction is undefined when 2x − 4 = 0, so 2x = 4 and x = 2. Check: at x = 2, the denominator is 2(2) − 4 = 0. At x = −2 the denominator is −8, so that value is allowed." },
    { number: 8, kind: "Objective", prompt: "For the expression (x + 3)/(x² − 9), which values of x make it undefined?", options: ["x = 9", "x = 3 and x = −3", "x = 3 only", "x = −3 only"], answer: "B", explanation: "The denominator x² − 9 = (x − 3)(x + 3) is zero when x = 3 or x = −3. Check: 3² − 9 = 0 and (−3)² − 9 = 0, so both values must be excluded." },
    { number: 9, kind: "Objective", prompt: "Solve the equation 3/(x + 1) = 2/(x − 1).", options: ["−5", "1", "5", "2"], answer: "C", explanation: "Cross-multiply: 3(x − 1) = 2(x + 1), so 3x − 3 = 2x + 2 and x = 5. Check: 3/6 = ½ and 2/4 = ½, so both sides are equal." },
    { number: 10, kind: "Objective", prompt: "Solve the equation 1/x + 1/2 = 3/4.", options: ["2", "−4", "1.5", "4"], answer: "D", explanation: "Multiply every term by 4x: 4 + 2x = 3x, so x = 4. Check: 1/4 + 1/2 = 3/4, which is correct." },
    { number: 11, kind: "Objective", prompt: "Simplify (x + 2)/(x² − 4), where x ≠ 2 and x ≠ −2.", options: ["(x + 2)/(x − 2)", "1/(x + 2)", "1/(x − 2)", "x/(x − 2)"], answer: "C", explanation: "Write x² − 4 = (x − 2)(x + 2). Cancel (x + 2), leaving 1/(x − 2). Check: at x = 3, the original gives 5/5 = 1 and 1/(3 − 2) = 1." },
    { number: 12, kind: "Objective", prompt: "Write 1/(2x) + 1/(3x) as a single fraction in its lowest terms.", options: ["2/(5x)", "5/(6x)", "1/(6x²)", "5/x"], answer: "B", explanation: "The lowest common denominator is 6x. Then 1/(2x) = 3/(6x) and 1/(3x) = 2/(6x), so the sum is 5/(6x). Check: at x = 1, the original gives ½ + ⅓ = 5/6, and 5/6 agrees." },
    { number: 13, kind: "Objective", prompt: "Find the value of (x² − 1)/(x − 1) when x = 4.", options: ["5", "15", "4", "3"], answer: "A", explanation: "Factorise: (x² − 1)/(x − 1) = (x + 1) for x ≠ 1. At x = 4, the value is 5. Check: the original gives (16 − 1)/(4 − 1) = 15/3 = 5." },
    { number: 14, kind: "Objective", prompt: "Solve the equation 2/x = 1/3.", options: ["2/3", "3", "6", "1/6"], answer: "C", explanation: "Cross-multiply: 2 × 3 = 1 × x, so x = 6. Check: 2/6 = 1/3, which is correct." },
    { number: 15, kind: "Objective", prompt: "Which value of x makes the fraction (3x + 6)/(x − 5) undefined?", options: ["−5", "−2", "5", "2"], answer: "C", explanation: "The denominator x − 5 is zero when x = 5. Check: at x = 5, the denominator is 0, so the fraction is undefined. At x = −2, the denominator is −7, so the fraction is defined." },
    { number: 16, kind: "Theory", prompt: "Simplify (x² − 4x + 4)/(x² − 4) and state the values of x for which the original expression is undefined.", answer: "Factorise the numerator: (x − 2)². The denominator is (x − 2)(x + 2). Cancel one factor of (x − 2) to get (x − 2)/(x + 2). The original is undefined when x = 2 or x = −2. Check: at x = 0, the original gives 4/(−4) = −1, and (0 − 2)/(0 + 2) = −1." },
    { number: 17, kind: "Theory", prompt: "Write 3/(x + 2) − 2/(x − 1) as a single fraction and check it at x = 0.", answer: "The LCD is (x + 2)(x − 1). The numerator is 3(x − 1) − 2(x + 2) = 3x − 3 − 2x − 4 = x − 7. So the answer is (x − 7)/((x + 2)(x − 1)). Check: at x = 0, the original gives 3/2 − 2/(−1) = 3.5, and (0 − 7)/((2)(−1)) = 3.5." },
    { number: 18, kind: "Theory", prompt: "Solve the equation x/2 + 2/x = 3, leaving the answers in surd form, and check one of them.", answer: "Multiply every term by 2x: x² + 4 = 6x, so x² − 6x + 4 = 0. By the formula, x = (6 ± √20)/2 = 3 ± √5. Check: for x = 3 − √5 ≈ 0.764, x/2 ≈ 0.382 and 2/x ≈ 2.618, and their sum is 3.000, which matches 3." },
    { number: 19, kind: "Theory", prompt: "The average cost of making x items in Mrs Bello’s shop is (2,000 + 50x)/x naira, where ₦2,000 is a fixed cost and ₦50 is the cost of each item. Find the average cost when x = 50, and check your answer.", answer: "Substitute x = 50: the average cost is (2,000 + 50 × 50)/50 = (2,000 + 2,500)/50 = 4,500/50 = ₦90. Check: the total cost is ₦4,500 for 50 items, and 4,500 ÷ 50 = 90." },
    { number: 20, kind: "Theory", prompt: "Explain why x = 2 must be excluded when the expression (x² − 4)/(x − 2) is simplified to x + 2.", answer: "At x = 2 the original expression has denominator 2 − 2 = 0, so it is undefined. The simplified form x + 2 would give 4 at x = 2, but the original does not have a value there. So the restriction x ≠ 2 must be stated. Check: at x = 3, the original gives (9 − 4)/(3 − 2) = 5, and x + 2 = 5." },
  ] as PracticeQuestion[],
};
