import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const chem2Week2: Lesson = {
  id: "ss1-second-chemistry-week-2",
  week: "Week 02",
  title: "Gas laws (Part 2): Charles' law, the pressure law and the combined gas law",
  subtitle: "Work out how the volume and pressure of a fixed mass of gas change with the kelvin temperature, and combine the laws in one calculation.",
  source: "Written by Edify for the SS1 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "State Charles' law and use V₁/T₁ = V₂/T₂ at constant pressure, with temperatures in kelvin.",
    "State the pressure law and use P₁/T₁ = P₂/T₂ at constant volume, with temperatures in kelvin.",
    "Use the combined gas law P₁V₁/T₁ = P₂V₂/T₂ for a fixed mass of gas.",
    "Explain the changes in pressure in a sealed container when it is heated.",
  ],
  sections: [
    {
      heading: "1. Charles' law",
      paragraphs: [
        "Charles' law says that, for a fixed mass of gas at constant pressure, the volume is directly proportional to the kelvin temperature. When the gas is heated, its particles move faster and hit the walls harder, so the gas pushes outwards and expands. The law is written V₁/T₁ = V₂/T₂, with both temperatures in kelvin.",
        "Example: 300 cm³ of gas at 300 K is heated at constant pressure to 450 K. V₂ = (300 × 450) ÷ 300 = 450 cm³. The volume rises by half, because the kelvin temperature has risen by half.",
      ],
    },
    {
      heading: "2. The pressure law",
      paragraphs: [
        "The pressure law says that, for a fixed mass of gas at constant volume, the pressure is directly proportional to the kelvin temperature. It is written P₁/T₁ = P₂/T₂. A gas in a sealed container becomes more pressurised when it is heated, which is why aerosol cans and car tyres must not be left in very hot places.",
        "Example: a gas at 100 kPa and 300 K is heated in a sealed container to 400 K. P₂ = (100 × 400) ÷ 300 = 133 kPa, to the nearest kPa.",
      ],
    },
    {
      heading: "3. The combined gas law",
      paragraphs: [
        "When the volume, pressure and temperature of a fixed mass of gas all change, use the combined gas law: P₁V₁/T₁ = P₂V₂/T₂. Charles' law and the pressure law are special cases of it, in which one of P or V stays constant. The ratio PV/T stays constant for a fixed mass of gas.",
        "Example: a gas occupies 2.0 dm³ at 100 kPa and 300 K. It is then compressed to 200 kPa and heated to 400 K. V₂ = (P₁V₁T₂) ÷ (T₁P₂) = (100 × 2.0 × 400) ÷ (300 × 200) = 1.33 dm³.",
      ],
      points: [
        "Charles' law: V₁/T₁ = V₂/T₂ (constant P).",
        "Pressure law: P₁/T₁ = P₂/T₂ (constant V).",
        "Combined: P₁V₁/T₁ = P₂V₂/T₂ (fixed mass).",
      ],
    },
    {
      heading: "4. Checking your answer",
      paragraphs: [
        "A heated gas at constant pressure must take up more space, and a compressed gas at constant temperature must have a higher pressure. If your answer goes the wrong way, check whether you used kelvin and whether you turned the ratio upside down.",
      ],
    },
    {
      heading: "5. Worked examples with the combined law",
      paragraphs: [
        "Three steps solve almost every gas-law question. First, write down which quantities change and which stay fixed. Second, convert every temperature to kelvin. Third, choose the law that matches the fixed quantity, or use the combined law when two or more quantities change. Writing the steps down keeps the working tidy, and it makes it easier to see a mistake.",
        "Example 1: a syringe holds 60 cm³ of air at 27 °C and 100 kPa. The plunger is pushed in until the volume is 40 cm³, and the temperature rises to 47 °C. Convert the temperatures: T₁ = 300 K and T₂ = 320 K. Then P₂ = (P₁V₁T₂) ÷ (T₁V₂) = (100 × 60 × 320) ÷ (300 × 40) = 160 kPa. The volume fell and the temperature rose, so the pressure must be higher than 100 kPa, and 160 kPa fits that.",
        "Example 2: a tyre gauge reads 200 kPa at 290 K. The volume of the tyre does not change, so the pressure law applies. At 305 K, P₂ = 200 × 305 ÷ 290 = 210 kPa, to the nearest kPa. The reading rises because the temperature has risen.",
        "The most common mistake is to use the Celsius temperature directly. Using 27 instead of 300 K gives a wrong answer, even when the working looks correct. Always convert first.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Charles' law needs the kelvin temperature. Using degrees Celsius gives a wrong answer.",
    "At constant volume, the pressure of a fixed mass of gas is proportional to its kelvin temperature.",
    "Doubling the kelvin temperature at constant pressure doubles the volume.",
    "The combined gas law keeps the ratio PV/T constant for a fixed mass of gas.",
    "A sealed aerosol can or tyre gets more pressurised when it is heated.",
  ],
  summary:
    "For a fixed mass of gas, the volume is proportional to the kelvin temperature at constant pressure (V₁/T₁ = V₂/T₂), and the pressure is proportional to the kelvin temperature at constant volume (P₁/T₁ = P₂/T₂). The combined law, P₁V₁/T₁ = P₂V₂/T₂, covers both cases. Always convert to kelvin first.",
  quick: {
    intro: "Week 2 revision sheet. Charles' law, the pressure law and the combined law.",
    blocks: [
      {
        heading: "1. Charles' law",
        points: [
          "Constant pressure: V₁/T₁ = V₂/T₂.",
          "300 K to 450 K: volume rises by half.",
        ],
      },
      {
        heading: "2. Pressure law",
        points: [
          "Constant volume: P₁/T₁ = P₂/T₂.",
          "Sealed containers gain pressure when heated.",
        ],
      },
      {
        heading: "3. Combined law",
        points: [
          "P₁V₁/T₁ = P₂V₂/T₂ for a fixed mass.",
        ],
        warning: "Convert every temperature to kelvin before you calculate.",
      },
    ],
    likely: [
      { question: "State Charles' law.", answer: "At constant pressure, the volume of a fixed mass of gas is directly proportional to its kelvin temperature." },
      { question: "Write the combined gas law.", answer: "P₁V₁/T₁ = P₂V₂/T₂." },
      { question: "A gas at 100 kPa and 300 K is heated in a sealed container to 600 K. What is its new pressure?", answer: "200 kPa." },
      { question: "Why must temperatures be in kelvin in gas calculations?", answer: "Because the volume and pressure of a gas are proportional to its kelvin temperature." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Charles' law states that, at constant pressure, the volume of a fixed mass of gas is proportional to its", options: ["pressure", "temperature in degrees Celsius only", "mass", "absolute temperature in kelvin"], answer: "D" },
    { number: 2, kind: "Objective", prompt: "A fixed mass of gas at constant pressure is cooled from 300 K to 150 K. Its volume becomes", options: ["half the original", "twice the original", "the same", "a quarter of the original"], answer: "A" },
    { number: 3, kind: "Objective", prompt: "The pressure law states that, at constant volume, the pressure of a fixed mass of gas is proportional to its", options: ["volume", "Celsius temperature only", "kelvin temperature", "density"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "A gas at 100 kPa and 300 K is heated at constant volume to 600 K. Its new pressure is", options: ["50 kPa", "100 kPa", "200 kPa", "400 kPa"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "A gas occupies 2 dm³ at 273 K. At constant pressure, it is heated to 546 K. Its new volume is", options: ["8 dm³", "4 dm³", "2 dm³", "1 dm³"], answer: "B" },
    { number: 6, kind: "Objective", prompt: "The combined gas law for a fixed mass of gas is", options: ["P₁T₁ = P₂T₂", "V₁T₁ = V₂T₂ always", "P₁V₁/T₁ = P₂V₂/T₂", "P₁ + V₁ = P₂ + V₂"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "A gas at 27 °C is heated at constant pressure to 127 °C. The ratio of its new volume to its old volume is", options: ["127/27", "4/3", "1", "3/4"], answer: "B" },
    { number: 8, kind: "Objective", prompt: "The temperature 47 °C in kelvin is", options: ["320 K", "273 K", "226 K", "47 K"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "A gas at constant volume has a pressure of 100 kPa at 300 K. At 450 K its pressure is", options: ["66.7 kPa", "100 kPa", "150 kPa", "450 kPa"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "A graph of volume against temperature in kelvin, for a fixed mass of gas at constant pressure, is", options: ["a curve", "a horizontal line", "a straight line through the origin", "a line with a negative gradient"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "The pressure of a gas in a sealed car tyre rises on a hot day because", options: ["the gas molecules become smaller in the heat", "new gas is produced inside the tyre as it warms", "the tyre loses mass through its rubber walls", "the molecules move faster and hit the walls more often"], answer: "D" },
    { number: 12, kind: "Objective", prompt: "For a fixed mass of gas, the quantity PV/T is", options: ["changing", "zero", "equal to the mass", "constant"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "A gas occupies 500 cm³ at 300 K and constant pressure. When it is heated to 360 K, its volume becomes", options: ["833 cm³", "600 cm³", "550 cm³", "420 cm³"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "The temperature at which the volume of a gas would reach zero, if the Charles' law line were extended, is", options: ["−273 °C", "−100 °C", "0 °C", "273 °C"], answer: "A" },
    { number: 15, kind: "Objective", prompt: "A gas at 300 K has its temperature doubled to 600 K at constant pressure. Its volume", options: ["halves", "stays the same", "doubles", "becomes four times larger"], answer: "C" },
    { number: 16, kind: "Theory", prompt: "A gas occupies 2.4 dm³ at 300 K. It is heated at constant pressure to 375 K. Calculate its new volume.", answer: "V₂ = V₁T₂ ÷ T₁ = (2.4 × 375) ÷ 300 = 3.0 dm³." },
    { number: 17, kind: "Theory", prompt: "A gas cylinder at 27 °C has a pressure of 2.0 atm. Its temperature rises to 127 °C, and its volume stays constant. Calculate the new pressure.", answer: "Convert to kelvin: 300 K and 400 K. P₂ = P₁T₂ ÷ T₁ = (2.0 × 400) ÷ 300 = 2.7 atm (to 1 decimal place)." },
    { number: 18, kind: "Theory", prompt: "A fixed mass of gas occupies 4.0 dm³ at 1 atm and 300 K. Its pressure becomes 2 atm and its temperature becomes 450 K. Calculate the new volume.", answer: "V₂ = P₁V₁T₂ ÷ (T₁P₂) = (1 × 4.0 × 450) ÷ (300 × 2) = 3.0 dm³." },
    { number: 19, kind: "Theory", prompt: "Explain why an aerosol can may burst when it is left in a hot car.", answer: "The can has a fixed volume, so the pressure law applies. When the temperature rises, the gas particles move faster and hit the walls harder and more often. The pressure inside rises, and the can may burst if the pressure exceeds what it can withstand." },
    { number: 20, kind: "Theory", prompt: "Explain why 20 °C is not twice as hot as 10 °C for the purpose of a gas law calculation, and convert both temperatures to kelvin.", answer: "The zero of the Celsius scale is arbitrary, so the ratio 20/10 has no meaning for gases. In kelvin, 10 °C = 283 K and 20 °C = 293 K. The ratio 293/283 is about 1.04, which is the correct factor for Charles' law." },
  ] as PracticeQuestion[],
};
