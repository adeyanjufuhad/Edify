import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondPhysicsWeek3: Lesson = {
  id: "ss2-second-physics-week-3",
  week: "Week 03",
  title: "Evaporation, boiling and melting points",
  subtitle: "Explain evaporation and its factors, determine melting and boiling points by experiment, and investigate how impurities and pressure change them.",
  source: "Written by Edify for the SS2 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain evaporation with reference to everyday activities, including cooling by evaporation.",
    "Describe how to determine the melting point of a solid and the boiling point of a liquid.",
    "Investigate the effects of impurities and of pressure on melting and boiling points.",
    "Investigate the factors that affect the rate of evaporation.",
    "Distinguish between evaporation and boiling.",
  ],
  sections: [
    {
      heading: "1. Evaporation",
      paragraphs: [
        "Evaporation is the change of a liquid into vapour that takes place at the surface of the liquid, at any temperature. In a liquid, the molecules move about at different speeds. The faster molecules near the surface have enough energy to escape into the air. Because the fastest molecules leave, the average energy of the molecules left behind falls, and the liquid cools. This is cooling by evaporation.",
        "Many everyday activities depend on this. Wet clothes dry on a line. A person sweats and the sweat evaporates from the skin, which cools the body. Water kept in an earthen pot stays cool, because water seeps through the walls of the pot and evaporates from the outside surface.",
      ],
    },
    {
      heading: "2. Factors that affect evaporation",
      paragraphs: [
        "The rate of evaporation increases when the surface area of the liquid is larger. A wide, shallow dish of water dries faster than a tall, narrow jar holding the same amount. It also increases when the temperature of the liquid is higher, because more molecules have enough energy to escape.",
        "The rate falls when the air above the liquid already holds a lot of water vapour, which is when the humidity is high. Wind or a draught speeds evaporation, because it carries the vapour away from the surface. Some liquids evaporate faster than others. Ether and alcohol evaporate much more quickly than water at the same temperature.",
      ],
      points: [
        "Larger surface area: faster evaporation.",
        "Higher temperature: faster evaporation.",
        "Higher humidity or still air: slower evaporation.",
        "Wind or draught: faster evaporation.",
      ],
    },
    {
      heading: "3. Boiling and the boiling point",
      paragraphs: [
        "Boiling is the change of a liquid into vapour that takes place throughout the liquid, not only at its surface. Bubbles of vapour form inside the liquid and rise to the surface. Boiling takes place at a fixed temperature for a given pressure, called the boiling point. The boiling point is the temperature at which the vapour pressure of the liquid equals the external pressure on it, which is usually the atmospheric pressure.",
        "Pure water boils at 100 °C at standard atmospheric pressure. While the water is boiling, the temperature stays at 100 °C, even though heat is still being supplied. The heat is used to turn water into steam, not to raise the temperature.",
      ],
    },
    {
      heading: "4. Melting point and the heating curve",
      paragraphs: [
        "The melting point of a solid is the temperature at which it changes into a liquid. A pure solid melts at one fixed temperature for a given pressure. To find the melting point of a solid in the laboratory, the solid is placed in a test tube with a thermometer, and heated gently in a water bath. The temperature is recorded every 30 seconds, and the readings are plotted against time to give a heating curve.",
        "The heating curve of a pure solid has a flat part, where the temperature stays constant while the solid is melting. The melting point is read from this flat part. The boiling point of a liquid is found in a similar way: the thermometer bulb is placed in the vapour just above the boiling liquid, and boiling chips are added to make the boiling smooth.",
      ],
      diagram: "Draw a heating curve with time on the horizontal axis and temperature on the vertical axis. Show a rising line, a flat section labelled melting point, and a second rising line after the flat section.",
    },
    {
      heading: "5. Impurities and pressure",
      paragraphs: [
        "Adding an impurity to a liquid raises its boiling point. Salt dissolved in water gives a solution that boils above 100 °C at standard pressure. Adding an impurity to a solid lowers its melting point, and an impure solid melts over a range of temperatures rather than at one sharp temperature. Salt is used on icy roads in cold countries for this reason.",
        "Pressure also changes these points. Increasing the pressure raises the boiling point of a liquid. A pressure cooker works on this principle, since the high pressure inside it allows water to be heated well above 100 °C before it boils. At lower pressure, the boiling point falls. Water boils below 100 °C on high ground, where the atmospheric pressure is lower.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Evaporation happens at the surface at any temperature; boiling happens throughout the liquid at a fixed temperature for a given pressure.",
    "The boiling point is the temperature at which the vapour pressure equals the external pressure.",
    "Impurities raise the boiling point and lower the melting point of a substance.",
    "An impure solid melts over a range of temperatures, not at one sharp temperature.",
    "Increasing pressure raises the boiling point; a pressure cooker uses this to cook faster.",
    "The temperature stays constant while a pure solid melts or a pure liquid boils, even though heat is supplied.",
  ],
  summary:
    "Evaporation takes place from the surface of a liquid at any temperature, and it cools the liquid. It is faster with a larger surface area, a higher temperature, a draught, or a more volatile liquid, and slower in humid air. Boiling takes place throughout the liquid at the boiling point, where vapour pressure equals external pressure. Impurities raise boiling points and lower melting points, and higher pressure raises the boiling point.",
  quick: {
    intro: "Week 3 revision sheet. Evaporation, boiling, melting, impurities and pressure.",
    blocks: [
      {
        heading: "1. Evaporation",
        points: [
          "Surface only, at any temperature. It causes cooling.",
          "Faster with: larger surface area, higher temperature, wind, a volatile liquid.",
        ],
      },
      {
        heading: "2. Boiling and melting",
        points: [
          "Boiling: throughout the liquid, at a fixed temperature for a given pressure.",
          "Melting point of a pure solid is read from the flat part of the heating curve.",
        ],
        warning: "Temperature stays constant during melting and boiling, even though heat is supplied.",
      },
      {
        heading: "3. Impurities and pressure",
        points: [
          "Impurities raise the boiling point and lower the melting point.",
          "Higher pressure raises the boiling point. Lower pressure lowers it.",
        ],
      },
    ],
    likely: [
      { question: "Where does evaporation take place?", answer: "At the surface of the liquid, at any temperature." },
      { question: "Why does evaporation cool a liquid?", answer: "The fastest molecules escape, so the average energy of the remaining molecules falls." },
      { question: "What happens to the boiling point when salt is dissolved in water?", answer: "It rises above 100 °C at standard pressure." },
      { question: "How does an impure solid melt?", answer: "Over a range of temperatures, starting below the melting point of the pure solid." },
      { question: "Why does a pressure cooker cook faster?", answer: "The high pressure raises the boiling point of water above 100 °C." },
      { question: "Why does a wet cloth dry faster in wind?", answer: "The wind carries the water vapour away from the surface." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Evaporation takes place", options: ["from the surface of a liquid, at any temperature", "only at the boiling point of the liquid", "only when the liquid is stirred", "only when the container is heated"], answer: "A", explanation: "Evaporation takes place from the surface at any temperature. Boiling takes place throughout the liquid at a fixed temperature for a given pressure." },
    { number: 2, kind: "Objective", prompt: "Wet clothes dry faster on a windy day because the wind", options: ["increases the temperature of the clothes", "increases the atmospheric pressure", "removes the water vapour above the clothes", "makes the water heavier"], answer: "C", explanation: "Wind carries the water vapour away from the surface of the cloth, so the air above it does not become saturated and evaporation continues faster." },
    { number: 3, kind: "Objective", prompt: "Which factor does not affect the rate at which water evaporates from an open container?", options: ["the area of the water surface exposed to air", "the temperature of the water", "the humidity of the surrounding air", "the mass of the empty container"], answer: "D", explanation: "The rate of evaporation depends on the surface area, temperature, humidity and draught. The mass of the empty container has no effect." },
    { number: 4, kind: "Objective", prompt: "Cooling by evaporation happens because the fastest-moving molecules", options: ["escape from the surface, so the average energy of the rest falls", "sink to the bottom of the liquid, below the surface", "turn into ice on the surface", "are absorbed by the container walls"], answer: "A", explanation: "The molecules with the most energy escape from the surface. The molecules left behind have less energy on average, so the liquid cools." },
    { number: 5, kind: "Objective", prompt: "The boiling point of a liquid is the temperature at which its vapour pressure equals", options: ["zero", "the pressure of the container", "the atmospheric pressure", "twice the atmospheric pressure"], answer: "C", explanation: "Bubbles of vapour form throughout the liquid when its vapour pressure equals the external pressure, which is usually the atmospheric pressure." },
    { number: 6, kind: "Objective", prompt: "Pure water boils at 100 °C at standard atmospheric pressure. Salt is dissolved in the water. The boiling point of the salt solution is", options: ["lower than 100 °C", "the same as 100 °C", "exactly 0 °C", "higher than 100 °C"], answer: "D", explanation: "A dissolved impurity raises the boiling point of a liquid, so the salt solution boils above 100 °C at standard pressure." },
    { number: 7, kind: "Objective", prompt: "The melting point of a pure solid is the temperature at which it", options: ["changes into a liquid at a given pressure", "changes directly into a gas", "reaches its greatest density", "starts to evaporate at its surface"], answer: "A", explanation: "A pure solid melts at one fixed temperature for a given pressure. This is its melting point." },
    { number: 8, kind: "Objective", prompt: "An impure solid melts", options: ["at one sharp temperature, above the melting point of the pure solid", "only when it is placed in a freezer", "over a range of temperatures, below the pure solid’s melting point", "at exactly 100 °C"], answer: "C", explanation: "Impurities lower the melting point of a solid and make it melt over a range of temperatures." },
    { number: 9, kind: "Objective", prompt: "On the heating curve of a pure solid, the melting point is read from the", options: ["steep rising part of the graph, before any melting starts", "flat part of the graph, where the temperature stays constant", "point where the graph crosses the time axis", "highest point on the graph"], answer: "B", explanation: "While the solid melts, its temperature stays constant, so the melting point is the temperature of the flat part of the graph." },
    { number: 10, kind: "Objective", prompt: "A pressure cooker cooks food faster because the high pressure inside raises", options: ["the melting point of the food", "the boiling point of the water", "the freezing point of the water", "the specific heat capacity of the water"], answer: "B", explanation: "Higher pressure raises the boiling point of water, so the water and the food become hotter before the water boils." },
    { number: 11, kind: "Objective", prompt: "On a high mountain, water boils at a temperature", options: ["above 100 °C", "of exactly 100 °C everywhere, whatever the altitude", "of 0 °C", "below 100 °C, because the air pressure is lower"], answer: "D", explanation: "The boiling point falls when the external pressure falls. The air pressure is lower on high ground, so water boils below 100 °C there." },
    { number: 12, kind: "Objective", prompt: "In an experiment to find the boiling point of water, the thermometer bulb should be", options: ["placed in a bowl of ice", "pushed to the bottom of the flask", "placed in the vapour just above the liquid", "removed before heating starts"], answer: "C", explanation: "The bulb is placed in the vapour just above the boiling liquid, so it reads the temperature of the vapour that is in equilibrium with the boiling liquid." },
    { number: 13, kind: "Objective", prompt: "Boiling chips are added to a liquid before heating in order to", options: ["change the boiling point of the liquid", "lower the pressure above the liquid so that it boils sooner", "increase the rate of evaporation", "prevent sudden, violent boiling by giving bubbles a place to form"], answer: "D", explanation: "Boiling chips provide surfaces on which bubbles can form, so the liquid boils smoothly rather than suddenly and violently." },
    { number: 14, kind: "Objective", prompt: "Water evaporates faster from a wide, shallow dish than from a narrow, tall jar holding the same amount, because the wide dish has", options: ["a smaller surface area", "a greater surface area", "a higher pressure above the water", "a lower temperature"], answer: "B", explanation: "Evaporation takes place at the surface, so a larger surface area gives a faster rate of evaporation." },
    { number: 15, kind: "Objective", prompt: "The melting point of pure ice at standard atmospheric pressure is", options: ["0 °C", "−100 °C", "10 °C", "100 °C"], answer: "A", explanation: "Pure ice melts at 0 °C at standard atmospheric pressure." },
    { number: 16, kind: "Theory", prompt: "Explain, using the idea of molecules, why evaporation causes a liquid to cool.", answer: "The molecules in a liquid move at different speeds. The faster molecules near the surface have enough energy to escape as vapour. Because these fastest molecules leave, the average energy of the molecules left in the liquid is lower, so the temperature of the liquid falls." },
    { number: 17, kind: "Theory", prompt: "Describe how the melting point of a solid can be found using a heating curve.", answer: "Place the solid in a test tube with a thermometer and heat it gently in a water bath. Record the temperature every 30 seconds and plot temperature against time. The graph has a flat section where the temperature stays constant while the solid melts. The temperature of this flat section is the melting point." },
    { number: 18, kind: "Theory", prompt: "Explain why salt is spread on icy roads in cold countries, and state the effect of the salt on the melting point of the ice.", answer: "Salt is an impurity. When salt dissolves in the thin water on the ice, it lowers the melting point of the ice, so the ice melts at a temperature below 0 °C. This helps the ice melt even when the air is cold." },
    { number: 19, kind: "Theory", prompt: "Explain how an increase in pressure affects the boiling point of a liquid, and give one everyday use of this effect.", answer: "Increasing the pressure on a liquid raises its boiling point, because the vapour must reach a higher pressure before bubbles can form. A pressure cooker uses this effect. The high pressure inside allows the water to be heated above 100 °C, so food cooks faster." },
    { number: 20, kind: "Theory", prompt: "A liquid is found to boil at 98 °C in a laboratory where standard pressure is not reached. Pure water boils at 100 °C at standard atmospheric pressure. Suggest one reason why the boiling point recorded is 98 °C.", answer: "The atmospheric pressure in the laboratory may be lower than standard atmospheric pressure. A lower external pressure gives a lower boiling point. An error in the thermometer reading could also explain the difference." },
  ] as PracticeQuestion[],
};
