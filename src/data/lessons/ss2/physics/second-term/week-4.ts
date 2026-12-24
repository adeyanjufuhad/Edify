import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondPhysicsWeek4: Lesson = {
  id: "ss2-second-physics-week-4",
  week: "Week 04",
  title: "Latent heat of fusion and vaporisation",
  subtitle: "Explain latent heat, distinguish the changes of state, measure specific latent heats, and solve Q = mL problems.",
  source: "Written by Edify for the SS2 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the concept of latent heat.",
    "Distinguish between the specific latent heat of fusion and the specific latent heat of vaporisation.",
    "Differentiate between boiling, freezing, freezing point, solidification, vaporisation, sublimation and condensation.",
    "Describe how to determine the specific latent heats by the method of mixtures and by the electrical method.",
    "Describe the working principle of a refrigerator, an air conditioner and a pressure cooker.",
    "Solve problems on specific latent heat of fusion and of vaporisation.",
  ],
  sections: [
    {
      heading: "1. The idea of latent heat",
      paragraphs: [
        "When a substance changes state, heat is absorbed or released, but its temperature does not change during the change. This heat is called latent heat, from the Latin word for hidden. The heat supplied while the ice melts at 0 °C does not raise its temperature. It is used to separate the particles of the solid so that they can move freely as a liquid.",
        "The specific latent heat of a substance is the heat needed to change the state of 1 kg of it, with no change of temperature. Its unit is joules per kilogram, J/kg. Two values are used. The specific latent heat of fusion is for melting or freezing, and for ice it is 336 000 J/kg. The specific latent heat of vaporisation is for boiling or condensing, and for water at its boiling point it is 2.26 × 10⁶ J/kg.",
        "The heat for a change of state is found from Q = mL, where m is the mass in kilograms and L is the specific latent heat. Example: the heat needed to melt 2 kg of ice at 0 °C is 2 × 336 000 = 672 000 J, or 6.72 × 10⁵ J.",
      ],
    },
    {
      heading: "2. Words for changes of state",
      paragraphs: [
        "Melting, or fusion, is the change of a solid into a liquid. Freezing, or solidification, is the change of a liquid into a solid. The freezing point of a pure substance is the temperature at which it freezes, and it is the same as its melting point.",
        "Vaporisation is the change of a liquid into a gas. It includes evaporation, which happens at the surface at any temperature, and boiling, which happens throughout the liquid at the boiling point. Condensation is the change of a gas into a liquid. Sublimation is the change of a solid directly into a gas without passing through the liquid state. Solid carbon dioxide and solid iodine are examples of substances that sublime.",
        "Melting, boiling, evaporation and sublimation all absorb heat. Freezing and condensation release heat. This is why steam at 100 °C causes a worse burn than water at 100 °C of the same mass: the steam gives out its large latent heat of vaporisation as it condenses on the skin.",
      ],
    },
    {
      heading: "3. Measuring specific latent heat",
      paragraphs: [
        "In the method of mixtures for the latent heat of fusion, pieces of ice at 0 °C are dropped into warm water in a calorimeter. The ice must be dried with a cloth first, because any water on the surface would add heat and mass that are not accounted for. The ice melts and the melted water warms up. The heat lost by the warm water equals the heat used to melt the ice, plus the heat needed to warm the melted ice to the final temperature.",
        "Worked example: 0.05 kg of ice at 0 °C is put into 0.25 kg of water at 40 °C. The final temperature is 20 °C, and the calorimeter is ignored. The water loses 0.25 × 4200 × (40 − 20) = 21 000 J. The ice gains 0.05 × L for melting, plus 0.05 × 4200 × 20 = 4200 J for warming the melted ice from 0 °C to 20 °C. So 0.05 × L = 21 000 − 4200 = 16 800 J, and L = 336 000 J/kg.",
        "In the electrical method for the latent heat of vaporisation, water is boiled by an electric heater. The heater supplies energy E = VIt, or Pt, and the mass of water that boils off is measured. The specific latent heat is then L = E/m. Example: a 1000 W heater runs for 22.6 s and 0.01 kg of water boils off. The energy is 1000 × 22.6 = 22 600 J, so L = 22 600/0.01 = 2.26 × 10⁶ J/kg.",
      ],
      diagram: "Draw the method of mixtures set-up: a copper calorimeter containing warm water, a thermometer, a stirrer, and a beaker of dried ice cubes beside it. Label the masses and temperatures: 0.25 kg of water at 40 °C, 0.05 kg of ice at 0 °C.",
    },
    {
      heading: "4. Refrigerators, air conditioners and pressure cookers",
      paragraphs: [
        "A refrigerator uses a volatile liquid called the refrigerant, which circulates in pipes. Inside the food compartment, the refrigerant evaporates at low pressure. It absorbs latent heat from the food and the air in the compartment, which makes the compartment cold. A compressor then pushes the vapour into a condenser at the back of the refrigerator, where it condenses back into liquid. The latent heat it gives out is released into the room.",
        "An air conditioner works on the same principle. The refrigerant evaporates inside the room unit, absorbing heat from the room air, and condenses outside, where the heat is released.",
        "A pressure cooker is a sealed pot with a valve. As the water boils, the steam cannot escape, so the pressure inside rises. The higher pressure raises the boiling point of the water above 100 °C, so the food cooks faster. A safety valve releases steam if the pressure becomes too high.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Latent heat is absorbed or released during a change of state, with no change in temperature.",
    "The specific latent heat of fusion of ice is 336 000 J/kg; the specific latent heat of vaporisation of water is 2.26 × 10⁶ J/kg.",
    "Melting, boiling, evaporation and sublimation absorb heat. Freezing and condensation release heat.",
    "Sublimation is a change directly from solid to gas; condensation is a change from gas to liquid.",
    "The freezing point of a pure substance is the same as its melting point.",
    "In a refrigerator, the refrigerant evaporates in the food compartment and condenses at the back, where heat goes into the room.",
  ],
  summary:
    "Latent heat is the heat absorbed or released during a change of state at constant temperature, and it is found from Q = mL. The specific latent heat of fusion of ice is 336 000 J/kg, and that of vaporisation of water is 2.26 × 10⁶ J/kg. Melting, boiling and evaporation absorb heat, while freezing and condensation release it. Refrigerators and air conditioners use evaporation and condensation of a refrigerant, and pressure cookers use high pressure to raise the boiling point of water.",
  quick: {
    intro: "Week 4 revision sheet. Latent heat, the changes of state, the two experiments and the three devices.",
    blocks: [
      {
        heading: "1. Latent heat",
        points: [
          "Q = mL, with L in J/kg.",
          "Fusion of ice: 336 000 J/kg. Vaporisation of water: 2.26 × 10⁶ J/kg.",
        ],
        warning: "Temperature stays constant during a change of state.",
      },
      {
        heading: "2. Changes of state",
        points: [
          "Absorb heat: melting, boiling, evaporation, sublimation.",
          "Release heat: freezing, condensation.",
          "Sublimation: solid directly to gas.",
        ],
      },
      {
        heading: "3. Devices",
        points: [
          "Refrigerator: refrigerant evaporates inside, condenses outside.",
          "Pressure cooker: high pressure raises the boiling point of water.",
        ],
      },
    ],
    likely: [
      { question: "What is latent heat?", answer: "The heat absorbed or released during a change of state, with no change in temperature." },
      { question: "What is the specific latent heat of fusion of ice?", answer: "336 000 J/kg." },
      { question: "What is sublimation?", answer: "The change of a solid directly into a gas, without passing through the liquid state." },
      { question: "Does freezing absorb or release heat?", answer: "It releases heat." },
      { question: "Why does a refrigerator feel cold inside?", answer: "The refrigerant evaporates inside and absorbs latent heat from the food compartment." },
      { question: "Why does a pressure cooker cook food faster?", answer: "The high pressure raises the boiling point of water above 100 °C." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Latent heat is the heat", options: ["that raises the temperature of a substance by 1 K for each joule", "that flows from a cold body to a hot body", "absorbed or released during a change of state, with no change in temperature", "stored in a battery"], answer: "C", explanation: "Latent heat is absorbed or released during a change of state, while the temperature stays constant." },
    { number: 2, kind: "Objective", prompt: "The specific latent heat of fusion of ice is 336 000 J/kg. The heat needed to melt 2 kg of ice at 0 °C is", options: ["672 000 J", "168 000 J", "336 000 J", "2 260 000 J"], answer: "A", explanation: "Q = mL = 2 × 336 000 = 672 000 J." },
    { number: 3, kind: "Objective", prompt: "The specific latent heat of vaporisation of water is 2.26 × 10⁶ J/kg. The heat needed to change 0.5 kg of water at 100 °C into steam at 100 °C is", options: ["4.52 × 10⁶ J", "1.13 × 10⁶ J", "2.26 × 10⁵ J", "2.26 × 10⁶ J"], answer: "B", explanation: "Q = mL = 0.5 × 2.26 × 10⁶ = 1.13 × 10⁶ J." },
    { number: 4, kind: "Objective", prompt: "The change of a solid directly into a gas, without passing through the liquid state, is called", options: ["solidification", "condensation", "sublimation", "evaporation"], answer: "C", explanation: "Sublimation is the change of a solid directly into a gas. Solid carbon dioxide, known as dry ice, sublimes at ordinary pressure." },
    { number: 5, kind: "Objective", prompt: "The change of a gas into a liquid is called", options: ["sublimation", "condensation", "vaporisation", "fusion"], answer: "B", explanation: "Condensation is the change of a gas into a liquid, and it releases latent heat." },
    { number: 6, kind: "Objective", prompt: "The freezing point of a pure substance is", options: ["always equal to 0 °C", "the same temperature as its melting point", "the temperature at which a gas condenses", "the temperature at which a solid sublimes"], answer: "B", explanation: "For a pure substance, the temperature at which it freezes is the same as the temperature at which it melts." },
    { number: 7, kind: "Objective", prompt: "Solidification is the change of", options: ["a liquid into a solid", "a solid into a liquid", "a solid into a gas", "a gas into a solid"], answer: "A", explanation: "Solidification is the change of a liquid into a solid. It is the same process as freezing." },
    { number: 8, kind: "Objective", prompt: "Which change of state releases latent heat to the surroundings?", options: ["melting", "boiling", "evaporation", "freezing"], answer: "D", explanation: "Freezing releases latent heat. Melting, boiling and evaporation all absorb heat." },
    { number: 9, kind: "Objective", prompt: "In a refrigerator, heat is removed from the food compartment because the refrigerant", options: ["condenses inside the food compartment", "freezes inside the food compartment", "evaporates inside the food compartment, absorbing latent heat", "is cooled by the air outside the refrigerator cabinet"], answer: "C", explanation: "The refrigerant evaporates in the food compartment and absorbs latent heat from it, which makes the compartment cold." },
    { number: 10, kind: "Objective", prompt: "In an electrical method, a 1000 W heater runs for 22.6 s and 0.01 kg of water boils off. The specific latent heat of vaporisation is", options: ["2.26 × 10⁶ J/kg", "2.26 × 10⁴ J/kg", "2.26 × 10⁵ J/kg", "2.26 × 10⁷ J/kg"], answer: "A", explanation: "The energy supplied is 1000 × 22.6 = 22 600 J. L = E/m = 22 600/0.01 = 2.26 × 10⁶ J/kg." },
    { number: 11, kind: "Objective", prompt: "The specific latent heat of vaporisation of water is 2.26 × 10⁶ J/kg. The heat released when 0.2 kg of steam at 100 °C condenses to water at 100 °C is", options: ["4.52 × 10⁶ J", "1.13 × 10⁷ J", "2.26 × 10⁵ J", "4.52 × 10⁵ J"], answer: "D", explanation: "Q = mL = 0.2 × 2.26 × 10⁶ = 4.52 × 10⁵ J. Condensation releases this heat." },
    { number: 12, kind: "Objective", prompt: "In the method of mixtures for the latent heat of fusion, the ice must be dried because", options: ["wet ice has a lower melting point than dry ice", "wet ice is heavier than dry ice", "surface water on the ice adds heat and mass that are not accounted for", "wet ice is a different substance from ordinary dry ice"], answer: "C", explanation: "Any surface water would add mass and heat to the calculation that the experiment does not measure, so the result would be wrong." },
    { number: 13, kind: "Objective", prompt: "The specific latent heat of vaporisation of a liquid is the heat needed to", options: ["change 1 kg of the liquid into vapour at its boiling point, with no change in temperature", "raise 1 kg of the liquid by 1 K", "raise the temperature of 1 kg of vapour by 1 K, with no change of state", "change 1 m³ of the liquid into vapour"], answer: "A", explanation: "Specific latent heat of vaporisation is per kilogram, and it is used at the boiling point, with no change in temperature." },
    { number: 14, kind: "Objective", prompt: "A pressure cooker cooks food faster because", options: ["it uses less energy than an open pot", "steam lowers the specific heat capacity of the water", "the lid stops heat escaping, so latent heat is saved", "the high pressure raises the boiling point of the water above 100 °C"], answer: "D", explanation: "The high pressure inside the cooker raises the boiling point of water, so the water and food become hotter before boiling." },
    { number: 15, kind: "Objective", prompt: "In a refrigerator, heat is released into the room from the", options: ["condenser at the back of the refrigerator", "food compartment, where the cold air is produced", "freezer door", "inside of the cabinet"], answer: "A", explanation: "The refrigerant condenses in the condenser at the back, and the latent heat it gives out is released into the room." },
    { number: 16, kind: "Theory", prompt: "Explain why the temperature of ice stays at 0 °C while it is melting, even though heat is supplied.", answer: "The heat supplied is used to separate the particles of the solid so that they can move freely as a liquid. This is the latent heat of fusion. It increases the energy of the particles without increasing their average kinetic energy, so the temperature does not rise until all the ice has melted." },
    { number: 17, kind: "Theory", prompt: "Describe how the specific latent heat of fusion of ice can be found by the method of mixtures.", answer: "Drop dried pieces of ice at 0 °C into a known mass of warm water in a calorimeter. Stir, and record the final steady temperature. Heat lost by the water equals the mass of the water × 4200 × (starting temperature − final temperature). This heat is used to melt the ice, which gives mass of ice × L, and to warm the melted ice from 0 °C to the final temperature, which gives mass of ice × 4200 × final temperature. Solve for L." },
    { number: 18, kind: "Theory", prompt: "Explain how a refrigerator removes heat from its food compartment and releases it into the room.", answer: "A refrigerant circulates in pipes. In the food compartment it evaporates at low pressure and absorbs latent heat from the food. A compressor pushes the vapour to a condenser at the back, where it condenses to liquid and releases latent heat into the room." },
    { number: 19, kind: "Theory", prompt: "Calculate the total heat needed to melt 2 kg of ice at 0 °C and then warm the water to 20 °C. Use L = 336 000 J/kg for ice and c = 4200 J/kg K for water.", answer: "Heat to melt: Q = 2 × 336 000 = 672 000 J. Heat to warm the water: Q = 2 × 4200 × (20 − 0) = 168 000 J. Total heat = 672 000 + 168 000 = 840 000 J, or 8.4 × 10⁵ J." },
    { number: 20, kind: "Theory", prompt: "Define the specific latent heat of vaporisation. Explain why steam at 100 °C causes a more severe burn than water at 100 °C of the same mass.", answer: "The specific latent heat of vaporisation is the heat needed to change 1 kg of a liquid into vapour at its boiling point, with no change in temperature. Steam at 100 °C releases its large latent heat as it condenses on the skin, in addition to the heat of the water that forms, so it causes a more severe burn." },
  ] as PracticeQuestion[],
};
