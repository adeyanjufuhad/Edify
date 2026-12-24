import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondMathematicsWeek12: Lesson = {
  id: "ss2-second-mathematics-week-12",
  week: "Week 12",
  title: "Revision and examination",
  subtitle: "Revise the whole second term, from straight-line graphs and inequalities to circle theorems, trigonometry, fractions and surds, then practise exam-style questions.",
  source: "Written by Edify for the SS2 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the main rules from weeks 1 to 11 and choose the right method for a question.",
    "Solve number, algebra and graph questions, checking each answer by substitution.",
    "Apply circle theorems, the sine and cosine rules, and the tangent properties in mixed problems.",
    "Simplify algebraic fractions and surds, and rationalise denominators.",
    "Organise working so that each step can be followed and checked in an examination.",
  ],
  sections: [
    {
      heading: "1. The term at a glance",
      paragraphs: [
        "This term covered revision of first term work, straight-line graphs and gradients, linear inequalities, circle theorems, the sine and cosine rules, algebraic fractions, substitution and fractions in simultaneous equations, surds, the chord properties of circles, and the angle properties of circles and cyclic quadrilaterals.",
        "Use the table to recall the key rule for each topic. Then test yourself: write the rule without looking, and check it with one numerical example.",
      ],
      table: {
        caption: "Key rules for the term",
        head: ["Topic", "Key rule", "Quick check"],
        rows: [
          ["Standard form", "a × 10ⁿ with 1 ≤ a < 10", "0.0036 = 3.6 × 10⁻³"],
          ["Gradient", "(y2 − y1)/(x2 − x1)", "(4 − 1)/(3 − 0) = 1"],
          ["Surds", "√(ab) = √a × √b", "√50 = 5√2"],
          ["Chords", "r² = d² + (c/2)²", "r = 5 when d = 3, c = 8"],
          ["Cosine rule", "a² = b² + c² − 2bc cos A", "a = 7 when b = 8, c = 5, A = 60°"],
          ["Cyclic quadrilateral", "Opposite angles add to 180°", "85° and 95°"],
        ],
      },
    },
    {
      heading: "2. Number and progressions",
      paragraphs: [
        "Worked example: the first three terms of a geometric progression are 5, 10 and 20. Step 1: a = 5 and r = 2. Step 2: the eighth term is 5 × 2⁷ = 5 × 128 = 640. Step 3: the sum of the first eight terms is S8 = 5(2⁸ − 1)/(2 − 1) = 5 × 255 = 1275. Check: 5 + 10 + 20 + 40 + 80 + 160 + 320 + 640 = 1275.",
        "When a question asks you to approximate, round each number first and then calculate, and say which rounding you used. For logarithms of numbers less than 1, keep the mantissa positive: log 0.3 = log 3 − 1 = 0.4771 − 1 = −0.5229.",
      ],
    },
    {
      heading: "3. Algebra: quadratics, equations and fractions",
      paragraphs: [
        "Worked example: solve 2x² − 5x − 3 = 0. By the formula with a = 2, b = −5 and c = −3: x = (5 ± √(25 + 24))/4 = (5 ± 7)/4, so x = 3 or x = −½. Check: 2(3)² − 5(3) − 3 = 18 − 15 − 3 = 0, and 2(−½)² − 5(−½) − 3 = ½ + 5/2 − 3 = 0.",
        "For simultaneous equations with fractions, a useful step is to let p = 1/x and q = 1/y, so the equations become linear. For algebraic fractions, factorise, cancel common factors, and state the values of x that make the original denominator zero.",
      ],
      points: [
        "Use the formula when factorising is not clear.",
        "Check every answer in the original equation.",
      ],
    },
    {
      heading: "4. Graphs, inequalities and circles",
      paragraphs: [
        "Worked example: a circle has radius 9 cm, and a chord has length 14 cm. Half the chord is 7 cm, so the distance from the centre is d = √(9² − 7²) = √(81 − 49) = √32 = 4√2 cm. Check: 7² + (4√2)² = 49 + 32 = 81 = 9².",
        "For an inequality in two variables, draw the boundary with a dashed line for < or > and a solid line for ≤ or ≥, then test a point that is not on the boundary. Shade the side that satisfies every inequality together.",
      ],
      points: [
        "The tangent is perpendicular to the radius at the point of contact.",
        "The angle at the centre is twice the angle at the circumference for the same arc.",
      ],
    },
    {
      heading: "5. Triangles, surds and exam technique",
      paragraphs: [
        "Worked example: in triangle ABC, a = 9, A = 60° and B = 45°. Find b. Step 1: a/sin A = 9/(√3/2) = 18/√3 = 6√3. Step 2: b = 6√3 × sin 45° = 6√3 × √2/2 = 3√6 ≈ 7.35. Check: the ratio b/sin B = 3√6/(√2/2) = 6√3, which equals a/sin A.",
        "Worked example: (3 + √5)(3 − √5) = 9 − 5 = 4, using the conjugate. Simplify √48 − √12 = 4√3 − 2√3 = 2√3. Check: √48 ≈ 6.928 and √12 ≈ 3.464, and 6.928 − 3.464 = 3.464 ≈ 2√3.",
        "In an examination, write every step, keep the working in a logical order, and state units. Check the answer by substitution or a second method, and write the final answer clearly. If a question has two parts, make sure the second part uses your correct answer from the first part.",
      ],
      points: [
        "Show every step; marks are often given for the method.",
        "Re-read the question to confirm what is asked.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A chord’s distance from the centre uses half the chord length in Pythagoras.",
    "Dividing by a negative number reverses an inequality sign.",
    "√(a + b) is not equal to √a + √b; for a = 9 and b = 16, the values are 5 and 7.",
    "The angle at the centre is twice the angle at the circumference, but not for every pair of points.",
    "Opposite angles of a cyclic quadrilateral add to 180°.",
    "Always state the restriction on x when cancelling a factor from a fraction.",
  ],
  summary:
    "This term covered gradients, inequalities, circle theorems, the sine and cosine rules, algebraic fractions, simultaneous equations with fractions, surds, chords, and angles in circles. Choose the rule from the information given, show each step, and check each answer by substitution. In an examination, write clear working, keep the method visible, and state the restrictions and units.",
  quick: {
    intro: "Week 12 revision sheet. The whole second term on one page.",
    blocks: [
      {
        heading: "1. Graphs and inequalities",
        points: [
          "Gradient = change in y ÷ change in x. Intercepts: set x = 0 or y = 0.",
          "Dashed line for < or >, solid for ≤ or ≥. Test a point to shade.",
        ],
        warning: "Reverse the sign when you divide by a negative number.",
      },
      {
        heading: "2. Circles and triangles",
        points: [
          "Tangent is perpendicular to the radius. Two tangents from a point are equal.",
          "Angle at the centre = 2 × angle at the circumference. Angle in a semicircle = 90°.",
          "Sine rule: a/sin A = b/sin B. Cosine rule: a² = b² + c² − 2bc cos A.",
        ],
      },
      {
        heading: "3. Algebra and surds",
        points: [
          "Cancel common factors in fractions, and state the restrictions.",
          "Simplify surds by taking out square factors. Rationalise with the conjugate.",
        ],
      },
    ],
    likely: [
      { question: "What is the angle at the centre when the angle at the circumference is 65°?", answer: "130°" },
      { question: "State the cosine rule for side a.", answer: "a² = b² + c² − 2bc cos A" },
      { question: "Simplify √50.", answer: "5√2" },
      { question: "What is the sum of the roots of 3x² − 6x − 2 = 0?", answer: "2" },
      { question: "Which values of x make (x + 3)/(x² − 9) undefined?", answer: "x = 3 and x = −3" },
      { question: "What is the angle in a semicircle?", answer: "90°" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A cell measures 0.00065 m across. Give this length in standard form, in metres.", options: ["6.5 × 10⁻³", "6.5 × 10⁻⁴", "6.5 × 10⁴", "6.5 × 10⁻⁵"], answer: "B", explanation: "Move the decimal point 4 places to the right to get 6.5, so the power is −4. Check: 6.5 ÷ 10⁴ = 0.00065." },
    { number: 2, kind: "Objective", prompt: "If log 3 = 0.4771, what is log 0.3?", options: ["−0.5229", "0.4771", "−1.5229", "−0.4771"], answer: "A", explanation: "0.3 = 3 × 10⁻¹, so log 0.3 = 0.4771 − 1 = −0.5229. Check: −0.5229 + 1 = 0.4771 = log 3." },
    { number: 3, kind: "Objective", prompt: "Find the value of (2x + y)/(x − y) when x = 3 and y = −1.", options: ["4/5", "5/4", "−5/4", "7/2"], answer: "B", explanation: "2x + y = 6 − 1 = 5 and x − y = 3 + 1 = 4. So the value is 5/4. Check: 5/4 = 1.25, and 5 ÷ 4 = 1.25." },
    { number: 4, kind: "Objective", prompt: "Estimate 49.6 ÷ 5.2 by rounding each number to one significant figure.", options: ["100", "5", "250", "10"], answer: "D", explanation: "49.6 rounds to 50 and 5.2 rounds to 5, both to one significant figure. So the estimate is 50 ÷ 5 = 10. Check: the exact value is 49.6 ÷ 5.2 ≈ 9.54, which is close to 10." },
    { number: 5, kind: "Objective", prompt: "The 4th term of an arithmetic progression is 11 and the 7th term is 20. Find the first term.", options: ["2", "−1", "5", "8"], answer: "A", explanation: "T7 − T4 = 3d = 9, so d = 3. Then T4 = a + 3d = 11 gives a = 2. Check: the progression 2, 5, 8, 11, 14, 17, 20 has 11 as its 4th term and 20 as its 7th." },
    { number: 6, kind: "Objective", prompt: "Add up the first eight terms of 5, 10, 20, ....", options: ["1280", "640", "1275", "2555"], answer: "C", explanation: "a = 5 and r = 2, so S8 = 5(2⁸ − 1)/(2 − 1) = 5 × 255 = 1275. Check: adding the eight terms 5, 10, 20, 40, 80, 160, 320 and 640 gives 1275." },
    { number: 7, kind: "Objective", prompt: "Find the limiting sum of 12, −6, 3, ....", options: ["6", "18", "4", "8"], answer: "D", explanation: "The common ratio is r = −6/12 = −½, which lies between −1 and 1. So S∞ = 12/(1 − (−½)) = 12/(3/2) = 8. Check: the partial sums 12, 6, 9, 7.5, 8.25, ... approach 8." },
    { number: 8, kind: "Objective", prompt: "For the equation 3x² − 6x − 2 = 0, what is the product of the roots?", options: ["−2/3", "2", "−6", "2/3"], answer: "A", explanation: "The product of the roots is c/a = −2/3. Check: the sum of the roots is −b/a = 2, which is a different quantity." },
    { number: 9, kind: "Objective", prompt: "Find both roots of x² + 4x − 1 = 0 in surd form.", options: ["2 ± √5", "−4 ± √5", "−2 ± √5", "−2 ± √3"], answer: "C", explanation: "Complete the square: (x + 2)² − 4 − 1 = 0, so (x + 2)² = 5 and x = −2 ± √5. Check: (x + 2)² = x² + 4x + 4 = 5 gives x² + 4x − 1 = 0." },
    { number: 10, kind: "Objective", prompt: "Find y, given that 4x − y = 10 and x + y = 5.", options: ["3", "2", "−2", "8"], answer: "B", explanation: "Add the equations: 5x = 15, so x = 3. Then y = 5 − 3 = 2. Check: 4(3) − 2 = 10 and 3 + 2 = 5." },
    { number: 11, kind: "Objective", prompt: "A line passes through (2, −3) and (−1, 6). What is its gradient?", options: ["3", "−3", "−1/3", "9"], answer: "B", explanation: "Gradient = (6 − (−3))/(−1 − 2) = 9/(−3) = −3. Check: the line y = −3x + 3 gives −3 at x = 2 and 6 at x = −1." },
    { number: 12, kind: "Objective", prompt: "PQRS is a cyclic quadrilateral with angle P = 112°. What is the size of angle R?", options: ["78°", "112°", "68°", "58°"], answer: "C", explanation: "Opposite angles of a cyclic quadrilateral are supplementary, so angle R = 180° − 112° = 68°. Check: 112° + 68° = 180°." },
    { number: 13, kind: "Objective", prompt: "A chord of length 8 cm is 3 cm from the centre of a circle. Find the radius.", options: ["5 cm", "7 cm", "√73 cm", "√55 cm"], answer: "A", explanation: "Half the chord is 4 cm, so r² = 3² + 4² = 9 + 16 = 25 and r = 5 cm. Check: 3² + 4² = 25 = 5²." },
    { number: 14, kind: "Objective", prompt: "Which point satisfies all three conditions: y ≥ 2x − 3, x + y < 4 and x ≥ 0?", options: ["(−1, 0)", "(2, 3)", "(0, 0)", "(3, 2)"], answer: "C", explanation: "At (0, 0): 0 ≥ −3 is true, 0 < 4 is true and 0 ≥ 0 is true. The point (−1, 0) fails x ≥ 0, and (2, 3) and (3, 2) both give x + y = 5, which is not less than 4." },
    { number: 15, kind: "Objective", prompt: "In triangle ABC, a = 8 cm, A = 30° and B = 45°. Find b.", options: ["16", "8√2", "4√2", "8√3"], answer: "B", explanation: "a/sin A = 8/(½) = 16, so b = 16 × sin 45° = 16 × √2/2 = 8√2 cm. Check: b/sin B = 8√2/(√2/2) = 16, which equals a/sin A." },
    { number: 16, kind: "Objective", prompt: "In triangle ABC, a = 7, b = 3 and c = 5. Find angle A.", options: ["120°", "60°", "30°", "150°"], answer: "A", explanation: "cos A = (b² + c² − a²)/(2bc) = (9 + 25 − 49)/30 = −15/30 = −½, so A = 120°. Check: 7² = 9 + 25 − 2 × 3 × 5 × (−½) = 34 + 15 = 49." },
    { number: 17, kind: "Objective", prompt: "Simplify (x² − 5x + 6)/(x² − 9), stating the restrictions on x.", options: ["(x + 2)/(x + 3)", "(x − 2)/(x − 3)", "(x − 3)/(x + 3)", "(x − 2)/(x + 3)"], answer: "D", explanation: "Factorise: (x − 2)(x − 3)/((x − 3)(x + 3)). Cancel (x − 3) to get (x − 2)/(x + 3), with x ≠ 3 and x ≠ −3. Check: at x = 0, the original gives 6/(−9) = −2/3, and (0 − 2)/(0 + 3) = −2/3." },
    { number: 18, kind: "Objective", prompt: "A tangent from an external point P has length 15 cm. The radius of the circle is 8 cm. How far is P from the centre?", options: ["23 cm", "17 cm", "√161 cm", "7 cm"], answer: "B", explanation: "The triangle formed by the centre, the point of contact and P is right-angled at the point of contact. So OP² = 8² + 15² = 64 + 225 = 289, and OP = 17 cm. Check: 8² + 15² = 17²." },
    { number: 19, kind: "Objective", prompt: "Find the value of (3 − √2)(3 + √2).", options: ["11", "9 − 2√2", "5", "7"], answer: "D", explanation: "Use (a − √b)(a + √b) = a² − b: 9 − 2 = 7. Check: 3 × 3 + 3√2 − 3√2 − 2 = 7." },
    { number: 20, kind: "Objective", prompt: "Simplify √27 + √12.", options: ["√39", "5√3", "6√3", "5√6"], answer: "B", explanation: "√27 = 3√3 and √12 = 2√3, so the sum is 5√3. Check: √27 + √12 ≈ 5.196 + 3.464 = 8.66, and 5√3 ≈ 8.66." },
    { number: 21, kind: "Objective", prompt: "Rationalise the denominator of 2/(√5 + 1).", options: ["(√5 + 1)/2", "√5 − 1", "(√5 − 1)/2", "2√5 − 2"], answer: "C", explanation: "Multiply top and bottom by √5 − 1: 2(√5 − 1)/(5 − 1) = (√5 − 1)/2. Check: 2/(2.236 + 1) ≈ 0.618, and (2.236 − 1)/2 ≈ 0.618." },
    { number: 22, kind: "Objective", prompt: "The angle at the centre O subtended by the chord AB is 100°. What is the angle subtended by AB at a point C on the major arc?", options: ["100°", "200°", "80°", "50°"], answer: "D", explanation: "The angle at the circumference on the major arc is half the angle at the centre: 100° ÷ 2 = 50°. Check: 2 × 50° = 100°." },
    { number: 23, kind: "Theory", prompt: "Calculate (4.5 × 10⁶) × (2 × 10⁻³), giving the answer in standard form, and check it.", answer: "Multiply the numbers: 4.5 × 2 = 9. Add the powers: 6 + (−3) = 3. So the answer is 9 × 10³. Check: 4.5 × 10⁶ = 4 500 000 and 2 × 10⁻³ = 0.002, and 4 500 000 × 0.002 = 9000 = 9 × 10³." },
    { number: 24, kind: "Theory", prompt: "Ibe saves ₦800 in the first week, and each week he saves ₦200 more than the week before. In which week does he first save ₦2,600 in one week? Find his total savings in the first 10 weeks, and check.", answer: "This is an AP with a = 800 and d = 200. The nth saving is 800 + (n − 1) × 200. Setting this to 2,600 gives (n − 1) × 200 = 1,800, so n − 1 = 9 and n = 10. The total for 10 weeks is S₁₀ = 10/2 × (800 + 2,600) = 5 × 3,400 = ₦17,000. Check: the 10th week is 800 + 9 × 200 = 2,600, as required, and the sum using 2a + 9d is 5 × (1,600 + 1,800) = ₦17,000." },
    { number: 25, kind: "Theory", prompt: "Solve 3x² − 6x − 2 = 0 using the formula, leaving the answers in surd form. Check one answer numerically.", answer: "With a = 3, b = −6 and c = −2, x = (6 ± √(36 + 24))/6 = (6 ± √60)/6 = (6 ± 2√15)/6 = (3 ± √15)/3. Check: √15 ≈ 3.873, so x ≈ (3 + 3.873)/3 ≈ 2.291. Then 3(2.291)² − 6(2.291) − 2 ≈ 15.746 − 13.746 − 2 = 0." },
    { number: 26, kind: "Theory", prompt: "Solve the simultaneous equations 2/x + 1/y = 5 and 1/x + 2/y = 4. Find x and y and check both equations.", answer: "Let p = 1/x and q = 1/y. Then 2p + q = 5 and p + 2q = 4. From the first equation, q = 5 − 2p. Substituting: p + 2(5 − 2p) = 4, so p + 10 − 4p = 4 and −3p = −6, giving p = 2. Then q = 5 − 4 = 1. So x = ½ and y = 1. Check: 2/(½) + 1/1 = 4 + 1 = 5 and 1/(½) + 2/1 = 2 + 2 = 4." },
    { number: 27, kind: "Theory", prompt: "In triangle ABC, a = 4 cm, b = 6 cm and angle C = 60°. Find c, leaving your answer in surd form, and check it.", answer: "Using the cosine rule: c² = 4² + 6² − 2 × 4 × 6 × cos 60° = 16 + 36 − 24 = 28. So c = √28 = 2√7 cm, which is about 5.29 cm. Check: (2√7)² = 4 × 7 = 28, which agrees with c² = 28." },
    { number: 28, kind: "Theory", prompt: "From an external point P, two tangents PA and PB touch a circle with centre O and radius 6 cm. Angle APB is 60°. Find the distance OP and check your answer.", answer: "OP bisects angle APB, so angle APO = 30°. The triangle OAP is right-angled at A, so OP = OA/sin 30° = 6/½ = 12 cm. Check: PA = OP cos 30° = 12 × √3/2 = 6√3 cm, and 6² + (6√3)² = 36 + 108 = 144 = 12²." },
    { number: 29, kind: "Theory", prompt: "PT is a tangent at T, and the chord TA makes an angle of 58° with the tangent. B is a point on the circle in the alternate segment, and angle TAB = 70°. Find angle TBA and angle ATB, and check your answer.", answer: "By the alternate segment theorem, angle TBA = 58°. In triangle ATB, angle ATB = 180° − 70° − 58° = 52°. Check: 70° + 58° + 52° = 180°." },
    { number: 30, kind: "Theory", prompt: "A student writes √(9 + 16) = √9 + √16. Explain why this is wrong, using these values, and show the correct value.", answer: "The left side is √25 = 5. The right side is 3 + 4 = 7. Since 5 is not equal to 7, the statement is false. Square roots do not separate over addition: √(a + b) is not equal to √a + √b in general. The correct value is √25 = 5. Check: another pair, a = 1 and b = 1, gives √2 ≈ 1.41, but √1 + √1 = 2, so the rule fails again." },
  ] as PracticeQuestion[],
};
