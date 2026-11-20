import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const fmWeek7: Lesson = {
  id: "ss1-first-further-mathematics-week-7",
  week: "Week 07",
  title: "Functions",
  subtitle: "Use function notation, find the domain and range, classify mappings, and work out composite and inverse functions, with a first look at exponential, logarithmic and circular functions.",
  source: "Written by Edify for the SS1 First Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a function, its domain, co-domain and range, and use function notation.",
    "Classify mappings as one-to-one, many-to-one, onto or into.",
    "Recognise identity, constant, exponential, logarithmic and circular functions.",
    "Find and evaluate composite functions.",
    "Find the inverse of a function and state where it is defined.",
  ],
  sections: [
    {
      heading: "1. Mappings and functions",
      paragraphs: [
        "A mapping links each element of one set (the domain) to elements of another set (the co-domain). A function is a mapping in which every element of the domain is linked to exactly one element of the co-domain. The set of values actually reached is the range, which is part of the co-domain.",
        "Notation: f(x) = 3x − 2, or f: x → 3x − 2. Then f(4) = 3(4) − 2 = 10 is the image of 4. Example: if the domain is {−1, 0, 1, 2} and f(x) = x², the images are 1, 0, 1 and 4, so the range is {0, 1, 4}.",
        "A function may be undefined for some values. f(x) = (x + 4)/(x − 2) cannot accept x = 2, because that would divide by zero, so 2 is excluded from the domain.",
      ],
    },
    {
      heading: "2. Types of mapping",
      paragraphs: [
        "One-to-one (injective): different inputs always give different outputs. f(x) = 2x + 1 is one-to-one. Many-to-one: two or more inputs share an output. f(x) = x² is many-to-one on the real numbers, because f(2) = f(−2) = 4.",
        "Onto (surjective): every element of the co-domain is an image, so the range equals the co-domain. Into: some elements of the co-domain are never reached. A function that is both one-to-one and onto is a one-to-one correspondence; only such a function has an inverse.",
      ],
    },
    {
      heading: "3. Special functions",
      paragraphs: [
        "The identity function f(x) = x maps every element to itself. A constant function such as f(x) = 5 gives the same output for every input. An exponential function has the variable in the power, such as f(x) = 2^x, so f(3) = 8. A logarithmic function such as f(x) = log₁₀ x is the inverse of 10^x, so f(1000) = 3. Circular (trigonometric) functions such as sin x and cos x repeat their values every 360°.",
      ],
    },
    {
      heading: "4. Composite functions",
      paragraphs: [
        "A composite function applies one function and then another. f∘g(x), also written fg(x), means f(g(x)): apply g first, then f. The order matters.",
        "Example: f(x) = x + 3 and g(x) = 2x. Then f∘g(x) = f(2x) = 2x + 3, while g∘f(x) = g(x + 3) = 2x + 6. Example: f(x) = 3x + 2 and g(x) = x² − 1. Then f∘g(2) = f(3) = 11 and g∘f(2) = g(8) = 63, and in general f∘g(x) = 3(x² − 1) + 2 = 3x² − 1.",
      ],
    },
    {
      heading: "5. Inverse functions",
      paragraphs: [
        "The inverse f⁻¹ undoes f: if f(a) = b then f⁻¹(b) = a. To find it, write y = f(x), make x the subject, then swap the letters back.",
        "Example: f(x) = 2x + 1. y = 2x + 1 gives x = (y − 1)/2, so f⁻¹(x) = (x − 1)/2. Check: f(3) = 7 and f⁻¹(7) = 3.",
        "Example: f(x) = (2x + 3)/(x − 1), x ≠ 1. y(x − 1) = 2x + 3, so yx − y = 2x + 3, x(y − 2) = y + 3 and x = (y + 3)/(y − 2). So f⁻¹(x) = (x + 3)/(x − 2), x ≠ 2. Check: f(2) = 7 and f⁻¹(7) = 10/5 = 2.",
        "A many-to-one function has no inverse unless its domain is restricted. f(x) = x² has no inverse on all the real numbers, but on x ≥ 0 its inverse is √x.",
      ],
      points: [
        "Write y = f(x)",
        "Make x the subject",
        "Replace y with x to get f⁻¹(x)",
        "Check: f⁻¹(f(a)) = a",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "f∘g(x) means do g first, then f. Reading left to right gives the wrong order.",
    "f⁻¹(x) is the inverse function, not 1/f(x).",
    "The range is the set of outputs actually reached, which may be smaller than the co-domain.",
    "Exclude any x that makes a denominator zero, or puts a negative number under a square root.",
    "Only one-to-one functions have inverses. Restrict the domain of x² to x ≥ 0 before inverting it.",
    "Check an inverse by substituting a number: f(2) = 7 should give f⁻¹(7) = 2.",
    "In f(x) = (x + 4)/(x − 2), the excluded value is the one that makes the bottom zero, x = 2.",
  ],
  summary:
    "A function maps each element of its domain to exactly one element of its co-domain, and the set of outputs is the range. Mappings can be one-to-one, many-to-one, onto or into; identity, constant, exponential, logarithmic and circular functions are common types. The composite f∘g(x) = f(g(x)) applies g first, and the order matters. To find an inverse, write y = f(x), make x the subject and swap the letters; only one-to-one functions, or functions with a restricted domain, have inverses.",
  quick: {
    intro: "Week 7 revision sheet. Composite: inside first. Inverse: make x the subject.",
    blocks: [
      {
        heading: "1. Basics",
        points: [
          "f(x) = 3x − 2: f(4) = 10.",
          "Domain {−1, 0, 1, 2}, f(x) = x²: range {0, 1, 4}.",
          "Exclude values that make a denominator zero.",
        ],
      },
      {
        heading: "2. Types",
        points: [
          "One-to-one: 2x + 1. Many-to-one: x².",
          "Onto: range = co-domain. Into: range smaller.",
          "Identity f(x) = x; constant f(x) = 5; exponential 2^x; logarithmic log x.",
        ],
      },
      {
        heading: "3. Composite and inverse",
        points: [
          "f∘g(x) = f(g(x)). With f = x + 3, g = 2x: f∘g = 2x + 3, g∘f = 2x + 6.",
          "f(x) = 2x + 1 ⇒ f⁻¹(x) = (x − 1)/2.",
          "f(x) = (2x + 3)/(x − 1) ⇒ f⁻¹(x) = (x + 3)/(x − 2).",
        ],
        warning: "f⁻¹(x) ≠ 1/f(x).",
      },
    ],
    likely: [
      { question: "If f(x) = 3x − 2, find f(4).", answer: "10." },
      { question: "Find the range of f(x) = x² on {−1, 0, 1, 2}.", answer: "{0, 1, 4}." },
      { question: "f(x) = x + 3 and g(x) = 2x. Find f∘g(x) and g∘f(x).", answer: "2x + 3 and 2x + 6." },
      { question: "Find the inverse of f(x) = 2x + 1.", answer: "(x − 1)/2." },
      { question: "Find the inverse of f(x) = (2x + 3)/(x − 1).", answer: "(x + 3)/(x − 2), x ≠ 2." },
      { question: "State the value excluded from the domain of (x + 4)/(x − 2).", answer: "x = 2." },
      { question: "Why is f(x) = x² not one-to-one on the real numbers?", answer: "Because f(2) = f(−2) = 4: two inputs share one output." },
      { question: "If f(x) = ax + b, f(1) = 5 and f(3) = 11, find a and b.", answer: "a + b = 5 and 3a + b = 11, so a = 3 and b = 2." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "If f(x) = 3x − 2, find f(4).", options: ["10", "14", "12", "2"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "If g(x) = x² + 1, find g(−3).", options: ["−8", "10", "7", "−10"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "If f(x) = 2x + 1, find f⁻¹(x).", options: ["(x + 1)/2", "2x − 1", "(x − 1)/2", "1/(2x + 1)"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "f(x) = x + 3 and g(x) = 2x. Find f∘g(x).", options: ["2x + 6", "2x² + 3", "x + 6", "2x + 3"], answer: "D", explanation: "f(g(x)) = f(2x) = 2x + 3." },
    { number: 5, kind: "Objective", prompt: "f(x) = x + 3 and g(x) = 2x. Find g∘f(x).", options: ["2x + 6", "2x + 3", "2x² + 6", "3x + 2"], answer: "A", explanation: "g(f(x)) = g(x + 3) = 2(x + 3)." },
    { number: 6, kind: "Objective", prompt: "The domain of f(x) = x² is {−1, 0, 1, 2}. Find the range.", options: ["{−1, 0, 1, 4}", "{0, 1, 4}", "{1, 4}", "{0, 1, 2, 4}"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Which function is many-to-one on the real numbers?", options: ["f(x) = 2x + 1", "f(x) = x³", "f(x) = x²", "f(x) = x − 5"], answer: "C", explanation: "f(2) = f(−2) = 4." },
    { number: 8, kind: "Objective", prompt: "Which of these is the identity function?", options: ["f(x) = 0", "f(x) = 1", "f(x) = −x", "f(x) = x"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "The function f(x) = 5 for every x is", options: ["a constant function", "the identity function", "a one-to-one function", "its own inverse"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Which value must be excluded from the domain of f(x) = (x + 4)/(x − 2)?", options: ["x = −4", "x = 2", "x = 0", "x = 4"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "If f(x) = 2^x, find f(3) − f(1).", options: ["4", "2", "6", "8"], answer: "C", explanation: "8 − 2 = 6." },
    { number: 12, kind: "Objective", prompt: "If f(x) = 4x − 3 and f(a) = 9, find a.", options: ["33", "6", "1.5", "3"], answer: "D", explanation: "4a − 3 = 9, so a = 3." },
    { number: 13, kind: "Objective", prompt: "If f(x) = log₁₀ x, find f(1000).", options: ["3", "100", "30", "2"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "If h(x) = (x − 1)/3, find h⁻¹(2).", options: ["1/3", "7", "5", "1"], answer: "B", explanation: "h⁻¹(x) = 3x + 1, so h⁻¹(2) = 7. Check: h(7) = 6/3 = 2." },
    { number: 15, kind: "Theory", prompt: "Define the domain, co-domain and range of a function, and explain the difference between a one-to-one mapping and a many-to-one mapping, with an example of each.", answer: "The domain is the set of inputs, the co-domain is the set the outputs belong to, and the range is the set of outputs actually reached. In a one-to-one mapping, different inputs give different outputs, e.g. f(x) = 2x + 1. In a many-to-one mapping, some inputs share an output, e.g. f(x) = x², where f(2) = f(−2) = 4." },
    { number: 16, kind: "Theory", prompt: "f(x) = 3x + 2 and g(x) = x² − 1. Find (a) f∘g(2), (b) g∘f(2) and (c) f∘g(x).", answer: "(a) g(2) = 3, so f∘g(2) = f(3) = 11. (b) f(2) = 8, so g∘f(2) = g(8) = 63. (c) f∘g(x) = 3(x² − 1) + 2 = 3x² − 1." },
    { number: 17, kind: "Theory", prompt: "Find the inverse of f(x) = (2x + 3)/(x − 1), x ≠ 1, and state the value of x for which the inverse is not defined.", answer: "Let y = (2x + 3)/(x − 1). Then yx − y = 2x + 3, so x(y − 2) = y + 3 and x = (y + 3)/(y − 2). So f⁻¹(x) = (x + 3)/(x − 2), which is not defined at x = 2. Check: f(2) = 7 and f⁻¹(7) = 10/5 = 2." },
    { number: 18, kind: "Theory", prompt: "f: x → 2x − 1 on the domain {−1, 0, 1, 2, 3}. Find the range and say whether f is one-to-one.", answer: "The images are −3, −1, 1, 3 and 5, so the range is {−3, −1, 1, 3, 5}. Each input gives a different output, so f is one-to-one." },
    { number: 19, kind: "Theory", prompt: "f(x) = ax + b, where f(1) = 5 and f(3) = 11. Find a and b, and hence f(−2).", answer: "a + b = 5 and 3a + b = 11. Subtracting, 2a = 6, so a = 3 and b = 2. Then f(−2) = 3(−2) + 2 = −4." },
    { number: 20, kind: "Theory", prompt: "Show that f(x) = x² has no inverse on the real numbers, and state how to restrict its domain so that it has one.", answer: "f(2) = f(−2) = 4, so the output 4 comes from two inputs and an inverse could not decide which to return. Restricting the domain to x ≥ 0 makes f one-to-one, and then f⁻¹(x) = √x." },
  ] as PracticeQuestion[],
};
