import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const phy2Week1: Lesson = {
  id: "ss1-second-physics-week-1",
  week: "Week 01",
  title: "Work, energy and power (Part 1)",
  subtitle: "Define work, energy and power, learn their units, and calculate the work done by a force.",
  source: "Written by Edify for the SS1 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define work as the product of force and the displacement in the direction of the force.",
    "Define energy as the capacity to do work, and state that work and energy are measured in the same unit.",
    "Define power as the rate of doing work, and calculate it.",
    "State the SI units of work, energy and power, and their relationships.",
    "Calculate the work done when a body is lifted against gravity, using g = 10 m/s².",
  ],
  sections: [
    {
      heading: "1. What work means in physics",
      paragraphs: [
        "In everyday speech, work means any effort. In physics, work is done only when a force moves a body through a distance in the direction of the force. If you push a wall for an hour and it does not move, you have not done any work in the physics sense, however tired you feel.",
        "Work done = force × displacement in the direction of the force, or W = F × s. Displacement is the distance moved in the direction of the force. The SI unit of work is the joule (J), and 1 J is the work done when a force of 1 newton moves a body through 1 metre. So 1 J = 1 N m.",
        "Example: a girl pushes a box with a force of 50 N and moves it 4 m in the same direction. The work done is W = 50 × 4 = 200 J.",
      ],
    },
    {
      heading: "2. Work done against gravity",
      paragraphs: [
        "When a body is lifted vertically at a steady speed, the force needed is equal to its weight, W = mg. The work done is then mg × h, where h is the height lifted. Taking g = 10 m/s², a body of mass m kilograms lifted through h metres has work done 10mh joules.",
        "Example: a 20 kg block is lifted through 5 m. The force needed is 20 × 10 = 200 N, so the work done is 200 × 5 = 1000 J.",
      ],
    },
    {
      heading: "3. Energy",
      paragraphs: [
        "Energy is the capacity to do work. A body that has energy can do work. Energy has many forms, such as kinetic, potential, heat, light, sound and electrical energy. Energy is measured in joules, the same unit as work. When work is done, energy is transferred from one body or store to another. So the work done on a body is equal to the energy transferred to it.",
        "Example: a stone is thrown and does 30 J of work on a wall. The energy transferred to the wall is 30 J. Work and energy are interchangeable, but they are not the same thing: work describes the transfer, and energy is the amount that can be transferred.",
      ],
    },
    {
      heading: "4. Power",
      paragraphs: [
        "Power is the rate at which work is done, or the rate at which energy is transferred. Power = work done ÷ time taken, or P = W ÷ t. The SI unit of power is the watt (W), and 1 W is 1 joule of work done per second, so 1 W = 1 J/s.",
        "Example: a pump does 1000 J of work in 10 s. Its power is 1000 ÷ 10 = 100 W. A machine with a higher power does the same work in less time. Larger units are the kilowatt (1 kW = 1000 W) and the megawatt (1 MW = 1 000 000 W).",
      ],
      points: [
        "Work: W = F × s, in joules (J).",
        "Energy: measured in joules (J), the same as work.",
        "Power: P = W ÷ t, in watts (W); 1 W = 1 J/s.",
        "Lifting a body: W = mgh (g = 10 m/s²).",
      ],
    },
    {
      heading: "5. A method for solving problems",
      paragraphs: [
        "Write down what is given and what is wanted, with its unit. Check that the force and displacement are in the same direction. Convert units first: grams to kilograms, centimetres to metres, minutes to seconds. Choose the formula, substitute, calculate and write the unit with the answer. If a body is held still, or moves at right angles to the force, the work done by that force is zero.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Work is done only when there is movement in the direction of the force. Pushing a wall that does not move does no work.",
    "The unit of work is the joule, the same as the unit of energy. 1 J = 1 N m.",
    "Power is not the same as energy. Power is energy transferred per second.",
    "Convert grams to kilograms (divide by 1000) before using W = mgh.",
    "Work done against gravity depends only on the height lifted, not on the path taken.",
    "1 kW = 1000 W. 1 W = 1 J/s.",
  ],
  summary:
    "Work is force multiplied by the displacement in the direction of the force, measured in joules. Energy is the capacity to do work, and it is measured in the same unit. Work and energy are interchangeable because work done transfers energy. Power is the rate of doing work, P = W ÷ t, measured in watts; 1 W is 1 J per second. Lifting a body of mass m through a height h needs work mgh.",
  quick: {
    intro: "Week 1 revision sheet. Three definitions, three formulas, and the units.",
    blocks: [
      {
        heading: "1. Definitions and units",
        points: [
          "Work = force × displacement in the direction of the force. Unit: joule (J).",
          "Energy = capacity to do work. Unit: joule (J).",
          "Power = work ÷ time. Unit: watt (W) = J/s.",
        ],
      },
      {
        heading: "2. Lifting and examples",
        points: [
          "Lifting: W = mgh, g = 10 m/s².",
          "20 kg through 5 m: 1000 J.",
          "1000 J in 10 s: 100 W.",
        ],
        warning: "No movement in the direction of the force means no work.",
      },
    ],
    likely: [
      { question: "Define work.", answer: "Work is done when a force moves a body through a distance in the direction of the force; W = F × s." },
      { question: "State the SI unit of work.", answer: "The joule (J)." },
      { question: "Define power.", answer: "Power is the rate of doing work: P = W ÷ t." },
      { question: "What is the unit of power?", answer: "The watt (W), which is 1 J/s." },
      { question: "A force of 50 N moves a box 4 m in the direction of the force. Find the work done.", answer: "200 J." },
      { question: "Find the work done in lifting a 20 kg block through 5 m (g = 10 m/s²).", answer: "1000 J." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The SI unit of work is", options: ["newton", "watt", "joule", "kilogram"], answer: "C" },
    { number: 2, kind: "Objective", prompt: "The unit of power is", options: ["joule", "watt", "newton", "pascal"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "A force of 50 N pushes a box 4 m in the direction of the force. The work done is", options: ["12.5 J", "46 J", "200 J", "54 J"], answer: "C", explanation: "W = 50 × 4 = 200 J." },
    { number: 4, kind: "Objective", prompt: "Energy is defined as the", options: ["force applied to a body", "ability to do work", "speed of a moving body", "rate of stopping motion"], answer: "B" },
    { number: 5, kind: "Objective", prompt: "The work done in lifting a 20 kg block through 5 m (g = 10 m/s²) is", options: ["100 J", "200 J", "1000 J", "50 J"], answer: "C", explanation: "W = mgh = 20 × 10 × 5 = 1000 J." },
    { number: 6, kind: "Objective", prompt: "A pump does 1000 J of work in 10 s. Its power is", options: ["10 W", "100 W", "1000 W", "0.01 W"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "A person holds a heavy bag still. The work done by the person on the bag is", options: ["large", "zero", "equal to the weight of the bag", "twice the weight of the bag"], answer: "B" },
    { number: 8, kind: "Objective", prompt: "When 300 J of work is done on a body, the energy transferred to it is", options: ["30 J", "300 J", "3000 J", "0.3 J"], answer: "B" },
    { number: 9, kind: "Objective", prompt: "A force of 8 N moves a body 3 m in the direction of the force. The work done is", options: ["2.7 J", "11 J", "24 J", "0.375 J"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "A mass of 2 kg is raised through 3 m (g = 10 m/s²). The work done is", options: ["6 J", "20 J", "60 J", "600 J"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "The unit N m is equivalent to the", options: ["watt", "joule", "newton", "kelvin"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "A force of 30 N pulls a box 5 m in the same direction. The work done is", options: ["6 J", "35 J", "150 J", "1.5 J"], answer: "C" },
    { number: 13, kind: "Objective", prompt: "A machine of power 500 W runs for 60 s. The energy transferred is", options: ["30 000 J", "500 J", "8.33 J", "560 J"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Which of these is a scalar quantity?", options: ["work", "force", "velocity", "acceleration"], answer: "A" },
    { number: 15, kind: "Objective", prompt: "One watt is equal to", options: ["1 J × s", "1 J/s", "1 N/m", "1 kg m/s"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "Define work and power, and state the SI unit of each.", answer: "Work is done when a force moves a body through a distance in the direction of the force; it is W = F × s and its SI unit is the joule (J). Power is the rate of doing work, P = W ÷ t, and its SI unit is the watt (W), where 1 W = 1 J/s." },
    { number: 17, kind: "Theory", prompt: "A man lifts a 40 kg bag of cement vertically through 1.5 m at constant speed. Calculate the work done (g = 10 m/s²).", answer: "Force = weight = mg = 40 × 10 = 400 N. Work done = 400 × 1.5 = 600 J." },
    { number: 18, kind: "Theory", prompt: "A girl pushes a trolley with a constant force of 25 N along a level floor for 8 m, in the direction of the force. Calculate the work done.", answer: "W = F × s = 25 × 8 = 200 J." },
    { number: 19, kind: "Theory", prompt: "A pump does 12 000 J of work in 4 minutes. Calculate its power in watts.", answer: "Time = 4 × 60 = 240 s. Power = 12 000 ÷ 240 = 50 W." },
    { number: 20, kind: "Theory", prompt: "A person holds a heavy bag still for several minutes. Explain why no work is done on the bag by the person, even though the person feels tired.", answer: "Work needs a force and a displacement in the direction of the force. The bag does not move, so the displacement is zero and the work done is zero. The tiredness comes from energy used inside the muscles, which is not work on the bag." },
  ] as PracticeQuestion[],
};
