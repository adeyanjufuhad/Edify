import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const phy2Week4: Lesson = {
  id: "ss1-second-physics-week-4",
  week: "Week 04",
  title: "Heat energy (Part 1): heat, temperature and their measurement",
  subtitle: "Distinguish heat from temperature, measure temperature on the Celsius and kelvin scales, and calibrate a liquid-in-glass thermometer.",
  source: "Written by Edify for the SS1 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Distinguish between heat (a form of energy) and temperature (a measure of how hot a body is).",
    "Convert between the Celsius and kelvin scales.",
    "Describe the fixed points of the Celsius scale and how a liquid-in-glass thermometer is calibrated.",
    "Calculate a temperature from a thermometer reading.",
    "Describe what happens to temperature during a change of state.",
  ],
  sections: [
    {
      heading: "1. Heat and temperature",
      paragraphs: [
        "Heat is a form of energy. It flows from a hotter body to a cooler one when they are in contact or close together. Its SI unit is the joule. Temperature is a measure of how hot or cold a body is. Its SI unit is the kelvin (K), and the Celsius degree (°C) is also used. The temperature tells us which way heat will flow, but not how much heat a body contains.",
        "Example: a bath of warm water at 40 °C contains far more heat energy than a cup of boiling water at 100 °C, because it contains much more water. Although the cup is hotter, the bath holds more heat. A large body at a low temperature can contain more heat than a small body at a high temperature.",
      ],
    },
    {
      heading: "2. The Celsius and kelvin scales",
      paragraphs: [
        "On the Celsius scale, pure ice melts at 0 °C (the ice point) and pure water boils at 100 °C (the steam point) at normal atmospheric pressure. On the kelvin scale, the same temperature intervals are used, but the zero is at −273 °C, which is absolute zero. To convert from Celsius to kelvin, add 273: K = °C + 273. To convert from kelvin to Celsius, subtract 273: °C = K − 273.",
        "Example: 25 °C = 298 K. Example: 350 K = 77 °C.",
      ],
    },
    {
      heading: "3. Calibrating a liquid-in-glass thermometer",
      paragraphs: [
        "A liquid-in-glass thermometer works because the liquid expands when it is heated and contracts when it is cooled, so the length of the liquid column changes with temperature. To calibrate it, place the bulb in melting pure ice and mark the length of the column at the ice point, then place it in steam from boiling pure water at normal pressure and mark the length at the steam point. Divide the space between the two marks into 100 equal parts, each of which is one degree Celsius.",
        "Example: the column is 20 mm long at the ice point and 220 mm long at the steam point. When the column is 140 mm long, the temperature is (140 − 20) ÷ (220 − 20) × 100 = 120 ÷ 200 × 100 = 60 °C.",
      ],
      diagram: "Draw a thermometer tube with a bulb at the bottom and a liquid column. Mark the ice point at the lower fixed point and the steam point at the upper fixed point. Mark an intermediate reading of 140 mm and label the reading as 60 °C.",
    },
    {
      heading: "4. Effects of heat on a body",
      paragraphs: [
        "When heat is supplied to a body, its temperature may rise, it may expand, or it may change state. A solid turns into a liquid at its melting point, and a liquid turns into a gas at its boiling point. Freezing and condensation are the reverse changes. During a change of state, the temperature stays constant while the body absorbs or releases heat, until the change is complete. Heat supplied during melting is used to break the bonds holding the particles in place, not to raise the temperature.",
        "Example: ice at 0 °C placed in a warm room melts without rising above 0 °C until all of it has become water. Only then does the temperature of the water rise.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Heat is energy, measured in joules. Temperature is how hot a body is, measured in kelvin or degrees Celsius.",
    "A body with a higher temperature does not always contain more heat energy.",
    "K = °C + 273 for converting Celsius to kelvin.",
    "The ice point is 0 °C and the steam point is 100 °C.",
    "During melting or boiling, the temperature stays constant.",
    "Heat flows from a hotter body to a cooler one, not the other way round.",
  ],
  summary:
    "Heat is a form of energy, and temperature measures how hot a body is. Temperature in kelvin is the Celsius value plus 273. A liquid-in-glass thermometer is calibrated at the ice point (0 °C) and steam point (100 °C), and any reading is found by proportion. When a body changes state, its temperature stays constant until the change is complete.",
  quick: {
    intro: "Week 4 revision sheet. Heat, temperature, the scales and the thermometer.",
    blocks: [
      {
        heading: "1. Heat and temperature",
        points: [
          "Heat: a form of energy (joule).",
          "Temperature: how hot a body is (kelvin or °C).",
        ],
      },
      {
        heading: "2. Conversions",
        points: [
          "K = °C + 273.",
          "25 °C = 298 K; 350 K = 77 °C.",
        ],
      },
      {
        heading: "3. Thermometer",
        points: [
          "Ice point 0 °C; steam point 100 °C.",
          "Temperature = (reading − ice reading) ÷ (steam reading − ice reading) × 100.",
        ],
        warning: "Temperature stays constant during melting and boiling.",
      },
    ],
    likely: [
      { question: "What is the SI unit of temperature?", answer: "The kelvin (K)." },
      { question: "Convert 25 °C to kelvin.", answer: "298 K." },
      { question: "Convert 350 K to degrees Celsius.", answer: "77 °C." },
      { question: "What is the steam point on the Celsius scale?", answer: "100 °C." },
      { question: "A thermometer column is 20 mm at the ice point and 220 mm at the steam point. Find the temperature when the column is 140 mm.", answer: "60 °C." },
      { question: "What happens to the temperature of ice melting at 0 °C?", answer: "It stays constant until all the ice has melted." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Heat is a form of", options: ["force", "energy", "mass", "temperature"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "The SI unit of temperature is the", options: ["degree Celsius", "kelvin", "joule", "watt"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "25 °C is equal to", options: ["248 K", "273 K", "298 K", "323 K"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "The ice point on the Celsius scale is", options: ["0 K", "273 K", "100 °C", "0 °C"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "The steam point on the Celsius scale is", options: ["0 °C", "100 °C", "212 K", "100 K"], answer: "B" },
    { number: 6, kind: "Objective", prompt: "A thermometer column is 20 mm at the ice point and 220 mm at the steam point. When the column is 140 mm, the temperature is", options: ["40 °C", "60 °C", "80 °C", "120 °C"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "A liquid-in-glass thermometer works because the liquid", options: ["contracts on heating", "evaporates", "expands on heating", "conducts electricity"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Heat flows from", options: ["a cooler body to a hotter body", "a hotter body to a cooler body", "both ways equally", "neither way"], answer: "B" },
    { number: 9, kind: "Objective", prompt: "Melting is the change of state from", options: ["gas to liquid", "liquid to solid", "solid to liquid", "liquid to gas"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "During the melting of ice at 0 °C, the temperature of the ice", options: ["rises", "falls", "remains constant", "becomes zero"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "A temperature of 300 K is equal to", options: ["27 °C", "573 °C", "273 °C", "0 °C"], answer: "A" },
    { number: 12, kind: "Objective", prompt: "A temperature of 373 K is equal to", options: ["73 °C", "100 °C", "273 °C", "373 °C"], answer: "B" },
    { number: 13, kind: "Objective", prompt: "Which of these is NOT a unit of temperature?", options: ["kelvin", "degree Celsius", "joule", "degree Fahrenheit"], answer: "C" },
    { number: 14, kind: "Objective", prompt: "Which statement about heat and temperature is correct?", options: ["Temperature is a form of energy.", "Temperature measures how hot a body is.", "Heat and temperature are the same.", "Temperature is measured in joules."], answer: "B" },
    { number: 15, kind: "Objective", prompt: "Heat energy is measured in", options: ["kelvin", "joules", "degrees Celsius", "newtons"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "Distinguish between heat and temperature, giving the SI unit of each.", answer: "Heat is a form of energy that flows from a hotter body to a cooler one; its SI unit is the joule. Temperature is a measure of how hot or cold a body is; its SI unit is the kelvin, and the degree Celsius is also used." },
    { number: 17, kind: "Theory", prompt: "Convert (a) 20 °C to kelvin and (b) 350 K to degrees Celsius.", answer: "(a) 20 + 273 = 293 K. (b) 350 − 273 = 77 °C." },
    { number: 18, kind: "Theory", prompt: "A thermometer column is 30 mm long at the ice point and 230 mm long at the steam point. Find the temperature when the column is 110 mm long.", answer: "Temperature = (110 − 30) ÷ (230 − 30) × 100 = 80 ÷ 200 × 100 = 40 °C." },
    { number: 19, kind: "Theory", prompt: "Describe what happens to the temperature of a block of ice that is melting in a warm room, and explain what the heat supplied is used for.", answer: "The temperature of the ice stays at 0 °C while it melts, because the heat supplied is used to break the bonds that hold the particles of the solid in place. The temperature only rises after all the ice has become water." },
    { number: 20, kind: "Theory", prompt: "Name the two fixed points used to calibrate a liquid-in-glass thermometer, and describe how the scale is divided between them.", answer: "The ice point (0 °C), where the bulb is placed in melting pure ice, and the steam point (100 °C), where it is placed in steam from pure boiling water at normal pressure. The length between the two marks is divided into 100 equal parts, each equal to one degree Celsius." },
  ] as PracticeQuestion[],
};
