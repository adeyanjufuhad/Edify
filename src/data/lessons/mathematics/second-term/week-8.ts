import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const mat2Week8: Lesson = {
  id: "ss1-second-mathematics-week-8",
  week: "Week 08",
  title: "Trigonometric ratios and the unit circle",
  subtitle: "Extend sine, cosine and tangent to angles from 0° to 360° using a circle of radius 1, and find the signs and related angles.",
  source: "Written by Edify for the SS1 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the unit circle and read the cosine and sine of an angle from it.",
    "State the sign of sine, cosine and tangent in each quadrant.",
    "Use related angles to find the ratios of angles between 90° and 360° from acute angles.",
    "Solve simple equations for angles from 0° to 360°.",
    "Use the unit circle to explain sin² θ + cos² θ = 1.",
  ],
  sections: [
    {
      heading: "1. The unit circle",
      paragraphs: [
        "A unit circle is a circle with centre at the origin O and radius 1. Let P be a point on the circle, and let θ be the angle that OP makes with the positive x-axis, measured anticlockwise. The coordinates of P are (cos θ, sin θ). So cos θ is the x-coordinate of P and sin θ is its y-coordinate. Also tan θ = y ÷ x.",
        "This extends the right-angled triangle definitions. When θ is acute, the right-angled triangle formed by OP and the axes gives the same ratios as Week 5.",
      ],
      diagram: "Draw a circle of radius 1 centred on the origin, with axes crossing at the centre. Draw a line from the origin to a point P on the circle at angle θ above the positive x-axis. Drop a perpendicular from P to the x-axis, and label the horizontal leg cos θ and the vertical leg sin θ.",
    },
    {
      heading: "2. Signs in the four quadrants",
      paragraphs: [
        "In the first quadrant (0° to 90°), x and y are both positive, so sin, cos and tan are all positive. In the second quadrant (90° to 180°), x is negative and y is positive: sine is positive and cosine and tangent are negative. In the third quadrant (180° to 270°), both x and y are negative: tangent is positive and sine and cosine are negative. In the fourth quadrant (270° to 360°), x is positive and y is negative: cosine is positive and sine and tangent are negative.",
        "A memory aid is ‘All Students Take Calculus’: all positive in the first quadrant, sine positive in the second, tangent positive in the third and cosine positive in the fourth.",
      ],
      points: [
        "Quadrant 1 (0°–90°): all positive.",
        "Quadrant 2 (90°–180°): sine positive.",
        "Quadrant 3 (180°–270°): tangent positive.",
        "Quadrant 4 (270°–360°): cosine positive.",
      ],
    },
    {
      heading: "3. Related angles",
      paragraphs: [
        "An angle between 90° and 360° has a related acute angle, the angle between P and the nearer part of the x-axis. The ratios are the same as the acute angle, apart from the sign, which is given by the quadrant. Examples: sin 150° = sin 30° = 1/2 (second quadrant, sine positive); cos 150° = −cos 30° = −√3/2; sin 240° = −sin 60° = −√3/2 (third quadrant); cos 300° = cos 60° = 1/2 (fourth quadrant); tan 135° = −tan 45° = −1.",
        "The identities are: sin (180° − θ) = sin θ; cos (180° − θ) = −cos θ; sin (180° + θ) = −sin θ; cos (360° − θ) = cos θ.",
      ],
    },
    {
      heading: "4. Solving equations from 0° to 360°",
      paragraphs: [
        "Find the acute angle first, using the exact value, and then find every angle in 0° to 360° with the same ratio in the right quadrants. Example: solve cos θ = −1/2 for 0° ≤ θ < 360°. The acute angle is 60° (cos 60° = 1/2). Cosine is negative in the second and third quadrants, so θ = 180° − 60° = 120° or θ = 180° + 60° = 240°.",
        "Example: solve sin θ = −1/2. The acute angle is 30°. Sine is negative in the third and fourth quadrants, so θ = 180° + 30° = 210° or θ = 360° − 30° = 330°.",
      ],
    },
    {
      heading: "5. Sin² θ + cos² θ = 1",
      paragraphs: [
        "The point P(cos θ, sin θ) lies on the unit circle, whose equation is x² + y² = 1. Substituting x = cos θ and y = sin θ gives cos² θ + sin² θ = 1 for every angle θ. Example: if cos θ = 3/5 and θ is in the fourth quadrant, then sin θ = −4/5, because sin² θ = 1 − 9/25 = 16/25 and sine is negative there.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "On the unit circle, cos θ is the x-coordinate and sin θ is the y-coordinate, not the other way round.",
    "Sine is positive in the first and second quadrants. Cosine is positive in the first and fourth.",
    "The related angle is always acute, but the sign depends on the quadrant.",
    "tan θ is positive in the first and third quadrants, because both x and y have the same sign there.",
    "When solving for 0° to 360°, there are usually two answers for each ratio, not one.",
    "The identity sin² θ + cos² θ = 1 is true for every angle, not just acute ones.",
  ],
  summary:
    "On the unit circle, cos θ and sin θ are the x- and y-coordinates of a point at angle θ from the positive x-axis. The sign of each ratio depends on the quadrant: sine is positive in the first and second, cosine in the first and fourth, tangent in the first and third. Related acute angles give the size of each ratio, and the quadrant gives its sign. Equations for 0° to 360° usually have two solutions, and sin² θ + cos² θ = 1 holds for every angle.",
  quick: {
    intro: "Week 8 revision sheet. Points, quadrants and related angles.",
    blocks: [
      {
        heading: "1. Unit circle",
        points: [
          "P = (cos θ, sin θ); tan θ = y ÷ x.",
          "sin² θ + cos² θ = 1.",
        ],
      },
      {
        heading: "2. Signs",
        points: [
          "All positive in quadrant 1; sine in 2; tangent in 3; cosine in 4.",
          "All Students Take Calculus.",
        ],
      },
      {
        heading: "3. Related angles",
        points: [
          "sin 150° = 1/2; cos 150° = −√3/2.",
          "sin 240° = −√3/2; cos 300° = 1/2; tan 135° = −1.",
        ],
        warning: "The sign comes from the quadrant, not from the acute angle.",
      },
    ],
    likely: [
      { question: "What are the coordinates of a point on the unit circle at angle θ?", answer: "(cos θ, sin θ)." },
      { question: "In which quadrants is cosine negative?", answer: "The second and third." },
      { question: "Find sin 150°.", answer: "1/2." },
      { question: "Find cos 150°.", answer: "−√3/2." },
      { question: "Solve cos θ = −1/2 for 0° ≤ θ < 360°.", answer: "θ = 120° or 240°." },
      { question: "Solve sin θ = −1/2 for 0° ≤ θ < 360°.", answer: "θ = 210° or 330°." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The radius of the unit circle is", options: ["0", "1", "2", "10"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "A point on the unit circle at angle θ from the positive x-axis has coordinates", options: ["(sin θ, cos θ)", "(cos θ, sin θ)", "(tan θ, 1)", "(1, θ)"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "In which quadrant are sine and cosine both positive?", options: ["First", "Second", "Third", "Fourth"], answer: "A" },
    { number: 4, kind: "Objective", prompt: "In which quadrants is cosine negative?", options: ["First and second", "Second and third", "Third and fourth", "First and fourth"], answer: "B" },
    { number: 5, kind: "Objective", prompt: "The exact value of sin 150° is", options: ["1/2", "−1/2", "√3/2", "−√3/2"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "The exact value of cos 150° is", options: ["√3/2", "−√3/2", "1/2", "−1/2"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "The exact value of sin 240° is", options: ["√3/2", "−√3/2", "1/2", "−1/2"], answer: "B" },
    { number: 8, kind: "Objective", prompt: "The exact value of cos 300° is", options: ["1/2", "−1/2", "√3/2", "−√3/2"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "The exact value of tan 135° is", options: ["1", "−1", "√3", "−√3"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "Solve cos θ = −1/2 for 0° ≤ θ < 360°.", options: ["60° and 300°", "120° and 240°", "30° and 150°", "45° and 225°"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Solve sin θ = −1/2 for 0° ≤ θ < 360°.", options: ["30° and 150°", "210° and 330°", "150° and 210°", "120° and 300°"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "The identity sin (180° − θ) equals", options: ["cos θ", "−sin θ", "sin θ", "−cos θ"], answer: "C" },
    { number: 13, kind: "Objective", prompt: "The identity cos (360° − θ) equals", options: ["cos θ", "−cos θ", "sin θ", "−sin θ"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Solve tan θ = 1 for 0° ≤ θ < 360°.", options: ["45° only", "45° and 225°", "135° and 315°", "225° only"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "The angle between 0° and 360° at which sin θ = 1 is", options: ["0°", "90°", "180°", "270°"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "Evaluate sin 210° + cos 330° exactly.", answer: "sin 210° = −sin 30° = −1/2. cos 330° = cos 30° = √3/2 (fourth quadrant, cosine positive). So the sum is −1/2 + √3/2 = (√3 − 1)/2." },
    { number: 17, kind: "Theory", prompt: "Solve 2 sin θ = √3 for 0° ≤ θ < 360°.", answer: "sin θ = √3/2. The acute angle is 60°, and sine is positive in the first and second quadrants. So θ = 60° or θ = 120°." },
    { number: 18, kind: "Theory", prompt: "A point P on the unit circle is at an angle of 135° from the positive x-axis. Find its coordinates exactly, and state the sign of each coordinate.", answer: "cos 135° = −cos 45° = −√2/2 and sin 135° = sin 45° = √2/2. P = (−√2/2, √2/2). The x-coordinate is negative and the y-coordinate is positive, as expected in the second quadrant." },
    { number: 19, kind: "Theory", prompt: "Use the unit circle to explain why sin² θ + cos² θ = 1 for every angle θ.", answer: "A point P at angle θ on the unit circle has coordinates (cos θ, sin θ). Every point on the unit circle is at distance 1 from the origin, so by Pythagoras x² + y² = 1. Substituting x = cos θ and y = sin θ gives cos² θ + sin² θ = 1." },
    { number: 20, kind: "Theory", prompt: "Solve tan θ = −√3 for 0° ≤ θ < 360°.", answer: "The acute angle with tan = √3 is 60°. Tangent is negative in the second and fourth quadrants. So θ = 180° − 60° = 120° or θ = 360° − 60° = 300°." },
  ] as PracticeQuestion[],
};
