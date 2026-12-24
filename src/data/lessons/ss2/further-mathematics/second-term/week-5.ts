import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFurtherMathematicsWeek5: Lesson = {
  id: "ss2-second-further-mathematics-week-5",
  week: "Week 05",
  title: "Permutations: arrangements, cyclic and identical objects",
  subtitle: "Count ordered arrangements, arrangements around a circle, arrangements with identical letters, and arrangements where objects may repeat.",
  source: "Written by Edify for the SS2 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the term permutation and use P(n, r) = n! ÷ (n − r)! to count ordered selections.",
    "Find the number of arrangements of n different objects in a row.",
    "Solve problems on cyclic permutations, where objects are arranged in a circle.",
    "Solve problems on arrangements of identical objects.",
    "Solve problems on arrangements with repetition, where an object may be used more than once.",
  ],
  sections: [
    {
      heading: "1. What a permutation is",
      paragraphs: [
        "A permutation is an arrangement in which order matters. Choosing a chairman and a secretary from a club is a permutation, because the order of the two posts makes a difference. The number of ways of choosing and arranging r objects from n different objects is written P(n, r).",
        "The formula is P(n, r) = n! ÷ (n − r)!, where n! = n × (n − 1) × … × 2 × 1 and 0! = 1. Worked example: the top three finishers in a race of 8 runners. P(8, 3) = 8! ÷ 5! = 8 × 7 × 6 = 336. Check: 8! ÷ 5! = 40320 ÷ 120 = 336, and 8 × 7 × 6 = 336 ✓.",
      ],
    },
    {
      heading: "2. Arranging different objects in a row",
      paragraphs: [
        "When all n different objects are arranged in a row, the number of arrangements is n!. This is P(n, n), because every object is used. The first place can be filled in n ways, the second in n − 1 ways, and so on down to one way for the last place.",
        "Worked example. Four different textbooks are placed on a shelf in a row. The number of ways is 4! = 4 × 3 × 2 × 1 = 24. Check: P(4, 4) = 4! ÷ 0! = 24 ÷ 1 = 24 ✓.",
      ],
    },
    {
      heading: "3. Cyclic permutations",
      paragraphs: [
        "In a circle there is no first or last place. Turning the whole circle does not change the arrangement, so only the order of people relative to each other matters. For n different objects in a circle, the number of cyclic permutations is (n − 1)!.",
        "Worked example. Six people sit around a round table. Count the arrangements, treating rotations as the same. Fix one person in a seat; the other five can be arranged in 5! = 120 ways. Check: there are 6! = 720 arrangements in a row, and each circular arrangement is counted 6 times in those 720 (once for each rotation), so 720 ÷ 6 = 120 ✓.",
      ],
    },
    {
      heading: "4. Arrangements of identical objects",
      paragraphs: [
        "If some objects are identical, swapping them does not give a new arrangement. If there are n objects in total, with p identical of one kind, q identical of another kind and so on, the number of distinct arrangements is n! ÷ (p! × q! × …).",
        "Worked example. Find the number of distinct arrangements of the letters of MISSISSIPPI. There are 11 letters: I appears 4 times, S appears 4 times, P appears 2 times. So the number is 11! ÷ (4! × 4! × 2!) = 39,916,800 ÷ (24 × 24 × 2) = 39,916,800 ÷ 1,152 = 34,650.",
        "Check: 34,650 × 1,152 = 39,916,800, which is 11!. A second check: 5 flags, 3 red and 2 blue, give 5! ÷ (3! × 2!) = 120 ÷ 12 = 10 arrangements, which can be listed as RRRBB, RRBRB, and so on.",
      ],
    },
    {
      heading: "5. Arrangements with repetition",
      paragraphs: [
        "Repetition is different from identical objects. Here an object may be used more than once, and each choice is made from the same set. If r places are filled from n types, and repetition is allowed, the number of arrangements is nʳ. If repetition is not allowed, the count is P(n, r).",
        "Worked example. A four-digit PIN uses the digits 0 to 9, and digits may be repeated. The number of PINs is 10 × 10 × 10 × 10 = 10⁴ = 10,000. Check: if repetition were not allowed, the count would be P(10, 4) = 10 × 9 × 8 × 7 = 5,040, which is smaller, as expected.",
      ],
      points: [
        "Distinct objects, no repetition: P(n, r) = n! ÷ (n − r)!.",
        "Distinct objects in a circle: (n − 1)!.",
        "Identical objects: n! ÷ (p! × q! × …).",
        "Repetition allowed: nʳ.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "0! = 1, and P(n, n) = n!.",
    "In a circle, the number of arrangements of n different objects is (n − 1)!, not n!.",
    "For identical letters, divide by the factorial of each repeated count.",
    "Repetition allowed gives nʳ; repetition not allowed gives P(n, r).",
    "Check a letter count by making sure the repeat counts add up to the total number of letters.",
    "A word such as ARRANGE has repeated letters, so its arrangements are fewer than 7!.",
  ],
  summary:
    "A permutation counts ordered selections, with P(n, r) = n! ÷ (n − r)!. Arranging n different objects in a circle gives (n − 1)! arrangements, because rotations are the same. Identical objects are handled by dividing n! by the factorial of each repeated count. When repetition is allowed, the number of arrangements is nʳ.",
  quick: {
    intro: "Week 5 revision sheet. Permutations in a row, in a circle, with identical objects, and with repetition.",
    blocks: [
      {
        heading: "1. Row and selection",
        points: [
          "P(n, r) = n! ÷ (n − r)!, and 0! = 1.",
          "n different objects in a row: n!.",
        ],
      },
      {
        heading: "2. Circle and identical objects",
        points: [
          "n different objects in a circle: (n − 1)!.",
          "Identical objects: n! ÷ (p! × q! × …).",
        ],
        warning: "In a circle, rotations are the same, so divide by n, which gives (n − 1)!.",
      },
      {
        heading: "3. Repetition",
        points: [
          "Repetition allowed: nʳ.",
          "Repetition not allowed: P(n, r).",
        ],
      },
    ],
    likely: [
      { question: "What is P(7, 3)?", answer: "210, since 7 × 6 × 5 = 210." },
      { question: "How many ways can 6 people sit around a round table?", answer: "120, since (6 − 1)! = 120." },
      { question: "What is the formula for the letters of a word with repeated letters?", answer: "n! ÷ (p! × q! × …)." },
      { question: "How many 3-digit codes are possible from digits 0 to 9 with repetition?", answer: "1,000, since 10³ = 1,000." },
      { question: "What is the value of 0!?", answer: "1." },
      { question: "How many arrangements does LEVEL have?", answer: "30, since 5! ÷ (2! × 2!) = 30." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The value of P(7, 3) is", options: ["21", "35", "343", "210"], answer: "D", explanation: "P(7, 3) = 7 × 6 × 5 = 210." },
    { number: 2, kind: "Objective", prompt: "The value of 5! is", options: ["120", "60", "25", "5"], answer: "A", explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120." },
    { number: 3, kind: "Objective", prompt: "The value of 0! is", options: ["0", "1", "undefined", "10"], answer: "B", explanation: "By definition, 0! = 1." },
    { number: 4, kind: "Objective", prompt: "The number of ways to arrange 4 different books in a row is", options: ["4", "24", "12", "256"], answer: "B", explanation: "4! = 24." },
    { number: 5, kind: "Objective", prompt: "The number of arrangements of 6 people around a round table, where rotations are the same, is", options: ["6", "720", "360", "120"], answer: "D", explanation: "(6 − 1)! = 5! = 120." },
    { number: 6, kind: "Objective", prompt: "A chairman and a secretary are chosen from 9 members. The number of ways to choose them is", options: ["72", "18", "36", "81"], answer: "A", explanation: "P(9, 2) = 9 × 8 = 72, since the order of the two posts matters." },
    { number: 7, kind: "Objective", prompt: "The number of distinct arrangements of the letters of the word LEVEL is", options: ["5", "10", "30", "120"], answer: "C", explanation: "5! ÷ (2! × 2!) = 120 ÷ 4 = 30." },
    { number: 8, kind: "Objective", prompt: "The number of distinct arrangements of the letters of MISSISSIPPI is", options: ["39,916,800", "11,200", "34,650", "2,520"], answer: "C", explanation: "11! ÷ (4! × 4! × 2!) = 34,650." },
    { number: 9, kind: "Objective", prompt: "The number of distinct arrangements of 3 red flags and 2 blue flags in a row is", options: ["5", "10", "20", "120"], answer: "B", explanation: "5! ÷ (3! × 2!) = 120 ÷ 12 = 10." },
    { number: 10, kind: "Objective", prompt: "A 4-digit PIN uses the digits 0 to 9, and digits may be repeated. The number of possible PINs is", options: ["10,000", "5,040", "4,096", "6,561"], answer: "A", explanation: "There are 10 choices for each of the 4 places, so 10⁴ = 10,000." },
    { number: 11, kind: "Objective", prompt: "The letters A, B, C and D are arranged in a row so that A is first. The number of arrangements is", options: ["4", "24", "12", "6"], answer: "D", explanation: "With A fixed first, the letters B, C and D can be arranged in 3! = 6 ways." },
    { number: 12, kind: "Objective", prompt: "Five different people sit around a round table, where rotations are the same. The number of arrangements is", options: ["5", "24", "12", "120"], answer: "B", explanation: "Fix one person’s seat; the other four can be arranged in 4! = 24 ways, and rotations are the same." },
    { number: 13, kind: "Objective", prompt: "The number of permutations of 3 objects chosen from 6 distinct objects is", options: ["20", "120", "216", "720"], answer: "B", explanation: "P(6, 3) = 6 × 5 × 4 = 120." },
    { number: 14, kind: "Objective", prompt: "The number of distinct arrangements of the letters of the word ARRANGE is", options: ["630", "5,040", "2,520", "1,260"], answer: "D", explanation: "ARRANGE has 7 letters with A and R each repeated twice, so 7! ÷ (2! × 2!) = 1,260." },
    { number: 15, kind: "Objective", prompt: "The number of ordered pairs of letters that can be chosen from A, B and C with no repetition is", options: ["3", "8", "9", "6"], answer: "D", explanation: "P(3, 2) = 3 × 2 = 6." },
    { number: 16, kind: "Theory", prompt: "Explain why the number of arrangements of 6 people in a circle is 5! and not 6!.", answer: "In a circle only the relative positions matter. Each arrangement in a row can be rotated six ways, and all six rotations give the same circular arrangement. So the number of circular arrangements is 6! ÷ 6 = 5! = 120." },
    { number: 17, kind: "Theory", prompt: "Find the number of distinct arrangements of the letters of the word SUCCESS.", answer: "SUCCESS has 7 letters: S appears 3 times, C appears 2 times, and U and E once each. The number of arrangements is 7! ÷ (3! × 2!) = 5,040 ÷ 12 = 420. Check: 420 × 12 = 5,040 = 7!." },
    { number: 18, kind: "Theory", prompt: "Find the number of ways to arrange 3 boys and 2 girls in a row so that the 2 girls sit next to each other.", answer: "Treat the two girls as one block. There are then 4 units, which can be arranged in 4! = 24 ways. The two girls can swap places inside the block in 2! = 2 ways. The total is 24 × 2 = 48. Check: 5! = 120 arrangements in all, and 48 is two-fifths of 120, which is the chance the girls are together." },
    { number: 19, kind: "Theory", prompt: "Find the number of three-letter codes that can be made from the 26 letters of the alphabet if letters may be repeated.", answer: "Each of the 3 places can be filled in 26 ways, so the number of codes is 26³ = 26 × 26 × 26 = 17,576. Check: 26² = 676, and 676 × 26 = 17,576." },
    { number: 20, kind: "Theory", prompt: "Explain the difference between a permutation without repetition and an arrangement with repetition, giving one example of each.", answer: "A permutation without repetition chooses r different objects from n, each used at most once, so the count is P(n, r). For example, choosing the first three of 10 different runners gives P(10, 3) = 10 × 9 × 8 = 720. An arrangement with repetition allows an object to be used again, so the count is nʳ. For example, a three-digit code using digits 0 to 9 with repetition gives 10³ = 1,000 codes." },
  ] as PracticeQuestion[],
};
