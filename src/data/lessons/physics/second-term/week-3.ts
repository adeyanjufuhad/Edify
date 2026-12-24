import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const phy2Week3: Lesson = {
  id: "ss1-second-physics-week-3",
  week: "Week 03",
  title: "Work, energy and power (Part 3): power and worked problems",
  subtitle: "Calculate power from work and time, and from force and speed, and solve problems with machines, motors and engines.",
  source: "Written by Edify for the SS1 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Calculate power as work done divided by time, and convert between watts, kilowatts and joules.",
    "Calculate power from a constant force and a constant speed, using P = Fv.",
    "Compare the powers of two machines that do different amounts of work in different times.",
    "Explain why a more powerful machine does work faster but not necessarily more work.",
    "Solve multi-step problems involving work, energy and power.",
  ],
  sections: [
    {
      heading: "1. Power revisited",
      paragraphs: [
        "Power is the rate of doing work: P = W ÷ t, where W is in joules and t is in seconds. The power is in watts. A machine that does 6000 J of work in 30 s has a power of 6000 ÷ 30 = 200 W. The same work in 60 s would give 100 W: the longer the time, the lower the power.",
        "Power is a scalar quantity: it has size but no direction. It is also the rate at which energy is transferred, so the energy transferred is power multiplied by time, E = Pt.",
      ],
    },
    {
      heading: "2. Power from force and speed",
      paragraphs: [
        "If a constant force F moves a body at a constant speed v in the direction of the force, the work done in time t is W = F × vt. Dividing by t gives P = Fv. This is the formula to use when a force and a steady speed are given. Example: an engine pulls a car with a force of 2000 N at a speed of 20 m/s. Its power is 2000 × 20 = 40 000 W, which is 40 kW.",
        "Example: a man pushes a cart with a steady force of 60 N and walks at 3 m/s. His power is 60 × 3 = 180 W.",
      ],
    },
    {
      heading: "3. Units of power and energy",
      paragraphs: [
        "1 kW = 1000 W, and 1 kJ = 1000 J. To find the energy used by a 100 W bulb in 10 hours, convert the time to seconds: 10 h = 36 000 s, so E = 100 × 36 000 = 3 600 000 J, which is 3600 kJ. Energy bills are often given in kilowatt-hours, where 1 kWh is the energy used by a 1 kW appliance in one hour.",
      ],
    },
    {
      heading: "4. Comparing machines",
      paragraphs: [
        "Compare two machines by their powers, not by the work they do alone. Machine A does 400 J in 4 s, so its power is 100 W. Machine B does 300 J in 2 s, so its power is 150 W. Machine B is more powerful, even though it does less work, because it does the work in less time.",
        "A more powerful machine does work faster. It does not always do more work: that depends on how long it runs.",
      ],
    },
    {
      heading: "5. Solving problems",
      paragraphs: [
        "Write down the given quantities and the unknown, with their units. Decide whether you need work and time (P = W ÷ t) or force and speed (P = Fv). Calculate the work first if the question asks for both. Check that the answer has the unit watt, or kilowatt if it is large.",
      ],
      points: [
        "Power: P = W ÷ t (W = work in J; t = time in s).",
        "Power with a steady speed: P = Fv.",
        "Energy: E = Pt.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Power is the rate of doing work: work divided by time. A bigger power means more work per second.",
    "Convert hours to seconds before dividing by time in P = W ÷ t.",
    "A small power working for a long time can transfer a large amount of energy.",
    "P = Fv works when the force and velocity are in the same direction and the speed is steady.",
    "1 kW = 1000 W. Convert kilowatts to watts before calculating energy in joules.",
    "A machine with more power does work faster, but not necessarily more work.",
  ],
  summary:
    "Power is the rate of doing work, P = W ÷ t, measured in watts. For a constant force moving a body at a steady speed, P = Fv. The energy transferred is E = Pt. Powers are compared by dividing work by time, not by comparing the work alone. Convert units first: kilowatts to watts, kilojoules to joules and hours to seconds.",
  quick: {
    intro: "Week 3 revision sheet. Three power formulas and the unit conversions.",
    blocks: [
      {
        heading: "1. Formulas",
        points: [
          "P = W ÷ t.",
          "P = Fv (steady speed, force in the direction of motion).",
          "E = Pt.",
        ],
      },
      {
        heading: "2. Examples",
        points: [
          "6000 J in 30 s: 200 W.",
          "2000 N at 20 m/s: 40 000 W = 40 kW.",
          "100 W for 10 h: 3600 kJ.",
        ],
      },
      {
        heading: "3. Conversions",
        points: [
          "1 kW = 1000 W; 1 kJ = 1000 J; 1 h = 3600 s.",
        ],
        warning: "A more powerful machine is faster, not necessarily larger in total work.",
      },
    ],
    likely: [
      { question: "Write the formula for power.", answer: "P = W ÷ t." },
      { question: "Find the power when a steady force of 2000 N moves a car at 20 m/s.", answer: "40 000 W, or 40 kW." },
      { question: "How many joules are equal to 3 kJ?", answer: "3000 J." },
      { question: "Find the energy used by a 100 W bulb in 10 hours.", answer: "3 600 000 J, or 3600 kJ." },
      { question: "Machine A does 400 J in 4 s and machine B does 300 J in 2 s. Which is more powerful?", answer: "Machine B (150 W, against 100 W for A)." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Power is calculated as", options: ["W × t", "t ÷ W", "W ÷ t", "F × t"], answer: "C" },
    { number: 2, kind: "Objective", prompt: "A steady force of 2000 N moves a car at 20 m/s in the direction of the force. The power is", options: ["100 W", "400 W", "4000 W", "40 000 W"], answer: "D" },
    { number: 3, kind: "Objective", prompt: "A machine does 6000 J of work in 30 s. Its power is", options: ["200 W", "180 W", "20 W", "5 W"], answer: "A" },
    { number: 4, kind: "Objective", prompt: "One kilowatt is equal to", options: ["1000 W", "100 W", "10 W", "0.001 W"], answer: "A" },
    { number: 5, kind: "Objective", prompt: "One kilojoule is equal to", options: ["0.001 J", "10 J", "100 J", "1000 J"], answer: "D" },
    { number: 6, kind: "Objective", prompt: "The energy used by a 100 W bulb in 10 hours is", options: ["1000 J", "1000 kJ", "3600 kJ", "36 kJ"], answer: "C", explanation: "10 h = 36 000 s; E = 100 × 36 000 = 3 600 000 J = 3600 kJ." },
    { number: 7, kind: "Objective", prompt: "A motor lifts a 500 N load through 10 m in 20 s. Its power is", options: ["2500 W", "500 W", "250 W", "25 W"], answer: "C", explanation: "Work = 500 × 10 = 5000 J; P = 5000 ÷ 20 = 250 W." },
    { number: 8, kind: "Objective", prompt: "Power is", options: ["a scalar", "a vector", "a force", "a unit"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "A machine that does work at a rate of 50 J/s has a power of", options: ["500 W", "50 W", "5 W", "0.02 W"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "A 60 W lamp runs for 5 minutes. The energy transferred is", options: ["18 000 J", "3600 J", "300 J", "12 J"], answer: "A", explanation: "Time = 300 s; E = 60 × 300 = 18 000 J." },
    { number: 11, kind: "Objective", prompt: "Machine A does 400 J in 4 s and machine B does 300 J in 2 s. The more powerful machine is", options: ["B", "A", "they are equal", "it cannot be decided"], answer: "A" },
    { number: 12, kind: "Objective", prompt: "The power needed to lift a load of 100 N at a steady speed of 0.5 m/s is", options: ["200 W", "100 W", "50 W", "0.5 W"], answer: "C" },
    { number: 13, kind: "Objective", prompt: "A 400 W machine works for 10 s. The work done is", options: ["40 000 J", "4000 J", "400 J", "40 J"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "A sledge is pulled with a force of 60 N at a steady speed of 3 m/s. The power is", options: ["18 W", "20 W", "63 W", "180 W"], answer: "D" },
    { number: 15, kind: "Objective", prompt: "Power is the rate at which", options: ["energy is stored", "force is applied", "work is done", "distance is covered"], answer: "C" },
    { number: 16, kind: "Theory", prompt: "A crane lifts a load of 2000 N through 15 m in 30 s. Calculate the work done and the power of the crane.", answer: "Work done = 2000 × 15 = 30 000 J. Power = 30 000 ÷ 30 = 1000 W, or 1 kW." },
    { number: 17, kind: "Theory", prompt: "An engine exerts a steady force of 1500 N to move a car at a constant speed of 25 m/s. Calculate the power of the engine in kilowatts.", answer: "P = Fv = 1500 × 25 = 37 500 W = 37.5 kW." },
    { number: 18, kind: "Theory", prompt: "A boy of mass 40 kg climbs vertically 6 m up a flight of stairs in 12 s (g = 10 m/s²). Calculate the work done against gravity and his power.", answer: "Work done = mgh = 40 × 10 × 6 = 2400 J. Power = 2400 ÷ 12 = 200 W." },
    { number: 19, kind: "Theory", prompt: "Motor X does 4800 J of work in 6 minutes and motor Y does 3600 J of work in 4 minutes. Calculate the power of each and say which is more powerful.", answer: "Motor X: time = 360 s, P = 4800 ÷ 360 = 13.3 W (to 1 d.p.). Motor Y: time = 240 s, P = 3600 ÷ 240 = 15 W. Motor Y is more powerful." },
    { number: 20, kind: "Theory", prompt: "Explain why a more powerful engine does not always do more work than a less powerful one.", answer: "Power measures how fast work is done, not how much work is done. The total work depends on both the power and the time for which the engine works: W = Pt. A less powerful engine that works for longer can do more work in total than a more powerful engine that works for a shorter time." },
  ] as PracticeQuestion[],
};
