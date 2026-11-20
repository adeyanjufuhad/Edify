import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const fmWeeks12: Lesson = {
  id: "ss1-first-further-mathematics-weeks-1-2",
  week: "Weeks 01–02",
  title: "Sets",
  subtitle: "Describe sets in words, by listing and in set-builder notation, name the types of set, work with union, intersection and complement, and solve two- and three-set problems with Venn diagrams.",
  source: "Written by Edify for the SS1 First Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a set and describe it by listing, in words and in set-builder notation.",
    "Identify empty, finite, infinite, equal, equivalent and universal sets, subsets and the power set.",
    "Find the union, intersection, complement and difference of sets.",
    "Apply the laws of sets, including De Morgan’s laws.",
    "Use n(A ∪ B) = n(A) + n(B) − n(A ∩ B) and Venn diagrams to solve problems with up to three sets.",
  ],
  sections: [
    {
      heading: "1. What a set is and how to write one",
      paragraphs: [
        "A set is a well-defined collection of objects, called its elements or members. ‘Well-defined’ means we can always tell whether an object belongs or not. ‘The days of the week’ is a set; ‘the nice days of the week’ is not, because people would disagree about which days are nice.",
        "Sets are named with capital letters and their elements are written inside curly brackets. We write 3 ∈ A to say ‘3 is an element of A’ and 7 ∉ A to say ‘7 is not an element of A’. The number of elements in A is written n(A).",
        "There are three ways to describe a set. In words: A is the set of even numbers between 1 and 9. By listing: A = {2, 4, 6, 8}. In set-builder notation: A = {x : x is even, 1 < x < 9}, read as ‘the set of all x such that x is even and lies between 1 and 9’. Order does not matter and repeated elements are counted once, so {1, 2, 2, 3} = {3, 2, 1}.",
      ],
    },
    {
      heading: "2. Types of set",
      paragraphs: [
        "The empty (null) set has no elements and is written ∅ or { }. The set of months with 32 days is empty. Be careful: {0} is not empty, because it contains the element 0, and {∅} is not empty either, because it contains one element.",
        "A finite set has a countable number of elements, such as the letters of the alphabet. An infinite set does not end, such as the natural numbers {1, 2, 3, …}. A singleton has exactly one element.",
        "Two sets are equal if they have exactly the same elements: {a, b, c} = {c, a, b}. Two sets are equivalent if they have the same number of elements, even when the elements differ: {1, 2, 3} and {x, y, z} are equivalent but not equal.",
        "The universal set, written ξ or U, contains every element under discussion in a problem. Every other set in that problem is part of it.",
      ],
    },
    {
      heading: "3. Subsets and the power set",
      paragraphs: [
        "A is a subset of B, written A ⊆ B, if every element of A is also in B. A is a proper subset of B, written A ⊂ B, if A ⊆ B and B has at least one element that A does not. The empty set is a subset of every set, and every set is a subset of itself.",
        "A set with n elements has 2ⁿ subsets. Of these, 2ⁿ − 1 are proper subsets, because only the set itself is left out. For {a, b, c}: n = 3, so there are 2³ = 8 subsets: ∅, {a}, {b}, {c}, {a, b}, {a, c}, {b, c} and {a, b, c}. Seven of them are proper subsets.",
        "The power set of A, written P(A), is the set of all the subsets of A. So n(P(A)) = 2ⁿ. For A = {p, q}, P(A) = {∅, {p}, {q}, {p, q}}, which has 4 elements.",
      ],
      points: [
        "Number of subsets = 2ⁿ",
        "Number of proper subsets = 2ⁿ − 1",
        "n(P(A)) = 2ⁿ",
      ],
    },
    {
      heading: "4. Operations on sets",
      paragraphs: [
        "The union A ∪ B is the set of elements in A, in B, or in both. The intersection A ∩ B is the set of elements in both A and B. If A ∩ B = ∅, the sets are disjoint. The complement A′ is the set of elements of ξ that are not in A. The difference A − B is the set of elements in A but not in B, so A − B = A ∩ B′.",
        "Example. ξ = {1, 2, …, 10}, A = {2, 4, 6, 8, 10} and B = {1, 2, 3, 4}. Then A ∪ B = {1, 2, 3, 4, 6, 8, 10}, A ∩ B = {2, 4}, A′ = {1, 3, 5, 7, 9}, A − B = {6, 8, 10} and (A ∪ B)′ = {5, 7, 9}.",
      ],
    },
    {
      heading: "5. Laws of sets",
      paragraphs: [
        "Union and intersection are commutative (A ∪ B = B ∪ A, A ∩ B = B ∩ A) and associative (A ∪ (B ∪ C) = (A ∪ B) ∪ C, and the same for ∩). Each distributes over the other: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) and A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).",
        "The complement laws: A ∪ A′ = ξ, A ∩ A′ = ∅, (A′)′ = A, ξ′ = ∅ and ∅′ = ξ. Also A ∪ ∅ = A and A ∩ ξ = A.",
        "De Morgan’s laws turn a complement of a union into an intersection of complements, and the other way round: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′. Shade both sides on a Venn diagram and you will see the same region.",
      ],
    },
    {
      heading: "6. Counting with Venn diagrams",
      paragraphs: [
        "For two sets: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). We subtract n(A ∩ B) because the elements in both sets were counted twice. If n(ξ) is given, the number in neither set is n(ξ) − n(A ∪ B).",
        "Example. In a class of 40, every student offers Further Maths or Physics or both. 25 offer Further Maths and 20 offer Physics. Then 40 = 25 + 20 − n(both), so 5 offer both, 20 offer only Further Maths and 15 offer only Physics.",
        "For three sets: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C). In a Venn diagram, always fill the centre (all three) first, then the regions for exactly two sets, then the regions for one set only, and finally the region outside all three.",
        "Example. Of 50 students, 28 study Mathematics, 23 Physics and 20 Chemistry; 10 study Mathematics and Physics, 8 Mathematics and Chemistry, 9 Physics and Chemistry, and 5 study all three. The centre is 5. Exactly two: M and P only 10 − 5 = 5, M and C only 8 − 5 = 3, P and C only 9 − 5 = 4. One only: M only 28 − 5 − 3 − 5 = 15, P only 23 − 5 − 4 − 5 = 9, C only 20 − 3 − 4 − 5 = 8. Total in at least one = 15 + 9 + 8 + 5 + 3 + 4 + 5 = 49, so 1 student studies none of the three.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "{0} and {∅} are not empty sets. Each has one element. Only ∅ (or { }) is empty.",
    "A set with n elements has 2ⁿ subsets but 2ⁿ − 1 proper subsets. Read which one the question asks for.",
    "Equal sets have the same elements; equivalent sets only have the same number of elements.",
    "In n(A ∪ B) = n(A) + n(B) − n(A ∩ B), forgetting to subtract the overlap is the commonest slip.",
    "In a three-set Venn diagram, fill the centre first and work outwards. Starting with the single-set numbers double-counts.",
    "‘Only A’ means A ∩ B′ (and ∩ C′ for three sets), not the whole of A.",
    "De Morgan: the complement of a union is the intersection of the complements, and vice versa. The ∪ and ∩ swap.",
    "Check a Venn diagram by adding every region: the total must equal n(ξ).",
  ],
  summary:
    "A set is a well-defined collection, written by listing, in words or in set-builder notation. The empty set ∅ has no elements; equal sets share elements and equivalent sets share only their size. A set of n elements has 2ⁿ subsets, 2ⁿ − 1 proper subsets and a power set of size 2ⁿ. Union, intersection, complement and difference combine sets, and De Morgan’s laws give (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′. Use n(A ∪ B) = n(A) + n(B) − n(A ∩ B), or the three-set version, and fill Venn diagrams from the centre outwards.",
  quick: {
    intro: "Weeks 1–2 revision sheet. Learn the notation, the counting formulas and the Venn diagram method.",
    blocks: [
      {
        heading: "1. Notation and types",
        points: [
          "∈ is an element of; ∉ is not; n(A) is the number of elements.",
          "Set-builder: {x : x is even, 1 < x < 9} = {2, 4, 6, 8}.",
          "Empty ∅; finite; infinite; equal (same elements); equivalent (same size); universal ξ.",
        ],
        warning: "{0} is not the empty set.",
      },
      {
        heading: "2. Subsets",
        points: [
          "A ⊆ B: every element of A is in B. ∅ is a subset of every set.",
          "2ⁿ subsets; 2ⁿ − 1 proper subsets; n(P(A)) = 2ⁿ.",
        ],
        memory: "Each element is either in or out: two choices, n times, so 2ⁿ.",
      },
      {
        heading: "3. Operations and laws",
        points: [
          "A ∪ B: in A or B or both. A ∩ B: in both. A′: not in A. A − B = A ∩ B′.",
          "A ∪ A′ = ξ; A ∩ A′ = ∅.",
          "(A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.",
        ],
      },
      {
        heading: "4. Counting",
        points: [
          "n(A ∪ B) = n(A) + n(B) − n(A ∩ B).",
          "Three sets: add the singles, subtract the pairs, add the triple.",
          "Neither = n(ξ) − n(A ∪ B).",
        ],
        memory: "Venn diagrams: centre first, then pairs, then singles, then outside.",
      },
    ],
    likely: [
      { question: "List {x : x is an integer, −2 < x ≤ 3}.", answer: "{−1, 0, 1, 2, 3}." },
      { question: "How many subsets and proper subsets has {a, b, c, d}?", answer: "2⁴ = 16 subsets and 15 proper subsets." },
      { question: "State De Morgan’s laws.", answer: "(A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′." },
      { question: "If n(A) = 15, n(B) = 12 and n(A ∩ B) = 5, find n(A ∪ B).", answer: "15 + 12 − 5 = 22." },
      { question: "Distinguish between equal and equivalent sets.", answer: "Equal sets have exactly the same elements; equivalent sets have the same number of elements." },
      { question: "Is {0} the empty set? Explain.", answer: "No. It has one element, 0. The empty set has no elements." },
      { question: "Write A − B using intersection and complement.", answer: "A − B = A ∩ B′." },
      { question: "In a three-set Venn diagram, which region do you fill first?", answer: "The centre, the elements in all three sets." },
      { question: "40 students all offer at least one of Further Maths (25) and Physics (20). How many offer both?", answer: "25 + 20 − 40 = 5." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "If A = {2, 4, 6, 8} and B = {1, 2, 3, 4}, find A ∩ B.", options: ["{2, 4}", "{1, 2, 3, 4, 6, 8}", "{6, 8}", "∅"], answer: "A", explanation: "Only 2 and 4 are in both sets." },
    { number: 2, kind: "Objective", prompt: "If A = {2, 4, 6, 8} and B = {1, 2, 3, 4}, find A ∪ B.", options: ["{2, 4}", "{1, 2, 3, 4, 6, 8}", "{1, 3}", "{1, 2, 3, 4, 5, 6, 7, 8}"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "How many subsets has a set with 4 elements?", options: ["8", "12", "16", "4"], answer: "C", explanation: "2⁴ = 16." },
    { number: 4, kind: "Objective", prompt: "How many proper subsets has {a, b, c}?", options: ["8", "6", "3", "7"], answer: "D", explanation: "2³ − 1 = 7: every subset except the set itself." },
    { number: 5, kind: "Objective", prompt: "Which of these is the empty set?", options: ["{0}", "∅", "{∅}", "{ 0, ∅ }"], answer: "B", explanation: "{0} and {∅} each contain one element, so neither is empty." },
    { number: 6, kind: "Objective", prompt: "ξ = {1, 2, 3, …, 10} and A = {x : x is a prime number}. Find A′.", options: ["{1, 4, 6, 8, 9, 10}", "{4, 6, 8, 9, 10}", "{1, 4, 6, 8, 10}", "{2, 3, 5, 7}"], answer: "A", explanation: "A = {2, 3, 5, 7}. Note that 1 is not prime, so it belongs to A′." },
    { number: 7, kind: "Objective", prompt: "If n(A) = 15, n(B) = 12 and n(A ∩ B) = 5, find n(A ∪ B).", options: ["27", "32", "22", "17"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "List the set {x : x is an integer, −2 < x ≤ 3}.", options: ["{−2, −1, 0, 1, 2, 3}", "{−1, 0, 1, 2}", "{−2, −1, 0, 1, 2}", "{−1, 0, 1, 2, 3}"], answer: "D", explanation: "−2 is excluded (strictly greater than) and 3 is included." },
    { number: 9, kind: "Objective", prompt: "Which statement is true for every set A?", options: ["A ∩ A′ = ξ", "A ∪ A′ = ξ", "A ∩ ∅ = A", "A ∪ ∅ = ∅"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "By De Morgan’s law, (A ∪ B)′ is equal to", options: ["A′ ∪ B′", "A′ ∩ B′", "A ∩ B", "A′ ∩ B"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "If A ⊂ B, then A ∩ B is", options: ["A", "B", "∅", "ξ"], answer: "A", explanation: "Every element of A is already in B, so the common part is A itself." },
    { number: 12, kind: "Objective", prompt: "How many elements has the power set of {p, q}?", options: ["2", "3", "4", "8"], answer: "C", explanation: "P({p, q}) = {∅, {p}, {q}, {p, q}}." },
    { number: 13, kind: "Objective", prompt: "In a class of 40, every student offers Further Maths or Physics or both. 25 offer Further Maths and 20 offer Physics. How many offer both?", options: ["15", "45", "10", "5"], answer: "D", explanation: "40 = 25 + 20 − n(both), so n(both) = 5." },
    { number: 14, kind: "Objective", prompt: "If A = {1, 2, 3, 4, 5} and B = {4, 5, 6}, find A − B.", options: ["{1, 2, 3}", "{6}", "{4, 5}", "{1, 2, 3, 6}"], answer: "A" },
    { number: 15, kind: "Theory", prompt: "Define, with one example each: (a) the empty set, (b) the universal set, (c) a subset and (d) the power set of a set.", answer: "(a) The empty set has no elements, e.g. the set of months with 32 days, written ∅. (b) The universal set contains all the elements under discussion, e.g. ξ = {1, 2, …, 10} when working with numbers from 1 to 10. (c) A is a subset of B if every element of A is in B, e.g. {2, 4} ⊆ {1, 2, 3, 4}. (d) The power set of A is the set of all subsets of A, e.g. P({p, q}) = {∅, {p}, {q}, {p, q}}." },
    { number: 16, kind: "Theory", prompt: "ξ = {1, 2, 3, …, 12}, A = {multiples of 2} and B = {multiples of 3}. List (a) A ∩ B, (b) A ∪ B, (c) (A ∪ B)′ and (d) A′ ∩ B.", answer: "A = {2, 4, 6, 8, 10, 12} and B = {3, 6, 9, 12}. (a) A ∩ B = {6, 12}. (b) A ∪ B = {2, 3, 4, 6, 8, 9, 10, 12}. (c) (A ∪ B)′ = {1, 5, 7, 11}. (d) A′ = {1, 3, 5, 7, 9, 11}, so A′ ∩ B = {3, 9}." },
    { number: 17, kind: "Theory", prompt: "Using the sets in question 16, verify that (A ∩ B)′ = A′ ∪ B′.", answer: "A ∩ B = {6, 12}, so (A ∩ B)′ = {1, 2, 3, 4, 5, 7, 8, 9, 10, 11}. A′ = {1, 3, 5, 7, 9, 11} and B′ = {1, 2, 4, 5, 7, 8, 10, 11}, so A′ ∪ B′ = {1, 2, 3, 4, 5, 7, 8, 9, 10, 11}. The two sets are equal, which verifies De Morgan’s law." },
    { number: 18, kind: "Theory", prompt: "Of 50 students, 28 study Mathematics, 23 Physics and 20 Chemistry. 10 study Mathematics and Physics, 8 Mathematics and Chemistry, 9 Physics and Chemistry, and 5 study all three. Draw a Venn diagram and find how many study (a) none of the three, (b) exactly one subject and (c) exactly two subjects.", answer: "Centre (all three) = 5. Exactly two: M and P only 5, M and C only 3, P and C only 4. One only: M only 28 − 5 − 3 − 5 = 15, P only 23 − 5 − 4 − 5 = 9, C only 20 − 3 − 4 − 5 = 8. (a) At least one = 15 + 9 + 8 + 5 + 3 + 4 + 5 = 49, so none = 50 − 49 = 1. (b) Exactly one = 15 + 9 + 8 = 32. (c) Exactly two = 5 + 3 + 4 = 12." },
    { number: 19, kind: "Theory", prompt: "In a market survey of 100 traders, 60 sell rice, 45 sell beans and 10 sell neither. Find how many sell (a) both and (b) rice only.", answer: "(a) Let x sell both. Then 60 + 45 − x + 10 = 100, so 115 − x = 100 and x = 15. (b) Rice only = 60 − 15 = 45." },
    { number: 20, kind: "Theory", prompt: "n(ξ) = 30, n(A) = 18, n(B) = 14 and n(A′ ∩ B′) = 4. Find (a) n(A ∩ B) and (b) n(A ∩ B′).", answer: "A′ ∩ B′ is the region outside both sets, so n(A ∪ B) = 30 − 4 = 26. (a) n(A ∩ B) = 18 + 14 − 26 = 6. (b) n(A ∩ B′) = n(A) − n(A ∩ B) = 18 − 6 = 12." },
  ] as PracticeQuestion[],
};
