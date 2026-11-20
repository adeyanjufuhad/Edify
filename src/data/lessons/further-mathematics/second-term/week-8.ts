import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const fm2Week8: Lesson = {
  id: "ss1-second-further-mathematics-week-8",
  week: "Week 08",
  title: "Vectors: laws, resolution and the scalar product",
  subtitle: "Combine vectors with the triangle and parallelogram laws, resolve a vector into perpendicular components, and use the scalar (dot) product to find angles and test for perpendicular vectors.",
  source: "Written by Edify for the SS1 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "State and apply the triangle and parallelogram laws of vector addition.",
    "Find the resultant of two or more vectors.",
    "Resolve a vector into horizontal and vertical components.",
    "Calculate the scalar product in component form and as |a||b|cos θ.",
    "Find the angle between two vectors and show that vectors are perpendicular.",
  ],
  sections: [
    {
      heading: "1. The triangle and parallelogram laws",
      paragraphs: [
        "Triangle law: if two vectors are drawn nose to tail, AB followed by BC, their sum is the vector from the tail of the first to the nose of the second: AB + BC = AC. Going round a triangle and back to the start gives the zero vector: AB + BC + CA = 0.",
        "Parallelogram law: if two vectors are drawn from the same point as adjacent sides of a parallelogram, their sum (the resultant) is the diagonal of the parallelogram from that common point. Both laws give the same result as adding components.",
      ],
    },
    {
      heading: "2. Resultants",
      paragraphs: [
        "The resultant of several vectors is their sum. Forces (2, 3), (−1, 4) and (3, −2) newtons have resultant (4, 5) N, of magnitude √41 N. Two forces at right angles, 5 N and 12 N, have resultant √(25 + 144) = 13 N, at an angle θ to the 5 N force where tan θ = 12/5, so θ ≈ 67.4°.",
      ],
    },
    {
      heading: "3. Resolving a vector",
      paragraphs: [
        "Any vector can be split into two perpendicular components. A vector of magnitude F at an angle θ above the horizontal has horizontal component F cos θ and vertical component F sin θ.",
        "Example: a force of 10 N at 30° to the horizontal has components 10 cos 30° = 5√3 N horizontally and 10 sin 30° = 5 N vertically. A force of 20 N at 60° has components 10 N and 10√3 ≈ 17.32 N. Resolving lets us add forces in different directions by adding their components.",
      ],
      points: ["Horizontal: F cos θ", "Vertical: F sin θ"],
    },
    {
      heading: "4. The scalar (dot) product",
      paragraphs: [
        "The scalar product of a = (x₁, y₁) and b = (x₂, y₂) is a · b = x₁x₂ + y₁y₂, a number, not a vector. It also equals |a||b| cos θ, where θ is the angle between the vectors. So cos θ = (a · b) ÷ (|a||b|).",
        "Example: (2, 3) · (4, −1) = 8 − 3 = 5. Angle between (1, 2) and (2, 1): a · b = 4 and |a| = |b| = √5, so cos θ = 4/5 and θ ≈ 36.9°. Angle between 3i + 4j and 4i + 3j: cos θ = 24/25, so θ ≈ 16.3°.",
        "Perpendicular vectors have θ = 90°, so a · b = 0. 2i − j and i + 2j are perpendicular because 2 − 2 = 0. Also i · i = j · j = 1, i · j = 0, and a · a = |a|².",
      ],
      points: ["a · b = x₁x₂ + y₁y₂ = |a||b| cos θ", "Perpendicular ⇔ a · b = 0", "a · a = |a|²"],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The scalar product is a number, never a vector. (2, 3) · (4, −1) = 5, not (8, −3).",
    "Perpendicular vectors have a scalar product of 0, not 1.",
    "Horizontal component F cos θ and vertical F sin θ, when θ is measured from the horizontal.",
    "The resultant in the parallelogram law is the diagonal from the common starting point, not the other diagonal.",
    "AB + BC + CA = 0: a closed loop of vectors sums to the zero vector.",
    "For the angle between vectors, divide the dot product by the product of the magnitudes, then take the inverse cosine.",
  ],
  summary:
    "By the triangle law, AB + BC = AC; by the parallelogram law, the resultant of two vectors from one point is the diagonal from that point. A vector of magnitude F at θ to the horizontal resolves into F cos θ and F sin θ. The scalar product a · b = x₁x₂ + y₁y₂ = |a||b| cos θ gives the angle between two vectors, and it is zero exactly when they are perpendicular.",
  quick: {
    intro: "Week 8 revision sheet. Laws, components and the dot product.",
    blocks: [
      {
        heading: "1. Laws",
        points: [
          "Triangle: AB + BC = AC; AB + BC + CA = 0.",
          "Parallelogram: resultant = diagonal from the common point.",
        ],
      },
      {
        heading: "2. Resolving",
        points: [
          "10 N at 30°: 5√3 N horizontal, 5 N vertical.",
          "Resultant of 5 N ⊥ 12 N: 13 N.",
        ],
      },
      {
        heading: "3. Dot product",
        points: [
          "(2, 3) · (4, −1) = 5.",
          "cos θ = a · b/(|a||b|).",
          "Perpendicular: a · b = 0.",
        ],
        warning: "The dot product is a number.",
      },
    ],
    likely: [
      { question: "State the triangle law of vector addition.", answer: "If AB and BC are drawn nose to tail, AB + BC = AC." },
      { question: "Find (2, 3) · (4, −1).", answer: "5." },
      { question: "Resolve 10 N at 30° to the horizontal.", answer: "5√3 N horizontally and 5 N vertically." },
      { question: "Find the resultant of perpendicular forces 6 N and 8 N.", answer: "10 N." },
      { question: "Show that 2i − j and i + 2j are perpendicular.", answer: "Their dot product is 2 − 2 = 0." },
      { question: "Find k if (k, 2) · (3, −6) = 0.", answer: "3k − 12 = 0, so k = 4." },
      { question: "Find the angle between (1, 0) and (1, 1).", answer: "cos θ = 1/√2, so θ = 45°." },
      { question: "What is AB + BC + CA?", answer: "The zero vector." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "If a = (2, 3) and b = (4, −1), find a · b.", options: ["5", "11", "(8, −3)", "14"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Two non-zero vectors a and b are perpendicular when", options: ["|a| = |b|", "a · b = 0", "a = b", "a · b = 1"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "A force of 10 N acts at 30° to the horizontal. Find its horizontal component.", options: ["5 N", "10 N", "5√3 N", "10√3 N"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "A force of 10 N acts at 30° to the horizontal. Find its vertical component.", options: ["5√3 N", "10 N", "0 N", "5 N"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Find k if (k, 2) · (3, −6) = 0.", options: ["4", "−4", "1", "12"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Find i · j.", options: ["1", "0", "−1", "i"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Two forces of 6 N and 8 N act at right angles. Find the magnitude of their resultant.", options: ["14 N", "2 N", "10 N", "48 N"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Find the angle between the vectors (1, 0) and (1, 1).", options: ["30°", "60°", "90°", "45°"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "By the triangle law, AB + BC equals", options: ["AC", "CA", "BA", "0"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "If a = (3, 4), find a · a.", options: ["7", "25", "5", "12"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Forces (3, 4) N and (1, −1) N act on a body. Find the magnitude of the resultant.", options: ["7 N", "√26 N", "5 N", "6 N"], answer: "C", explanation: "The resultant is (4, 3), of magnitude 5." },
    { number: 12, kind: "Objective", prompt: "By the parallelogram law, the resultant of two vectors drawn from the same point is represented by", options: ["one of the sides", "the perimeter", "the area", "the diagonal from the common point"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Find cos θ, where θ is the angle between (1, 2) and (2, 1).", options: ["4/5", "3/5", "1", "0"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "For any triangle ABC, AB + BC + CA equals", options: ["2AC", "the zero vector", "AB", "3AB"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "State the triangle law and the parallelogram law of vector addition.", answer: "Triangle law: if two vectors are represented by AB and BC, drawn nose to tail, their sum is represented by AC. Parallelogram law: if two vectors are represented by adjacent sides of a parallelogram drawn from a common point, their resultant is represented by the diagonal of the parallelogram from that point." },
    { number: 16, kind: "Theory", prompt: "Two forces of 5 N and 12 N act at right angles. Find the magnitude of their resultant and the angle it makes with the 5 N force.", answer: "Resultant = √(5² + 12²) = 13 N. tan θ = 12/5 = 2.4, so θ ≈ 67.4° to the 5 N force." },
    { number: 17, kind: "Theory", prompt: "Resolve a force of 20 N acting at 60° above the horizontal into horizontal and vertical components.", answer: "Horizontal: 20 cos 60° = 10 N. Vertical: 20 sin 60° = 10√3 ≈ 17.32 N." },
    { number: 18, kind: "Theory", prompt: "Find the angle between a = 3i + 4j and b = 4i + 3j.", answer: "a · b = 12 + 12 = 24. |a| = |b| = 5. cos θ = 24/25 = 0.96, so θ ≈ 16.3°." },
    { number: 19, kind: "Theory", prompt: "Show that a = 2i − j and b = i + 2j are perpendicular.", answer: "a · b = (2)(1) + (−1)(2) = 2 − 2 = 0. A zero scalar product between non-zero vectors means they are perpendicular." },
    { number: 20, kind: "Theory", prompt: "Three forces (2, 3) N, (−1, 4) N and (3, −2) N act on a particle. Find the resultant and its magnitude.", answer: "Resultant = (2 − 1 + 3, 3 + 4 − 2) = (4, 5) N. Magnitude = √(16 + 25) = √41 ≈ 6.40 N." },
  ] as PracticeQuestion[],
};
