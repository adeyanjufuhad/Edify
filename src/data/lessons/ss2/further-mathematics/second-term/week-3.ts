import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFurtherMathematicsWeek3: Lesson = {
  id: "ss2-second-further-mathematics-week-3",
  week: "Week 03",
  title: "Circles through three points; tangents",
  subtitle: "Find the circle through three points, the equation of a tangent to a circle, and the length of a tangent from an outside point.",
  source: "Written by Edify for the SS2 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Find the equation of a circle that passes through three given points.",
    "Find the equation of the tangent to a circle at a given point on it.",
    "Find the length of a tangent drawn from an external point to a circle.",
    "Decide whether a point lies inside, on, or outside a circle.",
  ],
  sections: [
    {
      heading: "1. A circle through three points",
      paragraphs: [
        "Three points that do not lie on one straight line fix exactly one circle. Take the general form x² + y² + 2gx + 2fy + c = 0. Each point (p, q) on the circle satisfies this equation, so substituting it gives p² + q² + 2gp + 2fq + c = 0. Three points give three linear equations in g, f and c, which can be solved in the usual way.",
        "Worked example. Find the circle through A(1, 1), B(5, 1) and C(3, 5). Step 1: substitute A: 1 + 1 + 2g + 2f + c = 0, so 2g + 2f + c = −2. Step 2: substitute B: 25 + 1 + 10g + 2f + c = 0, so 10g + 2f + c = −26. Step 3: substitute C: 9 + 25 + 6g + 10f + c = 0, so 6g + 10f + c = −34.",
        "Step 4: subtract the first equation from the second: 8g = −24, so g = −3. Step 5: subtract the third equation from the first: −4g − 8f = 32. With g = −3 this gives 12 − 8f = 32, so f = −2.5. Step 6: from the first equation, c = −2 − 2(−3) − 2(−2.5) = −2 + 6 + 5 = 9. The circle is x² + y² − 6x − 5y + 9 = 0.",
        "Check: the centre is (3, 2.5) and the radius is √(9 + 6.25 − 9) = √6.25 = 2.5. The distance from (3, 2.5) to A(1, 1) is √(4 + 2.25) = 2.5. The distances to B and C are also √(4 + 2.25) = 2.5 and √(0 + 6.25) = 2.5, so all three points are on the circle.",
      ],
    },
    {
      heading: "2. The tangent to a circle at a point",
      paragraphs: [
        "A tangent touches the circle at one point, and at that point it is perpendicular to the radius. So to find the tangent at P, find the gradient of the radius from the centre C to P, take the negative reciprocal of that gradient, and use the point P to write the line.",
        "Worked example. Find the tangent to the circle x² + y² − 4x − 2y = 0 at the point (4, 0). Step 1: complete the square, (x − 2)² + (y − 1)² = 5, so the centre is (2, 1). Step 2: the gradient of the radius is (0 − 1)/(4 − 2) = −1/2. Step 3: the gradient of the tangent is −1 ÷ (−1/2) = 2. Step 4: the equation is y − 0 = 2(x − 4), so y = 2x − 8, or 2x − y − 8 = 0.",
        "Check with the tangent formula for x² + y² + 2gx + 2fy + c = 0, which gives xx₁ + yy₁ + g(x + x₁) + f(y + y₁) + c = 0 at (x₁, y₁). Here g = −2, f = −1, c = 0, x₁ = 4 and y₁ = 0. So 4x + 0 − 2(x + 4) − (y + 0) + 0 = 0, which simplifies to 2x − y − 8 = 0, the same line. The point (4, 0) satisfies 2(4) − 0 − 8 = 0 ✓.",
      ],
    },
    {
      heading: "3. The length of a tangent from an outside point",
      paragraphs: [
        "Let P be a point outside a circle with centre C and radius r. The tangent from P touches the circle at T. The radius CT is perpendicular to PT, so triangle PTC is right-angled at T. Pythagoras gives PT² = PC² − r².",
        "For the circle x² + y² + 2gx + 2fy + c = 0, the length of a tangent from P(x₁, y₁) is found from L² = x₁² + y₁² + 2gx₁ + 2fy₁ + c. The right side is the value of the circle’s equation at P. So the length is L = √(x₁² + y₁² + 2gx₁ + 2fy₁ + c).",
        "Worked example. Find the length of the tangent from P(7, 1) to x² + y² − 4x − 2y = 0. Substitute: 7² + 1² − 4(7) − 2(1) = 49 + 1 − 28 − 2 = 20. So L = √20 = 2√5, which is about 4.47 units. Check: the distance from P to the centre (2, 1) is √(25 + 0) = 5, and r² = 5, so L² = 25 − 5 = 20, which agrees.",
      ],
    },
    {
      heading: "4. Points inside, on and outside a circle",
      paragraphs: [
        "For a circle with equation x² + y² + 2gx + 2fy + c = 0, substitute the coordinates of a point. Let S be the value of the left side. If S is positive, the point is outside the circle. If S is zero, the point is on the circle. If S is negative, the point is inside the circle.",
        "Example: for the circle x² + y² − 4x − 2y = 0, the point (7, 1) gives S = 20, which is positive, so it is outside. The point (2, 1), the centre, gives S = 4 + 1 − 8 − 2 = −5, which is negative, so it is inside. The point (4, 0) gives S = 16 − 16 = 0, so it lies on the circle.",
        "Remember that S is also the square of the tangent length when the point is outside. A point with a negative S has no real tangent to the circle.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Three points that are not in a straight line fix exactly one circle.",
    "A tangent is perpendicular to the radius at the point of contact, so use the negative reciprocal of the radius gradient.",
    "The tangent length from an outside point is L² = (distance to centre)² − r², which is the value of the circle equation at the point.",
    "Points on a circle give zero when substituted in its equation; points outside give a positive value.",
    "A point on the circle has exactly one tangent through it, but a point outside the circle has two.",
    "Set up three linear equations for g, f and c, and check the final circle with all three points.",
  ],
  summary:
    "Three points that are not in a straight line determine one circle, found by substituting them into the general equation. The tangent at a point on a circle is perpendicular to the radius, and its equation can be found from the radius gradient or the tangent formula. The length of a tangent from an outside point is the square root of the value of the circle equation at that point. Substituting a point into the equation shows whether it is inside, on, or outside the circle.",
  quick: {
    intro: "Week 3 revision sheet. Circles through three points, tangents, and tangent lengths.",
    blocks: [
      {
        heading: "1. Circle through three points",
        points: [
          "Substitute each point into x² + y² + 2gx + 2fy + c = 0.",
          "Three equations in g, f and c. Solve, then check with all three points.",
        ],
      },
      {
        heading: "2. Tangents",
        points: [
          "The tangent is perpendicular to the radius at the point of contact.",
          "Formula at (x₁, y₁): xx₁ + yy₁ + g(x + x₁) + f(y + y₁) + c = 0.",
        ],
        warning: "The tangent is perpendicular to the radius, not parallel to it.",
      },
      {
        heading: "3. Tangent length and position",
        points: [
          "Length of tangent from (x₁, y₁): L = √(x₁² + y₁² + 2gx₁ + 2fy₁ + c).",
          "Value S positive: outside. Zero: on the circle. Negative: inside.",
        ],
      },
    ],
    likely: [
      { question: "How many points are needed to fix a circle?", answer: "Three points that are not on one straight line." },
      { question: "What angle does a tangent make with the radius at the point of contact?", answer: "A right angle." },
      { question: "A radius has gradient 2 at the point of contact. What is the gradient of the tangent?", answer: "−1/2." },
      { question: "What is the tangent length from P, if the circle value at P is 9?", answer: "3 units, since L = √9." },
      { question: "A point gives a negative value when substituted in the circle equation. Where is it?", answer: "Inside the circle." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The circle x² + y² + 2gx + 2fy + c = 0 passes through the point (p, q) if", options: ["p + q + 2g + 2f + c = 0", "p² + q² + 2gp + 2fq + c = 0", "p² + q² = g² + f²", "2gp + 2fq = c"], answer: "B", explanation: "Substituting x = p and y = q into the equation must give zero." },
    { number: 2, kind: "Objective", prompt: "Any circle through the origin has c equal to", options: ["−1", "1", "0", "the radius squared"], answer: "C", explanation: "Substituting (0, 0) gives c = 0." },
    { number: 3, kind: "Objective", prompt: "Which point lies on the circle x² + y² − 6x − 5y + 9 = 0?", options: ["(2, 2)", "(1, −1)", "(0, 0)", "(1, 1)"], answer: "D", explanation: "At (1, 1) the left side is 1 + 1 − 6 − 5 + 9 = 0." },
    { number: 4, kind: "Objective", prompt: "The tangent to a circle at a point on the circle is perpendicular to", options: ["the chord through that point", "the x-axis", "the diameter of the circle", "the radius through that point"], answer: "D", explanation: "The tangent meets the radius at a right angle at the point of contact." },
    { number: 5, kind: "Objective", prompt: "The tangent to the circle x² + y² = 25 at the point (3, 4) has gradient", options: ["3/4", "−3/4", "4/3", "−4/3"], answer: "B", explanation: "The radius gradient is 4/3, so the tangent gradient is −3/4." },
    { number: 6, kind: "Objective", prompt: "The equation of the tangent to x² + y² = 25 at the point (3, 4) is", options: ["4x + 3y = 25", "3x − 4y = 25", "3x + 4y = 25", "x + y = 7"], answer: "C", explanation: "The tangent formula gives 3x + 4y = 25, and it passes through (3, 4) since 9 + 16 = 25." },
    { number: 7, kind: "Objective", prompt: "The length of the tangent from the point (7, 1) to the circle x² + y² − 4x − 2y = 0 is", options: ["√5", "5", "2√5", "√45"], answer: "C", explanation: "The circle value at (7, 1) is 20, so the tangent length is √20 = 2√5." },
    { number: 8, kind: "Objective", prompt: "The square of the length of a tangent from an outside point to a circle equals", options: ["the distance from the point to the centre squared minus the radius squared", "the distance from the point to the centre minus the radius", "the radius squared plus the distance squared", "twice the radius times the distance"], answer: "A", explanation: "By Pythagoras in the right-angled triangle formed with the centre and the point of contact." },
    { number: 9, kind: "Objective", prompt: "Three points that lie on one circle must be", options: ["on the same straight line", "not on the same straight line", "all at the centre", "all equally spaced"], answer: "B", explanation: "Three distinct points that are not collinear determine exactly one circle." },
    { number: 10, kind: "Objective", prompt: "Substituting three points into the general equation of a circle produces", options: ["three linear equations in g, f and c", "three quadratic equations", "one equation in x only", "a parabola"], answer: "A", explanation: "Each point gives an equation of the form p² + q² + 2gp + 2fq + c = 0, which is linear in g, f and c." },
    { number: 11, kind: "Objective", prompt: "The number of tangents that can be drawn from a point on a circle is", options: ["none", "two", "exactly one", "infinitely many"], answer: "C", explanation: "There is one tangent at each point of the circle, and it is perpendicular to the radius." },
    { number: 12, kind: "Objective", prompt: "How many tangents can be drawn from a point outside a circle to the circle?", options: ["two", "one", "none", "infinitely many"], answer: "A", explanation: "A point outside a circle has two tangents, one on each side of the line joining it to the centre." },
    { number: 13, kind: "Objective", prompt: "The tangent to x² + y² − 4x − 2y = 0 at the origin is", options: ["x − 2y = 0", "2x + y = 0", "2x − y = 0", "x + 2y = 0"], answer: "B", explanation: "The radius from (2, 1) to (0, 0) has gradient 1/2, so the tangent has gradient −2 and passes through (0, 0)." },
    { number: 14, kind: "Objective", prompt: "The centre of the circle through (1, 1), (5, 1) and (3, 5) is", options: ["(2, 3)", "(2.5, 3)", "(3, 2)", "(3, 2.5)"], answer: "D", explanation: "The equation x² + y² − 6x − 5y + 9 = 0 gives centre (3, 2.5)." },
    { number: 15, kind: "Objective", prompt: "The equation of the circle through (1, 1), (5, 1) and (3, 5) is", options: ["x² + y² + 6x + 5y + 9 = 0", "x² + y² − 6x − 5y − 9 = 0", "x² + y² − 6x − 5y + 9 = 0", "x² + y² − 3x − 2.5y = 0"], answer: "C", explanation: "Substituting each of the three points into the equation gives zero." },
    { number: 16, kind: "Theory", prompt: "Find the equation of the circle through (0, 0), (4, 0) and (0, 2).", answer: "Substituting (0, 0) gives c = 0. Substituting (4, 0) gives 16 + 8g = 0, so g = −2. Substituting (0, 2) gives 4 + 4f = 0, so f = −1. The circle is x² + y² − 4x − 2y = 0. Check: the centre (2, 1) is √5 from each of (4, 0) and (0, 2)." },
    { number: 17, kind: "Theory", prompt: "Find the equation of the tangent to x² + y² − 4x − 2y = 0 at the point (4, 0).", answer: "The centre is (2, 1) and the radius gradient is −1/2, so the tangent gradient is 2. The line through (4, 0) is y = 2x − 8, which is 2x − y − 8 = 0. Check: 2(4) − 0 − 8 = 0, so (4, 0) lies on it." },
    { number: 18, kind: "Theory", prompt: "Find the length of the tangent from the point (5, 0) to the circle x² + y² = 16.", answer: "The circle value at (5, 0) is 25 − 16 = 9, so the tangent length is √9 = 3 units. Check: the distance from (5, 0) to the centre is 5, and 5² − 4² = 9, so the length is 3." },
    { number: 19, kind: "Theory", prompt: "A circle has centre (3, 2.5) and passes through (1, 1). Show that the point (5, 1) also lies on the circle.", answer: "The radius squared is (3 − 1)² + (2.5 − 1)² = 4 + 2.25 = 6.25. The distance squared from (3, 2.5) to (5, 1) is (5 − 3)² + (1 − 2.5)² = 4 + 2.25 = 6.25. These are equal, so (5, 1) lies on the circle." },
    { number: 20, kind: "Theory", prompt: "Explain why the points (0, 0), (1, 1) and (2, 2) cannot all lie on one circle.", answer: "A circle’s centre is equally far from every point on it, so it lies on the perpendicular bisector of any chord joining two of the points. The points lie on the line y = x, so both perpendicular bisectors are perpendicular to that line and are parallel. Parallel lines do not meet, so there is no single centre, and the three points do not lie on one circle." },
  ] as PracticeQuestion[],
};
