import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFurtherMathematicsWeek7: Lesson = {
  id: "ss2-second-further-mathematics-week-7",
  week: "Week 07",
  title: "Mid-term review: weeks 1 to 6",
  subtitle: "A tight recap of the circle, its tangents, probability, permutations and combinations, with worked examples and new practice questions.",
  source: "Written by Edify for the SS2 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Convert between the standard and general forms of a circle, and find its centre and radius.",
    "Find the equation of a tangent at a point on a circle, and the length of a tangent from an outside point.",
    "Apply the addition and multiplication rules to independent, mutually exclusive and conditional events.",
    "Count arrangements with P(n, r), cyclic arrangements, identical objects and selections with C(n, r).",
    "Decide whether a counting problem needs a permutation or a combination.",
  ],
  sections: [
    {
      heading: "1. Circles: centre and radius",
      paragraphs: [
        "A circle with centre (a, b) and radius r has the standard form (x − a)² + (y − b)² = r². The general form x² + y² + 2gx + 2fy + c = 0 has centre (−g, −f) and radius √(g² + f² − c). To move from general to standard form, complete the square for x and for y.",
        "Worked example. Find the centre and radius of x² + y² + 4x − 10y + 20 = 0. Group the terms: (x² + 4x) + (y² − 10y) = −20. Complete the squares: (x + 2)² − 4 + (y − 5)² − 25 = −20. So (x + 2)² + (y − 5)² = 9. The centre is (−2, 5) and the radius is 3. Check: g = 2, f = −5, c = 20 gives r² = 4 + 25 − 20 = 9 ✓.",
      ],
    },
    {
      heading: "2. Tangents and tangent lengths",
      paragraphs: [
        "The tangent at a point is perpendicular to the radius to that point. For the circle above, take the point (1, 5). It lies on the circle, since (1 + 2)² + (5 − 5)² = 9. The radius from (−2, 5) to (1, 5) is horizontal, so the tangent is vertical and has equation x = 1.",
        "Check with the tangent formula xx₁ + yy₁ + g(x + x₁) + f(y + y₁) + c = 0, using x₁ = 1, y₁ = 5, g = 2, f = −5, c = 20: x + 5y + 2(x + 1) − 5(y + 5) + 20 = 0, which simplifies to 3x − 3 = 0, so x = 1 ✓.",
        "Length of a tangent: from P(4, 5), the circle value is 4² + 5² + 4(4) − 10(5) + 20 = 16 + 25 + 16 − 50 + 20 = 27. So the tangent length is √27 = 3√3, about 5.20 units. Check: the distance from P to (−2, 5) is 6, and 6² − 3² = 27 ✓.",
      ],
    },
    {
      heading: "3. Probability rules",
      paragraphs: [
        "For any events, P(A or B) = P(A) + P(B) − P(A ∩ B). If A and B are mutually exclusive, P(A ∩ B) = 0. If they are independent, P(A ∩ B) = P(A) × P(B). For conditional probability, P(B | A) = P(A ∩ B) ÷ P(A).",
        "Worked example. P(A) = 0.4, P(B) = 0.35 and P(A ∩ B) = 0.14. Are A and B independent? P(A) × P(B) = 0.4 × 0.35 = 0.14, which equals P(A ∩ B), so yes. Then P(B | A) = 0.14 ÷ 0.4 = 0.35, which is P(B), as expected for independent events. Also P(A or B) = 0.4 + 0.35 − 0.14 = 0.61. Check: P(neither) = 1 − 0.61 = 0.39, and 0.39 + 0.61 = 1 ✓.",
        "Tree method for two draws without replacement: from a bag of 2 red and 3 green marbles, P(both green) = 3/5 × 2/4 = 6/20 = 3/10. Check: C(3, 2) ÷ C(5, 2) = 3 ÷ 10 = 3/10 ✓.",
      ],
    },
    {
      heading: "4. Counting: permutations and combinations",
      paragraphs: [
        "Use a permutation when order matters, P(n, r) = n! ÷ (n − r)!. Use a combination when order does not matter, C(n, r) = n! ÷ (r! × (n − r)!). Arrangements in a circle give (n − 1)!, identical objects divide by the factorial of each repeat, and repetition allowed gives nʳ.",
        "Worked example 1. Choose a chairman, a secretary and a treasurer from 9 members. Order matters, so P(9, 3) = 9 × 8 × 7 = 504. Check: C(9, 3) = 84, and 3! × 84 = 504 ✓.",
        "Worked example 2. Find the number of arrangements of the letters of BANANA. There are 6 letters: A appears 3 times, N appears 2 times, and B once. So the number is 6! ÷ (3! × 2!) = 720 ÷ 12 = 60. Check: 60 × 12 = 720 ✓.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Complete the square for x and for y separately; the radius is the square root of the right side.",
    "The tangent at a point is perpendicular to the radius, not parallel to it.",
    "The tangent length squared equals the circle value at the outside point.",
    "P(A or B) = P(A) + P(B) − P(A ∩ B); the overlap is subtracted once.",
    "Permutations count order; combinations do not, and P(n, r) = r! × C(n, r).",
    "In a circle, n different objects give (n − 1)! arrangements.",
  ],
  summary:
    "A circle’s centre and radius come from completing the square, and its tangent at a point is perpendicular to the radius. The length of a tangent from an outside point is the square root of the circle value at that point. Probability rules for independent, mutually exclusive and conditional events are checked by comparing P(A ∩ B) with the product of the probabilities. Permutations count ordered choices and combinations count unordered ones, so the first question to ask is whether order matters.",
  quick: {
    intro: "Week 7 mid-term sheet. Circles, tangents, probability and counting from weeks 1 to 6.",
    blocks: [
      {
        heading: "1. Circles and tangents",
        points: [
          "Standard form (x − a)² + (y − b)² = r²; general form centre (−g, −f).",
          "Tangent is perpendicular to the radius at the point of contact.",
        ],
        warning: "The centre is (−g, −f), so change the sign of both g and f. The constant c does not change the centre.",
      },
      {
        heading: "2. Probability",
        points: [
          "P(A or B) = P(A) + P(B) − P(A ∩ B).",
          "Independent: P(A ∩ B) = P(A) × P(B). Mutually exclusive: P(A ∩ B) = 0.",
        ],
      },
      {
        heading: "3. Counting",
        points: [
          "Order matters: P(n, r). Order does not matter: C(n, r).",
          "Circle: (n − 1)!. Identical objects: divide by the factorial of each repeat.",
        ],
      },
    ],
    likely: [
      { question: "What is the centre of x² + y² + 2gx + 2fy + c = 0?", answer: "(−g, −f)." },
      { question: "What is the tangent length squared from an outside point?", answer: "The value of the circle equation at the point." },
      { question: "If A and B are mutually exclusive, what is P(A ∩ B)?", answer: "Zero." },
      { question: "What is P(A or B) for independent events with P(A) = 0.5 and P(B) = 0.2?", answer: "0.6, since 0.5 + 0.2 − 0.1 = 0.6." },
      { question: "How many arrangements of 6 people around a table, rotations counted the same?", answer: "120, since 5! = 120." },
      { question: "Which is needed when the order of selection matters?", answer: "A permutation, P(n, r)." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The centre of the circle x² + y² − 8x + 2y + 1 = 0 is", options: ["(8, −2)", "(−4, 1)", "(4, −1)", "(−8, 2)"], answer: "C", explanation: "Here g = −4 and f = 1, so the centre is (−g, −f) = (4, −1)." },
    { number: 2, kind: "Objective", prompt: "The radius of the circle x² + y² − 8x + 2y + 1 = 0 is", options: ["16", "4", "√14", "2"], answer: "B", explanation: "r² = g² + f² − c = 16 + 1 − 1 = 16, so r = 4." },
    { number: 3, kind: "Objective", prompt: "The equation of the circle with centre (−1, 2) and radius 4 is", options: ["x² + y² + x − 2y = 16", "(x − 1)² + (y + 2)² = 16", "(x + 1)² + (y − 2)² = 4", "(x + 1)² + (y − 2)² = 16"], answer: "D", explanation: "Substitute a = −1, b = 2 and r = 4 into the standard form." },
    { number: 4, kind: "Objective", prompt: "The tangent to x² + y² + 4x − 10y + 20 = 0 at the point (1, 5) is", options: ["x = 1", "y = 5", "x + y = 6", "x − y = −4"], answer: "A", explanation: "The radius from (−2, 5) to (1, 5) is horizontal, so the tangent is vertical through (1, 5)." },
    { number: 5, kind: "Objective", prompt: "The length of the tangent from (4, 5) to x² + y² + 4x − 10y + 20 = 0 is", options: ["3", "6", "3√3", "9"], answer: "C", explanation: "The circle value at (4, 5) is 27, so the length is √27 = 3√3." },
    { number: 6, kind: "Objective", prompt: "Events A and B are independent, with P(A) = 0.4 and P(B) = 0.35. Then P(A ∩ B) equals", options: ["0.75", "0.14", "0.05", "0.4"], answer: "B", explanation: "For independent events, P(A ∩ B) = 0.4 × 0.35 = 0.14." },
    { number: 7, kind: "Objective", prompt: "If P(A or B) = 0.61, P(A) = 0.4 and P(A ∩ B) = 0.14, then P(B) equals", options: ["0.35", "0.21", "0.87", "0.15"], answer: "A", explanation: "P(B) = P(A or B) − P(A) + P(A ∩ B) = 0.61 − 0.4 + 0.14 = 0.35." },
    { number: 8, kind: "Objective", prompt: "A student passes two independent tests with probabilities 0.8 and 0.9. The probability that the student passes both is", options: ["0.08", "1.7", "0.98", "0.72"], answer: "D", explanation: "0.8 × 0.9 = 0.72." },
    { number: 9, kind: "Objective", prompt: "A bag has 2 red and 3 green marbles. Two marbles are taken one after another without replacement. The probability that both are green is", options: ["3/5", "9/25", "3/10", "1/10"], answer: "C", explanation: "The probability is 3/5 × 2/4 = 6/20 = 3/10." },
    { number: 10, kind: "Objective", prompt: "The number of distinct arrangements of the letters of BANANA is", options: ["36", "60", "120", "720"], answer: "B", explanation: "6! ÷ (3! × 2!) = 720 ÷ 12 = 60." },
    { number: 11, kind: "Objective", prompt: "The number of ways to choose 3 members from 9 for a committee is", options: ["84", "27", "504", "729"], answer: "A", explanation: "C(9, 3) = 9 × 8 × 7 ÷ 6 = 84." },
    { number: 12, kind: "Objective", prompt: "The number of ways to choose and then assign the posts of chairman, secretary and treasurer from 9 members is", options: ["84", "504", "729", "252"], answer: "B", explanation: "Order matters, so P(9, 3) = 9 × 8 × 7 = 504." },
    { number: 13, kind: "Objective", prompt: "Eight people sit in a circle, with rotations counted as the same. The number of arrangements is", options: ["8", "40,320", "5,040", "2,520"], answer: "C", explanation: "(8 − 1)! = 7! = 5,040." },
    { number: 14, kind: "Objective", prompt: "A 4-digit code is made from the digits 1 to 5, and digits may be repeated. The number of codes is", options: ["120", "5,040", "1,024", "625"], answer: "D", explanation: "There are 5 choices for each of 4 places, so 5⁴ = 625." },
    { number: 15, kind: "Objective", prompt: "The number of different 5-person teams that can be picked from 7 students, where order does not matter, is", options: ["2,520", "35", "42", "21"], answer: "D", explanation: "C(7, 5) = C(7, 2) = 21." },
    { number: 16, kind: "Theory", prompt: "Find the equation of the circle with centre (3, −4) that passes through the origin. Write your answer in general form.", answer: "The radius is the distance from (3, −4) to (0, 0), so r² = 9 + 16 = 25. The standard form is (x − 3)² + (y + 4)² = 25. Expanding gives x² − 6x + 9 + y² + 8y + 16 = 25, so x² + y² − 6x + 8y = 0. Check: the origin satisfies this, and the general form gives centre (3, −4) and radius √(9 + 16) = 5." },
    { number: 17, kind: "Theory", prompt: "Find the length of the tangent from (6, 2) to the circle x² + y² − 2x − 4y − 4 = 0.", answer: "The circle value at (6, 2) is 36 + 4 − 12 − 8 − 4 = 16, so the length is √16 = 4. Check: the centre is (1, 2) and r² = 1 + 4 + 4 = 9. The distance from (6, 2) to (1, 2) is 5, and 5² − 3² = 16 ✓." },
    { number: 18, kind: "Theory", prompt: "A fair die is rolled twice. Find the probability that the two scores add up to 7.", answer: "The pairs that add to 7 are (1, 6), (2, 5), (3, 4), (4, 3), (5, 2) and (6, 1), which is 6 of the 36 equally likely pairs. The probability is 6/36 = 1/6." },
    { number: 19, kind: "Theory", prompt: "Explain how to decide whether a counting problem needs a permutation or a combination. Give one example of each.", answer: "Ask whether the order of the chosen items makes a difference. If it does, use a permutation. For example, the first, second and third prizes given to 3 of 10 students is P(10, 3) = 720. If order does not matter, use a combination. For example, a team of 3 chosen from 10 students is C(10, 3) = 120." },
    { number: 20, kind: "Theory", prompt: "Explain why P(A ∩ B) = P(A) × P(B) for independent events, using a coin tossed and a die rolled.", answer: "The result of the coin does not affect the die. There are 12 equally likely pairs of a coin result and a die result, and exactly one of them is head and 6. So P(head and 6) = 1/12, which equals 1/2 × 1/6." },
  ] as PracticeQuestion[],
};
