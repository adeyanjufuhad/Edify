import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondPhysicsWeek7: Lesson = {
  id: "ss2-second-physics-week-7",
  week: "Week 07",
  title: "Mid-term review: heat, temperature and the gas laws",
  subtitle: "A recap of weeks 1 to 6 with worked examples: temperature scales, heat capacity, latent heat, changes of state, humidity and the gas laws.",
  source: "Written by Edify for the SS2 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Convert temperatures between the Celsius, kelvin and Fahrenheit scales.",
    "Use Q = mcΔT and Q = mL to solve heat problems in a single calculation.",
    "Explain evaporation, boiling and melting, and the effects of impurities and pressure.",
    "Calculate relative humidity and explain dew point.",
    "Apply Boyle’s, Charles’ and the pressure laws, with temperatures in kelvin.",
  ],
  sections: [
    {
      heading: "1. Temperature scales",
      paragraphs: [
        "Heat is energy, measured in joules, and temperature measures how hot a body is. The ice point is 0 °C and the steam point is 100 °C at standard atmospheric pressure. To change a Celsius reading to kelvin, add 273. To change it to Fahrenheit, multiply by 9/5 and add 32.",
        "Worked example: convert 50 °C to kelvin. 50 + 273 = 323 K. Convert 68 °F to Celsius. Subtract 32 to get 36, then multiply by 5/9 to get 20 °C. A change of temperature is treated differently: a rise of 10 °C is a rise of 10 K, and it is a rise of 18 °F.",
      ],
    },
    {
      heading: "2. Heat capacity and latent heat",
      paragraphs: [
        "Specific heat capacity c is the heat needed to raise 1 kg of a substance by 1 K. It is measured in J/kg K. Water has c = 4200 J/kg K, and copper has c = 390 J/kg K. For a change of temperature, Q = mcΔT, with the mass in kilograms.",
        "Specific latent heat L is the heat needed to change the state of 1 kg, with no change of temperature. For ice, L = 336 000 J/kg. For water at its boiling point, L = 2.26 × 10⁶ J/kg. For a change of state, Q = mL.",
        "Worked example: find the heat needed to turn 0.1 kg of ice at 0 °C into water at 20 °C. Melting: 0.1 × 336 000 = 33 600 J. Warming: 0.1 × 4200 × 20 = 8400 J. Total: 33 600 + 8400 = 42 000 J.",
      ],
    },
    {
      heading: "3. Changes of state",
      paragraphs: [
        "Evaporation takes place at the surface of a liquid, at any temperature, and it cools the liquid. It is faster with a larger surface area, a higher temperature, a draught, or a more volatile liquid. It is slower when the air above is already humid.",
        "Boiling takes place throughout the liquid, at the temperature where its saturated vapour pressure equals the external pressure. Pure water boils at 100 °C at standard pressure. Impurities raise the boiling point and lower the melting point, and higher pressure raises the boiling point. The temperature stays constant during melting and boiling, even though heat is supplied.",
      ],
    },
    {
      heading: "4. Humidity and dew point",
      paragraphs: [
        "Relative humidity is RH = (actual vapour pressure ÷ saturated vapour pressure at the same temperature) × 100%. Worked example: the actual vapour pressure of the air is 1.2 kPa, and the saturated vapour pressure at the same temperature is 2.4 kPa. RH = 1.2/2.4 × 100 = 50%.",
        "The dew point is the temperature to which air must be cooled, at constant pressure, to become saturated. Cooling air raises its relative humidity without adding any water vapour. Dew forms on cool surfaces when the air next to them reaches its dew point.",
      ],
    },
    {
      heading: "5. The gas laws",
      paragraphs: [
        "All gas law calculations use kelvin. Boyle’s law gives p₁V₁ = p₂V₂ at constant temperature. Charles’ law gives V₁/T₁ = V₂/T₂ at constant pressure. The pressure law gives p₁/T₁ = p₂/T₂ at constant volume.",
        "Worked example: 250 cm³ of gas is at 100 kPa. It is compressed at constant temperature to 200 kPa. V₂ = 100 × 250/200 = 125 cm³. Worked example 2: a gas at 300 K occupies 2 dm³. Its volume at constant pressure, at 450 K, is V₂ = 2 × 450/300 = 3 dm³.",
        "Graham’s law of diffusion states that the rate of diffusion of a gas is inversely proportional to the square root of its density. Hydrogen, with molar mass 2, diffuses four times as fast as oxygen, with molar mass 32, because √(32/2) = 4.",
      ],
      diagram: "Draw three small sketches: a gas in a cylinder compressed by a piston at constant temperature, a sealed can heated at constant volume, and a gas filling a cylinder at constant pressure as its temperature rises. Label each with the law it shows.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Convert Celsius to kelvin by adding 273. Convert to Fahrenheit by multiplying by 9/5 and adding 32.",
    "Q = mcΔT is for a change of temperature. Q = mL is for a change of state. Never mix them in one step without checking which applies.",
    "Relative humidity compares the vapour present with the vapour needed for saturation at the same temperature.",
    "Evaporation is slower in humid air; boiling takes place at a temperature set by the external pressure.",
    "All gas law calculations need temperatures in kelvin, not Celsius.",
    "Graham’s law: a lighter gas diffuses faster.",
  ],
  summary:
    "Temperatures must be converted correctly, and heat problems use Q = mcΔT for temperature change and Q = mL for change of state. Evaporation cools a liquid at its surface, while boiling takes place throughout the liquid at the temperature set by external pressure. Relative humidity compares the vapour present with the amount needed for saturation at the same temperature. The gas laws use kelvin, and Graham’s law says lighter gases diffuse faster.",
  quick: {
    intro: "Mid-term review. A short recap of weeks 1 to 6 with the key formulae.",
    blocks: [
      {
        heading: "1. Heat and temperature",
        points: [
          "K = °C + 273. F = 9/5 × °C + 32.",
          "Q = mcΔT for temperature change. Q = mL for change of state.",
        ],
        warning: "Convert all gas law temperatures to kelvin first.",
      },
      {
        heading: "2. Changes of state and humidity",
        points: [
          "Evaporation: surface, any temperature. Boiling: throughout, at fixed temperature.",
          "RH = actual vapour pressure ÷ saturated vapour pressure × 100%.",
        ],
      },
      {
        heading: "3. Gas laws",
        points: [
          "Boyle: p₁V₁ = p₂V₂ at constant temperature.",
          "Charles: V/T constant. Pressure law: p/T constant.",
          "Graham: rate of diffusion ∝ 1/√density.",
        ],
      },
    ],
    likely: [
      { question: "Convert 50 °C to kelvin.", answer: "323 K." },
      { question: "What is the heat needed to melt 0.1 kg of ice at 0 °C?", answer: "33 600 J, using L = 336 000 J/kg." },
      { question: "Where does evaporation take place?", answer: "At the surface of the liquid, at any temperature." },
      { question: "What is the relative humidity if the actual vapour pressure is half the saturated vapour pressure?", answer: "50%." },
      { question: "State Boyle’s law.", answer: "At constant temperature, p₁V₁ = p₂V₂." },
      { question: "Why does hydrogen gas diffuse faster than oxygen?", answer: "Hydrogen is less dense, and its rate is √(32/2) = 4 times as fast." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A thermometer reads 50 °C. In kelvin, this reading is", options: ["223 K", "273 K", "50 K", "323 K"], answer: "D", explanation: "T in K = 50 + 273 = 323 K." },
    { number: 2, kind: "Objective", prompt: "A temperature of 68 °F is equal to", options: ["68 °C", "36 °C", "20 °C", "−20 °C"], answer: "C", explanation: "(68 − 32) × 5/9 = 36 × 5/9 = 20 °C." },
    { number: 3, kind: "Objective", prompt: "With c = 4200 J/kg K, the heat needed to raise 0.5 kg of water by 8 K is", options: ["8400 J", "2100 J", "16 800 J", "33 600 J"], answer: "C", explanation: "Q = mcΔT = 0.5 × 4200 × 8 = 16 800 J." },
    { number: 4, kind: "Objective", prompt: "A 2 kg block receives 18 000 J of heat and its temperature rises by 15 K. Its specific heat capacity is", options: ["60 J/kg K", "600 J/kg K", "1800 J/kg K", "270 J/kg K"], answer: "B", explanation: "c = Q/(m × ΔT) = 18 000/(2 × 15) = 18 000/30 = 600 J/kg K." },
    { number: 5, kind: "Objective", prompt: "The specific latent heat of fusion of ice is 336 000 J/kg. The heat needed to melt 0.3 kg of ice at 0 °C is", options: ["1 120 000 J", "100 800 J", "33 600 J", "10 080 J"], answer: "B", explanation: "Q = mL = 0.3 × 336 000 = 100 800 J." },
    { number: 6, kind: "Objective", prompt: "Which change of state absorbs latent heat from its surroundings?", options: ["freezing", "condensation", "solidification", "sublimation"], answer: "D", explanation: "Sublimation, the change from solid to gas, absorbs latent heat. Freezing, condensation and solidification all release it." },
    { number: 7, kind: "Objective", prompt: "Evaporation is slower from a liquid when the air above it", options: ["has a larger exposed surface", "is at a higher temperature", "is dry", "is already humid"], answer: "D", explanation: "When the air already holds a lot of water vapour, the rate at which molecules leave the liquid falls, so evaporation is slower." },
    { number: 8, kind: "Objective", prompt: "The saturated vapour pressure of water increases when", options: ["the volume of the container is increased", "the mass of the water is doubled", "the temperature of the water rises", "the container is made of metal"], answer: "C", explanation: "Saturated vapour pressure depends on temperature. It rises when the temperature rises, and not on the volume or mass of the liquid." },
    { number: 9, kind: "Objective", prompt: "A relative humidity of 50% means that the air", options: ["contains 50 g of water in every cubic metre", "has a dew point of 50 °C at all times", "holds half the vapour it needs to be saturated at that temperature", "is fully saturated and will not take in any more vapour"], answer: "C", explanation: "Relative humidity compares the vapour present with the vapour needed for saturation at the same temperature. 50% means half of it." },
    { number: 10, kind: "Objective", prompt: "The specific heat capacity of copper is 390 J/kg K. The heat needed to raise 2 kg of copper by 10 K is", options: ["7800 J", "390 J", "3900 J", "780 J"], answer: "A", explanation: "Q = mcΔT = 2 × 390 × 10 = 7800 J." },
    { number: 11, kind: "Objective", prompt: "A fixed mass of gas occupies 400 cm³ at 150 kPa, at constant temperature. Its volume at 300 kPa is", options: ["800 cm³", "100 cm³", "400 cm³", "200 cm³"], answer: "D", explanation: "p₁V₁ = p₂V₂, so V₂ = 150 × 400/300 = 200 cm³. Doubling the pressure halves the volume." },
    { number: 12, kind: "Objective", prompt: "A gas at 27 °C and 100 kPa is heated at constant volume to 127 °C. Its new pressure is", options: ["about 75 kPa", "about 133 kPa", "about 100 kPa", "about 300 kPa"], answer: "B", explanation: "27 °C = 300 K and 127 °C = 400 K. p₂ = 100 × 400/300 = 133 kPa, approximately." },
    { number: 13, kind: "Objective", prompt: "A gas at 300 K occupies 2 dm³ at constant pressure. The temperature at which it occupies 3 dm³ is", options: ["200 K", "450 K", "600 K", "150 K"], answer: "B", explanation: "V₁/T₁ = V₂/T₂, so T₂ = T₁ × V₂/V₁ = 300 × 3/2 = 450 K." },
    { number: 14, kind: "Objective", prompt: "Methane (molar mass 16) and oxygen (molar mass 32) are at the same temperature and pressure. Methane diffuses", options: ["√2 times as fast as oxygen", "2 times as fast as oxygen", "half as fast as oxygen", "4 times as fast as oxygen"], answer: "A", explanation: "Rate ratio = √(32/16) = √2, which is about 1.41 times as fast." },
    { number: 15, kind: "Objective", prompt: "Which instrument measures the pressure of a gas enclosed in a flask?", options: ["a pyrometer", "a manometer", "a hygrometer", "a voltmeter"], answer: "B", explanation: "A manometer measures the pressure of an enclosed gas. A pyrometer measures high temperatures, and a hygrometer measures humidity." },
    { number: 16, kind: "Theory", prompt: "Calculate the total heat needed to turn 0.1 kg of ice at 0 °C into water at 20 °C. Use L = 336 000 J/kg for ice and c = 4200 J/kg K for water.", answer: "Melting: Q = mL = 0.1 × 336 000 = 33 600 J. Warming: Q = mcΔT = 0.1 × 4200 × 20 = 8400 J. Total = 33 600 + 8400 = 42 000 J, or 4.2 × 10⁴ J." },
    { number: 17, kind: "Theory", prompt: "Explain why a wet cloth feels cool when it is placed on the forehead, using ideas about evaporation.", answer: "The molecules of water that have the most energy escape from the surface of the cloth as vapour. The molecules left behind have less energy on average, so the cloth and the skin in contact with it are cooled. The cooling is greater in dry, moving air, because the vapour is carried away and evaporation continues faster." },
    { number: 18, kind: "Theory", prompt: "The relative humidity of air at 25 °C is 40%. Explain what this means, and state what happens to the relative humidity if the air is cooled without any water vapour being added.", answer: "A relative humidity of 40% means the air holds 40% of the water vapour needed to saturate it at 25 °C. If the air is cooled with no vapour added, the saturated vapour pressure falls while the actual vapour pressure stays the same. The relative humidity therefore increases, and it reaches 100% at the dew point." },
    { number: 19, kind: "Theory", prompt: "A gas occupies 250 cm³ at 100 kPa and 300 K. It is compressed at constant temperature to 200 kPa. Calculate its new volume, and state the law you used.", answer: "Boyle’s law: p₁V₁ = p₂V₂. V₂ = 100 × 250/200 = 125 cm³. The volume halves when the pressure doubles, at constant temperature." },
    { number: 20, kind: "Theory", prompt: "A sealed tin of food is left in hot sunshine and may bulge. Explain this using the pressure law, and state why the temperature must be in kelvin when the law is used.", answer: "The volume of the tin is fixed, and the temperature of the air and food inside rises. By the pressure law, the pressure is directly proportional to the absolute temperature, so the pressure increases and the tin may bulge. The temperature must be in kelvin, because the law relates pressure to absolute temperature, whose zero is absolute zero." },
  ] as PracticeQuestion[],
};
