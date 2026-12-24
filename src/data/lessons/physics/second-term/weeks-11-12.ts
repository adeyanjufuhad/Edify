import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const phy2Weeks1112: Lesson = {
  id: "ss1-second-physics-weeks-11-12",
  week: "Weeks 11–12",
  title: "Revision and examination: work, heat and electric charge",
  subtitle: "A revision guide to the second term's physics, followed by a mock examination in the usual objective and theory format.",
  source: "Written by Edify as revision for the SS1 Second Term Physics scheme of work. The revision notes and the mock examination are original.",
  objectives: [
    "Recall the formulae for work, power, energy and efficiency, and use them in calculations.",
    "Explain heat transfer by conduction, convection and radiation, and the uses of the vacuum flask.",
    "Calculate linear expansion and explain how expansion is allowed for in practice.",
    "Describe charging by friction, contact and induction, and calculate charge and charge density.",
    "Sit a mock examination in exam-style format and check your answers.",
  ],
  sections: [
    {
      heading: "1. Revision: work, energy and power",
      paragraphs: [
        "Work done W = Fd, in joules, when the force acts in the direction of motion. Power P = W ÷ t, in watts. Potential energy PE = mgh and kinetic energy KE = ½mv² (both in joules). Efficiency = (useful output ÷ input) × 100%. An efficiency is never greater than 100%, because some energy is always wasted, usually as heat.",
      ],
      points: [
        "Check the units: metres for distance, seconds for time, kilograms for mass.",
        "Use g = 10 m/s² unless the question gives another value.",
      ],
    },
    {
      heading: "2. Revision: heat energy",
      paragraphs: [
        "Conduction needs a solid, and works best in metals. Convection happens in fluids, where hot fluid rises and cold fluid sinks. Radiation needs no medium and can cross a vacuum. A vacuum flask uses a vacuum to stop conduction and convection, and silvered walls to reduce radiation. Thermometers work because liquids expand when heated. A bimetallic strip bends because its two metals expand by different amounts, and it is used in thermostats.",
      ],
    },
    {
      heading: "3. Revision: expansion",
      paragraphs: [
        "The linear expansion of a solid is ΔL = αL₀ΔT. Railway lines and bridges have gaps so that they can expand without buckling.",
      ],
    },
    {
      heading: "4. Revision: electric charge",
      paragraphs: [
        "Like charges repel and unlike charges attract. Charge by friction transfers electrons; a body that gains electrons is negative and one that loses electrons is positive. Charge is Q = ne, where e = 1.6 × 10⁻¹⁹ C. Contact gives the electroscope the same sign as the rod; induction gives the opposite sign. Charge density is σ = Q ÷ A, in C/m². Charge sits on the outer surface of a conductor, is greatest at sharp points, and a hollow metal conductor shields its inside from external charge.",
      ],
      points: [
        "Q = ne; e = 1.6 × 10⁻¹⁹ C.",
        "Contact: same sign as rod. Induction: opposite sign.",
        "σ = Q ÷ A; unit C/m².",
      ],
    },
    {
      heading: "5. Using the mock examination",
      paragraphs: [
        "Sit the examination under timed conditions. Write your answers before you read the answer key. Mark your work, then look again at any topic where you lost marks. The examination has 22 objective questions and 8 theory questions, in the same format as the questions in the topic weeks.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Efficiency is never greater than 100%.",
    "A vacuum flask uses a vacuum against conduction and convection, and silvered walls against radiation.",
    "A thermostat is often built from a bimetallic strip.",
    "Charge density is greatest at sharp points.",
    "A hollow metal conductor shields what is inside it from external charge.",
    "Contact charging gives the same sign; induction gives the opposite sign.",
  ],
  summary:
    "This revision covers work, power and energy, heat transfer and expansion, and electric charge. Use the formulae carefully, check units, and sit the mock examination under timed conditions before you read the answers.",
  quick: {
    intro: "Weeks 11–12 quick revision. Read this before the mock examination.",
    blocks: [
      {
        heading: "1. Energy",
        points: [
          "W = Fd; P = W ÷ t; PE = mgh; KE = ½mv².",
          "Efficiency = useful output ÷ input × 100%.",
        ],
        warning: "Efficiency can never be more than 100%.",
      },
      {
        heading: "2. Heat and expansion",
        points: [
          "Conduction: solids; convection: fluids; radiation: no medium needed.",
          "ΔL = αL₀ΔT.",
        ],
      },
      {
        heading: "3. Charge",
        points: [
          "Q = ne; e = 1.6 × 10⁻¹⁹ C.",
          "Contact: same sign. Induction: opposite sign.",
          "σ = Q ÷ A; C/m².",
        ],
      },
    ],
    likely: [
      { question: "What is the unit of work?", answer: "The joule (J)." },
      { question: "Which method of heat transfer needs no medium?", answer: "Radiation." },
      { question: "What is the charge density formula?", answer: "σ = Q ÷ A, in coulomb per square metre." },
      { question: "What sign does a body have after charging by induction with a positive rod?", answer: "Negative." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The SI unit of work is the", options: ["watt", "joule", "coulomb", "newton"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "The SI unit of power is the", options: ["joule", "watt", "newton", "coulomb"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "A force of 50 N moves an object 4 m in the direction of the force. The work done is", options: ["12.5 J", "46 J", "54 J", "200 J"], answer: "D" },
    { number: 4, kind: "Objective", prompt: "A machine does 200 J of work in 4 s. Its power is", options: ["0.02 W", "50 W", "204 W", "800 W"], answer: "B" },
    { number: 5, kind: "Objective", prompt: "A 6 kg object is raised through 3 m. Taking g = 10 m/s², its potential energy is", options: ["18 J", "60 J", "180 J", "1800 J"], answer: "C" },
    { number: 6, kind: "Objective", prompt: "A 2 kg object moves at 6 m/s. Its kinetic energy is", options: ["72 J", "36 J", "12 J", "6 J"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "A machine receives 400 J of energy and gives 100 J of useful output. Its efficiency is", options: ["400%", "75%", "25%", "4%"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Heat moves most easily through a solid by", options: ["convection", "conduction", "radiation", "evaporation"], answer: "B" },
    { number: 9, kind: "Objective", prompt: "Convection takes place in", options: ["a vacuum", "fluids", "solids", "nowhere"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "Radiation of heat", options: ["needs a solid", "needs no medium", "needs a medium", "needs water"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "A bimetallic strip is used in a", options: ["thermostat", "lens", "microphone", "battery"], answer: "A" },
    { number: 12, kind: "Objective", prompt: "The two fixed points of a thermometer are the", options: ["room and body temperature", "0 and 50 degrees only", "ice point and steam point", "freezing and boiling of mercury"], answer: "C" },
    { number: 13, kind: "Objective", prompt: "Evaporation of a liquid takes place", options: ["at any temperature", "only at its boiling point", "only at 100 °C", "only in a vacuum"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "The charge on one electron is", options: ["+1.6 × 10⁻¹⁹ C", "+9.1 × 10⁻³¹ C", "−1.6 × 10⁻¹⁸ C", "−1.6 × 10⁻¹⁹ C"], answer: "D" },
    { number: 15, kind: "Objective", prompt: "A body gains 1 × 10¹⁵ electrons. Its charge is", options: ["+1.6 × 10⁻⁴ C", "−1.6 × 10⁻⁴ C", "−1.6 × 10⁻¹⁹ C", "−1.0 × 10¹⁵ C"], answer: "B" },
    { number: 16, kind: "Objective", prompt: "Like charges", options: ["attract", "neutralise each other", "cancel each other", "repel"], answer: "D" },
    { number: 17, kind: "Objective", prompt: "To test whether a body is charged with a gold-leaf electroscope, the body is", options: ["rubbed on the cap", "brought near the cap without touching it", "heated on the cap", "placed inside the glass case"], answer: "B" },
    { number: 18, kind: "Objective", prompt: "The purpose of the earth wire of a lightning conductor is to", options: ["store charge", "carry charge safely into the earth", "produce heat", "make lightning stronger"], answer: "B" },
    { number: 19, kind: "Objective", prompt: "A capacitor is made of", options: ["two magnets", "a piece of wood", "two conductors separated by an insulator", "two wires touching"], answer: "C" },
    { number: 20, kind: "Objective", prompt: "The principle of conservation of charge states that", options: ["the total charge doubles", "the total charge is always zero", "the total charge is unchanged", "charge is created by rubbing"], answer: "C" },
    { number: 21, kind: "Objective", prompt: "The SI unit of charge density is", options: ["C/m", "C/s", "C/m²", "C/kg"], answer: "C" },
    { number: 22, kind: "Objective", prompt: "A hollow metal cage shields a person inside it because", options: ["the charge lies inside", "there is no charge inside, so it shields", "the inside is charged", "it produces magnetism"], answer: "B" },
    { number: 23, kind: "Theory", prompt: "A 60 kg man climbs a flight of stairs that rises 20 m in 30 s. Taking g = 10 m/s², calculate the work he does against gravity and his power output.", answer: "Work done = mgh = 60 × 10 × 20 = 12 000 J. Power = W ÷ t = 12 000 ÷ 30 = 400 W." },
    { number: 24, kind: "Theory", prompt: "A 0.5 kg stone is dropped from a height of 20 m. Ignoring air resistance and taking g = 10 m/s², calculate its speed when it reaches the ground.", answer: "Loss of PE = mgh = 0.5 × 10 × 20 = 100 J. This equals the gain in KE: ½ × 0.5 × v² = 100, so v² = 400 and v = 20 m/s." },
    { number: 25, kind: "Theory", prompt: "A machine has an input of 2000 J and a useful output of 1500 J. Calculate its efficiency and the energy wasted.", answer: "Efficiency = (1500 ÷ 2000) × 100% = 75%. Energy wasted = 2000 − 1500 = 500 J." },
    { number: 26, kind: "Theory", prompt: "Explain how heat from the flame of a kettle reaches the water inside it, naming the method of heat transfer used in each part of the process.", answer: "Heat from the flame passes through the metal base of the kettle by conduction, since metal is a good conductor. The heat then spreads through the water by convection: the warmed water rises and cooler water sinks to take its place. Some heat is also lost by radiation from the outside of the kettle." },
    { number: 27, kind: "Theory", prompt: "A steel rail is 25 m long. Its temperature rises by 40 K. If α = 1.2 × 10⁻⁵ /K, calculate the increase in its length, in millimetres.", answer: "ΔL = αL₀ΔT = 1.2 × 10⁻⁵ × 25 × 40 = 1.2 × 10⁻² m = 12 mm." },
    { number: 28, kind: "Theory", prompt: "A body has a deficit of 2.5 × 10¹⁴ electrons. Calculate its charge, giving its sign (e = 1.6 × 10⁻¹⁹ C).", answer: "Q = ne = 2.5 × 10¹⁴ × 1.6 × 10⁻¹⁹ = 4.0 × 10⁻⁵ C. A deficit of electrons means the body is positive: Q = +4.0 × 10⁻⁵ C." },
    { number: 29, kind: "Theory", prompt: "A charge of 6 × 10⁻⁶ C is spread evenly over a surface of area 3 × 10⁻² m². Calculate the charge density, with its unit.", answer: "σ = Q ÷ A = 6 × 10⁻⁶ ÷ 3 × 10⁻² = 2 × 10⁻⁴ C/m²." },
    { number: 30, kind: "Theory", prompt: "A 60 W lamp is switched on for 5 minutes. Calculate the energy it uses, in joules and in kilojoules.", answer: "Time = 5 × 60 = 300 s. Energy = P × t = 60 × 300 = 18 000 J = 18 kJ." },
  ] as PracticeQuestion[],
};
