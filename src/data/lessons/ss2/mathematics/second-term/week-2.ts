import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondMathematicsWeek2: Lesson = {
  id: "ss2-second-mathematics-week-2",
  week: "Week 02",
  title: "Straight-line graphs and the gradient of a curve",
  subtitle: "Find intercepts, draw straight lines, find gradients of lines and curves, and draw a tangent to a curve.",
  source: "Written by Edify for the SS2 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Find the x-intercept and the y-intercept of a straight line.",
    "Draw the graph of a linear equation from a table of values.",
    "Find the gradient of a straight line from two points or from its equation.",
    "Estimate the gradient of a curve at a point using chords.",
    "Draw the tangent to a curve at a given point and find its gradient.",
  ],
  sections: [
    {
      heading: "1. Intercepts of a straight line",
      paragraphs: [
        "The x-intercept is the point where the line crosses the x-axis. At that point y = 0. The y-intercept is the point where the line crosses the y-axis. At that point x = 0.",
        "Example: find the intercepts of 2x + 3y = 12. Step 1: put y = 0, so 2x = 12 and x = 6. The x-intercept is (6, 0). Step 2: put x = 0, so 3y = 12 and y = 4. The y-intercept is (0, 4). Check: substitute (6, 0) into the equation: 2(6) + 3(0) = 12 ✓. Substitute (0, 4): 2(0) + 3(4) = 12 ✓.",
      ],
      points: [
        "x-intercept: set y = 0.",
        "y-intercept: set x = 0.",
      ],
    },
    {
      heading: "2. Drawing the graph of a linear equation",
      paragraphs: [
        "A linear equation has x and y terms but no squares, so its graph is a straight line. To draw y = 2x − 1, make a table of values. Choose several x-values, then work out y for each one.",
        "Step 1: for x = −1, 0, 1, 2, 3, the values of y are 2(−1) − 1 = −3, 2(0) − 1 = −1, 2(1) − 1 = 1, 2(2) − 1 = 3 and 2(3) − 1 = 5. Step 2: plot the points (−1, −3), (0, −1), (1, 1), (2, 3) and (3, 5) on graph paper. Step 3: join them with a ruler and extend the line across the grid.",
        "Check: a straight line needs only two points, so the third point must lie on the same line. The point (2, 3) lies on the line drawn through (−1, −3) and (0, −1), because each step to the right raises y by 2.",
      ],
      table: {
        caption: "Table of values for y = 2x − 1",
        head: ["x", "−1", "0", "1", "2", "3"],
        rows: [["y", "−3", "−1", "1", "3", "5"]],
      },
    },
    {
      heading: "3. Gradient of a straight line",
      paragraphs: [
        "The gradient measures how steeply a line rises. For two points (x1, y1) and (x2, y2) on a line, the gradient is m = (y2 − y1)/(x2 − x1). A line that rises from left to right has a positive gradient; a line that falls has a negative gradient.",
        "Example: find the gradient of the line through (1, 2) and (4, 11). Step 1: m = (11 − 2)/(4 − 1) = 9/3 = 3. Step 2: the equation of the line is y = 3x − 1, because at x = 1 this gives y = 2. Check: at x = 4, y = 3(4) − 1 = 11, which matches the point (4, 11). The gradient of y = 3x − 1 is the number in front of x, which is 3.",
        "Another example: the line through (−2, 5) and (3, −5) has gradient m = (−5 − 5)/(3 − (−2)) = −10/5 = −2. Check: y = −2x + 1 gives 5 when x = −2 and −5 when x = 3, so this equation is correct.",
      ],
      points: [
        "Gradient = change in y ÷ change in x.",
        "In y = mx + c, the gradient is m and the y-intercept is c.",
      ],
    },
    {
      heading: "4. Gradient of a curve",
      paragraphs: [
        "A curve has a different gradient at each point, so a single chord does not give the gradient at one point. To estimate the gradient of y = x² at x = 2, take a second point a small distance h away, at x = 2 + h. The chord between the two points has gradient [(2 + h)² − 2²]/h = (4h + h²)/h = 4 + h.",
        "Check with a small h. If h = 0.1, the chord gradient is 4.1. If h = 0.01, it is 4.01. As h gets smaller, the chord gradient gets closer to 4, so the gradient of the curve at x = 2 is 4.",
        "Second example: for y = x² + 1 at x = 1, the chord from x = 1 to x = 1 + h has gradient [(1 + h)² + 1 − 2]/h = (2h + h²)/h = 2 + h. As h shrinks, the gradient approaches 2. Check: with h = 0.01, the two points are (1, 2) and (1.01, 2.0201), giving gradient 0.0201/0.01 = 2.01.",
      ],
    },
    {
      heading: "5. Drawing a tangent to a curve",
      paragraphs: [
        "A tangent is a straight line that touches the curve at one point and has the same gradient as the curve at that point. To draw it, plot the curve accurately, mark the point, and use a ruler to place a line that touches the curve there and looks balanced on both sides. Do not let it cut across the curve.",
        "Choose two points on the tangent that are far apart and read their coordinates from the grid. Work out the gradient as rise ÷ run. Check your answer by chords: the gradient should be close to the chord gradient for a very small h. For y = x² at x = −1, the gradient is −2, because the chord from x = −1 to x = −1 + h has gradient −2 + h.",
      ],
      points: [
        "Use a ruler and keep the tangent touching the curve at one point only.",
        "Read the gradient from two widely spaced points on the tangent.",
      ],
      table: {
        caption: "Gradient of a line and of a curve",
        head: ["Graph", "How to find the gradient", "Example result"],
        rows: [
          ["Straight line", "Rise ÷ run between two points", "3 for y = 3x − 1"],
          ["Curve", "Gradient of the tangent at the point", "4 for y = x² at x = 2"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The x-intercept has y = 0, and the y-intercept has x = 0.",
    "In y = mx + c, m is the gradient and c is the y-intercept.",
    "Gradient is change in y divided by change in x, and the order of subtraction must match in top and bottom.",
    "A chord is not a tangent. The gradient of a curve at a point comes from the tangent or from very small chords.",
    "A tangent touches the curve at one point and has the same gradient as the curve there.",
    "Parallel lines have the same gradient.",
  ],
  summary:
    "The x-intercept is found by setting y = 0, and the y-intercept by setting x = 0. A straight line is drawn from a table of values, and its gradient is the change in y divided by the change in x. The gradient of a curve at a point is found from the tangent at that point, or from chords that get smaller and smaller. Check every gradient by substituting points back into the equation.",
  quick: {
    intro: "Week 2 revision sheet. Intercepts, lines, gradients and tangents.",
    blocks: [
      {
        heading: "1. Intercepts and lines",
        points: [
          "x-intercept: y = 0. y-intercept: x = 0.",
          "Draw a line from a table of values and join the points with a ruler.",
        ],
      },
      {
        heading: "2. Gradients",
        points: [
          "Gradient = (y2 − y1)/(x2 − x1).",
          "In y = mx + c, the gradient is m.",
        ],
        warning: "Parallel lines have equal gradients.",
      },
      {
        heading: "3. Curves and tangents",
        points: [
          "The tangent touches the curve at one point.",
          "The gradient of a tangent is rise ÷ run on the tangent.",
        ],
      },
    ],
    likely: [
      { question: "Find the x-intercept of 2x + 3y = 12.", answer: "(6, 0)" },
      { question: "Find the gradient of the line through (1, 2) and (4, 11).", answer: "3" },
      { question: "What is the gradient of y = 3 − 2x?", answer: "−2" },
      { question: "What is the gradient of y = x² at x = 2?", answer: "4" },
      { question: "What is the gradient of y = 2x − 1 at any point?", answer: "2" },
      { question: "Which line is parallel to y = 4x − 3?", answer: "y = 4x + 7" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Find the x-intercept of the line 2x + 3y = 12.", options: ["4", "6", "12", "−6"], answer: "B", explanation: "Put y = 0. Then 2x = 12, so x = 6. Check: substituting (6, 0) gives 2(6) + 3(0) = 12, which is correct." },
    { number: 2, kind: "Objective", prompt: "Find the y-intercept of the line 2x + 3y = 12.", options: ["12", "6", "4", "−4"], answer: "C", explanation: "Put x = 0. Then 3y = 12, so y = 4. Check: substituting (0, 4) gives 2(0) + 3(4) = 12, which is correct." },
    { number: 3, kind: "Objective", prompt: "Find the gradient of the straight line through the points (1, 2) and (4, 11).", options: ["3", "9", "1/3", "−3"], answer: "A", explanation: "Gradient = (11 − 2)/(4 − 1) = 9/3 = 3. Check: the line y = 3x − 1 passes through (1, 2) and (4, 11)." },
    { number: 4, kind: "Objective", prompt: "What is the gradient of the line y = 3 − 2x?", options: ["3", "2", "−2", "−3"], answer: "C", explanation: "Write the equation as y = −2x + 3. The gradient is the coefficient of x, which is −2. Check: between x = 0 and x = 1, y falls from 3 to 1, a change of −2." },
    { number: 5, kind: "Objective", prompt: "Find the gradient of the line through (−2, 5) and (3, −5).", options: ["−10", "2", "−0.5", "−2"], answer: "D", explanation: "Gradient = (−5 − 5)/(3 − (−2)) = −10/5 = −2. Check: the line y = −2x + 1 gives 5 when x = −2 and −5 when x = 3." },
    { number: 6, kind: "Objective", prompt: "Which equation is the line with gradient 3 that passes through (0, −1)?", options: ["y = 3x + 1", "y = 3x − 1", "y = −3x − 1", "y = x − 3"], answer: "B", explanation: "The line has the form y = 3x + c. At (0, −1), c = −1, so y = 3x − 1. Check: at x = 0, y = −1, and the gradient is 3." },
    { number: 7, kind: "Objective", prompt: "Which of these lines passes through the point (2, 7)?", options: ["y = 3x − 1", "y = 2x − 3", "y = x + 1", "y = 2x + 3"], answer: "D", explanation: "Substitute x = 2 into each equation. y = 2x + 3 gives 7, which is correct. Check: the other three give 1, 3 and 5." },
    { number: 8, kind: "Objective", prompt: "The curve y = x² is drawn. What is the gradient of the tangent at the point where x = 2?", options: ["2", "4", "6", "8"], answer: "B", explanation: "The chord from x = 2 to x = 2 + h has gradient 4 + h, which tends to 4 as h gets smaller. Check: with h = 0.01, the chord gradient is 4.01." },
    { number: 9, kind: "Objective", prompt: "For the curve y = x² + 1, find the gradient of the chord joining x = 1 and x = 1.01.", options: ["2.01", "2.1", "1.01", "2.02"], answer: "A", explanation: "At x = 1, y = 2. At x = 1.01, y = 1.0201 + 1 = 2.0201. Gradient = (2.0201 − 2)/(1.01 − 1) = 0.0201/0.01 = 2.01. Check: the formula 2 + h gives 2 + 0.01 = 2.01." },
    { number: 10, kind: "Objective", prompt: "The table gives values for y = 2x − 1. What is the value of y when x = 3?", options: ["5", "6", "7", "−1"], answer: "A", explanation: "y = 2(3) − 1 = 6 − 1 = 5. Check: the table entry for x = 3 is 5, and the step from x = 2 to x = 3 raises y by 2 from 3 to 5." },
    { number: 11, kind: "Objective", prompt: "Which line is parallel to y = 4x − 3?", options: ["y = x + 4", "y = −4x + 7", "y = 3x + 7", "y = 4x + 7"], answer: "D", explanation: "Parallel lines have the same gradient. The gradient of y = 4x − 3 is 4, and y = 4x + 7 also has gradient 4. Check: the other options have gradients −4, 3 and 1." },
    { number: 12, kind: "Objective", prompt: "Find the gradient of the straight line through the origin and the point (4, 6).", options: ["6", "0.67", "1.5", "4"], answer: "C", explanation: "Gradient = (6 − 0)/(4 − 0) = 6/4 = 1.5. Check: the line y = 1.5x passes through (4, 6), because 1.5 × 4 = 6." },
    { number: 13, kind: "Objective", prompt: "At which point does the line y = 2x − 6 cross the x-axis?", options: ["(3, 0)", "(0, −6)", "(−3, 0)", "(6, 0)"], answer: "A", explanation: "The line crosses the x-axis where y = 0. So 2x − 6 = 0 and x = 3. Check: 2(3) − 6 = 0, so the point is (3, 0)." },
    { number: 14, kind: "Objective", prompt: "Find the y-intercept of the line 3x − 4y = 12.", options: ["3", "−3", "−4", "4"], answer: "B", explanation: "Put x = 0. Then −4y = 12, so y = −3. Check: 3(0) − 4(−3) = 12, which is correct." },
    { number: 15, kind: "Objective", prompt: "The curve y = x² is drawn. What is the gradient of the tangent at the point where x = −1?", options: ["0", "2", "−2", "−1"], answer: "C", explanation: "The chord from x = −1 to x = −1 + h has gradient −2 + h, which tends to −2. Check: with h = 0.01, the chord gradient is −1.99, which is close to −2." },
    { number: 16, kind: "Theory", prompt: "Complete a table of values for y = 2x − 1 when x = −1, 0, 1, 2 and 3. Use the points to find the gradient of the line.", answer: "The values are y = −3, −1, 1, 3 and 5. Take the points (0, −1) and (2, 3). Gradient = (3 − (−1))/(2 − 0) = 4/2 = 2. Check: the coefficient of x in y = 2x − 1 is 2, and each step of 1 in x raises y by 2." },
    { number: 17, kind: "Theory", prompt: "Estimate the gradient of the curve y = x² at the point where x = 3, using chords with h = 0.1 and h = 0.01.", answer: "The chord from x = 3 to x = 3 + h has gradient [(3 + h)² − 9]/h = 6 + h. With h = 0.1, y at 3.1 is 9.61, so the gradient is (9.61 − 9)/0.1 = 6.1. With h = 0.01, y at 3.01 is 9.0601, so the gradient is 0.0601/0.01 = 6.01. The chord gradient approaches 6 as h gets smaller, so the gradient at x = 3 is 6." },
    { number: 18, kind: "Theory", prompt: "Find the x-intercept and the y-intercept of the line 4x − 3y = 12. Check both points.", answer: "For the x-intercept, put y = 0: 4x = 12, so x = 3 and the point is (3, 0). For the y-intercept, put x = 0: −3y = 12, so y = −4 and the point is (0, −4). Check: 4(3) − 3(0) = 12 and 4(0) − 3(−4) = 12, so both points lie on the line." },
    { number: 19, kind: "Theory", prompt: "Find the equation of the straight line through the points (2, 5) and (4, 9).", answer: "Gradient m = (9 − 5)/(4 − 2) = 4/2 = 2. Using y − 5 = 2(x − 2) gives y − 5 = 2x − 4, so y = 2x + 1. Check: at x = 2, y = 5, and at x = 4, y = 2(4) + 1 = 9. Both points lie on the line." },
    { number: 20, kind: "Theory", prompt: "Explain how to draw the tangent to a curve at a given point and how to find its gradient.", answer: "Plot the curve accurately and mark the given point on it. Place a ruler at that point so that the line touches the curve there and does not cut across it. Mark two points on the tangent that are far apart, read their coordinates, and find the gradient as rise divided by run. Check the result by working out a chord gradient with a very small h, which should be close to the value found from the tangent." },
  ] as PracticeQuestion[],
};
