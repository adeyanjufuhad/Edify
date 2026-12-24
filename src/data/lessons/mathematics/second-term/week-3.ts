import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const mat2Week3: Lesson = {
  id: "ss1-second-mathematics-week-3",
  week: "Week 03",
  title: "Proofs of some basic theorems",
  subtitle: "Prove that the angles of a triangle add up to 180° and that an exterior angle equals the sum of the two opposite interior angles, then use both in problems.",
  source: "Written by Edify for the SS1 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "State the facts about angles that a proof may use: angles on a straight line, vertically opposite angles and the angles made by a transversal with parallel lines.",
    "Prove that the sum of the angles of a triangle is 180°.",
    "Prove that an exterior angle of a triangle equals the sum of the two interior opposite angles.",
    "Use these results to find unknown angles, including in isosceles triangles.",
    "Set out a proof in clear steps, giving a reason for each step.",
  ],
  sections: [
    {
      heading: "1. What a proof is",
      paragraphs: [
        "A proof shows that a statement is true for every case, not just for the example in a drawing. A geometric proof starts from facts that are already accepted and builds, one step at a time, to the result. Each step must have a reason: a known fact, or a step already shown. Measuring angles with a protractor can suggest a result, but it does not prove it.",
        "The facts used in this week are: angles on a straight line add up to 180°; vertically opposite angles are equal; when a line crosses two parallel lines, alternate angles are equal and corresponding angles are equal.",
      ],
    },
    {
      heading: "2. The angles of a triangle add up to 180°",
      paragraphs: [
        "Theorem: in any triangle ABC, ∠A + ∠B + ∠C = 180°.",
        "Proof: draw the line XCY through C, parallel to AB, so that X is on the side of A and Y is on the side of B. (1) ∠XCA = ∠A, because they are alternate angles between the parallel lines XY and AB, cut by the transversal AC. (2) ∠YCB = ∠B, because they are alternate angles cut by the transversal BC. (3) ∠XCA + ∠ACB + ∠BCY = 180°, because they lie on the straight line XY. (4) Substitute (1) and (2): ∠A + ∠C + ∠B = 180°. This is the result.",
        "Example: a triangle has angles 40° and 65°. The third angle is 180° − (40° + 65°) = 180° − 105° = 75°.",
      ],
      diagram: "Draw triangle ABC with AB along the bottom. Through C, draw a straight line XY parallel to AB, with X on the left and Y on the right. Mark the three angles at C: the angle between CX and CA equal to A (labelled 1), the angle at C in the triangle (labelled 2), and the angle between CB and CY equal to B (labelled 3). Mark the arrows showing the parallel lines.",
    },
    {
      heading: "3. The exterior angle theorem",
      paragraphs: [
        "An exterior angle of a triangle is the angle between one side and a side produced (extended) beyond the vertex. Theorem: the exterior angle at C equals ∠A + ∠B.",
        "Proof: let BC be produced beyond C to D. The exterior angle is ∠ACD. Since ∠ACB and ∠ACD lie on the straight line BD, ∠ACD = 180° − ∠ACB. From Section 2, ∠ACB = 180° − ∠A − ∠B. So ∠ACD = 180° − (180° − ∠A − ∠B) = ∠A + ∠B.",
        "Example: in triangle ABC, ∠A = 50° and ∠B = 70°. The exterior angle at C is 50° + 70° = 120°. Check: the interior angle at C is 180° − 120° = 60°, and 50° + 70° + 60° = 180°.",
      ],
      points: [
        "Angle sum of a triangle: ∠A + ∠B + ∠C = 180°.",
        "Exterior angle = sum of the two interior opposite angles.",
        "Exterior angle + interior adjacent angle = 180°.",
      ],
    },
    {
      heading: "4. Using the results in problems",
      paragraphs: [
        "Isosceles triangle: the two base angles are equal. If the apex angle is 40°, each base angle is (180° − 40°) ÷ 2 = 70°. If each base angle is 35°, the apex angle is 180° − 70° = 110°.",
        "Right-angled triangle: if one angle is 90°, the other two add up to 90°. If one of them is 37°, the third is 53°.",
        "Exterior angle: if the two interior opposite angles of a triangle are 45° and 55°, the exterior angle is 100°, and the interior angle next to it is 80°.",
      ],
    },
    {
      heading: "5. Setting out a proof",
      paragraphs: [
        "Write the statement to be proved first, then draw a clear diagram and add any construction lines. Write each step on its own line with a reason in brackets, such as ‘alternate angles’, ‘angles on a straight line’ or ‘substitution’. End with the words ‘as required’, or with the sentence that states the result. A proof that is set out in this way earns marks even if the final line is hard to see.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The angle sum of a triangle is 180°, and it is always 180°, whatever the shape of the triangle.",
    "The construction line through C must be parallel to AB. Without it, the proof has no alternate angles.",
    "An exterior angle is the angle outside the triangle, between a side and a side produced. It is not the angle at the vertex.",
    "The exterior angle is larger than either interior opposite angle, and it equals their sum.",
    "In an isosceles triangle, the two equal angles are the base angles, opposite the equal sides.",
    "A measurement from a drawing is not a proof. A proof uses reasons.",
  ],
  summary:
    "Proofs use facts that are already accepted, one step at a time, with a reason for each step. The angles of a triangle add up to 180°: draw a line through a vertex parallel to the opposite side, and use alternate angles and angles on a straight line. An exterior angle of a triangle equals the sum of the two interior opposite angles, because it is supplementary to the adjacent interior angle, which is 180° minus the other two angles. These results find unknown angles in triangles, including isosceles and right-angled triangles.",
  quick: {
    intro: "Week 3 revision sheet. Two theorems and the reasons for each step.",
    blocks: [
      {
        heading: "1. Facts a proof may use",
        points: [
          "Angles on a straight line: 180°.",
          "Vertically opposite angles: equal.",
          "Parallel lines: alternate angles equal; corresponding angles equal.",
        ],
      },
      {
        heading: "2. Two theorems",
        points: [
          "Angles of a triangle: ∠A + ∠B + ∠C = 180°.",
          "Exterior angle = ∠A + ∠B (the two interior opposite angles).",
        ],
        memory: "Draw a line through a vertex, parallel to the opposite side.",
      },
      {
        heading: "3. Problems",
        points: [
          "Isosceles: base angles equal; base angle = (180° − apex) ÷ 2.",
          "Right-angled: the two other angles add up to 90°.",
        ],
        warning: "A proof needs reasons, not measurements.",
      },
    ],
    likely: [
      { question: "What is the sum of the angles of a triangle?", answer: "180°." },
      { question: "What is the exterior angle of a triangle whose opposite angles are 50° and 70°?", answer: "120°." },
      { question: "A triangle has angles 40° and 65°. Find the third angle.", answer: "75°." },
      { question: "In an isosceles triangle, the apex angle is 40°. Find each base angle.", answer: "70°." },
      { question: "Which line is drawn through the vertex in the proof of the angle sum?", answer: "A line parallel to the opposite side." },
      { question: "State the reason for the step ∠XCA = ∠A in the proof.", answer: "Alternate angles (parallel lines)." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The sum of the angles of a triangle is", options: ["90°", "180°", "270°", "360°"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "In a triangle, two angles are 40° and 65°. The third angle is", options: ["105°", "85°", "75°", "65°"], answer: "C" },
    { number: 3, kind: "Objective", prompt: "In triangle ABC, ∠A = 50° and ∠B = 70°. The exterior angle at C is", options: ["60°", "120°", "130°", "180°"], answer: "B" },
    { number: 4, kind: "Objective", prompt: "An exterior angle of a triangle is equal to", options: ["the sum of the three interior angles", "the difference between two interior angles", "180° minus the sum of the three angles", "the sum of the two interior opposite angles"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "The apex angle of an isosceles triangle is 40°. Each base angle is", options: ["140°", "100°", "70°", "40°"], answer: "C" },
    { number: 6, kind: "Objective", prompt: "In a right-angled triangle, one angle is 37°. The other acute angle is", options: ["143°", "90°", "63°", "53°"], answer: "D" },
    { number: 7, kind: "Objective", prompt: "The angles on a straight line add up to", options: ["360°", "270°", "180°", "90°"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "In the proof of the angle sum theorem, the line through C is drawn", options: ["perpendicular to AB", "through A", "through the midpoint of AB", "parallel to AB"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "In an isosceles triangle with base angles of 35°, the apex angle is", options: ["145°", "110°", "70°", "35°"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "Two interior opposite angles of a triangle are 45° and 55°. The exterior angle is", options: ["135°", "125°", "100°", "80°"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "Which pair of angles is equal when a transversal crosses two parallel lines?", options: ["Co-interior angles", "Angles on a straight line", "Interior angles of a triangle", "Alternate angles"], answer: "D" },
    { number: 12, kind: "Objective", prompt: "An exterior angle of 100° is adjacent to an interior angle. The interior angle is", options: ["80°", "100°", "180°", "260°"], answer: "A" },
    { number: 13, kind: "Objective", prompt: "A triangle has angles of 2x, 3x and 4x. The value of x is", options: ["10°", "20°", "30°", "40°"], answer: "B", explanation: "9x = 180°, so x = 20°." },
    { number: 14, kind: "Objective", prompt: "Which statement is a proof rather than a measurement?", options: ["The angles measure 60° each.", "The triangle looks equilateral.", "The angles of a triangle add up to 180° because of alternate angles.", "The angles are close to 60°."], answer: "C" },
    { number: 15, kind: "Objective", prompt: "The exterior angle of a triangle is 120°. One of the two interior opposite angles is 50°. The other is", options: ["60°", "70°", "130°", "170°"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "Prove that the angles of a triangle add up to 180°. Draw a diagram and give a reason for each step.", answer: "Draw triangle ABC. Through C draw XCY parallel to AB. ∠XCA = ∠A (alternate angles). ∠YCB = ∠B (alternate angles). ∠XCA + ∠ACB + ∠BCY = 180° (angles on a straight line). So ∠A + ∠C + ∠B = 180°." },
    { number: 17, kind: "Theory", prompt: "Prove that an exterior angle of a triangle is equal to the sum of the two interior opposite angles.", answer: "Let BC be produced to D. ∠ACD + ∠ACB = 180° (angles on a straight line). ∠A + ∠B + ∠ACB = 180° (angle sum of a triangle). Subtract: ∠ACD = ∠A + ∠B." },
    { number: 18, kind: "Theory", prompt: "In triangle PQR, PQ = PR and ∠P = 36°. Find ∠Q and ∠R, giving a reason for each step.", answer: "PQ = PR, so the triangle is isosceles and ∠Q = ∠R (base angles). ∠Q + ∠R = 180° − 36° = 144° (angle sum). So ∠Q = ∠R = 72° (equal angles share the total)." },
    { number: 19, kind: "Theory", prompt: "In triangle ABC, the exterior angle at C is 115°. ∠A is 3 times ∠B. Find each angle of the triangle.", answer: "∠A + ∠B = 115° (exterior angle theorem). Let ∠B = x, so ∠A = 3x and 4x = 115°, giving x = 28.75°. So ∠B = 28.75°, ∠A = 86.25°, and ∠C = 180° − 115° = 65°. Check: 86.25 + 28.75 + 65 = 180." },
    { number: 20, kind: "Theory", prompt: "A student says that the exterior angle of a triangle is always the largest angle of the triangle. Is the statement true? Give a reason and an example.", answer: "No. The exterior angle is always larger than each of its two interior opposite angles, but it is not necessarily the largest angle of the triangle. For example, a triangle with angles 20°, 30° and 130° has an exterior angle of 50° at the 130° vertex (180° − 130° = 50°), and 50° is smaller than 130°." },
  ] as PracticeQuestion[],
};
