import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const chem2Week1: Lesson = {
  id: "ss1-second-chemistry-week-1",
  week: "Week 01",
  title: "Gas laws (Part 1): pressure, volume and Boyle's law",
  subtitle: "Learn how gas pressure and volume are linked at constant temperature, and why every gas calculation uses the kelvin scale.",
  source: "Written by Edify for the SS1 Second Term Chemistry scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain gas pressure in terms of particles hitting the walls of a container.",
    "State Boyle's law and use P₁V₁ = P₂V₂ at constant temperature.",
    "Convert a temperature in degrees Celsius to kelvin, and explain why kelvin is used in gas laws.",
    "Convert between common units of pressure and volume.",
  ],
  sections: [
    {
      heading: "1. Gas pressure and volume",
      paragraphs: [
        "A gas fills any container it is put into. Its particles move randomly and fast, and they hit the walls of the container. The total force of these hits on each square metre of wall is the pressure of the gas. More frequent or harder hits give a higher pressure.",
        "Pressure is measured in pascals (Pa), kilopascals (kPa) or atmospheres (atm), where 1 atm = 101.3 kPa. Volume is measured in cubic centimetres (cm³), cubic decimetres (dm³) or cubic metres (m³). Here 1 dm³ = 1000 cm³, and 1 m³ = 1000 dm³.",
      ],
      points: [
        "1 atm = 101.3 kPa = 101 300 Pa.",
        "1 dm³ = 1000 cm³; 1 m³ = 1000 dm³.",
      ],
    },
    {
      heading: "2. Boyle's law",
      paragraphs: [
        "Boyle's law says that, for a fixed mass of gas at constant temperature, the pressure is inversely proportional to the volume. If the volume is halved, the pressure doubles. If the gas is compressed, its particles hit the walls more often, so the pressure rises.",
        "The law is written as P₁V₁ = P₂V₂, where P₁ and V₁ are the first pressure and volume, and P₂ and V₂ are the second pair. Both pressures must be in the same unit, and both volumes must be in the same unit.",
      ],
      points: [
        "P ∝ 1/V at constant temperature.",
        "P₁V₁ = P₂V₂ for a fixed mass of gas at constant temperature.",
      ],
    },
    {
      heading: "3. The kelvin scale",
      paragraphs: [
        "Temperature in gas laws must be in kelvin (K). To convert, add 273 to the Celsius temperature: T (K) = θ (°C) + 273. So 0 °C is 273 K, 27 °C is 300 K, and −73 °C is 200 K. The zero of the kelvin scale, 0 K, is the lowest possible temperature, called absolute zero. It is equal to −273 °C.",
        "Celsius is not suitable for gas calculations because its zero is arbitrary. Twenty degrees Celsius is not twice as hot as ten degrees Celsius in any useful gas sense. In kelvin, 293 K is only about 3.5% more than 283 K.",
      ],
    },
    {
      heading: "4. Worked example",
      paragraphs: [
        "A gas occupies 200 cm³ at a pressure of 100 kPa. The temperature is kept constant, and the pressure is raised to 250 kPa. Find the new volume. Using P₁V₁ = P₂V₂: V₂ = (100 × 200) ÷ 250 = 80 cm³. The volume falls, as Boyle's law predicts.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Gas pressure comes from particles hitting the walls of the container.",
    "At constant temperature, halving the volume doubles the pressure.",
    "To convert to kelvin, add 273 to the Celsius temperature.",
    "Absolute zero is 0 K, which is −273 °C.",
    "1 atm is about 101.3 kPa.",
    "Both pressures in P₁V₁ = P₂V₂ must be in the same unit.",
  ],
  summary:
    "Pressure is caused by particles hitting the walls of a container. Boyle's law says that, at constant temperature, the pressure of a fixed mass of gas is inversely proportional to its volume, so P₁V₁ = P₂V₂. Gas calculations use kelvin, found by adding 273 to the Celsius temperature.",
  quick: {
    intro: "Week 1 revision sheet. Boyle's law and the kelvin scale.",
    blocks: [
      {
        heading: "1. Pressure",
        points: [
          "Caused by particles hitting the walls.",
          "1 atm = 101.3 kPa; 1 dm³ = 1000 cm³.",
        ],
      },
      {
        heading: "2. Boyle's law",
        points: [
          "Constant temperature, fixed mass.",
          "P₁V₁ = P₂V₂.",
        ],
        warning: "Keep the same units on both sides of the equation.",
      },
      {
        heading: "3. Kelvin",
        points: [
          "T (K) = θ (°C) + 273.",
          "27 °C = 300 K.",
        ],
        memory: "Always convert before a gas calculation.",
      },
    ],
    likely: [
      { question: "State Boyle's law.", answer: "At constant temperature, the pressure of a fixed mass of gas is inversely proportional to its volume." },
      { question: "Convert 27 °C to kelvin.", answer: "300 K." },
      { question: "What is absolute zero in degrees Celsius?", answer: "−273 °C, which is 0 K." },
      { question: "What happens to the pressure when the volume of a fixed mass of gas is halved at constant temperature?", answer: "It doubles." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Boyle's law states that, at constant temperature, the volume of a fixed mass of gas is", options: ["inversely proportional to its pressure", "directly proportional to its pressure", "independent of its pressure", "equal to its pressure"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The SI unit of pressure is the", options: ["kelvin", "pascal", "cubic metre", "mole"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "One atmosphere is approximately", options: ["1.013 kPa", "10.13 kPa", "101.3 kPa", "1013 kPa"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "A gas at 27 °C has a temperature of", options: ["327 K", "300 K", "273 K", "246 K"], answer: "B" },
    { number: 5, kind: "Objective", prompt: "Absolute zero is", options: ["0 °C", "−100 °C", "−273 °C", "−373 °C"], answer: "C" },
    { number: 6, kind: "Objective", prompt: "A gas occupies 500 cm³ at 1 atm and constant temperature. If the pressure is doubled to 2 atm, the new volume is", options: ["125 cm³", "250 cm³", "500 cm³", "1000 cm³"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "One cubic decimetre is equal to", options: ["10 000 cm³", "1000 cm³", "100 cm³", "10 cm³"], answer: "B" },
    { number: 8, kind: "Objective", prompt: "The pressure of a gas is caused by", options: ["particles hitting the walls of the container", "particles attracting and sticking to the walls", "the gas being heated until it expands outwards", "the gas particles being pulled down by gravity"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "A gas occupies 100 cm³ at 200 kPa. At constant temperature, its volume at 100 kPa is", options: ["50 cm³", "100 cm³", "200 cm³", "400 cm³"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "When a gas is compressed at constant temperature, which quantity increases?", options: ["its pressure", "its temperature", "its mass", "the number of its particles"], answer: "A" },
    { number: 11, kind: "Objective", prompt: "A graph of pressure against 1/volume for a fixed mass of gas at constant temperature is", options: ["a straight line through the origin", "a straight line with a negative gradient", "a curve", "a horizontal line"], answer: "A" },
    { number: 12, kind: "Objective", prompt: "A temperature of 127 °C is equal to", options: ["127 K", "146 K", "254 K", "400 K"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "The temperature scale used in gas law calculations is the", options: ["degree Celsius", "degree Fahrenheit", "kelvin", "degree Réaumur"], answer: "C" },
    { number: 14, kind: "Objective", prompt: "In a gas syringe with trapped air, the plunger is pushed in slowly at constant temperature. The pressure of the trapped air", options: ["increases", "decreases", "stays the same", "becomes zero"], answer: "A" },
    { number: 15, kind: "Objective", prompt: "When a fixed mass of gas is compressed, its mass", options: ["increases", "stays the same", "decreases", "becomes zero"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "A gas occupies 200 cm³ at a pressure of 100 kPa. At constant temperature, the pressure is raised to 250 kPa. Calculate the new volume, using P₁V₁ = P₂V₂.", answer: "P₁V₁ = P₂V₂, so V₂ = (100 × 200) ÷ 250 = 80 cm³." },
    { number: 17, kind: "Theory", prompt: "State Boyle's law, and explain in terms of gas particles why the pressure rises when the gas is compressed at constant temperature.", answer: "Boyle's law: at constant temperature, the pressure of a fixed mass of gas is inversely proportional to its volume. When the gas is compressed, the same particles are in a smaller space, so they hit the walls more often. The pressure therefore rises." },
    { number: 18, kind: "Theory", prompt: "Convert each temperature to kelvin: 0 °C, 25 °C and −20 °C.", answer: "0 °C = 273 K; 25 °C = 298 K; −20 °C = 253 K." },
    { number: 19, kind: "Theory", prompt: "A balloon contains 2.0 dm³ of gas at 1 atm. It rises to a height where the pressure is 0.5 atm, and its temperature stays constant. Calculate the new volume of the balloon.", answer: "P₁V₁ = P₂V₂, so V₂ = (1 × 2.0) ÷ 0.5 = 4.0 dm³. The pressure falls, so the volume doubles at the new pressure." },
    { number: 20, kind: "Theory", prompt: "Explain why the kelvin scale, and not the Celsius scale, is used in gas law calculations.", answer: "The zero of the Celsius scale is arbitrary, so a ratio of two Celsius temperatures has no physical meaning. The kelvin scale starts at absolute zero, where a gas would have no thermal energy. Gas laws link quantities to the kelvin temperature in direct proportion (for example, volume at constant pressure), and that proportion only holds when the temperature is measured from absolute zero. Gas calculations must therefore use kelvin." },
  ] as PracticeQuestion[],
};
