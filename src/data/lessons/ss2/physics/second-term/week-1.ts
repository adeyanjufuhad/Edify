import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondPhysicsWeek1: Lesson = {
  id: "ss2-second-physics-week-1",
  week: "Week 01",
  title: "Heat energy: temperature and its measurement",
  subtitle: "Distinguish heat from temperature, separate temperature points from intervals, compare thermometers, and convert between Celsius, kelvin and Fahrenheit.",
  source: "Written by Edify for the SS2 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Distinguish between heat and temperature.",
    "Distinguish between temperature points and temperature intervals.",
    "Compare the instruments used to measure temperature, including the clinical thermometer.",
    "Convert a temperature on the Celsius scale to the kelvin and Fahrenheit scales.",
    "Explain why the kelvin scale has no negative temperatures.",
  ],
  sections: [
    {
      heading: "1. Heat and temperature",
      paragraphs: [
        "Heat is a form of energy. It flows from a hotter body to a cooler body when the two are in contact. Its SI unit is the joule (J). Temperature is a measure of how hot or cold a body is. It tells us which way heat will flow, and it is measured in degrees Celsius (°C) or kelvin (K).",
        "The two are not the same thing. A cup of tea at 90 °C is hotter than a bath at 40 °C, but the bath holds far more heat, because it contains much more water. Mrs Bello’s bucket of warm water for washing, at 40 °C, has more heat in it than the small cup of hot tea she pours from her flask at 90 °C. Heat depends on the mass of the body as well as its temperature. Temperature does not depend on the mass.",
      ],
    },
    {
      heading: "2. Temperature points and temperature intervals",
      paragraphs: [
        "A temperature point is a fixed, reproducible reading on a scale. The two standard fixed points are the ice point, 0 °C, which is the temperature at which pure ice melts at standard atmospheric pressure, and the steam point, 100 °C, which is the temperature at which pure water boils at standard atmospheric pressure.",
        "A temperature interval is the difference between two temperature readings. Example: the temperature rises from 20 °C to 35 °C. The interval is 35 − 20 = 15 °C. An interval is not a temperature reading. A rise of 15 °C is the same as a rise of 15 K.",
      ],
      diagram: "Draw a vertical thermometer scale. Mark 0 °C at the bottom, labelled ice point, and 100 °C at the top, labelled steam point. Write 273 K beside 0 °C and 373 K beside 100 °C, so the student sees the two scales side by side.",
    },
    {
      heading: "3. Instruments for measuring temperature",
      paragraphs: [
        "A thermometer works because of a thermometric property, which is a property that changes uniformly with temperature. A liquid-in-glass thermometer uses the expansion of a liquid in a narrow tube. Mercury is used for a wide range, about −39 °C to 357 °C. Mercury freezes at about −39 °C, so for colder places alcohol is used instead. Alcohol has a much lower freezing point.",
        "A clinical thermometer measures body temperature over the range 35 °C to 42 °C. Just above the bulb there is a constriction, which is a narrow neck in the tube. When the body temperature rises, the mercury is pushed up past the constriction. When the thermometer cools, the thread of mercury breaks at the constriction and the reading stays. The thermometer must be shaken down before it is used again.",
        "A resistance thermometer uses the change in electrical resistance of a platinum wire as the temperature changes. It is accurate over a wide range. A thermocouple is made by joining two different metals. It produces a voltage that changes with temperature, and it is useful where a small sensor is needed. A pyrometer measures very high temperatures, such as the temperature inside a furnace, without touching the hot body.",
      ],
    },
    {
      heading: "4. Converting between scales",
      paragraphs: [
        "The kelvin scale starts at absolute zero, which is 0 K, or about −273 °C. Absolute zero is the lowest temperature possible. To change a Celsius reading to kelvin, add 273: temperature in K = temperature in °C + 273. One kelvin and one degree Celsius are the same size, so a change of 1 °C is a change of 1 K.",
        "Worked example 1: convert 25 °C to kelvin. Step 1: 25 + 273 = 298. Answer: 298 K.",
        "On the Fahrenheit scale, the ice point is 32 °F and the steam point is 212 °F. To change Celsius to Fahrenheit, multiply by 9/5 and then add 32: F = (9/5) × C + 32.",
        "Worked example 2: convert 25 °C to Fahrenheit. Step 1: 9/5 × 25 = 45. Step 2: 45 + 32 = 77. Answer: 77 °F.",
        "Worked example 3: convert 86 °F to Celsius. Step 1: subtract 32, so 86 − 32 = 54. Step 2: multiply by 5/9, so 54 × 5/9 = 30. Answer: 30 °C.",
        "Temperature intervals convert differently from temperature readings. A rise of 40 °C is a rise of 40 × 9/5 = 72 °F. The 32 is added only to a reading, never to an interval.",
      ],
    },
    {
      heading: "5. Common mistakes",
      paragraphs: [
        "A temperature of 0 °C does not mean there is no heat. Ice at 0 °C must absorb 336 000 J for each kilogram just to melt, with no rise in temperature. Heat and temperature are different quantities, and a question that asks for one should not be answered with the other.",
      ],
      points: [
        "To change kelvin to Celsius, subtract 273. To change Celsius to kelvin, add 273.",
        "The unit is the kelvin, written K. Do not write ‘degrees K’.",
        "A temperature in kelvin is never negative.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Heat is energy and is measured in joules; temperature is measured in degrees Celsius or kelvin.",
    "The ice point is 0 °C and the steam point is 100 °C, both at standard atmospheric pressure.",
    "To convert Celsius to kelvin, add 273. Kelvin readings are never negative.",
    "To convert Celsius to Fahrenheit, multiply by 9/5 and add 32. Intervals are converted without the 32.",
    "The constriction in a clinical thermometer holds the mercury thread so the reading stays; the thermometer must be shaken down before reuse.",
    "Mercury freezes at about −39 °C, so alcohol is used for thermometers in colder places.",
  ],
  summary:
    "Heat is energy, measured in joules, while temperature measures how hot or cold a body is. The ice point (0 °C) and the steam point (100 °C) are fixed points, and the difference between two temperatures is a temperature interval. Each thermometer uses a thermometric property, and the clinical thermometer has a constriction and a range of 35 °C to 42 °C. Celsius is converted to kelvin by adding 273, and to Fahrenheit by multiplying by 9/5 and adding 32.",
  quick: {
    intro: "Week 1 revision sheet. Heat, temperature, fixed points, thermometers and the three scales.",
    blocks: [
      {
        heading: "1. Heat and temperature",
        points: [
          "Heat is energy, measured in joules (J).",
          "Temperature is how hot or cold a body is, measured in °C or K.",
        ],
        warning: "Heat depends on mass as well as temperature. Temperature does not.",
      },
      {
        heading: "2. Fixed points and intervals",
        points: [
          "Ice point 0 °C and steam point 100 °C, at standard atmospheric pressure.",
          "An interval is a difference: 35 − 20 = 15 °C.",
        ],
      },
      {
        heading: "3. Conversions",
        points: [
          "Kelvin = Celsius + 273.",
          "Fahrenheit = 9/5 × Celsius + 32.",
          "A clinical thermometer reads 35 °C to 42 °C.",
        ],
      },
    ],
    likely: [
      { question: "What is the SI unit of heat energy?", answer: "The joule (J)." },
      { question: "What is the steam point of water on the Celsius scale?", answer: "100 °C, at standard atmospheric pressure." },
      { question: "Convert 30 °C to kelvin.", answer: "30 + 273 = 303 K." },
      { question: "Convert 100 °F to Celsius.", answer: "(100 − 32) × 5/9 = 37.8 °C, approximately." },
      { question: "Why does a clinical thermometer have a constriction?", answer: "It stops the mercury falling back, so the reading stays until the thermometer is shaken down." },
      { question: "What is absolute zero on the Celsius scale?", answer: "About −273 °C, which is 0 K." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The SI unit of heat energy is the", options: ["joule", "kelvin", "degree Celsius", "watt"], answer: "A", explanation: "Heat is a form of energy, and energy is measured in joules (J). The kelvin and the degree Celsius measure temperature, and the watt measures power." },
    { number: 2, kind: "Objective", prompt: "A temperature point is", options: ["the difference between two temperature readings", "the rise in temperature of a heated body", "a fixed reading, such as the melting point of pure ice", "the total heat energy a body contains"], answer: "C", explanation: "A temperature point is a fixed, reproducible reading on a scale. The melting point of pure ice at standard atmospheric pressure is 0 °C. The other three options describe intervals or heat energy." },
    { number: 3, kind: "Objective", prompt: "The rise in temperature from 20 °C to 35 °C is", options: ["an interval of 55 °C", "a point of 35 °C", "an interval of 15 °C", "a point of 20 °C"], answer: "C", explanation: "The rise is 35 − 20 = 15 °C. It is the difference between two readings, so it is an interval, not a point." },
    { number: 4, kind: "Objective", prompt: "The temperature range of a clinical thermometer is", options: ["0 °C to 100 °C", "35 °C to 42 °C", "−39 °C to 357 °C", "−10 °C to 50 °C"], answer: "B", explanation: "A clinical thermometer is made to read body temperature, which lies in the range 35 °C to 42 °C. The other ranges belong to other instruments." },
    { number: 5, kind: "Objective", prompt: "The constriction in a clinical thermometer stops the mercury", options: ["from falling back until it is shaken down", "from boiling inside the bulb", "from expanding into the bulb", "from reaching the top of the stem"], answer: "A", explanation: "The mercury passes the narrow neck as the temperature rises. As the thermometer cools, the thread breaks at the constriction and the reading stays until the thermometer is shaken down." },
    { number: 6, kind: "Objective", prompt: "Mercury is not used in a thermometer for very cold places because mercury", options: ["expands too little to be read", "freezes at about −39 °C", "boils at 100 °C", "is not a metal"], answer: "B", explanation: "Mercury freezes at about −39 °C, so it cannot measure temperatures below that. Alcohol is used for colder places. Mercury is a metal, and it expands evenly, which is why it is used." },
    { number: 7, kind: "Objective", prompt: "Water boils at standard atmospheric pressure at a Fahrenheit reading of", options: ["100 °F", "180 °F", "273 °F", "212 °F"], answer: "D", explanation: "100 °C is equal to (9/5) × 100 + 32 = 180 + 32 = 212 °F." },
    { number: 8, kind: "Objective", prompt: "A temperature of 27 °C is the same as", options: ["27 K", "246 K", "273 K", "300 K"], answer: "D", explanation: "Kelvin = Celsius + 273, so 27 + 273 = 300 K." },
    { number: 9, kind: "Objective", prompt: "A reading of 86 °F is equal to", options: ["54 °C", "30 °C", "86 °C", "−30 °C"], answer: "B", explanation: "Subtract 32: 86 − 32 = 54. Then multiply by 5/9: 54 × 5/9 = 30 °C." },
    { number: 10, kind: "Objective", prompt: "The temperature interval from 20 °C to 65 °C is", options: ["85 K", "45 K", "72 K", "45 °F"], answer: "B", explanation: "65 − 20 = 45. A change of 1 °C equals a change of 1 K, so the interval is 45 K. A Fahrenheit interval is larger, so it is not 45 °F." },
    { number: 11, kind: "Objective", prompt: "Which statement about heat and temperature is correct?", options: ["Heat is a quantity measured in degrees Celsius on a thermometer", "Temperature is a form of energy stored in a body", "A large bath at 40 °C can hold more heat than a small cup at 90 °C", "Heat and temperature are the same quantity"], answer: "C", explanation: "Heat is energy, measured in joules. The bath has a much larger mass of water, so it holds more heat, even though its temperature is lower. Temperature is not a form of energy." },
    { number: 12, kind: "Objective", prompt: "The most suitable thermometer for measuring the temperature of a furnace is", options: ["a clinical thermometer", "an alcohol thermometer", "a room thermometer marked from −10 °C to 50 °C", "a pyrometer"], answer: "D", explanation: "A pyrometer measures very high temperatures, such as those in a furnace, without touching the hot body. The other instruments cannot read such high temperatures." },
    { number: 13, kind: "Objective", prompt: "In a liquid-in-glass thermometer, the thermometric property is", options: ["the boiling point of the liquid", "the electrical resistance of the glass", "the change in length of the liquid column", "the mass of the liquid"], answer: "C", explanation: "A thermometric property is one that changes uniformly with temperature. In a liquid-in-glass thermometer, the liquid column expands and rises in the tube as the temperature rises." },
    { number: 14, kind: "Objective", prompt: "The steam point of pure water at standard atmospheric pressure is", options: ["100 °C", "50 °C", "212 °C", "373 °C"], answer: "A", explanation: "The steam point is 100 °C. The value 212 is a Fahrenheit reading and 373 is a kelvin reading, so neither is a Celsius reading." },
    { number: 15, kind: "Objective", prompt: "Absolute zero on the Celsius scale is approximately", options: ["−273 °C", "−100 °C", "0 °C", "−373 °C"], answer: "A", explanation: "Absolute zero is 0 K. Since kelvin = Celsius + 273, the Celsius reading is 0 − 273 = −273 °C." },
    { number: 16, kind: "Theory", prompt: "Explain the difference between heat and temperature.", answer: "Heat is energy that flows from a hotter body to a cooler body. It is measured in joules and depends on both the temperature and the mass of the body. Temperature measures how hot or cold a body is, in degrees Celsius or kelvin. Temperature does not depend on the mass of the body." },
    { number: 17, kind: "Theory", prompt: "Distinguish between a temperature point and a temperature interval, and give one example of each.", answer: "A temperature point is a fixed reading on a scale, for example 100 °C, the steam point of water at standard atmospheric pressure. A temperature interval is the difference between two temperatures, for example a rise from 20 °C to 35 °C, which is an interval of 15 °C." },
    { number: 18, kind: "Theory", prompt: "Compare the clinical thermometer with the laboratory liquid-in-glass thermometer in terms of range, design and use.", answer: "The clinical thermometer reads 35 °C to 42 °C. It has a constriction in its neck that holds the reading until it is shaken down, and it is used only for body temperature. A laboratory thermometer has a wider range, depending on its liquid. It has no constriction, so the liquid falls as the temperature falls and the reading is taken while the bulb is in place." },
    { number: 19, kind: "Theory", prompt: "A student records a room temperature of 25 °C. Convert this reading to kelvin and to Fahrenheit, showing each step.", answer: "Kelvin: 25 + 273 = 298 K. Fahrenheit: 9/5 × 25 = 45, and 45 + 32 = 77, so the reading is 77 °F." },
    { number: 20, kind: "Theory", prompt: "Explain why there are no negative temperatures on the kelvin scale.", answer: "Absolute zero, 0 K or about −273 °C, is the lowest temperature possible. At this point a substance has the least possible internal energy. The kelvin scale starts at absolute zero, so no temperature on it can be below 0 K." },
  ] as PracticeQuestion[],
};
