import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondMathematicsWeek5: Lesson = {
  id: "ss2-second-mathematics-week-5",
  week: "Week 05",
  title: "Trigonometry: the sine and cosine rules",
  subtitle: "Derive the sine rule and the cosine rule, use them to find sides and angles, and choose the right rule for a problem.",
  source: "Written by Edify for the SS2 Second Term Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Derive the sine rule from the altitude of a triangle, and state it.",
    "Use the sine rule to find a side or an angle of a triangle.",
    "Derive the cosine rule and state it for each angle.",
    "Use the cosine rule to find a side or an angle when the information is given.",
    "Sketch a triangle from a word problem and choose between the sine rule and the cosine rule.",
  ],
  sections: [
    {
      heading: "1. Labelling a triangle and the sine rule",
      paragraphs: [
        "In triangle ABC, the side opposite angle A is a, the side opposite B is b, and the side opposite C is c. Always label the sides so that each side is opposite its angle, because the rules depend on this.",
        "The sine rule states that a/sin A = b/sin B = c/sin C. To derive it, draw the altitude h from C perpendicular to AB. In the right-angled triangle with the side b, h = b sin A. In the other right-angled triangle, h = a sin B. Since both equal h, b sin A = a sin B. Dividing both sides by sin A sin B gives a/sin A = b/sin B. The same method with a second altitude gives the third ratio.",
      ],
      diagram: "Draw triangle ABC with A at the bottom left, B at the bottom right and C at the top. Label the sides a (opposite A), b (opposite B) and c (opposite C). Draw the altitude from C down to AB and label it h.",
    },
    {
      heading: "2. Using the sine rule",
      paragraphs: [
        "Example 1: in triangle ABC, a = 5, A = 30° and B = 60°. Find b. Step 1: a/sin A = 5/sin 30° = 5/(1/2) = 10. Step 2: b/sin B = 10, so b = 10 × sin 60° = 10 × √3/2 = 5√3 ≈ 8.66. Check: the second triangle ratio gives the same value, because c = 10 × sin C, and the angle sum gives C = 90°, so c = 10. Then the three ratios all equal 10.",
        "Example 2: in triangle PQR, p = 6 cm, P = 45° and Q = 60°. Find q. Step 1: p/sin P = 6/(√2/2) = 12/√2 = 6√2. Step 2: q = 6√2 × sin 60° = 6√2 × √3/2 = 3√6 ≈ 7.35 cm. Check: the ratio q/sin Q = 3√6/(√3/2) = 6√2 equals p/sin P = 6√2, so the two ratios agree.",
      ],
      points: [
        "Use the sine rule only when you know a side and its opposite angle.",
        "The angles of a triangle add to 180°.",
      ],
    },
    {
      heading: "3. The cosine rule",
      paragraphs: [
        "The cosine rule states that a² = b² + c² − 2bc cos A. It can also be written for b and c: b² = a² + c² − 2ac cos B and c² = a² + b² − 2ab cos C. Use it when you know two sides and the angle between them, or when you know all three sides.",
        "Derivation: drop the altitude from C to AB. If A is acute, the foot of the altitude is at a distance b cos A from A, so the other part of AB has length c − b cos A. Pythagoras in the two right-angled triangles gives a² = h² + (c − b cos A)², where h = b sin A. Expanding, a² = b² sin²A + c² − 2bc cos A + b² cos²A. Since sin²A + cos²A = 1, a² = b² + c² − 2bc cos A.",
        "Example: in triangle ABC, b = 8, c = 5 and A = 60°. Find a. Step 1: a² = 8² + 5² − 2 × 8 × 5 × cos 60° = 64 + 25 − 80 × ½ = 89 − 40 = 49. Step 2: a = √49 = 7. Check: the triangle with sides 7, 8 and 5 has angle A = 60°, as Section 4 shows.",
      ],
    },
    {
      heading: "4. Finding an angle with the cosine rule",
      paragraphs: [
        "Rearrange the cosine rule to find an angle: cos A = (b² + c² − a²)/(2bc). When all three sides are known, this gives the angle directly.",
        "Example: a = 7, b = 8 and c = 5. Step 1: cos A = (8² + 5² − 7²)/(2 × 8 × 5) = (64 + 25 − 49)/80 = 40/80 = ½. Step 2: A = 60°, since cos 60° = ½. Check: substitute back into the rule: 7² = 8² + 5² − 2 × 8 × 5 × cos 60° = 64 + 25 − 40 = 49, which is correct.",
        "Second example: a = 5, b = 7 and c = 8. Then cos A = (49 + 64 − 25)/(2 × 7 × 8) = 88/112 ≈ 0.7857, so A ≈ 38.2°. Check: cos 38.2° ≈ 0.786, which agrees with 0.7857.",
      ],
    },
    {
      heading: "5. Choosing the right rule",
      paragraphs: [
        "The first step in any trigonometry problem is to decide which rule to use from the information given. Sketch the triangle and mark what you know. The table shows the usual choice.",
        "Two roads leave a junction at 120° to each other. Ada walks 3 km along one road and Bayo walks 5 km along the other. Two sides and the angle between them are known, so use the cosine rule: d² = 3² + 5² − 2 × 3 × 5 × cos 120° = 9 + 25 + 15 = 49, so d = 7 km. Check: 7² = 49, and cos 120° = −½ gives the +15 correctly.",
        "Caution: when two sides and an angle that is not between them are known, the sine rule can give two possible triangles. Check whether a second triangle is possible before you answer.",
      ],
      table: {
        caption: "Which rule to use",
        head: ["Information given", "Rule to use"],
        rows: [
          ["Two angles and one side", "Sine rule"],
          ["Two sides and the angle between them", "Cosine rule to find the third side"],
          ["Three sides", "Cosine rule to find an angle"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The side on the left of a sine ratio is always opposite the angle in the ratio.",
    "The cosine rule reduces to Pythagoras when the angle is 90°, because cos 90° = 0.",
    "The term −2bc cos A is negative for an acute angle and positive for an obtuse angle.",
    "Two sides and the angle between them need the cosine rule; two angles and a side need the sine rule.",
    "When two sides and a non-included angle are given, the sine rule can give two triangles.",
    "cos 120° = −½, so the cosine rule adds the product of the sides.",
  ],
  summary:
    "The sine rule relates each side to the sine of its opposite angle, and it comes from the altitude of the triangle. The cosine rule, from Pythagoras, gives a side from two sides and the angle between them, and gives an angle from three sides. Choose the rule from the information given: two angles and a side use the sine rule, while two sides and the included angle, or three sides, use the cosine rule. Check each answer by substituting back into the rule or by the angle sum.",
  quick: {
    intro: "Week 5 revision sheet. Sine rule and cosine rule.",
    blocks: [
      {
        heading: "1. Sine rule",
        points: [
          "a/sin A = b/sin B = c/sin C.",
          "Use it with two angles and one side, or a side and its opposite angle.",
        ],
      },
      {
        heading: "2. Cosine rule",
        points: [
          "a² = b² + c² − 2bc cos A.",
          "To find an angle: cos A = (b² + c² − a²)/(2bc).",
        ],
        warning: "Subtract a² in the numerator when finding an angle, and do not forget the 2 in the denominator.",
      },
      {
        heading: "3. Choosing the rule",
        points: [
          "Two angles and a side: sine rule.",
          "Two sides and the included angle, or three sides: cosine rule.",
        ],
      },
    ],
    likely: [
      { question: "State the sine rule.", answer: "a/sin A = b/sin B = c/sin C" },
      { question: "State the cosine rule for angle A.", answer: "a² = b² + c² − 2bc cos A" },
      { question: "In a triangle, a = 5, A = 30° and B = 60°. Find b.", answer: "5√3" },
      { question: "A triangle has sides 3, 4 and 5. Find the angle opposite the side 5.", answer: "90°" },
      { question: "Which rule is used for two angles and one side?", answer: "the sine rule" },
      { question: "Find cos 120°.", answer: "−½" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which expression is the sine rule for triangle ABC?", options: ["sin A = a/b", "a/cos A = b/cos B", "a/sin A = b/sin B = c/sin C", "a² = b² + c² − 2bc cos A"], answer: "C", explanation: "The sine rule links each side with the sine of its opposite angle: a/sin A = b/sin B = c/sin C. Check: the cosine rule, the last option, has squares on the left, so it is a different rule." },
    { number: 2, kind: "Objective", prompt: "Which expression is the cosine rule for angle A in triangle ABC?", options: ["a² = b² + c² + 2bc cos A", "a² = b² + c² − 2bc cos A", "a² = b² − c² + 2bc cos A", "a = b + c − cos A"], answer: "B", explanation: "The cosine rule is a² = b² + c² − 2bc cos A, with a minus sign before 2bc cos A. Check: when A = 90°, cos A = 0 and the rule becomes Pythagoras, a² = b² + c²." },
    { number: 3, kind: "Objective", prompt: "In triangle ABC, a = 5 cm, A = 30° and B = 60°. Find b.", options: ["10", "5√3", "5/√3", "5√2"], answer: "B", explanation: "a/sin A = 5/sin 30° = 5/½ = 10. So b = 10 × sin 60° = 10 × √3/2 = 5√3 ≈ 8.66 cm. Check: b/sin B = 5√3/(√3/2) = 10, which equals a/sin A." },
    { number: 4, kind: "Objective", prompt: "In triangle ABC, a = 7, b = 8 and c = 5. Find angle A.", options: ["60°", "45°", "120°", "30°"], answer: "A", explanation: "cos A = (b² + c² − a²)/(2bc) = (64 + 25 − 49)/80 = 40/80 = ½, so A = 60°. Check: 7² = 8² + 5² − 2 × 8 × 5 × cos 60° = 64 + 25 − 40 = 49." },
    { number: 5, kind: "Objective", prompt: "In triangle ABC, b = 8, c = 5 and A = 60°. Find a.", options: ["√89", "7", "9", "√129"], answer: "B", explanation: "a² = 8² + 5² − 2 × 8 × 5 × cos 60° = 64 + 25 − 40 = 49, so a = 7. Check: this is the same triangle as Question 4, which has angle A = 60° and a = 7." },
    { number: 6, kind: "Objective", prompt: "In triangle PQR, angle P = 45°, p = 6 and angle Q = 90°. Find q.", options: ["6", "12", "3√2", "6√2"], answer: "D", explanation: "p/sin P = 6/sin 45° = 6/(√2/2) = 12/√2 = 6√2. Then q = 6√2 × sin 90° = 6√2. Check: the angle R = 180° − 45° − 90° = 45°, so r = p = 6, and Pythagoras gives 6² + 6² = 72 = (6√2)²." },
    { number: 7, kind: "Objective", prompt: "In triangle ABC, angle A = 35° and angle B = 85°. Find angle C.", options: ["120°", "70°", "50°", "60°"], answer: "D", explanation: "The angles of a triangle add to 180°, so C = 180° − 35° − 85° = 60°. Check: 35° + 85° + 60° = 180°." },
    { number: 8, kind: "Objective", prompt: "Which information is enough to begin a problem with the sine rule?", options: ["three sides", "one angle only", "two angles and one side", "two sides and the included angle"], answer: "C", explanation: "The sine rule needs a side and its opposite angle. With two angles, the third angle follows, so one side and its opposite angle are known. Check: three sides and two sides with the included angle both need the cosine rule." },
    { number: 9, kind: "Objective", prompt: "Which information is needed to use the cosine rule to find the third side of a triangle?", options: ["one side only", "two angles and a side", "two sides and the angle between them", "all three angles"], answer: "C", explanation: "The cosine rule for a side needs two sides and the angle between them. Check: two angles and a side give the sine rule, and all three angles without any side give no lengths at all." },
    { number: 10, kind: "Objective", prompt: "In triangle ABC, an altitude of length h is drawn from C to the side AB. Which expression gives h?", options: ["b cos A", "b sin A", "c cos A", "a tan B"], answer: "B", explanation: "In the right-angled triangle formed by the altitude, the side b is the hypotenuse, and the altitude is opposite angle A. So h = b sin A. Check: b sin A and a sin B both give the same h." },
    { number: 11, kind: "Objective", prompt: "What is the value of sin 30°?", options: ["0.5", "0.866", "0.707", "1"], answer: "A", explanation: "sin 30° = ½ = 0.5. Check: sin 60° = √3/2 ≈ 0.866, which is different, so 0.866 is not the answer for 30°." },
    { number: 12, kind: "Objective", prompt: "In triangle ABC, a = 4, b = 4 and angle C = 60°. Find c.", options: ["4", "4√3", "2√2", "8"], answer: "A", explanation: "c² = 4² + 4² − 2 × 4 × 4 × cos 60° = 16 + 16 − 16 = 16, so c = 4. Check: the triangle has two sides of 4 and an angle of 60° between them, so it is equilateral and all three sides are 4." },
    { number: 13, kind: "Objective", prompt: "Two roads leave a junction at an angle of 120°. Ada walks 3 km along one road and Bayo walks 5 km along the other. How far apart are they?", options: ["√34 km", "7 km", "8 km", "√19 km"], answer: "B", explanation: "d² = 3² + 5² − 2 × 3 × 5 × cos 120° = 9 + 25 + 15 = 49, so d = 7 km. Check: cos 120° = −½, so the term −2 × 3 × 5 × cos 120° is +15." },
    { number: 14, kind: "Objective", prompt: "In triangle ABC, a = 10, A = 30° and B = 45°. Find b.", options: ["5√2", "20", "10√3", "10√2"], answer: "D", explanation: "a/sin A = 10/(½) = 20. Then b = 20 × sin 45° = 20 × √2/2 = 10√2 ≈ 14.14. Check: the angle C = 105°, and c = 20 × sin 105° ≈ 19.3, which is a consistent third side." },
    { number: 15, kind: "Objective", prompt: "A triangle has sides 3 cm, 4 cm and 5 cm. What is the angle opposite the 5 cm side?", options: ["90°", "60°", "45°", "120°"], answer: "A", explanation: "cos C = (3² + 4² − 5²)/(2 × 3 × 4) = (9 + 16 − 25)/24 = 0, so C = 90°. Check: 3² + 4² = 5², which is the converse of Pythagoras, so the triangle is right-angled." },
    { number: 16, kind: "Theory", prompt: "Derive the sine rule from the altitude of a triangle. Show each step.", answer: "Let ABC be a triangle with an altitude h from C to the side AB. In the right-angled triangle containing side b, h = b sin A. In the right-angled triangle containing side a, h = a sin B. Equating the two values gives b sin A = a sin B. Dividing both sides by sin A sin B gives a/sin A = b/sin B. Repeating the method with the altitude from A gives a/sin A = c/sin C. Check: with a = 5, A = 30° and B = 60°, both ratios equal 10." },
    { number: 17, kind: "Theory", prompt: "In triangle PQR, p = 6 cm, angle P = 45° and angle Q = 60°. Find q, leaving the answer in surd form, and check it.", answer: "p/sin P = 6/(√2/2) = 6√2. Then q = 6√2 × sin 60° = 6√2 × √3/2 = 3√6 cm. Check: 3√6 ≈ 7.35, and the ratio q/sin Q = 3√6/(√3/2) = 6√2, which equals p/sin P." },
    { number: 18, kind: "Theory", prompt: "In triangle ABC, a = 5 cm, b = 7 cm and c = 8 cm. Find angle A to one decimal place and check your answer.", answer: "cos A = (b² + c² − a²)/(2bc) = (49 + 64 − 25)/(2 × 7 × 8) = 88/112 = 11/14 ≈ 0.7857. So A ≈ 38.2°. Check: substituting back gives a² = 49 + 64 − 2 × 7 × 8 × 0.7857 = 113 − 88 = 25, so a = 5, which is correct." },
    { number: 19, kind: "Theory", prompt: "Explain when the sine rule is used and when the cosine rule is used. Give one example of each.", answer: "The sine rule is used when a side and its opposite angle are known, together with one other angle or side, for example two angles and one side. The cosine rule is used when two sides and the angle between them are known, to find the third side, or when all three sides are known, to find an angle. Example for the sine rule: a = 10, A = 30° and B = 45° give b = 10√2. Example for the cosine rule: two sides 3 and 5 with included angle 120° give the third side 7." },
    { number: 20, kind: "Theory", prompt: "Derive the cosine rule a² = b² + c² − 2bc cos A for an acute angle A, using an altitude. Show each step.", answer: "Drop the altitude from C to AB, with foot D. Since A is acute, AD = b cos A, so BD = c − b cos A. The altitude is h = b sin A. Pythagoras in triangle BDC gives a² = h² + BD² = b² sin²A + (c − b cos A)². Expanding gives a² = b² sin²A + c² − 2bc cos A + b² cos²A. Since sin²A + cos²A = 1, this gives a² = b² + c² − 2bc cos A. Check: with A = 90°, cos A = 0, and the rule is Pythagoras." },
  ] as PracticeQuestion[],
};
