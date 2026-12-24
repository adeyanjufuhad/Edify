import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const phy2Week2: Lesson = {
  id: "ss1-second-physics-week-2",
  week: "Week 02",
  title: "Work, energy and power (Part 2): potential and kinetic energy",
  subtitle: "Calculate gravitational potential energy and kinetic energy, and use the conservation of mechanical energy to find speeds.",
  source: "Written by Edify for the SS1 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define gravitational potential energy and calculate it using PE = mgh.",
    "Define kinetic energy and calculate it using KE = ½mv².",
    "Explain how a body’s energy changes between potential and kinetic forms.",
    "State the principle of conservation of mechanical energy.",
    "Use conservation of energy to find the speed of a falling body.",
  ],
  sections: [
    {
      heading: "1. Potential energy",
      paragraphs: [
        "A body has gravitational potential energy because of its height above a reference level. The energy is stored and can be released when the body falls. The gravitational potential energy of a mass m raised to height h is PE = mgh. Taking g = 10 m/s², PE = 10mh.",
        "Example: a 3 kg stone is raised to a height of 8 m. Its potential energy is 3 × 10 × 8 = 240 J. The work done to lift the stone is equal to this gain in potential energy.",
      ],
    },
    {
      heading: "2. Kinetic energy",
      paragraphs: [
        "A moving body has kinetic energy. The kinetic energy of a body of mass m moving at speed v is KE = ½mv². Kinetic energy depends on the square of the speed, so doubling the speed makes the kinetic energy four times as large.",
        "Example: a car of mass 1000 kg moves at 20 m/s. Its kinetic energy is ½ × 1000 × 20² = ½ × 1000 × 400 = 200 000 J, or 200 kJ.",
      ],
    },
    {
      heading: "3. Energy changes during a fall",
      paragraphs: [
        "As a body falls, its height decreases, so its potential energy decreases. Its speed increases, so its kinetic energy increases. The energy is transferred from potential to kinetic energy. A stone thrown up does the reverse: kinetic energy changes into potential energy as it rises, and it stops rising at the highest point, where its speed is zero and all the energy is potential.",
        "A pendulum shows the same exchange. At the highest points of its swing, the bob is at its greatest height and its speed is zero, so the energy is all potential. At the lowest point, the bob is at its lowest height and its speed is greatest, so the energy is all kinetic.",
      ],
    },
    {
      heading: "4. Conservation of mechanical energy",
      paragraphs: [
        "Mechanical energy is the sum of potential and kinetic energy. If no energy is lost to friction or air resistance, the total mechanical energy of a body stays the same as it moves: PE + KE is constant. This is the principle of conservation of mechanical energy. Energy changes its form, but it is not created or destroyed.",
        "In real situations some energy is always transferred to heat and sound by friction and air resistance, so the energy of a moving body decreases. The principle applies when these losses are small or are ignored.",
      ],
    },
    {
      heading: "5. Finding a speed from conservation of energy",
      paragraphs: [
        "Example: a 2 kg ball is dropped from a height of 5 m, and air resistance is ignored. At the top its potential energy is mgh = 2 × 10 × 5 = 100 J and its kinetic energy is zero. Just before it hits the ground its height is zero, so all 100 J is kinetic energy: ½ × 2 × v² = 100, so v² = 100 and v = 10 m/s. The mass cancels out in this case: v = √(2gh) = √(2 × 10 × 5) = 10 m/s.",
      ],
      points: [
        "Potential energy: PE = mgh.",
        "Kinetic energy: KE = ½mv².",
        "Conservation: PE + KE is constant if friction is ignored.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Kinetic energy depends on the square of the speed. Doubling the speed makes the kinetic energy four times as large.",
    "At the highest point of a throw, the speed is zero, so the kinetic energy is zero.",
    "Potential energy depends on the height above a reference level, not on the path taken.",
    "Mechanical energy is conserved only if friction and air resistance are ignored.",
    "Take g = 10 m/s² in the calculations, as the other lessons do.",
    "v = √(2gh) for a body dropped from rest. The mass does not change the speed.",
  ],
  summary:
    "Gravitational potential energy is PE = mgh, and kinetic energy is KE = ½mv². A falling body changes potential energy into kinetic energy, and a body thrown up changes kinetic energy into potential energy. If friction and air resistance are ignored, the total mechanical energy is constant. This lets us find the speed of a falling body: ½mv² = mgh, so v = √(2gh).",
  quick: {
    intro: "Week 2 revision sheet. Two energies, one principle.",
    blocks: [
      {
        heading: "1. Formulas",
        points: [
          "PE = mgh (g = 10 m/s²).",
          "KE = ½mv².",
        ],
      },
      {
        heading: "2. Principle",
        points: [
          "PE + KE stays constant if friction is ignored.",
          "Falling: PE becomes KE. Thrown up: KE becomes PE.",
        ],
      },
      {
        heading: "3. Examples",
        points: [
          "3 kg at 8 m: PE = 240 J.",
          "2 kg dropped from 5 m: v = 10 m/s.",
        ],
        warning: "Doubling the speed multiplies the kinetic energy by four.",
      },
    ],
    likely: [
      { question: "Write the formula for gravitational potential energy.", answer: "PE = mgh." },
      { question: "Write the formula for kinetic energy.", answer: "KE = ½mv²." },
      { question: "Find the potential energy of a 3 kg stone at 8 m (g = 10 m/s²).", answer: "240 J." },
      { question: "Find the kinetic energy of a 4 kg body moving at 5 m/s.", answer: "50 J." },
      { question: "State the principle of conservation of mechanical energy.", answer: "If no energy is lost to friction or air resistance, PE + KE stays constant." },
      { question: "A 2 kg ball is dropped from 5 m. Find its speed just before it hits the ground.", answer: "10 m/s." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The gravitational potential energy of a 3 kg mass at a height of 10 m (g = 10 m/s²) is", options: ["300 J", "30 J", "3 J", "0.3 J"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The formula for kinetic energy is", options: ["mv", "½mv²", "mv²", "½mv"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "The kinetic energy of a 4 kg body moving at 5 m/s is", options: ["100 J", "50 J", "20 J", "10 J"], answer: "B", explanation: "½ × 4 × 5² = 50 J." },
    { number: 4, kind: "Objective", prompt: "Gravitational potential energy depends on", options: ["height and mass", "speed and mass", "velocity and time", "force and distance"], answer: "A" },
    { number: 5, kind: "Objective", prompt: "The energy stored in a stretched spring is", options: ["kinetic energy", "thermal energy", "potential energy", "chemical energy"], answer: "C" },
    { number: 6, kind: "Objective", prompt: "The principle of conservation of mechanical energy states that the total mechanical energy", options: ["is destroyed in a fall", "is created as a body moves", "is always doubled", "remains constant if friction is ignored"], answer: "D" },
    { number: 7, kind: "Objective", prompt: "At the highest point of a ball thrown vertically upwards, its kinetic energy is", options: ["maximum", "equal to its potential energy", "negative", "zero"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "A 2 kg ball is dropped from a height of 5 m (g = 10 m/s²). Its kinetic energy just before it hits the ground is", options: ["200 J", "100 J", "50 J", "10 J"], answer: "B" },
    { number: 9, kind: "Objective", prompt: "The speed of the ball in question 8 just before it hits the ground, ignoring air resistance, is", options: ["100 m/s", "25 m/s", "10 m/s", "5 m/s"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "If the speed of a body is doubled, its kinetic energy becomes", options: ["twice as large", "half as large", "the same", "four times as large"], answer: "D" },
    { number: 11, kind: "Objective", prompt: "Which of these is a form of potential energy?", options: ["the energy of water held behind a dam", "the energy of a moving car", "the energy of sound", "heat energy"], answer: "A" },
    { number: 12, kind: "Objective", prompt: "A 5 kg mass at rest 4 m above the ground has potential energy (g = 10 m/s²) of", options: ["20 J", "50 J", "200 J", "2000 J"], answer: "C" },
    { number: 13, kind: "Objective", prompt: "A body of mass 2 kg moves at 3 m/s. Its kinetic energy is", options: ["18 J", "9 J", "6 J", "3 J"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "A stone is thrown upwards. As it rises, its kinetic energy is changed into", options: ["heat", "sound", "electrical energy", "potential energy"], answer: "D" },
    { number: 15, kind: "Objective", prompt: "The gain in kinetic energy of a car that is pushed is equal to", options: ["its weight", "its mass", "the work done on it", "its power"], answer: "C" },
    { number: 16, kind: "Theory", prompt: "Define potential energy and kinetic energy. Give the formula for each and the SI unit.", answer: "Potential energy is the energy a body has because of its position or height; PE = mgh. Kinetic energy is the energy a body has because it is moving; KE = ½mv². Both are measured in joules (J)." },
    { number: 17, kind: "Theory", prompt: "A stone of mass 3 kg is lifted to a height of 8 m. Calculate its gain in potential energy (g = 10 m/s²).", answer: "PE = mgh = 3 × 10 × 8 = 240 J." },
    { number: 18, kind: "Theory", prompt: "A ball of mass 2 kg is dropped from a height of 5 m and air resistance is ignored. Using the conservation of energy, find its speed just before it hits the ground (g = 10 m/s²).", answer: "Potential energy at the top = 2 × 10 × 5 = 100 J. Kinetic energy at the bottom = 100 J. So ½ × 2 × v² = 100, v² = 100 and v = 10 m/s." },
    { number: 19, kind: "Theory", prompt: "A car of mass 1000 kg travels at 20 m/s. Calculate its kinetic energy.", answer: "KE = ½mv² = ½ × 1000 × 20² = 200 000 J (200 kJ)." },
    { number: 20, kind: "Theory", prompt: "A simple pendulum swings freely, ignoring air resistance. Describe how its energy changes between the highest and lowest points of its swing.", answer: "At the highest points of the swing the bob has its greatest height and zero speed, so its energy is all potential. As it swings down, potential energy changes to kinetic energy. At the lowest point the speed is greatest and the energy is all kinetic. As it rises on the other side, kinetic energy changes back to potential energy. The total mechanical energy stays constant." },
  ] as PracticeQuestion[],
};
