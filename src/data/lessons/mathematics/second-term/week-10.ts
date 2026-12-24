import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const mat2Week10: Lesson = {
  id: "ss1-second-mathematics-week-10",
  week: "Week 10",
  title: "Graphs of y = cos θ and y = tan θ",
  subtitle: "Draw the cosine and tangent graphs from 0° to 360°, compare them with the sine graph, and use them to solve equations.",
  source: "Written by Edify for the SS1 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Complete and use a table of values for y = cos θ and y = tan θ from 0° to 360°.",
    "Describe the shape, amplitude and period of the cosine graph, and relate it to the sine graph.",
    "Describe the shape of the tangent graph, including its period and the asymptotes at 90° and 270°.",
    "Use the graphs to solve cos θ = k and tan θ = k for angles from 0° to 360°.",
    "Describe the effect of changing the equation on the graph.",
  ],
  sections: [
    {
      heading: "1. A table of values for cosine",
      paragraphs: [
        "Use the unit circle values: θ = 0°, 30°, 60°, 90°, 120°, 150°, 180°, 210°, 240°, 270°, 300°, 330°, 360°; cos θ = 1, 0.87, 0.5, 0, −0.5, −0.87, −1, −0.87, −0.5, 0, 0.5, 0.87, 1.",
        "Plot the points and join them with a smooth curve. The cosine graph starts at its maximum 1 when θ = 0°, falls to 0 at 90°, reaches its minimum −1 at 180°, rises to 0 at 270° and returns to 1 at 360°.",
      ],
    },
    {
      heading: "2. Cosine and sine",
      paragraphs: [
        "The cosine graph has the same shape as the sine graph, with amplitude 1 and period 360°. It is the sine graph moved 90° to the left: cos θ = sin (θ + 90°). Check at θ = 0°: cos 0° = 1 and sin 90° = 1. The two graphs cross at 45° and 225°, where sin θ = cos θ.",
      ],
      points: [
        "Amplitude of cos θ: 1. Period: 360°.",
        "Maximum 1 at 0° and 360°; minimum −1 at 180°.",
        "Zeros at 90° and 270°.",
      ],
    },
    {
      heading: "3. A table of values for tangent",
      paragraphs: [
        "tan θ = sin θ ÷ cos θ. It is undefined when cos θ = 0, that is at 90° and 270°. Use the values: θ = 0°, 30°, 45°, 60°, 120°, 135°, 150°, 180°, 210°, 225°, 240°, 300°, 315°, 330°, 360°; tan θ = 0, 0.58, 1, 1.73, −1.73, −1, −0.58, 0, 0.58, 1, 1.73, −1.73, −1, −0.58, 0.",
        "Near 90° the values of tan θ become very large and positive from the left, and very large and negative from the right. The vertical lines θ = 90° and θ = 270° are asymptotes: the graph gets closer and closer to them without touching them.",
      ],
    },
    {
      heading: "4. The shape of the tangent graph",
      paragraphs: [
        "The tangent graph has period 180°, not 360°: the values from 0° to 180° repeat from 180° to 360°. It has zeros at 0°, 180° and 360°, and asymptotes at 90° and 270°. It has no maximum or minimum value, because tan θ takes every real value between the asymptotes.",
      ],
    },
    {
      heading: "5. Using the graphs to solve equations",
      paragraphs: [
        "Example: solve cos θ = 1/2 for 0° ≤ θ ≤ 360°. Draw y = 1/2. It meets the cosine curve at θ = 60° and θ = 300°. Example: solve tan θ = 1. The line y = 1 meets the tangent curve at θ = 45° and θ = 225°, one in each period of 180°.",
        "Because the tangent graph repeats every 180°, there are two solutions for tan θ = k in 0° to 360°, and they differ by exactly 180°.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The cosine graph starts at 1, not 0. The sine graph starts at 0.",
    "The tangent graph repeats every 180°, not 360°.",
    "tan θ is undefined at 90° and 270°, where cosine is 0.",
    "The two solutions of tan θ = k differ by exactly 180°.",
    "The asymptotes of the tangent graph are vertical lines, and the graph never touches them.",
    "cos θ = 1/2 has solutions 60° and 300°; sin θ = 1/2 has solutions 30° and 150°. Do not mix them up.",
  ],
  summary:
    "The graph of y = cos θ is a smooth wave with amplitude 1 and period 360°. It starts at 1, is 0 at 90°, −1 at 180°, 0 at 270° and 1 at 360°. It is the sine graph shifted 90° to the left. The graph of y = tan θ repeats every 180°, passes through 0, 180° and 360°, and has vertical asymptotes at 90° and 270°, where tan θ is undefined. Solutions of cos θ = k and tan θ = k are read from the graphs.",
  quick: {
    intro: "Week 10 revision sheet. Two graphs and how to compare them.",
    blocks: [
      {
        heading: "1. Cosine",
        points: [
          "Starts at 1; zero at 90° and 270°; minimum −1 at 180°.",
          "Amplitude 1; period 360°; cos θ = sin (θ + 90°).",
        ],
      },
      {
        heading: "2. Tangent",
        points: [
          "Period 180°; zeros at 0°, 180°, 360°.",
          "Undefined (asymptotes) at 90° and 270°.",
        ],
        memory: "Tangent repeats every 180°.",
      },
      {
        heading: "3. Solving",
        points: [
          "cos θ = 1/2: 60° and 300°.",
          "tan θ = 1: 45° and 225°.",
        ],
        warning: "Do not confuse the solutions of cos, sin and tan.",
      },
    ],
    likely: [
      { question: "What is the value of cos 0°?", answer: "1." },
      { question: "At what angles between 0° and 360° is cos θ zero?", answer: "90° and 270°." },
      { question: "What is the period of y = tan θ?", answer: "180°." },
      { question: "Where does tan θ have asymptotes between 0° and 360°?", answer: "At 90° and 270°." },
      { question: "Solve cos θ = 1/2 for 0° ≤ θ ≤ 360°.", answer: "θ = 60° or 300°." },
      { question: "Solve tan θ = 1 for 0° ≤ θ ≤ 360°.", answer: "θ = 45° or 225°." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The value of cos 0° is", options: ["1", "1/2", "0", "−1"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The angles between 0° and 360° at which cos θ = 0 are", options: ["0° and 180°", "60° and 300°", "45° and 225°", "90° and 270°"], answer: "D" },
    { number: 3, kind: "Objective", prompt: "The minimum value of cos θ for 0° ≤ θ ≤ 360° is", options: ["1", "0", "−1/2", "−1"], answer: "D" },
    { number: 4, kind: "Objective", prompt: "The period of y = cos θ is", options: ["90°", "180°", "360°", "720°"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "The period of y = tan θ is", options: ["90°", "180°", "360°", "720°"], answer: "B" },
    { number: 6, kind: "Objective", prompt: "The asymptotes of y = tan θ between 0° and 360° are at", options: ["90° and 270°", "0° and 180°", "45° and 225°", "60° and 300°"], answer: "A" },
    { number: 7, kind: "Objective", prompt: "The value of tan 180° is", options: ["undefined", "1", "−1", "0"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "The value of cos 180° is", options: ["1", "1/2", "0", "−1"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "The solutions of cos θ = 1/2 for 0° ≤ θ ≤ 360° are", options: ["30° and 150°", "45° and 225°", "120° and 240°", "60° and 300°"], answer: "D" },
    { number: 10, kind: "Objective", prompt: "The solutions of tan θ = 1 for 0° ≤ θ < 360° are", options: ["135° and 315°", "60° and 240°", "90° and 270°", "45° and 225°"], answer: "D" },
    { number: 11, kind: "Objective", prompt: "The graph of cos θ is the graph of sin θ moved", options: ["90° to the left", "90° to the right", "180° to the left", "45° up"], answer: "A" },
    { number: 12, kind: "Objective", prompt: "The two solutions of tan θ = k in 0° to 360° differ by", options: ["360°", "270°", "180°", "90°"], answer: "C" },
    { number: 13, kind: "Objective", prompt: "From the table, cos 120° is", options: ["−0.87", "−0.5", "0.5", "0.87"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "The tangent graph has zeros at", options: ["0°, 180° and 360°", "90° and 270°", "45° and 225°", "60° and 240°"], answer: "A" },
    { number: 15, kind: "Objective", prompt: "The value of cos 270° is", options: ["−1", "−1/2", "0", "1"], answer: "C" },
    { number: 16, kind: "Theory", prompt: "Complete a table of values for y = cos θ at θ = 0°, 30°, 60°, 90°, 120°, 150°, 180°, 210°, 240°, 270°, 300°, 330° and 360°. State the amplitude and period.", answer: "The values are 1, 0.87, 0.5, 0, −0.5, −0.87, −1, −0.87, −0.5, 0, 0.5, 0.87, 1. The amplitude is 1 and the period is 360°." },
    { number: 17, kind: "Theory", prompt: "Show that cos θ = sin (θ + 90°) by checking at θ = 0°, θ = 30° and θ = 60°.", answer: "At 0°: cos 0° = 1 and sin 90° = 1. At 30°: cos 30° = √3/2 and sin 120° = √3/2. At 60°: cos 60° = 1/2 and sin 150° = 1/2. The values agree, so the sine graph shifted 90° to the left is the cosine graph." },
    { number: 18, kind: "Theory", prompt: "Solve tan θ = −√3 for 0° ≤ θ < 360°, using the graph or exact values.", answer: "The acute angle with tan = √3 is 60°. Tangent is negative in the second and fourth quadrants, so θ = 120° or θ = 300°. These differ by 180°, as expected for tangent." },
    { number: 19, kind: "Theory", prompt: "Explain why tan θ has no value at θ = 90°, and describe what the graph does near 90°.", answer: "tan θ = sin θ ÷ cos θ. At 90°, cos 90° = 0, so the division is not possible: tan 90° is undefined. Near 90°, the values of tan θ become very large and positive from the left, and very large and negative from the right. The vertical line θ = 90° is an asymptote." },
    { number: 20, kind: "Theory", prompt: "Solve 2 cos θ = −1 for 0° ≤ θ < 360°.", answer: "cos θ = −1/2. The acute angle with cos = 1/2 is 60°, and cosine is negative in the second and third quadrants. So θ = 180° − 60° = 120° or θ = 180° + 60° = 240°." },
  ] as PracticeQuestion[],
};
