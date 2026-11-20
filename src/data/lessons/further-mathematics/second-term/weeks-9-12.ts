import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const fm2Weeks912: Lesson = {
  id: "ss1-second-further-mathematics-weeks-9-12",
  week: "Weeks 09–12",
  title: "Revision & examination",
  subtitle: "Revise every Second Term topic, from special angles to the scalar product, then practise with a 30-question exam-style paper.",
  source: "Written by Edify for the SS1 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the exact trigonometric ratios and the rules of logical reasoning.",
    "Convert and calculate in binary and read flowcharts.",
    "Apply the formulas of coordinate geometry for lines, areas and linear form.",
    "Work with vectors: components, magnitude, resultants, resolution and the scalar product.",
    "Answer a full set of objective and theory questions under exam conditions.",
  ],
  sections: [
    {
      heading: "1. Special angles and logic (Weeks 1–2)",
      paragraphs: [
        "sin 30° = cos 60° = 1/2; sin 60° = cos 30° = √3/2; sin 45° = cos 45° = √2/2; tan 30° = √3/3, tan 45° = 1, tan 60° = √3. Logic: ~p negates; p ∧ q needs both; p ∨ q needs at least one; p ⇒ q is false only for true ⇒ false, and it is equivalent to its contrapositive ~q ⇒ ~p.",
      ],
    },
    {
      heading: "2. Binary and flowcharts (Week 3)",
      paragraphs: [
        "Binary place values are 1, 2, 4, 8, 16, …; divide by 2 and read remainders upwards to convert from decimal. 1 + 1 = 10₂. Flowcharts: oval for start/stop, parallelogram for input/output, rectangle for a process and diamond for a decision.",
      ],
    },
    {
      heading: "3. Coordinate geometry (Weeks 4–6)",
      paragraphs: [
        "Distance √[(x₂ − x₁)² + (y₂ − y₁)²]; midpoint ((x₁ + x₂)/2, (y₁ + y₂)/2); gradient (y₂ − y₁)/(x₂ − x₁). Lines: y = mx + c, y − y₁ = m(x − x₁), ax + by + c = 0 with gradient −a/b. Parallel: equal gradients; perpendicular: product −1. Linear form: choose axes so the relation becomes a straight line (y against x², y/x against x, log y against log x or x). Triangle area ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.",
      ],
    },
    {
      heading: "4. Vectors (Weeks 7–8)",
      paragraphs: [
        "|xi + yj| = √(x² + y²); unit vector a/|a|; AB = OB − OA. Triangle law AB + BC = AC; parallelogram law gives the diagonal. Components F cos θ and F sin θ. a · b = x₁x₂ + y₁y₂ = |a||b| cos θ; perpendicular vectors have a · b = 0.",
      ],
    },
    {
      heading: "5. Exam technique",
      paragraphs: [
        "Write the formula before substituting, keep surds exact unless told otherwise, and check answers: convert binary results back to decimal, substitute points into line equations, and confirm a perpendicular gradient by multiplying to −1. Draw a quick sketch for every coordinate or vector question.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "sin 30° = 1/2 but sin 60° = √3/2: the two are often swapped.",
    "p ⇒ q is false only when p is true and q is false.",
    "In binary, 1 + 1 = 10; there is no digit 2.",
    "In ax + by + c = 0 the gradient is −a/b.",
    "Perpendicular gradients multiply to −1; parallel gradients are equal.",
    "AB = OB − OA: end minus start.",
    "The scalar product is a number; it is zero for perpendicular vectors.",
    "Areas are always positive: take the absolute value of the formula.",
  ],
  summary:
    "Second Term Further Mathematics covers the exact ratios of 30°, 45° and 60° and logical reasoning; calculating devices, binary arithmetic and flowcharts; the straight line (distance, midpoint, gradient, equations, parallel and perpendicular lines, linear form and areas); and vectors in two dimensions (components, magnitude, unit vectors, the triangle and parallelogram laws, resolution and the scalar product). Learn the formulas, sketch every geometry question and check your answers.",
  quick: {
    intro: "Weeks 9–12 revision sheet. One block per topic.",
    blocks: [
      {
        heading: "1. Trig and logic",
        points: ["30°: 1/2, √3/2, √3/3. 45°: √2/2, √2/2, 1. 60°: √3/2, 1/2, √3.", "p ⇒ q ≡ ~q ⇒ ~p."],
      },
      {
        heading: "2. Binary and flowcharts",
        points: ["25 = 11001₂; 1110₂ + 111₂ = 10101₂.", "Diamond = decision; parallelogram = input/output."],
      },
      {
        heading: "3. Lines",
        points: ["d, midpoint, gradient formulas.", "Parallel m₁ = m₂; perpendicular m₁m₂ = −1.", "Triangle area formula; 0 means collinear."],
      },
      {
        heading: "4. Vectors",
        points: ["|a| = √(x² + y²); unit a/|a|.", "F cos θ, F sin θ.", "a · b = x₁x₂ + y₁y₂ = |a||b| cos θ."],
        memory: "Dot product zero means a right angle.",
      },
    ],
    likely: [
      { question: "Evaluate 2 sin 30° cos 30°.", answer: "2 × 1/2 × √3/2 = √3/2." },
      { question: "Write the contrapositive of ‘If x = 2, then x² = 4.’", answer: "‘If x² ≠ 4, then x ≠ 2.’" },
      { question: "Convert 25 to binary.", answer: "11001₂." },
      { question: "Find the distance between (2, 3) and (5, 7).", answer: "5." },
      { question: "Find the gradient of 4x − 2y + 7 = 0.", answer: "2." },
      { question: "Find the equation of the line through (2, 3) perpendicular to 2x + y − 5 = 0.", answer: "x − 2y + 4 = 0." },
      { question: "Find (2, −1) · (3, 4).", answer: "2." },
      { question: "Find the horizontal component of 12 N at 60° to the horizontal.", answer: "6 N." },
      { question: "Find k if (4, k) is perpendicular to (2, −8).", answer: "k = 1." },
      { question: "Find |−5i + 12j|.", answer: "13." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Find the exact value of cos 60°.", options: ["1/2", "√3/2", "√2/2", "1"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Evaluate sin 45° × tan 45°.", options: ["1", "√2/2", "√3/2", "1/2"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "Evaluate 2 sin 30° cos 30°.", options: ["1/2", "1", "√3/2", "√3"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "What is the negation of ‘All the students passed’?", options: ["No student passed.", "All the students failed.", "Some students passed.", "Some students did not pass."], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Convert 25 to a binary number.", options: ["11001", "10011", "11010", "10101"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Find 1110₂ + 111₂.", options: ["11101₂", "10101₂", "10111₂", "11011₂"], answer: "B", explanation: "14 + 7 = 21 = 16 + 4 + 1." },
    { number: 7, kind: "Objective", prompt: "A flowchart that repeats steps until a condition is met must contain", options: ["two ovals", "a parallelogram only", "a decision (diamond)", "rectangles only"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Find the distance between (2, 3) and (5, 7).", options: ["7", "25", "√7", "5"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Find the midpoint of (−2, 4) and (6, 0).", options: ["(2, 2)", "(4, 4)", "(−4, 2)", "(2, −2)"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Find the gradient of the line through (3, −1) and (5, 5).", options: ["2", "3", "−3", "1/3"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Find the gradient of the line 4x − 2y + 7 = 0.", options: ["−2", "4", "2", "−1/2"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Find the gradient of a line perpendicular to y = −3x + 1.", options: ["3", "−3", "−1/3", "1/3"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Find the equation of the line through (0, 4) with gradient −2.", options: ["y = −2x + 4", "y = 4x − 2", "y = −2x − 4", "y = 2x + 4"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "When y = axⁿ is reduced to linear form by plotting log y against log x, the gradient is", options: ["a", "n", "log a", "log n"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "Find the area of the triangle with vertices (0, 0), (6, 0) and (0, 4).", options: ["24", "10", "12", "6"], answer: "C" },
    { number: 16, kind: "Objective", prompt: "Find |−5i + 12j|.", options: ["7", "17", "169", "13"], answer: "D" },
    { number: 17, kind: "Objective", prompt: "If a = (3, −2) and b = (−1, 5), find a + b.", options: ["(2, 3)", "(4, −7)", "(2, −7)", "(−3, −10)"], answer: "A" },
    { number: 18, kind: "Objective", prompt: "Find (2, −1) · (3, 4).", options: ["10", "2", "(6, −4)", "−2"], answer: "B" },
    { number: 19, kind: "Objective", prompt: "The vectors (4, k) and (2, −8) are perpendicular. Find k.", options: ["−1", "4", "1", "8"], answer: "C" },
    { number: 20, kind: "Objective", prompt: "A force of 12 N acts at 60° to the horizontal. Find its horizontal component.", options: ["6√3 N", "12 N", "0 N", "6 N"], answer: "D" },
    { number: 21, kind: "Objective", prompt: "Find the unit vector in the direction of (0, −7).", options: ["(0, −1)", "(0, 1)", "(0, −7)", "(−1, 0)"], answer: "A" },
    { number: 22, kind: "Objective", prompt: "The lines y = 5x − 2 and y = 5x + 3 are", options: ["perpendicular", "parallel", "meeting at (0, −2)", "the same line"], answer: "B" },
    { number: 23, kind: "Objective", prompt: "What is the contrapositive of ‘If x = 2, then x² = 4’?", options: ["If x² = 4, then x = 2.", "If x ≠ 2, then x² ≠ 4.", "If x² ≠ 4, then x ≠ 2.", "x = 2 and x² ≠ 4."], answer: "C" },
    { number: 24, kind: "Objective", prompt: "Evaluate tan 30° × tan 60°.", options: ["√3", "3", "1/3", "1"], answer: "D" },
    { number: 25, kind: "Theory", prompt: "Evaluate (sin 60° + cos 30°) ÷ tan 60° without tables.", answer: "sin 60° + cos 30° = √3/2 + √3/2 = √3. Dividing by tan 60° = √3 gives 1." },
    { number: 26, kind: "Theory", prompt: "(a) Convert 100 to binary. (b) Work out 1100100₂ − 110010₂ and check your answer in decimal.", answer: "(a) 100 = 64 + 32 + 4 = 1100100₂. (b) 1100100₂ − 110010₂ = 110010₂. Check: 100 − 50 = 50 = 32 + 16 + 2 = 110010₂." },
    { number: 27, kind: "Theory", prompt: "A(−1, 2), B(3, 6) and C(6, 3) are the vertices of a triangle. Show that it is right-angled at B and find its area.", answer: "Gradient AB = 4/4 = 1; gradient BC = −3/3 = −1. Product = −1, so AB ⊥ BC and the right angle is at B. AB = √32 = 4√2 and BC = √18 = 3√2, so area = ½ × 4√2 × 3√2 = 12 square units. (Check with the area formula: ½|−1(6 − 3) + 3(3 − 2) + 6(2 − 6)| = ½|−24| = 12.)" },
    { number: 28, kind: "Theory", prompt: "Find the equation of the line through (2, 3) perpendicular to 2x + y − 5 = 0.", answer: "2x + y − 5 = 0 has gradient −2, so the perpendicular gradient is 1/2. y − 3 = ½(x − 2), so 2y − 6 = x − 2, that is x − 2y + 4 = 0." },
    { number: 29, kind: "Theory", prompt: "a = 3i − 4j and b = 2i + j. Find |a|, a · b and the angle between a and b, to the nearest degree.", answer: "|a| = 5 and |b| = √5. a · b = 6 − 4 = 2. cos θ = 2/(5√5) ≈ 0.179, so θ ≈ 80°." },
    { number: 30, kind: "Theory", prompt: "Describe a flowchart that reads three test scores, works out their average, and prints ‘Pass’ if the average is at least 50 and ‘Fail’ otherwise.", answer: "Start (oval) → Input A, B, C (parallelogram) → Process: Average = (A + B + C)/3 (rectangle) → Decision: Is Average ≥ 50? (diamond). Yes → Output ‘Pass’; No → Output ‘Fail’ (parallelograms) → Stop (oval)." },
  ] as PracticeQuestion[],
};
