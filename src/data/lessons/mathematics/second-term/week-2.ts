import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const mat2Week2: Lesson = {
  id: "ss1-second-mathematics-week-2",
  week: "Week 02",
  title: "Constructions (Part 2)",
  subtitle: "Copy an angle, construct a parallelogram and a kite from given conditions, and find loci with compasses and a ruler.",
  source: "Written by Edify for the SS1 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Construct an angle equal to a given angle.",
    "Construct a four-sided figure from given sides and angles.",
    "Describe a locus as the set of points that obey a rule, and construct it.",
    "Construct the locus of points equidistant from two points, from two lines, and at a fixed distance from a point.",
    "Combine two loci to find the points that satisfy both conditions.",
  ],
  sections: [
    {
      heading: "1. Copying an angle",
      paragraphs: [
        "Given an angle ABC, to construct an angle equal to it at a new point P on a line: (1) With the point on B, draw an arc cutting BA at X and BC at Y. (2) On the new line, with the point on P, draw an arc of the same radius, cutting the line at Q. (3) Set the compasses to the length XY. With the point on Q, draw an arc crossing the first arc at R. (4) Join PR. Angle RPQ is equal to angle ABC, because the two triangles built from the arcs are congruent (all three sides are equal).",
      ],
    },
    {
      heading: "2. Four-sided figures under given conditions",
      paragraphs: [
        "A four-sided figure is fixed by five measurements, so a construction needs enough information. Example: construct parallelogram ABCD with AB = 6 cm, AD = 4 cm and angle DAB = 60°. (1) Draw AB = 6 cm. (2) At A, construct a 60° angle and mark AD = 4 cm along its arm. (3) With the point on B, draw an arc of 4 cm (the length BC equals AD). (4) With the point on D, draw an arc of 6 cm (the length DC equals AB). The crossing point is C. Join BC and DC. In a parallelogram, opposite sides are equal, so the figure is correct.",
        "Example: a kite ABCD with AB = AD = 5 cm and BC = CD = 3 cm. Draw the line BD of any length. Draw the perpendicular bisector of BD: arcs from B and D cross on either side of it, and the line through them meets BD at its midpoint. Mark A and C on this line. Because AB = AD and CB = CD, the points A and C are on the perpendicular bisector. Set the compasses to 5 cm from B to fix A, and to 3 cm from B to fix C, and join the points.",
      ],
    },
    {
      heading: "3. What a locus is",
      paragraphs: [
        "A locus is the set of all points that obey a given rule. Its plural is loci. The locus is drawn as a line or curve, and every point on it obeys the rule, while no point off it does.",
        "Locus 1: the points equidistant from two fixed points A and B form the perpendicular bisector of AB. Every point on that line is the same distance from A as from B, because it lies on the bisector of the segment.",
        "Locus 2: the points equidistant from two intersecting lines form the bisectors of the angles between them. There are two lines that cross at right angles, which are the bisectors of the four angles.",
        "Locus 3: the points at a fixed distance d from a point O form a circle with centre O and radius d.",
        "Locus 4: the points at a fixed distance from a line form two lines parallel to it, one on each side, each at that distance.",
      ],
      points: [
        "Equidistant from two points: perpendicular bisector of the segment.",
        "Equidistant from two lines: bisector of the angle between them.",
        "Fixed distance from a point: a circle.",
        "Fixed distance from a line: a pair of parallel lines.",
      ],
    },
    {
      heading: "4. Finding a point that satisfies two loci",
      paragraphs: [
        "Example: points A and B are 6 cm apart. Find the points that are 4 cm from A and equidistant from A and B. Equidistant from A and B: the perpendicular bisector of AB. 4 cm from A: a circle of radius 4 cm with centre A. The circle and the bisector meet at two points, so there are two such points, one on each side of AB.",
        "Method: draw AB. Draw its perpendicular bisector (Section 4 of Week 1). Draw a circle of radius 4 cm with centre A. Mark the points where they cross. The midpoint of AB is 3 cm from A, so the two points are above and below the midpoint, each at a distance of 4 cm from A.",
      ],
      diagram: "Draw AB as a horizontal line 6 cm long. Draw the vertical perpendicular bisector through its midpoint. Draw a circle of radius 4 cm centred on A that crosses the bisector twice, above and below AB. Label the two crossing points P and Q.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "To copy an angle, the arcs drawn on the original angle and on the copy must have the same radius.",
    "A four-sided figure needs five facts to be fixed. Give too few and it is not unique.",
    "The locus of points equidistant from two points is the perpendicular bisector, not the bisector of the angle between them.",
    "The locus of points equidistant from two intersecting lines is the bisector of an angle, and there are two such lines for the two angle pairs.",
    "A fixed distance from a point is a circle; a fixed distance from a line is two parallel lines.",
    "Where two loci cross, the points that satisfy both conditions are the points of intersection. There may be none, one or two.",
  ],
  summary:
    "An angle is copied by making a congruent triangle with equal arcs. A four-sided figure is built from its sides and angles, step by step, from a known point. A locus is the set of points that obey a rule: equidistant from two points gives the perpendicular bisector; equidistant from two lines gives an angle bisector; a fixed distance from a point gives a circle; a fixed distance from a line gives two parallel lines. Points that satisfy two loci are where the two loci cross.",
  quick: {
    intro: "Week 2 revision sheet. Copy, build, then locate.",
    blocks: [
      {
        heading: "1. Copy and build",
        points: [
          "Copy an angle: equal arcs on both angles; then the length XY.",
          "Parallelogram: opposite sides equal; build from one angle and two sides.",
        ],
      },
      {
        heading: "2. Loci",
        points: [
          "Two points: perpendicular bisector.",
          "Two lines: angle bisector.",
          "Fixed distance from a point: circle.",
          "Fixed distance from a line: two parallel lines.",
        ],
        warning: "Do not confuse the perpendicular bisector of AB with the bisector of an angle.",
      },
      {
        heading: "3. Two conditions",
        points: [
          "Draw both loci on the same diagram.",
          "The crossing points satisfy both conditions.",
        ],
      },
    ],
    likely: [
      { question: "What is the locus of points equidistant from two fixed points?", answer: "The perpendicular bisector of the segment joining them." },
      { question: "What is the locus of points at a fixed distance from a point?", answer: "A circle with that point as centre." },
      { question: "What is the locus of points equidistant from two intersecting lines?", answer: "The bisector of the angle between them." },
      { question: "What is the locus of points at a fixed distance from a line?", answer: "Two lines parallel to it, one on each side." },
      { question: "How many points are 4 cm from A and equidistant from A and B, if AB = 6 cm?", answer: "Two points, one on each side of AB." },
      { question: "In the parallelogram ABCD, which sides are equal?", answer: "AB = DC and AD = BC." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The locus of points equidistant from two fixed points A and B is", options: ["the perpendicular bisector of AB", "the bisector of angle AB", "a circle centred on A", "a line through A parallel to B"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The locus of points 5 cm from a fixed point O is", options: ["a straight line", "a circle of radius 5 cm centred on O", "two parallel lines", "a point"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "The locus of points equidistant from two intersecting lines is", options: ["a circle", "a line parallel to both", "the perpendicular from one line", "the bisector of the angle between them"], answer: "D" },
    { number: 4, kind: "Objective", prompt: "The locus of points 3 cm from a straight line is", options: ["a circle of radius 3 cm", "a single line", "two lines parallel to the given line, 3 cm away on either side", "a point on the line"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "In the parallelogram ABCD, which side is equal to AB?", options: ["CD", "AD", "BC", "AC"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "A parallelogram has AB = 6 cm, AD = 4 cm and angle DAB = 60°. The length of BC is", options: ["10 cm", "6 cm", "4 cm", "2 cm"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "To copy an angle, the arcs drawn on the original angle and on the copy must have", options: ["the same radius", "different radii", "a radius equal to the angle", "no fixed radius"], answer: "A" },
    { number: 8, kind: "Objective", prompt: "The points that are 4 cm from A and equidistant from A and B, where AB = 6 cm, are", options: ["one point", "two points", "no points", "infinitely many points"], answer: "B" },
    { number: 9, kind: "Objective", prompt: "The locus of points that are the same distance from two points is also called", options: ["the perpendicular bisector", "the angle bisector", "the median", "the altitude"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "How many points are equidistant from two intersecting lines and also 2 cm from their point of intersection?", options: ["Four", "One", "Two", "Infinitely many"], answer: "A", explanation: "Each of the two angle bisectors meets the circle of radius 2 cm at two points, giving four points." },
    { number: 11, kind: "Objective", prompt: "The locus of a point that moves so that it is always 2 cm from a line is", options: ["a circle", "a line through the given line", "a point", "two lines 2 cm from the given line, one on each side"], answer: "D" },
    { number: 12, kind: "Objective", prompt: "In a kite ABCD with AB = AD, which line is the locus of points equidistant from B and D?", options: ["the perpendicular bisector of BD", "the line BD", "the bisector of angle ABD", "the line AB"], answer: "A" },
    { number: 13, kind: "Objective", prompt: "The locus of a point that is equidistant from two points and also lies on the bisector of an angle is", options: ["the intersection of two loci", "always a point", "always a circle", "always a line"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Which information is enough to draw one specific quadrilateral?", options: ["one side only", "five independent measurements, such as sides and angles", "two sides and one angle, in every case", "the lengths of its two diagonals only"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "The locus of points equidistant from A and B, where AB = 6 cm, meets a circle of radius 3 cm centred on A at", options: ["no points", "the midpoint of AB", "the point B", "two points"], answer: "B", explanation: "The midpoint of AB is 3 cm from A, so the circle passes through it, and the bisector meets the circle at the midpoint." },
    { number: 16, kind: "Theory", prompt: "Construct the locus of points equidistant from two points A and B, where AB = 7 cm. Describe the construction.", answer: "Draw AB = 7 cm. With the compasses set to more than 3.5 cm, draw arcs above and below AB from A and from B, with the same radius. Join the points where the arcs cross. The line is the perpendicular bisector of AB, the locus of points equidistant from A and B." },
    { number: 17, kind: "Theory", prompt: "Construct a parallelogram ABCD with AB = 6 cm, AD = 4 cm and angle DAB = 60°. Describe each step.", answer: "Draw AB = 6 cm. At A, construct a 60° angle and mark AD = 4 cm along its arm. With the point on B, draw an arc of 4 cm; with the point on D, draw an arc of 6 cm. Their crossing point is C. Join BC and DC. Opposite sides are equal, so AB = DC = 6 cm and AD = BC = 4 cm." },
    { number: 18, kind: "Theory", prompt: "Points P and Q are on a straight line. Construct the locus of points that are 3 cm from P and also 3 cm from Q, if PQ = 4 cm. How many such points are there?", answer: "Draw PQ = 4 cm. The points 3 cm from both P and Q lie on the perpendicular bisector of PQ and on circles of radius 3 cm centred on P and Q. Draw the perpendicular bisector of PQ (it passes through the midpoint, 2 cm from each end). Draw circles of radius 3 cm centred on P and Q. The circles cross the bisector at two points, one above and one below PQ, so there are two such points." },
    { number: 19, kind: "Theory", prompt: "Describe the locus of points that are equidistant from two intersecting lines AB and CD. Explain why this locus has two parts.", answer: "The locus is the set of points that lie on the bisector of an angle between the lines. Two intersecting lines form four angles, which give two pairs of vertically opposite angles. The bisectors of each pair form two lines that cross at right angles, so the locus is made of two lines through the point of intersection." },
    { number: 20, kind: "Theory", prompt: "Explain why a four-sided figure is not fixed by four given sides alone.", answer: "Four sides can be joined in many shapes, because the angles can change while the sides stay the same. A four-sided figure is fixed when enough measurements are given, usually five facts (for example four sides and one diagonal, or two sides, two angles and a diagonal). Without them, the shape can be moved or made different." },
  ] as PracticeQuestion[],
};
