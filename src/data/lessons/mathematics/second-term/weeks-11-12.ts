import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const mat2Weeks1112: Lesson = {
  id: "ss1-second-mathematics-weeks-11-12",
  week: "Weeks 11–12",
  title: "Revision & examination",
  subtitle: "Pull together Weeks 1 to 10: constructions, loci, proofs, riders, trigonometry, the unit circle and the graphs, with a 30-question mock paper.",
  source: "Written by Edify as revision for the SS1 Second Term Mathematics scheme of work. The revision notes and the mock examination are original.",
  objectives: [
    "Recall the constructions and the loci used in Weeks 1 and 2.",
    "Use the angle facts and the proofs of Weeks 3 and 4.",
    "Find exact trigonometric values and solve problems with right-angled triangles.",
    "Read and draw the sine, cosine and tangent graphs, and solve equations from them.",
    "Sit a timed mock paper and use the results to choose what to revise before the examination.",
  ],
  sections: [
    {
      heading: "1. Key methods by week",
      paragraphs: [
        "Weeks 1 and 2, constructions and loci: a triangle from three sides is drawn with two arcs that meet at the third vertex, and it exists only if the longest side is less than the sum of the other two. An angle is bisected with equal arcs from the arm points. A 60° angle comes from an equilateral triangle, a 90° angle from a perpendicular, and 30° and 45° by bisection. The locus of points equidistant from two points is the perpendicular bisector; from two lines, the angle bisector; a fixed distance from a point, a circle; and a fixed distance from a line, two parallel lines.",
        "Weeks 3 and 4, proofs: the angles of a triangle add up to 180° (draw a line through a vertex parallel to the opposite side); an exterior angle equals the sum of the two interior opposite angles; the angle sum of an n-sided polygon is (n − 2) × 180°; the four congruence conditions are SSS, SAS, ASA and RHS; the diagonals of a parallelogram bisect each other; and DE ∥ BC gives AD/DB = AE/EC.",
        "Weeks 5 to 8, trigonometry: name the hypotenuse, opposite and adjacent sides; sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent. Use the exact values of 30°, 45° and 60° without a calculator. For problems, draw the triangle first, put the ladder, rope or line of sight as the hypotenuse, and choose the ratio. On the unit circle, cos θ and sin θ are the x- and y-coordinates, and the signs depend on the quadrant.",
        "Weeks 9 and 10, graphs: the sine and cosine graphs have amplitude 1 and period 360°; the sine graph starts at 0 and the cosine graph starts at 1; the tangent graph has period 180° and asymptotes at 90° and 270°. Solutions of sin θ = k, cos θ = k and tan θ = k are read from the graphs or from the unit circle.",
      ],
    },
    {
      heading: "2. Formula and method sheet",
      paragraphs: [
        "Copy this out from memory every day for a week before the examination.",
      ],
      points: [
        "Interior angle sum of a polygon: (n − 2) × 180°. Exterior angle sum: 360°.",
        "Triangle angle sum: 180°. Exterior angle: the sum of the two interior opposite angles.",
        "Congruence: SSS, SAS (angle between), ASA (side between), RHS (right-angled triangles).",
        "Intercept theorem: AD/DB = AE/EC when DE ∥ BC.",
        "sin θ = opp ÷ hyp; cos θ = adj ÷ hyp; tan θ = opp ÷ adj = sin θ ÷ cos θ.",
        "30°: 1/2, √3/2, √3/3. 45°: √2/2, √2/2, 1. 60°: √3/2, 1/2, √3.",
        "Unit circle: P = (cos θ, sin θ); sin² θ + cos² θ = 1. Quadrant 1: all positive; 2: sine; 3: tangent; 4: cosine.",
        "sin (180° − θ) = sin θ; cos (180° − θ) = −cos θ; cos (360° − θ) = cos θ.",
        "Sine: amplitude 1, period 360°. Cosine: amplitude 1, period 360°. Tangent: period 180°, asymptotes at 90° and 270°.",
      ],
    },
    {
      heading: "3. Common mistakes to avoid",
      paragraphs: [
        "Use the perpendicular bisector when the question asks for the bisector of an angle, or the other way round. Forget that AAA does not prove congruence. Name the triangles in the wrong order in a congruence statement. Use the angle at the wrong vertex in an exterior angle. Take the hypotenuse to be the side adjacent to the angle. Mix up sin 30° and sin 60°, or cos 60° and sin 60°. Give the sign of a ratio from the acute angle instead of the quadrant. Read the period of tan θ as 360°. Solve a trigonometric equation with only one solution in 0° to 360°, when there are two. Leave a surd in a denominator in a final answer. Skip the check, which would catch most of these.",
      ],
    },
    {
      heading: "4. Exam technique",
      paragraphs: [
        "Read each question twice and underline the command words. ‘Construct’ means use only a ruler and compasses and leave the arcs visible. ‘Prove’ or ‘show that’ means each step needs a reason. ‘Evaluate’ asks for a number, and ‘exact value’ asks for a surd or a fraction. ‘Solve for 0° ≤ θ < 360°’ asks for every solution in that range. ‘Give your answer to the nearest degree’ asks for a rounded value. Show all your steps, because most marks are for method.",
        "In objective papers, answer the questions you are sure of first and mark any you skip, then return. Use the options to help: check each one against the question, or substitute it in. In theory questions, check an exact value by a second method whenever there is time.",
      ],
    },
    {
      heading: "5. Using the mock paper",
      paragraphs: [
        "The 30 questions on this page form a mock paper. Try the 22 objective questions in about 30 minutes without help, then check your answers. Next, write full answers to the 8 theory questions in about 60 minutes before looking at the model answers. Mark yourself honestly, list the weeks in which you lost marks, and go back to those lessons before the examination.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A triangle exists only if the longest side is less than the sum of the other two.",
    "Bisecting halves an angle: 60° becomes 30°, and 90° becomes 45°.",
    "The locus of points equidistant from two points is a line, not a point.",
    "AAA does not prove congruence. SAS needs the angle between the two sides.",
    "The sum of the interior angles of a polygon is (n − 2) × 180°.",
    "sin 30° = 1/2 but sin 60° = √3/2. Learn the table.",
    "The sine and cosine graphs repeat every 360°. The tangent graph repeats every 180°.",
    "For a trigonometric equation in 0° to 360°, there are usually two answers. Find both.",
  ],
  summary:
    "This revision brings together Weeks 1 to 10: constructions and loci, the proofs of the angle facts and the riders, the intercept theorem, the sine, cosine and tangent ratios of a right-angled triangle, exact values, problems with elevation and depression, the unit circle, and the graphs of sine, cosine and tangent. Learn the formula sheet, watch for the common mistakes, set out your work clearly, and use the mock paper to decide where to revise before the examination.",
  quick: {
    intro: "A quick tour of the whole term. If a line is not clear, go back to that week.",
    blocks: [
      {
        heading: "1. Constructions and loci (Weeks 1–2)",
        points: [
          "Triangle from sides; bisect; 60°, 90°, 30°, 45°.",
          "Locus: two points → perpendicular bisector; two lines → angle bisector; fixed distance → circle or parallel lines.",
        ],
      },
      {
        heading: "2. Proofs (Weeks 3–4)",
        points: [
          "Triangle angles: 180°. Exterior angle: sum of two opposite angles.",
          "Congruence: SSS, SAS, ASA, RHS. Parallelogram: diagonals bisect each other.",
          "Intercept: AD/DB = AE/EC.",
        ],
      },
      {
        heading: "3. Trigonometry and graphs (Weeks 5–10)",
        points: [
          "SOH CAH TOA; exact values of 30°, 45°, 60°.",
          "Unit circle: (cos θ, sin θ); signs by quadrant.",
          "Graphs: sine and cosine period 360°; tangent period 180°.",
        ],
        memory: "Draw first, then choose the ratio.",
      },
    ],
    likely: [
      { question: "Which two arcs fix the third vertex of a triangle with sides 5, 4 and 3 cm?", answer: "Arcs from the ends of the 5 cm side, of radii 4 cm and 3 cm." },
      { question: "What is the sum of the interior angles of a pentagon?", answer: "540°." },
      { question: "Name the four congruence conditions.", answer: "SSS, SAS, ASA and RHS." },
      { question: "AD = 2 cm, DB = 3 cm and AE = 4 cm. Find EC.", answer: "6 cm." },
      { question: "Find cos 150° exactly.", answer: "−√3/2." },
      { question: "Solve sin θ = −1/2 for 0° ≤ θ < 360°.", answer: "210° or 330°." },
      { question: "What is the period of tan θ?", answer: "180°." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The angle obtained by bisecting a 120° angle is", options: ["30°", "60°", "120°", "240°"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "The sum of the interior angles of a pentagon is", options: ["360°", "450°", "540°", "720°"], answer: "C" },
    { number: 3, kind: "Objective", prompt: "Each exterior angle of a regular hexagon is", options: ["120°", "72°", "60°", "30°"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "The locus of points equidistant from A and B is", options: ["the bisector of angle AB", "a circle centred on A", "a line through A parallel to B", "the perpendicular bisector of AB"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "In a triangle, two interior opposite angles are 35° and 80°. The exterior angle at the third vertex is", options: ["45°", "115°", "125°", "145°"], answer: "B" },
    { number: 6, kind: "Objective", prompt: "The angles of a triangle are 2x, 3x and 4x. The value of x is", options: ["15°", "20°", "25°", "30°"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "In triangle ABC, DE ∥ BC, with AD = 2 cm, DB = 3 cm and AE = 4 cm. The length EC is", options: ["10 cm", "8 cm", "6 cm", "4 cm"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "In parallelogram ABCD, ∠A = 65°. The angle ∠B is", options: ["245°", "115°", "90°", "65°"], answer: "B" },
    { number: 9, kind: "Objective", prompt: "The exact value of sin 45° + cos 45° is", options: ["√2", "1", "√2/2", "2"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "The exact value of tan 60° ÷ sin 60° is", options: ["1/2", "1", "√3", "2"], answer: "D" },
    { number: 11, kind: "Objective", prompt: "The exact value of cos 150° is", options: ["√3/2", "−√3/2", "1/2", "−1/2"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "The exact value of sin 210° is", options: ["−1/2", "1/2", "√3/2", "−√3/2"], answer: "A" },
    { number: 13, kind: "Objective", prompt: "The solutions of sin θ = 1/2 for 0° ≤ θ ≤ 360° are", options: ["30° and 150°", "30° only", "60° and 120°", "45° and 135°"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "The solutions of cos θ = 0 for 0° ≤ θ ≤ 360° are", options: ["0° and 180°", "45° and 225°", "60° and 300°", "90° and 270°"], answer: "D" },
    { number: 15, kind: "Objective", prompt: "The period of y = tan θ is", options: ["720°", "360°", "180°", "90°"], answer: "C" },
    { number: 16, kind: "Objective", prompt: "The amplitude of y = 4 sin θ is", options: ["360", "4", "1", "1/4"], answer: "B" },
    { number: 17, kind: "Objective", prompt: "The range of y = cos θ + 3 is", options: ["−1 to 1", "3 to 5", "−3 to 3", "2 to 4"], answer: "D" },
    { number: 18, kind: "Objective", prompt: "The period of y = sin 2θ is", options: ["720°", "360°", "180°", "90°"], answer: "C" },
    { number: 19, kind: "Objective", prompt: "A regular polygon has exterior angles of 30°. The number of its sides is", options: ["6", "10", "12", "15"], answer: "C" },
    { number: 20, kind: "Objective", prompt: "Two triangles are congruent when two sides and the angle between them are equal. This is the condition", options: ["SAS", "SSS", "AAA", "SSA"], answer: "A" },
    { number: 21, kind: "Objective", prompt: "In triangle ABC, DE ∥ BC, AB = 10 cm, AD = 4 cm and AC = 12 cm. The length AE is", options: ["4.8 cm", "5 cm", "6 cm", "7.5 cm"], answer: "A" },
    { number: 22, kind: "Objective", prompt: "The locus of points 3 cm from a straight line is", options: ["a circle of radius 3 cm", "one line", "a point", "two lines parallel to the given line, 3 cm away"], answer: "D" },
    { number: 23, kind: "Theory", prompt: "Construct triangle ABC with AB = 5 cm, BC = 4 cm and CA = 3 cm. Show that the triangle can exist, and describe the construction.", answer: "Check: 3 + 4 = 7 > 5, so the triangle exists. Draw AB = 5 cm. With compasses set to 3 cm and the point on A, draw an arc. With compasses set to 4 cm and the point on B, draw an arc crossing the first. The crossing point is C. Join AC and BC." },
    { number: 24, kind: "Theory", prompt: "Construct a parallelogram PQRS with PQ = 5 cm, PS = 3 cm and ∠QPS = 60°. State the lengths of QR and RS.", answer: "Draw PQ = 5 cm. At P, construct 60° and mark PS = 3 cm along its arm. With the point on Q, draw an arc of 3 cm; with the point on S, draw an arc of 5 cm. Their crossing point is R. Join QR and SR. In a parallelogram, QR = PS = 3 cm and RS = PQ = 5 cm." },
    { number: 25, kind: "Theory", prompt: "Prove that the sum of the interior angles of a quadrilateral is 360°.", answer: "Draw a diagonal that lies inside the quadrilateral, dividing it into two triangles. The angles of each triangle add up to 180°, so the two triangles together have 360°. These angles are exactly the interior angles of the quadrilateral, because the diagonal splits the angles at its two ends." },
    { number: 26, kind: "Theory", prompt: "In triangle ABC, DE ∥ BC, with D on AB and E on AC. AD = 6 cm, AB = 10 cm and AC = 15 cm. Find AE and EC.", answer: "AE/AC = AD/AB, so AE = 15 × 6 ÷ 10 = 9 cm. Then EC = AC − AE = 15 − 9 = 6 cm." },
    { number: 27, kind: "Theory", prompt: "A ladder 8 m long leans against a wall and makes 60° with the ground. Find the height reached on the wall and the distance of the foot from the wall.", answer: "Height = 8 sin 60° = 8 × √3/2 = 4√3 m (about 6.93 m). Distance from the wall = 8 cos 60° = 8 × 1/2 = 4 m." },
    { number: 28, kind: "Theory", prompt: "Evaluate cos 30° tan 60° − sin 60°, giving your answer in its simplest exact form.", answer: "cos 30° tan 60° = (√3/2)(√3) = 3/2. Subtracting sin 60° = √3/2 gives 3/2 − √3/2 = (3 − √3)/2." },
    { number: 29, kind: "Theory", prompt: "Solve 2 sin θ = −√3 for 0° ≤ θ < 360°.", answer: "sin θ = −√3/2. The acute angle is 60°, and sine is negative in the third and fourth quadrants. So θ = 180° + 60° = 240° or θ = 360° − 60° = 300°." },
    { number: 30, kind: "Theory", prompt: "Sketch the graph of y = 2 + cos θ for 0° ≤ θ ≤ 360°. State its maximum and minimum values and the angles at which they occur.", answer: "The graph has the shape of the cosine curve moved up by 2. Its maximum is 3, at θ = 0° and θ = 360°, where cos θ = 1. Its minimum is 1, at θ = 180°, where cos θ = −1. The graph has period 360° and is never below 1 or above 3." },
  ] as PracticeQuestion[],
};
