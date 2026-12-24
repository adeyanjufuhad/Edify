import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondFurtherMathematicsWeek10: Lesson = {
  id: "ss2-second-further-mathematics-week-10",
  week: "Week 10",
  title: "Projectiles",
  subtitle: "Resolve a projectile’s velocity, find its time of flight, greatest height, range and path, and solve problems on an inclined plane.",
  source: "Written by Edify for the SS2 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Resolve the velocity of a projectile into horizontal and vertical components.",
    "Find the time of flight, the greatest height and the range of a projectile on level ground.",
    "Use the equation of the trajectory to find the height of a projectile at a given horizontal distance.",
    "Solve problems on a particle projected up an inclined plane, where the inclined plane is the implied plane of motion.",
  ],
  sections: [
    {
      heading: "1. Components of the motion",
      paragraphs: [
        "A projectile is a body that is thrown or fired and then moves under gravity alone. In this lesson air resistance is ignored, and g = 9.8 m/s² acts vertically downwards. A projectile launched with speed u at an angle θ above the horizontal has two independent components. The horizontal component is u cos θ and the vertical component is u sin θ.",
        "The horizontal velocity stays at u cos θ throughout the flight, because there is no horizontal force. The vertical velocity changes at a rate of g, so it decreases on the way up, is zero at the greatest height, and increases on the way down. Horizontal and vertical motion are solved separately, and time links the two.",
      ],
    },
    {
      heading: "2. Time of flight, greatest height and range",
      paragraphs: [
        "For a projectile launched and landing on level ground, the time of flight is T = 2u sin θ ÷ g. The greatest height is H = u² sin²θ ÷ (2g). The range is R = u² sin 2θ ÷ g. The time of flight comes from setting the vertical displacement to zero: u sin θ × t − ½gt² = 0.",
        "Worked example. A ball is projected from level ground at 20 m/s at 30° to the horizontal, with g = 9.8 m/s². Time of flight: T = 2 × 20 × sin 30° ÷ 9.8 = 2 × 20 × 0.5 ÷ 9.8 = 20 ÷ 9.8 = 2.04 s. Greatest height: H = 20² × sin²30° ÷ (2 × 9.8) = 400 × 0.25 ÷ 19.6 = 5.10 m. Range: R = 20² × sin 60° ÷ 9.8 = 400 × 0.866 ÷ 9.8 = 35.35 m.",
        "Checks. At the top the vertical speed is zero, so 0² = (10)² − 2 × 9.8 × H, giving H = 100 ÷ 19.6 = 5.10 m ✓. The range can also be found as horizontal speed × time: 17.32 × 2.04 = 35.33 m, which agrees to rounding ✓. The range is largest when sin 2θ = 1, that is when θ = 45°.",
      ],
    },
    {
      heading: "3. The path of a projectile",
      paragraphs: [
        "Eliminating time from the horizontal and vertical equations gives the trajectory: y = x tan θ − g x² ÷ (2u² cos²θ). It gives the height y of the projectile when it has travelled a horizontal distance x.",
        "Worked example. Using the same ball (u = 20 m/s, θ = 30°, g = 9.8 m/s²), find its height when x = 20 m. Substitute: y = 20 tan 30° − 9.8 × 20² ÷ (2 × 20² × cos²30°) = 11.547 − 3,920 ÷ 600 = 11.547 − 6.533 = 5.01 m.",
        "Check: the horizontal distance 20 m takes t = 20 ÷ (20 cos 30°) = 20 ÷ 17.32 = 1.1547 s. In that time the vertical displacement is 10 × 1.1547 − 4.9 × 1.1547² = 11.547 − 6.533 = 5.01 m, which agrees ✓.",
      ],
    },
    {
      heading: "4. Projectile along an inclined plane",
      paragraphs: [
        "Many problems have a particle projected up a plane inclined at an angle α to the horizontal. The particle moves along the plane. Take the direction up the plane as positive. If the plane is smooth, the only force along it is the component of weight, mg sin α, which acts down the plane.",
        "So the deceleration along the plane is g sin α. The time to stop is t = u ÷ (g sin α), and the distance travelled up the plane before stopping is s = u² ÷ (2g sin α).",
        "Worked example. A particle is projected up a smooth plane inclined at 30° to the horizontal, with speed 14 m/s parallel to the plane. Take g = 9.8 m/s². The deceleration is 9.8 × sin 30° = 9.8 × 0.5 = 4.9 m/s². The time to stop is 14 ÷ 4.9 = 2.86 s. The distance up the plane is 14² ÷ (2 × 4.9) = 196 ÷ 9.8 = 20 m. Check: using v² = u² − 2as with v = 0, 0 = 196 − 2 × 4.9 × 20 = 196 − 196 ✓. Because the plane is smooth, the particle slides back to its starting point with speed 14 m/s.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Horizontal velocity stays constant in flight when air resistance is ignored.",
    "At the greatest height the vertical velocity is zero, but the horizontal velocity is not.",
    "The range is largest at 45°, because sin 2θ = 1 when θ = 45°.",
    "The time of flight is 2u sin θ ÷ g, and the range is u² sin 2θ ÷ g; do not confuse them.",
    "On an inclined plane, the deceleration up a smooth plane is g sin α, not g.",
    "On a smooth plane, a particle returns to its starting point with the same speed it had at projection.",
  ],
  summary:
    "Resolve the launch velocity into u cos θ horizontally and u sin θ vertically, with the horizontal velocity constant in flight. The time of flight is 2u sin θ ÷ g, the greatest height is u² sin²θ ÷ (2g), and the range on level ground is u² sin 2θ ÷ g, with g = 9.8 m/s². For a particle projected up a smooth inclined plane, the deceleration is g sin α, so the distance up the plane is u² ÷ (2g sin α).",
  quick: {
    intro: "Week 10 revision sheet. Projectiles on level ground and up an inclined plane. g = 9.8 m/s² where needed.",
    blocks: [
      {
        heading: "1. Components",
        points: [
          "Horizontal: u cos θ, constant in flight (air resistance ignored).",
          "Vertical: u sin θ, zero at the greatest height.",
        ],
      },
      {
        heading: "2. Formulas on level ground",
        points: [
          "Time of flight T = 2u sin θ ÷ g.",
          "Greatest height H = u² sin²θ ÷ (2g). Range R = u² sin 2θ ÷ g.",
        ],
        warning: "The range is largest at 45°. Do not mix up the time of flight and the range.",
      },
      {
        heading: "3. Inclined plane",
        points: [
          "Smooth plane, projected up: deceleration g sin α.",
          "Time to stop u ÷ (g sin α). Distance up the plane u² ÷ (2g sin α).",
        ],
      },
    ],
    likely: [
      { question: "What is the horizontal component of a velocity u at angle θ?", answer: "u cos θ." },
      { question: "What is the vertical velocity of a projectile at its greatest height?", answer: "Zero." },
      { question: "What is the time of flight on level ground for a launch at speed u and angle θ?", answer: "2u sin θ ÷ g." },
      { question: "At what angle is the range on level ground greatest?", answer: "45°." },
      { question: "What is the deceleration of a particle projected up a smooth plane inclined at α?", answer: "g sin α." },
      { question: "What is the distance up a smooth inclined plane before stopping?", answer: "u² ÷ (2g sin α)." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The horizontal component of a velocity u that makes an angle θ with the horizontal is", options: ["u sin θ", "u cos θ", "u tan θ", "u ÷ cos θ"], answer: "B", explanation: "The horizontal component is the adjacent side of the velocity triangle, so it is u cos θ." },
    { number: 2, kind: "Objective", prompt: "Neglecting air resistance, the horizontal velocity of a projectile", options: ["increases steadily", "decreases steadily", "is constant", "is zero at the top of the path"], answer: "C", explanation: "There is no horizontal force, so the horizontal velocity does not change." },
    { number: 3, kind: "Objective", prompt: "At the greatest height of a projectile launched from level ground, its vertical velocity is", options: ["u sin θ", "g", "u", "zero"], answer: "D", explanation: "The vertical velocity falls to zero at the highest point." },
    { number: 4, kind: "Objective", prompt: "A ball is projected from level ground at 20 m/s at 30° to the horizontal. Taking g = 9.8 m/s², its time of flight is", options: ["2.04 s", "1.02 s", "3.53 s", "10.0 s"], answer: "A", explanation: "T = 2 × 20 × sin 30° ÷ 9.8 = 2.04 s." },
    { number: 5, kind: "Objective", prompt: "For the same ball, projected at 20 m/s at 30° on level ground with g = 9.8 m/s², the greatest height is", options: ["2.55 m", "20.41 m", "10.20 m", "5.10 m"], answer: "D", explanation: "H = 20² sin²30° ÷ (2 × 9.8) = 400 × 0.25 ÷ 19.6 = 5.10 m." },
    { number: 6, kind: "Objective", prompt: "On level ground, the range of a projectile with a fixed speed is greatest when the angle of projection is", options: ["30°", "60°", "45°", "90°"], answer: "C", explanation: "The range u² sin 2θ ÷ g is greatest when sin 2θ = 1, which needs 2θ = 90°." },
    { number: 7, kind: "Objective", prompt: "The horizontal distance covered by a projectile during its time of flight is found by", options: ["u sin θ × T", "u cos θ × T", "u × T", "T ÷ u"], answer: "B", explanation: "The horizontal velocity is u cos θ and it is constant, so distance = speed × time." },
    { number: 8, kind: "Objective", prompt: "The range of a projectile launched from level ground is given by", options: ["u sin θ ÷ g", "u² sin 2θ ÷ g", "u² cos θ ÷ g", "2u sin θ ÷ g"], answer: "B", explanation: "The range formula is R = u² sin 2θ ÷ g. The expression 2u sin θ ÷ g is the time of flight." },
    { number: 9, kind: "Objective", prompt: "Neglecting air resistance, the acceleration of a projectile in flight is", options: ["g, directed vertically downwards", "zero", "g, directed horizontally", "u, along the path"], answer: "A", explanation: "Gravity is the only force, and it acts vertically downwards with acceleration g." },
    { number: 10, kind: "Objective", prompt: "The equation y = x tan θ − g x² ÷ (2u² cos²θ) gives", options: ["the range only", "the path of the projectile", "the time of flight only", "the speed at the ground"], answer: "B", explanation: "It is the trajectory: the height y at horizontal distance x." },
    { number: 11, kind: "Objective", prompt: "A projectile lands on level ground after 4 s. Taking g = 9.8 m/s², its vertical component of launch velocity is", options: ["19.6 m/s", "9.8 m/s", "4 m/s", "39.2 m/s"], answer: "A", explanation: "T = 2u sin θ ÷ g gives u sin θ = gT ÷ 2 = 9.8 × 4 ÷ 2 = 19.6 m/s." },
    { number: 12, kind: "Objective", prompt: "Taking g = 9.8 m/s², a particle is projected up a smooth plane inclined at 30° to the horizontal. Its deceleration along the plane is", options: ["4.9 m/s²", "8.49 m/s²", "9.8 m/s²", "2.45 m/s²"], answer: "A", explanation: "The deceleration is g sin 30° = 9.8 × 0.5 = 4.9 m/s²." },
    { number: 13, kind: "Objective", prompt: "A particle is projected up a smooth plane inclined at 30° to the horizontal, with speed 10 m/s parallel to the plane. Taking g = 9.8 m/s², the distance it travels up the plane before stopping is", options: ["5.1 m", "20.4 m", "10.2 m", "50 m"], answer: "C", explanation: "s = u² ÷ (2g sin 30°) = 100 ÷ 9.8 = 10.2 m." },
    { number: 14, kind: "Objective", prompt: "A stone is thrown horizontally from the top of a building at 12 m/s. Neglecting air resistance, its horizontal speed after 2 s is", options: ["24 m/s", "12 m/s", "0 m/s", "19.6 m/s"], answer: "B", explanation: "The horizontal speed stays at 12 m/s throughout the flight." },
    { number: 15, kind: "Objective", prompt: "A ball is projected from level ground at 25 m/s at 45° to the horizontal. Taking g = 9.8 m/s², its range is", options: ["125.0 m", "31.89 m", "63.78 m", "45.10 m"], answer: "C", explanation: "R = 25² sin 90° ÷ 9.8 = 625 ÷ 9.8 = 63.78 m." },
    { number: 16, kind: "Theory", prompt: "A ball is projected from level ground at 30 m/s at 40° to the horizontal. Taking g = 9.8 m/s², find the time of flight, the greatest height and the range, each correct to 2 decimal places.", answer: "Time of flight: 2 × 30 × sin 40° ÷ 9.8 = 38.57 ÷ 9.8 = 3.94 s. Greatest height: 30² × sin²40° ÷ 19.6 = 900 × 0.4132 ÷ 19.6 = 18.97 m. Range: 30² × sin 80° ÷ 9.8 = 900 × 0.9848 ÷ 9.8 = 90.44 m. Check: the range is horizontal speed × time = 30 cos 40° × 3.94 = 22.98 × 3.94 = 90.5 m, which agrees to rounding." },
    { number: 17, kind: "Theory", prompt: "A particle is projected up a smooth plane inclined at 30° to the horizontal, with speed 8 m/s parallel to the plane. Taking g = 9.8 m/s², find the distance it travels up the plane and the time taken to stop.", answer: "The deceleration is g sin 30° = 4.9 m/s². The distance is 8² ÷ (2 × 4.9) = 64 ÷ 9.8 = 6.53 m. The time is 8 ÷ 4.9 = 1.63 s. Check: 0² = 8² − 2 × 4.9 × 6.53 = 64 − 64 ✓." },
    { number: 18, kind: "Theory", prompt: "Show that the range of a projectile on level ground is the same for angles θ and 90° − θ.", answer: "The range is R = u² sin 2θ ÷ g. For the angle 90° − θ, the range is u² sin 2(90° − θ) ÷ g = u² sin (180° − 2θ) ÷ g. Since sin (180° − 2θ) = sin 2θ, the two ranges are equal. For example, 30° and 60° give the same range." },
    { number: 19, kind: "Theory", prompt: "A ball is projected from level ground at 20 m/s at 30° to the horizontal. Taking g = 9.8 m/s², use the equation of the trajectory to find its height when it has travelled 10 m horizontally.", answer: "Substitute x = 10 into y = x tan θ − g x² ÷ (2u² cos²θ): y = 10 tan 30° − 9.8 × 100 ÷ (2 × 400 × 0.75) = 5.774 − 980 ÷ 600 = 5.774 − 1.633 = 4.14 m. Check: the time to travel 10 m is 10 ÷ (20 cos 30°) = 0.5774 s, and the height is 10 × 0.5774 − 4.9 × 0.5774² = 5.774 − 1.633 = 4.14 m ✓." },
    { number: 20, kind: "Theory", prompt: "A particle is projected up a smooth inclined plane and comes to rest at a point before sliding back. Explain why it returns to its starting point with the same speed it had at projection.", answer: "The plane is smooth, so no friction acts and no energy is lost. Gravity is the only force that does work, and the gain in potential energy on the way up equals the loss on the way down. So at the starting height the kinetic energy, and therefore the speed, is the same as at projection." },
  ] as PracticeQuestion[],
};
