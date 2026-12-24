import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondMathematicsWeek4: Lesson = {
  id: "ss2-second-mathematics-week-4",
  week: "Week 04",
  title: "Circle theorems: tangents and the alternate segment",
  subtitle: "Use the perpendicular tangent and radius, equal tangents from an external point, the radius from a tangent length, and the alternate segment theorem.",
  source: "Written by Edify for the SS2 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "State and use the fact that a tangent is perpendicular to the radius at the point of contact.",
    "Use the property that two tangents drawn from one external point are equal in length.",
    "Calculate the radius of a circle from a tangent length and the distance of the external point from the centre.",
    "State the alternate segment theorem and use it to find unknown angles.",
    "Combine tangent properties with angles in triangles and quadrilaterals to solve problems.",
  ],
  sections: [
    {
      heading: "1. A tangent and the radius at the point of contact",
      paragraphs: [
        "A tangent is a straight line that touches a circle at exactly one point. That point is the point of contact. The radius drawn to the point of contact is perpendicular to the tangent, so the angle between them is 90°. If a line is perpendicular to a radius at its outer end, the line is a tangent.",
        "Because the angle at the point of contact is a right angle, the triangle formed by the centre O, the point of contact T and an external point P is right-angled at T. Pythagoras’ theorem then gives the lengths. Example: O is the centre of a circle of radius 5 cm, and P is a point 13 cm from O. Tangent PT is perpendicular to OT. Step 1: OT² + PT² = OP², so 5² + PT² = 13². Step 2: PT² = 169 − 25 = 144, so PT = 12 cm. Check: 5² + 12² = 25 + 144 = 169 = 13², which agrees.",
      ],
      points: [
        "Angle between a tangent and the radius at the point of contact = 90°.",
        "The triangle O, T, P is right-angled at T.",
      ],
    },
    {
      heading: "2. Two tangents from an external point",
      paragraphs: [
        "Two tangents drawn from one external point P to a circle touch it at A and B. These two tangent lengths are equal: PA = PB. The line from P through O bisects the angle APB, and OA and OB are radii, so triangles OAP and OBP are congruent.",
        "Quadrilateral OAPB has angles of 90° at A and B. Example: angle APB = 60°. Step 1: the angles of quadrilateral OAPB add to 360°, so angle AOB = 360° − 90° − 90° − 60° = 120°. Check: angle AOB + angle APB = 120° + 60° = 180°, which is the pattern for this kite-shaped figure, and the angles still add to 360°: 90 + 90 + 60 + 120 = 360.",
      ],
      points: [
        "Equal tangents: PA = PB.",
        "Angles in quadrilateral OAPB add to 360°.",
      ],
    },
    {
      heading: "3. Finding the radius from a tangent",
      paragraphs: [
        "If a tangent of length t is drawn from an external point P, and P is a distance d from the centre, then the radius r satisfies d² = r² + t². So r = √(d² − t²). This formula is Pythagoras’ theorem used in the right-angled triangle OTP.",
        "Example: a tangent from P has length 8 cm, and P is 10 cm from the centre. Step 1: r² = 10² − 8² = 100 − 64 = 36. Step 2: r = √36 = 6 cm. Check: 6² + 8² = 36 + 64 = 100 = 10², so the triangle is consistent.",
      ],
    },
    {
      heading: "4. The alternate segment theorem",
      paragraphs: [
        "A chord divides a circle into two segments. The tangent–chord angle is the angle between a tangent and a chord that meet at a point of contact. The alternate segment theorem states that this angle is equal to the angle in the alternate segment, which is the angle that the chord subtends at a point on the arc on the other side of the chord.",
        "Example: a tangent PT touches the circle at T, and chord TA makes an angle PTA = 55° with the tangent. Let B be a point on the circle in the alternate segment. Then angle TBA = 55°. Check: a second point C in the same alternate segment also gives angle TCA = 55°, because angles in the same segment are equal.",
        "Example combining steps: in triangle TAB, angle TAB = 63° and angle TBA = 52° (from the alternate segment with tangent angle 52°). The third angle is ATB = 180° − 63° − 52° = 65°. Check: 63° + 52° + 65° = 180°.",
      ],
      points: [
        "Tangent–chord angle = angle in the alternate segment.",
        "The angles of a triangle add to 180°.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The radius meets a tangent at 90° at the point of contact.",
    "Two tangents drawn from one external point are equal in length.",
    "The radius from a tangent length is r = √(d² − t²), not √(d² + t²).",
    "The supplement of the tangent–chord angle is not the alternate segment angle.",
    "The alternate segment is the segment on the other side of the chord from the tangent angle.",
    "A line perpendicular to a radius at its outer end is a tangent.",
  ],
  summary:
    "A tangent is perpendicular to the radius at the point of contact, so a right-angled triangle can be used to find lengths. Two tangents from one external point are equal in length, and the radius of a circle can be found from a tangent length using r = √(d² − t²). The alternate segment theorem says the tangent–chord angle equals the angle in the alternate segment. Use these facts together with the angle sum of a triangle or quadrilateral to solve problems.",
  quick: {
    intro: "Week 4 revision sheet. Tangents and the alternate segment.",
    blocks: [
      {
        heading: "1. Tangent and radius",
        points: [
          "The tangent is perpendicular to the radius at the point of contact.",
          "Use Pythagoras in the triangle with the centre, the point of contact and the external point.",
        ],
      },
      {
        heading: "2. Equal tangents",
        points: [
          "Two tangents from one external point are equal.",
          "Quadrilateral OAPB: angles add to 360°.",
        ],
        warning: "Use the radius formula r = √(d² − t²) carefully: subtract the squares.",
      },
      {
        heading: "3. Alternate segment",
        points: [
          "Tangent–chord angle = angle in the alternate segment.",
          "Angles in the same segment are equal.",
        ],
      },
    ],
    likely: [
      { question: "What is the angle between a tangent and the radius at the point of contact?", answer: "90°" },
      { question: "A tangent is 12 cm long and the external point is 13 cm from the centre. Find the radius.", answer: "5 cm" },
      { question: "Two tangents from one point are drawn. What is true about their lengths?", answer: "They are equal." },
      { question: "State the alternate segment theorem.", answer: "The tangent–chord angle equals the angle in the alternate segment." },
      { question: "A tangent-chord angle is 55°. What is the angle in the alternate segment?", answer: "55°" },
      { question: "If a radius of 6 cm and a tangent of 8 cm are given, what is the distance from the centre to the external point?", answer: "10 cm" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A tangent touches a circle at T, and O is the centre. What is the size of angle OTP, where P is a point on the tangent?", options: ["60°", "45°", "180°", "90°"], answer: "D", explanation: "The radius is perpendicular to the tangent at the point of contact, so the angle is 90°. Check: the triangle OTP is right-angled at T, which is the same as this result." },
    { number: 2, kind: "Objective", prompt: "A circle has radius 5 cm. A tangent PT is drawn from a point P that is 13 cm from the centre O. What is the length of PT?", options: ["12 cm", "8 cm", "√194 cm", "144 cm"], answer: "A", explanation: "Pythagoras in triangle OTP gives PT² = 13² − 5² = 169 − 25 = 144, so PT = 12 cm. Check: 5² + 12² = 25 + 144 = 169 = 13²." },
    { number: 3, kind: "Objective", prompt: "Two tangents from an external point P touch a circle at A and B. If PA = 9 cm, what is the length of PB?", options: ["4.5 cm", "9 cm", "18 cm", "3 cm"], answer: "B", explanation: "Tangents from one external point are equal in length, so PB = PA = 9 cm. Check: the two tangents are symmetric about the line OP, so their lengths match." },
    { number: 4, kind: "Objective", prompt: "A tangent from an external point P has length 8 cm, and P is 10 cm from the centre of the circle. What is the radius?", options: ["6 cm", "√164 cm", "2 cm", "18 cm"], answer: "A", explanation: "The radius r satisfies r² = 10² − 8² = 100 − 64 = 36, so r = 6 cm. Check: 6² + 8² = 36 + 64 = 100 = 10²." },
    { number: 5, kind: "Objective", prompt: "The angle between a tangent and a chord is 55°. What is the angle in the alternate segment subtended by the same chord?", options: ["55°", "35°", "110°", "125°"], answer: "A", explanation: "By the alternate segment theorem, the angle in the alternate segment equals the tangent–chord angle, so it is 55°. Check: the angle of 125° is the supplement of 55° at the point of contact, and it lies on the other side of the chord, so it is not the alternate angle." },
    { number: 6, kind: "Objective", prompt: "PT is a tangent at T. The chord TA makes an angle of 48° with the tangent. B is a point on the circle in the alternate segment, and angle TAB = 60°. Find angle ATB.", options: ["48°", "60°", "72°", "132°"], answer: "C", explanation: "Angle TBA = 48° by the alternate segment theorem. In triangle ATB, angle ATB = 180° − 60° − 48° = 72°. Check: 60° + 48° + 72° = 180°." },
    { number: 7, kind: "Objective", prompt: "PT is a tangent to a circle with centre O, touching at T. Angle POT = 40°. What is the size of angle OPT?", options: ["40°", "50°", "90°", "140°"], answer: "B", explanation: "Triangle OTP is right-angled at T, because the tangent is perpendicular to the radius. So angle OPT = 180° − 90° − 40° = 50°. Check: 90° + 40° + 50° = 180°." },
    { number: 8, kind: "Objective", prompt: "Two tangents from an external point P touch a circle at A and B. If angle APB = 60°, what is angle AOB, where O is the centre?", options: ["30°", "60°", "150°", "120°"], answer: "D", explanation: "The angles of quadrilateral OAPB add to 360°, and angles OAP and OBP are both 90°. So angle AOB = 360° − 90° − 90° − 60° = 120°. Check: 120° + 60° = 180°." },
    { number: 9, kind: "Objective", prompt: "A line is drawn perpendicular to a radius of a circle at the outer end of the radius. What is the line?", options: ["a secant of the circle", "a chord of the circle", "a diameter of the circle", "a tangent to the circle"], answer: "D", explanation: "A line perpendicular to a radius at its outer end touches the circle at only that point, so it is a tangent. Check: any other point on the line is further from the centre than the radius, so it lies outside the circle." },
    { number: 10, kind: "Objective", prompt: "The point where a tangent touches a circle is called the point of", options: ["symmetry", "contact", "division", "chord"], answer: "B", explanation: "The tangent touches the circle at one point, which is called the point of contact. Check: a chord meets the circle at two points, so it is not the tangent point." },
    { number: 11, kind: "Objective", prompt: "A circle has radius 9 cm. A tangent of length 12 cm is drawn from an external point P. What is the distance OP from the centre to P?", options: ["21 cm", "√63 cm", "15 cm", "12 cm"], answer: "C", explanation: "OP² = 9² + 12² = 81 + 144 = 225, so OP = 15 cm. Check: 15² = 225 = 81 + 144." },
    { number: 12, kind: "Objective", prompt: "Which theorem states that the angle between a tangent and a chord equals the angle in the alternate segment?", options: ["angle sum of a triangle", "sine rule", "Pythagoras theorem", "alternate segment theorem"], answer: "D", explanation: "The alternate segment theorem links the tangent–chord angle with the angle in the alternate segment. Check: the other three options do not concern tangents and chords." },
    { number: 13, kind: "Objective", prompt: "Two tangents PA and PB are drawn from an external point P to a circle with centre O. Angle APB = 80°. Find angle OAB.", options: ["50°", "100°", "40°", "90°"], answer: "C", explanation: "Quadrilateral OAPB gives angle AOB = 360° − 90° − 90° − 80° = 100°. Triangle OAB is isosceles, since OA and OB are radii, so angle OAB = (180° − 100°) ÷ 2 = 40°. Check: 40° + 40° + 100° = 180°." },
    { number: 14, kind: "Objective", prompt: "A circle has centre O and radius 7 cm. A tangent PT touches the circle at T, and OP = 25 cm. Find PT.", options: ["18 cm", "√674 cm", "32 cm", "24 cm"], answer: "D", explanation: "PT² = OP² − OT² = 625 − 49 = 576, so PT = 24 cm. Check: 7² + 24² = 49 + 576 = 625 = 25²." },
    { number: 15, kind: "Objective", prompt: "Tangents PA and PB are drawn from an external point P, with PA = 2x + 3 and PB = 4x − 9. Find x.", options: ["6", "4", "12", "−6"], answer: "A", explanation: "Tangents from one point are equal, so 2x + 3 = 4x − 9. Then 12 = 2x and x = 6. Check: PA = 2(6) + 3 = 15 and PB = 4(6) − 9 = 15, which are equal." },
    { number: 16, kind: "Theory", prompt: "Explain why a tangent to a circle is perpendicular to the radius at the point of contact.", answer: "Take any point Q on the tangent other than the point of contact T. Q is outside the circle, so OQ is longer than the radius OT. The perpendicular from O to the tangent is the shortest line from O to the tangent. Since OT is shorter than OQ for every other point Q, OT must be the shortest distance, and so OT is perpendicular to the tangent. Check: in the right-angled triangle OTQ, OQ² = OT² + TQ², so OQ is longer than OT." },
    { number: 17, kind: "Theory", prompt: "A circle has centre O and radius 8 cm. A tangent PT is drawn from a point P that is 17 cm from O. Find the length of PT and check your answer.", answer: "The triangle OTP is right-angled at T. So PT² = OP² − OT² = 17² − 8² = 289 − 64 = 225, and PT = 15 cm. Check: 8² + 15² = 64 + 225 = 289 = 17², which agrees." },
    { number: 18, kind: "Theory", prompt: "Two tangents from an external point P touch a circle at A and B, and angle APB = 70°. Find angle AOB and angle OAB, where O is the centre.", answer: "Quadrilateral OAPB has angles of 90° at A and B, so angle AOB = 360° − 90° − 90° − 70° = 110°. Triangle OAB is isosceles with OA = OB, so the base angles are equal: angle OAB = (180° − 110°) ÷ 2 = 35°. Check: 110° + 35° + 35° = 180°, and 110° + 70° = 180°." },
    { number: 19, kind: "Theory", prompt: "PT is a tangent at T and the chord TA makes an angle of 52° with the tangent. B is a point on the circle in the alternate segment, and angle TAB = 63°. Find angle ATB and check your answer.", answer: "By the alternate segment theorem, angle TBA = 52°. In triangle ATB, angle ATB = 180° − 63° − 52° = 65°. Check: 63° + 52° + 65° = 180°, so the three angles of the triangle agree." },
    { number: 20, kind: "Theory", prompt: "State the alternate segment theorem and explain what is meant by the alternate segment.", answer: "The alternate segment theorem states that the angle between a tangent and a chord, at the point of contact, is equal to the angle subtended by the chord at a point on the arc of the alternate segment. The alternate segment is the segment of the circle on the opposite side of the chord from the angle between the tangent and the chord. Check: with a tangent-chord angle of 55°, a point in the alternate segment gives an angle of 55°." },
  ] as PracticeQuestion[],
};
