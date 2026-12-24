import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondMathematicsWeek1: Lesson = {
  id: "ss2-second-mathematics-week-1",
  week: "Week 01",
  title: "Revision of First Term work",
  subtitle: "Revise standard form, logarithms of numbers less than 1, percentage error, progressions, quadratic equations and simultaneous equations.",
  source: "Written by Edify for the SS2 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Write numbers in standard form and multiply numbers written in standard form.",
    "Find the logarithm of a number less than 1 using its characteristic and mantissa.",
    "Round numbers to a given accuracy and calculate percentage error.",
    "Find the nth term and the sum of an arithmetic progression, and of a geometric progression including its sum to infinity.",
    "Solve quadratic equations by completing the square and by the formula.",
    "Solve simultaneous linear equations by elimination, substitution and graphs.",
  ],
  sections: [
    {
      heading: "1. Standard form and logarithms of numbers less than 1",
      paragraphs: [
        "Standard form writes a number as a × 10ⁿ, where a is at least 1 and less than 10, and n is a whole number. To write 0.00472 in standard form, move the decimal point 3 places to the right to get 4.72. The original number is less than 1, so the power of 10 is negative: 0.00472 = 4.72 × 10⁻³.",
        "Check: dividing 4.72 by 1000 moves the decimal point 3 places to the left, giving 0.00472. This agrees with the answer.",
        "To multiply numbers in standard form, multiply the numbers and add the powers of 10. (3 × 10⁴) × (2 × 10⁵) = (3 × 2) × 10⁴⁺⁵ = 6 × 10⁹. Check: 30 000 × 200 000 = 6 000 000 000, which is 6 × 10⁹.",
        "The logarithm of a number has a whole-number part, the characteristic, and a decimal part, the mantissa. For a number written as a × 10ⁿ, log (a × 10ⁿ) = log a + n. When the number is less than 1, the characteristic is negative, but the mantissa stays positive. Write the result as −2 + 0.3010, not as a single negative decimal, so both parts stay clear.",
        "Example: find log 0.02, given that log 2 = 0.3010. Step 1: 0.02 = 2 × 10⁻². Step 2: log 0.02 = log 2 + (−2) = 0.3010 − 2. Step 3: 0.3010 − 2 = −1.6990. Check: −1.6990 + 2 = 0.3010, which is log 2. Second method: log 0.02 = log 2 − log 100 = 0.3010 − 2 = −1.6990.",
        "Simple logarithmic equations work the same way in reverse. If log x = 2, then x = 10² = 100. Check: log 100 = log 10² = 2, which agrees.",
      ],
      points: [
        "Standard form: 1 ≤ a < 10 and n is a whole number.",
        "A number less than 1 has a negative power of 10.",
        "Multiply the numbers, then add the powers.",
      ],
    },
    {
      heading: "2. Approximation and percentage error",
      paragraphs: [
        "To approximate a number, round it to a stated number of decimal places or significant figures. Round 7.2 to the nearest whole number: it becomes 7, because 0.2 is less than 0.5. Round 5.9: it becomes 6, because 0.9 is 0.5 or more. So 7.2 × 5.9 is approximately 7 × 6 = 42. The exact product is 42.48, so the approximation is close.",
        "The error in a measurement is the difference between the measured value and the true value. Percentage error = (error ÷ true value) × 100%. The true value is always the divisor, not the measured value.",
        "Example: a rod of true length 25 cm is measured as 24.5 cm. Step 1: error = 25 − 24.5 = 0.5 cm. Step 2: percentage error = 0.5 ÷ 25 × 100 = 2%. Check: 2% of 25 is 0.02 × 25 = 0.5, and 25 − 0.5 = 24.5, which is the measured length.",
      ],
      points: [
        "Round to a stated accuracy before you multiply.",
        "Percentage error = (error ÷ true value) × 100%.",
      ],
    },
    {
      heading: "3. Arithmetic progressions",
      paragraphs: [
        "An arithmetic progression (AP) is a list of numbers in which each term is found by adding a fixed number, the common difference d, to the term before. In 5, 9, 13, 17, 21, ..., the first term a is 5 and d = 9 − 5 = 4.",
        "The nth term is Tn = a + (n − 1)d. The sum of the first n terms is Sn = n/2 × (2a + (n − 1)d). If the last term l is known, Sn = n/2 × (a + l).",
        "Example: find the 20th term and the sum of the first 20 terms of 5, 9, 13, .... Step 1: T20 = 5 + (20 − 1) × 4 = 5 + 76 = 81. Step 2: S₂₀ = 20/2 × (2 × 5 + 19 × 4) = 10 × (10 + 76) = 10 × 86 = 860. Check: the second method uses l = 81, so S₂₀ = 20/2 × (5 + 81) = 10 × 86 = 860, which agrees.",
      ],
      table: {
        caption: "Formulas for progressions",
        head: ["Progression", "nth term", "Sum of the first n terms"],
        rows: [
          ["AP", "a + (n − 1)d", "n/2 × (2a + (n − 1)d)"],
          ["GP", "a × rⁿ⁻¹", "a(rⁿ − 1)/(r − 1), when r is greater than 1"],
        ],
      },
    },
    {
      heading: "4. Geometric progressions",
      paragraphs: [
        "A geometric progression (GP) is a list in which each term is found by multiplying the term before by a fixed number, the common ratio r. In 3, 6, 12, 24, ..., the first term a is 3 and r = 6 ÷ 3 = 2.",
        "Example: find the 6th term and the sum of the first 6 terms of 3, 6, 12, .... Step 1: T6 = 3 × 2⁵ = 3 × 32 = 96. Check: the list 3, 6, 12, 24, 48, 96 has 96 as its sixth term. Step 2: S6 = 3(2⁶ − 1)/(2 − 1) = 3 × 63 = 189. Check: 3 + 6 + 12 + 24 + 48 + 96 = 189.",
        "When the common ratio is between −1 and 1, the terms get smaller and the sum settles towards a fixed value. This is the sum to infinity, S∞ = a/(1 − r). Example: 8, 4, 2, 1, ... has a = 8 and r = ½. S∞ = 8 ÷ (1 − ½) = 8 ÷ ½ = 16. Check: the first four terms add to 15, and the rest, ½ + ¼ + 1/8 + ..., add to 1. So the total is 15 + 1 = 16.",
      ],
      points: [
        "A GP has a common ratio, r = second term ÷ first term.",
        "The sum to infinity exists only when −1 < r < 1.",
      ],
    },
    {
      heading: "5. Quadratic equations: completing the square and the formula",
      paragraphs: [
        "A quadratic equation has the form ax² + bx + c = 0, where a is not zero. To solve x² + 6x + 1 = 0 by completing the square, first move the constant: x² + 6x = −1. Half of 6 is 3, so add 3² = 9 to both sides: x² + 6x + 9 = 8, which is (x + 3)² = 8. Take the square root: x + 3 = ±√8 = ±2√2. So x = −3 ± 2√2.",
        "Completing the square also finds the constant that makes a quadratic a perfect square. For x² + 10x + k to be a perfect square, k = (10 ÷ 2)² = 25, so x² + 10x + 25 = (x + 5)². Check: expanding (x + 5)² gives x² + 10x + 25, which is correct.",
        "The difference of two squares is a special factorisation: x² − 9 = (x − 3)(x + 3). Check: expanding (x − 3)(x + 3) gives x² + 3x − 3x − 9 = x² − 9.",
        "The formula gives the same answer. For ax² + bx + c = 0, x = (−b ± √(b² − 4ac)) ÷ 2a. With a = 1, b = 6 and c = 1: x = (−6 ± √32) ÷ 2 = (−6 ± 4√2) ÷ 2 = −3 ± 2√2.",
        "Check by substitution: take x = −3 + 2√2. Then x² = 9 − 12√2 + 8 = 17 − 12√2 and 6x = −18 + 12√2. So x² + 6x + 1 = (17 − 12√2) + (−18 + 12√2) + 1 = 0.",
      ],
    },
    {
      heading: "6. Sum and product of roots, and simultaneous equations",
      paragraphs: [
        "For ax² + bx + c = 0, the sum of the roots is −b/a and the product of the roots is c/a. To form an equation from the roots 3 and 4, find the sum 7 and the product 12. Then the equation is x² − 7x + 12 = 0. Check: (x − 3)(x − 4) = x² − 7x + 12, and substituting x = 4 gives 16 − 28 + 12 = 0.",
        "Simultaneous linear equations: solve 2x + y = 7 and x − y = 2. By elimination, add the equations to get 3x = 9, so x = 3. Substitute into x − y = 2: 3 − y = 2, so y = 1. Check: 2(3) + 1 = 7 and 3 − 1 = 2. Second method, by substitution: y = 7 − 2x. Put this into x − y = 2 to get x − (7 − 2x) = 2, so 3x = 9 and x = 3, which agrees.",
        "On a graph, each linear equation is a straight line. The point where the two lines cross has coordinates that satisfy both equations, so it is the solution.",
        "Quadratic graphs work in the same way: the roots of x² − 2x − 3 = 0 are the points where the curve y = x² − 2x − 3 crosses the x-axis. Make a table for x = −2, −1, 0, 1, 2, 3, 4, which gives y = 5, 0, −3, −4, −3, 0, 5. The curve crosses the x-axis at x = −1 and x = 3. Check: (x + 1)(x − 3) = x² − 2x − 3.",
      ],
      points: [
        "Sum of roots = −b/a and product of roots = c/a.",
        "Elimination: make one unknown cancel by adding or subtracting.",
        "The intersection of two lines is the solution of the pair.",
      ],
      diagram: "Draw the lines y = x + 1 and y = 5 − x on the same axes, for x from 0 to 5. Mark the point where they cross, which is (2, 3).",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Standard form needs a between 1 and 10. 47.2 × 10⁻⁴ has the right value but is not in standard form.",
    "A negative characteristic does not make the mantissa negative: log 0.02 = −2 + 0.3010 = −1.6990.",
    "Percentage error divides by the true value, not by the measured value.",
    "In an AP, the 20th term uses (20 − 1)d, not 20d.",
    "A GP has a sum to infinity only when −1 < r < 1.",
    "The sum of the roots of ax² + bx + c = 0 is −b/a, so the sign changes.",
  ],
  summary:
    "Standard form uses a number between 1 and 10 times a power of 10, and a number less than 1 has a negative power. Percentage error is the error divided by the true value, multiplied by 100. An AP adds a common difference, and a GP multiplies by a common ratio, and each has formulas for the nth term and the sum. Quadratic equations are solved by completing the square or the formula, and simultaneous equations by elimination, substitution or a graph.",
  quick: {
    intro: "Week 1 revision sheet. First Term topics you need before the second term work.",
    blocks: [
      {
        heading: "1. Standard form and logarithms",
        points: [
          "Standard form: a × 10ⁿ with 1 ≤ a < 10.",
          "log (a × 10ⁿ) = log a + n, so a number less than 1 has a negative characteristic.",
        ],
        warning: "Keep the mantissa positive: −2 + 0.3010 = −1.6990.",
      },
      {
        heading: "2. Accuracy and progressions",
        points: [
          "Percentage error = (error ÷ true value) × 100%.",
          "AP: Tn = a + (n − 1)d and Sn = n/2 × (2a + (n − 1)d).",
          "GP: Tn = a × rⁿ⁻¹ and S∞ = a/(1 − r) when −1 < r < 1.",
        ],
      },
      {
        heading: "3. Quadratics and simultaneous equations",
        points: [
          "Completing the square: halve the coefficient of x and square it.",
          "Sum of roots = −b/a. Product of roots = c/a.",
          "Elimination: add or subtract the equations to remove one unknown.",
        ],
      },
    ],
    likely: [
      { question: "Write 0.00472 in standard form.", answer: "4.72 × 10⁻³" },
      { question: "What is the characteristic of log 0.00472?", answer: "−3" },
      { question: "What is the percentage error when 25 cm is measured as 24.5 cm?", answer: "2%" },
      { question: "What is the sum to infinity of 8, 4, 2, 1, ...?", answer: "16" },
      { question: "What is the sum of the roots of x² + 3x − 10 = 0?", answer: "−3" },
      { question: "Solve 2x + y = 7 and x − y = 2 for x.", answer: "x = 3" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Write 0.00472 in standard form.", options: ["4.72 × 10⁻³", "4.72 × 10⁻²", "4.72 × 10³", "4.72 × 10⁻⁴"], answer: "A", explanation: "Move the decimal point 3 places to the right to get 4.72, which lies between 1 and 10. The number is less than 1, so the power of 10 is −3. Check: dividing 4.72 by 1000 moves the point 3 places to the left, giving 0.00472." },
    { number: 2, kind: "Objective", prompt: "Calculate (3 × 10⁴) × (2 × 10⁵), giving the answer in standard form.", options: ["6 × 10⁸", "6 × 10⁹", "6 × 10¹⁰", "5 × 10⁹"], answer: "B", explanation: "Multiply the numbers: 3 × 2 = 6. Add the powers: 4 + 5 = 9. So the answer is 6 × 10⁹. Check: 30 000 × 200 000 = 6 000 000 000, which is 6 followed by nine zeros, so 6 × 10⁹ is correct." },
    { number: 3, kind: "Objective", prompt: "Given that log 2 = 0.3010, find log 0.02 to four decimal places.", options: ["−2.3010", "−1.6990", "−1.3010", "0.3010"], answer: "B", explanation: "0.02 = 2 × 10⁻². So log 0.02 = log 2 + (−2) = 0.3010 − 2 = −1.6990. Check: −1.6990 + 2 = 0.3010, which is log 2. Second method: log 0.02 = log 2 − log 100 = 0.3010 − 2 = −1.6990." },
    { number: 4, kind: "Objective", prompt: "Given that log 2 = 0.3010 and log 3 = 0.4771, find log 6.", options: ["0.1761", "0.9031", "1.7781", "0.7781"], answer: "D", explanation: "6 = 2 × 3, so log 6 = log 2 + log 3 = 0.3010 + 0.4771 = 0.7781. Check: 10 to the power 0.7781 is about 6. Second method: log 60 = log 6 + 1 = 1.7781, so log 6 is 0.7781." },
    { number: 5, kind: "Objective", prompt: "A rod of true length 25 cm is measured as 24.5 cm. What is the percentage error in the measurement?", options: ["0.5%", "2.04%", "2%", "5%"], answer: "C", explanation: "The error is 25 − 24.5 = 0.5 cm. Percentage error = 0.5 ÷ 25 × 100 = 2%. Check: 2% of 25 is 0.5, and 25 − 0.5 = 24.5, the measured length." },
    { number: 6, kind: "Objective", prompt: "Approximate 7.2 × 5.9 by rounding each number to the nearest whole number, then multiply.", options: ["48", "35", "42", "40"], answer: "C", explanation: "7.2 rounds to 7, since 0.2 is less than 0.5. 5.9 rounds to 6, since 0.9 is 0.5 or more. Then 7 × 6 = 42. Check: the exact product is 7.2 × 5.9 = 42.48, which is close to 42." },
    { number: 7, kind: "Objective", prompt: "The first term of an arithmetic progression is 5 and the common difference is 4. Find the 20th term.", options: ["81", "85", "77", "80"], answer: "A", explanation: "Tn = a + (n − 1)d, so T20 = 5 + 19 × 4 = 5 + 76 = 81. Check: the 5th term is 5 + 4 × 4 = 21, and the list 5, 9, 13, 17, 21 agrees." },
    { number: 8, kind: "Objective", prompt: "The first term of an arithmetic progression is 5 and the common difference is 4. Find the sum of the first 20 terms.", options: ["1620", "430", "900", "860"], answer: "D", explanation: "Sn = n/2 × (2a + (n − 1)d), so S₂₀ = 20/2 × (2 × 5 + 19 × 4) = 10 × 86 = 860. Check: the 20th term is 81, so S₂₀ = 20/2 × (5 + 81) = 10 × 86 = 860." },
    { number: 9, kind: "Objective", prompt: "The first three terms of a geometric progression are 3, 6 and 12. Find the 6th term.", options: ["192", "48", "96", "64"], answer: "C", explanation: "The first term is a = 3 and the common ratio is r = 6 ÷ 3 = 2. T6 = 3 × 2⁵ = 3 × 32 = 96. Check: the list 3, 6, 12, 24, 48, 96 has 96 as its sixth term." },
    { number: 10, kind: "Objective", prompt: "The first three terms of a geometric progression are 3, 6 and 12. Find the sum of the first six terms.", options: ["378", "192", "63", "189"], answer: "D", explanation: "S6 = a(r⁶ − 1)/(r − 1) = 3(2⁶ − 1)/(2 − 1) = 3 × 63 = 189. Check: 3 + 6 + 12 + 24 + 48 + 96 = 189." },
    { number: 11, kind: "Objective", prompt: "Find the sum to infinity of the geometric progression 8, 4, 2, 1, ....", options: ["8", "16", "32", "4"], answer: "B", explanation: "The common ratio is r = 4 ÷ 8 = ½, which is between −1 and 1, so the sum to infinity exists. S∞ = a/(1 − r) = 8 ÷ (1 − ½) = 8 ÷ ½ = 16. Check: the first four terms add to 15, and the rest, ½ + ¼ + 1/8 + ..., add to 1, giving 16." },
    { number: 12, kind: "Objective", prompt: "Solve x² + 6x + 1 = 0, giving the answers in surd form.", options: ["x = −6 ± 2√2", "x = 3 ± 2√2", "x = −3 ± 2√2", "x = −3 ± √10"], answer: "C", explanation: "Complete the square: x² + 6x = −1, add 9 to both sides, so (x + 3)² = 8 and x + 3 = ±2√2. Therefore x = −3 ± 2√2. Check: the formula gives x = (−6 ± √32) ÷ 2 = −3 ± 2√2. Substituting x = −3 + 2√2 gives 17 − 12√2 − 18 + 12√2 + 1 = 0." },
    { number: 13, kind: "Objective", prompt: "The roots of a quadratic equation are 2 and −5. What is the sum of the roots?", options: ["−3", "3", "7", "−7"], answer: "A", explanation: "The sum of the roots is 2 + (−5) = −3. Check: the product is 2 × (−5) = −10, so the equation is x² + 3x − 10 = 0, where −b/a = −3. Substituting x = 2 gives 4 + 6 − 10 = 0." },
    { number: 14, kind: "Objective", prompt: "Solve the simultaneous equations 2x + y = 7 and x − y = 2. What is the value of x?", options: ["3", "2", "1", "5"], answer: "A", explanation: "Add the equations: 3x = 9, so x = 3. Then y = 7 − 2(3) = 1. Check: 2(3) + 1 = 7 and 3 − 1 = 2, so both equations hold." },
    { number: 15, kind: "Objective", prompt: "The straight lines y = x + 1 and y = 5 − x are drawn on the same axes. At which point do they cross?", options: ["(2, 1)", "(3, 2)", "(1, 2)", "(2, 3)"], answer: "D", explanation: "At the crossing point, x + 1 = 5 − x, so 2x = 4, giving x = 2 and y = 3. Check: y = 2 + 1 = 3 and y = 5 − 2 = 3, so the point lies on both lines." },
    { number: 16, kind: "Theory", prompt: "Write 0.0472 as a × 10ⁿ, then find its logarithm to four decimal places, given that log 4.72 = 0.6739.", answer: "0.0472 = 4.72 × 10⁻². So log 0.0472 = log 4.72 + (−2) = 0.6739 − 2 = −1.3261. Check: −1.3261 + 2 = 0.6739, which is log 4.72. The characteristic is −2 and the mantissa is 0.6739." },
    { number: 17, kind: "Theory", prompt: "Find the sum of the first 30 terms of the arithmetic progression 2, 5, 8, .... Show each step.", answer: "The first term is a = 2 and the common difference is d = 3. The 30th term is l = 2 + 29 × 3 = 89. Then S₃₀ = 30/2 × (2 + 89) = 15 × 91 = 1365. Check: using S₃₀ = 30/2 × (2 × 2 + 29 × 3) = 15 × (4 + 87) = 15 × 91 = 1365, which agrees." },
    { number: 18, kind: "Theory", prompt: "Solve 2x² − 8x + 3 = 0 by completing the square. Leave the answer in surd form and check it.", answer: "Divide by 2: x² − 4x + 1.5 = 0. Then (x − 2)² − 4 + 1.5 = 0, so (x − 2)² = 2.5 and x = 2 ± √2.5. Since √2.5 = √10/2, the answer is x = (4 ± √10)/2. Check: the formula gives x = (8 ± √40)/4 = (4 ± √10)/2, the same. Substituting x ≈ 3.581 into 2x² − 8x + 3 gives approximately 0." },
    { number: 19, kind: "Theory", prompt: "Solve 3x + 2y = 12 and 5x − 2y = 4 by elimination. Show each step and check your answer.", answer: "Add the equations: 8x = 16, so x = 2. Substitute into 3x + 2y = 12: 6 + 2y = 12, so y = 3. Check: 3(2) + 2(3) = 12 and 5(2) − 2(3) = 4. Both equations hold, so x = 2 and y = 3." },
    { number: 20, kind: "Theory", prompt: "Explain how a graph is used to solve two simultaneous linear equations, and say what the solution means.", answer: "Draw each equation as a straight line on the same axes. Each line contains every point that satisfies its equation. The point where the two lines cross has coordinates that satisfy both equations at once, so its x and y values are the solution. If the lines are parallel, they never cross, so there is no solution to the pair." },
  ] as PracticeQuestion[],
};
