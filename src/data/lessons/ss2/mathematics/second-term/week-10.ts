import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondMathematicsWeek10: Lesson = {
  id: "ss2-second-mathematics-week-10",
  week: "Week 10",
  title: "Chord properties of circles",
  subtitle: "Use the perpendicular from the centre to a chord, the distance of equal chords from the centre, and the angles that equal chords subtend at the centre.",
  source: "Written by Edify for the SS2 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain that the perpendicular from the centre to a chord bisects the chord.",
    "Apply Pythagoras’ theorem to find the distance of a chord from the centre, or the length of a chord.",
    "State and use the fact that equal chords are equidistant from the centre.",
    "Solve problems on the angles subtended at the centre by two equal chords.",
    "Solve practical problems using the perpendicular bisector of a chord, including finding the centre of a circle.",
  ],
  sections: [
    {
      heading: "1. The perpendicular from the centre to a chord",
      paragraphs: [
        "A chord is a straight line joining two points on a circle. If a line is drawn from the centre O perpendicular to a chord AB, meeting it at M, then M is the midpoint of AB. So AM = MB. The line OM is the perpendicular bisector of the chord, and it passes through the centre.",
        "Reason: OA and OB are both radii, so they are equal. OM is common to triangles OMA and OMB, and both angles at M are 90°. The two triangles are congruent, so AM = MB.",
      ],
      points: [
        "A perpendicular from the centre bisects the chord.",
        "The perpendicular bisector of any chord passes through the centre.",
      ],
    },
    {
      heading: "2. Finding the distance of a chord from the centre",
      paragraphs: [
        "Let the radius be r, the distance from the centre to the chord be d, and the chord length be c. The triangle OMA is right-angled at M, with MA = c/2. Pythagoras gives r² = d² + (c/2)², so d = √(r² − (c/2)²).",
        "Example: a circle has radius 10 cm, and a chord has length 16 cm. Step 1: half the chord is 8 cm. Step 2: d² = 10² − 8² = 100 − 64 = 36, so d = 6 cm. Check: 6² + 8² = 36 + 64 = 100 = 10², which agrees.",
        "Example: a chord of length 12 cm is 8 cm from the centre. Half the chord is 6 cm, so r² = 8² + 6² = 64 + 36 = 100 and r = 10 cm. Check: the triangle with sides 6, 8 and 10 is right-angled, because 6² + 8² = 10².",
      ],
      points: [
        "Half the chord, the distance and the radius form a right-angled triangle.",
        "Subtract the square of half the chord from the square of the radius.",
      ],
    },
    {
      heading: "3. Equal chords and the angles at the centre",
      paragraphs: [
        "Equal chords of the same circle are equidistant from the centre. Also, two equal chords subtend equal angles at the centre. Reason: triangles OAB and OCD have OA = OC and OB = OD as radii, and AB = CD as the given equal chords. So the triangles are congruent (SSS), and the angles at O are equal.",
        "Example: angle AOB = 70°, and chord CD is equal to chord AB. Then angle COD = 70°. In the isosceles triangle OAB, the base angles are equal, so angle OAB = (180° − 70°) ÷ 2 = 55°. Check: 70° + 55° + 55° = 180°.",
      ],
    },
    {
      heading: "4. Two chords on the same side of the centre",
      paragraphs: [
        "When two parallel chords lie on the same side of the centre, the distance between them is the difference of their distances from the centre. Example: a circle has radius 10 cm, and two parallel chords of lengths 12 cm and 16 cm are on the same side of the centre. The 12 cm chord is at distance √(10² − 6²) = √64 = 8 cm. The 16 cm chord is at distance √(10² − 8²) = √36 = 6 cm. The distance between the chords is 8 − 6 = 2 cm.",
        "Check: the longer chord is nearer the centre, which is correct, and the distance between the chords is positive. If the chords were on opposite sides of the centre, the distance would be 8 + 6 = 14 cm.",
      ],
    },
    {
      heading: "5. The perpendicular bisector of a chord and the centre",
      paragraphs: [
        "Because the perpendicular bisector of any chord passes through the centre, the centre of a circle can be found by drawing two chords, drawing the perpendicular bisector of each, and marking the point where the two bisectors cross.",
        "Check: the centre should be the same distance from every point on the circle. Measure the distance from the crossing point to two different points on the circle. If the distances agree, the point is the centre.",
      ],
      diagram: "Draw a circle. Draw two chords that do not pass through the centre. For each chord, draw the perpendicular bisector using a ruler and compasses. The two bisectors meet at the centre of the circle.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The perpendicular from the centre to a chord bisects the chord.",
    "The distance from the centre to a chord uses half the chord, not the full length.",
    "Equal chords are equidistant from the centre.",
    "Equal chords subtend equal angles at the centre.",
    "The longest chord of a circle is a diameter.",
    "The perpendicular bisector of a chord always passes through the centre.",
  ],
  summary:
    "A perpendicular from the centre to a chord bisects the chord. With the radius, the distance from the centre and half the chord form a right-angled triangle, so r² = d² + (c/2)². Equal chords are the same distance from the centre and subtend equal angles there. The perpendicular bisector of a chord passes through the centre, which is used to find the centre of a circle.",
  quick: {
    intro: "Week 10 revision sheet. Chord properties.",
    blocks: [
      {
        heading: "1. Perpendicular and bisector",
        points: [
          "The perpendicular from the centre to a chord bisects it.",
          "The perpendicular bisector of a chord passes through the centre.",
        ],
      },
      {
        heading: "2. Pythagoras with chords",
        points: [
          "r² = d² + (c/2)².",
          "Use half the chord length in the triangle.",
        ],
        warning: "Do not use the full chord length in the right-angled triangle.",
      },
      {
        heading: "3. Equal chords",
        points: [
          "Equal chords are equidistant from the centre.",
          "Equal chords subtend equal angles at the centre.",
        ],
      },
    ],
    likely: [
      { question: "What does a perpendicular from the centre to a chord do to the chord?", answer: "It bisects the chord." },
      { question: "A circle has radius 10 cm and a chord is 16 cm long. How far is the chord from the centre?", answer: "6 cm" },
      { question: "Which chords are equidistant from the centre?", answer: "Equal chords." },
      { question: "What is the longest chord of a circle?", answer: "A diameter." },
      { question: "Through which point does the perpendicular bisector of a chord pass?", answer: "The centre." },
      { question: "A chord of length 12 cm is 8 cm from the centre. What is the radius?", answer: "10 cm" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A line drawn from the centre of a circle perpendicular to a chord does what to the chord?", options: ["bisects it", "trisects it", "doubles its length", "meets it only at one end"], answer: "A", explanation: "The perpendicular from the centre to a chord meets it at its midpoint, so it bisects the chord. Check: the two halves are equal because the triangles on each side are congruent." },
    { number: 2, kind: "Objective", prompt: "A circle has radius 10 cm, and a chord has length 16 cm. How far is the chord from the centre?", options: ["8 cm", "6 cm", "2 cm", "√164 cm"], answer: "B", explanation: "Half the chord is 8 cm, so d² = 10² − 8² = 36 and d = 6 cm. Check: 6² + 8² = 100 = 10²." },
    { number: 3, kind: "Objective", prompt: "A chord of length 8 cm lies in a circle of radius 5 cm. What is its distance from the centre?", options: ["3 cm", "√41 cm", "√39 cm", "4 cm"], answer: "A", explanation: "Half the chord is 4 cm, so d² = 5² − 4² = 25 − 16 = 9, and d = 3 cm. Check: 3² + 4² = 25 = 5²." },
    { number: 4, kind: "Objective", prompt: "A chord of length c is at distance d from the centre of a circle of radius r. Which formula gives d?", options: ["d = √(r² − c²/4)", "d = √(r² + c²/4)", "d = r − c/2", "d = c/2 − r"], answer: "A", explanation: "The triangle formed by the centre, the midpoint of the chord and an end of the chord has hypotenuse r and sides d and c/2. So r² = d² + c²/4, which gives d² = r² − c²/4. Check: with r = 10 and c = 16, d = √(100 − 64) = 6." },
    { number: 5, kind: "Objective", prompt: "What is true about two equal chords of the same circle?", options: ["They lie on opposite sides of the centre.", "They are perpendicular to each other.", "They are equidistant from the centre.", "They are each twice the radius."], answer: "C", explanation: "Equal chords are the same distance from the centre, because their half-lengths are equal and the radius is the same. Check: if the chords have length 12 and radius 10, both are 8 cm from the centre." },
    { number: 6, kind: "Objective", prompt: "Chord AB subtends an angle of 70° at the centre O. Chord CD is equal in length to AB. What is angle COD?", options: ["35°", "140°", "70°", "110°"], answer: "C", explanation: "Equal chords subtend equal angles at the centre, so angle COD = 70°. Check: the triangles OAB and OCD are congruent, so their angles at O match." },
    { number: 7, kind: "Objective", prompt: "Angle AOB is 70°, where O is the centre and AB is a chord. What is the size of angle OAB?", options: ["35°", "55°", "70°", "125°"], answer: "B", explanation: "Triangle OAB is isosceles because OA = OB. So the base angles are equal: angle OAB = (180° − 70°) ÷ 2 = 55°. Check: 55° + 55° + 70° = 180°." },
    { number: 8, kind: "Objective", prompt: "The perpendicular bisector of a chord of a circle always passes through which point?", options: ["an end of the chord", "the circumference only", "a point outside the circle", "the centre of the circle"], answer: "D", explanation: "The perpendicular bisector of any chord passes through the centre, because the centre is equidistant from both ends of the chord. Check: the centre is the same distance from both ends of the chord." },
    { number: 9, kind: "Objective", prompt: "A chord of length 12 cm is 8 cm from the centre of a circle. What is the radius?", options: ["8 cm", "√28 cm", "14 cm", "10 cm"], answer: "D", explanation: "Half the chord is 6 cm, so r² = 8² + 6² = 64 + 36 = 100 and r = 10 cm. Check: 6² + 8² = 10²." },
    { number: 10, kind: "Objective", prompt: "A line joins the centre of a circle to the midpoint of a chord AB. What is the relationship between this line and AB?", options: ["parallel to AB", "a tangent to the circle", "perpendicular to AB", "equal in length to AB"], answer: "C", explanation: "The line from the centre to the midpoint of a chord is perpendicular to the chord. Check: the angle at the midpoint between this line and AB is 90°." },
    { number: 11, kind: "Objective", prompt: "How far from the centre is the chord AB, if AB = 6 cm and the radius is 5 cm?", options: ["√34 cm", "2 cm", "3 cm", "4 cm"], answer: "D", explanation: "Half of AB is 3 cm, so d² = 5² − 3² = 25 − 9 = 16 and d = 4 cm. Check: 4² + 3² = 25 = 5²." },
    { number: 12, kind: "Objective", prompt: "What is the longest chord of a circle called?", options: ["a tangent", "a radius", "a diameter", "an arc"], answer: "C", explanation: "A diameter is a chord that passes through the centre, and it is the longest chord. Check: a diameter has length twice the radius, and any other chord is shorter." },
    { number: 13, kind: "Objective", prompt: "In a circle with centre O and radius 5 cm, the chord PQ has midpoint M and OM = 3 cm. Find the length PM.", options: ["2 cm", "4 cm", "8 cm", "√34 cm"], answer: "B", explanation: "The triangle OMP is right-angled at M, so PM² = 5² − 3² = 16 and PM = 4 cm. Check: 3² + 4² = 25 = 5²." },
    { number: 14, kind: "Objective", prompt: "A circle has radius 10 cm. Two parallel chords of length 12 cm and 16 cm lie on the same side of the centre. What is the distance between them?", options: ["8 cm", "14 cm", "6 cm", "2 cm"], answer: "D", explanation: "The 12 cm chord is 8 cm from the centre, and the 16 cm chord is 6 cm from the centre. On the same side, the distance between them is 8 − 6 = 2 cm. Check: 2 cm is positive, and 6 + 8 = 14 would be the answer for chords on opposite sides." },
    { number: 15, kind: "Objective", prompt: "A chord AB subtends an angle of 60° at the centre O of a circle of radius 10 cm. What is the length of AB?", options: ["10 cm", "5 cm", "10√3 cm", "20 cm"], answer: "A", explanation: "Triangle OAB has OA = OB = 10 cm and angle AOB = 60°. Its base angles are equal, so each is 60°, and the triangle is equilateral. So AB = 10 cm. Check: using the cosine rule, AB² = 100 + 100 − 200 × ½ = 100, so AB = 10 cm." },
    { number: 16, kind: "Theory", prompt: "Prove that the perpendicular from the centre O to a chord AB bisects the chord.", answer: "Let OM be perpendicular to AB, meeting it at M. Triangles OMA and OMB have OA = OB, since both are radii. OM is common to both triangles, and the angles OMA and OMB are both 90°. By the RHS condition, the triangles are congruent, so AM = MB, and M is the midpoint of AB. Check: with radius 10 and chord 16, AM = MB = 8 cm, and OM = 6 cm, so the right-angled triangles agree." },
    { number: 17, kind: "Theory", prompt: "A circle has radius r. A chord of length 18 cm is 4 cm from the centre. Find r, leaving your answer in surd form, and check it.", answer: "Half the chord is 9 cm. So r² = 4² + 9² = 16 + 81 = 97, and r = √97 cm, which is about 9.85 cm. Check: 4² + 9² = 97 = (√97)²." },
    { number: 18, kind: "Theory", prompt: "Explain why two equal chords of a circle subtend equal angles at the centre.", answer: "Let the equal chords be AB and CD, with centre O. Triangles OAB and OCD have OA = OC and OB = OD, because they are radii, and AB = CD, because the chords are equal. By SSS, the triangles are congruent. So the angles at O, angle AOB and angle COD, are equal. Check: if angle AOB is 70°, then angle COD is also 70°." },
    { number: 19, kind: "Theory", prompt: "Mrs Eze has a circular compound of radius 13 m. A straight path crosses it as a chord that is 10 m from the centre. Find the length of the path, leaving your answer in surd form, and check it.", answer: "Half the path is √(13² − 10²) = √(169 − 100) = √69 m. So the full length is 2√69 m, which is about 16.6 m. Check: 10² + (√69)² = 100 + 69 = 169 = 13², so the triangle is consistent." },
    { number: 20, kind: "Theory", prompt: "Explain why two chords of equal length are the same distance from the centre of the circle, using Pythagoras’ theorem.", answer: "For a chord of length c in a circle of radius r, the distance from the centre is d, where d² = r² − (c/2)². If the chords have the same length c, then (c/2)² is the same for both, and the radius r is the same. So d² is the same for both chords, and since d is positive, d is the same. Check: with r = 10 and c = 12, d = 8 for both chords." },
  ] as PracticeQuestion[],
};
