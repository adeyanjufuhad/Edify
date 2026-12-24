import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondPhysicsWeek5: Lesson = {
  id: "ss2-second-physics-week-5",
  week: "Week 05",
  title: "Vapour pressure, humidity and dew point",
  subtitle: "Explain saturated and unsaturated vapour pressure, compare boiling with evaporation, and solve relative humidity problems.",
  source: "Written by Edify for the SS2 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Analyse the term vapour pressure, with reference to saturated and unsaturated vapour pressure.",
    "Distinguish between melting and boiling points.",
    "Compare boiling and evaporation, with emphasis on their similarities and differences.",
    "Distinguish between humidity, relative humidity, dew and dew point, cloud and rain, and mist and fog.",
    "Investigate the effects of humidity on personal comfort, and solve simple questions on relative humidity.",
  ],
  sections: [
    {
      heading: "1. Vapour pressure",
      paragraphs: [
        "When a liquid is put in a closed space, some of its molecules escape from the surface and form vapour. The vapour exerts a pressure, called the vapour pressure. As more molecules escape, some vapour molecules strike the liquid surface and return to it. When the rate of escape equals the rate of return, the vapour is said to be saturated, and the liquid and its vapour are in equilibrium. The pressure of the saturated vapour is the saturated vapour pressure.",
        "If the vapour is not in equilibrium with its liquid, it is unsaturated. An unsaturated vapour pressure is lower than the saturated vapour pressure at that temperature, and more liquid will evaporate until saturation is reached. The saturated vapour pressure depends only on the temperature of the liquid. It rises as the temperature rises, and it does not depend on the volume of the container or on how much liquid is present, provided some liquid remains.",
        "A simple demonstration uses a barometer. When a few drops of water are put into the vacuum above the mercury in the tube, the mercury column falls. The water vapour produced exerts a pressure on the mercury, and the fall in the column shows the saturated vapour pressure of water at that temperature.",
      ],
      diagram: "Draw a closed flask with a little liquid at the bottom and vapour above it. Show arrows for molecules leaving the liquid and returning to it, with the two rates equal, and label the vapour saturated.",
    },
    {
      heading: "2. Boiling and vapour pressure",
      paragraphs: [
        "A liquid boils when its saturated vapour pressure equals the external pressure on it. A liquid with a higher saturated vapour pressure at a given temperature reaches the external pressure sooner, so it boils at a lower temperature. Ether has a much higher vapour pressure than water at room temperature, so it boils at a much lower temperature than water does.",
        "The vapour pressure of a liquid rises with temperature. Water boils at 100 °C at standard atmospheric pressure, because at that temperature its saturated vapour pressure is equal to the standard atmospheric pressure.",
      ],
    },
    {
      heading: "3. Boiling and evaporation compared",
      paragraphs: [
        "Boiling and evaporation are both forms of vaporisation. They have some things in common. Both change a liquid into vapour, both take in latent heat from the surroundings, and both cool the liquid that is left, if no heat is supplied to it.",
        "They differ in several ways. Evaporation takes place only at the surface of the liquid, at any temperature, and it is slow. Boiling takes place throughout the liquid, in bubbles, and only at the boiling point for the pressure present. Boiling is much faster, and the temperature of the boiling liquid stays constant while heat is supplied.",
      ],
    },
    {
      heading: "4. Melting point and boiling point",
      paragraphs: [
        "Melting is the change of a solid into a liquid. Boiling is the change of a liquid into a vapour. For a pure substance, both happen at a fixed temperature, and the temperature does not change while the change of state is taking place.",
        "The melting point depends on the forces holding the particles of the solid together, and is affected only slightly by the external pressure. The boiling point depends strongly on the external pressure. Water melts at 0 °C and boils at 100 °C at standard atmospheric pressure.",
      ],
    },
    {
      heading: "5. Humidity, relative humidity and dew point",
      paragraphs: [
        "Humidity is the amount of water vapour in the air. Relative humidity compares the amount of vapour in the air with the amount needed to saturate the air at the same temperature. It is found from RH = (actual vapour pressure / saturated vapour pressure at the same temperature) × 100%, or from the masses of vapour per cubic metre in the same way.",
        "Worked example: the air in a room at 20 °C contains 6 g of water vapour per m³. At 20 °C, saturated air holds 17 g/m³. RH = 6/17 × 100 = 35.3%. The air is not saturated, so it is able to take in more water vapour.",
        "The dew point is the temperature to which air must be cooled, at constant pressure, for it to become saturated. Dew is the layer of water droplets that forms on cool surfaces, such as grass, when the air next to them cools to its dew point. Dew is the water, and the dew point is the temperature at which it forms.",
        "A cloud is a mass of tiny water droplets suspended in the air. It forms when moist air rises, cools and reaches its dew point. Rain falls when the droplets join together and become too heavy to stay up. Mist and fog are both clouds near the ground. Fog is thick and reduces visibility a great deal, while mist is thinner and reduces it less.",
      ],
    },
    {
      heading: "6. Humidity and personal comfort",
      paragraphs: [
        "When the relative humidity is high, the air is already holding a lot of water vapour, so sweat evaporates from the skin slowly. Because evaporation cools the body, less cooling takes place, and the person feels hot and sticky. A hot, dry day feels more comfortable at the same temperature, because sweat evaporates quickly and cools the skin.",
        "This is why a hot, humid afternoon can feel much hotter than a dry afternoon with the same thermometer reading. Wearing light, loose clothing helps on either kind of day, because it lets sweat escape from the skin and evaporate.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The saturated vapour pressure of a liquid depends on temperature only, not on the volume of the container.",
    "Relative humidity = actual vapour pressure ÷ saturated vapour pressure at the same temperature × 100%.",
    "Cooling air raises its relative humidity without adding any water vapour to it.",
    "The dew point is a temperature; dew is the water that forms on surfaces.",
    "Fog is a cloud at ground level and reduces visibility more than mist does.",
    "High humidity slows the evaporation of sweat, so the body cools less and feels hotter.",
  ],
  summary:
    "The vapour pressure of a liquid is the pressure of its vapour; when the vapour is in equilibrium with its liquid it is saturated, and its pressure depends only on temperature. A liquid boils when its saturated vapour pressure equals the external pressure, while evaporation happens at the surface at any temperature. Relative humidity compares the vapour present with the amount needed for saturation at the same temperature. Dew point, clouds, fog and comfort all depend on how close the air is to saturation.",
  quick: {
    intro: "Week 5 revision sheet. Vapour pressure, boiling against evaporation, humidity and dew point.",
    blocks: [
      {
        heading: "1. Vapour pressure",
        points: [
          "Saturated vapour: in equilibrium with its own liquid in a closed space.",
          "Saturated vapour pressure depends on temperature only.",
        ],
      },
      {
        heading: "2. Boiling and evaporation",
        points: [
          "Boiling: throughout the liquid, at a fixed temperature for a given pressure.",
          "Evaporation: at the surface, at any temperature.",
        ],
        warning: "A liquid boils when its saturated vapour pressure equals the external pressure.",
      },
      {
        heading: "3. Humidity",
        points: [
          "RH = actual vapour pressure ÷ saturated vapour pressure × 100%.",
          "Dew point: the temperature at which air becomes saturated on cooling.",
          "Fog is a cloud at ground level.",
        ],
      },
    ],
    likely: [
      { question: "What is saturated vapour?", answer: "Vapour in equilibrium with its own liquid in a closed space." },
      { question: "What does saturated vapour pressure depend on?", answer: "Temperature only." },
      { question: "What is relative humidity?", answer: "The actual vapour pressure divided by the saturated vapour pressure at the same temperature, multiplied by 100%." },
      { question: "What is the dew point?", answer: "The temperature to which air must be cooled to become saturated, at constant pressure." },
      { question: "Why does humid air feel hot?", answer: "High humidity slows the evaporation of sweat, so the body cools less." },
      { question: "What is the difference between boiling and evaporation?", answer: "Boiling takes place throughout the liquid at a fixed temperature; evaporation takes place at the surface at any temperature." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Vapour pressure is the pressure exerted by", options: ["the liquid on the walls of its container", "the vapour above a liquid", "the air molecules only", "the solid below the liquid"], answer: "B", explanation: "The vapour above a liquid exerts a pressure called the vapour pressure. The liquid itself does not exert vapour pressure." },
    { number: 2, kind: "Objective", prompt: "Saturated vapour is vapour that is", options: ["completely free of air", "in equilibrium with its own liquid in a closed space", "at a temperature of 0 °C", "being condensed into droplets on a cold surface, as dew"], answer: "B", explanation: "In a saturated vapour, the rate at which molecules leave the liquid equals the rate at which they return, so the liquid and vapour are in equilibrium." },
    { number: 3, kind: "Objective", prompt: "The saturated vapour pressure of a liquid depends mainly on its", options: ["mass", "volume of the container", "temperature", "shape of the container"], answer: "C", explanation: "The saturated vapour pressure rises with temperature. It does not depend on the mass or the shape of the container." },
    { number: 4, kind: "Objective", prompt: "A liquid with a higher saturated vapour pressure at a given temperature", options: ["boils at a higher temperature", "has a higher melting point", "is always a gas at room temperature", "boils at a lower temperature"], answer: "D", explanation: "A liquid with a high vapour pressure reaches the external pressure at a lower temperature, so it boils at a lower temperature." },
    { number: 5, kind: "Objective", prompt: "Relative humidity is defined as", options: ["the saturated vapour pressure divided by the actual vapour pressure, multiplied by 100%", "the actual vapour pressure divided by the saturated vapour pressure at the same temperature, multiplied by 100%", "the mass of water vapour in the air, in grams", "the temperature at which dew forms"], answer: "B", explanation: "Relative humidity compares the vapour present with the vapour needed for saturation at the same temperature, and it is given as a percentage." },
    { number: 6, kind: "Objective", prompt: "Air at 20 °C contains 6 g of water vapour per m³. Saturated air at 20 °C holds 17 g of water vapour per m³. The relative humidity of the air is", options: ["283%", "6%", "11.3%", "35.3%"], answer: "D", explanation: "RH = 6/17 × 100 = 35.3%. The value 283% is 17/6 × 100, which is the wrong way round." },
    { number: 7, kind: "Objective", prompt: "The dew point of air is", options: ["the temperature at which rain falls from a cloud on a wet day", "the temperature at which water boils", "the highest temperature reached during the day", "the temperature at which air becomes saturated on cooling at constant pressure"], answer: "D", explanation: "The dew point is the temperature at which the air becomes saturated when it is cooled at constant pressure. It is a temperature, not a quantity of water." },
    { number: 8, kind: "Objective", prompt: "Dew is", options: ["water droplets that form on cool surfaces when air cools to its dew point", "rain falling from a cloud when the drops grow large", "water vapour that is invisible in the air above the grass", "fog that forms close to the ground"], answer: "A", explanation: "Dew is water that forms on cool surfaces, such as grass, when the air next to them reaches its dew point." },
    { number: 9, kind: "Objective", prompt: "A cloud is", options: ["a layer of solid ice on the ground after a cold night", "a mass of tiny water droplets suspended in the air", "water vapour that cannot be seen", "water falling as rain"], answer: "B", explanation: "A cloud is made of tiny droplets suspended in air, which are large enough to scatter light and so can be seen." },
    { number: 10, kind: "Objective", prompt: "Fog differs from a cloud mainly because fog", options: ["forms only at night", "is made of solid ice crystals that fall to the ground", "is a cloud at ground level that greatly reduces visibility", "is water vapour that has not yet condensed"], answer: "C", explanation: "Fog is a cloud close to the ground, and it reduces visibility much more than mist does." },
    { number: 11, kind: "Objective", prompt: "Which change makes the relative humidity of air increase?", options: ["keeping the air at constant temperature in a sealed container", "heating the air while its water vapour content stays the same", "cooling the air while its water vapour content stays the same", "removing water vapour from the air with a drying agent"], answer: "C", explanation: "Cooling lowers the saturated vapour pressure while the actual vapour pressure stays the same, so the ratio, and therefore the relative humidity, increases." },
    { number: 12, kind: "Objective", prompt: "Boiling differs from evaporation because boiling", options: ["takes place throughout the liquid at a fixed temperature", "takes place only at the surface of the liquid, and slowly", "does not need any heat to be supplied", "occurs only in a vacuum"], answer: "A", explanation: "Boiling takes place throughout the liquid, in bubbles, at the boiling point for the external pressure. Evaporation takes place only at the surface, at any temperature." },
    { number: 13, kind: "Objective", prompt: "Both boiling and evaporation", options: ["occur only when the pressure is zero", "release latent heat to the surroundings", "change a liquid into vapour and take in latent heat", "change a gas into a liquid"], answer: "C", explanation: "Both are forms of vaporisation. Both change a liquid into vapour, and both absorb latent heat from the surroundings." },
    { number: 14, kind: "Objective", prompt: "Water melts at 0 °C and boils at 100 °C at standard atmospheric pressure. Which statement is correct?", options: ["melting is a change from liquid to solid", "the boiling point depends on the external pressure", "both changes happen at the same temperature", "melting and boiling are the same process"], answer: "B", explanation: "Melting is a change from solid to liquid, and the two changes happen at different temperatures. The boiling point depends strongly on the external pressure." },
    { number: 15, kind: "Objective", prompt: "A hot, humid day feels uncomfortable because", options: ["high humidity makes the air itself hotter to the touch", "high humidity slows the evaporation of sweat, so the body cools less", "high humidity raises the boiling point of sweat", "humid air contains more oxygen than dry air"], answer: "B", explanation: "When the air already holds much water vapour, sweat evaporates slowly. The body therefore cools less, and the person feels hot and sticky." },
    { number: 16, kind: "Theory", prompt: "Explain what is meant by saturated vapour pressure, and state how it changes when the temperature of the liquid rises.", answer: "Saturated vapour pressure is the pressure of a vapour that is in equilibrium with its own liquid in a closed space. At equilibrium, the rate at which molecules leave the liquid equals the rate at which they return. It increases when the temperature rises, because more molecules have enough energy to escape." },
    { number: 17, kind: "Theory", prompt: "Define relative humidity, and calculate it for air at 25 °C that contains 9 g of water vapour per m³, given that saturated air at 25 °C holds 23 g of water vapour per m³.", answer: "Relative humidity is the amount of water vapour present in the air as a percentage of the amount needed to saturate the air at the same temperature. RH = 9/23 × 100 = 39.1%." },
    { number: 18, kind: "Theory", prompt: "Distinguish between dew and dew point.", answer: "The dew point is a temperature: the temperature to which air must be cooled, at constant pressure, for it to become saturated. Dew is the water, in the form of droplets, that forms on a cool surface when the air next to it cools below its dew point." },
    { number: 19, kind: "Theory", prompt: "Explain why a hot, humid day feels more uncomfortable than a hot, dry day at the same temperature.", answer: "On a humid day the air already holds a large amount of water vapour, so it is close to saturation and sweat evaporates slowly. Evaporation cools the skin, so less cooling takes place and the body feels hot. On a dry day, sweat evaporates quickly and the body cools more." },
    { number: 20, kind: "Theory", prompt: "Compare boiling with evaporation, giving two similarities and two differences.", answer: "Similarities: both change a liquid into vapour, and both take in latent heat from the surroundings. Differences: evaporation takes place only at the surface, at any temperature, and slowly; boiling takes place throughout the liquid, in bubbles, at a fixed temperature for the external pressure, and much faster." },
  ] as PracticeQuestion[],
};
