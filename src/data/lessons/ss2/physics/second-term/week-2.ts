import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondPhysicsWeek2: Lesson = {
  id: "ss2-second-physics-week-2",
  week: "Week 02",
  title: "Heat capacity and specific heat capacity",
  subtitle: "Separate heat capacity from specific heat capacity, measure specific heat capacity by the mixture and electrical methods, and solve Q = mcΔT problems.",
  source: "Written by Edify for the SS2 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Differentiate between heat capacity and specific heat capacity, with their units.",
    "Explain why equal masses of different substances rise by different temperatures when given the same quantity of heat.",
    "Describe how to determine the specific heat capacity of a solid by the mixture method and by the electrical method.",
    "Calculate unknown quantities using Q = mcΔT when no change of state is involved.",
    "Solve simple problems involving specific heat capacity.",
  ],
  sections: [
    {
      heading: "1. Heat capacity and specific heat capacity",
      paragraphs: [
        "The heat capacity of a body is the heat needed to raise the temperature of the whole body by 1 K. It is found by dividing the heat supplied by the temperature rise: heat capacity = Q/ΔT. Its unit is joules per kelvin, J/K.",
        "The specific heat capacity of a substance is the heat needed to raise the temperature of 1 kg of the substance by 1 K. It is found from c = Q/(m × ΔT), where m is the mass in kilograms. Its unit is joules per kilogram per kelvin, J/kg K. Specific heat capacity is a property of the material. Heat capacity depends on how much material the body contains.",
        "The specific heat capacity of water is 4200 J/kg K. This means 4200 J of heat raise 1 kg of water by 1 K, or by 1 °C, since a change of 1 °C is the same as a change of 1 K. Copper has a specific heat capacity of 390 J/kg K, and aluminium has 900 J/kg K.",
      ],
    },
    {
      heading: "2. Why substances heat up differently",
      paragraphs: [
        "Rearranging the equation Q = mcΔT gives ΔT = Q/(mc). For the same mass and the same heat supplied, the temperature rise depends only on c. A substance with a small specific heat capacity rises by a large temperature. A substance with a large specific heat capacity rises by a small temperature.",
        "Worked example: 1 kg of water and 1 kg of aluminium each receive 42 000 J of heat. For water, ΔT = 42 000/(1 × 4200) = 10 K. For aluminium, ΔT = 42 000/(1 × 900) = 46.7 K, approximately. The aluminium is hotter by a much larger temperature rise, because it needs less heat for each kelvin.",
      ],
      diagram: "Draw two identical beakers on a heater, one with 1 kg of water and one with 1 kg of aluminium. Label the heat each receives as 42 000 J, and write the temperature rise under each beaker: 10 K for water, 46.7 K for aluminium.",
    },
    {
      heading: "3. The mixture method",
      paragraphs: [
        "In the mixture method, a solid of known mass is heated in boiling water until it reaches 100 °C, which is the boiling point of water at standard atmospheric pressure. It is then moved quickly into a copper calorimeter that holds a known mass of water at a known starting temperature. The water is stirred and the highest steady temperature is recorded.",
        "The heat lost by the solid is taken to equal the heat gained by the water and the calorimeter. Worked example: a 0.3 kg solid at 100 °C is put into 0.5 kg of water at 20 °C. The final steady temperature is 30 °C. The water gains 0.5 × 4200 × (30 − 20) = 21 000 J. The solid loses 0.3 × c × (100 − 30) = 21c. Setting the two equal gives 21c = 21 000, so c = 1000 J/kg K. The calorimeter is ignored in this example, as no value for its heat capacity is given.",
      ],
      diagram: "Draw the mixture method set-up: a beaker of boiling water with the solid suspended in it, a copper calorimeter beside it with water, a stirrer and a thermometer, and arrows showing the solid being moved from the beaker to the calorimeter.",
    },
    {
      heading: "4. The electrical method",
      paragraphs: [
        "In the electrical method, a heater is placed in a hole in a solid block, and a thermometer is placed in another hole. The heater is connected to a power supply through an ammeter and a voltmeter. The block is wrapped in lagging, which is an insulating material, to reduce the heat lost to the surroundings. The energy supplied is E = VIt, where V is the voltage in volts, I is the current in amperes and t is the time in seconds.",
        "Worked example: a 12 V supply drives a current of 2 A through the heater for 240 s. The energy supplied is 12 × 2 × 240 = 5760 J. A 0.8 kg block rises by 9 K. Setting VIt = mcΔT gives c = 5760/(0.8 × 9) = 5760/7.2 = 800 J/kg K.",
      ],
      points: [
        "Energy supplied by the heater: VIt, in joules.",
        "Heat gained by the block: mcΔT, in joules.",
        "Lagging reduces the heat lost to the surroundings.",
      ],
    },
    {
      heading: "5. Solving problems with Q = mcΔT",
      paragraphs: [
        "Heat is always calculated with the mass in kilograms, so 250 g must be written as 0.25 kg. The temperature rise can be given in °C or K, because the two are the same size. Example: the heat needed to raise 2 kg of water from 20 °C to 80 °C is Q = 2 × 4200 × 60 = 504 000 J, or 5.04 × 10⁵ J.",
        "Rearrangements are used for other unknowns. The mass of water that gains 84 000 J to rise by 10 K is m = 84 000/(4200 × 10) = 2 kg. These calculations apply only when the substance does not change state. If ice melts or water boils, latent heat is needed, which is studied in Week 4.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Heat capacity is for the whole body and is measured in J/K; specific heat capacity is for 1 kg and is measured in J/kg K.",
    "The specific heat capacity of water is 4200 J/kg K, which is high, so water takes a long time to heat up.",
    "For the same mass and the same heat, the substance with the smaller specific heat capacity rises by the larger temperature.",
    "Q = mcΔT works only when there is no change of state.",
    "In the electrical method, the energy supplied is VIt, in joules, not VI.",
    "In the mixture method, the solid starts at 100 °C when heated in boiling water at standard atmospheric pressure.",
  ],
  summary:
    "Heat capacity is the heat needed to raise a whole body by 1 K, in J/K, while specific heat capacity is the heat needed to raise 1 kg by 1 K, in J/kg K. For equal masses given equal heat, a substance with a smaller specific heat capacity rises by a larger temperature. The mixture method balances heat lost by a hot solid against heat gained by water, and the electrical method uses VIt as the heat supplied. The equation Q = mcΔT solves the problems, provided no change of state takes place.",
  quick: {
    intro: "Week 2 revision sheet. Heat capacity, specific heat capacity, both experiments and Q = mcΔT.",
    blocks: [
      {
        heading: "1. Definitions and units",
        points: [
          "Heat capacity = Q/ΔT, in J/K.",
          "Specific heat capacity c = Q/(m × ΔT), in J/kg K.",
          "Water: c = 4200 J/kg K.",
        ],
      },
      {
        heading: "2. The two experiments",
        points: [
          "Mixture method: heat lost by solid = heat gained by water.",
          "Electrical method: energy supplied = VIt, and VIt = mcΔT.",
        ],
        warning: "Use the mass in kilograms: 250 g is 0.25 kg.",
      },
      {
        heading: "3. Calculations",
        points: [
          "Q = mcΔT, with ΔT in °C or K.",
          "ΔT = Q/(mc), and m = Q/(cΔT).",
        ],
      },
    ],
    likely: [
      { question: "What is the unit of specific heat capacity?", answer: "J/kg K." },
      { question: "What is the specific heat capacity of water?", answer: "4200 J/kg K." },
      { question: "Why is the solid heated to 100 °C in the mixture method?", answer: "Boiling water is at 100 °C at standard atmospheric pressure, so the solid starts at 100 °C." },
      { question: "What is the energy supplied in the electrical method?", answer: "VIt, in joules." },
      { question: "Why is lagging used in the electrical method?", answer: "To reduce the heat lost to the surroundings." },
      { question: "How much heat raises 2 kg of water by 10 K?", answer: "2 × 4200 × 10 = 84 000 J." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The heat capacity of a body is defined as", options: ["the mass of the body multiplied by its temperature", "the heat needed to raise 1 kg of the substance by 1 K", "the temperature rise produced by 1 J of heat", "the heat needed to raise the temperature of the body by 1 K"], answer: "D", explanation: "Heat capacity refers to the whole body, so it is the heat needed to raise that body by 1 K. Heat for 1 kg of the substance is specific heat capacity." },
    { number: 2, kind: "Objective", prompt: "The unit of specific heat capacity is", options: ["J/K", "J/kg K", "J/kg", "kg/J K"], answer: "B", explanation: "Specific heat capacity c = Q/(m × ΔT), so its unit is joules per kilogram per kelvin, J/kg K. J/K is the unit of heat capacity." },
    { number: 3, kind: "Objective", prompt: "The specific heat capacity of water is 4200 J/kg K. This means", options: ["4200 J are needed to raise 1 kg of water by 1 K", "4200 J are needed to raise 1 g of water by 1 K", "1 J raises 4200 kg of water by 1 K", "4200 J are needed to raise 1 kg of water by 10 °C"], answer: "A", explanation: "The value is the heat for 1 kg per 1 K. Raising 1 kg by 10 °C needs ten times as much heat, that is 42 000 J." },
    { number: 4, kind: "Objective", prompt: "Equal masses of 1 kg each of water (c = 4200 J/kg K) and aluminium (c = 900 J/kg K) receive the same heat. Compared with the water, the aluminium", options: ["rises by a smaller temperature", "rises by the same temperature", "rises by a larger temperature", "falls by a larger temperature"], answer: "C", explanation: "The temperature rise is ΔT = Q/(mc). Aluminium has the smaller specific heat capacity, so for the same heat it rises by the larger temperature." },
    { number: 5, kind: "Objective", prompt: "Specific heat capacities, in J/kg K: copper 390, aluminium 900, lead 130, water 4200. Which substance needs the most heat to raise 1 kg by 1 K?", options: ["copper", "aluminium", "water", "lead"], answer: "C", explanation: "The substance with the largest specific heat capacity needs the most heat for each kilogram and each kelvin. Water has the largest value in the list, 4200 J/kg K." },
    { number: 6, kind: "Objective", prompt: "The mixture method for finding specific heat capacity assumes that", options: ["the solid is heated electrically", "the solid is a liquid", "the water does not change temperature", "no heat is lost to the surroundings"], answer: "D", explanation: "Heat lost by the solid is taken to equal the heat gained by the water and calorimeter. This balance holds only if no heat is lost to the surroundings." },
    { number: 7, kind: "Objective", prompt: "In the electrical method, a 12 V supply drives a current of 2 A through a heater for 240 s. The energy supplied is", options: ["480 J", "24 J", "2880 J", "5760 J"], answer: "D", explanation: "Energy = VIt = 12 × 2 × 240 = 5760 J." },
    { number: 8, kind: "Objective", prompt: "A 0.8 kg metal block is supplied with 5760 J of heat and its temperature rises by 9 K. Its specific heat capacity is", options: ["80 J/kg K", "800 J/kg K", "7200 J/kg K", "1280 J/kg K"], answer: "B", explanation: "c = Q/(m × ΔT) = 5760/(0.8 × 9) = 5760/7.2 = 800 J/kg K." },
    { number: 9, kind: "Objective", prompt: "With c = 4200 J/kg K, the heat needed to raise 2 kg of water from 20 °C to 80 °C is", options: ["504 000 J", "84 000 J", "8400 J", "42 000 J"], answer: "A", explanation: "Q = mcΔT = 2 × 4200 × (80 − 20) = 2 × 4200 × 60 = 504 000 J." },
    { number: 10, kind: "Objective", prompt: "With c = 4200 J/kg K, 84 000 J of heat is given to 2 kg of water. The temperature rise is", options: ["10 K", "2 K", "20 K", "42 K"], answer: "A", explanation: "ΔT = Q/(mc) = 84 000/(2 × 4200) = 84 000/8400 = 10 K." },
    { number: 11, kind: "Objective", prompt: "A 0.5 kg block needs 3000 J of heat to rise by 10 K. Its specific heat capacity is", options: ["6 J/kg K", "600 J/kg K", "60 J/kg K", "1500 J/kg K"], answer: "B", explanation: "c = Q/(m × ΔT) = 3000/(0.5 × 10) = 3000/5 = 600 J/kg K." },
    { number: 12, kind: "Objective", prompt: "With c = 4200 J/kg K, the heat capacity of 2 kg of water is", options: ["2100 J/K", "4200 J/K", "8400 J/K", "8400 J/kg K"], answer: "C", explanation: "Heat capacity = m × c = 2 × 4200 = 8400 J/K. The unit is J/K because it refers to the whole body." },
    { number: 13, kind: "Objective", prompt: "Iron has a specific heat capacity of 450 J/kg K. The heat needed to raise 250 g of iron by 20 K is", options: ["225 J", "9000 J", "450 J", "2250 J"], answer: "D", explanation: "Write the mass as 0.25 kg. Q = 0.25 × 450 × 20 = 2250 J." },
    { number: 14, kind: "Objective", prompt: "In the mixture method, the solid is first heated in boiling water until its temperature is", options: ["0 °C", "100 °C", "50 °C", "273 °C"], answer: "B", explanation: "Boiling water at standard atmospheric pressure is at 100 °C, so the solid reaches 100 °C before it is moved to the calorimeter." },
    { number: 15, kind: "Objective", prompt: "In the electrical method, the block is wrapped in lagging mainly to", options: ["make the block heavier", "make the block conduct electricity", "increase the current in the heater", "reduce heat lost to the surroundings"], answer: "D", explanation: "Lagging is an insulating material. It reduces the heat that escapes from the block, so that more of the energy supplied is gained by the block." },
    { number: 16, kind: "Theory", prompt: "Distinguish between heat capacity and specific heat capacity, giving the unit of each.", answer: "Heat capacity of a body is the heat needed to raise its whole temperature by 1 K. Its unit is J/K. Specific heat capacity is the heat needed to raise 1 kg of the substance by 1 K. Its unit is J/kg K." },
    { number: 17, kind: "Theory", prompt: "Describe how the specific heat capacity of a solid can be found by the mixture method.", answer: "Heat the solid in boiling water until it reaches 100 °C. Move it quickly into a calorimeter containing a known mass of water at a known starting temperature. Stir and record the highest steady temperature. Heat lost by the solid, equal to the mass of the solid × c × (100 − final temperature), equals the heat gained by the water, equal to the mass of the water × 4200 × (final temperature − starting temperature). Solve the equation for c." },
    { number: 18, kind: "Theory", prompt: "Water has a specific heat capacity of 4200 J/kg K and copper has 390 J/kg K. Explain why equal masses of water and copper, given the same heat, do not rise by the same temperature.", answer: "Temperature rise is ΔT = Q/(mc). For equal masses and equal heat, ΔT depends on c. Copper has the much smaller specific heat capacity, so it rises by a larger temperature. Its rise is about ten times the rise of the water, because 4200/390 is about 10.8." },
    { number: 19, kind: "Theory", prompt: "Calculate the heat needed to raise 0.5 kg of water from 25 °C to 45 °C, with c = 4200 J/kg K.", answer: "Q = mcΔT = 0.5 × 4200 × (45 − 25) = 0.5 × 4200 × 20 = 42 000 J, or 4.2 × 10⁴ J." },
    { number: 20, kind: "Theory", prompt: "State two sources of error in the electrical method for finding specific heat capacity, and explain how each can be reduced.", answer: "First, heat is lost from the block to the surroundings, so the energy supplied is larger than the heat gained by the block. This is reduced by lagging the block and keeping the experiment short. Second, the thermometer may not show the true temperature of the block. This is reduced by stirring and by reading the thermometer at its steady final temperature." },
  ] as PracticeQuestion[],
};
