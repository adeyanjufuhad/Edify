import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFurtherMathematicsWeek6: Lesson = {
  id: "ss2-second-further-mathematics-week-6",
  week: "Week 06",
  title: "Combinations: selection and choice",
  subtitle: "Count selections where order does not matter, handle conditional selections, and use combinations in probability and daily-life problems.",
  source: "Written by Edify for the SS2 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the meaning of a combination as a selection in which order does not matter.",
    "Calculate C(n, r) = n! ÷ (r! × (n − r)!) and relate it to P(n, r).",
    "Solve conditional selection problems, where some people or objects must be included or excluded, or where groups are selected separately.",
    "Solve probability problems involving selection, using combinations.",
    "Demonstrate the use of combinations in daily-life situations such as committees, teams and handshakes.",
  ],
  sections: [
    {
      heading: "1. What a combination is",
      paragraphs: [
        "A combination is a selection in which order does not matter. Choosing two students for a debate is a combination, because the pair ‘Ada and Musa’ is the same pair as ‘Musa and Ada’. In this lesson the number of ways of choosing r objects from n different objects is written C(n, r).",
        "Compare this with a permutation. Choosing a president and a secretary from 8 members is a permutation, P(8, 2) = 8 × 7 = 56, because the order of the two posts matters. A committee of 2 with no posts is a combination, C(8, 2) = 28. Each pair of people gives two permutations, so P(8, 2) = 2! × C(8, 2) = 2 × 28 = 56 ✓.",
        "Worked example. A committee of 3 is chosen from 8 people. The answer is C(8, 3) = 56 (worked out in Section 2). Check: P(8, 3) = 336 and 336 ÷ 3! = 336 ÷ 6 = 56 ✓.",
      ],
    },
    {
      heading: "2. The formula and its use",
      paragraphs: [
        "C(n, r) = n! ÷ (r! × (n − r)!). A quicker way is to multiply r numbers from n downwards and divide by r!. For example, C(10, 5) = (10 × 9 × 8 × 7 × 6) ÷ (5 × 4 × 3 × 2 × 1) = 30,240 ÷ 120 = 252.",
        "Check with the factorial form: 10! ÷ (5! × 5!) = 3,628,800 ÷ (120 × 120) = 3,628,800 ÷ 14,400 = 252 ✓. Also C(n, r) = C(n, n − r). So C(8, 3) = C(8, 5) = 56, which is useful when r is large.",
        "Other values: C(n, 0) = 1 and C(n, n) = 1, because there is only one way to select nothing or everything.",
      ],
    },
    {
      heading: "3. Conditional selection",
      paragraphs: [
        "A conditional selection has a rule, such as ‘must include’ or ‘must have 3 boys’. Use the rule to count each case, then add the cases.",
        "Worked example 1. A committee of 5 is chosen from 6 boys and 4 girls, and it must have exactly 3 boys. Choose the boys and girls separately: C(6, 3) × C(4, 2) = 20 × 6 = 120. Check: add all the cases that give 5 members. The number of boys can be 5, 4, 3, 2, 1 or 0, giving 6 + 60 + 120 + 60 + 6 + 0 = 252 = C(10, 5) ✓.",
        "Worked example 2. A committee of 5 is chosen from 10 people, and Mrs Bello must be included. The other 4 members are chosen from the remaining 9 people: C(9, 4) = 126. Check: committees that do not include Mrs Bello are C(9, 5) = 126, and 252 − 126 = 126 ✓.",
      ],
    },
    {
      heading: "4. Probability involving selection",
      paragraphs: [
        "If a selection is made at random, every selection is equally likely. The probability of an event is the number of favourable selections divided by the total number of selections, both counted using combinations.",
        "Worked example. Using the 6 boys and 4 girls from Section 3, a committee of 5 is chosen at random. Find the probability that it has exactly 3 boys, and the probability that it has at least 3 boys. Exactly 3 boys: 120 ÷ 252 = 10/21, which is about 0.476. At least 3 boys: the favourable cases are 6 + 60 + 120 = 186, so the probability is 186/252 = 31/42, which is about 0.738.",
        "Check: the complement of ‘at least 3 boys’ is ‘at most 2 boys’, which has 60 + 6 = 66 cases. So 1 − 66/252 = 186/252 = 31/42 ✓.",
      ],
    },
    {
      heading: "5. Combinations in daily life",
      paragraphs: [
        "Combinations appear whenever a group is picked without caring about order. Examples include choosing a team, picking a set of books, or choosing toppings for a meal.",
        "Worked example. Each of 10 students shakes hands once with each other student. The number of handshakes is the number of pairs, C(10, 2) = (10 × 9) ÷ (2 × 1) = 45. Check: each of the 10 students shakes 9 hands, which counts 90 handshakes, but each handshake is counted twice, so 90 ÷ 2 = 45 ✓.",
      ],
      points: [
        "Order matters: permutation P(n, r).",
        "Order does not matter: combination C(n, r).",
        "Conditional rules: count each case separately, then add.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A combination ignores order; a permutation does not.",
    "C(n, r) = C(n, n − r), which makes large values easy to find.",
    "C(n, 0) = 1 and C(n, n) = 1.",
    "A conditional selection is counted case by case, and the cases are added.",
    "A selection made at random gives probability = favourable combinations ÷ total combinations.",
    "A pair among n people gives C(n, 2) = n(n − 1) ÷ 2 pairs.",
  ],
  summary:
    "A combination counts selections in which order does not matter, written C(n, r) = n! ÷ (r! × (n − r)!). A conditional selection is counted case by case and the cases are added. Probability with selections divides favourable combinations by total combinations. Combinations describe committees, teams and handshakes.",
  quick: {
    intro: "Week 6 revision sheet. Combinations, conditional selections, probability with selection and daily-life examples.",
    blocks: [
      {
        heading: "1. Meaning and formula",
        points: [
          "C(n, r) counts selections of r from n where order does not matter.",
          "C(n, r) = n! ÷ (r! × (n − r)!). Also P(n, r) = r! × C(n, r).",
        ],
      },
      {
        heading: "2. Conditional selection",
        points: [
          "Count each group separately, then multiply the groups for one case.",
          "Must include a named person: C(n − 1, r − 1).",
        ],
        warning: "Add the cases when the rule allows more than one split.",
      },
      {
        heading: "3. Probability and daily life",
        points: [
          "Probability = favourable selections ÷ total selections.",
          "Handshakes or pairs among n people: C(n, 2).",
        ],
      },
    ],
    likely: [
      { question: "Does order matter in a combination?", answer: "No." },
      { question: "What is C(8, 3)?", answer: "56." },
      { question: "What is the value of C(n, 0)?", answer: "1." },
      { question: "How many handshakes occur among 10 people, each shaking hands once with each other?", answer: "45, since C(10, 2) = 45." },
      { question: "How many ways can a 5-person committee include a named person chosen from 10 people?", answer: "C(9, 4) = 126." },
      { question: "What is C(n, r) equal to, using the factorial form?", answer: "n! ÷ (r! × (n − r)!)." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The notation C(n, r) counts", options: ["selections of r objects from n where order does not matter", "arrangements of r objects from n in order", "the number of objects in a set", "the sum of n and r"], answer: "A", explanation: "A combination is a selection in which order does not matter." },
    { number: 2, kind: "Objective", prompt: "The value of C(8, 3) is", options: ["56", "24", "168", "336"], answer: "A", explanation: "C(8, 3) = 8 × 7 × 6 ÷ 6 = 56." },
    { number: 3, kind: "Objective", prompt: "C(10, 0) equals", options: ["0", "10", "1", "10!"], answer: "C", explanation: "There is exactly one way to select nothing." },
    { number: 4, kind: "Objective", prompt: "C(9, 7) equals", options: ["2", "9", "36", "72"], answer: "C", explanation: "C(9, 7) = C(9, 2) = 9 × 8 ÷ 2 = 36." },
    { number: 5, kind: "Objective", prompt: "A committee of 4 is chosen from 7 people. The number of different committees is", options: ["28", "35", "210", "840"], answer: "B", explanation: "C(7, 4) = 7 × 6 × 5 × 4 ÷ 24 = 35." },
    { number: 6, kind: "Objective", prompt: "The relationship between P(n, r) and C(n, r) is", options: ["P(n, r) = C(n, r) ÷ n!", "P(n, r) = n! × C(n, r)", "P(n, r) = C(n, r) + r!", "P(n, r) = r! × C(n, r)"], answer: "D", explanation: "Each combination of r objects can be ordered in r! ways." },
    { number: 7, kind: "Objective", prompt: "Ten people each shake hands once with every other person. The number of handshakes is", options: ["45", "20", "90", "100"], answer: "A", explanation: "C(10, 2) = 45 pairs, and each pair shakes hands once." },
    { number: 8, kind: "Objective", prompt: "The value of C(6, 3) × C(4, 2) is", options: ["20", "120", "6", "252"], answer: "B", explanation: "C(6, 3) = 20 and C(4, 2) = 6, so the product is 120." },
    { number: 9, kind: "Objective", prompt: "The number of ways to choose 5 people from 10 that must include one named person is", options: ["210", "252", "126", "45"], answer: "C", explanation: "The named person is fixed, so 4 more are chosen from 9: C(9, 4) = 126." },
    { number: 10, kind: "Objective", prompt: "A committee of 5 is chosen at random from 6 boys and 4 girls. The probability that it has exactly 3 boys is", options: ["3/10", "1/2", "10/21", "2/5"], answer: "C", explanation: "The favourable selections are 120 out of 252, and 120/252 = 10/21." },
    { number: 11, kind: "Objective", prompt: "The number of ways to select a 2-person team from 12 students is", options: ["24", "66", "132", "144"], answer: "B", explanation: "C(12, 2) = 12 × 11 ÷ 2 = 66." },
    { number: 12, kind: "Objective", prompt: "How many different selections of 3 fruits can be made from 5 different fruits, where order does not matter?", options: ["125", "15", "60", "10"], answer: "D", explanation: "C(5, 3) = C(5, 2) = 10." },
    { number: 13, kind: "Objective", prompt: "A bag contains 4 red and 6 blue balls. The number of ways to choose exactly 2 red balls and 1 blue ball is", options: ["36", "15", "60", "120"], answer: "A", explanation: "C(4, 2) × C(6, 1) = 6 × 6 = 36." },
    { number: 14, kind: "Objective", prompt: "The value of C(12, 9) is", options: ["924", "84", "495", "220"], answer: "D", explanation: "C(12, 9) = C(12, 3) = 12 × 11 × 10 ÷ 6 = 220." },
    { number: 15, kind: "Objective", prompt: "The number of ways to choose 4 letters from the 26 letters of the alphabet, where order does not matter, is", options: ["14,950", "358,800", "456,976", "7,800"], answer: "A", explanation: "C(26, 4) = 26 × 25 × 24 × 23 ÷ 24 = 14,950. The option 358,800 is P(26, 4), where order matters." },
    { number: 16, kind: "Theory", prompt: "Explain the difference between a permutation and a combination, using the example of choosing 2 people from 8.", answer: "A permutation counts ordered choices, such as a president and a secretary: P(8, 2) = 56. A combination counts choices where order does not matter, such as a two-person committee: C(8, 2) = 28. Each committee of 2 can be ordered in 2 ways, so P(8, 2) = 2 × 28 = 56." },
    { number: 17, kind: "Theory", prompt: "A bag holds 5 red and 7 black pens. Three pens are taken at random. Find the probability that all three are black.", answer: "The number of ways to choose 3 black pens from 7 is C(7, 3) = 35. The total number of ways to choose 3 pens from 12 is C(12, 3) = 220. The probability is 35/220 = 7/44. Check: 7/12 × 6/11 × 5/10 = 210/1,320 = 7/44." },
    { number: 18, kind: "Theory", prompt: "A committee of 4 is chosen from 5 men and 6 women. Find the number of committees that include at least one man.", answer: "The total number of committees is C(11, 4) = 330. The committees with no men are C(6, 4) = 15, so the answer is 330 − 15 = 315. Check by cases: 1 man and 3 women gives 5 × 20 = 100; 2 men and 2 women gives 10 × 15 = 150; 3 men and 1 woman gives 10 × 6 = 60; 4 men gives 5. The total is 100 + 150 + 60 + 5 = 315." },
    { number: 19, kind: "Theory", prompt: "Explain why C(n, r) is equal to C(n, n − r).", answer: "Choosing r people to be in a group also decides the n − r people who are left out. Each selection of r people has exactly one matching selection of n − r people, and the reverse is also true. So the two counts are equal. For example, C(8, 3) = 56 = C(8, 5)." },
    { number: 20, kind: "Theory", prompt: "A class of 20 students elects a 3-person committee. In how many ways can the committee be chosen if two named students must be included?", answer: "The two named students are already in, so only one more member is needed, chosen from the other 18 students. The number of ways is C(18, 1) = 18." },
  ] as PracticeQuestion[],
};
