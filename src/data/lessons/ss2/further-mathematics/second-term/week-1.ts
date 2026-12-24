import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFurtherMathematicsWeek1: Lesson = {
  id: "ss2-second-further-mathematics-week-1",
  week: "Week 01",
  title: "The circle: definition and parts",
  subtitle: "Define a circle as a locus, name its parts, use its main properties, and calculate circumference, area, arcs and sectors.",
  source: "Written by Edify for the SS2 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "State the definition of a circle as a locus of points.",
    "Name and identify the parts of a circle: centre, radius, diameter, chord, arc, sector, segment and tangent.",
    "State the properties of a circle, including the relationship between radius and diameter.",
    "Use the formulas for the circumference and area of a circle.",
    "Calculate arc lengths and areas of sectors from the angle at the centre.",
  ],
  sections: [
    {
      heading: "1. What a circle is",
      paragraphs: [
        "A circle is the set of all points in a plane that are the same distance from a fixed point. The fixed point is the centre, and the constant distance is the radius. A set of points that all obey one rule is called a locus, so a circle is the locus of points that lie a fixed distance from a centre.",
        "Example: Mrs Bello’s stall is at the point O. A customer walks so that they always stay 5 metres from O. The path the customer walks is a circle with centre O and radius 5 metres.",
      ],
    },
    {
      heading: "2. The parts of a circle",
      paragraphs: [
        "Each part of a circle has its own name. Learn the name together with the sentence that defines it.",
      ],
      points: [
        "Centre: the fixed point inside the circle.",
        "Radius: a straight line from the centre to any point on the circle.",
        "Diameter: a straight line through the centre that joins two points on the circle. It is twice the radius.",
        "Chord: any straight line joining two points on the circle.",
        "Arc: a part of the circumference. The shorter arc is the minor arc and the longer arc is the major arc.",
        "Sector: the region bounded by two radii and an arc.",
        "Segment: the region bounded by a chord and an arc.",
        "Tangent: a straight line that touches the circle at exactly one point.",
      ],
      diagram: "Draw a circle with centre O. Mark a radius OA, a diameter BC passing through O, a chord DE that does not pass through O, a shaded sector bounded by two radii, and a tangent touching the circle at P.",
    },
    {
      heading: "3. Properties of a circle",
      paragraphs: [
        "All radii of the same circle are equal. The diameter is always twice the radius, so a radius of 9 cm gives a diameter of 18 cm. The diameter is the longest chord of the circle.",
        "A tangent is always perpendicular to the radius at the point where it touches the circle. The perpendicular from the centre to a chord cuts the chord into two equal parts, so it bisects the chord.",
        "Worked example. A chord of a circle is 16 cm long and lies 6 cm from the centre. Find the radius. Step 1: half the chord is 16 ÷ 2 = 8 cm. Step 2: the radius, the perpendicular distance and half the chord form a right-angled triangle. Step 3: r² = 6² + 8² = 36 + 64 = 100. Step 4: r = √100 = 10 cm.",
        "Check: 10² − 6² = 100 − 36 = 64, which is 8², the half chord. The sides 6, 8 and 10 satisfy Pythagoras’ theorem, so the radius of 10 cm is correct.",
      ],
    },
    {
      heading: "4. Circumference and area",
      paragraphs: [
        "The circumference is the distance all the way round a circle. It is C = 2πr, or C = πd. The area is A = πr². Use π = 22/7 when the radius or diameter is a multiple of 7, and use the π key or 3.14 otherwise.",
        "Worked example 1. A circle has a radius of 7 cm. Find its circumference and area, using π = 22/7. Circumference: C = 2 × 22/7 × 7 = 2 × 22 = 44 cm. Check: πd = 22/7 × 14 = 44 cm. Area: A = 22/7 × 7² = 22/7 × 49 = 22 × 7 = 154 cm². Check: with π = 3.14, 3.14 × 49 = 153.86, which rounds to 154 cm².",
        "Worked example 2. A circular garden has a diameter of 14 m. Fencing costs ₦2,500 per metre. Find the cost of fencing the whole garden. The circumference is π × 14 = 22/7 × 14 = 44 m. The cost is 44 × ₦2,500 = ₦110,000. Check: the radius is 7 m, so 2 × 22/7 × 7 = 44 m again, and ₦110,000 ÷ ₦2,500 = 44 metres.",
      ],
    },
    {
      heading: "5. Arcs and sectors",
      paragraphs: [
        "A sector is a fraction of a circle. If the angle at the centre is θ degrees, the sector is θ/360 of the whole circle. So the arc length is (θ/360) × 2πr and the area of the sector is (θ/360) × πr².",
        "Worked example. A sector has a radius of 6 cm and an angle of 60°. Find the arc length and the area, leaving π in the answer. Arc length = 60/360 × 2π × 6 = (1/6) × 12π = 2π cm, which is about 6.28 cm. Area = 60/360 × π × 6² = (1/6) × 36π = 6π cm², which is about 18.85 cm².",
        "Check: the whole circumference is 12π cm, and 60° is one-sixth of a full turn, so 12π ÷ 6 = 2π. The whole area is 36π cm², and 36π ÷ 6 = 6π. Both answers are correct.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The radius is half the diameter, and the diameter is twice the radius.",
    "The diameter is the longest chord of a circle; the radius is not a chord.",
    "A tangent meets the radius at a right angle at the point of contact.",
    "The perpendicular from the centre to a chord bisects the chord.",
    "Use π = 22/7 when the radius or diameter is a multiple of 7, to avoid decimals.",
    "Circumference is a length in cm or m, but area is in square units such as cm².",
  ],
  summary:
    "A circle is the set of points at a fixed distance, the radius, from a fixed centre. The diameter is twice the radius and is the longest chord, and a tangent is perpendicular to the radius at the point of contact. The circumference is 2πr and the area is πr², and a sector is a fraction of the whole circle found from its angle. These facts are the base for the equation of a circle in Week 2.",
  quick: {
    intro: "Week 1 revision sheet. Definition, parts, properties, and the formulas for circumference and area.",
    blocks: [
      {
        heading: "1. Definition and parts",
        points: [
          "Circle: all points a fixed distance (the radius) from a fixed centre.",
          "Chord: any line joining two points on the circle. A diameter is a chord through the centre.",
          "Sector: bounded by two radii and an arc. Segment: bounded by a chord and an arc.",
        ],
      },
      {
        heading: "2. Properties",
        points: [
          "All radii of one circle are equal. Diameter = 2 × radius.",
          "A tangent is perpendicular to the radius at the point of contact.",
          "The perpendicular from the centre to a chord bisects the chord.",
        ],
        warning: "The diameter is the longest chord. The radius is not a chord.",
      },
      {
        heading: "3. Formulas",
        points: [
          "Circumference: C = 2πr or C = πd.",
          "Area: A = πr².",
          "Sector of angle θ: fraction θ/360 of the whole circle.",
        ],
      },
    ],
    likely: [
      { question: "What is the set of points a fixed distance from a centre?", answer: "A circle." },
      { question: "A circle has a radius of 9 cm. What is its diameter?", answer: "18 cm." },
      { question: "What is the formula for the area of a circle?", answer: "A = πr²." },
      { question: "What angle does a tangent make with the radius at the point of contact?", answer: "A right angle, 90°." },
      { question: "A chord is 16 cm long and 6 cm from the centre. What is the radius?", answer: "10 cm." },
      { question: "What fraction of a circle is a sector of 60°?", answer: "One-sixth, since 60/360 = 1/6." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A circle is the set of all points in a plane that are the same distance from a fixed point. That fixed point is called the", options: ["tangent", "chord", "centre", "sector"], answer: "C", explanation: "The fixed point is the centre; the constant distance from it is the radius." },
    { number: 2, kind: "Objective", prompt: "The longest chord of a circle is called the", options: ["radius", "diameter", "arc", "tangent"], answer: "B", explanation: "A diameter is a chord through the centre. It is the longest chord and equals twice the radius." },
    { number: 3, kind: "Objective", prompt: "If the radius of a circle is 9 cm, its diameter is", options: ["4.5 cm", "18 cm", "9 cm", "81 cm"], answer: "B", explanation: "The diameter is twice the radius: 2 × 9 = 18 cm." },
    { number: 4, kind: "Objective", prompt: "At the point where a tangent touches a circle, the tangent makes an angle with the radius of", options: ["90°", "60°", "45°", "180°"], answer: "A", explanation: "A tangent is perpendicular to the radius at the point of contact, so the angle is 90°." },
    { number: 5, kind: "Objective", prompt: "A region bounded by two radii and an arc of a circle is called a", options: ["diameter", "segment", "chord", "sector"], answer: "D", explanation: "A sector is bounded by two radii and an arc." },
    { number: 6, kind: "Objective", prompt: "A region bounded by a chord and an arc of a circle is called a", options: ["sector", "tangent", "radius", "segment"], answer: "D", explanation: "A segment is bounded by a chord and an arc." },
    { number: 7, kind: "Objective", prompt: "The circumference of a circle with radius 7 cm, using π = 22/7, is", options: ["44 cm", "22 cm", "77 cm", "154 cm"], answer: "A", explanation: "C = 2πr = 2 × 22/7 × 7 = 44 cm." },
    { number: 8, kind: "Objective", prompt: "The area of a circle with radius 7 cm, using π = 22/7, is", options: ["44 cm²", "77 cm²", "154 cm²", "308 cm²"], answer: "C", explanation: "A = πr² = 22/7 × 49 = 154 cm²." },
    { number: 9, kind: "Objective", prompt: "A chord of a circle is 16 cm long and lies 6 cm from the centre. The radius of the circle is", options: ["8 cm", "12 cm", "10 cm", "22 cm"], answer: "C", explanation: "Half the chord is 8 cm, so r² = 8² + 6² = 100 and r = 10 cm." },
    { number: 10, kind: "Objective", prompt: "A sector of a circle has a radius of 6 cm and an angle of 60° at the centre. Its area, in terms of π, is", options: ["12π cm²", "6π cm²", "36π cm²", "60π cm²"], answer: "B", explanation: "The sector is 60/360 = 1/6 of the circle, and the full area is 36π, so the sector is 36π ÷ 6 = 6π cm²." },
    { number: 11, kind: "Objective", prompt: "The perpendicular drawn from the centre of a circle to a chord", options: ["is equal to the radius", "is a tangent to the circle", "is equal to the diameter", "bisects the chord"], answer: "D", explanation: "The perpendicular from the centre to a chord cuts the chord into two equal parts." },
    { number: 12, kind: "Objective", prompt: "Which statement about the chords of a circle is true?", options: ["Every chord is longer than the radius", "Every chord passes through O", "Equal chords are parallel", "The diameter is the longest chord"], answer: "D", explanation: "Only a diameter passes through the centre, and it is the longest chord." },
    { number: 13, kind: "Objective", prompt: "A circle has a radius of 5 cm. Using π = 3.14, its area is", options: ["15.7 cm²", "78.5 cm²", "31.4 cm²", "157 cm²"], answer: "B", explanation: "A = 3.14 × 5² = 3.14 × 25 = 78.5 cm²." },
    { number: 14, kind: "Objective", prompt: "How many radii can be drawn in a circle?", options: ["One", "Two", "Infinitely many", "Four"], answer: "C", explanation: "Any point on the circle can be joined to the centre, so there are infinitely many radii." },
    { number: 15, kind: "Objective", prompt: "Which quantity is the distance all the way round a circle?", options: ["circumference", "area", "diameter", "radius"], answer: "A", explanation: "The circumference is the perimeter of the circle." },
    { number: 16, kind: "Theory", prompt: "Explain the difference between a chord and a diameter of a circle.", answer: "A chord is any straight line joining two points on the circle. A diameter is a chord that passes through the centre. The diameter is the longest chord, and its length is twice the radius." },
    { number: 17, kind: "Theory", prompt: "Explain why a tangent to a circle is perpendicular to the radius at the point where it touches the circle.", answer: "Every point of the tangent, except the point of contact, lies outside the circle. So the shortest distance from the centre to the tangent is the distance to the point of contact. The shortest distance from a point to a line is the perpendicular, so the radius at the point of contact is perpendicular to the tangent." },
    { number: 18, kind: "Theory", prompt: "A chord of a circle of radius 13 cm is 24 cm long. Find the perpendicular distance of the chord from the centre.", answer: "Half the chord is 12 cm. By Pythagoras’ theorem, d² = 13² − 12² = 169 − 144 = 25, so d = 5 cm. Check: 5² + 12² = 25 + 144 = 169 = 13²." },
    { number: 19, kind: "Theory", prompt: "A sector of a circle of radius 9 cm has an angle of 40° at the centre. Find the arc length, using π = 3.14.", answer: "Arc length = 40/360 × 2 × 3.14 × 9 = 40/360 × 56.52 = 6.28 cm, correct to 2 decimal places. Check: 56.52 ÷ 9 = 6.28, which is one-ninth of the circumference, and 40° is one-ninth of 360°." },
    { number: 20, kind: "Theory", prompt: "A point P is always 5 cm from a fixed point O. Describe the locus of P.", answer: "The locus of P is a circle with centre O and radius 5 cm. Every point on the circle is 5 cm from O, and every point 5 cm from O lies on the circle." },
  ] as PracticeQuestion[],
};
