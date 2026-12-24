import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondPhysicsWeek6: Lesson = {
  id: "ss2-second-physics-week-6",
  week: "Week 06",
  title: "The gas laws",
  subtitle: "State Boyle’s, Charles’, the pressure and general gas laws, verify them by experiment, solve problems in kelvin, and apply Graham’s law of diffusion.",
  source: "Written by Edify for the SS2 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "State and explain Boyle’s law, Charles’ law, the pressure law and the general gas law, with their applications.",
    "Verify Boyle’s law using simple apparatus, such as a J-tube and a barometer.",
    "Solve simple problems involving the gas laws, with all temperatures in kelvin.",
    "State Graham’s law of diffusion and use it to compare the rates of diffusion of two gases.",
    "Perform simple experiments to verify the gas laws.",
  ],
  sections: [
    {
      heading: "1. Temperature in the gas laws",
      paragraphs: [
        "Every gas law uses the absolute temperature, in kelvin. To change a Celsius reading to kelvin, add 273. For example, 27 °C is 27 + 273 = 300 K, and 127 °C is 400 K. The kelvin scale starts at absolute zero, so a temperature of zero kelvin means the gas has no thermal energy to lose. Using Celsius in a gas law calculation gives wrong answers, because doubling a Celsius reading does not double the absolute temperature.",
      ],
    },
    {
      heading: "2. Boyle’s law",
      paragraphs: [
        "Boyle’s law states that, for a fixed mass of gas at constant temperature, the pressure is inversely proportional to the volume. So pV is constant, and p₁V₁ = p₂V₂. If the volume is halved, the pressure doubles.",
        "Worked example: a gas occupies 2.0 dm³ at a pressure of 100 kPa. The temperature is kept constant and the volume is reduced to 0.5 dm³. Then p₂ = p₁V₁/V₂ = 100 × 2.0/0.5 = 400 kPa.",
        "Boyle’s law explains many everyday effects. A diver’s air bubble grows as it rises, because the pressure of the water above it falls. Air in the lungs expands when a diver comes up, which is why divers must breathe out steadily as they rise.",
      ],
    },
    {
      heading: "3. Charles’ law and the pressure law",
      paragraphs: [
        "Charles’ law states that, for a fixed mass of gas at constant pressure, the volume is directly proportional to the absolute temperature. So V/T is constant. Worked example: 300 cm³ of gas at 27 °C (300 K) is heated at constant pressure to 327 °C (600 K). The new volume is V₂ = V₁ × T₂/T₁ = 300 × 600/300 = 600 cm³. A hot-air balloon rises for this reason, since the air inside it expands when it is heated.",
        "The pressure law states that, for a fixed mass of gas at constant volume, the pressure is directly proportional to the absolute temperature. So p/T is constant. Worked example: a gas at 100 kPa and 300 K is heated at constant volume to 360 K. Then p₂ = p₁ × T₂/T₁ = 100 × 360/300 = 120 kPa. A car tyre has more pressure on a hot day for this reason.",
      ],
      diagram: "Draw a graph of volume against absolute temperature for a gas at constant pressure. Show a straight line through the origin, and label the origin as absolute zero, 0 K, which is −273 °C.",
    },
    {
      heading: "4. The general gas law",
      paragraphs: [
        "When the pressure, volume and temperature of a fixed mass of gas all change, the general gas law applies: p₁V₁/T₁ = p₂V₂/T₂. Each of the three laws above is a special case of this law, with one quantity kept constant.",
        "Worked example: 500 cm³ of gas is at 100 kPa and 300 K. It is changed to 200 kPa and 400 K. Step 1: 100 × 500 = 50 000. Step 2: 50 000 × 400 = 20 000 000. Step 3: 300 × 200 = 60 000. Step 4: V₂ = 20 000 000/60 000 = 333 cm³, approximately. The volume falls, because the pressure has doubled and the temperature has risen only by a third.",
      ],
    },
    {
      heading: "5. Verifying the gas laws",
      paragraphs: [
        "In the J-tube experiment, a column of air is trapped by mercury in a J-shaped tube. The pressure of the trapped air is the atmospheric pressure plus the difference in height of the mercury levels. Atmospheric pressure is measured by a mercury barometer, which supports a column of mercury about 760 mm high at sea level. Standard atmospheric pressure is 101 000 Pa, or 1.01 × 10⁵ Pa. Mercury is added to change the pressure, and the volume of the trapped air is read each time. A graph of pressure against 1/volume is a straight line through the origin, which verifies Boyle’s law.",
        "For Charles’ law, a fixed mass of air is trapped by a thread of mercury in a capillary tube, which is placed in a water bath. The temperature of the bath is raised and the length of the air column is recorded. A graph of volume against absolute temperature is a straight line through the origin.",
      ],
    },
    {
      heading: "6. Graham’s law of diffusion",
      paragraphs: [
        "Diffusion is the spreading of one gas through another, caused by the random movement of the molecules. Graham’s law states that, at the same temperature and pressure, the rate of diffusion of a gas is inversely proportional to the square root of its density. The lighter a gas is, the faster it diffuses.",
        "Worked example: compare hydrogen, with molar mass 2, and oxygen, with molar mass 32. Rate of hydrogen/rate of oxygen = √(32/2) = √16 = 4. Hydrogen diffuses four times as fast as oxygen. The molar mass can be used in place of density, because at the same temperature and pressure the two are in the same ratio.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "All gas law calculations use absolute temperature in kelvin: 27 °C is 300 K.",
    "Boyle’s law: p₁V₁ = p₂V₂ at constant temperature. Charles’ law: V/T is constant at constant pressure.",
    "The pressure law: p/T is constant at constant volume. The general gas law: p₁V₁/T₁ = p₂V₂/T₂.",
    "Standard atmospheric pressure is 101 000 Pa, which supports about 760 mm of mercury.",
    "Graham’s law: the rate of diffusion is inversely proportional to the square root of the density. Hydrogen diffuses 4 times as fast as oxygen.",
    "Diffusion is the spreading of one gas through another, caused by the random movement of molecules.",
  ],
  summary:
    "The gas laws use absolute temperature in kelvin. Boyle’s law says pressure and volume are inversely proportional at constant temperature, and Charles’ and the pressure laws say volume and pressure are directly proportional to kelvin temperature at constant pressure and volume. The general gas law, p₁V₁/T₁ = p₂V₂/T₂, combines them. Graham’s law says a gas diffuses faster when it is less dense, and hydrogen diffuses four times as fast as oxygen.",
  quick: {
    intro: "Week 6 revision sheet. The gas laws, kelvin temperatures, the experiments and Graham’s law.",
    blocks: [
      {
        heading: "1. The laws",
        points: [
          "Boyle (constant T): p₁V₁ = p₂V₂.",
          "Charles (constant p): V₁/T₁ = V₂/T₂.",
          "Pressure law (constant V): p₁/T₁ = p₂/T₂.",
        ],
        warning: "Always convert to kelvin before using these laws.",
      },
      {
        heading: "2. Experiments",
        points: [
          "J-tube: verifies Boyle’s law, with p plotted against 1/V.",
          "Capillary tube and water bath: verifies Charles’ law.",
          "Barometer: measures atmospheric pressure, about 760 mm of mercury.",
        ],
      },
      {
        heading: "3. Graham’s law",
        points: [
          "Rate of diffusion is inversely proportional to the square root of density.",
          "Diffusion is the spreading of one gas through another.",
        ],
      },
    ],
    likely: [
      { question: "What is Boyle’s law?", answer: "At constant temperature, pressure is inversely proportional to volume: p₁V₁ = p₂V₂." },
      { question: "Why must temperature be in kelvin?", answer: "The gas laws depend on the absolute temperature, which starts at zero kelvin." },
      { question: "Convert 27 °C to kelvin.", answer: "27 + 273 = 300 K." },
      { question: "What does the pressure law state?", answer: "At constant volume, pressure is directly proportional to the absolute temperature." },
      { question: "What is standard atmospheric pressure?", answer: "101 000 Pa, or about 760 mm of mercury." },
      { question: "How does hydrogen compare with oxygen in diffusion?", answer: "Hydrogen diffuses about four times as fast, since √(32/2) = 4." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Boyle’s law states that, at constant temperature, the pressure of a fixed mass of gas is", options: ["inversely proportional to its volume", "directly proportional to its volume", "equal to its volume", "independent of its volume"], answer: "A", explanation: "For a fixed mass at constant temperature, pV is constant, so pressure is inversely proportional to volume." },
    { number: 2, kind: "Objective", prompt: "A gas occupies 2.0 dm³ at 100 kPa, at constant temperature. Its volume is reduced to 0.5 dm³. Its new pressure is", options: ["25 kPa", "50 kPa", "200 kPa", "400 kPa"], answer: "D", explanation: "p₂ = p₁V₁/V₂ = 100 × 2.0/0.5 = 400 kPa." },
    { number: 3, kind: "Objective", prompt: "Charles’ law states that, at constant pressure, the volume of a fixed mass of gas is directly proportional to its", options: ["Celsius temperature, measured from the freezing point of water", "mass", "pressure", "absolute temperature in kelvin"], answer: "D", explanation: "Charles’ law uses the absolute temperature. A Celsius reading is not proportional to volume, because zero on the Celsius scale is not the zero of the kelvin scale." },
    { number: 4, kind: "Objective", prompt: "A gas occupies 300 cm³ at 27 °C, at constant pressure. Its volume at 327 °C is", options: ["600 cm³", "327 cm³", "354 cm³", "300 cm³"], answer: "A", explanation: "27 °C = 300 K and 327 °C = 600 K. V₂ = V₁ × T₂/T₁ = 300 × 600/300 = 600 cm³." },
    { number: 5, kind: "Objective", prompt: "The pressure law states that, at constant volume, the pressure of a fixed mass of gas is directly proportional to its", options: ["volume", "area of the container", "absolute temperature in kelvin", "temperature in degrees Fahrenheit"], answer: "C", explanation: "At constant volume, p/T is constant when T is the absolute temperature in kelvin." },
    { number: 6, kind: "Objective", prompt: "A gas at 100 kPa and 300 K is heated at constant volume to 360 K. Its new pressure is", options: ["83 kPa", "120 kPa", "100 kPa", "360 kPa"], answer: "B", explanation: "p₂ = p₁ × T₂/T₁ = 100 × 360/300 = 120 kPa." },
    { number: 7, kind: "Objective", prompt: "The general gas law relates the pressure, volume and absolute temperature of a fixed mass of gas by", options: ["p₁V₁/T₁ = p₂V₂/T₂", "p₁V₁ × T₁ = p₂V₂ × T₂", "p₁T₁/V₁ = p₂V₂ × T₂", "p₁ + V₁ = p₂ + V₂"], answer: "A", explanation: "The general gas law is p₁V₁/T₁ = p₂V₂/T₂, where all temperatures are absolute temperatures in kelvin." },
    { number: 8, kind: "Objective", prompt: "A temperature of 47 °C, written in kelvin, is", options: ["220 K", "320 K", "47 K", "−226 K"], answer: "B", explanation: "T in K = 47 + 273 = 320 K." },
    { number: 9, kind: "Objective", prompt: "Which everyday example illustrates Boyle’s law?", options: ["a metal lid loosens when warm water is poured on it", "a car tyre becomes harder on a hot day", "a balloon rises when it is heated", "a diver’s air bubble grows as it rises towards the surface"], answer: "D", explanation: "As the bubble rises, the pressure of the water above it falls, so at constant temperature the volume of the bubble increases." },
    { number: 10, kind: "Objective", prompt: "A mercury barometer at sea level supports a column of mercury about", options: ["76 cm high", "10 m high", "1 mm high", "760 m high"], answer: "A", explanation: "Standard atmospheric pressure supports about 760 mm, which is 76 cm, of mercury." },
    { number: 11, kind: "Objective", prompt: "Standard atmospheric pressure is approximately", options: ["76 Pa", "1.01 × 10³ Pa", "1.01 × 10⁷ Pa", "1.01 × 10⁵ Pa"], answer: "D", explanation: "Standard atmospheric pressure is about 101 000 Pa, which is 1.01 × 10⁵ Pa." },
    { number: 12, kind: "Objective", prompt: "In a J-tube experiment to verify Boyle’s law, the trapped air", options: ["is kept at constant volume, so the pressure stays the same", "is heated steadily to 100 °C", "is kept at constant temperature while pressure is changed with mercury", "is replaced by water vapour"], answer: "C", explanation: "The experiment keeps the temperature constant. The pressure is changed by adding mercury, and the volume of the trapped air is read each time." },
    { number: 13, kind: "Objective", prompt: "Hydrogen (molar mass 2) and oxygen (molar mass 32) are at the same temperature and pressure. Hydrogen diffuses", options: ["sixteen times faster than oxygen", "four times slower than oxygen", "four times faster than oxygen", "at the same rate as oxygen"], answer: "C", explanation: "Rate ratio = √(32/2) = √16 = 4, so hydrogen diffuses four times as fast." },
    { number: 14, kind: "Objective", prompt: "Graham’s law of diffusion states that the rate of diffusion of a gas is", options: ["inversely proportional to the square root of its density", "directly proportional to its density", "equal to its pressure", "independent of its mass, but depends on its volume"], answer: "A", explanation: "At the same temperature and pressure, the rate of diffusion is inversely proportional to the square root of the density of the gas." },
    { number: 15, kind: "Objective", prompt: "A gas diffuses through a porous plug into a vacuum. Which statement is correct?", options: ["lighter gases diffuse faster", "denser gases diffuse faster", "all gases diffuse at the same rate", "diffusion stops at high temperature"], answer: "A", explanation: "A lighter gas has a lower density, so it diffuses faster than a denser gas under the same conditions." },
    { number: 16, kind: "Theory", prompt: "State Boyle’s law, and describe an experiment in which you would verify it.", answer: "Boyle’s law states that, for a fixed mass of gas at constant temperature, the pressure is inversely proportional to the volume, so p₁V₁ = p₂V₂. In a J-tube experiment, a column of air is trapped by mercury. Mercury is added to change the pressure, and the volume of the trapped air is read each time. A graph of pressure against 1/volume is a straight line through the origin." },
    { number: 17, kind: "Theory", prompt: "A fixed mass of gas occupies 500 cm³ at 100 kPa and 300 K. Calculate its volume at 200 kPa and 400 K, using the general gas law.", answer: "p₁V₁/T₁ = p₂V₂/T₂, so V₂ = p₁V₁T₂/(T₁p₂) = 100 × 500 × 400/(300 × 200) = 333 cm³, approximately." },
    { number: 18, kind: "Theory", prompt: "Explain why the pressure of the air in a car tyre increases on a hot day, if the volume of the tyre stays the same.", answer: "The volume is constant and the temperature of the air rises. By the pressure law, the pressure is directly proportional to the absolute temperature, so it increases. The air molecules move faster and strike the walls of the tyre harder and more often." },
    { number: 19, kind: "Theory", prompt: "State Graham’s law of diffusion, and use it to compare the rates of diffusion of hydrogen (molar mass 2) and carbon dioxide (molar mass 44) at the same temperature and pressure.", answer: "Graham’s law states that the rate of diffusion of a gas is inversely proportional to the square root of its density. At the same temperature and pressure, rate of hydrogen/rate of carbon dioxide = √(44/2) = √22 = 4.7, approximately. Hydrogen diffuses about 4.7 times as fast." },
    { number: 20, kind: "Theory", prompt: "Explain why all temperatures must be converted to kelvin before the gas laws are used, and convert 27 °C and 127 °C to kelvin.", answer: "The gas laws relate quantities in direct proportion to absolute temperature, whose zero is absolute zero. Celsius has its zero at a different point, so using Celsius gives wrong ratios. 27 °C = 27 + 273 = 300 K, and 127 °C = 127 + 273 = 400 K." },
  ] as PracticeQuestion[],
};
