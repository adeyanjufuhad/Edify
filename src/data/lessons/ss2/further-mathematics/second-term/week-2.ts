import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFurtherMathematicsWeek2: Lesson = {
  id: "ss2-second-further-mathematics-week-2",
  week: "Week 02",
  title: "Equation of a circle",
  subtitle: "Write the equation of a circle from its centre and radius or from its diameter, convert between the two forms, and find the centre and radius.",
  source: "Written by Edify for the SS2 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Write the equation of a circle with a given centre and radius, in the form (x − a)² + (y − b)² = r².",
    "Expand the equation into the general form x² + y² + 2gx + 2fy + c = 0.",
    "Find the centre and radius of a circle given in general form, by completing the square.",
    "Find the equation of a circle given the end points of its diameter.",
    "Explain why a circle is a conic section.",
  ],
  sections: [
    {
      heading: "1. The equation from the centre and radius",
      paragraphs: [
        "Take any point (x, y) on a circle with centre (a, b) and radius r. The distance from (a, b) to (x, y) is r. By the distance formula, √((x − a)² + (y − b)²) = r. Squaring both sides gives the standard form of the equation: (x − a)² + (y − b)² = r².",
        "Worked example. Find the equation of the circle with centre (3, −2) and radius 5. Substitute a = 3, b = −2 and r = 5: (x − 3)² + (y − (−2))² = 5², which is (x − 3)² + (y + 2)² = 25. Check: the point (3 + 5, −2) = (8, −2) is 5 units from the centre, and (8 − 3)² + (−2 + 2)² = 25 ✓.",
      ],
    },
    {
      heading: "2. The general form",
      paragraphs: [
        "Expanding the standard form gives the general form. Continuing the example: (x − 3)² = x² − 6x + 9 and (y + 2)² = y² + 4y + 4, so x² − 6x + 9 + y² + 4y + 4 = 25. Collecting terms gives x² + y² − 6x + 4y − 12 = 0.",
        "The general form of a circle is x² + y² + 2gx + 2fy + c = 0. The coefficients of x² and y² are both 1, and there is no xy term. Comparing with the expanded example, 2g = −6 so g = −3, and 2f = 4 so f = 2, and c = −12.",
        "From the general form, the centre is (−g, −f) and the radius is √(g² + f² − c). For the example: centre (3, −2) and radius √(9 + 4 + 12) = √25 = 5, which agrees with the start.",
      ],
      points: [
        "Standard form: (x − a)² + (y − b)² = r², centre (a, b).",
        "General form: x² + y² + 2gx + 2fy + c = 0, centre (−g, −f), radius √(g² + f² − c).",
      ],
    },
    {
      heading: "3. Finding the centre and radius",
      paragraphs: [
        "When a circle is given in general form, complete the square for x and for y separately. To complete the square for x² + px, add and subtract (p/2)². For example, x² − 8x = (x − 4)² − 16, because (x − 4)² = x² − 8x + 16.",
        "Worked example. Find the centre and radius of x² + y² − 8x + 6y − 11 = 0. Group the terms: (x² − 8x) + (y² + 6y) = 11. Complete the squares: (x − 4)² − 16 + (y + 3)² − 9 = 11. So (x − 4)² + (y + 3)² = 11 + 16 + 9 = 36. The centre is (4, −3) and the radius is √36 = 6.",
        "Check with the formula: g = −4, f = 3 and c = −11, so the centre is (4, −3) and the radius is √(16 + 9 + 11) = √36 = 6 ✓.",
      ],
    },
    {
      heading: "4. Circle with a given diameter",
      paragraphs: [
        "If A(x₁, y₁) and B(x₂, y₂) are the end points of a diameter, a point P(x, y) lies on the circle exactly when angle APB is a right angle. That is the same as saying the vectors PA and PB are perpendicular, which gives the equation (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0.",
        "Worked example. Find the equation of the circle with diameter joining A(1, 2) and B(5, −4). Substitute: (x − 1)(x − 5) + (y − 2)(y + 4) = 0. Expand: x² − 6x + 5 + y² + 2y − 8 = 0, so x² + y² − 6x + 2y − 3 = 0.",
        "Check: the centre is the midpoint of AB, which is ((1 + 5)/2, (2 − 4)/2) = (3, −1). Half the length of AB is √(4² + 6²)/2 = √52/2 = √13. The distance from (3, −1) to A(1, 2) is √(2² + 3²) = √13, which agrees. Using the general form, g = −3, f = 1, c = −3, so the radius is √(9 + 1 + 3) = √13 ✓.",
      ],
    },
    {
      heading: "5. A circle as a conic section",
      paragraphs: [
        "A conic section is a curve made when a plane cuts a cone. A circle is formed when a plane cuts a right circular cone at right angles to its axis. Cutting the cone at a slant gives an ellipse, a parabola or a hyperbola, depending on the angle. This is why the circle is one of the conic sections.",
        "Not every equation of the form x² + y² + 2gx + 2fy + c = 0 is a real circle. Completing the square gives (x + g)² + (y + f)² = g² + f² − c. If g² + f² − c is negative, no real points satisfy the equation, so it is not a real circle. If it is zero, the equation gives a single point.",
        "Worked example. Test x² + y² + 4x − 6y + 20 = 0. Here g = 2, f = −3 and c = 20, so g² + f² − c = 4 + 9 − 20 = −7. Since −7 is negative, the equation does not represent a real circle.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The general form has x² and y² with the same coefficient of 1, and no xy term.",
    "The centre of x² + y² + 2gx + 2fy + c = 0 is (−g, −f), with the signs changed.",
    "The radius is √(g² + f² − c), not √(g² + f² + c). The sign of c matters.",
    "To complete the square for x² + px, add and subtract (p/2)², and then keep the subtracted number on the right side.",
    "For a circle given by diameter endpoints, use (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0.",
    "A circle is a conic section, formed by a plane cutting a cone at right angles to its axis.",
  ],
  summary:
    "A circle with centre (a, b) and radius r has the equation (x − a)² + (y − b)² = r². Expanding gives the general form x² + y² + 2gx + 2fy + c = 0, with centre (−g, −f) and radius √(g² + f² − c). Completing the square finds the centre and radius of a general equation, and the diameter end points give the equation directly. A circle is a conic section formed by a plane cutting a cone at right angles to its axis.",
  quick: {
    intro: "Week 2 revision sheet. Standard form, general form, centre and radius, and diameter end points.",
    blocks: [
      {
        heading: "1. Standard form",
        points: [
          "Centre (a, b), radius r: (x − a)² + (y − b)² = r².",
          "Watch the signs: centre (3, −2) gives (x − 3)² + (y + 2)².",
        ],
      },
      {
        heading: "2. General form",
        points: [
          "x² + y² + 2gx + 2fy + c = 0.",
          "Centre (−g, −f). Radius √(g² + f² − c).",
        ],
        warning: "The centre uses the opposite sign of g and f. The radius uses −c inside the root.",
      },
      {
        heading: "3. Diameter and conics",
        points: [
          "Diameter AB: (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0.",
          "A circle is formed when a plane cuts a cone at right angles to its axis.",
        ],
      },
    ],
    likely: [
      { question: "What is the standard form of a circle with centre (a, b) and radius r?", answer: "(x − a)² + (y − b)² = r²." },
      { question: "In the general form x² + y² + 2gx + 2fy + c = 0, what is the centre?", answer: "(−g, −f)." },
      { question: "What is the radius of x² + y² + 2gx + 2fy + c = 0?", answer: "√(g² + f² − c)." },
      { question: "What is the coefficient of x² in the general form?", answer: "1." },
      { question: "Find the centre of x² + y² − 10x + 4y + 4 = 0.", answer: "(5, −2)." },
      { question: "Why is a circle a conic section?", answer: "A plane cutting a cone at right angles to its axis forms a circle." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The equation of a circle with centre (a, b) and radius r is", options: ["(x − a)² + (y − b)² = r²", "(x + a)² + (y + b)² = r", "(x − a) + (y − b) = r²", "x² + y² = a² + b²"], answer: "A", explanation: "Each point on the circle is a distance r from (a, b), so the squared distance is r²." },
    { number: 2, kind: "Objective", prompt: "The centre of the circle x² + y² + 6x − 4y + 9 = 0 is", options: ["(3, −2)", "(−6, 4)", "(6, −4)", "(−3, 2)"], answer: "D", explanation: "Here g = 3 and f = −2, so the centre is (−g, −f) = (−3, 2)." },
    { number: 3, kind: "Objective", prompt: "The radius of the circle x² + y² − 8x − 2y + 8 = 0 is", options: ["3", "2", "4", "9"], answer: "A", explanation: "g = −4, f = −1, c = 8, so r² = 16 + 1 − 8 = 9 and r = 3." },
    { number: 4, kind: "Objective", prompt: "The circle x² + y² = 49 has a radius of", options: ["49", "24.5", "7", "2401"], answer: "C", explanation: "The right side is r², so r² = 49 and r = 7." },
    { number: 5, kind: "Objective", prompt: "The equation of the circle with centre (2, −1) and radius 3 is", options: ["(x + 2)² + (y − 1)² = 9", "(x − 2)² + (y + 1)² = 9", "(x − 2)² + (y + 1)² = 3", "x² + y² − 2x + y = 9"], answer: "B", explanation: "Substitute a = 2, b = −1 and r = 3 into the standard form, giving r² = 9." },
    { number: 6, kind: "Objective", prompt: "Which of these is the general equation of a circle?", options: ["x² + y² + 2gx + 2fy + c = 0", "x² + 2y² + 2gx + c = 0", "x + y + 2gx + 2fy + c = 0", "x² − y² + 2gx + 2fy + c = 0"], answer: "A", explanation: "A circle needs equal coefficients of x² and y², with no xy term, and those coefficients must be 1." },
    { number: 7, kind: "Objective", prompt: "The centre of a circle with equation x² + y² + 2gx + 2fy + c = 0 is", options: ["(g, f)", "(2g, 2f)", "(−g, −f)", "(−2g, −2f)"], answer: "C", explanation: "Completing the square gives (x + g)² + (y + f)², so the centre is (−g, −f)." },
    { number: 8, kind: "Objective", prompt: "The radius of the circle x² + y² + 2gx + 2fy + c = 0 is", options: ["√(g² + f² + c)", "√(g² + f² − c)", "g + f − c", "√(c − g² − f²)"], answer: "B", explanation: "The radius is the square root of g² + f² − c, which is the value of r² after completing the square." },
    { number: 9, kind: "Objective", prompt: "A circle has equation (x + 1)² + (y − 3)² = 16. Its radius is", options: ["√7", "16", "8", "4"], answer: "D", explanation: "The right side is r² = 16, so the radius is 4." },
    { number: 10, kind: "Objective", prompt: "The diameter of the circle x² + y² = 36 is", options: ["3", "12", "6", "18"], answer: "B", explanation: "The radius is √36 = 6, so the diameter is 2 × 6 = 12." },
    { number: 11, kind: "Objective", prompt: "A circle is called a conic section because it can be formed by", options: ["folding a sheet of paper in half", "drawing a line through two points", "joining the midpoints of a square", "cutting a cone by a plane at right angles to its axis"], answer: "D", explanation: "A plane cutting a right circular cone at right angles to its axis gives a circle." },
    { number: 12, kind: "Objective", prompt: "The point (2, 5) lies on the circle x² + y² = 29 because", options: ["2² × 5² = 29", "2² + 5² = 25", "2² + 5² = 29", "2² − 5² = 29"], answer: "C", explanation: "Substituting x = 2 and y = 5 gives 4 + 25 = 29, which is true." },
    { number: 13, kind: "Objective", prompt: "The equation of the circle with centre (3, 4) passing through the origin is", options: ["x² + y² = 25", "(x − 3)² + (y − 4)² = 5", "(x + 3)² + (y + 4)² = 25", "(x − 3)² + (y − 4)² = 25"], answer: "D", explanation: "The radius is the distance from (3, 4) to (0, 0), which is 5, so r² = 25." },
    { number: 14, kind: "Objective", prompt: "The circle x² + y² − 2x = 0 has its centre at", options: ["(1, 0)", "(−1, 0)", "(2, 0)", "(0, 0)"], answer: "A", explanation: "Here g = −1 and f = 0, so the centre is (−g, −f) = (1, 0)." },
    { number: 15, kind: "Objective", prompt: "The equation of the circle with diameter joining (0, 0) and (6, 0) is", options: ["x² + y² − 6x = 0", "x² + y² − 3x = 0", "x² + y² + 6x = 0", "x² + y² − 36 = 0"], answer: "A", explanation: "Using (x − 0)(x − 6) + (y − 0)(y − 0) = 0 gives x² − 6x + y² = 0." },
    { number: 16, kind: "Theory", prompt: "Show that x² + y² − 4x + 2y + 1 = 0 represents a circle, and find its centre and radius.", answer: "Complete the squares: (x² − 4x) + (y² + 2y) = −1, so (x − 2)² − 4 + (y + 1)² − 1 = −1, which gives (x − 2)² + (y + 1)² = 4. The centre is (2, −1) and the radius is 2. Check: g = −2, f = 1, c = 1 gives r² = 4 + 1 − 1 = 4." },
    { number: 17, kind: "Theory", prompt: "Find the equation of the circle with centre (−2, 5) that passes through the point (1, 1).", answer: "The radius is the distance from (−2, 5) to (1, 1): r² = (1 + 2)² + (1 − 5)² = 9 + 16 = 25. The equation is (x + 2)² + (y − 5)² = 25. Check: substituting (1, 1) gives 9 + 16 = 25 ✓." },
    { number: 18, kind: "Theory", prompt: "Explain why x² + y² + 4x − 6y + 20 = 0 does not represent a real circle.", answer: "Here g = 2, f = −3 and c = 20. Completing the square gives (x + 2)² + (y − 3)² = 4 + 9 − 20 = −7. A sum of squares cannot be negative, so no real point satisfies the equation, and it is not a real circle." },
    { number: 19, kind: "Theory", prompt: "Find the equation of the circle with diameter joining A(2, 0) and B(0, 4). Give its centre and radius.", answer: "Using (x − 2)(x − 0) + (y − 0)(y − 4) = 0 gives x² − 2x + y² − 4y = 0. The centre is the midpoint (1, 2). The radius is √(1 + 4) = √5, since the distance from (1, 2) to (2, 0) is √5. Check: half of AB is √(4 + 16)/2 = √20/2 = √5." },
    { number: 20, kind: "Theory", prompt: "Explain how a plane cutting a cone produces a circle, and name one other conic section.", answer: "A plane cuts a right circular cone at right angles to its axis, so every point of the cross-section is the same distance from the axis. The cross-section is a circle. Another conic section is the ellipse, formed when the plane is tilted so that it cuts every side of the cone." },
  ] as PracticeQuestion[],
};
