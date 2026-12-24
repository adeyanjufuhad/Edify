import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFurtherMathematicsWeek9: Lesson = {
  id: "ss2-second-further-mathematics-week-9",
  week: "Week 09",
  title: "Work, energy, power, impulse and momentum",
  subtitle: "Calculate work, kinetic and potential energy, power, impulse, and momentum, including collisions where two objects stick together.",
  source: "Written by Edify for the SS2 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the concepts of work, power and energy, and state their SI units.",
    "Calculate the work done by a constant force, including a force acting at an angle to the displacement.",
    "Calculate kinetic energy and gravitational potential energy, and use the work–energy principle.",
    "Calculate power as work done per second and as force multiplied by speed.",
    "Solve problems on impulse and momentum, including collisions in which two objects stick together.",
  ],
  sections: [
    {
      heading: "1. Work",
      paragraphs: [
        "Work is done when a force moves its point of application. For a constant force F that moves an object a distance d in the direction of the force, the work done is W = F × d. The SI unit of work is the joule (J), where 1 J = 1 N m. If the force makes an angle θ with the direction of motion, only the component of the force along the motion does work: W = F × d × cos θ.",
        "Worked example 1. A force of 10 N pulls a box 5 m along a horizontal floor, in the direction of the force. W = 10 × 5 = 50 J.",
        "Worked example 2. The same 10 N force now acts at 60° above the horizontal, and the box still moves 5 m along the floor. W = 10 × 5 × cos 60° = 50 × 0.5 = 25 J. Check: the horizontal component of the force is 10 cos 60° = 5 N, and 5 N × 5 m = 25 J ✓. The vertical component does no work, because it is at right angles to the motion, and cos 90° = 0.",
      ],
    },
    {
      heading: "2. Kinetic and potential energy",
      paragraphs: [
        "Kinetic energy is the energy an object has because it moves: KE = ½mv², where m is the mass in kg and v is the speed in m/s. Gravitational potential energy is the energy an object has because of its height: PE = mgh, where g = 9.8 m/s² is the gravitational field strength used in this lesson and h is the height in metres.",
        "Worked example 1. A 2 kg block is lifted 5 m vertically, with g = 9.8 m/s². The gain in potential energy is PE = 2 × 9.8 × 5 = 98 J. Check: the work done against gravity equals the force 2 × 9.8 = 19.6 N multiplied by the 5 m lift, which is 98 J ✓.",
        "Worked example 2. A car of mass 1,000 kg moves at 20 m/s. Its kinetic energy is ½ × 1,000 × 20² = 200,000 J. Check: 20² = 400, and ½ × 1,000 × 400 = 200,000 ✓.",
        "The work–energy principle says that the net work done on an object equals its change in kinetic energy. The same car speeds up from 10 m/s to 20 m/s. Its kinetic energy changes from ½ × 1,000 × 100 = 50,000 J to 200,000 J, so the net work done is 150,000 J. Check: 200,000 − 50,000 = 150,000 ✓.",
      ],
    },
    {
      heading: "3. Power",
      paragraphs: [
        "Power is the rate of doing work: P = W ÷ t. Its SI unit is the watt (W), where 1 W = 1 J/s. For a force moving at a steady speed v in the direction of the force, P = F × v.",
        "Worked example. A man of mass 60 kg climbs 12 m of stairs in 20 s, with g = 9.8 m/s². The work done against gravity is W = 60 × 9.8 × 12 = 7,056 J. The power is P = 7,056 ÷ 20 = 352.8 W. Check: the climbing speed is 12 ÷ 20 = 0.6 m/s and the force needed is 60 × 9.8 = 588 N, so P = 588 × 0.6 = 352.8 W ✓.",
      ],
    },
    {
      heading: "4. Momentum and impulse",
      paragraphs: [
        "The momentum of an object is p = mv, measured in kg m/s. A force acting over a time produces an impulse, J = F × t, measured in N s. The impulse equals the change in momentum: F × t = mv − mu, where u is the initial velocity and v the final velocity. Take one direction as positive, and use a negative sign for the opposite direction.",
        "Worked example. A 0.5 kg ball hits a wall at 10 m/s and rebounds at 6 m/s in the opposite direction. Take the initial direction as positive. The change in momentum is 0.5 × (−6) − 0.5 × 10 = −3 − 5 = −8 kg m/s. So the impulse is 8 N s in the direction opposite to the initial motion. Check: 0.5 × (10 + 6) = 0.5 × 16 = 8 ✓.",
        "If the ball is in contact with the wall for 0.02 s, the average force is 8 ÷ 0.02 = 400 N. Check: 400 × 0.02 = 8 N s ✓.",
      ],
    },
    {
      heading: "5. Conservation of momentum in collisions",
      paragraphs: [
        "When no external force acts on a system, its total momentum stays the same. In a collision where the objects stick together, the combined mass moves off with a common velocity.",
        "Worked example. A 2 kg truck moving at 3 m/s runs into a 1 kg trolley at rest, and they stick together. Total momentum before = 2 × 3 + 1 × 0 = 6 kg m/s. Total mass after = 3 kg, so the common velocity is v = 6 ÷ 3 = 2 m/s. Check: after the collision, 3 × 2 = 6 kg m/s, which equals the momentum before ✓.",
        "Kinetic energy is not conserved here. Before: ½ × 2 × 3² = 9 J. After: ½ × 3 × 2² = 6 J. The 3 J lost is changed to heat and sound in the collision.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Work is force × distance only when the force acts in the direction of the motion; otherwise multiply by cos θ.",
    "Kinetic energy depends on v², so doubling the speed quadruples the kinetic energy.",
    "Power is work per second, measured in watts, and 1 W = 1 J/s.",
    "Impulse is measured in N s, which equals kg m/s, the unit of momentum.",
    "Momentum is conserved in a collision if no external force acts; kinetic energy is not always conserved.",
    "When the question gives g, use the value given (g = 9.8 m/s² in this lesson).",
  ],
  summary:
    "Work is force multiplied by distance in the direction of the force, and power is work done per second. Kinetic energy is ½mv², gravitational potential energy is mgh with g = 9.8 m/s², and the net work done equals the change in kinetic energy. Impulse equals the change in momentum, measured in N s or kg m/s. In a collision with no external force, the total momentum is conserved, but kinetic energy may not be.",
  quick: {
    intro: "Week 9 revision sheet. Work, energy, power, impulse and momentum, with g = 9.8 m/s² where needed.",
    blocks: [
      {
        heading: "1. Work and energy",
        points: [
          "Work W = F × d × cos θ, in joules (J).",
          "Kinetic energy ½mv². Potential energy mgh, with g = 9.8 m/s².",
          "Net work = change in kinetic energy.",
        ],
        warning: "Kinetic energy uses v squared. Doubling the speed quadruples the kinetic energy.",
      },
      {
        heading: "2. Power",
        points: [
          "Power P = W ÷ t, in watts (W). Also P = F × v.",
          "1 W = 1 J/s.",
        ],
      },
      {
        heading: "3. Momentum and impulse",
        points: [
          "Momentum p = mv, in kg m/s. Impulse = F × t = mv − mu, in N s.",
          "Collisions: total momentum before = total momentum after, if no external force.",
        ],
      },
    ],
    likely: [
      { question: "What is the SI unit of work?", answer: "The joule (J)." },
      { question: "What is kinetic energy?", answer: "½mv²." },
      { question: "What is the power if work done is 600 J in 3 s?", answer: "200 W." },
      { question: "What is the unit of impulse?", answer: "N s, which equals kg m/s." },
      { question: "In a collision with no external force, what is conserved?", answer: "Total momentum." },
      { question: "If the speed of an object doubles, how does its kinetic energy change?", answer: "It is multiplied by four." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The SI unit of work is", options: ["the watt", "the newton", "the joule", "the kilogram"], answer: "C", explanation: "Work is measured in joules, where 1 J = 1 N m." },
    { number: 2, kind: "Objective", prompt: "The work done by a force F that moves an object a distance d in the direction of the force is", options: ["F² × d", "F ÷ d", "F + d", "F × d"], answer: "D", explanation: "Work done = force × distance in the direction of the force." },
    { number: 3, kind: "Objective", prompt: "A force of 10 N pulls a box 5 m along a floor, in the direction of the force. The work done is", options: ["2 J", "15 J", "50 J", "500 J"], answer: "C", explanation: "W = 10 × 5 = 50 J." },
    { number: 4, kind: "Objective", prompt: "A 2 kg block is lifted 5 m vertically. Taking g = 9.8 m/s², its gain in gravitational potential energy is", options: ["98 J", "19.6 J", "49 J", "10 J"], answer: "A", explanation: "PE = mgh = 2 × 9.8 × 5 = 98 J." },
    { number: 5, kind: "Objective", prompt: "A car of mass 1,000 kg moves at 20 m/s. Its kinetic energy is", options: ["20,000 J", "200,000 J", "400,000 J", "10,000 J"], answer: "B", explanation: "KE = ½ × 1,000 × 20² = 200,000 J." },
    { number: 6, kind: "Objective", prompt: "If the speed of a moving object doubles, its kinetic energy", options: ["doubles", "quadruples", "halves", "stays the same"], answer: "B", explanation: "Kinetic energy depends on the square of the speed, so doubling v multiplies KE by 2² = 4." },
    { number: 7, kind: "Objective", prompt: "Power is defined as", options: ["work done per unit time", "force multiplied by time", "work done per unit distance", "energy divided by mass"], answer: "A", explanation: "Power is the rate of doing work, P = W ÷ t." },
    { number: 8, kind: "Objective", prompt: "The SI unit of power is the", options: ["joule", "pascal", "newton", "watt"], answer: "D", explanation: "Power is measured in watts, where 1 W = 1 J/s." },
    { number: 9, kind: "Objective", prompt: "A machine does 6,000 J of work in 4 s. Its power is", options: ["24,000 W", "6,004 W", "1,500 W", "150 W"], answer: "C", explanation: "P = 6,000 ÷ 4 = 1,500 W." },
    { number: 10, kind: "Objective", prompt: "The momentum of a 0.5 kg ball moving at 8 m/s is", options: ["8.5 kg m/s", "16 kg m/s", "0.0625 kg m/s", "4 kg m/s"], answer: "D", explanation: "p = mv = 0.5 × 8 = 4 kg m/s." },
    { number: 11, kind: "Objective", prompt: "The impulse produced by a force of 12 N acting for 3 s is", options: ["36 N s", "9 N s", "4 N s", "15 N s"], answer: "A", explanation: "Impulse = F × t = 12 × 3 = 36 N s." },
    { number: 12, kind: "Objective", prompt: "A ball of mass 0.2 kg changes its velocity from 5 m/s to 15 m/s in the same direction. The impulse on the ball is", options: ["2 N s", "4 N s", "1 N s", "20 N s"], answer: "A", explanation: "Impulse = change in momentum = 0.2 × 15 − 0.2 × 5 = 2 N s." },
    { number: 13, kind: "Objective", prompt: "A 2 kg truck moving at 3 m/s hits a 1 kg trolley at rest, and they stick together. Their common velocity is", options: ["1 m/s", "6 m/s", "3 m/s", "2 m/s"], answer: "D", explanation: "Momentum is conserved: 2 × 3 = 3 × v, so v = 2 m/s." },
    { number: 14, kind: "Objective", prompt: "A force of 400 N acts on a ball for 0.02 s. The change in momentum of the ball is", options: ["20,000 N s", "8 N s", "0.00005 N s", "420 N s"], answer: "B", explanation: "The change in momentum equals the impulse, 400 × 0.02 = 8 N s." },
    { number: 15, kind: "Objective", prompt: "A car of mass 800 kg speeds up from 5 m/s to 15 m/s. The net work done on the car is", options: ["40,000 J", "160,000 J", "80,000 J", "100,000 J"], answer: "C", explanation: "The change in KE is ½ × 800 × (15² − 5²) = 400 × 200 = 80,000 J." },
    { number: 16, kind: "Theory", prompt: "A 70 kg man climbs 15 m of stairs in 30 s. Taking g = 9.8 m/s², calculate his power output.", answer: "Work done against gravity = 70 × 9.8 × 15 = 10,290 J. Power = 10,290 ÷ 30 = 343 W. Check: the speed is 15 ÷ 30 = 0.5 m/s and the force is 70 × 9.8 = 686 N, so 686 × 0.5 = 343 W ✓." },
    { number: 17, kind: "Theory", prompt: "A 0.4 kg ball moving at 6 m/s hits a wall and rebounds at 4 m/s in the opposite direction. Find the impulse on the ball, stating its direction.", answer: "Take the initial direction as positive. The change in momentum is 0.4 × (−4) − 0.4 × 6 = −1.6 − 2.4 = −4 kg m/s. The impulse is 4 N s, directed opposite to the ball’s initial motion. Check: 0.4 × (6 + 4) = 4 ✓." },
    { number: 18, kind: "Theory", prompt: "A 0.05 kg bullet moving at 400 m/s is stopped in 0.01 s by a wooden block. Find the average force on the bullet.", answer: "The change in momentum is 0.05 × 0 − 0.05 × 400 = −20 kg m/s, so the impulse has magnitude 20 N s. The average force is 20 ÷ 0.01 = 2,000 N, directed opposite to the bullet’s motion. Check: 2,000 × 0.01 = 20 N s ✓." },
    { number: 19, kind: "Theory", prompt: "A 1,500 kg car moving at 12 m/s collides with a stationary 500 kg car, and the two move off together. Find their common speed.", answer: "Total momentum before = 1,500 × 12 = 18,000 kg m/s. The combined mass is 2,000 kg, so the common speed is 18,000 ÷ 2,000 = 9 m/s. Check: 2,000 × 9 = 18,000 ✓." },
    { number: 20, kind: "Theory", prompt: "Explain why doubling the speed of a car makes its braking distance about four times longer, if the braking force stays the same.", answer: "Kinetic energy is ½mv², so doubling v multiplies the kinetic energy by 4. The brakes must remove this energy by doing work against the braking force, W = F × d. If F is the same, the distance d must be four times greater to do four times the work." },
  ] as PracticeQuestion[],
};
