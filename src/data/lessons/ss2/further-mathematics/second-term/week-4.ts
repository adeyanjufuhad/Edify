import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFurtherMathematicsWeek4: Lesson = {
  id: "ss2-second-further-mathematics-week-4",
  week: "Week 04",
  title: "Probability: approaches, events and tree diagrams",
  subtitle: "Compare the classical, frequential and axiomatic approaches, use the rules for events, conditional probability and probability trees.",
  source: "Written by Edify for the SS2 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Identify the classical, frequential and axiomatic approaches to probability and state the rules that follow from each.",
    "Define a random experiment, sample space, event and event space, and find the probability of an event and its complement.",
    "Distinguish mutually exclusive, independent and conditional events, using the probability formulas for each.",
    "Calculate conditional probability using P(B | A) = P(A ∩ B) ÷ P(A).",
    "Solve probability problems by drawing and using a probability tree.",
  ],
  sections: [
    {
      heading: "1. Three approaches to probability",
      paragraphs: [
        "The classical approach works when every outcome is equally likely. The probability of an event A is P(A) = n(A)/n(S), where n(A) is the number of outcomes in A and n(S) is the number of outcomes in the sample space. For example, a fair die has six equally likely outcomes, and the event ‘the score is even’ has three of them, so P(even) = 3/6 = 1/2.",
        "The frequential approach uses experimental results. The relative frequency of an event is the number of times it occurs divided by the total number of trials. Relative frequency settles near the true probability as the number of trials grows. Example: a coin tossed 500 times gave 262 heads, so the relative frequency of heads is 262/500 = 0.524, close to 0.5.",
        "The axiomatic approach states the rules that any probability must obey. The main axioms are: 0 ≤ P(A) ≤ 1 for every event A; P(S) = 1 for the whole sample space; and if A and B are mutually exclusive, P(A or B) = P(A) + P(B). From these rules, P(A′) = 1 − P(A), where A′ is the complement of A.",
      ],
    },
    {
      heading: "2. Sample space, events and the event space",
      paragraphs: [
        "A random experiment is an action whose result cannot be known in advance, such as rolling a die. Each possible result is an outcome. The set of all outcomes is the sample space S, and an event is any set of outcomes. For a die, S = {1, 2, 3, 4, 5, 6}. The event ‘the score is prime’ is A = {2, 3, 5}.",
        "The event space is the collection of all possible events of an experiment. If an experiment has n equally likely outcomes, the event space has 2ⁿ events, including the impossible event (the empty set) and the certain event S. For a die, the event space has 2⁶ = 64 events.",
        "Worked example. Find P(A) and P(A′) for A = {2, 3, 5}. P(A) = 3/6 = 1/2. The complement A′ = {1, 4, 6} has P(A′) = 3/6 = 1/2. Check: P(A) + P(A′) = 1/2 + 1/2 = 1, as required.",
      ],
    },
    {
      heading: "3. Mutually exclusive and independent events",
      paragraphs: [
        "Two events are mutually exclusive if they cannot both happen. Then P(A ∩ B) = 0, and P(A or B) = P(A) + P(B). Two events are independent if the occurrence of one does not change the probability of the other. Then P(A ∩ B) = P(A) × P(B). Mutually exclusive events with non-zero probabilities can never be independent, because P(A ∩ B) = 0 would have to equal a non-zero product.",
        "Worked example. A die is rolled. Let A = ‘the score is even’ = {2, 4, 6} and B = ‘the score is 1, 2 or 3’ = {1, 2, 3}. P(A) = 1/2 and P(B) = 1/2. A ∩ B = {2}, so P(A ∩ B) = 1/6. Since P(A) × P(B) = 1/4 and 1/6 is not equal to 1/4, the events are not independent. Check: the shared outcome {2} is one of the six equally likely outcomes, so P(A ∩ B) = 1/6 directly.",
      ],
    },
    {
      heading: "4. Conditional probability",
      paragraphs: [
        "The conditional probability of B given A is the probability that B occurs when A is known to have occurred. It is P(B | A) = P(A ∩ B) ÷ P(A), provided P(A) is not zero. Working in the reduced sample space given by A often makes this easier to see.",
        "Worked example. In a class of 40 students, 25 take Mathematics, 18 take Physics, and 10 take both. Let A be the event ‘the student takes Mathematics’ and B the event ‘the student takes Physics’. Find P(B | A), that is P(Physics | Mathematics). Step 1: P(A ∩ B) = 10/40 and P(A) = 25/40. Step 2: P(B | A) = (10/40) ÷ (25/40) = 10/25 = 2/5 = 0.4. Check: among the 25 Mathematics students, 10 also take Physics, and 10/25 = 0.4.",
        "Number taking neither = 40 − (25 + 18 − 10) = 40 − 33 = 7, so P(neither) = 7/40. Check: 1 − 33/40 = 7/40 ✓.",
      ],
    },
    {
      heading: "5. Probability trees",
      paragraphs: [
        "A probability tree shows each stage of an experiment as branches. Write the probability on each branch. The probability of a complete path is the product of the branch probabilities along it. The probability of an event made of several paths is the sum of those path probabilities. The probabilities at each stage must add up to 1.",
        "Worked example. A bag has 3 red and 5 blue balls. Two balls are drawn one after another without replacement. Draw the tree: the first draw has R with probability 3/8 and B with 5/8. If the first ball is red, the second draw has R with 2/7 and B with 5/7. If the first is blue, the second has R with 3/7 and B with 4/7.",
        "The four paths give RR = 3/8 × 2/7 = 6/56 = 3/28, RB = 3/8 × 5/7 = 15/56, BR = 5/8 × 3/7 = 15/56, and BB = 5/8 × 4/7 = 20/56. Check: 6 + 15 + 15 + 20 = 56, so the total is 56/56 = 1. For at least one red ball, add RR, RB and BR: 6/56 + 15/56 + 15/56 = 36/56 = 9/14. Check by the complement: 1 − BB = 1 − 20/56 = 36/56 ✓.",
      ],
      diagram: "Draw a first-stage split into R (3/8) and B (5/8). From R, draw second-stage branches R (2/7) and B (5/7). From B, draw second-stage branches R (3/7) and B (4/7). Write the four end results RR, RB, BR and BB with their products beside them.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Every probability lies from 0 to 1 inclusive, and P(sample space) = 1.",
    "P(A′) = 1 − P(A), so a complement is often quicker than a direct count.",
    "Mutually exclusive means P(A ∩ B) = 0; independent means P(A ∩ B) = P(A) × P(B).",
    "Mutually exclusive events with non-zero probabilities cannot be independent.",
    "Without replacement, the total falls by one at each draw, so the second branch uses a smaller denominator.",
    "On a tree, multiply along a path, then add the paths that give the event.",
  ],
  summary:
    "The classical approach uses equally likely outcomes, the frequential approach uses relative frequencies from experiments, and the axiomatic approach uses rules such as 0 ≤ P(A) ≤ 1. Mutually exclusive events have P(A ∩ B) = 0, while independent events satisfy P(A ∩ B) = P(A) × P(B). Conditional probability is P(B | A) = P(A ∩ B) ÷ P(A). A probability tree multiplies along each path and adds the paths that give the event.",
  quick: {
    intro: "Week 4 revision sheet. Approaches, events, conditional probability and probability trees.",
    blocks: [
      {
        heading: "1. Approaches and rules",
        points: [
          "Classical: P(A) = n(A)/n(S), for equally likely outcomes.",
          "Frequential: relative frequency = times it occurred ÷ number of trials.",
          "Axioms: 0 ≤ P(A) ≤ 1, P(S) = 1, and P(A′) = 1 − P(A).",
        ],
      },
      {
        heading: "2. Events",
        points: [
          "Mutually exclusive: P(A ∩ B) = 0.",
          "Independent: P(A ∩ B) = P(A) × P(B).",
          "Event space of n equally likely outcomes: 2ⁿ events.",
        ],
        warning: "Mutually exclusive does not mean independent.",
      },
      {
        heading: "3. Conditional probability and trees",
        points: [
          "P(B | A) = P(A ∩ B) ÷ P(A).",
          "On a tree, multiply along a path and add the paths for the event.",
        ],
      },
    ],
    likely: [
      { question: "What is the classical probability formula?", answer: "P(A) = n(A) ÷ n(S)." },
      { question: "What is P(A′) in terms of P(A)?", answer: "1 − P(A)." },
      { question: "What is the probability of A and B if they are mutually exclusive?", answer: "Zero." },
      { question: "What is P(B | A) in terms of P(A ∩ B) and P(A)?", answer: "P(A ∩ B) ÷ P(A)." },
      { question: "A tree path has branch probabilities 1/2 and 1/3. What is the path probability?", answer: "1/6." },
      { question: "How many events are in the event space of a fair coin toss?", answer: "Four." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The classical probability of an event A is given by", options: ["n(A) divided by n(S)", "n(S) divided by n(A)", "n(A) plus n(S)", "n(A) multiplied by n(S)"], answer: "A", explanation: "Classical probability counts the favourable outcomes out of all equally likely outcomes." },
    { number: 2, kind: "Objective", prompt: "A fair die is rolled once. The probability of getting a prime number is", options: ["1/6", "1/3", "2/3", "1/2"], answer: "D", explanation: "The primes are 2, 3 and 5, so 3 of the 6 outcomes give 3/6 = 1/2." },
    { number: 3, kind: "Objective", prompt: "The relative frequency of an event is", options: ["the number of trials divided by the number of times it occurs", "the number of times it occurs divided by the number of trials", "the number of outcomes divided by the sample space", "the probability of its complement"], answer: "B", explanation: "Relative frequency is found from experimental results: occurrences divided by trials." },
    { number: 4, kind: "Objective", prompt: "Which of these is an axiom of probability?", options: ["0 ≤ P(A) ≤ 1", "P(A) = 2", "P(S) = 0", "P(A) + P(B) = 0"], answer: "A", explanation: "Every probability lies from 0 to 1 inclusive, and P(S) = 1." },
    { number: 5, kind: "Objective", prompt: "If A and B are mutually exclusive, then P(A or B) equals", options: ["P(A) − P(B)", "P(A) × P(B)", "P(A) + P(B)", "P(A) + P(B) − 1"], answer: "C", explanation: "Mutually exclusive events share no outcomes, so their probabilities add." },
    { number: 6, kind: "Objective", prompt: "An experiment has 6 equally likely outcomes. The number of events in its event space is", options: ["6", "64", "36", "12"], answer: "B", explanation: "The event space has 2⁶ = 64 events." },
    { number: 7, kind: "Objective", prompt: "A card is drawn from a standard pack of 52 cards. The probability that it is not a heart is", options: ["3/4", "13/52", "1/4", "1/2"], answer: "A", explanation: "There are 39 non-heart cards, and 39/52 = 3/4." },
    { number: 8, kind: "Objective", prompt: "Two events A and B are independent if", options: ["P(A) = P(B)", "P(A ∩ B) = 0", "P(A ∪ B) = 1", "P(A ∩ B) = P(A) × P(B)"], answer: "D", explanation: "Independence means the probability of both equals the product of the separate probabilities." },
    { number: 9, kind: "Objective", prompt: "Events A and B are mutually exclusive if", options: ["they always happen together", "they cannot both happen", "they have equal probabilities", "they are independent"], answer: "B", explanation: "Mutually exclusive events have no outcome in common." },
    { number: 10, kind: "Objective", prompt: "P(A) = 0.6, P(B) = 0.5 and P(A ∩ B) = 0.3. Then P(B | A) equals", options: ["0.3", "0.9", "0.6", "0.5"], answer: "D", explanation: "P(B | A) = 0.3 ÷ 0.6 = 0.5." },
    { number: 11, kind: "Objective", prompt: "A bag has 3 red and 5 blue balls. A ball is taken out and not replaced, then a second ball is taken. The probability that both are red is", options: ["3/8", "9/64", "3/28", "15/56"], answer: "C", explanation: "The product is 3/8 × 2/7 = 6/56 = 3/28." },
    { number: 12, kind: "Objective", prompt: "In a group of 50 students, 30 study Economics, 20 study Biology, and 12 study both. The probability that a student studies neither subject is", options: ["18/50", "12/38", "6/25", "38/50"], answer: "C", explanation: "Neither = 50 − (30 + 20 − 12) = 12, and 12/50 = 6/25." },
    { number: 13, kind: "Objective", prompt: "On a probability tree, the probability of a complete path is found by", options: ["dividing the first probability by the second", "adding the probabilities along its branches", "subtracting the second probability from the first", "multiplying the probabilities along its branches"], answer: "D", explanation: "Along one path, the branch probabilities multiply." },
    { number: 14, kind: "Objective", prompt: "A student passes Mathematics with probability 0.7 and English with probability 0.6, independently. The probability that the student passes both is", options: ["0.6", "0.13", "0.42", "1.3"], answer: "C", explanation: "For independent events, 0.7 × 0.6 = 0.42." },
    { number: 15, kind: "Objective", prompt: "A fair coin is tossed twice. The probability of getting two heads is", options: ["1/4", "1/2", "1/3", "1/8"], answer: "A", explanation: "Each toss gives heads with probability 1/2, so the result is 1/2 × 1/2 = 1/4." },
    { number: 16, kind: "Theory", prompt: "Distinguish between the classical and the frequential approaches to probability. Give one example of each.", answer: "The classical approach needs equally likely outcomes and uses P = n(A)/n(S), for example P(6) = 1/6 for a fair die, without any trials. The frequential approach uses experimental results, P is estimated by occurrences divided by trials, and the estimate settles as trials increase; for example 262 heads in 500 tosses gives 0.524." },
    { number: 17, kind: "Theory", prompt: "Explain what is meant by the sample space and the event space of a single fair coin tossed once.", answer: "The sample space is S = {H, T}, the set of all outcomes. The event space is the set of all events, which are the empty set, {H}, {T} and {H, T}. That is 2² = 4 events." },
    { number: 18, kind: "Theory", prompt: "A bag contains 4 green and 6 yellow sweets. Two sweets are taken one after another without replacement. Find the probability that both are yellow.", answer: "P(both yellow) = 6/10 × 5/9 = 30/90 = 1/3. Check: C(6, 2) ÷ C(10, 2) = 15 ÷ 45 = 1/3." },
    { number: 19, kind: "Theory", prompt: "A bag contains 4 green and 6 yellow sweets. Two sweets are taken one after another without replacement. Find the probability that at least one of them is green.", answer: "P(no green) = P(both yellow) = 6/10 × 5/9 = 1/3, so P(at least one green) = 1 − 1/3 = 2/3. Check: the favourable selections are 4 × 6 + C(4, 2) = 24 + 6 = 30 out of C(10, 2) = 45, and 30/45 = 2/3." },
    { number: 20, kind: "Theory", prompt: "Explain the difference between mutually exclusive events and independent events. Give one example of each.", answer: "Mutually exclusive events cannot happen together, so P(A ∩ B) = 0. For example, a die roll cannot give both 2 and 5. Independent events do not affect each other, so P(A ∩ B) = P(A) × P(B). For example, a head on a coin and a 6 on a die. Events with non-zero probabilities that are mutually exclusive are never independent." },
  ] as PracticeQuestion[],
};
