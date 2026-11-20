import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const fm2Week7: Lesson = {
  id: "ss1-second-further-mathematics-week-7",
  week: "Week 07",
  title: "Vectors in two dimensions",
  subtitle: "Tell scalars from vectors, write vectors as columns and in i, j form, add, subtract and scale them, and find their magnitude, direction and unit vectors.",
  source: "Written by Edify for the SS1 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Distinguish scalars from vectors and give examples of each.",
    "Represent vectors as directed line segments, column vectors and in i, j form.",
    "Add, subtract and multiply vectors by scalars.",
    "Find the magnitude, direction and unit vector of a vector.",
    "Use position vectors to find the vector between two points.",
  ],
  sections: [
    {
      heading: "1. Scalars and vectors",
      paragraphs: [
        "A scalar has size (magnitude) only: mass, time, distance, speed, temperature, energy. A vector has both magnitude and direction: displacement, velocity, acceleration, force, momentum. ‘Five kilometres’ is a distance; ‘five kilometres due north’ is a displacement.",
        "A vector is drawn as an arrow (a directed line segment) and written as AB with an arrow over it, as a bold letter a, as a column vector with x above y, or as xi + yj, where i and j are vectors of length 1 along the x- and y-axes. In this lesson (3, 4) means the column vector with x-component 3 and y-component 4.",
        "The zero vector has magnitude 0. The negative of a has the same magnitude but the opposite direction: −(−3, 7) = (3, −7). Two vectors are equal when they have the same magnitude and direction, so their components match: if (x, 3) = (5, y), then x = 5 and y = 3.",
      ],
    },
    {
      heading: "2. Adding, subtracting and scaling",
      paragraphs: [
        "Add or subtract the matching components: (2, 3) + (4, −1) = (6, 2) and (5, 2) − (1, 4) = (4, −2). Multiplying by a scalar k multiplies each component by k: 3(2, −1) = (6, −3). If k is negative, the direction reverses.",
        "In i, j form: if a = 2i − 3j and b = −i + 4j, then a + b = i + j and 3a − 2b = 6i − 9j + 2i − 8j = 8i − 17j.",
      ],
    },
    {
      heading: "3. Magnitude, direction and unit vectors",
      paragraphs: [
        "The magnitude of (x, y) is |(x, y)| = √(x² + y²), by Pythagoras. |3i + 4j| = 5 and |(−6, 8)| = 10. The direction is the angle θ the vector makes with the positive x-axis, where tan θ = y/x (check which quadrant the vector is in). For 4i + 4√3 j, the magnitude is √(16 + 48) = 8 and tan θ = √3, so θ = 60°.",
        "A unit vector has magnitude 1. The unit vector in the direction of a is a ÷ |a|: for 3i + 4j it is (3i + 4j)/5, and for 5i − 12j it is (5i − 12j)/13.",
      ],
      points: ["|xi + yj| = √(x² + y²)", "tan θ = y/x", "Unit vector = a/|a|"],
    },
    {
      heading: "4. Position vectors",
      paragraphs: [
        "The position vector of a point A is OA, the vector from the origin to A. If OA = (1, 2) and OB = (4, 6), then AB = OB − OA = (3, 4), and |AB| = 5. For A(2, 1) and B(5, 5), AB = 3i + 4j and the midpoint of AB has position vector ½(OA + OB) = (3.5, 3).",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Speed and distance are scalars; velocity and displacement are vectors.",
    "AB = OB − OA: end minus start, not start minus end.",
    "|a| is always positive or zero; a negative magnitude is impossible.",
    "To find a unit vector, divide every component by the magnitude.",
    "When finding the direction, check the quadrant: tan θ alone does not tell (1, 1) from (−1, −1).",
    "Equal vectors have equal components; compare x with x and y with y.",
  ],
  summary:
    "Scalars have magnitude only; vectors have magnitude and direction and are written as arrows, column vectors or xi + yj. Vectors add, subtract and scale component by component, the negative reverses the direction, and the zero vector has no length. The magnitude of (x, y) is √(x² + y²), its direction satisfies tan θ = y/x, and the unit vector is a/|a|. The vector from A to B is OB − OA.",
  quick: {
    intro: "Week 7 revision sheet. Components do all the work.",
    blocks: [
      {
        heading: "1. Basics",
        points: [
          "Scalars: mass, time, speed, distance. Vectors: velocity, force, displacement.",
          "(2, 3) + (4, −1) = (6, 2); 3(2, −1) = (6, −3).",
        ],
      },
      {
        heading: "2. Size and direction",
        points: [
          "|3i + 4j| = 5; |(−6, 8)| = 10.",
          "tan θ = y/x: 4i + 4√3 j makes 60°.",
          "Unit vector of 5i − 12j: (5i − 12j)/13.",
        ],
      },
      {
        heading: "3. Position vectors",
        points: ["AB = OB − OA.", "OA = (1, 2), OB = (4, 6): AB = (3, 4)."],
        memory: "End minus start.",
      },
    ],
    likely: [
      { question: "Is speed a scalar or a vector?", answer: "A scalar." },
      { question: "Find |3i + 4j|.", answer: "5." },
      { question: "a = (2, 3), b = (4, −1). Find a + b.", answer: "(6, 2)." },
      { question: "Find the unit vector in the direction of 3i + 4j.", answer: "(3i + 4j)/5." },
      { question: "OA = (1, 2) and OB = (4, 6). Find AB.", answer: "(3, 4)." },
      { question: "Find the angle 4i + 4√3 j makes with the x-axis.", answer: "60°." },
      { question: "If |(k, 2)| = √13, find k.", answer: "k = 3 or −3." },
      { question: "a = 2i − 3j, b = −i + 4j. Find 3a − 2b.", answer: "8i − 17j." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which of these is a vector quantity?", options: ["velocity", "speed", "mass", "time"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Find |3i + 4j|.", options: ["7", "5", "25", "1"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "If a = (2, 3) and b = (4, −1), find a + b.", options: ["(2, 4)", "(8, −3)", "(6, 2)", "(−2, 4)"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "If a = (2, −1), find 3a.", options: ["(5, 2)", "(6, −1)", "(2, −3)", "(6, −3)"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Find the unit vector in the direction of 3i + 4j.", options: ["(3i + 4j)/5", "(3i + 4j)/7", "3i + 4j", "(3i + 4j)/25"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "If a = (5, 2) and b = (1, 4), find a − b.", options: ["(6, 6)", "(4, −2)", "(−4, 2)", "(4, 2)"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "What is the negative of the vector (−3, 7)?", options: ["(−3, −7)", "(3, 7)", "(3, −7)", "(7, −3)"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Which of these is a scalar quantity?", options: ["displacement", "force", "acceleration", "distance"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Find the magnitude of the vector (−6, 8).", options: ["10", "14", "2", "100"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "The position vectors of A and B are (1, 2) and (4, 6). Find AB.", options: ["(5, 8)", "(3, 4)", "(−3, −4)", "(4, 3)"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "If (x, 3) = (5, y), find x + y.", options: ["2", "15", "8", "3"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "What angle does the vector i + j make with the positive x-axis?", options: ["30°", "60°", "90°", "45°"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "If a = (1, −2) and b = (3, 5), find 2a + b.", options: ["(5, 1)", "(4, 3)", "(5, −9)", "(2, 1)"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "What is the magnitude of the zero vector?", options: ["1", "0", "undefined", "−1"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Explain the difference between a scalar and a vector, giving three examples of each.", answer: "A scalar has magnitude only, such as mass, time and speed (also distance, temperature, energy). A vector has both magnitude and direction, such as displacement, velocity and force (also acceleration, momentum)." },
    { number: 16, kind: "Theory", prompt: "a = 2i − 3j and b = −i + 4j. Find (a) a + b, (b) 3a − 2b and (c) |a − b|.", answer: "(a) i + j. (b) 6i − 9j + 2i − 8j = 8i − 17j. (c) a − b = 3i − 7j, so |a − b| = √(9 + 49) = √58." },
    { number: 17, kind: "Theory", prompt: "Find the unit vector in the direction of 5i − 12j.", answer: "|5i − 12j| = √(25 + 144) = 13, so the unit vector is (5i − 12j)/13 = (5/13)i − (12/13)j." },
    { number: 18, kind: "Theory", prompt: "A is (2, 1) and B is (5, 5). Find AB, |AB| and the position vector of the midpoint of AB.", answer: "AB = OB − OA = (3, 4), or 3i + 4j. |AB| = 5. Midpoint: ½(OA + OB) = ½(7, 6) = (3.5, 3)." },
    { number: 19, kind: "Theory", prompt: "Find the magnitude of 4i + 4√3 j and the angle it makes with the positive x-axis.", answer: "Magnitude = √(16 + 48) = √64 = 8. tan θ = 4√3/4 = √3, and both components are positive, so θ = 60°." },
    { number: 20, kind: "Theory", prompt: "If p = (k, 2) and |p| = √13, find the possible values of k.", answer: "k² + 4 = 13, so k² = 9 and k = 3 or k = −3." },
  ] as PracticeQuestion[],
};
