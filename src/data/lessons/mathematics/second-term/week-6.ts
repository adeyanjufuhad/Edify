import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const mat2Week6: Lesson = {
  id: "ss1-second-mathematics-week-6",
  week: "Week 06",
  title: "Trigonometric ratios of 30°, 45° and 60°",
  subtitle: "Find the exact values of sine, cosine and tangent for 30°, 45° and 60° from two special triangles, and use them without a calculator.",
  source: "Written by Edify for the SS1 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Derive the exact ratios for 45° from an isosceles right-angled triangle.",
    "Derive the exact ratios for 30° and 60° from an equilateral triangle.",
    "Write down and use the table of exact values for 30°, 45° and 60°.",
    "Evaluate expressions with these values, without a calculator.",
    "Solve simple equations whose solutions are 30°, 45° or 60°.",
  ],
  sections: [
    {
      heading: "1. The angle of 45°",
      paragraphs: [
        "Take a right-angled isosceles triangle with two equal sides of length 1. Both acute angles are 45°. By Pythagoras, the hypotenuse is √(1² + 1²) = √2. For either 45° angle, sin 45° = 1/√2 = √2/2, cos 45° = 1/√2 = √2/2 and tan 45° = 1/1 = 1.",
      ],
      diagram: "Draw a right-angled triangle with the two legs of equal length, each labelled 1, and the hypotenuse labelled √2. Mark both acute angles as 45°.",
    },
    {
      heading: "2. The angles of 30° and 60°",
      paragraphs: [
        "Take an equilateral triangle with each side 2. Each angle is 60°. Draw the altitude from one vertex to the opposite side; it bisects the side and makes a right angle. This gives a right-angled triangle with sides 1 (half the base), 2 (hypotenuse) and √3 (the altitude, by Pythagoras: √(2² − 1²) = √3). In this triangle the angle at the base is 60°, and the angle at the top is 30°.",
        "For the 30° angle, the opposite side is 1, the adjacent side is √3 and the hypotenuse is 2. So sin 30° = 1/2, cos 30° = √3/2 and tan 30° = 1/√3 = √3/3. For the 60° angle, the opposite side is √3, the adjacent is 1 and the hypotenuse is 2. So sin 60° = √3/2, cos 60° = 1/2 and tan 60° = √3.",
      ],
      diagram: "Draw an equilateral triangle with a vertical altitude from the top vertex to the base. Label the sides 2, the half-base 1, the altitude √3, the top angle 30° and the base angles 60°.",
    },
    {
      heading: "3. The table of exact values",
      paragraphs: [
        "Learn the table, because it is used in every problem in this week and the next. sin 30° = 1/2, cos 30° = √3/2, tan 30° = √3/3. sin 45° = √2/2, cos 45° = √2/2, tan 45° = 1. sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3.",
        "Two patterns help you remember the table: the sine of 30° and the cosine of 60° are both 1/2, and the sine of 60° and the cosine of 30° are both √3/2. This is because the two acute angles of a right triangle add up to 90°.",
      ],
      points: [
        "30°: 1/2, √3/2, √3/3.",
        "45°: √2/2, √2/2, 1.",
        "60°: √3/2, 1/2, √3.",
      ],
    },
    {
      heading: "4. Evaluating expressions",
      paragraphs: [
        "Replace each ratio by its exact value and simplify. Example: sin 30° cos 60° + cos 30° sin 60° = (1/2)(1/2) + (√3/2)(√3/2) = 1/4 + 3/4 = 1. Example: tan² 60° − 2 sin² 30° = (√3)² − 2(1/2)² = 3 − 2 × 1/4 = 3 − 1/2 = 5/2.",
        "When an answer contains a surd, rationalise the denominator. For example, 1/√3 = √3/3, because 1/√3 × √3/√3 = √3/3.",
      ],
    },
    {
      heading: "5. Solving equations",
      paragraphs: [
        "If sin θ = 1/2 for 0° ≤ θ ≤ 90°, then θ = 30°. If cos θ = √3/2, then θ = 30°. If tan θ = 1, then θ = 45°. If 2 cos θ = √3, then cos θ = √3/2, so θ = 30°. Always check that your answer is in the range you were asked for.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "sin 30° = 1/2, but sin 60° = √3/2. The two are often swapped, so write the table down before you use it.",
    "tan 30° = 1/√3, which is the same as √3/3. Rationalise the denominator in the final answer.",
    "For 45°, the sine and the cosine are equal and the tangent is 1.",
    "The angle 30° is the one opposite the shortest side (1) in the 30–60–90 triangle.",
    "The sum 30° + 60° = 90°, so sin 30° = cos 60° and sin 60° = cos 30°.",
    "A surd should not be left in a denominator in the final answer.",
  ],
  summary:
    "The exact ratios of 45° come from an isosceles right-angled triangle with sides 1, 1 and √2. The exact ratios of 30° and 60° come from half an equilateral triangle with sides 1, √3 and 2. Learn the table: 30° gives 1/2, √3/2 and √3/3; 45° gives √2/2, √2/2 and 1; 60° gives √3/2, 1/2 and √3. These values evaluate expressions exactly and solve simple equations.",
  quick: {
    intro: "Week 6 revision sheet. Learn the table, then use it.",
    blocks: [
      {
        heading: "1. Table",
        points: [
          "30°: sin 1/2, cos √3/2, tan √3/3.",
          "45°: sin √2/2, cos √2/2, tan 1.",
          "60°: sin √3/2, cos 1/2, tan √3.",
        ],
      },
      {
        heading: "2. Where they come from",
        points: [
          "45°: right isosceles triangle, sides 1, 1, √2.",
          "30° and 60°: half an equilateral triangle, sides 1, √3, 2.",
        ],
      },
      {
        heading: "3. Using them",
        points: [
          "sin 30° cos 60° + cos 30° sin 60° = 1.",
          "If sin θ = 1/2, then θ = 30°.",
        ],
        warning: "sin 30° = 1/2 but sin 60° = √3/2.",
      },
    ],
    likely: [
      { question: "What is sin 60°?", answer: "√3/2." },
      { question: "What is tan 45°?", answer: "1." },
      { question: "Evaluate sin 30° cos 60° + cos 30° sin 60°.", answer: "1." },
      { question: "Evaluate tan² 60° − 2 sin² 30°.", answer: "5/2." },
      { question: "If tan θ = √3/3 for an acute angle, find θ.", answer: "30°." },
      { question: "What are the sides of the 30–60–90 triangle?", answer: "1, √3 and 2." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The exact value of sin 30° is", options: ["1/2", "√3/2", "√2/2", "1"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The exact value of cos 30° is", options: ["1/2", "√3/2", "√3", "1/√3"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "The exact value of tan 60° is", options: ["1/√3", "√3", "1", "2"], answer: "B" },
    { number: 4, kind: "Objective", prompt: "The exact value of sin 45° is", options: ["1/2", "√3/2", "√2/2", "1"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "The exact value of tan 45° is", options: ["0", "1", "√3", "1/√3"], answer: "B" },
    { number: 6, kind: "Objective", prompt: "Evaluate sin 60° × cos 30°.", options: ["1/2", "3/4", "√3/2", "1"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Evaluate cos 60° + sin 30°.", options: ["0", "1/2", "1", "√2"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Evaluate tan 30° × tan 60°.", options: ["0", "1/√3", "√3", "1"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "If sin θ = 1/2 and 0° ≤ θ ≤ 90°, then θ is", options: ["30°", "45°", "60°", "90°"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "If cos θ = √2/2 and θ is acute, then θ is", options: ["30°", "45°", "60°", "75°"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "The exact value of 2 sin 30° cos 30° is", options: ["1/2", "√3/2", "1", "√3"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "The value of sin² 45° + cos² 45° is", options: ["0", "1/2", "1", "√2"], answer: "C" },
    { number: 13, kind: "Objective", prompt: "The exact value of cos 45° ÷ sin 45° is", options: ["√2", "1", "1/√2", "0"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "If tan θ = √3/3 and θ is acute, then θ is", options: ["30°", "45°", "60°", "90°"], answer: "A" },
    { number: 15, kind: "Objective", prompt: "A right-angled triangle with sides 1, √3 and 2 has angles", options: ["45°, 45°, 90°", "30°, 60°, 90°", "30°, 30°, 120°", "60°, 60°, 60°"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "Show that sin 30° cos 60° + cos 30° sin 60° = 1, using exact values.", answer: "sin 30° cos 60° = (1/2)(1/2) = 1/4. cos 30° sin 60° = (√3/2)(√3/2) = 3/4. The sum is 1/4 + 3/4 = 1." },
    { number: 17, kind: "Theory", prompt: "Evaluate tan² 60° − 2 sin² 30°, giving your answer as a fraction.", answer: "tan² 60° = (√3)² = 3 and sin² 30° = (1/2)² = 1/4. So 3 − 2 × 1/4 = 3 − 1/2 = 5/2." },
    { number: 18, kind: "Theory", prompt: "Solve 2 cos θ = √3 for 0° ≤ θ ≤ 90°.", answer: "cos θ = √3/2. Since cos 30° = √3/2, θ = 30°." },
    { number: 19, kind: "Theory", prompt: "A right-angled triangle has hypotenuse 8 cm and one angle of 60°. Find the two other sides exactly.", answer: "The side adjacent to 60° is 8 cos 60° = 8 × 1/2 = 4 cm. The side opposite 60° is 8 sin 60° = 8 × √3/2 = 4√3 cm. Check: 4² + (4√3)² = 16 + 48 = 64 = 8²." },
    { number: 20, kind: "Theory", prompt: "Explain why tan 30° = √3/3, using the triangle with sides 1, √3 and 2.", answer: "In the 30–60–90 triangle, the side opposite 30° is 1 and the side adjacent to 30° is √3. So tan 30° = opposite ÷ adjacent = 1/√3. Multiplying top and bottom by √3 gives 1/√3 = √3/3." },
  ] as PracticeQuestion[],
};
