import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const fm2Week5: Lesson = {
  id: "ss1-second-further-mathematics-week-5",
  week: "Week 05",
  title: "The straight line: equations, parallel and perpendicular lines",
  subtitle: "Write the equation of a line in its different forms, read off the gradient and intercepts, and use the conditions for parallel and perpendicular lines.",
  source: "Written by Edify for the SS1 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Write the equation of a line from a point and a gradient, or from two points.",
    "Convert between y = mx + c and ax + by + c = 0.",
    "Find the gradient and the x- and y-intercepts of a line.",
    "Use m₁ = m₂ for parallel lines and m₁m₂ = −1 for perpendicular lines.",
    "Find perpendicular bisectors and points of intersection.",
  ],
  sections: [
    {
      heading: "1. Forms of the equation",
      paragraphs: [
        "Gradient–intercept form: y = mx + c, where m is the gradient and c is the y-intercept. y = 3x − 5 has gradient 3 and meets the y-axis at (0, −5).",
        "Point–gradient form: the line through (x₁, y₁) with gradient m is y − y₁ = m(x − x₁). Through (1, 2) with gradient 3: y − 2 = 3(x − 1), so y = 3x − 1.",
        "Two-point form: find the gradient first, then use point–gradient form. Through (2, −1) and (4, 3): m = 4/2 = 2, so y + 1 = 2(x − 2) and y = 2x − 5.",
        "General form: ax + by + c = 0. Rearranging, y = −(a/b)x − c/b, so the gradient is −a/b. For 2x + 3y − 6 = 0 the gradient is −2/3.",
      ],
      points: ["y = mx + c", "y − y₁ = m(x − x₁)", "ax + by + c = 0 has gradient −a/b"],
    },
    {
      heading: "2. Intercepts",
      paragraphs: [
        "The y-intercept is where x = 0; the x-intercept is where y = 0. For 3x − 4y = 12: x = 0 gives y = −3, and y = 0 gives x = 4. For 5x − 2y + 10 = 0, y = (5/2)x + 5, so the gradient is 5/2, the y-intercept is 5 and the x-intercept is −2. The line y = 2x − 4 meets the x-axis at (2, 0).",
      ],
    },
    {
      heading: "3. Parallel and perpendicular lines",
      paragraphs: [
        "Parallel lines have equal gradients: m₁ = m₂. y = 4x + 1 and y = 4x − 3 are parallel. If y = kx + 2 is parallel to 3x − y = 4 (gradient 3), then k = 3. If 2x + ky = 5 is parallel to 4x + 6y = 1, then −2/k = −4/6 and k = 3.",
        "Perpendicular lines have gradients whose product is −1: m₁m₂ = −1, so each gradient is the negative reciprocal of the other. A line perpendicular to y = 2x + 5 has gradient −1/2. The lines 3x − 2y + 4 = 0 (gradient 3/2) and 2x + 3y − 1 = 0 (gradient −2/3) are perpendicular, because (3/2)(−2/3) = −1.",
        "Example: the line through (3, 1) perpendicular to y = 3x has gradient −1/3, so y − 1 = −(1/3)(x − 3), which simplifies to x + 3y − 6 = 0.",
      ],
    },
    {
      heading: "4. Perpendicular bisectors and intersections",
      paragraphs: [
        "The perpendicular bisector of AB passes through the midpoint of AB at right angles to it. For A(1, 2) and B(5, 6): midpoint (3, 4), gradient of AB = 1, so the bisector has gradient −1: y − 4 = −(x − 3), that is x + y − 7 = 0.",
        "To find where two lines meet, solve their equations simultaneously. y = 2x − 1 and x + y = 5: substituting, x + 2x − 1 = 5, so x = 2 and y = 3. The lines meet at (2, 3).",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "In ax + by + c = 0 the gradient is −a/b, not a/b. Rearrange to y = … if unsure.",
    "Perpendicular gradients multiply to −1: flip the fraction and change the sign.",
    "Parallel lines have equal gradients but different intercepts; equal intercepts too would make them the same line.",
    "The y-intercept is c in y = mx + c, the value of y when x = 0.",
    "A perpendicular bisector needs both the midpoint and the perpendicular gradient.",
    "Check an equation by substituting the given points.",
  ],
  summary:
    "A straight line can be written as y = mx + c, as y − y₁ = m(x − x₁) through a known point, or as ax + by + c = 0 with gradient −a/b. Intercepts come from putting x = 0 or y = 0. Parallel lines have equal gradients and perpendicular lines have gradients with product −1. The perpendicular bisector of AB passes through its midpoint with the negative-reciprocal gradient, and two lines meet where their equations are both satisfied.",
  quick: {
    intro: "Week 5 revision sheet. Equations of lines and the two gradient conditions.",
    blocks: [
      {
        heading: "1. Equations",
        points: [
          "Through (1, 2), m = 3: y = 3x − 1.",
          "Through (2, −1) and (4, 3): y = 2x − 5.",
          "2x + 3y − 6 = 0: gradient −2/3.",
        ],
      },
      {
        heading: "2. Parallel and perpendicular",
        points: [
          "Parallel: m₁ = m₂.",
          "Perpendicular: m₁m₂ = −1 (y = 2x → −1/2).",
        ],
        memory: "Perpendicular: flip and change sign.",
      },
      {
        heading: "3. Applications",
        points: [
          "Perpendicular bisector of (1, 2), (5, 6): x + y − 7 = 0.",
          "y = 2x − 1 and x + y = 5 meet at (2, 3).",
        ],
      },
    ],
    likely: [
      { question: "Find the equation of the line through (1, 2) with gradient 3.", answer: "y = 3x − 1." },
      { question: "Find the gradient of 2x + 3y − 6 = 0.", answer: "−2/3." },
      { question: "Find the gradient of a line perpendicular to y = 2x + 5.", answer: "−1/2." },
      { question: "Find the equation of the line through (2, −1) and (4, 3).", answer: "y = 2x − 5." },
      { question: "Find the x-intercept of 3x − 4y = 12.", answer: "4." },
      { question: "Show that 3x − 2y + 4 = 0 and 2x + 3y − 1 = 0 are perpendicular.", answer: "Gradients 3/2 and −2/3 multiply to −1." },
      { question: "Find the perpendicular bisector of A(1, 2) and B(5, 6).", answer: "x + y − 7 = 0." },
      { question: "Where do y = 2x − 1 and x + y = 5 meet?", answer: "(2, 3)." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "What is the gradient of y = 3x − 5?", options: ["3", "−5", "5", "1/3"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "What is the y-intercept of y = −2x + 7?", options: ["−2", "7", "2", "−7"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "Find the equation of the line through (1, 2) with gradient 3.", options: ["y = 3x + 2", "y = 3x + 1", "y = 3x − 1", "y = 2x + 3"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Find the gradient of the line 2x + 3y − 6 = 0.", options: ["2/3", "3/2", "−3/2", "−2/3"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Which line is parallel to y = 4x + 1?", options: ["y = 4x − 3", "y = −4x + 1", "y = x/4 + 1", "y = −x/4 − 3"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Find the gradient of a line perpendicular to y = 2x + 5.", options: ["2", "−1/2", "1/2", "−2"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Find the equation of the line through (0, 0) and (2, 6).", options: ["y = 2x", "y = 6x", "y = 3x", "y = x/3"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Find the x-intercept of 3x − 4y = 12.", options: ["−3", "3", "−4", "4"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "The lines y = 2x + 1 and y = −x/2 + 3 are", options: ["perpendicular", "parallel", "the same line", "neither parallel nor perpendicular"], answer: "A", explanation: "2 × (−1/2) = −1." },
    { number: 10, kind: "Objective", prompt: "y = kx + 2 is parallel to 3x − y = 4. Find k.", options: ["−3", "3", "1/3", "4"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Find the equation of the line through (2, −1) and (4, 3).", options: ["y = 2x + 5", "y = 2x − 3", "y = 2x − 5", "y = x − 3"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "At which point does y = 2x − 4 meet the x-axis?", options: ["(0, −4)", "(−2, 0)", "(4, 0)", "(2, 0)"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Find the equation of the line through (3, 1) perpendicular to y = 3x.", options: ["x + 3y − 6 = 0", "3x + y − 10 = 0", "x − 3y = 0", "x + 3y + 6 = 0"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "The lines 2x + ky = 5 and 4x + 6y = 1 are parallel. Find k.", options: ["2", "3", "6", "12"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Find the equation of the line through (−1, 4) and (3, −4), in the form ax + by + c = 0.", answer: "Gradient = (−4 − 4)/(3 + 1) = −2. y − 4 = −2(x + 1), so y = −2x + 2, that is 2x + y − 2 = 0." },
    { number: 16, kind: "Theory", prompt: "Find the gradient, the y-intercept and the x-intercept of 5x − 2y + 10 = 0.", answer: "2y = 5x + 10, so y = (5/2)x + 5. Gradient 5/2, y-intercept 5. Putting y = 0: 5x + 10 = 0, so the x-intercept is −2." },
    { number: 17, kind: "Theory", prompt: "Find the equation of the perpendicular bisector of the line joining A(1, 2) and B(5, 6).", answer: "Midpoint (3, 4). Gradient of AB = 4/4 = 1, so the perpendicular gradient is −1. y − 4 = −1(x − 3), so y = −x + 7, that is x + y − 7 = 0." },
    { number: 18, kind: "Theory", prompt: "Show that the lines 3x − 2y + 4 = 0 and 2x + 3y − 1 = 0 are perpendicular.", answer: "First line: y = (3/2)x + 2, gradient 3/2. Second line: y = −(2/3)x + 1/3, gradient −2/3. Product (3/2)(−2/3) = −1, so the lines are perpendicular." },
    { number: 19, kind: "Theory", prompt: "Find the point of intersection of y = 2x − 1 and x + y = 5.", answer: "Substitute: x + (2x − 1) = 5, so 3x = 6 and x = 2. Then y = 3. They meet at (2, 3)." },
    { number: 20, kind: "Theory", prompt: "The line through (k, 3) and (2, −1) is parallel to y = 2x + 7. Find k.", answer: "The gradient must be 2: (3 − (−1))/(k − 2) = 2, so 4 = 2(k − 2), 4 = 2k − 4 and k = 4." },
  ] as PracticeQuestion[],
};
