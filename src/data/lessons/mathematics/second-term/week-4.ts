import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const mat2Week4: Lesson = {
  id: "ss1-second-mathematics-week-4",
  week: "Week 04",
  title: "Riders: deductive proofs in geometry",
  subtitle: "Use the angle facts of parallel lines, polygons, congruent triangles, parallelograms and the intercept theorem to prove results.",
  source: "Written by Edify for the SS1 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Use the angle facts for parallel lines and the angle sum of a polygon.",
    "State the conditions for congruent triangles (SSS, SAS, ASA and RHS) and use them in a proof.",
    "Prove the basic properties of a parallelogram.",
    "Use the intercept theorem to find the length of a side in a triangle cut by a line parallel to one side.",
    "Write a deductive proof in clear steps, with a reason for each step.",
  ],
  sections: [
    {
      heading: "1. Angles with parallel lines and polygons",
      paragraphs: [
        "When a transversal crosses two parallel lines, alternate angles are equal, corresponding angles are equal, and co-interior angles (on the same side of the transversal, between the lines) add up to 180°.",
        "The sum of the interior angles of a polygon with n sides is (n − 2) × 180°. A hexagon has n = 6, so its angles add up to 4 × 180° = 720°. In a regular polygon all the interior angles are equal, so each one is (n − 2) × 180° ÷ n. A regular octagon has each interior angle 6 × 180° ÷ 8 = 135°.",
        "The exterior angles of any polygon, one at each vertex, add up to 360°. In a regular polygon each exterior angle is 360° ÷ n, and each interior angle is 180° minus the exterior angle. A regular pentagon has exterior angles of 360° ÷ 5 = 72°.",
      ],
      points: [
        "Co-interior angles: add to 180°.",
        "Interior angle sum: (n − 2) × 180°.",
        "Exterior angle sum: 360°.",
      ],
    },
    {
      heading: "2. Congruent triangles",
      paragraphs: [
        "Two triangles are congruent when they are identical in shape and size, so that one fits exactly on the other. There are four conditions that prove congruence: SSS (all three sides equal); SAS (two sides and the angle between them equal); ASA (two angles and the side between them equal); and RHS (for right-angled triangles: the hypotenuse and one other side equal). Two angles alone, or AAA, do not prove congruence, because the triangles can be different sizes.",
        "When two triangles are congruent, corresponding sides and angles are equal. A proof often states the congruence first and then concludes that the required sides or angles are equal.",
      ],
    },
    {
      heading: "3. Properties of a parallelogram",
      paragraphs: [
        "A parallelogram ABCD has AB ∥ DC and AD ∥ BC. Its properties, which can each be proved, are: opposite sides are equal; opposite angles are equal; consecutive angles add up to 180°; and the diagonals bisect each other.",
        "Proof that opposite sides are equal: join AC. In triangles ABC and CDA: AC is common; ∠BAC = ∠DCA (alternate angles, AB ∥ DC); ∠BCA = ∠DAC (alternate angles, BC ∥ AD). By ASA the triangles are congruent, so AB = CD and BC = DA.",
      ],
      diagram: "Draw a parallelogram ABCD with A bottom-left, B bottom-right to the right of A, C top-right and D top-left. Join the diagonal AC. Mark the two alternate-angle pairs at A and C with matching small arcs, and the common side AC.",
    },
    {
      heading: "4. The intercept theorem",
      paragraphs: [
        "If a straight line is drawn parallel to one side of a triangle, cutting the other two sides, it divides those two sides in the same ratio. In triangle ABC, if DE ∥ BC with D on AB and E on AC, then AD/DB = AE/EC, and also AD/AB = AE/AC.",
        "Example: AD = 3 cm, DB = 2 cm and AE = 4.5 cm. Then 3/2 = 4.5/EC, so EC = 4.5 × 2 ÷ 3 = 3 cm. Example: AB = 10 cm, AD = 4 cm and AC = 12 cm. Then AE/12 = 4/10, so AE = 4.8 cm.",
      ],
    },
    {
      heading: "5. Writing a deductive proof",
      paragraphs: [
        "Write the statement to be proved and draw a diagram. Mark the given information on the diagram. Then write each step with a reason: a given fact, a theorem or a congruence condition. Name the triangles in the order that matches the congruence (ABC and DEF must correspond vertex for vertex). Finish with the conclusion. A proof is complete when every step has a reason.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "AAA does not prove congruence. Two triangles can have the same angles and be different sizes.",
    "In SAS, the angle must be between the two sides. An angle outside the two sides does not count.",
    "Name the triangles in the order of their corresponding vertices, otherwise the congruence is wrong.",
    "The sum of the angles of a polygon is (n − 2) × 180°, not n × 180°.",
    "In the intercept theorem, AD/DB = AE/EC: each ratio compares the two parts of one side.",
    "A proof is not complete until every step has a reason.",
  ],
  summary:
    "Riders are deductive proofs that use accepted facts, one step at a time. The angles made by parallel lines, the angle sum of polygons, the four congruence conditions (SSS, SAS, ASA and RHS) and the properties of parallelograms are the tools. The intercept theorem divides the sides of a triangle in the same ratio when a line is drawn parallel to one side. Every step of a proof must have a reason.",
  quick: {
    intro: "Week 4 revision sheet. The tools and the reasons.",
    blocks: [
      {
        heading: "1. Angle facts",
        points: [
          "Alternate and corresponding angles: equal (parallel lines).",
          "Co-interior angles: add to 180°.",
          "Polygon: interior sum (n − 2) × 180°; exterior sum 360°.",
        ],
      },
      {
        heading: "2. Congruence",
        points: [
          "SSS, SAS (angle between), ASA (side between), RHS (right angle).",
          "AAA does not prove congruence.",
        ],
      },
      {
        heading: "3. Parallelogram and intercept",
        points: [
          "Opposite sides and angles equal; diagonals bisect each other.",
          "AD/DB = AE/EC when DE ∥ BC.",
        ],
        warning: "Name triangles in corresponding order.",
      },
    ],
    likely: [
      { question: "What is the sum of the interior angles of a hexagon?", answer: "720°." },
      { question: "Find each interior angle of a regular octagon.", answer: "135°." },
      { question: "Name the four congruence conditions for triangles.", answer: "SSS, SAS, ASA and RHS." },
      { question: "Do two equal angles and an equal side always make triangles congruent?", answer: "Only if the side is between the two angles (ASA)." },
      { question: "What do the diagonals of a parallelogram do?", answer: "They bisect each other." },
      { question: "AD = 3 cm, DB = 2 cm and AE = 4.5 cm. Find EC.", answer: "3 cm." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The sum of the interior angles of a hexagon is", options: ["540°", "720°", "900°", "1080°"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "Each interior angle of a regular octagon is", options: ["120°", "135°", "140°", "150°"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "Each exterior angle of a regular pentagon is", options: ["60°", "72°", "90°", "108°"], answer: "B" },
    { number: 4, kind: "Objective", prompt: "Co-interior angles between two parallel lines add up to", options: ["90°", "180°", "270°", "360°"], answer: "B" },
    { number: 5, kind: "Objective", prompt: "Which condition does NOT prove two triangles congruent?", options: ["SSS", "SAS", "ASA", "AAA"], answer: "D" },
    { number: 6, kind: "Objective", prompt: "The condition RHS applies to", options: ["any two triangles", "right-angled triangles", "isosceles triangles", "equilateral triangles"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Which property is true of every parallelogram?", options: ["Its diagonals are always equal.", "Its diagonals bisect each other.", "All its sides are equal.", "Its opposite angles add to 90°."], answer: "B" },
    { number: 8, kind: "Objective", prompt: "In parallelogram ABCD, ∠A = 70°. The angle ∠C is", options: ["70°", "90°", "110°", "140°"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "In parallelogram ABCD, ∠A = 70°. The angle ∠B is", options: ["70°", "90°", "110°", "290°"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "In triangle ABC, DE ∥ BC, AD = 3 cm, DB = 2 cm and AE = 4.5 cm. The length EC is", options: ["2 cm", "3 cm", "4.5 cm", "6.75 cm"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "In triangle ABC, DE ∥ BC, AB = 10 cm, AD = 4 cm and AC = 12 cm. The length AE is", options: ["4.8 cm", "5 cm", "6 cm", "7.5 cm"], answer: "A" },
    { number: 12, kind: "Objective", prompt: "In the parallelogram proof, triangles ABC and CDA are congruent by", options: ["SAS", "SSS", "ASA", "RHS"], answer: "B" },
    { number: 13, kind: "Objective", prompt: "Each exterior angle of a regular polygon is 40°. The number of sides is", options: ["8", "9", "10", "12"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "The sum of the exterior angles of any polygon is", options: ["180°", "360°", "(n − 2) × 180°", "540°"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "Each interior angle of a regular decagon is", options: ["108°", "128°", "144°", "150°"], answer: "C" },
    { number: 16, kind: "Theory", prompt: "Prove that the base angles of an isosceles triangle are equal. (Triangle ABC with AB = AC; let the bisector of angle A meet BC at D.)", answer: "In triangles ABD and ACD: AB = AC (given); AD is common; ∠BAD = ∠CAD (AD bisects angle A). By SAS the triangles are congruent. So ∠ABD = ∠ACD, which are the base angles ∠B and ∠C." },
    { number: 17, kind: "Theory", prompt: "Prove that the diagonals of a parallelogram ABCD bisect each other, where the diagonals meet at O.", answer: "In triangles AOB and COD: AB = CD (opposite sides of a parallelogram); ∠OAB = ∠OCD (alternate angles, AB ∥ DC); ∠OBA = ∠ODC (alternate angles, AB ∥ DC). By ASA the triangles are congruent, so AO = CO and BO = DO. O is the midpoint of both diagonals." },
    { number: 18, kind: "Theory", prompt: "Find the sum of the interior angles of a hexagon and the interior angle of a regular hexagon. Find also the number of sides of a regular polygon whose interior angle is 150°.", answer: "Sum = (6 − 2) × 180° = 720°. Each interior angle = 720° ÷ 6 = 120°. For 150°, the exterior angle is 30°, and 360° ÷ 30° = 12, so the polygon has 12 sides." },
    { number: 19, kind: "Theory", prompt: "In triangle ABC, DE ∥ BC, with D on AB and E on AC. AD = 4 cm, DB = 6 cm and AE = 5 cm. Find EC, showing the ratio you use.", answer: "AD/DB = AE/EC, so 4/6 = 5/EC. Then EC = 5 × 6 ÷ 4 = 7.5 cm." },
    { number: 20, kind: "Theory", prompt: "In triangle PQR, PQ = PR. M is the midpoint of QR. Prove that PM is perpendicular to QR.", answer: "In triangles PQM and PRM: PQ = PR (given); QM = RM (M is the midpoint); PM is common. By SSS the triangles are congruent, so ∠PMQ = ∠PMR. These two angles lie on the straight line QR and add up to 180°, so each is 90°. Therefore PM ⊥ QR." },
  ] as PracticeQuestion[],
};
