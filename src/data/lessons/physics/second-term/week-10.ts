import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const phy2Week10: Lesson = {
  id: "ss1-second-physics-week-10",
  week: "Week 10",
  title: "Overview of the term's work: energy, heat and electric charge",
  subtitle: "Bring together work, energy and power, heat transfer and expansion, and electric charge, with mixed practice across the term.",
  source: "Written by Edify for the SS1 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the formulae for work, power, potential energy, kinetic energy and efficiency.",
    "Describe the three ways heat is transferred and give an everyday example of each.",
    "Calculate linear expansion using ΔL = αL₀ΔT.",
    "Calculate the charge on a body from the number of electrons it has gained or lost.",
  ],
  sections: [
    {
      heading: "1. Work, energy and power",
      paragraphs: [
        "Work is done when a force moves an object through a distance in the direction of the force: W = Fd, measured in joules (J). Power is the rate of doing work: P = W ÷ t, measured in watts (W). Potential energy stored by an object raised to a height h is PE = mgh, and kinetic energy of a moving object is KE = ½mv². Efficiency is the useful energy output as a percentage of the energy input: efficiency = (useful output ÷ input) × 100%.",
      ],
      points: [
        "W = Fd (joule).",
        "P = W ÷ t (watt).",
        "PE = mgh; KE = ½mv².",
        "Efficiency = (useful output ÷ input) × 100%.",
      ],
    },
    {
      heading: "2. Heat transfer",
      paragraphs: [
        "Heat moves from a hotter place to a colder place by three methods. Conduction is the transfer of heat through a solid by particles passing energy to their neighbours, and it is best in metals. Convection is the transfer of heat through a fluid, by hot fluid rising and cold fluid sinking. Radiation is the transfer of heat by infrared waves, which needs no medium, so it is the only method that works through a vacuum.",
      ],
    },
    {
      heading: "3. Expansion",
      paragraphs: [
        "Most solids, liquids and gases expand when heated. The linear expansion of a solid is ΔL = αL₀ΔT, where α is the coefficient of linear expansion, L₀ is the original length, and ΔT is the rise in temperature. Railway lines and bridges are fitted with gaps to allow for this expansion.",
      ],
    },
    {
      heading: "4. Electric charge",
      paragraphs: [
        "Charging by friction transfers electrons. The total charge of a body is Q = ne, where n is the number of electrons gained or lost and e = 1.6 × 10⁻¹⁹ C. Electrons carry a negative charge, so a body that has lost electrons is positive. Charge is conserved, and like charges repel while unlike charges attract.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Work is measured in joules, and power is measured in watts.",
    "Efficiency is never more than 100%, because some energy is always wasted.",
    "Radiation is the only method of heat transfer that works through a vacuum.",
    "Convection happens in fluids, not in solids.",
    "A body that has lost electrons is positively charged.",
    "Railway lines have gaps so that they can expand in hot weather without buckling.",
  ],
  summary:
    "This term has covered work, energy and power, heat transfer and expansion, and electric charge. The main formulae are W = Fd, P = W ÷ t, PE = mgh, KE = ½mv², ΔL = αL₀ΔT and Q = ne. Heat moves by conduction, convection and radiation, and charge is conserved.",
  quick: {
    intro: "Week 10 summary of the term. Use it to check the main formulae before the examination.",
    blocks: [
      {
        heading: "1. Energy",
        points: [
          "W = Fd (J); P = W ÷ t (W).",
          "PE = mgh; KE = ½mv².",
        ],
        memory: "Efficiency = useful output ÷ input × 100%.",
      },
      {
        heading: "2. Heat and expansion",
        points: [
          "Conduction: solids. Convection: fluids. Radiation: any, including a vacuum.",
          "ΔL = αL₀ΔT.",
        ],
        warning: "Convection cannot happen in a solid.",
      },
      {
        heading: "3. Charge",
        points: [
          "Q = ne; e = 1.6 × 10⁻¹⁹ C.",
          "Charge is conserved; like charges repel.",
        ],
      },
    ],
    likely: [
      { question: "State the formula for power.", answer: "P = W ÷ t, measured in watts." },
      { question: "Which method of heat transfer works in a vacuum?", answer: "Radiation." },
      { question: "State the formula for linear expansion.", answer: "ΔL = αL₀ΔT." },
      { question: "What is the charge on a body that has lost 2 electrons?", answer: "Positive: Q = +2 × 1.6 × 10⁻¹⁹ C = +3.2 × 10⁻¹⁹ C." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A force of 20 N moves a box 5 m in the direction of the force. The work done is", options: ["4 J", "25 J", "100 J", "400 J"], answer: "C" },
    { number: 2, kind: "Objective", prompt: "A machine does 600 J of work in 20 s. Its power is", options: ["12 000 W", "30 W", "620 W", "0.033 W"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "A 2 kg object is raised to a height of 10 m. Taking g = 10 m/s², its potential energy is", options: ["20 J", "200 J", "2000 J", "0.2 J"], answer: "B" },
    { number: 4, kind: "Objective", prompt: "A 4 kg object moves at 5 m/s. Its kinetic energy is", options: ["10 J", "20 J", "50 J", "100 J"], answer: "C" },
    { number: 5, kind: "Objective", prompt: "A machine receives 600 J of energy and gives out 300 J as useful work. Its efficiency is", options: ["20%", "50%", "150%", "200%"], answer: "B" },
    { number: 6, kind: "Objective", prompt: "Heat reaches the Earth from the Sun through the vacuum of space by", options: ["conduction", "convection", "radiation", "evaporation"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "Hot air rises and cold air sinks in a room. This is an example of", options: ["conduction", "convection", "radiation", "insulation"], answer: "B" },
    { number: 8, kind: "Objective", prompt: "A metal rod of length 2 m is heated through 100 K. If α = 1.2 × 10⁻⁵ /K, the increase in length is", options: ["2.4 × 10⁻³ m", "2.4 × 10⁻⁵ m", "1.2 × 10⁻³ m", "2.4 m"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "A body has 2.0 × 10¹⁵ more electrons than protons. Its charge is", options: ["+3.2 × 10⁻⁴ C", "−3.2 × 10⁻⁴ C", "−1.25 × 10⁻³ C", "−8.0 × 10⁻³ C"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "The SI unit of power is the", options: ["joule", "newton", "watt", "coulomb"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "The leaves of a charged electroscope diverge because", options: ["they attract each other", "like charges repel", "they are heavy", "they carry no charge"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "A lightning conductor has a pointed top so that it can", options: ["look attractive", "leak charge gently away", "store charge", "make lightning stronger"], answer: "B" },
    { number: 13, kind: "Objective", prompt: "Which of these is the best conductor of heat?", options: ["wood", "air", "cork", "copper"], answer: "D" },
    { number: 14, kind: "Objective", prompt: "A liquid thermometer works because the liquid", options: ["changes colour when heated", "expands when heated", "contracts when heated", "becomes a gas when heated"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "A method of charging in which the charged body touches the electroscope is called", options: ["induction", "earthing", "contact", "rubbing"], answer: "C" },
    { number: 16, kind: "Theory", prompt: "A crane lifts a load of 500 kg through a height of 8 m in 10 s. Taking g = 10 m/s², calculate the work done and the power of the crane.", answer: "Work done = mgh = 500 × 10 × 8 = 40 000 J. Power = W ÷ t = 40 000 ÷ 10 = 4000 W (4 kW)." },
    { number: 17, kind: "Theory", prompt: "A 1.5 kg ball is dropped from rest from a height of 5 m. Ignoring air resistance and taking g = 10 m/s², calculate the speed of the ball just before it hits the ground.", answer: "The loss of potential energy is mgh = 1.5 × 10 × 5 = 75 J. This becomes kinetic energy: ½mv² = 75, so v² = 75 × 2 ÷ 1.5 = 100 and v = 10 m/s." },
    { number: 18, kind: "Theory", prompt: "Explain how a vacuum flask keeps a hot drink hot, by referring to the three methods of heat transfer.", answer: "The vacuum between the two walls stops heat transfer by conduction and convection, because there are no particles to carry the heat. The silvered surfaces reflect infrared radiation back into the flask, which reduces heat loss by radiation. The stopper reduces heat lost by convection from the top." },
    { number: 19, kind: "Theory", prompt: "A metal rod of length 1.5 m expands by 0.9 mm when its temperature rises by 50 K. Calculate the coefficient of linear expansion of the metal, α.", answer: "α = ΔL ÷ (L₀ΔT) = 0.9 × 10⁻³ ÷ (1.5 × 50) = 0.9 × 10⁻³ ÷ 75 = 1.2 × 10⁻⁵ /K." },
    { number: 20, kind: "Theory", prompt: "A body loses 4 × 10¹⁴ electrons. Calculate its charge, giving its sign (e = 1.6 × 10⁻¹⁹ C).", answer: "Q = ne = 4 × 10¹⁴ × 1.6 × 10⁻¹⁹ = 6.4 × 10⁻⁵ C. The body has lost electrons, so it is positive: Q = +6.4 × 10⁻⁵ C." },
  ] as PracticeQuestion[],
};
