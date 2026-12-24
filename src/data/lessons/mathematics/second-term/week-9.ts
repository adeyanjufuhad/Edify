import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const mat2Week9: Lesson = {
  id: "ss1-second-mathematics-week-9",
  week: "Week 09",
  title: "Graph of y = sin θ",
  subtitle: "Build a table of values for sine from 0° to 360°, draw the wave, read its amplitude and period, and use the graph to solve equations.",
  source: "Written by Edify for the SS1 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Complete a table of values for y = sin θ from 0° to 360° in steps of 30°.",
    "Draw the graph of y = sin θ and describe its shape, amplitude and period.",
    "Identify the maximum and minimum points and the zeros of the graph.",
    "Describe the effect of multiplying by a constant and of adding a constant to the graph.",
    "Use the graph to solve sin θ = k for angles from 0° to 360°.",
  ],
  sections: [
    {
      heading: "1. A table of values",
      paragraphs: [
        "Choose a scale that fits the page: for example, 2 cm for 90° along the θ-axis and 4 cm for 1 unit along the y-axis. Use the values from the unit circle to complete the table: θ = 0°, 30°, 60°, 90°, 120°, 150°, 180°, 210°, 240°, 270°, 300°, 330°, 360°; sin θ = 0, 0.5, 0.87, 1, 0.87, 0.5, 0, −0.5, −0.87, −1, −0.87, −0.5, 0.",
        "Plot the points and join them with a smooth curve. Do not join them with straight segments. The curve should be a smooth wave.",
      ],
      points: [
        "0°: 0. 30°: 0.5. 60°: 0.87. 90°: 1.",
        "120°: 0.87. 150°: 0.5. 180°: 0.",
        "210°: −0.5. 240°: −0.87. 270°: −1.",
        "300°: −0.87. 330°: −0.5. 360°: 0.",
      ],
    },
    {
      heading: "2. The shape of the graph",
      paragraphs: [
        "The graph of y = sin θ rises from 0 at θ = 0° to a maximum of 1 at θ = 90°, falls through 0 at 180°, reaches a minimum of −1 at 270°, and returns to 0 at 360°. The graph then repeats the same pattern for each further 360°.",
        "The amplitude is the height of the wave above its middle line: here it is 1. The period is the length of one complete wave: here it is 360°. The graph is symmetric about the origin, because sin (−θ) = −sin θ.",
      ],
    },
    {
      heading: "3. Transformations of the graph",
      paragraphs: [
        "Multiplying the sine by a constant changes the amplitude. The graph of y = 2 sin θ has amplitude 2: its maximum is 2 and its minimum is −2, while its zeros and period are unchanged. The graph of y = 3 sin θ has amplitude 3.",
        "Changing the angle changes the period. The graph of y = sin 2θ completes two waves in 360°, so its period is 180°. Its maximum occurs at θ = 45° and θ = 225°.",
        "Adding a constant moves the whole graph up or down. The graph of y = sin θ + 2 is the graph of y = sin θ moved up by 2 units. Its maximum is 3 and its minimum is 1, so its range is from 1 to 3.",
      ],
    },
    {
      heading: "4. Using the graph to solve equations",
      paragraphs: [
        "To solve sin θ = 0.5 from 0° to 360°, draw the line y = 0.5 across the graph. It crosses the curve twice, at θ = 30° and θ = 150°. To solve sin θ = −0.5, draw the line y = −0.5, which crosses the curve at θ = 210° and θ = 330°. The number of solutions in one period depends on the value: a value between −1 and 1 gives two solutions, and the values ±1 give one.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The graph of sine starts at 0 when θ = 0°, not at 1. Cosine is the one that starts at 1.",
    "The period of y = sin θ is 360°. The amplitude is 1.",
    "y = sin 2θ has period 180°, because the angle is doubled.",
    "Adding 2 moves the graph up by 2. Multiplying by 2 changes the amplitude to 2.",
    "Join the table points with a smooth curve, not with straight lines.",
    "Each value of sin θ between −1 and 1 has two solutions in 0° to 360°.",
  ],
  summary:
    "The graph of y = sin θ is a smooth wave with amplitude 1 and period 360°. It starts at 0, reaches its maximum 1 at 90°, crosses zero at 180°, reaches its minimum −1 at 270° and returns to 0 at 360°. Multiplying by a constant changes the amplitude; changing the angle changes the period; adding a constant moves the graph up or down. Solutions of sin θ = k are read from the points where the line y = k meets the curve.",
  quick: {
    intro: "Week 9 revision sheet. Shape, features and transformations.",
    blocks: [
      {
        heading: "1. Table",
        points: [
          "0°: 0; 30°: 0.5; 60°: 0.87; 90°: 1; 120°: 0.87; 150°: 0.5; 180°: 0.",
          "210°: −0.5; 240°: −0.87; 270°: −1; 300°: −0.87; 330°: −0.5; 360°: 0.",
        ],
      },
      {
        heading: "2. Features",
        points: [
          "Amplitude 1; period 360°.",
          "Maximum 1 at 90°; minimum −1 at 270°; zeros at 0°, 180°, 360°.",
        ],
      },
      {
        heading: "3. Transformations",
        points: [
          "y = a sin θ: amplitude a.",
          "y = sin bθ: period 360° ÷ b.",
          "y = sin θ + c: moved up by c.",
        ],
        warning: "y = sin 2θ has period 180°, not 720°.",
      },
    ],
    likely: [
      { question: "What is the amplitude of y = sin θ?", answer: "1." },
      { question: "What is the period of y = sin θ?", answer: "360°." },
      { question: "Where does y = sin θ reach its maximum between 0° and 360°?", answer: "At 90°, where the value is 1." },
      { question: "What is the period of y = sin 2θ?", answer: "180°." },
      { question: "What is the range of y = sin θ + 2?", answer: "From 1 to 3." },
      { question: "Solve sin θ = 0.5 for 0° ≤ θ ≤ 360°.", answer: "θ = 30° or 150°." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The amplitude of y = sin θ is", options: ["0", "1", "90", "360"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "The period of y = sin θ is", options: ["720°", "360°", "180°", "90°"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "The maximum value of sin θ is", options: ["360", "90", "1", "0"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "The minimum value of sin θ for 0° ≤ θ ≤ 360° is", options: ["1", "0", "−1", "−90"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "The zeros of y = sin θ for 0° ≤ θ ≤ 360° are", options: ["0° and 180° only", "0°, 180° and 360°", "90° and 270°", "180° only"], answer: "B" },
    { number: 6, kind: "Objective", prompt: "The amplitude of y = 3 sin θ is", options: ["360", "3", "1", "1/3"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "The period of y = sin 2θ is", options: ["720°", "360°", "180°", "90°"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "The range of y = sin θ + 2 is", options: ["1 to 3", "−1 to 1", "−2 to 2", "0 to 2"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "The solutions of sin θ = 0.5 for 0° ≤ θ ≤ 360° are", options: ["30° only", "30° and 150°", "150° only", "60° and 120°"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "The solutions of sin θ = −0.5 for 0° ≤ θ < 360° are", options: ["150° and 30°", "240° and 300°", "210° and 330°", "270° only"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "The maximum value of y = sin θ + 2 is", options: ["5", "3", "2", "1"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "From the table, sin 120° is approximately", options: ["1", "0.87", "0.71", "0.5"], answer: "B" },
    { number: 13, kind: "Objective", prompt: "The graph of y = sin θ is symmetric about", options: ["the y-axis", "the x-axis", "the line y = x", "the origin"], answer: "D" },
    { number: 14, kind: "Objective", prompt: "The value of sin 90° is", options: ["1", "0.5", "0", "−1"], answer: "A" },
    { number: 15, kind: "Objective", prompt: "Compared with y = sin θ, the graph of y = 2 sin θ has the same", options: ["period", "amplitude", "maximum value", "range"], answer: "A" },
    { number: 16, kind: "Theory", prompt: "Complete a table of values for y = sin θ for θ = 0°, 30°, 60°, 90°, 120°, 150°, 180°, 210°, 240°, 270°, 300°, 330° and 360°, and state the amplitude and period of the graph.", answer: "The values are 0, 0.5, 0.87, 1, 0.87, 0.5, 0, −0.5, −0.87, −1, −0.87, −0.5, 0. The amplitude is 1 (the highest value is 1 and the lowest is −1 in magnitude). The period is 360°." },
    { number: 17, kind: "Theory", prompt: "Describe how the graph of y = 2 sin θ differs from the graph of y = sin θ, and give its values at θ = 90° and θ = 270°.", answer: "The graph of y = 2 sin θ has amplitude 2, so it is twice as tall. Its period is unchanged at 360°. At 90° its value is 2 and at 270° it is −2." },
    { number: 18, kind: "Theory", prompt: "Use the graph of y = sin θ to solve sin θ = 0.5 for 0° ≤ θ ≤ 360°. Show the line you draw.", answer: "Draw the horizontal line y = 0.5. It meets the curve at two points, at θ = 30° and θ = 150°. These are the solutions." },
    { number: 19, kind: "Theory", prompt: "Sketch the graph of y = sin 2θ for 0° ≤ θ ≤ 360°. State its period, and give the values of θ at which it has a maximum and a minimum.", answer: "The period is 180°, so the wave repeats twice in 360°. The maximum value 1 occurs at θ = 45° and θ = 225° (where 2θ = 90° and 450°). The minimum value −1 occurs at θ = 135° and θ = 315° (where 2θ = 270° and 630°). The graph crosses zero at 0°, 90°, 180°, 270° and 360°." },
    { number: 20, kind: "Theory", prompt: "Find the maximum and minimum values of y = 3 − sin θ, and the angles at which they occur, for 0° ≤ θ ≤ 360°.", answer: "Since sin θ is between −1 and 1, 3 − sin θ is between 2 and 4. The maximum value is 4, when sin θ = −1, at θ = 270°. The minimum value is 2, when sin θ = 1, at θ = 90°." },
  ] as PracticeQuestion[],
};
