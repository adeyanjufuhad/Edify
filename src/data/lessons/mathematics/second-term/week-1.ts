import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const mat2Week1: Lesson = {
  id: "ss1-second-mathematics-week-1",
  week: "Week 01",
  title: "Constructions (Part 1)",
  subtitle: "Use only a ruler and a pair of compasses to construct triangles, bisect angles and make the angles 30°, 45°, 60° and 90°.",
  source: "Written by Edify for the SS1 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Use a ruler and a pair of compasses correctly, and say why a construction uses no protractor.",
    "Construct a triangle when its three sides are given, and check that the triangle can exist.",
    "Bisect a given angle and a line segment with compasses.",
    "Construct angles of 60° and 90°, and from them the angles 30° and 45°.",
    "Use a construction to draw a scale drawing of a triangular plot.",
  ],
  sections: [
    {
      heading: "1. Tools and rules",
      paragraphs: [
        "A geometrical construction is an accurate drawing made with only two instruments: an unmarked ruler (used only to draw straight lines and to measure lengths you have been given) and a pair of compasses (used to draw arcs and to copy lengths). A protractor is not used in a construction. It may be used afterwards to check your answer, but a construction that depends on a protractor is not a construction.",
        "Keep the pencil sharp, leave the arcs visible, and do not rub them out. Set the compasses to the length you need, keep the metal point fixed at the centre, and draw the arc with a steady hand. Each arc should be drawn from the correct centre with the correct radius, and the arcs that meet to fix a point should cross clearly.",
      ],
    },
    {
      heading: "2. Constructing a triangle from three sides",
      paragraphs: [
        "Example: construct triangle ABC with AB = 6 cm, BC = 5 cm and CA = 4 cm. First check that a triangle is possible. The longest side must be less than the sum of the other two: 6 < 5 + 4 = 9, so it can be drawn.",
        "Steps: (1) Draw the line AB, 6 cm long. (2) Set the compasses to 4 cm, place the point on A and draw an arc above AB. (3) Set the compasses to 5 cm, place the point on B and draw a second arc above AB so that it crosses the first arc. (4) The crossing point is C. Join AC and BC. If the two arcs do not meet, no triangle exists with those sides.",
      ],
      diagram: "Draw the base AB as a horizontal line, with A on the left and B on the right. Draw a short arc centred on A above the line, labelled 4 cm, and a second arc centred on B, labelled 5 cm, which crosses the first at the point C above the line. Join A to C and B to C.",
    },
    {
      heading: "3. Bisecting an angle",
      paragraphs: [
        "To bisect an angle is to divide it into two equal parts. Take the angle with vertex V and arms VP and VQ. (1) With the compass point on V, draw an arc that cuts both arms. Call the points of intersection X and Y. (2) With the compass point on X, draw an arc inside the angle. (3) With the same radius, and the point on Y, draw a second arc that crosses the first. Call the crossing point Z. (4) Draw the line from V through Z. This line bisects the angle. Example: a 70° angle is bisected into two angles of 35°.",
      ],
    },
    {
      heading: "4. Bisecting a line segment",
      paragraphs: [
        "To find the midpoint of a segment AB, and to draw its perpendicular bisector, open the compasses to more than half of AB. With the point on A, draw arcs above and below AB. With the same radius and the point on B, draw arcs above and below so that they cross the first two arcs. Join the two crossing points. The line crosses AB at its midpoint at right angles.",
      ],
    },
    {
      heading: "5. Constructing 60°, 90°, 30° and 45°",
      paragraphs: [
        "A 60° angle: draw a line AB. With the point on A, draw an arc that cuts AB at X. With the same radius and the point on X, draw an arc that crosses the first arc at Y. Join AY. Angle YAB is 60°, because triangle AXY is equilateral and all its angles are 60°.",
        "A 90° angle at a point P on a line: with the point on P, draw an arc that cuts the line on both sides at X and Y. With the point on X, and then on Y, draw arcs of equal radius above the line that cross at Z. The line PZ is perpendicular to the line, so it makes an angle of 90°.",
        "Once you have 60° and 90°, you can construct the angles that are half of them. Bisecting a 60° angle gives 30°, and bisecting a 90° angle gives 45°. Adding angles gives others: a 90° angle plus a 45° angle makes 135°.",
      ],
      points: [
        "Triangle from three sides: arcs from the two ends of a side meet at the third vertex.",
        "Bisect: equal arcs from the two arm points meet on the bisector.",
        "60° comes from an equilateral triangle; 30° is half of 60°.",
        "90° is a perpendicular; 45° is half of 90°.",
      ],
    },
    {
      heading: "6. Scale drawing",
      paragraphs: [
        "A scale drawing represents real lengths in a fixed ratio. If the scale is 1 cm to 10 m, a real length of 60 m is drawn as 6 cm. A triangular plot with sides 60 m, 50 m and 40 m therefore becomes a triangle with sides 6 cm, 5 cm and 4 cm. Construct it as in Section 2, then measure any angle you need with a protractor. The construction gives the shape; the protractor is only used to read off the angles afterwards.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A construction uses only a ruler and compasses. A protractor is for checking, not for drawing.",
    "A triangle with sides a, b and c can be drawn only if the longest side is less than the sum of the other two.",
    "In the triangle construction, the arc from A has the length of AC and the arc from B has the length of BC.",
    "The two arcs in a bisector must have the same radius, so that the crossing point is the same distance from both arms.",
    "A 60° angle comes from an equilateral triangle, where every angle is 60°.",
    "Bisecting an angle halves it: 60° becomes 30° and 90° becomes 45°.",
    "Keep the compass point fixed on the centre while you draw each arc.",
  ],
  summary:
    "A construction uses an unmarked ruler and a pair of compasses only. A triangle with three given sides is built from two arcs that meet at the third vertex, and it can exist only if the longest side is less than the sum of the other two. An angle is bisected by equal arcs from the two arm points. A 60° angle comes from an equilateral triangle and a 90° angle from a perpendicular; bisecting them gives 30° and 45°. Scale drawings apply the same steps to real plots.",
  quick: {
    intro: "Week 1 revision sheet. Learn the tools, then the four constructions.",
    blocks: [
      {
        heading: "1. Tools",
        points: [
          "Ruler (for lines) and compasses (for arcs) only.",
          "Protractor: for checking only.",
        ],
      },
      {
        heading: "2. Triangle from sides",
        points: [
          "Draw the longest side first, if it is given.",
          "Arc from A with radius AC; arc from B with radius BC; the crossing point is C.",
          "Possible only if the longest side is less than the sum of the other two.",
        ],
      },
      {
        heading: "3. Angles",
        points: [
          "Bisect: equal arcs from the arm points meet on the bisector.",
          "60°: equilateral triangle. 90°: perpendicular.",
          "30° = half of 60°; 45° = half of 90°.",
        ],
        warning: "Bisecting halves an angle; it does not double it.",
      },
    ],
    likely: [
      { question: "Name the two instruments used in a construction.", answer: "A ruler (for lines) and a pair of compasses." },
      { question: "Can a triangle have sides 7 cm, 4 cm and 2 cm?", answer: "No: 4 + 2 = 6 is less than 7." },
      { question: "How do you construct 30°?", answer: "Construct 60° and bisect it." },
      { question: "How do you construct 45°?", answer: "Construct 90° and bisect it." },
      { question: "What angle is made by a 90° angle and a 45° angle placed side by side?", answer: "135°." },
      { question: "What type of triangle has all angles 60°?", answer: "An equilateral triangle." },
      { question: "What radius must the two arcs have when bisecting an angle?", answer: "The same radius." },
      { question: "A scale is 1 cm to 10 m. What length on the drawing represents 50 m?", answer: "5 cm." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which instruments are used in a geometrical construction?", options: ["A ruler and a protractor", "A ruler and a pair of compasses", "A pair of compasses and a protractor", "A set square and a protractor"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "For a triangle with sides 3 cm and 4 cm, which length for the third side is possible?", options: ["8 cm", "7 cm", "6 cm", "1 cm"], answer: "C", explanation: "The third side must be more than 4 − 3 = 1 cm and less than 3 + 4 = 7 cm." },
    { number: 3, kind: "Objective", prompt: "Bisecting a 70° angle gives two angles of", options: ["17.5°", "35°", "70°", "140°"], answer: "B" },
    { number: 4, kind: "Objective", prompt: "Bisecting a 90° angle gives an angle of", options: ["30°", "45°", "60°", "135°"], answer: "B" },
    { number: 5, kind: "Objective", prompt: "Which construction gives an angle of 30°?", options: ["Bisecting a 90° angle", "Adding 60° and 90°", "Bisecting a 60° angle", "Drawing 45° and 60° together"], answer: "C" },
    { number: 6, kind: "Objective", prompt: "The angles of an equilateral triangle are each", options: ["30°", "45°", "60°", "90°"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "When bisecting an angle, the two arcs drawn from the points on the arms must have", options: ["different radii", "a radius equal to the angle", "the same radius", "a radius of 90°"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Triangle ABC has AB = 6 cm, AC = 4 cm and BC = 5 cm. To fix the vertex C, which arcs are drawn?", options: ["Arcs from A of radius 4 cm and from B of radius 5 cm", "Arcs from A of radius 5 cm and from B of radius 4 cm", "An arc from C of radius 6 cm", "Arcs from A and B both of radius 6 cm"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "Can a triangle be drawn with sides 7 cm, 4 cm and 2 cm?", options: ["Yes, always", "Yes, if it is isosceles", "Yes, if it has a right angle", "No, because 4 + 2 is less than 7"], answer: "D" },
    { number: 10, kind: "Objective", prompt: "Which pair of angles can be added to give 135°?", options: ["60° and 60°", "30° and 60°", "45° and 45°", "90° and 45°"], answer: "D" },
    { number: 11, kind: "Objective", prompt: "The angle that is half of 80° is", options: ["20°", "40°", "80°", "160°"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "A construction in this scheme uses", options: ["only a protractor", "a calculator", "a ruler, a protractor and a calculator", "only a ruler and compasses"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "In a scale drawing with the scale 1 cm to 5 m, a length of 40 m is drawn as", options: ["0.8 cm", "4 cm", "8 cm", "20 cm"], answer: "C" },
    { number: 14, kind: "Objective", prompt: "The perpendicular at a point on a line makes an angle of", options: ["90°", "60°", "45°", "30°"], answer: "A" },
    { number: 15, kind: "Objective", prompt: "The angle formed by two equal arcs meeting at the apex of an equilateral triangle is", options: ["120°", "60°", "45°", "30°"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "Construct triangle ABC with AB = 6 cm, BC = 5 cm and CA = 4 cm. Describe the steps, and state whether the triangle can exist before you draw it.", answer: "Check: 6 < 5 + 4 = 9, so the triangle exists. Draw AB = 6 cm. With compasses set to 4 cm and the point on A, draw an arc above AB. With the compasses set to 5 cm and the point on B, draw an arc crossing the first. The crossing point is C. Join AC and BC." },
    { number: 17, kind: "Theory", prompt: "Construct an angle of 60° at a point A on a line, and then bisect it. State the angle you obtain, and say how you would check it.", answer: "Draw a line through A. With the point on A, draw an arc cutting the line at X. With the same radius and the point on X, draw an arc crossing the first at Y. Join AY, giving 60°. Bisect angle YAX by equal arcs from the points on its arms, giving 30°. Check with a protractor: the angle should read 30°." },
    { number: 18, kind: "Theory", prompt: "Explain how you would construct a 90° angle at a point P on a straight line, and then construct an angle of 45° from it.", answer: "With the compass point on P, draw an arc cutting the line at X and Y. With equal radii from X and then Y, draw arcs above the line that cross at Z. Join PZ, giving 90°. Bisect the 90° angle with equal arcs from the points on its arms, giving 45°." },
    { number: 19, kind: "Theory", prompt: "A triangular plot has sides 60 m, 50 m and 40 m. Using a scale of 1 cm to 10 m, state the lengths to be drawn and describe how the scale drawing is constructed.", answer: "The lengths on the drawing are 6 cm, 5 cm and 4 cm. Draw the 6 cm side first, then use arcs of 4 cm from one end and 5 cm from the other to fix the third vertex, as in a triangle from three sides." },
    { number: 20, kind: "Theory", prompt: "A student says: ‘I can construct a triangle with sides 3 cm, 4 cm and 8 cm because all three sides are given.’ Is the student correct? Give a reason.", answer: "No. The longest side must be less than the sum of the other two, but 8 is not less than 3 + 4 = 7. The arcs of 3 cm from one end and 4 cm from the other end would not meet, so no triangle exists." },
  ] as PracticeQuestion[],
};
