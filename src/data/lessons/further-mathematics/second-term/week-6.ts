import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const fm2Week6: Lesson = {
  id: "ss1-second-further-mathematics-week-6",
  week: "Week 06",
  title: "Linear form and areas from coordinates",
  subtitle: "Turn curved relationships into straight-line graphs to find their constants, and find the areas of triangles and quadrilaterals from the coordinates of their vertices.",
  source: "Written by Edify for the SS1 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Reduce relationships such as y = ax² + b, y = a/x + b and y = ax² + bx to linear form.",
    "Use logarithms to reduce y = axⁿ and y = abˣ to linear form.",
    "Find unknown constants from the gradient and intercept of the linear graph, or from two points.",
    "Find the area of a triangle from the coordinates of its vertices.",
    "Find the area of a quadrilateral and test points for collinearity using areas.",
  ],
  sections: [
    {
      heading: "1. Why linear form?",
      paragraphs: [
        "A straight line is easy to draw and read: its gradient and intercept give two constants at once. When experimental data follow a curve with unknown constants, we choose new variables X and Y so that the relationship becomes Y = mX + c, plot Y against X, and read the constants from the gradient m and intercept c.",
      ],
    },
    {
      heading: "2. Reductions without logarithms",
      paragraphs: [
        "y = ax² + b: plot y against X = x²; gradient a, intercept b. y = a/x + b: plot y against X = 1/x; gradient a, intercept b. y = k√x: plot y against √x; gradient k. y = ax² + bx: divide by x to get y/x = ax + b; plot y/x against x; gradient a, intercept b.",
        "Example: y = ax² + bx passes through (1, 5) and (2, 14). Then y/x = ax + b gives 5 = a + b and 7 = 2a + b, so a = 2 and b = 3. Check: y = 2x² + 3x gives 5 at x = 1 and 14 at x = 2. Example: y = a/x + b passes through (1, 7) and (2, 5): 7 = a + b and 5 = a/2 + b, so a/2 = 2, a = 4 and b = 3.",
      ],
      points: ["y = ax² + b → y against x²", "y = a/x + b → y against 1/x", "y = ax² + bx → y/x against x"],
    },
    {
      heading: "3. Reductions with logarithms",
      paragraphs: [
        "y = axⁿ: take logs: log y = log a + n log x. Plot log y against log x; the gradient is n and the intercept is log a.",
        "y = abˣ: log y = log a + x log b. Plot log y against x; the gradient is log b and the intercept is log a. Example: if the intercept is 0.3010 and the gradient is 0.4771, then log a = 0.3010, so a = 2, and log b = 0.4771, so b = 3, giving y = 2 × 3ˣ.",
      ],
    },
    {
      heading: "4. Area of a triangle from coordinates",
      paragraphs: [
        "For vertices (x₁, y₁), (x₂, y₂) and (x₃, y₃): Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|. The bars mean take the positive value.",
        "Example: A(1, 2), B(4, 6), C(7, 1): ½ |1(6 − 1) + 4(1 − 2) + 7(2 − 6)| = ½ |5 − 4 − 28| = ½ × 27 = 13.5 square units. When one side is horizontal, base × height ÷ 2 is quicker: (1, 1), (5, 1), (3, 4) has base 4 and height 3, so area 6.",
        "If the formula gives 0, the three points are collinear: (1, 3), (2, 5), (4, 9) give ½ |1(5 − 9) + 2(9 − 3) + 4(3 − 5)| = ½ |−4 + 12 − 8| = 0.",
      ],
    },
    {
      heading: "5. Area of a quadrilateral",
      paragraphs: [
        "Split the quadrilateral into two triangles along a diagonal and add their areas, or use the shoelace method: list the vertices in order around the shape, repeat the first at the end, and compute ½ |Σ (xᵢyᵢ₊₁ − xᵢ₊₁yᵢ)|.",
        "Example: (1, 1), (5, 1), (6, 4), (2, 5). Terms: 1×1 − 5×1 = −4; 5×4 − 6×1 = 14; 6×5 − 2×4 = 22; 2×1 − 1×5 = −3. Sum 29, so the area is 14.5 square units. The vertices must be taken in order around the figure, not in any order.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "For y = ax² + bx, divide by x first: y/x = ax + b.",
    "For y = abˣ, the intercept is log a and the gradient is log b; take antilogs to find a and b.",
    "For y = axⁿ, plot log y against log x; the gradient is n itself.",
    "The area formula can give a negative value before the bars; area is always positive.",
    "An area of 0 means the three points are collinear.",
    "In the shoelace method, list the vertices in order around the shape.",
  ],
  summary:
    "To find the constants in a curved relationship, rewrite it as Y = mX + c: plot y against x² for y = ax² + b, y against 1/x for y = a/x + b, y/x against x for y = ax² + bx, log y against log x for y = axⁿ and log y against x for y = abˣ, then read the constants from the gradient and intercept. The area of a triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) is ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|; zero area means collinear points. A quadrilateral’s area comes from two triangles or the shoelace method.",
  quick: {
    intro: "Week 6 revision sheet. Choose the right axes, then use the area formula.",
    blocks: [
      {
        heading: "1. Linear form",
        points: [
          "y = ax² + b: y vs x². y = a/x + b: y vs 1/x.",
          "y = ax² + bx: y/x vs x.",
          "y = axⁿ: log y vs log x (gradient n).",
          "y = abˣ: log y vs x (gradient log b, intercept log a).",
        ],
      },
      {
        heading: "2. Areas",
        points: [
          "Triangle: ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.",
          "Area 0 ⇒ collinear.",
          "Quadrilateral: two triangles or shoelace, vertices in order.",
        ],
        warning: "Take the positive value: areas are never negative.",
      },
    ],
    likely: [
      { question: "How would you plot y = ax² + b to get a straight line?", answer: "Plot y against x²; gradient a, intercept b." },
      { question: "Reduce y = ax² + bx to linear form.", answer: "y/x = ax + b; plot y/x against x." },
      { question: "For y = abˣ, what are the gradient and intercept of log y against x?", answer: "Gradient log b, intercept log a." },
      { question: "Find the area of the triangle (1, 2), (4, 6), (7, 1).", answer: "13.5 square units." },
      { question: "Use areas to show (1, 3), (2, 5), (4, 9) are collinear.", answer: "The area formula gives 0." },
      { question: "Find the area of the triangle (0, 0), (4, 0), (0, 3).", answer: "6 square units." },
      { question: "y = a/x + b passes through (1, 7) and (2, 5). Find a and b.", answer: "a = 4, b = 3." },
      { question: "Find the area of the quadrilateral (1, 1), (5, 1), (6, 4), (2, 5).", answer: "14.5 square units." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "To reduce y = ax² + b to a straight line, plot y against", options: ["x²", "x", "√x", "1/x"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "To reduce y = a/x + b to a straight line, plot y against", options: ["x", "1/x", "x²", "log x"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "When log y is plotted against log x for y = axⁿ, the gradient is", options: ["a", "log a", "n", "x"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "When log y is plotted against x for y = abˣ, the intercept is", options: ["b", "log b", "a", "log a"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "When y/x is plotted against x for y = ax² + bx, the gradient is", options: ["a", "b", "x", "a + b"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Find the area of the triangle with vertices (0, 0), (4, 0) and (0, 3).", options: ["12", "6", "7", "3.5"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Find the area of the triangle with vertices (1, 1), (5, 1) and (3, 4).", options: ["12", "8", "6", "10"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Find the area of the rectangle with vertices (0, 0), (4, 0), (4, 3) and (0, 3).", options: ["7", "14", "24", "12"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "For y = 3x² + 2, y is plotted against x². Find the gradient of the line.", options: ["3", "2", "5", "6"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Find the area of the triangle with vertices (1, 2), (2, 4) and (3, 6).", options: ["2", "0", "6", "4"], answer: "B", explanation: "The points are collinear (gradient 2 throughout)." },
    { number: 11, kind: "Objective", prompt: "Find the area of the triangle with vertices (2, 3), (5, 7) and (8, 3).", options: ["24", "18", "12", "6"], answer: "C", explanation: "Base 6 along y = 3, height 4." },
    { number: 12, kind: "Objective", prompt: "To reduce y = k√x to a straight line, plot y against", options: ["x", "x²", "log x", "√x"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Find the area of the triangle with vertices (−1, 0), (3, 0) and (1, 5).", options: ["10", "20", "15", "5"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Find the area of the quadrilateral with vertices (0, 0), (2, 0), (3, 2) and (0, 3), taken in order.", options: ["13", "6.5", "6", "7.5"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Explain how y = abˣ can be reduced to a linear form. If the graph has intercept 0.3010 and gradient 0.4771, find a and b.", answer: "Take logs: log y = log a + x log b. Plotting log y against x gives a straight line with gradient log b and intercept log a. log a = 0.3010, so a = 2; log b = 0.4771, so b = 3. The relationship is y = 2 × 3ˣ." },
    { number: 16, kind: "Theory", prompt: "y = ax² + bx passes through (1, 5) and (2, 14). Use the linear form y/x = ax + b to find a and b.", answer: "At x = 1: 5 = a + b. At x = 2: 14/2 = 7 = 2a + b. Subtracting, a = 2 and b = 3, so y = 2x² + 3x. Check: x = 2 gives 8 + 6 = 14." },
    { number: 17, kind: "Theory", prompt: "Find the area of the triangle with vertices A(1, 2), B(4, 6) and C(7, 1).", answer: "½|1(6 − 1) + 4(1 − 2) + 7(2 − 6)| = ½|5 − 4 − 28| = ½ × 27 = 13.5 square units." },
    { number: 18, kind: "Theory", prompt: "Find the area of the quadrilateral with vertices (1, 1), (5, 1), (6, 4) and (2, 5), taken in order.", answer: "Shoelace terms: 1×1 − 5×1 = −4; 5×4 − 6×1 = 14; 6×5 − 2×4 = 22; 2×1 − 1×5 = −3. Sum = 29. Area = 29/2 = 14.5 square units." },
    { number: 19, kind: "Theory", prompt: "Use the area formula to show that (1, 3), (2, 5) and (4, 9) are collinear.", answer: "½|1(5 − 9) + 2(9 − 3) + 4(3 − 5)| = ½|−4 + 12 − 8| = 0. A triangle of zero area is flat, so the points are collinear." },
    { number: 20, kind: "Theory", prompt: "y = a/x + b passes through (1, 7) and (2, 5). Find a and b.", answer: "At x = 1: 7 = a + b. At x = 2: 5 = a/2 + b. Subtracting, a/2 = 2, so a = 4 and b = 3." },
  ] as PracticeQuestion[],
};
