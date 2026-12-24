import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const mat2Week7: Lesson = {
  id: "ss1-second-mathematics-week-7",
  week: "Week 07",
  title: "Trigonometry in problems: elevation and depression",
  subtitle: "Solve real problems with ladders, towers, shadows and kites by drawing a right-angled triangle and choosing the ratio that fits.",
  source: "Written by Edify for the SS1 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define the angle of elevation and the angle of depression, and show that they are equal when they are alternate angles.",
    "Draw a diagram for a word problem and mark the known and unknown sides and angles.",
    "Solve problems with ladders, towers, poles, shadows and kites using the exact values of 30°, 45° and 60°.",
    "Find the height or the horizontal distance in a problem, and state the answer with its unit.",
    "Use the ratio tan θ as a gradient, and interpret it in a practical situation.",
  ],
  sections: [
    {
      heading: "1. Angles of elevation and depression",
      paragraphs: [
        "The angle of elevation of a point above you is the angle between the horizontal line from your eye and the line of sight up to the point. The angle of depression of a point below you is the angle between the horizontal line from your eye and the line of sight down to the point. Both angles are measured from the horizontal.",
        "If a boat B is seen from the top of a cliff at an angle of depression of 30°, then the angle of elevation from the boat to the top of the cliff is also 30°. The two angles are alternate angles between the parallel horizontal lines, so they are equal.",
      ],
      diagram: "Draw a vertical cliff on the left with its top at T. From T draw a horizontal line to the right, and a line of sight down to a boat B on the ground, with the angle of depression marked between the horizontal and the line of sight. From B, draw a horizontal line to the left and the line of sight up to T, marking the angle of elevation between them. Mark the two angles as equal.",
    },
    {
      heading: "2. Drawing the triangle",
      paragraphs: [
        "Most problems give a right-angled triangle hidden in a sentence. Draw the situation first: a vertical line for a wall, tower or pole; a horizontal line for the ground; and the ladder, rope or line of sight as the hypotenuse or the slanted side. Mark the known length and angle, and the unknown. Then choose the ratio that links the known side with the unknown side.",
      ],
      points: [
        "Vertical height: opposite the angle at the ground.",
        "Horizontal distance: adjacent to the angle at the ground.",
        "Length of ladder, rope or line of sight: the hypotenuse.",
      ],
    },
    {
      heading: "3. Ladders and ropes",
      paragraphs: [
        "Example: a ladder 10 m long leans against a wall and makes an angle of 60° with the ground. The height up the wall is 10 sin 60° = 10 × √3/2 = 5√3 ≈ 8.66 m. The distance of the foot of the ladder from the wall is 10 cos 60° = 10 × 1/2 = 5 m.",
        "Example: a kite string is 40 m long and makes an angle of 60° with the horizontal, measured from the ground. The height of the kite above the ground is 40 sin 60° = 40 × √3/2 = 20√3 ≈ 34.64 m.",
      ],
    },
    {
      heading: "4. Towers and the angle of depression",
      paragraphs: [
        "Example: the top of a tower is 30 m high. The angle of depression of a car on the ground, from the top, is 30°. The horizontal distance from the foot of the tower to the car is found from tan 30° = 30 ÷ d, so d = 30 ÷ tan 30° = 30 ÷ (1/√3) = 30√3 ≈ 51.96 m.",
        "Example: a man stands 20 m from the foot of a tree and sees the top at an angle of elevation of 45°. The height of the tree above his eye level is 20 tan 45° = 20 × 1 = 20 m.",
      ],
    },
    {
      heading: "5. Shadows and the Sun",
      paragraphs: [
        "The angle of elevation of the Sun is the angle between the ground and the line of sunlight, measured from the end of the shadow. The height of an object and the length of its shadow are linked by tan θ = height ÷ shadow. Example: a pole 6 m tall casts a shadow when the Sun is at an angle of elevation of 60°. The shadow is 6 ÷ tan 60° = 6 ÷ √3 = 2√3 ≈ 3.46 m.",
      ],
    },
    {
      heading: "6. Checking your answer",
      paragraphs: [
        "A height cannot be longer than the hypotenuse, so check that your answer is smaller than the length of the ladder or rope. Check that the angle you used is measured from the horizontal or from the ground, as the problem states. Give the answer with its unit, and round to the accuracy asked for in the question.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Angles of elevation and depression are measured from the horizontal, never from the vertical.",
    "The angle of depression from A to B equals the angle of elevation from B to A.",
    "The ladder or rope is the hypotenuse, so it is always the longest side in the triangle.",
    "tan 30° = 1/√3, so dividing by tan 30° means multiplying by √3.",
    "A shadow is the horizontal distance from the foot of the object. It is adjacent to the angle of elevation of the Sun.",
    "Always check that your answer is shorter than the hypotenuse.",
  ],
  summary:
    "Angles of elevation and depression are measured from the horizontal and are equal when they are alternate angles. Word problems about ladders, ropes, towers, shadows and kites become right-angled triangles. The hypotenuse is the ladder or rope; the vertical height is opposite the angle at the ground; the horizontal distance is adjacent to it. Use sin, cos or tan with the exact values of 30°, 45° and 60°, and check that your answer makes sense.",
  quick: {
    intro: "Week 7 revision sheet. Draw first, then choose the ratio.",
    blocks: [
      {
        heading: "1. Elevation and depression",
        points: [
          "Elevation: up from the horizontal. Depression: down from the horizontal.",
          "Depression from A to B = elevation from B to A.",
        ],
      },
      {
        heading: "2. Choosing the ratio",
        points: [
          "Height: sin θ × hypotenuse.",
          "Horizontal distance: cos θ × hypotenuse, or height ÷ tan θ.",
          "Length of ladder or rope: height ÷ sin θ.",
        ],
      },
      {
        heading: "3. Worked answers",
        points: [
          "10 m ladder at 60°: height 5√3 ≈ 8.66 m; foot 5 m from the wall.",
          "Tower 30 m, depression 30°: distance 30√3 ≈ 51.96 m.",
        ],
        warning: "Use the exact values or a calculator, not a guess.",
      },
    ],
    likely: [
      { question: "Where is the angle of elevation measured from?", answer: "The horizontal line from the eye, upward." },
      { question: "A ladder of length 10 m makes 60° with the ground. Find the height up the wall.", answer: "5√3 ≈ 8.66 m." },
      { question: "A ladder of length 10 m makes 60° with the ground. Find the distance of its foot from the wall.", answer: "5 m." },
      { question: "A tower is 30 m high and the angle of depression of a car is 30°. Find the distance of the car from the foot.", answer: "30√3 ≈ 51.96 m." },
      { question: "A pole 6 m tall casts a shadow when the Sun's elevation is 60°. Find the shadow.", answer: "2√3 ≈ 3.46 m." },
      { question: "A kite string of 40 m makes 60° with the horizontal. Find the height of the kite.", answer: "20√3 ≈ 34.64 m." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The angle of elevation of a point is measured", options: ["from the horizontal, upwards", "from the vertical, downwards", "from the horizontal, downwards", "from the ground at the top of a building"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The angle of depression of a point is measured", options: ["from the horizontal, upwards", "from the vertical, upwards", "from the top of the point", "from the horizontal, downwards"], answer: "D" },
    { number: 3, kind: "Objective", prompt: "A ladder 10 m long makes 60° with the ground. The height it reaches on the wall is", options: ["5 m", "5√3 m", "10√3 m", "8 m"], answer: "B" },
    { number: 4, kind: "Objective", prompt: "The same ladder, 10 m long at 60°, has its foot this far from the wall", options: ["5√3 m", "10 m", "8.66 m", "5 m"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "The top of a 30 m tower has a car at an angle of depression of 30°. The horizontal distance to the car is", options: ["30 m", "30√3 m", "10√3 m", "60 m"], answer: "B" },
    { number: 6, kind: "Objective", prompt: "A kite string of length 40 m makes 60° with the horizontal. The height of the kite is", options: ["20√3 m", "40√3 m", "20 m", "40 m"], answer: "A" },
    { number: 7, kind: "Objective", prompt: "A man 20 m from the foot of a tree sees its top at 45°. The height of the tree above his eye level is", options: ["20 m", "10 m", "20√2 m", "40 m"], answer: "A" },
    { number: 8, kind: "Objective", prompt: "A line makes 30° with the horizontal. Its gradient is", options: ["1/2", "√3", "√3/3", "1"], answer: "C" },
    { number: 9, kind: "Objective", prompt: "A pole 6 m tall casts a shadow of 6 m. The angle of elevation of the Sun is", options: ["30°", "45°", "60°", "90°"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "A pole 6 m tall, with the Sun at 60°, casts a shadow of length", options: ["2√3 m", "6√3 m", "3 m", "6 m"], answer: "A" },
    { number: 11, kind: "Objective", prompt: "From the top of a cliff 100 m high, the angle of depression of a boat is 45°. The horizontal distance to the boat is", options: ["50 m", "100√2 m", "200 m", "100 m"], answer: "D" },
    { number: 12, kind: "Objective", prompt: "A rope 8 m long makes 30° with the ground. The vertical height it reaches is", options: ["4√3 m", "4 m", "8 m", "2 m"], answer: "B", explanation: "Height = 8 sin 30° = 8 × 1/2 = 4 m." },
    { number: 13, kind: "Objective", prompt: "The same rope, 8 m long and 30° to the ground, reaches a horizontal distance of", options: ["4 m", "8√3 m", "4√3 m", "2√3 m"], answer: "C" },
    { number: 14, kind: "Objective", prompt: "A tree 9 m tall casts a shadow when the Sun's elevation is 30°. The shadow is", options: ["9 m", "3√3 m", "18 m", "9√3 m"], answer: "D" },
    { number: 15, kind: "Objective", prompt: "The angle of elevation from a point 8 m from the base of a building is 60°. The height of the top above the ground is", options: ["8 m", "8√3 m", "4√3 m", "16 m"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "A ladder 6 m long leans against a wall and makes an angle of 60° with the ground. Find (a) the height it reaches on the wall and (b) the distance of its foot from the wall, leaving surds in your answers.", answer: "(a) Height = 6 sin 60° = 6 × √3/2 = 3√3 m. (b) Distance = 6 cos 60° = 6 × 1/2 = 3 m." },
    { number: 17, kind: "Theory", prompt: "From a point 50 m from the foot of a tower, the angle of elevation of the top is 30°. Find the height of the tower, leaving your answer in the form a√3/3.", answer: "tan 30° = height ÷ 50, so height = 50 tan 30° = 50 × √3/3 = 50√3/3 m. (About 28.87 m.)" },
    { number: 18, kind: "Theory", prompt: "The top of a lighthouse is 40 m above the sea. An observer at the top sees a boat at an angle of depression of 45°. Find the distance of the boat from the foot of the lighthouse.", answer: "The horizontal distance d satisfies tan 45° = 40 ÷ d. Since tan 45° = 1, d = 40 m. The angle of elevation from the boat to the top is also 45°, by alternate angles." },
    { number: 19, kind: "Theory", prompt: "A kite is flown with 50 m of string, and the string makes 60° with the horizontal. Find the height of the kite above the ground (assume the string is held at ground level).", answer: "Height = 50 sin 60° = 50 × √3/2 = 25√3 ≈ 43.30 m." },
    { number: 20, kind: "Theory", prompt: "Explain why the angle of depression from the top of a cliff to a boat equals the angle of elevation from the boat to the top of the cliff.", answer: "The horizontal line at the top of the cliff and the horizontal line at the boat are parallel. The line of sight joins the two points, so it is a transversal. The angle of depression at the top and the angle of elevation at the boat are alternate angles, and alternate angles are equal." },
  ] as PracticeQuestion[],
};
