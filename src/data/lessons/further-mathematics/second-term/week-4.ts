import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const fm2Week4: Lesson = {
  id: "ss1-second-further-mathematics-week-4",
  week: "Week 04",
  title: "The straight line: distance, midpoint and gradient",
  subtitle: "Find the distance between two points, the midpoint of a line segment and the gradient of a line, and use them to test triangles and collinear points.",
  source: "Written by Edify for the SS1 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Derive and use the distance formula.",
    "Find the midpoint of a line segment, and an end point from the midpoint.",
    "Find the gradient of a line through two points.",
    "Interpret zero and undefined gradients and the angle a line makes with the x-axis.",
    "Show that points are collinear or that a triangle is isosceles or right-angled.",
  ],
  sections: [
    {
      heading: "1. The distance between two points",
      paragraphs: [
        "For A(x₁, y₁) and B(x₂, y₂), draw a right-angled triangle with AB as the hypotenuse: its horizontal side is x₂ − x₁ and its vertical side is y₂ − y₁. By Pythagoras, AB = √[(x₂ − x₁)² + (y₂ − y₁)²].",
        "Example: the distance from (1, 2) to (4, 6) is √(3² + 4²) = 5. From (3, −2) to (−3, 6) it is √(36 + 64) = 10. From the origin to (−5, 12) it is 13. The order of the points does not matter, because the differences are squared.",
      ],
    },
    {
      heading: "2. The midpoint",
      paragraphs: [
        "The midpoint of A(x₁, y₁) and B(x₂, y₂) is ((x₁ + x₂)/2, (y₁ + y₂)/2): the average of the x-coordinates and of the y-coordinates. The midpoint of (2, −3) and (6, 5) is (4, 1).",
        "To find an end point, work backwards. If the midpoint of AB is (3, 4) and A is (1, 1), then (1 + x)/2 = 3 and (1 + y)/2 = 4, so B = (5, 7).",
      ],
    },
    {
      heading: "3. The gradient",
      paragraphs: [
        "The gradient (slope) m of the line through (x₁, y₁) and (x₂, y₂) is m = (y₂ − y₁)/(x₂ − x₁): the rise divided by the run. Through (1, 2) and (3, 8), m = 6/2 = 3. Through (−2, 5) and (2, −3), m = −8/4 = −2.",
        "A positive gradient rises to the right and a negative one falls. A horizontal line has gradient 0; a vertical line has an undefined gradient, because the run is 0. The gradient also equals tan θ, where θ is the angle the line makes with the positive x-axis: a line of gradient 1 makes 45°.",
      ],
      points: ["Distance: √[(x₂ − x₁)² + (y₂ − y₁)²]", "Midpoint: ((x₁ + x₂)/2, (y₁ + y₂)/2)", "Gradient: (y₂ − y₁)/(x₂ − x₁) = tan θ"],
    },
    {
      heading: "4. Using the formulas",
      paragraphs: [
        "Collinear points lie on one straight line, so the gradients between pairs are equal. For (−1, −3), (1, 1) and (3, 5), both gradients are 2, so the points are collinear.",
        "Shapes: for A(2, 1), B(6, 4) and C(2, 7), AB = 5, BC = 5 and AC = 6, so the triangle is isosceles with perimeter 16. Unknowns: if the distance between (k, 2) and (1, 6) is 5, then (k − 1)² + 16 = 25, so k − 1 = ±3 and k = 4 or −2.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Subtract the coordinates in the same order on the top and bottom of the gradient formula.",
    "A vertical line’s gradient is undefined, not 0; a horizontal line’s gradient is 0.",
    "In the distance formula the differences are squared, so negative differences are fine.",
    "The midpoint is an average: add and divide by 2.",
    "Equations like (k − 1)² = 9 have two answers, k − 1 = 3 or −3.",
    "Equal gradients between pairs of points show collinearity.",
  ],
  summary:
    "The distance between two points is √[(x₂ − x₁)² + (y₂ − y₁)²], from Pythagoras. The midpoint is the average of the coordinates, and an end point can be found from the midpoint by working backwards. The gradient is (y₂ − y₁)/(x₂ − x₁) = tan θ; it is 0 for horizontal lines and undefined for vertical ones. Equal gradients show collinear points, and lengths classify triangles.",
  quick: {
    intro: "Week 4 revision sheet. Three formulas.",
    blocks: [
      {
        heading: "1. Formulas",
        points: [
          "d = √[(x₂ − x₁)² + (y₂ − y₁)²].",
          "M = ((x₁ + x₂)/2, (y₁ + y₂)/2).",
          "m = (y₂ − y₁)/(x₂ − x₁) = tan θ.",
        ],
      },
      {
        heading: "2. Examples",
        points: [
          "(1, 2) to (4, 6): d = 5.",
          "Midpoint of (2, −3) and (6, 5): (4, 1).",
          "Through (−2, 5) and (2, −3): m = −2.",
        ],
        warning: "Vertical line: gradient undefined.",
      },
    ],
    likely: [
      { question: "Find the distance between (1, 2) and (4, 6).", answer: "5." },
      { question: "Find the midpoint of (2, −3) and (6, 5).", answer: "(4, 1)." },
      { question: "Find the gradient of the line through (1, 2) and (3, 8).", answer: "3." },
      { question: "The midpoint of AB is (3, 4) and A is (1, 1). Find B.", answer: "(5, 7)." },
      { question: "Show that (−1, −3), (1, 1) and (3, 5) are collinear.", answer: "The gradients between the pairs are both 2." },
      { question: "What is the gradient of a vertical line?", answer: "Undefined." },
      { question: "If the distance between (k, 2) and (1, 6) is 5, find k.", answer: "k = 4 or −2." },
      { question: "What angle does a line of gradient 1 make with the x-axis?", answer: "45°." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Find the distance between (1, 2) and (4, 6).", options: ["5", "7", "25", "√7"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Find the midpoint of the line joining (2, −3) and (6, 5).", options: ["(8, 2)", "(4, 1)", "(2, 4)", "(4, −1)"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "Find the gradient of the line through (1, 2) and (3, 8).", options: ["1/3", "6", "3", "−3"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Find the gradient of the line through (−2, 5) and (2, −3).", options: ["2", "1/2", "−1/2", "−2"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Find the distance from the origin to (−5, 12).", options: ["13", "17", "7", "√119"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "What is the gradient of a horizontal line?", options: ["undefined", "0", "1", "−1"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "The midpoint of AB is (3, 4) and A is (1, 1). Find B.", options: ["(2, 2.5)", "(4, 5)", "(5, 7)", "(7, 5)"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "What is the gradient of a vertical line?", options: ["0", "1", "−1", "undefined"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "The gradient of the line through (2, k) and (5, 10) is 2. Find k.", options: ["4", "16", "6", "−4"], answer: "A", explanation: "(10 − k)/3 = 2, so 10 − k = 6." },
    { number: 10, kind: "Objective", prompt: "Find the distance between (−1, −1) and (2, 3).", options: ["4", "5", "7", "√7"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "The points (1, 1), (2, 3) and (3, 5) are", options: ["the vertices of a right-angled triangle", "all the same distance from the origin", "collinear", "on a circle with centre at the origin"], answer: "C", explanation: "Both gradients are 2." },
    { number: 12, kind: "Objective", prompt: "Find the gradient of the line through (0, 0) and (4, 2).", options: ["2", "4", "−1/2", "1/2"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Find the length of AB, where A is (3, −2) and B is (−3, 6).", options: ["10", "14", "8", "6"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Find the midpoint of (−4, 7) and (2, −1).", options: ["(−3, 4)", "(−1, 3)", "(1, −3)", "(−2, 6)"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Derive the formula for the distance between A(x₁, y₁) and B(x₂, y₂).", answer: "Draw a horizontal line through A and a vertical line through B, meeting at C(x₂, y₁). Triangle ACB is right-angled at C, with AC = x₂ − x₁ and CB = y₂ − y₁. By Pythagoras, AB² = (x₂ − x₁)² + (y₂ − y₁)², so AB = √[(x₂ − x₁)² + (y₂ − y₁)²]." },
    { number: 16, kind: "Theory", prompt: "A(2, 1), B(6, 4) and C(2, 7) are the vertices of a triangle. Show that it is isosceles and find its perimeter.", answer: "AB = √(16 + 9) = 5, BC = √(16 + 9) = 5 and AC = √(0 + 36) = 6. Since AB = BC, the triangle is isosceles. Perimeter = 5 + 5 + 6 = 16 units." },
    { number: 17, kind: "Theory", prompt: "Show that the points (−1, −3), (1, 1) and (3, 5) are collinear.", answer: "Gradient from (−1, −3) to (1, 1) = 4/2 = 2. Gradient from (1, 1) to (3, 5) = 4/2 = 2. The gradients are equal and the lines share the point (1, 1), so the three points are collinear." },
    { number: 18, kind: "Theory", prompt: "P is (−2, 3) and Q is (4, −5). Find the midpoint and the length of PQ.", answer: "Midpoint = ((−2 + 4)/2, (3 − 5)/2) = (1, −1). Length = √(6² + (−8)²) = √100 = 10." },
    { number: 19, kind: "Theory", prompt: "The distance between (k, 2) and (1, 6) is 5 units. Find the possible values of k.", answer: "(k − 1)² + (2 − 6)² = 25, so (k − 1)² + 16 = 25 and (k − 1)² = 9. Then k − 1 = 3 or −3, so k = 4 or k = −2." },
    { number: 20, kind: "Theory", prompt: "Find the angle that the line through (1, 1) and (4, 4) makes with the positive x-axis.", answer: "The gradient is (4 − 1)/(4 − 1) = 1. Since gradient = tan θ, tan θ = 1 and θ = 45°." },
  ] as PracticeQuestion[],
};
