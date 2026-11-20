import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const fm2Weeks12: Lesson = {
  id: "ss1-second-further-mathematics-weeks-1-2",
  week: "Weeks 01–02",
  title: "Trigonometric ratios of special angles; logical reasoning",
  subtitle: "Derive and use the exact sine, cosine and tangent of 30°, 45° and 60°, apply them to problems, and reason with statements, negations and implications.",
  source: "Written by Edify for the SS1 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Derive the exact trigonometric ratios of 30°, 45° and 60° from simple triangles.",
    "Evaluate expressions with special angles without tables or calculators.",
    "Solve right-angled triangle problems using special angles.",
    "Identify statements and form negations, conjunctions, disjunctions and implications.",
    "Write the converse and contrapositive of an implication and use truth tables.",
  ],
  sections: [
    {
      heading: "1. The ratios in a right-angled triangle",
      paragraphs: [
        "For an acute angle θ in a right-angled triangle: sin θ = opposite ÷ hypotenuse, cos θ = adjacent ÷ hypotenuse and tan θ = opposite ÷ adjacent. It follows that tan θ = sin θ ÷ cos θ, and from Pythagoras’ theorem, sin²θ + cos²θ = 1 for every angle.",
      ],
      points: ["sin θ = opp/hyp", "cos θ = adj/hyp", "tan θ = opp/adj = sin θ/cos θ", "sin²θ + cos²θ = 1"],
    },
    {
      heading: "2. 30° and 60° from an equilateral triangle",
      paragraphs: [
        "Take an equilateral triangle of side 2 units. Each angle is 60°. Drop a perpendicular from the top vertex to the base: it bisects the base into two parts of 1 unit and the top angle into two angles of 30°. By Pythagoras, the height is √(2² − 1²) = √3.",
        "In one half: the hypotenuse is 2, the side opposite 30° is 1 and the side opposite 60° is √3. So sin 30° = 1/2, cos 30° = √3/2, tan 30° = 1/√3 = √3/3, and sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3. Notice that sin 30° = cos 60° and cos 30° = sin 60°: the sine of an angle equals the cosine of its complement.",
      ],
    },
    {
      heading: "3. 45° from an isosceles right-angled triangle",
      paragraphs: [
        "Take a right-angled triangle whose two shorter sides are both 1 unit. Its acute angles are both 45°, and its hypotenuse is √(1² + 1²) = √2. So sin 45° = cos 45° = 1/√2 = √2/2 and tan 45° = 1.",
        "At the edges: sin 0° = 0, cos 0° = 1, tan 0° = 0; sin 90° = 1, cos 90° = 0, and tan 90° is undefined, because it would mean dividing by cos 90° = 0.",
      ],
      points: [
        "30°: sin 1/2, cos √3/2, tan √3/3",
        "45°: sin √2/2, cos √2/2, tan 1",
        "60°: sin √3/2, cos 1/2, tan √3",
      ],
    },
    {
      heading: "4. Using the special angles",
      paragraphs: [
        "Substitute the exact values and simplify, keeping surds. Example: sin 60° cos 30° + cos 60° sin 30° = (√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 1. Example: tan²60° − 2 sin²45° = 3 − 2(1/2) = 2. Example: (tan 45° + tan 60°) ÷ (1 − tan 45° tan 60°) = (1 + √3) ÷ (1 − √3). Multiply top and bottom by 1 + √3: (1 + √3)² ÷ (1 − 3) = (4 + 2√3) ÷ (−2) = −2 − √3.",
        "Problems: a ladder 8 m long leans against a wall at 60° to the ground. Its top is 8 sin 60° = 4√3 ≈ 6.93 m up the wall and its foot is 8 cos 60° = 4 m from the wall. In a right-angled triangle with hypotenuse 10 cm and an angle of 30°, the side opposite 30° is 10 × 1/2 = 5 cm.",
      ],
    },
    {
      heading: "5. Logical reasoning",
      paragraphs: [
        "A statement (proposition) is a sentence that is either true or false, but not both: ‘Abuja is the capital of Nigeria’ is a true statement and ‘7 is an even number’ is a false one. Questions, commands and exclamations are not statements.",
        "If p is a statement, its negation ~p (‘not p’) has the opposite truth value: the negation of ‘The book is red’ is ‘The book is not red’. The conjunction p ∧ q (‘p and q’) is true only when both p and q are true. The disjunction p ∨ q (‘p or q’) is true when at least one of them is true.",
        "The implication p ⇒ q (‘if p, then q’) is false only when p is true and q is false; in every other case it is true. For ‘If it rains, the ground is wet’: the converse is q ⇒ p (‘If the ground is wet, it rained’), the inverse is ~p ⇒ ~q, and the contrapositive is ~q ⇒ ~p (‘If the ground is not wet, it did not rain’). An implication and its contrapositive always have the same truth value; the converse need not.",
        "A truth table lists every combination of truth values. For p ⇒ q: T, T gives T; T, F gives F; F, T gives T; F, F gives T.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "sin 30° = cos 60° = 1/2 and sin 60° = cos 30° = √3/2. Mixing these up is the commonest slip.",
    "tan 30° = 1/√3 = √3/3, not √3. tan 60° = √3.",
    "tan 90° is undefined, not 0 or infinity written as a number.",
    "Keep answers in exact surd form unless a decimal is asked for.",
    "sin²θ means (sin θ)², so sin²45° = (√2/2)² = 1/2.",
    "p ⇒ q is false only when p is true and q is false.",
    "The contrapositive ~q ⇒ ~p is equivalent to p ⇒ q; the converse q ⇒ p is not.",
    "A question or a command is not a statement, because it cannot be true or false.",
  ],
  summary:
    "From an equilateral triangle of side 2 and an isosceles right-angled triangle of side 1, sin 30° = 1/2, cos 30° = √3/2, tan 30° = √3/3; sin 45° = cos 45° = √2/2, tan 45° = 1; sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3. Exact values are substituted and simplified as surds, and they solve right-angled triangle problems. In logic, a statement is true or false; ~p negates it, p ∧ q needs both true, p ∨ q needs at least one, and p ⇒ q fails only when p is true and q false. An implication is equivalent to its contrapositive.",
  quick: {
    intro: "Weeks 1–2 revision sheet. Learn the table of exact values and the four logic connectives.",
    blocks: [
      {
        heading: "1. Exact values",
        points: [
          "30°: 1/2, √3/2, √3/3.",
          "45°: √2/2, √2/2, 1.",
          "60°: √3/2, 1/2, √3.",
          "0°: 0, 1, 0. 90°: 1, 0, undefined.",
        ],
        memory: "Sines of 30°, 45°, 60° are √1/2, √2/2, √3/2; cosines run the other way.",
      },
      {
        heading: "2. Working",
        points: [
          "sin 60° cos 30° + cos 60° sin 30° = 1.",
          "tan²60° − 2 sin²45° = 2.",
          "Ladder 8 m at 60°: height 4√3 m, foot 4 m.",
        ],
      },
      {
        heading: "3. Logic",
        points: [
          "~p: not p. p ∧ q: both. p ∨ q: at least one.",
          "p ⇒ q false only for T ⇒ F.",
          "Contrapositive ~q ⇒ ~p is equivalent.",
        ],
        warning: "The converse is not equivalent to the original.",
      },
    ],
    likely: [
      { question: "Write down sin 60°, cos 60° and tan 60°.", answer: "√3/2, 1/2 and √3." },
      { question: "Evaluate sin 60° cos 30° + cos 60° sin 30°.", answer: "3/4 + 1/4 = 1." },
      { question: "Evaluate tan²60° − 2 sin²45°.", answer: "3 − 1 = 2." },
      { question: "Show how to find sin 45° exactly.", answer: "In a right-angled triangle with shorter sides 1 and 1, the hypotenuse is √2, so sin 45° = 1/√2 = √2/2." },
      { question: "A ladder 8 m long makes 60° with the ground. How high does it reach?", answer: "8 sin 60° = 4√3 ≈ 6.93 m." },
      { question: "When is p ⇒ q false?", answer: "Only when p is true and q is false." },
      { question: "Write the contrapositive of ‘If it rains, the ground is wet.’", answer: "‘If the ground is not wet, it did not rain.’" },
      { question: "Which of these is a statement: ‘Close the door’ or ‘Lagos is in Nigeria’?", answer: "‘Lagos is in Nigeria’." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Find the exact value of sin 30°.", options: ["1/2", "√3/2", "1", "√2/2"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Find the exact value of tan 60°.", options: ["1/√3", "√3", "1", "√3/2"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "Find the exact value of cos 45°.", options: ["1/2", "√3/2", "√2/2", "1"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Evaluate sin 60° cos 30° + cos 60° sin 30°.", options: ["√3/2", "1/2", "3/4", "1"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Evaluate tan²60° − 2 sin²45°.", options: ["2", "1", "3", "0"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Find the exact value of tan 30°.", options: ["√3", "√3/3", "1/2", "2/√3"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "If sin θ = 1/2 and θ is acute, find θ.", options: ["60°", "45°", "30°", "90°"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Evaluate cos²30° + sin²30°.", options: ["1/2", "√3", "3/4", "1"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Which of these is a statement in logic?", options: ["Abuja is the capital of Nigeria.", "Close the door.", "Is it raining?", "What a lovely day!"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "What is the negation of ‘The book is red’?", options: ["The book is blue.", "The book is not red.", "The book is red and blue.", "No book is red."], answer: "B" },
    { number: 11, kind: "Objective", prompt: "The implication p ⇒ q is false only when", options: ["p is false and q is true", "p and q are both false", "p is true and q is false", "p and q are both true"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "The contrapositive of p ⇒ q is", options: ["q ⇒ p", "~p ⇒ ~q", "p ⇒ ~q", "~q ⇒ ~p"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "The conjunction p ∧ q is true when", options: ["both p and q are true", "only p is true", "only q is true", "at least one of them is true"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "A right-angled triangle has hypotenuse 10 cm and an angle of 30°. Find the side opposite the 30° angle.", options: ["10√3 cm", "5 cm", "5√3 cm", "20 cm"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Use an equilateral triangle of side 2 units to derive the exact values of sin, cos and tan of 30° and 60°.", answer: "Each angle is 60°. The perpendicular from the top vertex bisects the base into 1 and 1 and the top angle into 30° and 30°. Its height is √(4 − 1) = √3. In the right-angled half, hypotenuse 2, side opposite 30° is 1 and side opposite 60° is √3. So sin 30° = 1/2, cos 30° = √3/2, tan 30° = 1/√3 = √3/3; sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3." },
    { number: 16, kind: "Theory", prompt: "Evaluate without tables: (a) sin 45° cos 45° and (b) (tan 45° + tan 60°) ÷ (1 − tan 45° tan 60°), giving (b) in the form a + b√3.", answer: "(a) (√2/2)(√2/2) = 2/4 = 1/2. (b) (1 + √3)/(1 − √3). Multiply top and bottom by 1 + √3: (1 + √3)²/(1 − 3) = (4 + 2√3)/(−2) = −2 − √3." },
    { number: 17, kind: "Theory", prompt: "A ladder 8 m long leans against a vertical wall and makes an angle of 60° with the level ground. Find, in surd form and to 2 decimal places, how high up the wall it reaches, and how far its foot is from the wall.", answer: "Height = 8 sin 60° = 8 × √3/2 = 4√3 ≈ 6.93 m. Distance from the wall = 8 cos 60° = 8 × 1/2 = 4 m." },
    { number: 18, kind: "Theory", prompt: "Construct the truth table for p ⇒ q and state the only case in which it is false.", answer: "p T, q T: T. p T, q F: F. p F, q T: T. p F, q F: T. It is false only when p is true and q is false." },
    { number: 19, kind: "Theory", prompt: "For the statement ‘If a number is divisible by 4, then it is even’, write the converse, the inverse and the contrapositive, and say which of the four statements are true.", answer: "Converse: ‘If a number is even, then it is divisible by 4.’ Inverse: ‘If a number is not divisible by 4, then it is not even.’ Contrapositive: ‘If a number is not even, then it is not divisible by 4.’ The original and the contrapositive are true. The converse and inverse are false: 6 is even but not divisible by 4." },
    { number: 20, kind: "Theory", prompt: "Verify that tan θ = sin θ ÷ cos θ when θ = 30°, and that sin²θ + cos²θ = 1 when θ = 60°.", answer: "sin 30° ÷ cos 30° = (1/2) ÷ (√3/2) = 1/√3 = √3/3 = tan 30°. sin²60° + cos²60° = (√3/2)² + (1/2)² = 3/4 + 1/4 = 1." },
  ] as PracticeQuestion[],
};
