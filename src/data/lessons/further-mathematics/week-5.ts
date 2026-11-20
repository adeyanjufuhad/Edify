import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const fmWeek5: Lesson = {
  id: "ss1-first-further-mathematics-week-5",
  week: "Week 05",
  title: "Linear inequalities",
  subtitle: "Solve linear inequalities in one variable, show the solution on a number line, and draw and read regions defined by inequalities in two variables.",
  source: "Written by Edify for the SS1 First Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Use the symbols <, >, ≤ and ≥ correctly.",
    "Solve linear inequalities in one variable, including double inequalities.",
    "Show a solution set on a number line and list integer solutions.",
    "Draw the region for a linear inequality in two variables.",
    "Write inequalities for a simple word problem and find points in the region.",
  ],
  sections: [
    {
      heading: "1. Symbols and the number line",
      paragraphs: [
        "x < 3 means x is less than 3; x > 3 means greater than; x ≤ 3 means less than or equal to; x ≥ 3 means greater than or equal to. On a number line, an open (empty) circle shows that the end number is not included (< or >) and a filled circle shows that it is included (≤ or ≥). The arrow or shaded line shows the direction of the solution.",
      ],
    },
    {
      heading: "2. Solving inequalities in one variable",
      paragraphs: [
        "Solve an inequality as you would an equation, with one extra rule: when you multiply or divide both sides by a negative number, reverse the inequality sign. This is because −2 < 5 but 2 > −5.",
        "Example: 3x − 5 > 7 gives 3x > 12 and x > 4. Example: 5 − 2x ≤ 11 gives −2x ≤ 6. Divide by −2 and reverse: x ≥ −3. Example with fractions: x/2 − 1 < x/3. Multiply every term by 6: 3x − 6 < 2x, so x < 6.",
        "Adding or subtracting the same number on both sides never changes the sign. Multiplying or dividing by a positive number never changes it either.",
      ],
      points: [
        "Add or subtract: sign stays the same",
        "Multiply or divide by a positive: sign stays the same",
        "Multiply or divide by a negative: reverse the sign",
      ],
    },
    {
      heading: "3. Double inequalities and integer solutions",
      paragraphs: [
        "A double inequality such as −3 < 2x + 1 ≤ 5 is solved by doing the same thing to all three parts. Subtract 1: −4 < 2x ≤ 4. Divide by 2: −2 < x ≤ 2. The integer solutions are −1, 0, 1 and 2: −2 is left out because the sign is strict.",
        "Example with a reversal: −1 < (3 − 2x)/5 ≤ 3. Multiply by 5: −5 < 3 − 2x ≤ 15. Subtract 3: −8 < −2x ≤ 12. Divide by −2 and reverse both signs: 4 > x ≥ −6, which we write as −6 ≤ x < 4.",
        "When two separate inequalities must both hold, solve each one and keep the overlap. Example: 3x + 1 > 4 gives x > 1, and 2x − 5 ≤ 7 gives x ≤ 6. Together, 1 < x ≤ 6, with integer solutions 2, 3, 4, 5 and 6.",
      ],
    },
    {
      heading: "4. Inequalities in two variables",
      paragraphs: [
        "An inequality such as 2x + y ≤ 6 describes a region of the graph, not a line. First draw the boundary line 2x + y = 6, through (0, 6) and (3, 0). Draw it solid for ≤ or ≥ (the line is included) and broken (dashed) for < or > (the line is not included).",
        "Then test a point not on the line, usually the origin. For 2x + y ≤ 6, (0, 0) gives 0 ≤ 6, which is true, so the wanted region is the side containing the origin. Many Nigerian exam papers ask you to shade the unwanted region, leaving the wanted region clear; always follow the instruction in the question and state which you have done.",
        "Vertical and horizontal boundaries: x > −2 is the region to the right of the broken line x = −2, and y ≤ 3 is the region on or below the solid line y = 3.",
      ],
    },
    {
      heading: "5. Several inequalities and word problems",
      paragraphs: [
        "A set of inequalities defines the region where all of them hold. For x + y ≤ 4, x ≥ 0 and y ≥ 0, the region is the triangle with corners (0, 0), (4, 0) and (0, 4). The point (1, 2) lies inside it, because 1 + 2 = 3 ≤ 4 and both coordinates are not negative.",
        "Word problem. A teacher has at most ₦10,000 to buy x bags of chalk at ₦500 each and y packs of markers at ₦1,000 each, and needs at least 4 bags of chalk. The conditions are 500x + 1000y ≤ 10000 (which simplifies to x + 2y ≤ 20), x ≥ 4 and y ≥ 0. When x = 4, 2y ≤ 16, so at most 8 packs of markers can be bought.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Multiplying or dividing by a negative number reverses the sign. This is the mark most often lost on inequalities.",
    "< and > need an open circle and a broken boundary line; ≤ and ≥ need a filled circle and a solid line.",
    "In a double inequality, do the same operation to all three parts at once.",
    "Test a point such as (0, 0) to decide which side of a boundary line is wanted, unless the line passes through the origin.",
    "Read the question to see whether the wanted or the unwanted region must be shaded.",
    "List integer solutions carefully at the ends: in −2 < x ≤ 2, −2 is not included but 2 is.",
    "Clear fractions by multiplying every term, on both sides, by the LCM of the denominators.",
  ],
  summary:
    "Linear inequalities are solved like equations, except that multiplying or dividing by a negative number reverses the sign. Double inequalities are solved by operating on all three parts, and combined conditions keep only the overlap. On a number line, open circles mark strict signs and filled circles mark ≤ and ≥. In two variables, draw the boundary line (solid for ≤ or ≥, broken for < or >), test a point to find the wanted side, and shade as the question instructs; several inequalities together define a region where all of them hold.",
  quick: {
    intro: "Week 5 revision sheet. One rule matters most: a negative multiplier reverses the sign.",
    blocks: [
      {
        heading: "1. One variable",
        points: [
          "3x − 5 > 7 ⇒ x > 4.",
          "5 − 2x ≤ 11 ⇒ −2x ≤ 6 ⇒ x ≥ −3.",
          "x/2 − 1 < x/3 ⇒ 3x − 6 < 2x ⇒ x < 6.",
        ],
        warning: "Dividing by −2 turns ≤ into ≥.",
      },
      {
        heading: "2. Double inequalities",
        points: [
          "−3 < 2x + 1 ≤ 5 ⇒ −2 < x ≤ 2 ⇒ integers −1, 0, 1, 2.",
          "Operate on all three parts together.",
        ],
      },
      {
        heading: "3. Two variables",
        points: [
          "Boundary: solid for ≤, ≥; broken for <, >.",
          "Test (0, 0) to find the wanted side.",
          "Shade wanted or unwanted, as the question says.",
        ],
        memory: "Strict sign, broken line, open circle.",
      },
    ],
    likely: [
      { question: "Solve 5 − 2x ≤ 11.", answer: "−2x ≤ 6, so x ≥ −3." },
      { question: "Find the integer values of x for which −3 < 2x + 1 ≤ 5.", answer: "−2 < x ≤ 2, so x = −1, 0, 1, 2." },
      { question: "Solve x/3 + (x − 1)/2 ≥ 2.", answer: "2x + 3x − 3 ≥ 12, so x ≥ 3." },
      { question: "How is the boundary of 2x + 3y < 6 drawn?", answer: "As a broken line, because the sign is strict." },
      { question: "Which side of 2x + y = 6 is the region 2x + y ≤ 6?", answer: "The side containing the origin, since 0 ≤ 6." },
      { question: "Solve −1 < (3 − 2x)/5 ≤ 3.", answer: "−8 < −2x ≤ 12, so −6 ≤ x < 4." },
      { question: "Find the largest integer x with 4x + 3 < 19.", answer: "x < 4, so x = 3." },
      { question: "Write the inequalities for: at most ₦10,000 on chalk (₦500 a bag) and markers (₦1,000 a pack), at least 4 bags of chalk.", answer: "x + 2y ≤ 20, x ≥ 4, y ≥ 0." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Solve 3x − 5 > 7.", options: ["x > 4", "x < 4", "x > 2/3", "x > 12"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Solve 5 − 2x ≤ 11.", options: ["x ≤ −3", "x ≥ −3", "x ≥ 3", "x ≤ 3"], answer: "B", explanation: "−2x ≤ 6. Dividing by −2 reverses the sign: x ≥ −3." },
    { number: 3, kind: "Objective", prompt: "Find the integer values of x for which −3 < 2x + 1 ≤ 5.", options: ["{−2, −1, 0, 1, 2}", "{−1, 0, 1}", "{−1, 0, 1, 2}", "{0, 1, 2}"], answer: "C", explanation: "−2 < x ≤ 2: −2 is excluded and 2 is included." },
    { number: 4, kind: "Objective", prompt: "Solve x/2 − 1 < x/3.", options: ["x > 6", "x < −6", "x > −6", "x < 6"], answer: "D", explanation: "Multiply by 6: 3x − 6 < 2x, so x < 6." },
    { number: 5, kind: "Objective", prompt: "Which point satisfies y > 2x − 1?", options: ["(0, 0)", "(2, 3)", "(3, 4)", "(1, 1)"], answer: "A", explanation: "0 > −1 is true. The others give 3 > 3, 4 > 5 and 1 > 1, which are false." },
    { number: 6, kind: "Objective", prompt: "When showing the region 2x + 3y < 6, the line 2x + 3y = 6 is drawn", options: ["as a solid line", "as a broken line", "not at all", "as a curve"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Solve 2(x − 3) ≥ 4(x + 1).", options: ["x ≥ −5", "x ≤ 5", "x ≤ −5", "x ≥ 5"], answer: "C", explanation: "2x − 6 ≥ 4x + 4 gives −2x ≥ 10, so x ≤ −5." },
    { number: 8, kind: "Objective", prompt: "Which inequality describes the region on or below the line y = 3?", options: ["y < 3", "y > 3", "y ≥ 3", "y ≤ 3"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Solve −4x < 12.", options: ["x > −3", "x < −3", "x > 3", "x < 3"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Find the range of x for which 1 ≤ 3x − 2 < 10.", options: ["1 < x ≤ 4", "1 ≤ x < 4", "−1 ≤ x < 4", "3 ≤ x < 12"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "What is the largest integer x for which 4x + 3 < 19?", options: ["4", "5", "3", "16"], answer: "C", explanation: "4x < 16 gives x < 4, so the largest integer is 3." },
    { number: 12, kind: "Objective", prompt: "Which inequality describes the region to the right of the line x = −2, the line not included?", options: ["x < −2", "x ≥ −2", "x ≤ −2", "x > −2"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Solve (2x + 1)/3 ≥ x − 1.", options: ["x ≤ 4", "x ≥ 4", "x ≤ −4", "x ≥ 2"], answer: "A", explanation: "2x + 1 ≥ 3x − 3, so 4 ≥ x." },
    { number: 14, kind: "Objective", prompt: "Which point lies in the region x + y ≤ 4, x ≥ 0, y ≥ 0?", options: ["(3, 2)", "(1, 2)", "(−1, 1)", "(2, −1)"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Solve 2x − 3 < 5x + 9 and show the solution on a number line.", answer: "2x − 5x < 9 + 3 gives −3x < 12. Dividing by −3 reverses the sign: x > −4. On the number line, draw an open circle at −4 and an arrow to the right." },
    { number: 16, kind: "Theory", prompt: "Solve x/3 + (x − 1)/2 ≥ 2.", answer: "Multiply every term by 6: 2x + 3(x − 1) ≥ 12, so 5x − 3 ≥ 12, 5x ≥ 15 and x ≥ 3." },
    { number: 17, kind: "Theory", prompt: "Find the integer values of x that satisfy both 3x + 1 > 4 and 2x − 5 ≤ 7.", answer: "3x + 1 > 4 gives x > 1. 2x − 5 ≤ 7 gives x ≤ 6. Together 1 < x ≤ 6, so x = 2, 3, 4, 5 or 6." },
    { number: 18, kind: "Theory", prompt: "Explain how to show the region 2x + y ≤ 6 on a graph.", answer: "Draw the line 2x + y = 6 through (0, 6) and (3, 0). Draw it solid, because ≤ includes the line. Test (0, 0): 0 ≤ 6 is true, so the wanted region is the side containing the origin. Shade the unwanted side (or the wanted side, as the question instructs) and label the region." },
    { number: 19, kind: "Theory", prompt: "A teacher has at most ₦10,000 to buy x bags of chalk at ₦500 each and y packs of markers at ₦1,000 each, and needs at least 4 bags of chalk. (a) Write the inequalities. (b) Find the greatest number of marker packs she can buy if she buys exactly 4 bags of chalk.", answer: "(a) 500x + 1000y ≤ 10000, which simplifies to x + 2y ≤ 20; x ≥ 4; y ≥ 0. (b) With x = 4, 4 + 2y ≤ 20, so 2y ≤ 16 and y ≤ 8. She can buy at most 8 packs." },
    { number: 20, kind: "Theory", prompt: "Solve −1 < (3 − 2x)/5 ≤ 3.", answer: "Multiply all parts by 5: −5 < 3 − 2x ≤ 15. Subtract 3: −8 < −2x ≤ 12. Divide by −2 and reverse the signs: 4 > x ≥ −6, that is −6 ≤ x < 4." },
  ] as PracticeQuestion[],
};
