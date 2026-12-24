import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondPhysicsWeek11: Lesson = {
  id: "ss2-second-physics-week-11",
  week: "Week 11",
  title: "Practical work: heat, waves and light",
  subtitle: "Plan and carry out the heat, wave and light experiments of this term, record readings, calculate results and state the precautions and sources of error.",
  source: "Written by Edify for the SS2 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Determine the specific heat capacity of a solid by the mixture method and by the electrical method, with the precautions that reduce error.",
    "Determine the melting point of a solid and the boiling point of a liquid, and the specific latent heats of fusion and vaporisation.",
    "Measure the wavelength and wave speed of water waves in a ripple tank, using v = fλ.",
    "Determine the refractive index of glass and the critical angle, using a glass block.",
    "Determine the focal length of a concave mirror, and verify the mirror formula, removing parallax.",
  ],
  sections: [
    {
      heading: "1. Planning a practical",
      paragraphs: [
        "Every practical starts with an aim, a list of apparatus and a method. Decide which quantity you will change, which you will measure and which you will keep constant. The results should go into a table with headings and units, and the calculation should be shown step by step. Repeat readings where possible and take the average. Errors are of two kinds: systematic errors, which push every reading in the same direction, and random errors, which vary from reading to reading. Heat loss to the surroundings is a systematic error in heat experiments.",
        "Safety matters in every practical. Keep hot water and steam away from the body, do not touch the heater or the hot block with bare hands, and keep electrical apparatus away from water on the bench.",
      ],
    },
    {
      heading: "2. Specific heat capacity of a solid",
      paragraphs: [
        "In the mixture method, the solid is heated in boiling water to 100 °C, moved quickly into a calorimeter with water at a known starting temperature, and stirred. The highest steady temperature is recorded. Heat lost by the solid equals heat gained by the water and calorimeter. To reduce heat loss, use a lid, stir the water, and transfer the solid quickly. Dry the solid before moving it so that water is not carried into the calorimeter.",
        "Worked example: a 0.2 kg metal block at 100 °C is placed in 0.5 kg of water at 20 °C. The final temperature is 26 °C. The water gains 0.5 × 4200 × 6 = 12 600 J. The metal loses 0.2 × c × 74 = 14.8c. So c = 12 600/14.8 = 851 J/kg K, approximately.",
        "In the electrical method, the block is heated by a heater of known power for a known time. The energy supplied is VIt. The specific heat capacity is c = VIt/(mΔT). The heater must be in good thermal contact with the block, and the block must be wrapped in lagging, to reduce heat loss.",
      ],
      diagram: "Draw the electrical method set-up: a metal block with a heater inserted into one hole and a thermometer into another, a voltmeter across the heater, an ammeter in series, a stopwatch, and lagging around the block.",
    },
    {
      heading: "3. Latent heat, melting point and boiling point",
      paragraphs: [
        "For the latent heat of fusion, use the method of mixtures with dried pieces of ice at 0 °C. The heat gained by the ice is the latent heat for melting, plus the heat needed to warm the melted ice to the final temperature. For the latent heat of vaporisation, boil water with an electric heater and collect the steam. Worked example: a 500 W heater runs for 95 s and 0.02 kg of steam is collected. The energy is 500 × 95 = 47 500 J, so L = 47 500/0.02 = 2.375 × 10⁶ J/kg. This is higher than the accepted 2.26 × 10⁶ J/kg, because some of the energy was lost to the surroundings and did not make steam.",
        "For the melting point, place the solid in a test tube with a thermometer, heat gently in a water bath, and record the temperature every 30 seconds. Plot the graph. The melting point of a pure solid is the temperature of the flat part of the graph. For the boiling point, place the thermometer bulb in the vapour just above the boiling liquid, add boiling chips, and record the steady temperature. Record the atmospheric pressure too, because the boiling point depends on it.",
      ],
    },
    {
      heading: "4. Water waves in a ripple tank",
      paragraphs: [
        "A ripple tank has a shallow layer of water and a dipper that makes waves at a steady frequency. The wavelength is found by counting a number of waves and measuring the distance across them. For example, if five complete wavelengths measure 0.150 m, then λ = 0.150/5 = 0.030 m. Using a larger number of waves gives a more accurate wavelength.",
        "If the dipper vibrates at 10 Hz, the wave speed is v = fλ = 10 × 0.030 = 0.30 m/s. A shadow of the waves is projected onto a screen below the tank to make the wavefronts easier to see. The wave speed can also be found by timing a wavefront over a known distance.",
      ],
    },
    {
      heading: "5. Refractive index, critical angle and the mirror formula",
      paragraphs: [
        "To find the refractive index of glass, place a rectangular glass block on a sheet of paper, trace its outline and fix two pins on one side. Look through the glass and place two more pins so that they appear in line with the first two. Remove the block, draw the ray, and measure the angles of incidence i and refraction r with a protractor. Repeat for several angles. A graph of sin i against sin r is a straight line through the origin, and its gradient is the refractive index n. For example, with i = 45° and r = 28.1°, sin 45° = 0.707 and sin 28.1° = 0.471, so n = 0.707/0.471 = 1.50.",
        "To find the critical angle with a semicircular glass block, direct a ray along a radius so that it enters the curved face without bending. Rotate the block until the emergent ray travels along the flat face. The angle of incidence inside the glass at that point is the critical angle, C. Check the result with sin C = 1/n.",
        "For a concave mirror, place a pin as the object and move a second pin until the image and object pins show no relative movement when the eye moves. This removes parallax. Record u and v for several positions, and check the mirror formula 1/f = 1/u + 1/v. If u = 20 cm and v = 20 cm, then 1/f = 1/20 + 1/20 = 1/10, so f = 10 cm.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "In the mixture method, a lid, stirring and quick transfer reduce heat loss, and the solid must be dried.",
    "The energy supplied in the electrical method is VIt. The latent heat is found from L = energy/mass, not from mL.",
    "Measure the wavelength over several wavelengths, not one, so the result is more accurate.",
    "The refractive index of glass is the gradient of a graph of sin i against sin r.",
    "Parallax is removed when the image and object pins show no relative movement as the eye moves.",
    "The boiling point depends on the atmospheric pressure, so record it with the result.",
  ],
  summary:
    "The heat practicals find specific heat capacity by the mixture and electrical methods, and latent heats by the method of mixtures and the electrical method, using precautions to reduce heat loss. The melting point of a pure solid is read from the flat part of a heating curve. In a ripple tank, the wavelength is measured over several waves, and the speed follows from v = fλ. The refractive index of glass is the gradient of sin i against sin r, and the focal length of a concave mirror follows from the mirror formula with parallax removed.",
  quick: {
    intro: "Week 11 practical revision. Methods, precautions and calculations for heat, waves and light.",
    blocks: [
      {
        heading: "1. Heat practicals",
        points: [
          "Mixture method: heat lost by solid = heat gained by water and calorimeter.",
          "Electrical method: VIt = mcΔT. Latent heat: L = energy/mass.",
        ],
        warning: "Heat loss is the main systematic error in every heat practical.",
      },
      {
        heading: "2. Waves and light",
        points: [
          "Ripple tank: λ = distance across several waves ÷ number of waves; v = fλ.",
          "Glass block: n = gradient of sin i against sin r.",
          "Critical angle: sin C = 1/n.",
        ],
      },
      {
        heading: "3. Mirrors",
        points: [
          "Mirror formula: 1/f = 1/u + 1/v.",
          "Remove parallax before reading the image position.",
        ],
      },
    ],
    likely: [
      { question: "What is the main systematic error in heat practicals?", answer: "Heat loss to the surroundings." },
      { question: "How is the wavelength found in a ripple tank?", answer: "Measure the distance across several waves and divide by the number of waves." },
      { question: "What does the gradient of a sin i against sin r graph give?", answer: "The refractive index of the glass." },
      { question: "What is parallax in the mirror experiment?", answer: "Apparent movement of the image relative to the object pin as the eye moves; it is removed before reading." },
      { question: "Why is the boiling point recorded with the atmospheric pressure?", answer: "Because the boiling point depends on the external pressure." },
      { question: "What is the energy supplied in the electrical method?", answer: "VIt, in joules." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The main precaution to reduce heat loss to the surroundings in the mixture method is", options: ["to leave the thermometer out of the water", "to use a very small thermometer", "to use a calorimeter with a lid and to stir the water", "to use water at 0 °C only"], answer: "C", explanation: "A lid reduces heat escaping from the calorimeter, and stirring makes the temperature even, so the final reading is reliable." },
    { number: 2, kind: "Objective", prompt: "In the electrical method for the specific heat capacity of a solid, the energy supplied to the block is found from", options: ["V × I × t", "V/I", "I/t", "m × L"], answer: "A", explanation: "Energy supplied by a heater is VIt, with V in volts, I in amperes and t in seconds. The product m × L gives latent heat, which is not used here." },
    { number: 3, kind: "Objective", prompt: "In a practical to find the melting point of a pure solid, the temperature against time graph should show", options: ["a steady rise with no flat part, the temperature rising at the same rate", "a random pattern with no trend", "a steep fall in temperature", "a flat part where the temperature stays constant"], answer: "D", explanation: "While a pure solid melts, its temperature stays constant. The melting point is the temperature of the flat part." },
    { number: 4, kind: "Objective", prompt: "A student records the boiling point of water as 96 °C in a laboratory. The most likely reason is", options: ["the atmospheric pressure is below standard", "the water is pure", "the thermometer is in the ice", "the water contained a large amount of salt"], answer: "A", explanation: "A lower external pressure gives a lower boiling point. Pure water boils at 100 °C only at standard atmospheric pressure." },
    { number: 5, kind: "Objective", prompt: "In the method of mixtures for the latent heat of fusion, the heat gained by the melted ice is", options: ["only the heat needed to warm the ice from 0 °C to 100 °C, with no melting", "only the warming of the ice from −20 °C", "the latent heat plus the heat needed to warm the melted ice to the final temperature", "the latent heat of vaporisation"], answer: "C", explanation: "The ice first absorbs latent heat to melt, and then the melted water warms up to the final temperature. Both amounts must be included." },
    { number: 6, kind: "Objective", prompt: "A heater supplies 500 W for 90 s and 0.02 kg of steam is collected. The specific latent heat of vaporisation found from these readings is", options: ["1.11 × 10⁴ J/kg", "2.25 × 10⁴ J/kg", "2.25 × 10⁶ J/kg", "2.25 × 10⁸ J/kg"], answer: "C", explanation: "Energy = Pt = 500 × 90 = 45 000 J. L = energy/mass = 45 000/0.02 = 2.25 × 10⁶ J/kg." },
    { number: 7, kind: "Objective", prompt: "In a ripple tank, five complete wavelengths measure 0.150 m. The wavelength is", options: ["0.005 m", "0.150 m", "0.75 m", "0.030 m"], answer: "D", explanation: "One wavelength = 0.150/5 = 0.030 m." },
    { number: 8, kind: "Objective", prompt: "The dipper in a ripple tank vibrates at 10 Hz, and the wavelength of the waves is 0.030 m. The speed of the waves is", options: ["3.0 m/s", "0.30 m/s", "0.0030 m/s", "300 m/s"], answer: "B", explanation: "v = fλ = 10 × 0.030 = 0.30 m/s." },
    { number: 9, kind: "Objective", prompt: "In a glass block experiment, the angle of incidence is 45° and the angle of refraction is 28.1°. Given sin 45° = 0.707 and sin 28.1° = 0.471, the refractive index of the glass is", options: ["0.67", "1.50", "1.00", "2.00"], answer: "B", explanation: "n = sin i/sin r = 0.707/0.471 = 1.50." },
    { number: 10, kind: "Objective", prompt: "A graph of sin i against sin r for a glass block is a straight line through the origin. Its gradient gives", options: ["the refractive index of the glass", "the critical angle of the glass", "the speed of light in air", "the wavelength of the light"], answer: "A", explanation: "Snell’s law gives sin i = n × sin r, so the gradient of sin i against sin r is the refractive index." },
    { number: 11, kind: "Objective", prompt: "In the semicircular glass block experiment for the critical angle, the emergent ray travels along the flat face. The angle of incidence inside the glass is then", options: ["equal to the critical angle", "zero", "equal to the refractive index", "half the critical angle"], answer: "A", explanation: "The emergent ray grazes the flat face only when the angle of incidence inside the glass equals the critical angle." },
    { number: 12, kind: "Objective", prompt: "In a concave mirror experiment, u = 20 cm and v = 20 cm. The focal length, from 1/f = 1/u + 1/v, is", options: ["5 cm", "20 cm", "40 cm", "10 cm"], answer: "D", explanation: "1/f = 1/20 + 1/20 = 2/20 = 1/10, so f = 10 cm." },
    { number: 13, kind: "Objective", prompt: "In the mirror formula experiment, parallax is removed when", options: ["the pins are heated before reading", "the eye is closed while reading", "the pins are placed as close to the mirror as the eye can comfortably see", "the pins are moved until there is no relative movement between them as the eye moves"], answer: "D", explanation: "When the image and the object pin show no relative movement as the eye moves, they are at the same place, so the reading is free of parallax." },
    { number: 14, kind: "Objective", prompt: "A student finds 1/u = 0.025 cm⁻¹ and 1/v = 0.075 cm⁻¹ for a concave mirror. The focal length from 1/f = 1/u + 1/v is", options: ["5 cm", "40 cm", "10 cm", "20 cm"], answer: "C", explanation: "1/f = 0.025 + 0.075 = 0.100 cm⁻¹, so f = 1/0.100 = 10 cm." },
    { number: 15, kind: "Objective", prompt: "The most important precaution in the electrical method for specific heat capacity is", options: ["to keep the block at room temperature throughout", "to wrap the block in lagging and keep the heater in good thermal contact with it", "to heat the block in boiling water first", "to use a block of ice in place of the solid, which melts at once"], answer: "B", explanation: "Lagging reduces heat loss, and good thermal contact means that the heat from the heater reaches the block, so the energy supplied is well used." },
    { number: 16, kind: "Theory", prompt: "Describe the procedure for finding the specific heat capacity of a solid by the mixture method, and state two precautions that reduce error.", answer: "Heat the solid in boiling water until it reaches 100 °C. Measure a known mass of water into a calorimeter and record its starting temperature. Move the solid quickly into the water, put on the lid, stir, and record the highest steady temperature. Apply heat lost by the solid = heat gained by the water and calorimeter. Two precautions: use a lid and stir to reduce heat loss, and dry the solid so that no extra water enters the calorimeter." },
    { number: 17, kind: "Theory", prompt: "Describe how the critical angle of glass can be found using a semicircular glass block.", answer: "Direct a ray of light along a radius so that it enters the curved face without bending and meets the flat face at the centre. Observe the light leaving the flat face. Rotate the block so that the angle of incidence on the flat face increases, until the emergent ray travels along the flat face. The angle of incidence inside the glass at this point is the critical angle, which is measured with a protractor, and it can be checked with sin C = 1/n." },
    { number: 18, kind: "Theory", prompt: "Explain how to measure the wavelength of water waves in a ripple tank as accurately as possible.", answer: "Count a number of complete waves, such as five or ten, and measure the distance across them with a metre rule or a scale on the screen. Divide the distance by the number of waves. Using a larger number of waves reduces the error from reading the scale. The frequency of the dipper is then used with v = fλ to find the wave speed." },
    { number: 19, kind: "Theory", prompt: "In a concave mirror experiment, the object is placed 15 cm from the mirror and the image is found 30 cm from the mirror. Using 1/f = 1/u + 1/v, find the focal length.", answer: "1/f = 1/15 + 1/30 = 2/30 + 1/30 = 3/30 = 1/10. So f = 10 cm." },
    { number: 20, kind: "Theory", prompt: "State two sources of error in the method of mixtures for the latent heat of fusion of ice, and explain how each can be reduced.", answer: "First, the ice may carry surface water, which adds mass and heat that are not measured. This is reduced by drying the ice quickly with a cloth before use. Second, heat is lost to the surroundings, so the water gives out less heat than the calculation assumes. This is reduced by using a lid, stirring, and working quickly." },
  ] as PracticeQuestion[],
};
