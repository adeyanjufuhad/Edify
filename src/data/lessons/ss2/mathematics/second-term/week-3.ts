import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondMathematicsWeek3: Lesson = {
  id: "ss2-second-mathematics-week-3",
  week: "Week 03",
  title: "Linear inequalities in one and two variables",
  subtitle: "Solve linear inequalities, show compound inequalities on a number line, and shade regions for inequalities in two variables.",
  source: "Written by Edify for the SS2 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Solve linear inequalities in one variable, and remember when the inequality sign reverses.",
    "Solve combined inequalities and show the solution on a number line.",
    "List the integer values that satisfy an inequality or a pair of inequalities.",
    "Draw the boundary line of an inequality in two variables and shade the correct region.",
    "Find the region that satisfies several inequalities together, and form inequalities from word problems.",
  ],
  sections: [
    {
      heading: "1. Linear inequalities in one variable",
      paragraphs: [
        "A linear inequality is solved in the same way as a linear equation, with one important rule. Adding, subtracting, multiplying or dividing both sides by the same positive number keeps the sign. Multiplying or dividing both sides by a negative number reverses the sign.",
        "Example 1: solve 3x − 5 < 2x + 1. Step 1: subtract 2x from both sides, so x − 5 < 1. Step 2: add 5, so x < 6. Check: x = 5 gives 3(5) − 5 = 10 and 2(5) + 1 = 11, so 10 < 11 is true. x = 7 gives 16 and 15, so 16 < 15 is false, as it should be for x above 6.",
        "Example 2: solve −2x > 8. Step 1: divide both sides by −2 and reverse the sign, so x < −4. Check: x = −5 gives −2(−5) = 10, and 10 > 8 is true. Without reversing the sign, we would wrongly get x > −4, and x = −3 would then fail: −2(−3) = 6, which is not greater than 8.",
      ],
      points: [
        "Dividing or multiplying by a negative number reverses the inequality sign.",
        "Solve as an equation, then decide the direction of the sign.",
      ],
    },
    {
      heading: "2. Combined inequalities on a number line",
      paragraphs: [
        "A combined inequality has two signs, such as −2 < 2x + 4 ≤ 10. Work on all three parts at once, doing the same thing to each part. Step 1: subtract 4 from every part, giving −6 < 2x ≤ 6. Step 2: divide every part by 2, giving −3 < x ≤ 3.",
        "Check: x = −3 is not included, because 2(−3) + 4 = −2, which is not greater than −2. x = 3 is included, because 2(3) + 4 = 10, which equals 10. A number inside the range, such as x = 0, gives 4, which satisfies −2 < 4 ≤ 10.",
        "To show this on a number line, draw an open circle at −3, because −3 is not included, and a filled circle at 3, because 3 is included. Shade the line between the two circles.",
      ],
      diagram: "Draw a horizontal number line from −4 to 4. Put an open circle at −3 and a filled circle at 3. Shade the section between them.",
    },
    {
      heading: "3. Integer solutions",
      paragraphs: [
        "Sometimes a question asks for the integers that satisfy an inequality, which means whole numbers only. Solve the inequality first, then list the whole numbers in the range.",
        "Example: list the integers x for which −1 ≤ x < 3. The range starts at −1, which is included, and stops below 3. The integers are −1, 0, 1 and 2. Check: count them. There are 4 values, which is the number of whole numbers from −1 to 2 inclusive.",
        "Example: find the largest integer x for which 3 − 2x > 9. Step 1: subtract 3, so −2x > 6. Step 2: divide by −2 and reverse the sign, so x < −3. Step 3: the largest whole number below −3 is −4. Check: x = −4 gives 3 + 8 = 11, which is greater than 9. x = −3 gives 3 + 6 = 9, which is not greater than 9.",
      ],
    },
    {
      heading: "4. Inequalities in two variables",
      paragraphs: [
        "An inequality in two variables, such as y > x + 1, describes a region of the plane. First draw the boundary line y = x + 1. Use a dashed line when the sign is < or > (points on the line are not included), and a solid line when the sign is ≤ or ≥ (points on the line are included).",
        "Next decide which side to shade. Choose a test point not on the line, such as (0, 0), and substitute it. For y > x + 1, the test gives 0 > 0 + 1, which is 0 > 1, false. So the origin is not in the region, and you shade the side away from the origin, which is the side above the line.",
        "Check: the point (0, 2) lies above the line. Substitute: 2 > 0 + 1 is true, so (0, 2) is in the shaded region.",
      ],
      table: {
        caption: "Boundary lines and shading",
        head: ["Inequality", "Boundary line", "Shade"],
        rows: [
          ["y > x + 1", "dashed", "above the line"],
          ["y ≤ 3", "solid", "below the line"],
        ],
      },
    },
    {
      heading: "5. Regions defined by several inequalities",
      paragraphs: [
        "A region can be defined by several inequalities at once. For x ≥ 0, y ≥ 0 and x + y ≤ 6, the boundaries are the y-axis, the x-axis and the line x + y = 6. The line x + y = 6 is solid, because the sign is ≤.",
        "The region is the triangle with corners (0, 0), (6, 0) and (0, 6). Check with a test point inside it: (2, 3). Then 2 ≥ 0, 3 ≥ 0 and 2 + 3 = 5 ≤ 6, so (2, 3) satisfies all three inequalities. The point (4, 4) lies outside, because 4 + 4 = 8, which is greater than 6.",
      ],
      points: [
        "Shade only the part that satisfies every inequality.",
        "A test point inside the shaded region must satisfy all the inequalities.",
      ],
    },
    {
      heading: "6. Forming inequalities from word problems",
      paragraphs: [
        "In a word problem, let letters stand for the unknown quantities, write each condition as an inequality, then solve or shade the region. Example: Mrs Bello has ₦2,000 to buy x packs of sugar at ₦500 each and y tins of milk at ₦400 each. She cannot spend more than ₦2,000, so 500x + 400y ≤ 2,000. Dividing by 100 gives 5x + 4y ≤ 20.",
        "Check: buying 2 packs and 2 tins costs 500(2) + 400(2) = 1,800, which is allowed. Buying 3 packs and 2 tins costs 1,500 + 800 = 2,300, which is more than ₦2,000, and the inequality correctly rejects it: 5(3) + 4(2) = 23, which is greater than 20.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Dividing both sides of an inequality by a negative number reverses the sign.",
    "Use an open circle or a dashed line for < and >, and a filled circle or solid line for ≤ and ≥.",
    "The test point (0, 0) is useful only when the origin is not on the boundary line.",
    "Integer solutions are whole numbers only, so a value such as 2.5 is not counted.",
    "A point on a dashed boundary is not part of the solution region.",
    "Shade only the region that satisfies every inequality together.",
  ],
  summary:
    "Solve a linear inequality like an equation, but reverse the sign when you multiply or divide by a negative number. A combined inequality is solved by doing the same operation to all three parts, and is shown on a number line with open or filled circles. For an inequality in two variables, draw the boundary with a dashed or solid line, then test a point to decide which side to shade. Where several inequalities apply, shade only the region that satisfies them all.",
  quick: {
    intro: "Week 3 revision sheet. Inequalities in one and two variables.",
    blocks: [
      {
        heading: "1. One variable",
        points: [
          "Solve as an equation.",
          "Divide or multiply by a negative: reverse the sign.",
        ],
        warning: "−2x > 8 gives x < −4, not x > −4.",
      },
      {
        heading: "2. Combined inequalities",
        points: [
          "Do the same operation to all three parts.",
          "Open circle for < or >, filled circle for ≤ or ≥.",
        ],
      },
      {
        heading: "3. Two variables",
        points: [
          "Dashed line for < or >, solid line for ≤ or ≥.",
          "Use a test point not on the line to choose the side to shade.",
        ],
      },
    ],
    likely: [
      { question: "Solve 3x − 5 < 2x + 1.", answer: "x < 6" },
      { question: "Solve −2x > 8.", answer: "x < −4" },
      { question: "Solve −2 < 2x + 4 ≤ 10.", answer: "−3 < x ≤ 3" },
      { question: "Which integers satisfy −1 ≤ x < 3?", answer: "−1, 0, 1, 2" },
      { question: "Which side of y = x + 1 is shaded for y > x + 1?", answer: "the side above the line" },
      { question: "What is the number of integers from −4 to 1 inclusive?", answer: "6" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Solve the inequality 3x − 5 < 2x + 1.", options: ["x < 4", "x > 6", "x < −6", "x < 6"], answer: "D", explanation: "Subtract 2x from both sides to get x − 5 < 1. Add 5 to get x < 6. Check: x = 5 gives 10 < 11, which is true. x = 7 gives 16 < 15, which is false." },
    { number: 2, kind: "Objective", prompt: "Solve the inequality −2x > 8.", options: ["x > −4", "x < −4", "x < 4", "x > 4"], answer: "B", explanation: "Divide both sides by −2 and reverse the sign: x < −4. Check: x = −5 gives −2(−5) = 10, which is greater than 8, so x = −5 is a solution." },
    { number: 3, kind: "Objective", prompt: "List all the integers x that satisfy −1 ≤ x < 3.", options: ["−1, 0, 1, 2, 3", "0, 1, 2", "−1, 0, 1, 2", "−1, 0, 1"], answer: "C", explanation: "The value −1 is included, and the value 3 is not. So x = −1, 0, 1 and 2. Check: there are 4 whole numbers from −1 to 2 inclusive." },
    { number: 4, kind: "Objective", prompt: "Solve the combined inequality −2 < 2x + 4 ≤ 10.", options: ["−3 ≤ x < 3", "−6 < x ≤ 10", "−3 < x ≤ 3", "−1 < x ≤ 3"], answer: "C", explanation: "Subtract 4 from each part: −6 < 2x ≤ 6. Divide by 2: −3 < x ≤ 3. Check: x = 3 gives 2(3) + 4 = 10, which is allowed. x = −3 gives −2, which is not greater than −2." },
    { number: 5, kind: "Objective", prompt: "Which point satisfies the inequality y > x + 1?", options: ["(0, 0)", "(0, 2)", "(2, 3)", "(1, 1)"], answer: "B", explanation: "Substitute each point. (0, 2) gives 2 > 0 + 1, which is true. The point (0, 0) gives 0 > 1, which is false. The point (1, 1) gives 1 > 2, which is false. The point (2, 3) gives 3 > 3, which is false because the inequality is strict." },
    { number: 6, kind: "Objective", prompt: "Which inequality describes the region strictly above the line y = 2x − 1?", options: ["y > 2x − 1", "y < 2x − 1", "y ≥ 2x + 1", "y > 2 − x"], answer: "A", explanation: "Points strictly above the line have y greater than 2x − 1. Check: the point (0, 2) gives 2 > 2(0) − 1 = −1, which is true, and it lies above the line. The point (0, −3) gives −3 > −1, which is false, and it lies below the line." },
    { number: 7, kind: "Objective", prompt: "The inequalities x ≥ 0, y ≥ 0 and x + y ≤ 4 are used. How many points with whole-number coordinates satisfy all three?", options: ["10", "12", "16", "15"], answer: "D", explanation: "For x = 0, y can be 0 to 4, which is 5 points. For x = 1, y can be 0 to 3, which is 4 points. For x = 2, 3 points; for x = 3, 2 points; for x = 4, 1 point. Total: 5 + 4 + 3 + 2 + 1 = 15." },
    { number: 8, kind: "Objective", prompt: "Find the largest integer x that satisfies 5x − 3 ≤ 2x + 9.", options: ["4", "5", "12", "3"], answer: "A", explanation: "Subtract 2x from both sides: 3x − 3 ≤ 9. Add 3: 3x ≤ 12, so x ≤ 4. Check: x = 4 gives 17 ≤ 17, which is true. x = 5 gives 22 ≤ 19, which is false." },
    { number: 9, kind: "Objective", prompt: "Find the smallest integer x that satisfies 2(x − 1) > x + 3.", options: ["5", "6", "4", "7"], answer: "B", explanation: "Expand: 2x − 2 > x + 3, so x > 5. The smallest integer greater than 5 is 6. Check: x = 5 gives 8 > 8, which is false. x = 6 gives 10 > 9, which is true." },
    { number: 10, kind: "Objective", prompt: "Solve the inequality 4 − x ≥ −3.", options: ["x ≥ −7", "x ≥ 7", "x ≤ −7", "x ≤ 7"], answer: "D", explanation: "Subtract 4: −x ≥ −7. Multiply by −1 and reverse the sign: x ≤ 7. Check: x = 7 gives 4 − 7 = −3, which satisfies the inequality." },
    { number: 11, kind: "Objective", prompt: "The inequalities x ≥ 0, y ≥ 0 and x + y ≤ 6 define a region. Which point lies in this region?", options: ["(4, 3)", "(−1, 2)", "(2, 3)", "(5, 2)"], answer: "C", explanation: "Check (2, 3): 2 ≥ 0, 3 ≥ 0 and 2 + 3 = 5 ≤ 6, so all three hold. The point (4, 3) gives 7, which is more than 6. The point (−1, 2) fails x ≥ 0. The point (5, 2) gives 7, which is more than 6." },
    { number: 12, kind: "Objective", prompt: "Which description correctly shows the region y ≤ 3 on a graph?", options: ["a dashed horizontal line at y = 3, shading below it", "a solid horizontal line at y = 3, shading below it", "a solid horizontal line at y = 3, shading above it", "a solid vertical line at x = 3, shading left of it"], answer: "B", explanation: "The sign ≤ gives a solid boundary, because points on the line are included. The region y ≤ 3 lies below the line y = 3. Check: the point (0, 0) gives 0 ≤ 3, which is true, and it lies below the line." },
    { number: 13, kind: "Objective", prompt: "How many integers satisfy −5 < x ≤ 1?", options: ["6", "5", "7", "1"], answer: "A", explanation: "The integers are −4, −3, −2, −1, 0 and 1. That is 6 integers. Check: from −4 to 1 inclusive, there are 1 − (−4) + 1 = 6 whole numbers." },
    { number: 14, kind: "Objective", prompt: "Solve the inequality 4(x + 2) ≤ 3x + 9.", options: ["x ≥ 1", "x ≤ 17", "x ≤ 1", "x ≤ −1"], answer: "C", explanation: "Expand: 4x + 8 ≤ 3x + 9. Subtract 3x and 8: x ≤ 1. Check: x = 1 gives 4(3) = 12 ≤ 3(1) + 9 = 12, which is true. x = 2 gives 16 ≤ 15, which is false." },
    { number: 15, kind: "Objective", prompt: "Find the largest integer x that satisfies 3 − 2x > 9.", options: ["−3", "−2", "−5", "−4"], answer: "D", explanation: "Subtract 3: −2x > 6. Divide by −2 and reverse the sign: x < −3. The largest integer less than −3 is −4. Check: x = −4 gives 3 + 8 = 11 > 9, which is true. x = −3 gives 9 > 9, which is false." },
    { number: 16, kind: "Theory", prompt: "Solve the inequality 3(x − 2) < 5x + 4. Show each step and check your answer.", answer: "Expand: 3x − 6 < 5x + 4. Subtract 3x: −6 < 2x + 4. Subtract 4: −10 < 2x. Divide by 2: −5 < x, so x > −5. Check: x = −4 gives 3(−6) = −18 and 5(−4) + 4 = −16, so −18 < −16 is true. x = −6 gives −24 and −26, so −24 < −26 is false." },
    { number: 17, kind: "Theory", prompt: "Solve the combined inequality −7 ≤ 3 − 2x < 9 and show the solution on a number line.", answer: "Subtract 3 from each part: −10 ≤ −2x < 6. Divide each part by −2 and reverse both signs: 5 ≥ x > −3, which means −3 < x ≤ 5. On the number line, use an open circle at −3 and a filled circle at 5, and shade between them. Check: x = 5 gives 3 − 10 = −7, which is included. x = −3 gives 9, which is excluded." },
    { number: 18, kind: "Theory", prompt: "Explain how to draw and shade the region for the inequality y > x − 2.", answer: "First draw the boundary line y = x − 2. Because the sign is >, the points on the line are not included, so draw the line dashed. Then choose a test point not on the line, such as (0, 0). Substituting gives 0 > 0 − 2, which is 0 > −2, true. So the origin is in the region, and you shade the side of the line that contains the origin, which is the side above the line." },
    { number: 19, kind: "Theory", prompt: "Mrs Bello has ₦2,000 to buy x packs of sugar at ₦500 each and y tins of milk at ₦400 each. Write an inequality in x and y, simplify it, and check that buying 2 packs and 2 tins is allowed.", answer: "The total cost is 500x + 400y, which must not be more than 2,000. So 500x + 400y ≤ 2,000. Dividing by 100 gives 5x + 4y ≤ 20. Check: for x = 2 and y = 2, 5(2) + 4(2) = 18, which is at most 20, so the purchase is allowed. Directly, 500(2) + 400(2) = 1,800, which is at most 2,000." },
    { number: 20, kind: "Theory", prompt: "Explain why the inequality sign reverses when both sides are divided by a negative number. Use −2x > 8 as an example.", answer: "Dividing by a negative number reverses the order of the two sides. Take 8 > 4 and divide both by −2: 8 ÷ (−2) = −4 and 4 ÷ (−2) = −2. Since −4 is less than −2, the sign has reversed. In −2x > 8, dividing by −2 gives x < −4. Check: x = −5 gives −2(−5) = 10 > 8, which is true, and −5 < −4." },
  ] as PracticeQuestion[],
};
