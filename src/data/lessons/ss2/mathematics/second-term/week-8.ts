import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondMathematicsWeek8: Lesson = {
  id: "ss2-second-mathematics-week-8",
  week: "Week 08",
  title: "Substitution and simultaneous equations with fractions",
  subtitle: "Substitute values into fractions, use fractions in everyday formulas, and solve simultaneous equations that contain fractions.",
  source: "Written by Edify for the SS2 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Substitute given values into an algebraic fraction and evaluate the result.",
    "Obtain the value of a fraction from given values, including fractions in formulas.",
    "Solve simultaneous equations that contain fractions by using a substitution for the fractions.",
    "Solve simultaneous equations that contain fractions by clearing the denominators.",
    "Explain how fractions are used in everyday problems, such as sharing and combining rates.",
  ],
  sections: [
    {
      heading: "1. Substituting values into fractions",
      paragraphs: [
        "To find the value of a fraction, substitute each given value carefully, using brackets around negative numbers. Then work out the numerator and the denominator separately, and divide last. Never cancel a number that is part of a sum.",
        "Example: find (a + b)/(c − a) when a = 2, b = −3 and c = 4. Step 1: the numerator is 2 + (−3) = −1. Step 2: the denominator is 4 − 2 = 2. Step 3: the value is −1/2 = −½. Check: substitute again in a different order: (2 − 3)/(4 − 2) = (−1)/2 = −½.",
        "Example: find (2x + 3)/x when x = ½. Step 1: 2x = 1, so the numerator is 1 + 3 = 4. Step 2: the denominator is ½. Step 3: 4 ÷ ½ = 8. Check: 4 × 2 = 8, because dividing by ½ is the same as multiplying by 2.",
      ],
      points: [
        "Put brackets around each substituted negative number.",
        "Dividing by ½ is the same as multiplying by 2.",
      ],
    },
    {
      heading: "2. Fractions in everyday formulas",
      paragraphs: [
        "Fractions appear in many formulas. In an electrical circuit with two resistors in parallel, the total resistance R satisfies 1/R = 1/R₁ + 1/R₂. Example: R₁ = 6 Ω and R₂ = 3 Ω. Step 1: 1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = ½. Step 2: R = 2 Ω. Check: a 2 Ω resistor gives 1/2 = 1/6 + 1/3, which is correct. The total resistance is smaller than either resistor.",
        "A fraction of a sum of money works the same way. Ada spends 2/5 of her allowance on food and ¼ on transport. The fraction left is 1 − 2/5 − ¼. Write each part over 20: 1 = 20/20, 2/5 = 8/20 and ¼ = 5/20. So 20/20 − 8/20 − 5/20 = 7/20. Check: 8/20 + 5/20 + 7/20 = 20/20 = 1, so the parts add to the whole allowance.",
      ],
    },
    {
      heading: "3. Simultaneous equations with fractions: substitution",
      paragraphs: [
        "When the unknowns are in denominators, a useful method is to replace the fractions by new letters. Let p = 1/x and q = 1/y. The equations become ordinary linear simultaneous equations in p and q, which you solve. Then find x and y from x = 1/p and y = 1/q.",
        "Example: solve 1/x + 2/y = 8 and 3/x − 1/y = 3. Let p = 1/x and q = 1/y, so p + 2q = 8 and 3p − q = 3. Step 1: from the second equation, q = 3p − 3. Step 2: substitute into the first, so p + 2(3p − 3) = 8, which gives 7p = 14 and p = 2. Step 3: q = 3(2) − 3 = 3. Step 4: x = 1/p = ½ and y = 1/q = ⅓. Check: 1/x + 2/y = 2 + 6 = 8 and 3/x − 1/y = 6 − 3 = 3, so both original equations hold.",
      ],
      points: [
        "Let p = 1/x and q = 1/y to turn the equations into linear ones.",
        "Find x and y from the reciprocals at the end, and check them in the original equations.",
      ],
    },
    {
      heading: "4. Simultaneous equations with fractions: clearing denominators",
      paragraphs: [
        "A second method is to multiply each equation by the lowest common denominator, which removes the fractions. Then solve the resulting simultaneous equations by elimination or substitution.",
        "Example: solve x/2 + y/3 = 3 and x − y = 1. Step 1: multiply the first equation by 6 to get 3x + 2y = 18. Step 2: from the second equation, x = y + 1. Substitute: 3(y + 1) + 2y = 18, so 5y = 15 and y = 3. Step 3: x = 3 + 1 = 4. Check: 4/2 + 3/3 = 2 + 1 = 3, and 4 − 3 = 1, so both equations hold.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Put brackets around substituted negative numbers, or the signs will go wrong.",
    "Dividing by ½ is the same as multiplying by 2.",
    "For 1/R = 1/R₁ + 1/R₂, the total resistance is smaller than the smaller resistor.",
    "Replacing 1/x by p turns the equation into a linear one in p.",
    "After finding p and q, take reciprocals to find x and y.",
    "Multiplying an equation by a common denominator must be done to every term on both sides.",
  ],
  summary:
    "To substitute into a fraction, put brackets around each value, work out the numerator and denominator separately, and divide last. Fractions appear in everyday formulas such as the resistance of parallel resistors and in shares of a sum of money. Simultaneous equations with fractions are solved by replacing each fraction by a new letter, or by multiplying through by the lowest common denominator. Check each answer in the original equations.",
  quick: {
    intro: "Week 8 revision sheet. Substitution and fractions in simultaneous equations.",
    blocks: [
      {
        heading: "1. Substitution",
        points: [
          "Use brackets around negative values.",
          "Work out the top and the bottom separately, then divide.",
        ],
        warning: "Dividing by a fraction means multiplying by its reciprocal.",
      },
      {
        heading: "2. Everyday fractions",
        points: [
          "Parallel resistors: 1/R = 1/R₁ + 1/R₂.",
          "The parts of a whole add to 1.",
        ],
      },
      {
        heading: "3. Simultaneous equations",
        points: [
          "Let p = 1/x and q = 1/y to make the equations linear.",
          "Or multiply through by the LCD and solve.",
        ],
      },
    ],
    likely: [
      { question: "Find (a + b)/(c − a) when a = 2, b = −3 and c = 4.", answer: "−½" },
      { question: "Find (2x + 3)/x when x = ½.", answer: "8" },
      { question: "Resistors of 6 Ω and 3 Ω are in parallel. Find the total resistance.", answer: "2 Ω" },
      { question: "What fraction is left after spending 2/5 and ¼ of an allowance?", answer: "7/20" },
      { question: "In 1/x + 2/y = 8 and 3/x − 1/y = 3, what is p if p = 1/x?", answer: "2" },
      { question: "Solve x/2 + y/3 = 3 and x − y = 1 for x.", answer: "4" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Find the value of (a + b)/(c − a) when a = 2, b = −3 and c = 4.", options: ["−½", "½", "−2", "−5"], answer: "A", explanation: "The numerator is 2 + (−3) = −1 and the denominator is 4 − 2 = 2. So the value is −1/2 = −½. Check: (2 − 3)/(4 − 2) = −1/2 again." },
    { number: 2, kind: "Objective", prompt: "Find the value of (x + y)/(x − y) when x = 3 and y = −2.", options: ["1/5", "5", "−5", "−1/5"], answer: "A", explanation: "x + y = 3 + (−2) = 1 and x − y = 3 − (−2) = 5. So the value is 1/5. Check: 1 ÷ 5 = 0.2, and 1/5 = 0.2." },
    { number: 3, kind: "Objective", prompt: "Two resistors of 6 Ω and 3 Ω are connected in parallel. Find the total resistance R, using 1/R = 1/R₁ + 1/R₂.", options: ["9 Ω", "3 Ω", "4.5 Ω", "2 Ω"], answer: "D", explanation: "1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = ½, so R = 2 Ω. Check: 1/2 = 1/6 + 1/3 is correct." },
    { number: 4, kind: "Objective", prompt: "Ada spends 2/5 of her allowance on food and ¼ of it on transport. What fraction of the allowance is left?", options: ["3/20", "7/20", "1/20", "3/5"], answer: "B", explanation: "The fraction left is 1 − 2/5 − 1/4 = 20/20 − 8/20 − 5/20 = 7/20. Check: 8/20 + 5/20 + 7/20 = 1." },
    { number: 5, kind: "Objective", prompt: "Solve 1/x + 1/y = 5/6 and 1/x − 1/y = 1/6. What is the value of y?", options: ["2", "6", "1/3", "3"], answer: "D", explanation: "Adding gives 2/x = 1, so x = 2. Subtracting gives 2/y = 2/3, so y = 3. Check: 1/2 + 1/3 = 5/6 and 1/2 − 1/3 = 1/6, which are correct." },
    { number: 6, kind: "Objective", prompt: "Solve 2/x + 3/y = 8 and 4/x − 1/y = 2. What is the value of x?", options: ["2", "½", "1", "−1"], answer: "C", explanation: "Let p = 1/x and q = 1/y. Then 2p + 3q = 8 and 4p − q = 2, so q = 4p − 2. Substituting gives 14p = 14, so p = 1 and x = 1. Check: 2/1 + 3/(½) = 2 + 6 = 8, and 4/1 − 2 = 2." },
    { number: 7, kind: "Objective", prompt: "Solve x/2 + y/3 = 3 and x − y = 1. What is the value of x?", options: ["3", "4", "1", "2"], answer: "B", explanation: "Multiply the first equation by 6: 3x + 2y = 18. With x = y + 1, 3y + 3 + 2y = 18, so y = 3 and x = 4. Check: 4/2 + 3/3 = 3 and 4 − 3 = 1." },
    { number: 8, kind: "Objective", prompt: "Find the value of (a + b)/(a − b) when a = 5 and b = 3.", options: ["4", "2", "1/4", "8"], answer: "A", explanation: "The numerator is 5 + 3 = 8 and the denominator is 5 − 3 = 2. So the value is 8/2 = 4. Check: 4 × 2 = 8." },
    { number: 9, kind: "Objective", prompt: "Find the value of (2x + 3)/x when x = ½.", options: ["4", "8", "2", "5/2"], answer: "B", explanation: "2x = 1, so the numerator is 4 and the denominator is ½. So 4 ÷ ½ = 8. Check: 8 × ½ = 4." },
    { number: 10, kind: "Objective", prompt: "Find k if 1/k + 1/2 = 5/6.", options: ["6", "2", "1/3", "3"], answer: "D", explanation: "1/k = 5/6 − 1/2 = 5/6 − 3/6 = 2/6 = 1/3, so k = 3. Check: 1/3 + 1/2 = 2/6 + 3/6 = 5/6." },
    { number: 11, kind: "Objective", prompt: "Solve the equation 5/(x − 1) = 1.", options: ["5", "4", "6", "−4"], answer: "C", explanation: "Multiply both sides by (x − 1): 5 = x − 1, so x = 6. Check: 5/(6 − 1) = 5/5 = 1." },
    { number: 12, kind: "Objective", prompt: "Simplify (3/4) ÷ (9/8).", options: ["27/32", "1/6", "2/3", "3/2"], answer: "C", explanation: "Turn the second fraction over and multiply: (3/4) × (8/9) = 24/36 = 2/3. Check: (2/3) × (9/8) = 18/24 = 3/4." },
    { number: 13, kind: "Objective", prompt: "Find the value of (x² − y²)/(x − y) when x = 5 and y = 3.", options: ["34", "16", "2", "8"], answer: "D", explanation: "x² − y² = 25 − 9 = 16 and x − y = 2. So the value is 16/2 = 8. Check: x + y = 5 + 3 = 8, which agrees." },
    { number: 14, kind: "Objective", prompt: "Solve 3/(x + 2) = 3/5.", options: ["3", "1", "5", "−3"], answer: "A", explanation: "Cross-multiply to get 15 = 3(x + 2), so 15 = 3x + 6 and x = 3. Check: 3/(3 + 2) = 3/5." },
    { number: 15, kind: "Objective", prompt: "The volume of a cone is V = (1/3)πr²h. Using π = 3, find h when V = 48 and r = 4.", options: ["9", "3", "12", "1/3"], answer: "B", explanation: "Substitute: 48 = (1/3) × 3 × 4² × h = 16h, so h = 3. Check: (1/3) × 3 × 16 × 3 = 48." },
    { number: 16, kind: "Theory", prompt: "Given that p = 3, q = −1 and r = 4, evaluate (p² + q)/(r − p). Show each step and check your answer.", answer: "The numerator is p² + q = 9 + (−1) = 8. The denominator is r − p = 4 − 3 = 1. The value is 8/1 = 8. Check: (9 − 1)/(4 − 3) = 8/1 = 8, using the same values in a different order." },
    { number: 17, kind: "Theory", prompt: "Solve the simultaneous equations 1/x + 2/y = 8 and 3/x − 1/y = 3. Find x and y and check both equations.", answer: "Let p = 1/x and q = 1/y. Then p + 2q = 8 and 3p − q = 3. From the second equation, q = 3p − 3. Substituting gives p + 6p − 6 = 8, so 7p = 14 and p = 2. Then q = 3 × 2 − 3 = 3. So x = 1/2 and y = 1/3. Check: 1/(½) + 2/(⅓) = 2 + 6 = 8 and 3/(½) − 1/(⅓) = 6 − 3 = 3." },
    { number: 18, kind: "Theory", prompt: "Ada can finish a task alone in 4 hours and Bola can finish the same task alone in 6 hours. Working together, how long do they take? Show each step and check.", answer: "Their rates are 1/4 and 1/6 of the task per hour. Together they complete 1/4 + 1/6 = 3/12 + 2/12 = 5/12 of the task each hour. The time needed is 1 ÷ 5/12 = 12/5 = 2.4 hours, which is 2 hours 24 minutes. Check: in 2.4 hours they complete 2.4 × 5/12 = 1 whole task." },
    { number: 19, kind: "Theory", prompt: "Explain why (x² − y²)/(x − y) simplifies to x + y, and state the restriction on x and y.", answer: "The numerator factorises as (x − y)(x + y), so the fraction becomes (x − y)(x + y)/(x − y). Cancelling the factor (x − y) gives x + y. The restriction is x ≠ y, because when x = y the original denominator is zero. Check: with x = 5 and y = 3, the original gives 16/2 = 8 and x + y = 8." },
    { number: 20, kind: "Theory", prompt: "Two resistors of 2 Ω and 3 Ω are connected in parallel. Find the total resistance R using 1/R = 1/R₁ + 1/R₂, and check your answer.", answer: "1/R = 1/2 + 1/3 = 3/6 + 2/6 = 5/6, so R = 6/5 = 1.2 Ω. Check: 1/1.2 = 5/6, which is correct. The total resistance is smaller than 2 Ω, the smaller of the two resistors." },
  ] as PracticeQuestion[],
};
