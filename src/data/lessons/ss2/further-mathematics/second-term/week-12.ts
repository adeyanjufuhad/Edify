import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFurtherMathematicsWeek12: Lesson = {
  id: "ss2-second-further-mathematics-week-12",
  week: "Week 12",
  title: "Revision and examination practice",
  subtitle: "Revises the whole second term, from circles and probability to the binomial expansion, mechanics and inventory, with exam technique and new questions.",
  source: "Written by Edify for the SS2 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the equations and tangent rules for circles, and use them in a new problem.",
    "Apply the probability rules and the counting formulas P(n, r) and C(n, r) to unfamiliar problems.",
    "Expand binomial expressions with negative and fractional powers, and state the range of x.",
    "Solve problems on work, energy, impulse, momentum and projectiles, stating the value of g used.",
    "Calculate the economic order quantity and total cost in an inventory problem.",
    "Plan revision and answer examination questions by showing every step and checking each result.",
  ],
  sections: [
    {
      heading: "1. How to revise this term",
      paragraphs: [
        "Second term covers ten topics, in this order: the circle, the equation of a circle, circles through three points and tangents, probability, permutations, combinations, the binomial expansion, work and energy, projectiles, and the inventory model. Revise each topic by doing two or three questions from its lesson without looking at the worked answer, then check your work against it.",
        "In the examination, write every step. State the value of g you use in any mechanics question, write units with every answer, and check each result a second way before you move on.",
      ],
    },
    {
      heading: "2. Circles and tangents",
      paragraphs: [
        "Worked example. Find the equation of the circle with diameter joining A(−2, 1) and B(4, 5), and find its centre and radius. Step 1: (x + 2)(x − 4) + (y − 1)(y − 5) = 0. Step 2: expand to x² − 2x − 8 + y² − 6y + 5 = 0, so x² + y² − 2x − 6y − 3 = 0. Step 3: the centre is the midpoint (1, 3). Step 4: the radius is √(1² + 3² + 3) = √13, using g = −1, f = −3 and c = −3.",
        "Check: the distance from (1, 3) to A is √(9 + 4) = √13, and to B is √(9 + 4) = √13 ✓. Both end points satisfy the equation: (−2)² + 1² + 4 − 6 − 3 = 0 and 4² + 5² − 8 − 30 − 3 = 0 ✓.",
      ],
    },
    {
      heading: "3. Probability and selection",
      paragraphs: [
        "Worked example. A box holds 5 white and 3 black tokens. Three tokens are taken at random, without replacement. Find the probability of exactly 2 white tokens. The total number of selections is C(8, 3) = 56. The selections with 2 white and 1 black number C(5, 2) × C(3, 1) = 10 × 3 = 30. So the probability is 30/56 = 15/28.",
        "Check: the other cases are 0 white, C(3, 3) = 1; 1 white, C(5, 1) × C(3, 2) = 15; and 3 white, C(5, 3) = 10. Adding them gives 1 + 15 + 30 + 10 = 56, the total, so the cases are complete ✓.",
        "Always decide first whether order matters. Choosing a committee uses C(n, r). Choosing ranked prizes or a PIN with no repeated digits uses P(n, r).",
      ],
    },
    {
      heading: "4. The binomial expansion",
      paragraphs: [
        "Worked example. Expand (1 − 3x)⁻¹ as far as the term in x², and use it to estimate 1 ÷ 0.97. Here n = −1, so the general term is (−1)(−2)…/r! multiplied by (−3x)ʳ, which gives 1 + 3x + 9x² + …. The expansion is valid for |3x| < 1, that is −1/3 < x < 1/3.",
        "Using x = 0.01 gives 1 + 0.03 + 0.0009 = 1.0309, which agrees with 1 ÷ 0.97 = 1.03093 to 4 decimal places. Check: (1 − 3x)(1 + 3x + 9x²) = 1 − 27x³, which equals 1 up to the x² term ✓.",
      ],
    },
    {
      heading: "5. Mechanics, projectiles and inventory",
      paragraphs: [
        "Worked example. A stone is thrown from level ground at 15 m/s at 45° to the horizontal. Take g = 9.8 m/s². The time of flight is 2 × 15 × sin 45° ÷ 9.8 = 2.16 s. The greatest height is 15² × sin²45° ÷ (2 × 9.8) = 225 × 0.5 ÷ 19.6 = 5.74 m. The range is 15² × sin 90° ÷ 9.8 = 22.96 m. Check: the horizontal speed is 15 cos 45° = 10.61 m/s, and 10.61 × 2.16 = 22.9 m, which agrees to rounding ✓.",
        "Inventory. The economic order quantity is √(2DC₀ ÷ h). Check the units: D is per year, C₀ is per order, and h is per unit per year, so every quantity uses the same unit of time. The total cost at the optimum is √(2DC₀h), and the two parts of the cost are equal.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Always state the value of g used in a mechanics question, and use the same g throughout.",
    "A selection problem asks first whether order matters: combination if not, permutation if it does.",
    "For (1 + x)ⁿ with n negative or fractional, the expansion is valid only for |x| < 1.",
    "The tangent to a circle is perpendicular to the radius at the point of contact.",
    "At the economic order quantity, the ordering cost and the holding cost are equal.",
    "Check each answer a second way: substitution, a complementary count, or a product.",
  ],
  summary:
    "Revise by topic, and check every answer a second way. The circle and its tangent, the probability and counting rules, the binomial expansion with its range of x, the mechanics of energy, impulse and projectiles with g stated, and the inventory model together cover the whole second term. Show every step in the examination, state units, and check each result before moving on.",
  quick: {
    intro: "Revision sheet for the whole second term, with the key formulas and exam habits.",
    blocks: [
      {
        heading: "1. Circles and probability",
        points: [
          "Circle: (x − a)² + (y − b)² = r²; general form centre (−g, −f), radius √(g² + f² − c).",
          "Tangent is perpendicular to the radius. Probability: P(A ∩ B) = P(A) × P(B) if independent.",
        ],
      },
      {
        heading: "2. Counting and binomial",
        points: [
          "P(n, r) = n! ÷ (n − r)!; C(n, r) = n! ÷ (r! × (n − r)!).",
          "(1 + x)ⁿ, negative or fractional n: valid for |x| < 1. Coefficient of x is n.",
        ],
        warning: "Use P for ordered choices and C for unordered choices. Do not mix them.",
      },
      {
        heading: "3. Mechanics and inventory",
        points: [
          "KE = ½mv²; PE = mgh (g = 9.8 m/s²); power = work ÷ time; impulse = change in momentum.",
          "Projectile range u² sin 2θ ÷ g. Economic order quantity √(2DC₀ ÷ h).",
        ],
      },
    ],
    likely: [
      { question: "What is the radius of x² + y² + 2gx + 2fy + c = 0?", answer: "√(g² + f² − c)." },
      { question: "Which is greatest at 45° for a projectile on level ground?", answer: "The range." },
      { question: "What is the range of the binomial expansion of (1 + x)⁻² in x?", answer: "|x| < 1." },
      { question: "What is the economic order quantity formula?", answer: "Q = √(2DC₀ ÷ h)." },
      { question: "What is the kinetic energy of a 2 kg object moving at 3 m/s?", answer: "9 J, since ½ × 2 × 3² = 9." },
      { question: "What is the number of ways to pick 2 people from 5, where order does not matter?", answer: "10, since C(5, 2) = 10." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The equation of the circle with centre (5, −2) and radius 4 is", options: ["(x + 5)² + (y − 2)² = 16", "(x − 5)² + (y + 2)² = 16", "(x − 5)² + (y + 2)² = 4", "(x − 5)² + (y − 2)² = 16"], answer: "B", explanation: "Substitute a = 5, b = −2 and r = 4 into the standard form." },
    { number: 2, kind: "Objective", prompt: "The radius of the circle x² + y² − 10x + 6y + 9 = 0 is", options: ["3", "9", "5", "25"], answer: "C", explanation: "r² = 25 + 9 − 9 = 25, so r = 5." },
    { number: 3, kind: "Objective", prompt: "The length of the tangent from the point (6, 0) to the circle x² + y² = 16 is", options: ["2√5", "4", "√52", "20"], answer: "A", explanation: "The circle value at (6, 0) is 36 − 16 = 20, so the length is √20 = 2√5." },
    { number: 4, kind: "Objective", prompt: "Events A and B are mutually exclusive, with P(A) = 0.3 and P(B) = 0.45. Then P(A or B) is", options: ["0.135", "0.45", "0.15", "0.75"], answer: "D", explanation: "For mutually exclusive events, P(A or B) = 0.3 + 0.45 = 0.75." },
    { number: 5, kind: "Objective", prompt: "Events A and B are independent, with P(A) = 0.5 and P(B) = 0.4. Then P(A ∩ B) is", options: ["0.9", "0.1", "0.2", "0.45"], answer: "C", explanation: "For independent events, P(A ∩ B) = 0.5 × 0.4 = 0.2." },
    { number: 6, kind: "Objective", prompt: "P(A) = 0.8 and P(A ∩ B) = 0.2. Then P(B | A) is", options: ["0.25", "0.16", "0.6", "0.2"], answer: "A", explanation: "P(B | A) = P(A ∩ B) ÷ P(A) = 0.2 ÷ 0.8 = 0.25." },
    { number: 7, kind: "Objective", prompt: "A fair die is rolled twice. The probability of two sixes is", options: ["2/36", "1/12", "1/6", "1/36"], answer: "D", explanation: "The two rolls are independent, so the probability is 1/6 × 1/6 = 1/36." },
    { number: 8, kind: "Objective", prompt: "The value of P(6, 2) is", options: ["12", "30", "15", "36"], answer: "B", explanation: "P(6, 2) = 6 × 5 = 30." },
    { number: 9, kind: "Objective", prompt: "A shop has annual demand of 2,500 units, an ordering cost of ₦1,000 per order and a holding cost of ₦50 per unit per year. The economic order quantity is", options: ["158.1 units", "316.2 units", "50 units", "100,000 units"], answer: "B", explanation: "Q = √(2 × 2,500 × 1,000 ÷ 50) = √100,000 = 316.2 units." },
    { number: 10, kind: "Objective", prompt: "A force of 6 N acts on a 3 kg trolley for 4 s. The impulse on the trolley is", options: ["1.5 N s", "2 N s", "24 N s", "18 N s"], answer: "C", explanation: "Impulse = F × t = 6 × 4 = 24 N s." },
    { number: 11, kind: "Objective", prompt: "The number of distinct arrangements of the letters of the word TOTAL is", options: ["60", "120", "30", "20"], answer: "A", explanation: "There are 5 letters with T repeated twice, so 5! ÷ 2! = 60." },
    { number: 12, kind: "Objective", prompt: "The number of 4-letter codes that can be made from 8 different letters, with no letter repeated, is", options: ["336", "4,096", "1,680", "2,520"], answer: "C", explanation: "P(8, 4) = 8 × 7 × 6 × 5 = 1,680." },
    { number: 13, kind: "Objective", prompt: "A 4 kg object moves at 3 m/s. Its momentum is", options: ["12 kg m/s", "7 kg m/s", "1.33 kg m/s", "36 kg m/s"], answer: "A", explanation: "p = mv = 4 × 3 = 12 kg m/s." },
    { number: 14, kind: "Objective", prompt: "A ball is projected from level ground at 40 m/s at 30° to the horizontal. Taking g = 9.8 m/s², its time of flight is", options: ["2.04 s", "8.16 s", "7.07 s", "4.08 s"], answer: "D", explanation: "T = 2 × 40 × sin 30° ÷ 9.8 = 40 ÷ 9.8 = 4.08 s." },
    { number: 15, kind: "Objective", prompt: "The value of C(11, 3) is", options: ["55", "165", "330", "120"], answer: "B", explanation: "C(11, 3) = 11 × 10 × 9 ÷ 6 = 165." },
    { number: 16, kind: "Objective", prompt: "A team of 4 is to be chosen from 6 players, and one named player must be in the team. The number of possible teams is", options: ["5", "15", "10", "20"], answer: "C", explanation: "The named player is fixed, so 3 more are chosen from the other 5: C(5, 3) = 10." },
    { number: 17, kind: "Objective", prompt: "In a group of 12 students, the number of different study groups of 3 that can be formed is", options: ["36", "440", "1,320", "220"], answer: "D", explanation: "C(12, 3) = 12 × 11 × 10 ÷ 6 = 220." },
    { number: 18, kind: "Objective", prompt: "The coefficient of x in the expansion of (1 + 4x)³ is", options: ["4", "12", "48", "64"], answer: "B", explanation: "The x term is C(3, 1) × 4x = 12x." },
    { number: 19, kind: "Objective", prompt: "The coefficient of x² in the expansion of (1 − 2x)⁴ is", options: ["24", "−24", "12", "−48"], answer: "A", explanation: "C(4, 2) × (−2x)² = 6 × 4x² = 24x², and the sign is positive." },
    { number: 20, kind: "Objective", prompt: "A 2 kg ball is dropped from rest from a height of 10 m. Taking g = 9.8 m/s², its kinetic energy just before it hits the ground is", options: ["196 J", "98 J", "19.6 J", "20 J"], answer: "A", explanation: "All the potential energy is converted: mgh = 2 × 9.8 × 10 = 196 J." },
    { number: 21, kind: "Objective", prompt: "Using the first two terms of the expansion of √(1 + x), the value of √1.08 is approximately", options: ["1.02", "1.08", "1.04", "0.96"], answer: "C", explanation: "With x = 0.08, the first two terms are 1 + x/2 = 1 + 0.04 = 1.04." },
    { number: 22, kind: "Objective", prompt: "The coefficient of x² in the expansion of (1 + x) to the power 1/3 is", options: ["1/9", "−1/9", "−2/9", "1/3"], answer: "B", explanation: "The coefficient is n(n − 1) ÷ 2 = (1/3)(−2/3) ÷ 2 = −1/9." },
    { number: 23, kind: "Theory", prompt: "Find the equation of the circle with diameter joining A(−2, 1) and B(4, 5). Give its centre and radius.", answer: "Using (x + 2)(x − 4) + (y − 1)(y − 5) = 0 gives x² + y² − 2x − 6y − 3 = 0. The centre is the midpoint (1, 3), and the radius is √(1 + 9 + 3) = √13. Check: the distance from (1, 3) to A is √(9 + 4) = √13, and A and B both satisfy the equation." },
    { number: 24, kind: "Theory", prompt: "Find the equation of the tangent to the circle x² + y² − 2x − 6y − 3 = 0 at the point (4, 5).", answer: "The centre is (1, 3), so the radius gradient is (5 − 3) ÷ (4 − 1) = 2/3, and the tangent gradient is −3/2. The line is y − 5 = −3/2 (x − 4), which is 3x + 2y − 22 = 0. Check with the tangent formula: 4x + 5y − (x + 4) − 3(y + 5) − 3 = 0 simplifies to 3x + 2y − 22 = 0 ✓." },
    { number: 25, kind: "Theory", prompt: "A box holds 5 white and 3 black tokens. Three tokens are taken at random without replacement. Find the probability of exactly 2 white tokens.", answer: "The number of selections with 2 white and 1 black is C(5, 2) × C(3, 1) = 30, out of C(8, 3) = 56. So the probability is 30/56 = 15/28. Check: 1 + 15 + 30 + 10 = 56 covers every case." },
    { number: 26, kind: "Theory", prompt: "Expand (1 − 3x)⁻¹ as far as the term in x², state the range of x for which the expansion is valid, and use it to estimate 1 ÷ 0.97.", answer: "The expansion is 1 + 3x + 9x² + …, valid for |3x| < 1, so −1/3 < x < 1/3. With x = 0.01 the estimate is 1 + 0.03 + 0.0009 = 1.0309. Check: 1 ÷ 0.97 = 1.03093, which agrees. Also (1 − 3x)(1 + 3x + 9x²) = 1 − 27x³." },
    { number: 27, kind: "Theory", prompt: "A stone of mass 1.5 kg is thrown vertically upwards at 14 m/s. Taking g = 9.8 m/s², find its greatest height and its kinetic energy when it is 5 m above the point of projection.", answer: "At the greatest height the kinetic energy is zero, so the potential energy gain is ½ × 1.5 × 14² = 147 J. Then mgH = 147 gives H = 147 ÷ (1.5 × 9.8) = 10 m. At 5 m the potential energy gain is 1.5 × 9.8 × 5 = 73.5 J, so the kinetic energy is 147 − 73.5 = 73.5 J. Check: v² = 14² − 2 × 9.8 × 5 = 98, and ½ × 1.5 × 98 = 73.5 J ✓." },
    { number: 28, kind: "Theory", prompt: "A 0.6 kg ball moving at 5 m/s is struck by a bat and leaves at 11 m/s in the opposite direction. The contact lasts 0.02 s. Find the impulse on the ball and the average force.", answer: "Take the initial direction as positive. The change in momentum is 0.6 × (−11) − 0.6 × 5 = −6.6 − 3 = −9.6 kg m/s. The impulse is 9.6 N s, in the direction the ball leaves the bat. The average force is 9.6 ÷ 0.02 = 480 N. Check: 480 × 0.02 = 9.6 N s ✓." },
    { number: 29, kind: "Theory", prompt: "A firm has annual demand of 2,000 units, an ordering cost of ₦800 per order and a holding cost of ₦40 per unit per year. Find the economic order quantity, the number of orders a year, and the minimum total annual cost.", answer: "Q = √(2 × 2,000 × 800 ÷ 40) = √80,000 = 282.8 units. The number of orders is 2,000 ÷ 282.8 = 7.07 a year. The minimum total cost is √(2 × 2,000 × 800 × 40) = √128,000,000 = ₦11,314. Check: the ordering cost is 7.07 × ₦800 = ₦5,657 and the holding cost is 141.4 × ₦40 = ₦5,657, which total ₦11,314 ✓." },
    { number: 30, kind: "Theory", prompt: "A ball is projected from level ground at 20 m/s at 60° to the horizontal. Taking g = 9.8 m/s², find the time of flight and the greatest height.", answer: "Time of flight: 2 × 20 × sin 60° ÷ 9.8 = 34.64 ÷ 9.8 = 3.53 s. Greatest height: (20 sin 60°)² ÷ (2 × 9.8) = 300 ÷ 19.6 = 15.31 m. Check: the vertical speed is 17.32 m/s, so 17.32² = 300 and the height is 300 ÷ 19.6 = 15.31 m ✓." },
  ] as PracticeQuestion[],
};
