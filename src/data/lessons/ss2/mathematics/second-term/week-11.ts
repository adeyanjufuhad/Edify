import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondMathematicsWeek11: Lesson = {
  id: "ss2-second-mathematics-week-11",
  week: "Week 11",
  title: "Angle properties of circles and cyclic quadrilaterals",
  subtitle: "Use the angle at the centre, angles in the same segment, angles in a semicircle, and the opposite angles of a cyclic quadrilateral.",
  source: "Written by Edify for the SS2 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the meaning of centre, arc, chord and segment, and identify the arc an angle is subtended by.",
    "Prove and use the fact that the angle an arc subtends at the centre is twice the angle it subtends at the circumference.",
    "Use the facts that angles in the same segment are equal and that an angle in a semicircle is a right angle.",
    "Use the fact that opposite angles of a cyclic quadrilateral are supplementary, and that an exterior angle equals the interior opposite angle.",
    "Solve problems that combine these circle theorems with the angle sum of a triangle or quadrilateral.",
  ],
  sections: [
    {
      heading: "1. The centre, arcs and the angle at the centre",
      paragraphs: [
        "The centre is the point inside the circle that is the same distance from every point on the circumference. An arc is a part of the circumference. A minor arc is the shorter one, and a major arc is the longer one. An angle subtended by an arc is the angle formed at a point by the two ends of the arc.",
        "The angle at the centre subtended by an arc is twice the angle subtended by the same arc at any point on the circumference. Example: the arc AB subtends an angle of 130° at the centre O. So an angle APB at a point P on the other arc is 65°. Check: 2 × 65° = 130°.",
      ],
      points: [
        "Angle at the centre = 2 × angle at the circumference, for the same arc.",
        "Use the same arc, and the points must be on the same side of the arc.",
      ],
    },
    {
      heading: "2. Angles in the same segment and in a semicircle",
      paragraphs: [
        "Angles subtended by the same arc at points on the same side of it are equal. These points lie in the same segment. Example: angle APB = 40°. If Q is another point on the same arc as P, then angle AQB = 40°. Check: a point on the other arc would give 180° − 40° = 140°, which is a different result, so the position matters.",
        "A diameter divides the circle into two semicircles. Any angle subtended by a diameter at a point on the circle is 90°. Example: in triangle ABC, AB is a diameter and C is on the circle. If angle CAB = 35°, then angle ACB = 90°, and angle ABC = 180° − 90° − 35° = 55°. Check: 35° + 55° + 90° = 180°.",
      ],
      points: [
        "Angles in the same segment are equal.",
        "Angle in a semicircle = 90°.",
      ],
    },
    {
      heading: "3. Cyclic quadrilaterals",
      paragraphs: [
        "A cyclic quadrilateral has all four vertices on a circle. Its opposite angles add to 180°, so they are supplementary. Example: in cyclic quadrilateral ABCD, angle A = 85°. Then angle C = 180° − 85° = 95°. Check: 85° + 95° = 180°.",
        "An exterior angle is formed when one side is extended. For a cyclic quadrilateral, the exterior angle equals the interior opposite angle. Example: angle ABC = 75°. Let the side DA be extended beyond D to E. Then angle ADC = 180° − 75° = 105°, so the exterior angle CDE = 180° − 105° = 75°. Check: the exterior angle CDE equals angle ABC, which is the interior opposite angle.",
      ],
      table: {
        caption: "Angle facts for circles",
        head: ["Situation", "Result", "Example"],
        rows: [
          ["Angle at centre and at circumference", "Centre angle is twice the circumference angle", "130° and 65°"],
          ["Angles in the same segment", "Equal", "40° and 40°"],
          ["Angle in a semicircle", "90°", "90°"],
          ["Opposite angles of a cyclic quadrilateral", "Add to 180°", "85° and 95°"],
        ],
      },
    },
    {
      heading: "4. Solving problems that combine the facts",
      paragraphs: [
        "Example: the vertices P, Q, R and S of a cyclic quadrilateral satisfy angle P = (3x + 10)° and angle R = (x + 30)°. Opposite angles add to 180°, so 3x + 10 + x + 30 = 180. Then 4x = 140, and x = 35. Check: angle P = 3(35) + 10 = 115°, angle R = 35 + 30 = 65°, and 115 + 65 = 180.",
        "Example: O is the centre of a circle, and A and B are points on the circle with angle OAB = 25°. Triangle OAB is isosceles, so angle OBA = 25° too, and angle AOB = 180° − 25° − 25° = 130°. Check: 25° + 25° + 130° = 180°.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The angle at the centre is twice the angle at the circumference for the same arc.",
    "Angles in the same segment are equal; points on the opposite arc give a supplementary angle.",
    "The angle in a semicircle is always 90°.",
    "Opposite angles of a cyclic quadrilateral add to 180°, not 360°.",
    "An exterior angle of a cyclic quadrilateral equals the interior opposite angle.",
    "The two radii of a circle make an isosceles triangle with the chord.",
  ],
  summary:
    "The angle at the centre is twice the angle at the circumference for the same arc. Angles in the same segment are equal, and an angle in a semicircle is 90°. The opposite angles of a cyclic quadrilateral add to 180°, and an exterior angle equals the interior opposite angle. Combine these facts with the angle sum of a triangle, and remember that radii form isosceles triangles.",
  quick: {
    intro: "Week 11 revision sheet. Angle properties of circles.",
    blocks: [
      {
        heading: "1. Centre and circumference",
        points: [
          "Angle at the centre = 2 × angle at the circumference, same arc.",
          "Two radii make an isosceles triangle.",
        ],
      },
      {
        heading: "2. Segments and semicircles",
        points: [
          "Angles in the same segment are equal.",
          "Angle in a semicircle = 90°.",
        ],
        warning: "Points on the opposite arc give a supplementary angle, not an equal one.",
      },
      {
        heading: "3. Cyclic quadrilaterals",
        points: [
          "Opposite angles add to 180°.",
          "Exterior angle = interior opposite angle.",
        ],
      },
    ],
    likely: [
      { question: "The angle at the centre is 130°. What is the angle at the circumference on the same arc?", answer: "65°" },
      { question: "What is the angle in a semicircle?", answer: "90°" },
      { question: "In a cyclic quadrilateral, one angle is 85°. What is the opposite angle?", answer: "95°" },
      { question: "What do opposite angles of a cyclic quadrilateral add to?", answer: "180°" },
      { question: "Angle APB is 40°. What is the angle AQB, where Q is on the same arc as P?", answer: "40°" },
      { question: "Angle OAB is 25° in a circle with centre O. What is angle AOB?", answer: "130°" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The minor arc AB of a circle subtends an angle of 130° at the centre O. What angle does it subtend at a point P on the major arc?", options: ["130°", "65°", "50°", "32.5°"], answer: "B", explanation: "The angle at the centre is twice the angle at the circumference for the same arc. So the angle at P is 130° ÷ 2 = 65°. Check: 2 × 65° = 130°." },
    { number: 2, kind: "Objective", prompt: "Points P and Q lie on a circle, on the same side of the chord AB, and angle APB = 40°. What is angle AQB?", options: ["40°", "50°", "140°", "20°"], answer: "A", explanation: "Angles subtended by the same arc at points on the same side of it are equal, so angle AQB = 40°. Check: a point on the opposite arc would give 180° − 40° = 140°, which is not the answer here." },
    { number: 3, kind: "Objective", prompt: "What is the size of the angle in a semicircle?", options: ["90°", "45°", "180°", "60°"], answer: "A", explanation: "A diameter subtends a right angle at any point on the circumference, so the angle in a semicircle is 90°. Check: in triangle ABC with AB a diameter and angle CAB = 35°, angle ACB is 90°, since 35° + 55° + 90° = 180°." },
    { number: 4, kind: "Objective", prompt: "AB is a diameter of a circle and C is a point on the circle. Angle CAB = 35°. What is angle ABC?", options: ["145°", "55°", "35°", "65°"], answer: "B", explanation: "Angle ACB = 90° (angle in a semicircle), so angle ABC = 180° − 90° − 35° = 55°. Check: 35° + 55° + 90° = 180°." },
    { number: 5, kind: "Objective", prompt: "ABCD is a cyclic quadrilateral with angle A = 85°. What is angle C?", options: ["85°", "105°", "95°", "110°"], answer: "C", explanation: "The opposite angles of a cyclic quadrilateral are supplementary, so angle C = 180° − 85° = 95°. Check: 85° + 95° = 180°." },
    { number: 6, kind: "Objective", prompt: "What is the relationship between opposite angles of a cyclic quadrilateral?", options: ["equal", "supplementary", "complementary", "always equal to 90° each"], answer: "B", explanation: "Opposite angles of a cyclic quadrilateral add to 180°, which means they are supplementary. Check: a rectangle is cyclic, and its opposite angles are 90° each, which add to 180°." },
    { number: 7, kind: "Objective", prompt: "ABCD is a cyclic quadrilateral. Angle ABC = 75°, and the side AD is extended beyond D to E. What is the exterior angle CDE?", options: ["75°", "15°", "180°", "105°"], answer: "A", explanation: "Angle ADC = 180° − 75° = 105°, so the exterior angle CDE = 180° − 105° = 75°. This equals the interior opposite angle ABC. Check: 105° + 75° = 180°." },
    { number: 8, kind: "Objective", prompt: "The angle at the centre subtended by an arc is compared with the angle at the circumference subtended by the same arc. What is the relationship?", options: ["half the angle at the circumference", "equal to the angle at the circumference", "twice the angle at the circumference", "three times the angle at the circumference"], answer: "C", explanation: "The angle at the centre is twice the angle at the circumference for the same arc. Check: if the circumference angle is 65°, the centre angle is 130°." },
    { number: 9, kind: "Objective", prompt: "What is the name of a quadrilateral whose four vertices all lie on a circle?", options: ["tangential", "concentric", "parallelogram", "cyclic"], answer: "D", explanation: "A quadrilateral with all four vertices on a circle is called a cyclic quadrilateral. Check: the opposite angles of such a quadrilateral add to 180°." },
    { number: 10, kind: "Objective", prompt: "PQRS is a cyclic quadrilateral with angle P = (3x + 10)° and angle R = (x + 30)°. Find x.", options: ["x = 30", "x = 45", "x = 40", "x = 35"], answer: "D", explanation: "Opposite angles add to 180°, so 3x + 10 + x + 30 = 180, giving 4x = 140 and x = 35. Check: angle P = 115° and angle R = 65°, which add to 180°." },
    { number: 11, kind: "Objective", prompt: "O is the centre of a circle. The angle AOB is 110°, and C is a point on the major arc AB. What is angle ACB?", options: ["55°", "110°", "220°", "70°"], answer: "A", explanation: "The angle at C is half the angle at the centre for the same arc, so angle ACB = 110° ÷ 2 = 55°. Check: 2 × 55° = 110°." },
    { number: 12, kind: "Objective", prompt: "O is the centre of a circle. A and B are points on the circle, and angle OAB = 25°. What is angle AOB?", options: ["65°", "50°", "130°", "155°"], answer: "C", explanation: "Triangle OAB is isosceles, since OA and OB are radii. So angle OBA = 25° and angle AOB = 180° − 25° − 25° = 130°. Check: 25° + 25° + 130° = 180°." },
    { number: 13, kind: "Objective", prompt: "BC is a diameter of a circle and P is a point on the circle. Angle PBC = 28°. What is angle PCB?", options: ["28°", "152°", "118°", "62°"], answer: "D", explanation: "Angle BPC = 90°, because BC is a diameter. So angle PCB = 180° − 90° − 28° = 62°. Check: 28° + 62° + 90° = 180°." },
    { number: 14, kind: "Objective", prompt: "PQRS is a cyclic quadrilateral. Angle PQR = 75°. What is angle PSR?", options: ["75°", "15°", "180°", "105°"], answer: "D", explanation: "Angles PQR and PSR are opposite angles of the cyclic quadrilateral PQRS, so they add to 180°. So angle PSR = 180° − 75° = 105°. Check: 75° + 105° = 180°." },
    { number: 15, kind: "Objective", prompt: "A circle has centre O, and angle AOB = 120°. A point C lies on the minor arc AB. What is angle ACB?", options: ["60°", "240°", "120°", "30°"], answer: "C", explanation: "The angle at a point on the major arc would be half of 120°, which is 60°. C lies on the minor arc, on the opposite side of the arc, so angle ACB and the angle at a major arc point are supplementary: angle ACB = 180° − 60° = 120°. Check: 60° + 120° = 180°." },
    { number: 16, kind: "Theory", prompt: "Prove that the angle in a semicircle is a right angle. Show each step.", answer: "Let O be the centre, and let AB be a diameter with C a point on the circle. Triangles OAC and OBC are isosceles, since OA, OB and OC are radii. Let angle OAC = angle OCA = a and angle OBC = angle OCB = b. Then angle ACB = a + b. The angles of triangle ABC add to 180°, so a + (a + b) + b = 180°, which gives 2(a + b) = 180° and a + b = 90°. So angle ACB = 90°. Check: with a = 35° and b = 55°, the angle at C is 90°." },
    { number: 17, kind: "Theory", prompt: "ABCD is a cyclic quadrilateral. Angle A = (2x + 15)° and angle C = (3x − 5)°. Find x, angle A and angle C, and check your answer.", answer: "Opposite angles add to 180°, so 2x + 15 + 3x − 5 = 180, which gives 5x + 10 = 180, so 5x = 170 and x = 34. Then angle A = 2(34) + 15 = 83° and angle C = 3(34) − 5 = 97°. Check: 83° + 97° = 180°." },
    { number: 18, kind: "Theory", prompt: "Explain why the angle at the centre subtended by an arc is twice the angle at the circumference, for a point C on the major arc and the centre O inside the angle ACB.", answer: "Join C to O and extend CO to D. Triangles OAC and OBC are isosceles, since OA = OC and OB = OC. Let angle OCA = p and angle OCB = q. Then the base angles are equal, so angle OAC = p and angle OBC = q. The exterior angle AOD of triangle OAC is 2p, and the exterior angle BOD of triangle OBC is 2q. So angle AOB = 2p + 2q = 2(p + q) = 2 × angle ACB. Check: if angle ACB = 37°, then angle AOB = 74°." },
    { number: 19, kind: "Theory", prompt: "Mr Ibe fixes a semicircular frame with diameter AB, and a point C is on the curved frame. Angle CAB = 40°. Find angle ACB and angle CBA, and check your answer.", answer: "Since AB is a diameter, angle ACB = 90°. Then angle CBA = 180° − 90° − 40° = 50°. Check: 40° + 50° + 90° = 180°." },
    { number: 20, kind: "Theory", prompt: "Explain why the opposite angles of a cyclic quadrilateral are supplementary, using the angle at the centre.", answer: "Let the quadrilateral ABCD have vertices on a circle with centre O. Angle A and angle C are angles at the circumference subtending the arcs BCD and BAD, which together make the whole circle. The angle at the centre for arc BCD is 2 × angle A, and for arc BAD it is 2 × angle C. These two central angles add to 360°, so 2A + 2C = 360°, which gives A + C = 180°. Check: with A = 85° and C = 95°, the sum is 180°." },
  ] as PracticeQuestion[],
};
