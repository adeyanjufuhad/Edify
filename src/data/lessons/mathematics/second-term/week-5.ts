import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const mat2Week5: Lesson = {
  id: "ss1-second-mathematics-week-5",
  week: "Week 05",
  title: "Trigonometric ratios in a right-angled triangle",
  subtitle: "Name the sides of a right-angled triangle, use sine, cosine and tangent to find sides and angles, and choose the right ratio for each problem.",
  source: "Written by Edify for the SS1 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Name the hypotenuse, the opposite side and the adjacent side with respect to a given angle.",
    "Define sine, cosine and tangent as ratios of the sides of a right-angled triangle.",
    "Find an unknown side of a right-angled triangle, using a calculator or tables.",
    "Find an unknown angle from two sides.",
    "Choose the correct ratio from the two sides that are known.",
  ],
  sections: [
    {
      heading: "1. Naming the sides",
      paragraphs: [
        "In a right-angled triangle, the side opposite the right angle is the hypotenuse. It is always the longest side. For any other angle θ, the side opposite θ is the opposite side, and the side next to θ, which is not the hypotenuse, is the adjacent side. The names depend on the angle: the same side can be opposite one angle and adjacent to the other.",
      ],
    },
    {
      heading: "2. Sine, cosine and tangent",
      paragraphs: [
        "sin θ = opposite ÷ hypotenuse; cos θ = adjacent ÷ hypotenuse; tan θ = opposite ÷ adjacent. A memory aid is SOH CAH TOA. These ratios depend only on the angle, not on the size of the triangle, so the same angle always gives the same ratios.",
        "Example: in a right triangle with sides 3, 4 and 5, let θ be the angle opposite the side of length 3. Then sin θ = 3/5, cos θ = 4/5 and tan θ = 3/4. The angle opposite 4 has sin = 4/5 and cos = 3/5, so its sine is the cosine of the other angle. The two acute angles of a right triangle add up to 90°, which is why this happens.",
      ],
    },
    {
      heading: "3. Finding a side",
      paragraphs: [
        "Choose the ratio that links the side you want with the side you know. The side opposite an angle, with the hypotenuse known, is hypotenuse × sin θ. The side adjacent to an angle, with the hypotenuse known, is hypotenuse × cos θ.",
        "Example: the hypotenuse is 10 cm and θ = 35°. The opposite side is 10 sin 35° = 10 × 0.5736 = 5.74 cm, and the adjacent side is 10 cos 35° = 10 × 0.8192 = 8.19 cm. Example: the side opposite θ = 40° is 12 cm. The hypotenuse is 12 ÷ sin 40° = 12 ÷ 0.6428 = 18.67 cm, and the adjacent side is 12 ÷ tan 40° = 12 ÷ 0.8391 = 14.30 cm.",
      ],
      diagram: "Draw a right-angled triangle with the right angle at the bottom-right corner. Mark the angle θ at the bottom-left. Label the hypotenuse on the slanting side, the opposite side on the vertical side and the adjacent side on the horizontal base.",
    },
    {
      heading: "4. Finding an angle",
      paragraphs: [
        "When two sides are known, the ratio of those sides gives the value of a trigonometric ratio, and the angle is found by the inverse function (sin⁻¹, cos⁻¹ or tan⁻¹) on a calculator or from the tables. Example: the opposite side is 2.5 cm and the adjacent side is 4 cm. Then tan θ = 2.5 ÷ 4 = 0.625, so θ = tan⁻¹ 0.625 ≈ 32°.",
        "Example: the opposite side is 5 cm and the hypotenuse is 13 cm. Then sin θ = 5/13 ≈ 0.3846, so θ ≈ 22.6°.",
      ],
    },
    {
      heading: "5. Relationships between the ratios",
      paragraphs: [
        "tan θ = sin θ ÷ cos θ, because (opposite ÷ hypotenuse) ÷ (adjacent ÷ hypotenuse) = opposite ÷ adjacent. Also sin²θ + cos²θ = 1, which comes from Pythagoras’ theorem. Example: if sin θ = 0.6 and cos θ = 0.8, then tan θ = 0.6 ÷ 0.8 = 0.75, and sin²θ + cos²θ = 0.36 + 0.64 = 1.",
      ],
    },
    {
      heading: "6. Choosing the ratio",
      paragraphs: [
        "Name the three sides you know and the one you want. If you know the opposite and the adjacent side, use tan. If you know the hypotenuse and the opposite side, use sin. If you know the hypotenuse and the adjacent side, use cos. Use Pythagoras’ theorem first if you need the third side and the other two are known.",
      ],
      points: [
        "Opposite and adjacent: tan.",
        "Opposite and hypotenuse: sin.",
        "Adjacent and hypotenuse: cos.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The hypotenuse is always opposite the right angle, and it is always the longest side.",
    "The opposite and adjacent sides change when you change the angle. Name them again for each angle.",
    "sin θ and cos θ are never bigger than 1, because the hypotenuse is the longest side.",
    "To find a side, multiply or divide by the ratio. Do not just add or subtract the ratio.",
    "Check that your calculator is in degree mode before using sin, cos or tan.",
    "sin θ = cos (90° − θ). The sine of one acute angle is the cosine of the other.",
  ],
  summary:
    "In a right-angled triangle, the sides are named by their position relative to an angle θ: hypotenuse, opposite and adjacent. sin θ = opposite ÷ hypotenuse, cos θ = adjacent ÷ hypotenuse and tan θ = opposite ÷ adjacent. These ratios find unknown sides when an angle and a side are known, and unknown angles when two sides are known. Choose the ratio from the two sides that are known, and tan θ = sin θ ÷ cos θ links them.",
  quick: {
    intro: "Week 5 revision sheet. Name the sides, then choose the ratio.",
    blocks: [
      {
        heading: "1. Ratios",
        points: [
          "sin θ = opp ÷ hyp.",
          "cos θ = adj ÷ hyp.",
          "tan θ = opp ÷ adj.",
        ],
        memory: "SOH CAH TOA.",
      },
      {
        heading: "2. Finding sides and angles",
        points: [
          "Side = hyp × sin θ (opposite) or hyp × cos θ (adjacent).",
          "Hypotenuse = side ÷ sin θ.",
          "Angle: θ = tan⁻¹(opp ÷ adj), sin⁻¹ or cos⁻¹ as needed.",
        ],
      },
      {
        heading: "3. Values to know",
        points: [
          "10 sin 35° = 5.74; 10 cos 35° = 8.19.",
          "tan 32° ≈ 0.625.",
        ],
        warning: "Check the mode of your calculator: degrees, not radians.",
      },
    ],
    likely: [
      { question: "Define sin θ in a right-angled triangle.", answer: "Opposite ÷ hypotenuse." },
      { question: "A right triangle has opposite 5 and hypotenuse 13. Find sin θ.", answer: "5/13." },
      { question: "The hypotenuse is 10 cm and θ = 35°. Find the opposite side.", answer: "5.74 cm." },
      { question: "The opposite side is 2.5 cm and the adjacent side is 4 cm. Find θ.", answer: "About 32°." },
      { question: "Write tan θ in terms of sin θ and cos θ.", answer: "tan θ = sin θ ÷ cos θ." },
      { question: "Which ratio links the opposite and adjacent sides?", answer: "Tangent." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "In a right-angled triangle, the side opposite the right angle is called the", options: ["hypotenuse", "adjacent", "opposite", "base"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "In a right triangle with sides 3, 4 and 5, the angle θ is opposite the side 3. Then sin θ is", options: ["3/5", "4/5", "3/4", "4/3"], answer: "A" },
    { number: 3, kind: "Objective", prompt: "In the same triangle, cos θ is", options: ["3/4", "4/5", "3/5", "5/4"], answer: "B" },
    { number: 4, kind: "Objective", prompt: "In the same triangle, tan θ is", options: ["3/5", "4/3", "3/4", "5/4"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "A right triangle has hypotenuse 13 and opposite side 5 for an angle θ. Then sin θ is", options: ["5/13", "12/13", "5/12", "12/5"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "For the same triangle, the adjacent side is 12 and cos θ is", options: ["5/13", "12/13", "5/12", "13/12"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "In a right triangle with hypotenuse 10 cm, the side opposite an angle of 35° is (sin 35° = 0.5736)", options: ["5.74 cm", "8.19 cm", "7.00 cm", "10.00 cm"], answer: "A" },
    { number: 8, kind: "Objective", prompt: "The side adjacent to an angle of 35° in a right triangle with hypotenuse 10 cm is (cos 35° = 0.8192)", options: ["5.74 cm", "8.19 cm", "7.00 cm", "12.21 cm"], answer: "B" },
    { number: 9, kind: "Objective", prompt: "The hypotenuse of a right triangle whose side opposite 40° is 12 cm is (sin 40° = 0.6428)", options: ["7.71 cm", "18.67 cm", "14.30 cm", "9.00 cm"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "If tan θ = 0.625, then θ is approximately", options: ["25°", "32°", "58°", "38°"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "A right triangle has opposite side 12 cm for an angle of 40° (tan 40° = 0.8391). The adjacent side is", options: ["14.30 cm", "10.07 cm", "9.20 cm", "16.10 cm"], answer: "A" },
    { number: 12, kind: "Objective", prompt: "Which expression is equal to sin 40°?", options: ["cos 40°", "cos 50°", "tan 40°", "sin 50°"], answer: "B" },
    { number: 13, kind: "Objective", prompt: "tan θ is equal to", options: ["sin θ × cos θ", "sin θ ÷ cos θ", "cos θ ÷ sin θ", "sin θ + cos θ"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "The value of sin²θ + cos²θ is", options: ["0", "1", "2", "sin 2θ"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "To find the angle when the opposite and adjacent sides are known, you use", options: ["sin", "cos", "tan", "Pythagoras only"], answer: "C" },
    { number: 16, kind: "Theory", prompt: "In triangle ABC, the angle at B is a right angle. AB = 7 cm, BC = 24 cm and AC = 25 cm. Find sin C, cos C and tan C.", answer: "The side opposite C is AB = 7 cm; the side adjacent to C is BC = 24 cm; the hypotenuse is AC = 25 cm. So sin C = 7/25, cos C = 24/25 and tan C = 7/24. Check: 7² + 24² = 49 + 576 = 625 = 25²." },
    { number: 17, kind: "Theory", prompt: "A right-angled triangle has hypotenuse 15 cm and one acute angle 50°. Find the side opposite the 50° angle, to 2 decimal places (sin 50° = 0.7660).", answer: "Opposite = 15 × sin 50° = 15 × 0.7660 = 11.49 cm." },
    { number: 18, kind: "Theory", prompt: "In a right-angled triangle, the two sides that form the right angle are 2.5 cm and 4 cm, with the 2.5 cm side opposite an angle θ. Find θ to the nearest degree.", answer: "tan θ = opposite ÷ adjacent = 2.5 ÷ 4 = 0.625. θ = tan⁻¹ 0.625 ≈ 32°." },
    { number: 19, kind: "Theory", prompt: "A ladder 5 m long leans against a vertical wall, with its foot 3 m from the wall. Find the angle the ladder makes with the ground, to the nearest degree, and the height it reaches on the wall.", answer: "The ladder is the hypotenuse (5 m) and the distance from the wall is adjacent to the angle at the ground (3 m). cos θ = 3/5 = 0.6, so θ ≈ 53°. The height is the opposite side: by Pythagoras, √(5² − 3²) = √16 = 4 m." },
    { number: 20, kind: "Theory", prompt: "Show that sin 40° = cos 50° using a right-angled triangle with angles 40° and 50°.", answer: "In a right triangle with angles 40° and 50° (and a right angle), sin 40° = opposite(40°) ÷ hypotenuse. The side adjacent to 50° is the side opposite 40°, and cos 50° = adjacent(50°) ÷ hypotenuse. These are the same side over the same hypotenuse, so sin 40° = cos 50°." },
  ] as PracticeQuestion[],
};
