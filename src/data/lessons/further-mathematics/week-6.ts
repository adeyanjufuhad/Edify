import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const fmWeek6: Lesson = {
  id: "ss1-first-further-mathematics-week-6",
  week: "Week 06",
  title: "Binary operations",
  subtitle: "Work out defined operations, test them for closure, commutativity, associativity and distributivity, and find identity and inverse elements, including from operation tables.",
  source: "Written by Edify for the SS1 First Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a binary operation on a set and evaluate defined operations.",
    "Test an operation for closure, commutativity and associativity.",
    "Test whether one operation distributes over another.",
    "Find the identity element and the inverse of an element.",
    "Construct and read operation tables, including modular arithmetic tables.",
  ],
  sections: [
    {
      heading: "1. What a binary operation is",
      paragraphs: [
        "A binary operation on a set S is a rule that combines any two elements of S to give one result. Addition and multiplication are familiar ones; in Further Maths we also meet operations defined by a formula and written with symbols such as *, ∘, ⊕ or Δ.",
        "Example: a * b = 2a + b. Then 3 * 4 = 2(3) + 4 = 10, but 4 * 3 = 2(4) + 3 = 11. Always substitute the first number for a and the second for b. Example: a * b = a² − b gives (−2) * 3 = 4 − 3 = 1.",
        "For a combined expression, work out the brackets first: if a * b = (a + b)/2, then (2 * 4) * 6 = 3 * 6 = 4.5.",
      ],
    },
    {
      heading: "2. Closure, commutativity and associativity",
      paragraphs: [
        "Closure: S is closed under * if a * b is always in S. The integers are closed under subtraction, but the natural numbers are not, because 3 − 5 = −2 is not a natural number. The odd numbers are not closed under addition: 3 + 5 = 8.",
        "Commutative: a * b = b * a for every a and b. a * b = ab + a + b is commutative because swapping a and b gives the same expression. a * b = 2a + b is not, as 3 * 4 ≠ 4 * 3 showed.",
        "Associative: (a * b) * c = a * (b * c) for every a, b and c. Subtraction is neither commutative nor associative: (5 − 3) − 1 = 1 but 5 − (3 − 1) = 3. To prove a property, use letters; to disprove it, one counterexample with numbers is enough.",
      ],
    },
    {
      heading: "3. Distributive property",
      paragraphs: [
        "An operation ∘ distributes over * if a ∘ (b * c) = (a ∘ b) * (a ∘ c). Ordinary multiplication distributes over addition: 2 × (3 + 4) = 2 × 3 + 2 × 4. But addition does not distribute over multiplication: 1 + (2 × 3) = 7, while (1 + 2) × (1 + 3) = 12.",
      ],
    },
    {
      heading: "4. Identity and inverse elements",
      paragraphs: [
        "The identity element e leaves every element unchanged: a * e = e * a = a. For ordinary addition e = 0 and for multiplication e = 1. For a defined operation, solve a * e = a for e. Example: a * b = a + b − 3. Then a + e − 3 = a, so e = 3.",
        "The inverse of a, written a⁻¹, combines with a to give the identity: a * a⁻¹ = e. Using the same operation, the inverse of 5 satisfies 5 + y − 3 = 3, so y = 1. In general the inverse of a is 6 − a.",
        "Example: a * b = a + b + ab. Identity: a + e + ae = a, so e(1 + a) = 0 and e = 0. Inverse of 2: 2 + y + 2y = 0, so 3y = −2 and y = −2/3. Some elements may have no inverse: here a = −1 would need 0 = 1, so −1 has no inverse.",
      ],
      points: [
        "Identity: solve a * e = a",
        "Inverse of a: solve a * y = e",
        "Check the identity works on both sides when * is not commutative",
      ],
    },
    {
      heading: "5. Operation tables",
      paragraphs: [
        "For a small set, an operation can be shown in a table. To read r * s, go along the row for r and down the column for s. The identity is the element whose row and column repeat the headings exactly. The inverse of a is the element in a’s row that gives the identity. The operation is commutative if the table is symmetric about the leading diagonal.",
        "Modular arithmetic gives useful tables. Under multiplication modulo 5 on {1, 2, 3, 4}, the products are reduced to their remainders when divided by 5: 2 × 3 = 6 ≡ 1, 4 × 4 = 16 ≡ 1. The identity is 1. Since 2 × 3 ≡ 1, the inverse of 2 is 3; 4 is its own inverse. Under addition modulo 4 on {0, 1, 2, 3}, 3 ⊕ 2 = 5 ≡ 1.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Substitute in order: in a * b, the first number replaces a. 3 * 4 and 4 * 3 can be different.",
    "Work out the bracket first in expressions like (2 * 4) * 6.",
    "Find the identity before the inverse. The inverse is defined by a * a⁻¹ = e, not = 0.",
    "One counterexample disproves commutativity or associativity; a proof needs letters.",
    "In a table, the identity’s row and column copy the headings exactly.",
    "Some elements have no inverse. Show the working that leads to an impossible equation.",
    "Under multiplication modulo n, reduce every product to its remainder after dividing by n.",
  ],
  summary:
    "A binary operation combines two elements of a set into one result. A set is closed under the operation if every result stays in the set; the operation is commutative if a * b = b * a and associative if (a * b) * c = a * (b * c), and one operation distributes over another if a ∘ (b * c) = (a ∘ b) * (a ∘ c). The identity e satisfies a * e = a, and the inverse of a satisfies a * a⁻¹ = e. In a table, the identity’s row copies the headings, inverses are found where the identity appears, and symmetry about the diagonal shows commutativity.",
  quick: {
    intro: "Week 6 revision sheet. Identity first, inverse second.",
    blocks: [
      {
        heading: "1. Evaluating",
        points: [
          "a * b = 2a + b: 3 * 4 = 10, 4 * 3 = 11.",
          "a * b = (a + b)/2: (2 * 4) * 6 = 3 * 6 = 4.5.",
        ],
      },
      {
        heading: "2. Properties",
        points: [
          "Closed: results stay in the set.",
          "Commutative: a * b = b * a.",
          "Associative: (a * b) * c = a * (b * c).",
          "Subtraction is neither commutative nor associative.",
        ],
      },
      {
        heading: "3. Identity and inverse",
        points: [
          "a * b = a + b − 3: e = 3; inverse of a is 6 − a.",
          "a * b = a + b + ab: e = 0; inverse of 2 is −2/3.",
          "×mod 5 on {1, 2, 3, 4}: e = 1; 2⁻¹ = 3; 4⁻¹ = 4.",
        ],
        memory: "a * e = a gives e; a * y = e gives the inverse.",
      },
    ],
    likely: [
      { question: "If a * b = 2a + b, find 3 * 4 and 4 * 3. Is * commutative?", answer: "10 and 11. No, because they differ." },
      { question: "a * b = a + b − 3. Find the identity element.", answer: "a + e − 3 = a, so e = 3." },
      { question: "Using the same operation, find the inverse of 5.", answer: "5 + y − 3 = 3, so y = 1." },
      { question: "a * b = a + b + ab. Find the identity and the inverse of 2.", answer: "e = 0; 2 + y + 2y = 0, so y = −2/3." },
      { question: "Show that subtraction on the integers is not associative.", answer: "(5 − 3) − 1 = 1 but 5 − (3 − 1) = 3." },
      { question: "Under multiplication modulo 5 on {1, 2, 3, 4}, find the inverse of 2.", answer: "2 × 3 = 6 ≡ 1, so the inverse is 3." },
      { question: "How does a table show that an operation is commutative?", answer: "It is symmetric about the leading diagonal." },
      { question: "Show that a * b = a + b + 1 on the integers is associative.", answer: "Both (a * b) * c and a * (b * c) equal a + b + c + 2." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "If a * b = 2a + b, find 3 * 4.", options: ["10", "11", "14", "7"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "If a * b = a² − b, find (−2) * 3.", options: ["−7", "1", "7", "−1"], answer: "B", explanation: "(−2)² − 3 = 4 − 3 = 1." },
    { number: 3, kind: "Objective", prompt: "A binary operation on the real numbers is defined by a * b = a + b − 3. Find the identity element.", options: ["0", "−3", "3", "1"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Using a * b = a + b − 3, find the inverse of 5.", options: ["−5", "5", "6", "1"], answer: "D", explanation: "5 + y − 3 = 3 (the identity), so y = 1." },
    { number: 5, kind: "Objective", prompt: "Which of these operations on the real numbers is commutative?", options: ["a * b = ab + a + b", "a * b = a + 2b", "a * b = a − b", "a * b = a²b"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "A binary operation is defined by a * b = a + b + ab. Find the identity element.", options: ["1", "0", "−1", "There is none"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Using a * b = a + b + ab, find the inverse of 2.", options: ["−2", "1/2", "−2/3", "2/3"], answer: "C", explanation: "2 + y + 2y = 0, so y = −2/3." },
    { number: 8, kind: "Objective", prompt: "Subtraction on the set of integers is", options: ["associative", "associative and commutative", "commutative only", "neither commutative nor associative"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Under multiplication modulo 5 on {1, 2, 3, 4}, the identity element is", options: ["1", "4", "0", "2"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Under multiplication modulo 5 on {1, 2, 3, 4}, the inverse of 2 is", options: ["2", "3", "4", "1"], answer: "B", explanation: "2 × 3 = 6 ≡ 1 (mod 5)." },
    { number: 11, kind: "Objective", prompt: "If a * b = (a + b)/2, find (2 * 4) * 6.", options: ["4", "6", "4.5", "3"], answer: "C", explanation: "2 * 4 = 3, then 3 * 6 = 4.5." },
    { number: 12, kind: "Objective", prompt: "Which set is closed under subtraction?", options: ["Natural numbers", "Odd numbers", "Positive integers", "Integers"], answer: "D", explanation: "3 − 5 = −2 leaves the first and third sets; 5 − 3 = 2 leaves the odd numbers." },
    { number: 13, kind: "Objective", prompt: "A binary operation on the non-zero real numbers is defined by a * b = 3ab. Find the identity element.", options: ["1/3", "3", "1", "0"], answer: "A", explanation: "3ae = a, so e = 1/3." },
    { number: 14, kind: "Objective", prompt: "⊕ is addition modulo 4 on {0, 1, 2, 3}. Find 3 ⊕ 2.", options: ["5", "1", "2", "0"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Explain, with an example of each, what is meant by (a) closure, (b) a commutative operation, (c) an associative operation, (d) an identity element and (e) an inverse element.", answer: "(a) A set is closed under * if a * b is in the set for all a, b in it; the integers are closed under addition. (b) * is commutative if a * b = b * a, e.g. ordinary multiplication. (c) * is associative if (a * b) * c = a * (b * c), e.g. ordinary addition. (d) The identity e satisfies a * e = e * a = a, e.g. 0 for addition. (e) The inverse of a satisfies a * a⁻¹ = e, e.g. −5 is the additive inverse of 5." },
    { number: 16, kind: "Theory", prompt: "A binary operation on the real numbers is defined by a * b = a + b − 2ab. Find (a) 3 * 2, (b) the identity element and (c) the inverse of 3.", answer: "(a) 3 + 2 − 12 = −7. (b) a + e − 2ae = a gives e(1 − 2a) = 0 for every a, so e = 0. (c) 3 + y − 6y = 0 gives 5y = 3, so y = 3/5. Check: 3 + 3/5 − 2(3)(3/5) = 3.6 − 3.6 = 0." },
    { number: 17, kind: "Theory", prompt: "Construct the table for addition modulo 5 on {0, 1, 2, 3, 4} and state the identity and the inverse of each element.", answer: "Rows (⊕ 0, 1, 2, 3, 4): 0 → 0 1 2 3 4; 1 → 1 2 3 4 0; 2 → 2 3 4 0 1; 3 → 3 4 0 1 2; 4 → 4 0 1 2 3. The identity is 0, because its row copies the headings. Inverses: 0 ↔ 0, 1 ↔ 4, 2 ↔ 3." },
    { number: 18, kind: "Theory", prompt: "a * b = a + b + 1 on the integers. Show that * is associative, and find the identity and the inverse of a.", answer: "(a * b) * c = (a + b + 1) + c + 1 = a + b + c + 2 and a * (b * c) = a + (b + c + 1) + 1 = a + b + c + 2, so * is associative. Identity: a + e + 1 = a gives e = −1. Inverse: a + y + 1 = −1 gives y = −2 − a." },
    { number: 19, kind: "Theory", prompt: "The operation * on {p, q, r, s} is given by the table with rows p: p q r s; q: q r s p; r: r s p q; s: s p q r (columns in the order p, q, r, s). Find (a) the identity, (b) the inverse of q and (c) r * (s * q). Is * commutative?", answer: "(a) p, because its row and column copy the headings. (b) In row q, p appears under s, so q * s = p and the inverse of q is s. (c) s * q = p (row s, column q), so r * (s * q) = r * p = r. The table is symmetric about the leading diagonal, so * is commutative." },
    { number: 20, kind: "Theory", prompt: "Show that multiplication distributes over addition on the real numbers, but addition does not distribute over multiplication.", answer: "a × (b + c) = ab + ac = (a × b) + (a × c) for all a, b and c, so multiplication distributes over addition. For the other way round, take a = 1, b = 2 and c = 3: 1 + (2 × 3) = 7, but (1 + 2) × (1 + 3) = 12. One counterexample is enough, so addition does not distribute over multiplication." },
  ] as PracticeQuestion[],
};
