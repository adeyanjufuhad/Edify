import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondMathematicsWeek7: Lesson = {
  id: "ss2-second-mathematics-week-7",
  week: "Week 07",
  title: "Mid-term review",
  subtitle: "Recap weeks 1 to 6: standard form and logarithms, progressions, quadratic and simultaneous equations, lines and tangents, inequalities, trigonometry and algebraic fractions.",
  source: "Written by Edify for the SS2 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the rules for standard form, logarithms of numbers less than 1 and percentage error.",
    "Use the nth term and the sum formulas for arithmetic and geometric progressions, including the sum to infinity.",
    "Solve quadratic equations by completing the square, and solve simultaneous linear equations.",
    "Find gradients and intercepts, solve linear inequalities, and use the tangent and radius properties of a circle.",
    "Apply the sine and cosine rules, and simplify algebraic fractions.",
  ],
  sections: [
    {
      heading: "1. Standard form and logarithms",
      paragraphs: [
        "A number in standard form is written as a × 10ⁿ with 1 ≤ a < 10. The logarithm of a number splits into a characteristic and a mantissa, and log (a × 10ⁿ) = log a + n. For a number less than 1, the characteristic is negative.",
        "Worked example: find log 0.0036, given that log 6 = 0.7781. Step 1: 0.0036 = 36 × 10⁻⁴. Step 2: log 36 = log (6 × 6) = 2 × 0.7781 = 1.5562. Step 3: log 0.0036 = 1.5562 − 4 = −2.4438. Check: −2.4438 + 4 = 1.5562 = log 36, which is correct.",
        "Percentage error is (error ÷ true value) × 100%. The true value is always the divisor, so a measurement of 42 kg for a true mass of 40 kg has a percentage error of 2 ÷ 40 × 100 = 5%.",
      ],
      points: [
        "Standard form needs exactly one non-zero digit before the decimal point.",
        "Percentage error divides by the true value.",
      ],
    },
    {
      heading: "2. Arithmetic and geometric progressions",
      paragraphs: [
        "For an AP with first term a and common difference d, the nth term is a + (n − 1)d and the sum of n terms is n/2 × (2a + (n − 1)d). For a GP with first term a and common ratio r, the nth term is a × rⁿ⁻¹ and the sum of n terms is a(rⁿ − 1)/(r − 1) when r is greater than 1.",
        "Worked example: the sum of the first 5 terms of 2, 6, 18, ... is a = 2, r = 3, so S5 = 2(3⁵ − 1)/(3 − 1) = 2 × 242/2 = 242. Check: 2 + 6 + 18 + 54 + 162 = 242.",
        "For a GP with |r| less than 1, the sum to infinity is S∞ = a/(1 − r). Example: for 9, 3, 1, ..., S∞ = 9/(1 − ⅓) = 9/(⅔) = 13.5. Check: 9 + 3 + 1 = 13, and the remaining terms 1/3 + 1/9 + ... add to ½, giving 13.5.",
      ],
      table: {
        caption: "Progression formulas",
        head: ["Progression", "nth term", "Sum or sum to infinity"],
        rows: [
          ["AP", "a + (n − 1)d", "Sn = n/2 × (2a + (n − 1)d)"],
          ["GP", "a × rⁿ⁻¹", "Sn = a(rⁿ − 1)/(r − 1), or S∞ = a/(1 − r)"],
        ],
      },
    },
    {
      heading: "3. Quadratic and simultaneous equations",
      paragraphs: [
        "To solve x² − 8x + 5 = 0 by completing the square, write x² − 8x = −5. Half of −8 is −4, and (−4)² = 16. Add 16 to both sides: (x − 4)² = 11. So x − 4 = ±√11 and x = 4 ± √11. Check: (x − 4)² = x² − 8x + 16 = 11 gives x² − 8x + 5 = 0, which is the original equation.",
        "For ax² + bx + c = 0, the sum of the roots is −b/a and the product is c/a. For 2x² − 6x + 1 = 0, the sum is 6/2 = 3 and the product is 1/2.",
        "Simultaneous equations: solve x + y = 9 and 2x − y = 0. Add the equations: 3x = 9, so x = 3. Then y = 9 − 3 = 6. Check: 2(3) − 6 = 0 and 3 + 6 = 9, so both equations hold.",
      ],
      points: [
        "Completing the square: add the square of half the coefficient of x.",
        "Elimination: add or subtract the equations to remove one unknown.",
      ],
    },
    {
      heading: "4. Lines, inequalities and tangents",
      paragraphs: [
        "The gradient of the line through (−1, 4) and (3, −4) is (−4 − 4)/(3 − (−1)) = −8/4 = −2. The y-intercept is found from y = −2x + c. At x = −1, y = 4, so 4 = 2 + c and c = 2. The line is y = −2x + 2. Check: at x = 3, y = −6 + 2 = −4, which matches the point (3, −4).",
        "Solve the inequality 4 − 3x ≥ 2x − 11. Add 3x and 11 to both sides: 15 ≥ 5x, so x ≤ 3. Check: x = 3 gives 4 − 9 = −5 and 6 − 11 = −5, so −5 ≥ −5 is true. The largest integer satisfying the inequality is 3.",
        "Tangent: a circle has radius 9 cm, and an external point P is 15 cm from the centre. The tangent from P has length PT, where 9² + PT² = 15². So PT² = 225 − 81 = 144 and PT = 12 cm. Check: 9² + 12² = 81 + 144 = 225 = 15².",
      ],
    },
    {
      heading: "5. Trigonometry and algebraic fractions",
      paragraphs: [
        "The cosine rule for a side is c² = a² + b² − 2ab cos C. Example: a = 3, b = 5 and C = 60°. Then c² = 9 + 25 − 2 × 3 × 5 × ½ = 34 − 15 = 19, so c = √19 ≈ 4.36. Check: 3² + 5² − 2(3)(5)cos 60° = 19, using the same working.",
        "The sine rule is a/sin A = b/sin B = c/sin C. Use it when you know two angles and one side, or one side with its opposite angle and another angle.",
        "Algebraic fractions: simplify (x² − 4x)/(x² − 16). Factorise: x(x − 4)/((x − 4)(x + 4)). Cancel (x − 4) to get x/(x + 4), with x ≠ 4 and x ≠ −4. Check: at x = 2, the original gives (4 − 8)/(4 − 16) = 1/3, and x/(x + 4) = 2/6 = 1/3.",
      ],
      points: [
        "The cosine rule has the minus sign before 2ab cos C.",
        "Restrictions on x come from the original denominator.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The true value is the divisor for percentage error.",
    "For a GP, the sum to infinity exists only when −1 < r < 1.",
    "Completing the square adds the square of half the coefficient of x.",
    "The sum of the roots of ax² + bx + c = 0 is −b/a, which changes the sign of b.",
    "The cosine rule is a² = b² + c² − 2bc cos A, with a minus sign before 2bc cos A.",
    "Restrictions on algebraic fractions come from the original denominator, not the cancelled one.",
  ],
  summary:
    "Standard form and logarithms, percentage error, and progressions are the basis for number work, and each has a formula that is checked by listing terms. Quadratic equations are solved by completing the square, and simultaneous equations by elimination or substitution, and each answer is checked by substitution. Gradients, intercepts and inequalities describe lines and regions, and the tangent is perpendicular to the radius. The sine and cosine rules solve triangles, and algebraic fractions are simplified by factorising and cancelling.",
  quick: {
    intro: "Week 7 revision sheet. Weeks 1 to 6 in one page.",
    blocks: [
      {
        heading: "1. Number and progressions",
        points: [
          "Standard form: a × 10ⁿ with 1 ≤ a < 10.",
          "AP: a + (n − 1)d. GP: a × rⁿ⁻¹ and S∞ = a/(1 − r).",
        ],
      },
      {
        heading: "2. Equations and lines",
        points: [
          "Completing the square and the sum of roots −b/a.",
          "Gradient = change in y ÷ change in x. Dividing by a negative reverses an inequality.",
        ],
        warning: "Tangents are perpendicular to the radius at the point of contact.",
      },
      {
        heading: "3. Triangles and fractions",
        points: [
          "Sine rule: a/sin A = b/sin B. Cosine rule: a² = b² + c² − 2bc cos A.",
          "Factorise and cancel common factors in algebraic fractions.",
        ],
      },
    ],
    likely: [
      { question: "Write 0.0036 as a × 10ⁿ.", answer: "3.6 × 10⁻³" },
      { question: "What is the sum to infinity of 9, 3, 1, ...?", answer: "13.5" },
      { question: "Solve x² − 8x + 5 = 0 by completing the square.", answer: "x = 4 ± √11" },
      { question: "What is the gradient of the line through (−1, 4) and (3, −4)?", answer: "−2" },
      { question: "State the cosine rule for side c.", answer: "c² = a² + b² − 2ab cos C" },
      { question: "Simplify (x² − 4x)/(x² − 16).", answer: "x/(x + 4)" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Convert 0.0000725 into standard form.", options: ["7.25 × 10⁻⁴", "7.25 × 10⁴", "7.25 × 10⁵", "7.25 × 10⁻⁵"], answer: "D", explanation: "Move the decimal point 5 places to the right to get 7.25, so the power of 10 is −5. Check: 7.25 ÷ 100000 = 0.0000725." },
    { number: 2, kind: "Objective", prompt: "Calculate (4 × 10⁶) ÷ (8 × 10²), giving the answer in standard form.", options: ["5 × 10³", "5 × 10⁴", "2 × 10⁴", "5 × 10²"], answer: "A", explanation: "Divide the numbers, 4 ÷ 8 = 0.5, and subtract the powers, 6 − 2 = 4, to get 0.5 × 10⁴. In standard form this is 5 × 10³. Check: 4 000 000 ÷ 800 = 5000 = 5 × 10³." },
    { number: 3, kind: "Objective", prompt: "Use log 6 = 0.7781 to find the logarithm of 0.0036, correct to four decimal places.", options: ["−3.4438", "−2.4438", "−1.5562", "2.4438"], answer: "B", explanation: "0.0036 = 36 × 10⁻⁴ and log 36 = 2 log 6 = 1.5562. So log 0.0036 = 1.5562 − 4 = −2.4438. Check: −2.4438 + 4 = 1.5562 = log 36." },
    { number: 4, kind: "Objective", prompt: "A true mass of 40 kg is read as 42 kg on a scale. What is the percentage error in the reading?", options: ["4%", "4.76%", "2%", "5%"], answer: "D", explanation: "The error is 42 − 40 = 2 kg. Percentage error = 2 ÷ 40 × 100 = 5%. Check: 5% of 40 is 2, which is the error." },
    { number: 5, kind: "Objective", prompt: "Given the progression 7, 11, 15, ..., find its 15th term.", options: ["67", "63", "59", "56"], answer: "B", explanation: "T15 = a + 14d = 7 + 14 × 4 = 7 + 56 = 63. Check: the 14th term is 7 + 13 × 4 = 59, and adding 4 gives 63." },
    { number: 6, kind: "Objective", prompt: "Add up the first five terms of 2, 6, 18, 54, ....", options: ["242", "486", "244", "121"], answer: "A", explanation: "a = 2 and r = 3, so S5 = 2(3⁵ − 1)/(3 − 1) = 2 × 242/2 = 242. Check: 2 + 6 + 18 + 54 + 162 = 242." },
    { number: 7, kind: "Objective", prompt: "As the number of terms grows without limit, what does 9 + 3 + 1 + ... approach?", options: ["27", "13.5", "4.5", "12"], answer: "B", explanation: "The common ratio is r = ⅓, which lies between −1 and 1. So S∞ = 9/(1 − ⅓) = 9/(⅔) = 13.5. Check: 9 + 3 + 1 = 13, and the rest, 1/3 + 1/9 + ..., add to ½, giving 13.5." },
    { number: 8, kind: "Objective", prompt: "Find both values of x that satisfy x² − 8x + 5 = 0, leaving surds.", options: ["−4 ± √11", "4 ± √11", "8 ± √11", "4 ± √21"], answer: "B", explanation: "(x − 4)² − 16 + 5 = 0, so (x − 4)² = 11 and x = 4 ± √11. Check: (x − 4)² = x² − 8x + 16 = 11 gives x² − 8x + 5 = 0." },
    { number: 9, kind: "Objective", prompt: "For the equation 2x² − 6x + 1 = 0, what is the sum of the roots?", options: ["3", "½", "−6", "−3"], answer: "A", explanation: "The sum of the roots is −b/a = −(−6)/2 = 3. Check: the product of the roots is c/a = ½, which is a different quantity." },
    { number: 10, kind: "Objective", prompt: "Find y when x + y = 9 and y = 2x.", options: ["3", "12", "9", "6"], answer: "D", explanation: "Add the equations: 3x = 9, so x = 3. Then y = 9 − 3 = 6. Check: 2(3) − 6 = 0 and 3 + 6 = 9." },
    { number: 11, kind: "Objective", prompt: "What is the y-intercept of the line 5x − 2y = 10?", options: ["5", "−2", "2", "−5"], answer: "D", explanation: "Put x = 0: −2y = 10, so y = −5. Check: 5(0) − 2(−5) = 10, which is correct." },
    { number: 12, kind: "Objective", prompt: "What is the largest integer x that satisfies 4 − 3x ≥ 2x − 11?", options: ["−3", "4", "3", "2"], answer: "C", explanation: "Solve: 15 ≥ 5x, so x ≤ 3. The largest integer is 3. Check: x = 4 gives −8 ≥ −3, which is false." },
    { number: 13, kind: "Objective", prompt: "A circle has radius 9 cm. A tangent is drawn from an external point P that is 15 cm from the centre. Find the length of the tangent.", options: ["6 cm", "24 cm", "12 cm", "18 cm"], answer: "C", explanation: "The tangent length t satisfies t² = 15² − 9² = 225 − 81 = 144, so t = 12 cm. Check: 9² + 12² = 225 = 15²." },
    { number: 14, kind: "Objective", prompt: "In triangle ABC, a = 3, b = 5 and angle C = 60°. Find the length of c.", options: ["√19", "4", "√34", "7"], answer: "A", explanation: "c² = 3² + 5² − 2 × 3 × 5 × cos 60° = 9 + 25 − 15 = 19, so c = √19 ≈ 4.36. Check: the term 2 × 3 × 5 × cos 60° is 15, which is subtracted." },
    { number: 15, kind: "Objective", prompt: "Simplify (x² − 4x)/(x² − 16), stating the restrictions on x.", options: ["(x − 4)/(x + 4)", "x/(x − 4)", "x/(x + 4)", "1/(x + 4)"], answer: "C", explanation: "Factorise: x(x − 4)/((x − 4)(x + 4)). Cancel (x − 4) to get x/(x + 4), with x ≠ 4 and x ≠ −4. Check: at x = 2, the original gives (4 − 8)/(4 − 16) = 1/3, and 2/(2 + 4) = 1/3." },
    { number: 16, kind: "Theory", prompt: "Simplify (x² − 25)/(x² − 5x) and state the values of x that are not allowed.", answer: "Factorise: (x − 5)(x + 5)/(x(x − 5)). Cancel (x − 5) to get (x + 5)/x. The values x = 0 and x = 5 are not allowed, because they make the original denominator zero. Check: at x = 2, the original gives (4 − 25)/(4 − 10) = 3.5, and (2 + 5)/2 = 3.5." },
    { number: 17, kind: "Theory", prompt: "Calculate (5 × 10⁻³) × (4 × 10⁵), giving the answer in standard form, and check your answer.", answer: "Multiply the numbers: 5 × 4 = 20. Add the powers: −3 + 5 = 2. So the product is 20 × 10² = 2 × 10³ in standard form. Check: 0.005 × 400 000 = 2000 = 2 × 10³." },
    { number: 18, kind: "Theory", prompt: "Mr Okafor saves ₦1,500 in the first week, and each week he saves ₦300 more than the week before. Find his savings in the 12th week, and the total he saves in 12 weeks. Check the total.", answer: "This is an AP with a = 1,500 and d = 300. The 12th week saving is 1,500 + 11 × 300 = 1,500 + 3,300 = ₦4,800. The total is S₁₂ = 12/2 × (1,500 + 4,800) = 6 × 6,300 = ₦37,800. Check: using S₁₂ = 12/2 × (2 × 1,500 + 11 × 300) = 6 × (3,000 + 3,300) = 6 × 6,300 = ₦37,800." },
    { number: 19, kind: "Theory", prompt: "PT is a tangent at T to a circle, and the chord TA makes an angle of 47° with the tangent. B is a point on the circle in the alternate segment, and angle TAB = 65°. Find angle ATB and check your answer.", answer: "By the alternate segment theorem, angle TBA = 47°. In triangle ATB, angle ATB = 180° − 65° − 47° = 68°. Check: 65° + 47° + 68° = 180°." },
    { number: 20, kind: "Theory", prompt: "Solve the simultaneous equations 3x + y = 11 and x − y = 1 by elimination, and check your answer in both equations.", answer: "Add the equations: 4x = 12, so x = 3. Substitute into x − y = 1: 3 − y = 1, so y = 2. Check: 3(3) + 2 = 11 and 3 − 2 = 1, so both equations hold." },
  ] as PracticeQuestion[],
};
