import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondPhysicsWeek12: Lesson = {
  id: "ss2-second-physics-week-12",
  week: "Week 12",
  title: "Revision & examination: the whole second term",
  subtitle: "A whole-term revision of heat, changes of state, humidity, gas laws, waves and light, with worked examples and exam technique.",
  source: "Written by Edify for the SS2 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the definitions, units and formulae for heat, temperature and the changes of state.",
    "Solve heat problems using Q = mcΔT and Q = mL in a single chain of steps.",
    "Solve gas law and humidity problems with every temperature in kelvin.",
    "Use v = fλ, the mirror formula and Snell’s law in wave and light problems.",
    "Describe the main experiments of the term and state their precautions.",
  ],
  sections: [
    {
      heading: "1. Temperature, heat and the scales",
      paragraphs: [
        "Heat is energy, measured in joules. Temperature measures how hot a body is, in °C or K. The ice point is 0 °C and the steam point is 100 °C at standard atmospheric pressure. Convert to kelvin by adding 273, and to Fahrenheit by multiplying by 9/5 and adding 32. Worked example: 25 °C is 298 K and 77 °F. The temperature 0 °C is not the absence of heat.",
        "A temperature interval is a difference, so it does not take the 273 or the 32. A rise of 20 °C is a rise of 20 K and a rise of 36 °F.",
      ],
    },
    {
      heading: "2. Heat calculations",
      paragraphs: [
        "Use Q = mcΔT when the temperature changes with no change of state, and Q = mL when the state changes with no change of temperature. Specific heat capacity of water is 4200 J/kg K. Specific latent heat of fusion of ice is 336 000 J/kg, and of vaporisation of water is 2.26 × 10⁶ J/kg.",
        "Worked example: find the heat needed to turn 0.2 kg of ice at 0 °C into water at 10 °C. Melting: 0.2 × 336 000 = 67 200 J. Warming: 0.2 × 4200 × 10 = 8400 J. Total: 67 200 + 8400 = 75 600 J. Notice that the state change comes first and the warming second, because the ice must melt before its water can warm up.",
        "In the mixture method, heat lost by the hot body equals heat gained by the cold body and calorimeter. In the electrical method, the energy supplied is VIt. Set VIt equal to mcΔT or to mL, depending on whether the temperature or the state is changing.",
      ],
    },
    {
      heading: "3. Changes of state, vapour pressure and humidity",
      paragraphs: [
        "Evaporation takes place at the surface at any temperature. Boiling takes place throughout the liquid at the temperature where its saturated vapour pressure equals the external pressure. Melting and boiling both happen at constant temperature for a pure substance. Impurities raise the boiling point and lower the melting point.",
        "Relative humidity = (actual vapour pressure ÷ saturated vapour pressure at the same temperature) × 100%. Worked example: actual vapour pressure 1.2 kPa, saturated vapour pressure 2.4 kPa, so RH = 50%. Cooling air raises relative humidity without adding vapour, and the dew point is the temperature at which air becomes saturated.",
      ],
    },
    {
      heading: "4. The gas laws",
      paragraphs: [
        "Boyle’s law: p₁V₁ = p₂V₂ at constant temperature. Charles’ law: V₁/T₁ = V₂/T₂ at constant pressure. Pressure law: p₁/T₁ = p₂/T₂ at constant volume. General gas law: p₁V₁/T₁ = p₂V₂/T₂. Every temperature must be in kelvin.",
        "Worked example: 300 cm³ of gas at 27 °C and 100 kPa. Its temperature is raised to 127 °C at constant pressure. Convert: 27 °C = 300 K and 127 °C = 400 K. Then V₂ = 300 × 400/300 = 400 cm³.",
        "Graham’s law: the rate of diffusion is inversely proportional to the square root of the density.",
      ],
    },
    {
      heading: "5. Waves and light",
      paragraphs: [
        "The wave equation is v = fλ, and the period is T = 1/f. Transverse waves vibrate at right angles to their travel, and longitudinal waves vibrate along it. Electromagnetic waves travel at 3.0 × 10⁸ m/s in a vacuum. Interference is constructive for a path difference of a whole number of wavelengths and destructive for an odd number of half-wavelengths. The distance between adjacent nodes in a stationary wave is λ/2.",
        "Light: the angle of reflection equals the angle of incidence. Snell’s law is n = sin i/sin r. Apparent depth = real depth/n. Mirror formula: 1/f = 1/u + 1/v, with real distances positive. Critical angle: sin C = 1/n, and total internal reflection needs light from a denser medium with an angle of incidence greater than C.",
        "Worked example: a concave mirror of focal length 10 cm with an object 15 cm away. 1/v = 1/10 − 1/15 = 1/30, so v = 30 cm, real, and m = 30/15 = 2.",
      ],
    },
    {
      heading: "6. Exam technique",
      paragraphs: [
        "Write the formula before substituting numbers. Convert every quantity to SI units first: grams to kilograms, centimetres to metres where needed, and Celsius to kelvin for the gas laws. Carry units through every step and write the unit with the final answer. Check that the size of the answer is sensible. A specific heat capacity of 4 000 000 J/kg K, or a relative humidity above 100%, means a mistake has been made.",
        "For objective questions, work the answer before looking at the options, and then check the other options to see why they are wrong. Common mistakes are using the Celsius reading in a gas law, forgetting to halve a wavelength between nodes, and using the mass in grams.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "0 °C does not mean there is no heat. Ice at 0 °C must still absorb 336 000 J/kg to melt.",
    "Q = mcΔT for a temperature change; Q = mL for a change of state. Melt first, then warm.",
    "Every temperature in a gas law must be in kelvin.",
    "The distance between adjacent nodes in a stationary wave is λ/2.",
    "The refractive index is n = sin i/sin r, and the critical angle satisfies sin C = 1/n.",
    "Total internal reflection needs light going from a denser to a less dense medium, at an angle above the critical angle.",
  ],
  summary:
    "Temperature conversions use 273 for kelvin and 9/5 and 32 for Fahrenheit, and heat problems use Q = mcΔT for temperature change and Q = mL for change of state. Relative humidity compares the vapour present with the saturated vapour pressure at the same temperature. The gas laws use kelvin, and the wave, mirror and refraction formulae cover the optics. Show every step, carry units through, and check that the final answer is reasonable.",
  quick: {
    intro: "Whole-term revision. Formulae, the changes of state, the gas laws, waves and light.",
    blocks: [
      {
        heading: "1. Heat",
        points: [
          "Q = mcΔT (temperature change). Q = mL (change of state).",
          "c of water 4200 J/kg K. L of ice 336 000 J/kg. L of water 2.26 × 10⁶ J/kg.",
        ],
        warning: "Ice must melt before its water can warm up.",
      },
      {
        heading: "2. Gas laws and humidity",
        points: [
          "p₁V₁/T₁ = p₂V₂/T₂, with T in kelvin.",
          "RH = actual vapour pressure ÷ saturated vapour pressure × 100%.",
        ],
      },
      {
        heading: "3. Waves and light",
        points: [
          "v = fλ. T = 1/f.",
          "1/f = 1/u + 1/v. sin i/sin r = n. sin C = 1/n.",
        ],
        warning: "Interference: whole number of wavelengths is constructive; odd number of half-wavelengths is destructive.",
      },
    ],
    likely: [
      { question: "Convert 50 °C to kelvin.", answer: "50 + 273 = 323 K." },
      { question: "What is the heat needed to melt 0.2 kg of ice at 0 °C?", answer: "0.2 × 336 000 = 67 200 J." },
      { question: "What is the wave equation?", answer: "v = fλ." },
      { question: "What is the critical angle formula?", answer: "sin C = 1/n." },
      { question: "What must be true of temperature in the gas laws?", answer: "It must be in kelvin." },
      { question: "What is the distance between adjacent nodes?", answer: "λ/2." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A metal block of mass 0.4 kg absorbs 7200 J of heat, and its temperature rises by 40 K. Its specific heat capacity is", options: ["45 J/kg K", "450 J/kg K", "4500 J/kg K", "180 J/kg K"], answer: "B", explanation: "c = Q/(m × ΔT) = 7200/(0.4 × 40) = 7200/16 = 450 J/kg K." },
    { number: 2, kind: "Objective", prompt: "A 3 kg block of copper has a specific heat capacity of 390 J/kg K. Its heat capacity, in J/K, is", options: ["1170 J/K", "130 J/K", "390 J/K", "13 J/K"], answer: "A", explanation: "Heat capacity = m × c = 3 × 390 = 1170 J/K. The unit is J/K because it refers to the whole block." },
    { number: 3, kind: "Objective", prompt: "Water has a specific heat capacity of 4200 J/kg K. The heat needed to warm 1.5 kg of water from 25 °C to 45 °C is", options: ["12 600 J", "63 000 J", "126 000 J", "4200 J"], answer: "C", explanation: "Q = mcΔT = 1.5 × 4200 × (45 − 25) = 1.5 × 4200 × 20 = 126 000 J." },
    { number: 4, kind: "Objective", prompt: "The specific latent heat of fusion of ice is 336 000 J/kg. The heat absorbed when 0.2 kg of ice at 0 °C melts completely is", options: ["16 800 J", "1 680 000 J", "67 200 J", "336 000 J"], answer: "C", explanation: "Q = mL = 0.2 × 336 000 = 67 200 J." },
    { number: 5, kind: "Objective", prompt: "The temperature at which the Celsius and Fahrenheit scales give the same reading is", options: ["−40", "32", "0", "100"], answer: "A", explanation: "At −40 °C, F = 9/5 × (−40) + 32 = −72 + 32 = −40 °F, so the two readings are equal." },
    { number: 6, kind: "Objective", prompt: "Which of these electromagnetic waves has the highest frequency?", options: ["radio waves", "microwaves", "infrared", "X-rays"], answer: "D", explanation: "Frequency increases from radio waves through microwaves and infrared to visible light, ultraviolet, X-rays and gamma rays. X-rays have the highest frequency of the four." },
    { number: 7, kind: "Objective", prompt: "In a stationary wave, the particles between two adjacent nodes vibrate", options: ["in anti-phase with each other", "in phase with each other", "at random", "with zero amplitude"], answer: "B", explanation: "All the points between two adjacent nodes are in phase. The points either side of a node are in anti-phase." },
    { number: 8, kind: "Objective", prompt: "A pinhole camera forms an image that is", options: ["virtual and upright", "virtual and inverted", "real and inverted", "real and upright"], answer: "C", explanation: "Light from the top of the object travels in a straight line through the pinhole to the bottom of the image, so the image is real and inverted." },
    { number: 9, kind: "Objective", prompt: "An object is 2.5 m in front of a plane mirror. The distance between the object and its image is", options: ["2.5 m", "5.0 m", "1.25 m", "7.5 m"], answer: "B", explanation: "The image is 2.5 m behind the mirror, so the object and image are 2.5 + 2.5 = 5.0 m apart." },
    { number: 10, kind: "Objective", prompt: "In a car headlamp, the bulb is placed at the focus of a concave reflector so that the reflected light", options: ["leaves as a parallel beam", "converges to a point beyond the mirror", "diverges from a point behind the mirror", "is focused at the centre of curvature"], answer: "A", explanation: "A source at the focus of a concave mirror produces reflected rays that are parallel, which gives a strong beam." },
    { number: 11, kind: "Objective", prompt: "Sound travels at 340 m/s in air. The wavelength of a sound wave of frequency 500 Hz in air is", options: ["0.0015 m", "1.47 m", "170 m", "0.68 m"], answer: "D", explanation: "λ = v/f = 340/500 = 0.68 m." },
    { number: 12, kind: "Objective", prompt: "A water wave has a speed of 0.6 m/s and a frequency of 3 Hz. Its wavelength is", options: ["0.2 m", "1.8 m", "0.5 m", "3.6 m"], answer: "A", explanation: "λ = v/f = 0.6/3 = 0.2 m." },
    { number: 13, kind: "Objective", prompt: "Two coherent waves meet at a point where the path difference is 1.5 wavelengths. The interference at that point is", options: ["constructive", "destructive", "absent, because the waves are coherent", "total internal reflection"], answer: "B", explanation: "A path difference of 1.5 wavelengths is three half-wavelengths, an odd number of half-wavelengths, so the waves cancel each other." },
    { number: 14, kind: "Objective", prompt: "Water has a refractive index of 1.33. The critical angle for light travelling from water to air is about", options: ["90°", "42°", "24°", "49°"], answer: "D", explanation: "sin C = 1/1.33 = 0.752, so C = 48.8°, which is about 49°." },
    { number: 15, kind: "Objective", prompt: "Air at 20 °C contains 12 g of water vapour per cubic metre. Saturated air at 20 °C holds 20 g per cubic metre. The relative humidity is", options: ["60%", "12%", "166.7%", "40%"], answer: "A", explanation: "RH = 12/20 × 100 = 60%." },
    { number: 16, kind: "Objective", prompt: "A gas occupies 600 cm³ at 100 kPa, at constant temperature. At 150 kPa, its volume is", options: ["600 cm³", "900 cm³", "400 cm³", "150 cm³"], answer: "C", explanation: "p₁V₁ = p₂V₂, so V₂ = 100 × 600/150 = 400 cm³." },
    { number: 17, kind: "Objective", prompt: "A gas at 300 K has a pressure of 200 kPa at constant volume. Its pressure at 450 K is", options: ["200 kPa", "133 kPa", "300 kPa", "450 kPa"], answer: "C", explanation: "p₂ = p₁ × T₂/T₁ = 200 × 450/300 = 300 kPa." },
    { number: 18, kind: "Objective", prompt: "A gas at 250 K occupies 500 cm³ at constant pressure. Its volume at 500 K is", options: ["250 cm³", "1000 cm³", "500 cm³", "750 cm³"], answer: "B", explanation: "V₂ = V₁ × T₂/T₁ = 500 × 500/250 = 1000 cm³." },
    { number: 19, kind: "Objective", prompt: "At the same temperature and pressure, helium (molar mass 4) diffuses how many times as fast as carbon dioxide CO₂ (molar mass 44)? Use Graham’s law.", options: ["√22 times as slow", "11 times as fast", "√11 times as slow", "√11 times as fast"], answer: "D", explanation: "Rate ratio = √(44/4) = √11, which is about 3.3. Helium diffuses about 3.3 times as fast as carbon dioxide." },
    { number: 20, kind: "Objective", prompt: "A concave mirror has a focal length of 20 cm. An object is placed 40 cm in front of it. The image is", options: ["10 cm in front of the mirror, and real", "20 cm in front of the mirror, and real", "40 cm behind the mirror, and virtual", "40 cm in front of the mirror, and real"], answer: "D", explanation: "1/v = 1/20 − 1/40 = 1/40, so v = 40 cm. The positive value means the image is real and in front of the mirror." },
    { number: 21, kind: "Objective", prompt: "An object 6.0 m deep in water of refractive index 1.33 appears to be at a depth of", options: ["4.5 m", "8.0 m", "6.0 m", "3.0 m"], answer: "A", explanation: "Apparent depth = real depth/n = 6.0/1.33 = 4.5 m, approximately." },
    { number: 22, kind: "Objective", prompt: "On a hot day, a cold bottle of drink becomes covered with water droplets because", options: ["the bottle gives out heat to the air around it, making it wet", "the drink evaporates through the glass", "water vapour in the air cools to its dew point on the cold surface", "the water inside the bottle boils"], answer: "C", explanation: "The air next to the cold surface is cooled below its dew point, so water vapour condenses on the surface as droplets." },
    { number: 23, kind: "Theory", prompt: "Calculate the total heat needed to change 0.05 kg of ice at 0 °C into steam at 100 °C. Use the specific latent heat of fusion of ice, 336 000 J/kg, the specific heat capacity of water, 4200 J/kg K, and the specific latent heat of vaporisation of water, 2.26 × 10⁶ J/kg.", answer: "Melting: 0.05 × 336 000 = 16 800 J. Warming the water from 0 °C to 100 °C: 0.05 × 4200 × 100 = 21 000 J. Vaporising at 100 °C: 0.05 × 2.26 × 10⁶ = 113 000 J. Total: 16 800 + 21 000 + 113 000 = 150 800 J, or 1.508 × 10⁵ J." },
    { number: 24, kind: "Theory", prompt: "A student says: ‘0 °C means there is no heat, so ice has no energy.’ Correct the statement.", answer: "The statement is wrong. Heat is energy, and 0 °C is only a temperature. Ice at 0 °C contains a large amount of internal energy, and it absorbs latent heat of fusion, 336 000 J/kg, as it melts without any rise in temperature. The temperature of 0 °C is the melting point of ice, not an absence of heat." },
    { number: 25, kind: "Theory", prompt: "A wave on a rope has a frequency of 2 Hz and a wavelength of 1.5 m. Calculate its speed and period. If the rope moves up and down as the wave passes, state whether the wave is transverse or longitudinal.", answer: "Speed: v = fλ = 2 × 1.5 = 3.0 m/s. Period: T = 1/f = 1/2 = 0.5 s. The rope moves up and down, at right angles to the direction of travel, so the wave is transverse." },
    { number: 26, kind: "Theory", prompt: "A sealed container holds a gas at 27 °C and 100 kPa. It is heated at constant volume to 327 °C. Calculate the new pressure, using kelvin.", answer: "T₁ = 27 + 273 = 300 K and T₂ = 327 + 273 = 600 K. p₂ = p₁ × T₂/T₁ = 100 × 600/300 = 200 kPa." },
    { number: 27, kind: "Theory", prompt: "A concave mirror has a focal length of 10 cm. An object is placed 15 cm in front of it. Find the image distance, state the nature of the image, and calculate the magnification.", answer: "1/v = 1/10 − 1/15 = 3/30 − 2/30 = 1/30, so v = 30 cm. The image is real, in front of the mirror and inverted. The magnification is m = v/u = 30/15 = 2, so the image is magnified, twice the size of the object." },
    { number: 28, kind: "Theory", prompt: "Air at 30 °C has a relative humidity of 60%. The saturated vapour pressure of water at 30 °C is 4.2 kPa. Calculate the actual vapour pressure of the air.", answer: "RH = actual vapour pressure/saturated vapour pressure × 100%. Actual vapour pressure = 0.60 × 4.2 = 2.52 kPa." },
    { number: 29, kind: "Theory", prompt: "Describe how a glass block and pins can be used to find the refractive index of glass, and explain how the readings are used.", answer: "Place the glass block on paper, trace its outline, and fix two pins on one side. Sight through the block and fix two more pins in line with the first two. Remove the block, draw the rays, and measure the angles of incidence, i, and refraction, r, with a protractor. Repeat for several angles. Plot sin i against sin r. The line is straight through the origin, and its gradient is the refractive index n, from sin i = n sin r." },
    { number: 30, kind: "Theory", prompt: "Describe how a clinical thermometer is used to take a body temperature, and explain the purpose of its constriction.", answer: "Place the bulb under the tongue or in the armpit for the recommended time, until the mercury stops rising. Read the scale, which runs from 35 °C to 42 °C, at eye level. Shake the thermometer down before using it again. The constriction is a narrow neck above the bulb. It lets the mercury pass up as the temperature rises, but stops it falling back as the thermometer cools, so the reading stays until it is shaken down." },
  ] as PracticeQuestion[],
};
