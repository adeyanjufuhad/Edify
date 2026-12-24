import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const phy2Week6: Lesson = {
  id: "ss1-second-physics-week-6",
  week: "Week 06",
  title: "Heat energy (Part 3): conduction, convection and radiation",
  subtitle: "Explain the three ways heat is transferred, why some materials are good or poor conductors, and how a vacuum flask keeps liquids hot.",
  source: "Written by Edify for the SS1 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe conduction, convection and radiation, and say which needs a material medium.",
    "Explain why metals are good conductors and wood, plastic and air are poor conductors.",
    "Explain convection currents in liquids and gases, with examples such as sea breezes.",
    "Explain why dull black surfaces absorb and emit radiation better than shiny surfaces.",
    "Explain how a vacuum flask reduces heat transfer by all three methods.",
  ],
  sections: [
    {
      heading: "1. Conduction",
      paragraphs: [
        "Conduction is the transfer of heat through a material without the material itself moving. When one end of a metal rod is heated, the particles there vibrate faster and pass energy to neighbouring particles, and the heat travels along the rod. In metals, free electrons also move through the metal and carry energy quickly, which is why metals are good conductors. Wood, plastic, glass, cork and air are poor conductors, or insulators.",
        "Examples: the handle of a metal spoon in a hot drink becomes hot; the handle of a cooking pan is made of plastic or wood so that it stays cool.",
      ],
    },
    {
      heading: "2. Convection",
      paragraphs: [
        "Convection is the transfer of heat through a fluid (a liquid or a gas) by the movement of the fluid itself. When a liquid is heated at the bottom, the liquid there becomes less dense and rises, while cooler, denser liquid from the top sinks to take its place. This sets up a convection current that carries heat through the whole liquid.",
        "Example: a sea breeze blows during the day because land heats up faster than the sea. The air above the land becomes less dense and rises, and cooler air from the sea moves in to replace it. Hot air rising from a fire, and warm air rising from a radiator, are also convection.",
      ],
      diagram: "Draw a beaker of water with a flame under its base. Show arrows rising from the heated bottom at the centre, curving outwards at the top and sinking down the sides, to make a circular convection current. Label the hot liquid rising and the cooler liquid sinking.",
    },
    {
      heading: "3. Radiation",
      paragraphs: [
        "Radiation is the transfer of heat by electromagnetic waves, such as infrared waves. It does not need any material medium, which is how the heat of the Sun reaches the Earth through the vacuum of space. Radiation travels at the speed of light.",
        "Dull black surfaces are the best absorbers and emitters of radiation. Shiny, polished surfaces are the poorest absorbers and emitters, and they reflect most of the radiation that falls on them. A solar water heater has a dull black surface to absorb the Sun’s energy, while a kettle or a vacuum flask has shiny silver surfaces to reduce heat loss by radiation.",
      ],
      points: [
        "Conduction: through a solid; the material does not move.",
        "Convection: through a fluid; the fluid moves.",
        "Radiation: by waves; no medium needed.",
      ],
    },
    {
      heading: "4. The vacuum flask",
      paragraphs: [
        "A vacuum flask keeps liquids hot by reducing heat transfer by all three methods. The vacuum between the double walls stops heat moving by conduction and convection, because there are no particles to carry it. The shiny silvered surfaces facing the vacuum reflect radiation back into the flask and stop most of it escaping. A plastic or cork stopper reduces heat loss through the top, because it is a poor conductor.",
      ],
    },
    {
      heading: "5. Choosing the right method",
      paragraphs: [
        "When a question asks how heat reaches you from a fire, ask whether there is a material between you and the fire. If there is none, the answer is radiation. If the heat travels through a solid, it is conduction. If it is carried by a moving fluid, it is convection.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Conduction needs a material, but the material does not move as a whole. Convection needs a fluid that moves.",
    "Radiation does not need any material medium, so it is the only method that works through a vacuum.",
    "Metals are good conductors because their free electrons carry energy.",
    "Hot fluids rise because they are less dense, not because heat pushes them up.",
    "Dull black surfaces absorb and emit radiation best. Shiny surfaces reflect it.",
    "A vacuum flask reduces all three methods of heat transfer, not just one.",
  ],
  summary:
    "Heat is transferred by conduction through solids, where particles pass energy along, and metals are good conductors because of their free electrons; by convection through fluids, where less dense hot fluid rises and sets up currents; and by radiation, which is electromagnetic and needs no medium. Dull black surfaces are the best absorbers and emitters of radiation, and a vacuum flask uses a vacuum and shiny surfaces to reduce all three.",
  quick: {
    intro: "Week 6 revision sheet. Three methods, their examples and the flask.",
    blocks: [
      {
        heading: "1. Methods",
        points: [
          "Conduction: solids; free electrons in metals.",
          "Convection: fluids; hot fluid rises, cool fluid sinks.",
          "Radiation: waves; needs no medium; travels at the speed of light.",
        ],
      },
      {
        heading: "2. Examples",
        points: [
          "Sea breeze: convection.",
          "Pan handle: plastic is a poor conductor.",
          "Sun to Earth: radiation.",
        ],
      },
      {
        heading: "3. Surfaces and flask",
        points: [
          "Dull black absorbs and emits best; shiny reflects.",
          "Vacuum flask: vacuum (conduction and convection), silvered walls (radiation).",
        ],
        warning: "Radiation is the only method that works through a vacuum.",
      },
    ],
    likely: [
      { question: "Which method of heat transfer needs no material medium?", answer: "Radiation." },
      { question: "Why are metals good conductors of heat?", answer: "They have free electrons that carry energy through the metal." },
      { question: "What is convection?", answer: "Heat transfer through a fluid by the movement of the fluid." },
      { question: "Why does hot air rise?", answer: "It is less dense than the cooler air around it." },
      { question: "Why does a vacuum flask keep liquids hot?", answer: "The vacuum stops conduction and convection, and the silvered surfaces reduce radiation." },
      { question: "Which surface is the best absorber of radiation?", answer: "A dull black surface." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Heat transfer through a solid without the movement of its particles is called", options: ["convection", "radiation", "conduction", "evaporation"], answer: "C" },
    { number: 2, kind: "Objective", prompt: "Metals are good conductors of heat because they have", options: ["large masses", "shiny surfaces", "free electrons", "hard surfaces"], answer: "C" },
    { number: 3, kind: "Objective", prompt: "Convection occurs in", options: ["solids only", "fluids only", "a vacuum", "solids and a vacuum"], answer: "B" },
    { number: 4, kind: "Objective", prompt: "Which method of heat transfer needs no material medium?", options: ["radiation", "conduction", "convection", "evaporation of a liquid in a dish"], answer: "A" },
    { number: 5, kind: "Objective", prompt: "Hot air rises because it is", options: ["heavier", "more dense", "colder", "less dense"], answer: "D" },
    { number: 6, kind: "Objective", prompt: "The best absorber of radiant heat is a", options: ["shiny silver surface", "white surface", "polished copper surface", "dull black surface"], answer: "D" },
    { number: 7, kind: "Objective", prompt: "The vacuum in a vacuum flask reduces heat transfer by", options: ["radiation only", "evaporation only", "conduction and convection", "convection only"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "A sea breeze during the day is an example of", options: ["conduction", "radiation", "evaporation", "convection"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "The handles of cooking pans are often made of plastic because plastic is a", options: ["good conductor of heat", "cheap material", "hard material", "poor conductor of heat"], answer: "D" },
    { number: 10, kind: "Objective", prompt: "Heat from the Sun reaches the Earth mainly by", options: ["radiation", "conduction", "convection", "all three equally"], answer: "A" },
    { number: 11, kind: "Objective", prompt: "Which of these is a good thermal insulator?", options: ["copper", "wood", "iron", "aluminium"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "Which statement about shiny surfaces is correct?", options: ["Shiny surfaces are good emitters of radiation.", "Shiny surfaces emit more radiation than dull ones.", "Shiny surfaces are poor emitters and poor absorbers of radiation.", "Shiny surfaces conduct heat best."], answer: "C" },
    { number: 13, kind: "Objective", prompt: "In a liquid heated at the bottom, heat moves through the whole liquid mainly by", options: ["conduction", "radiation", "reflection", "convection"], answer: "D" },
    { number: 14, kind: "Objective", prompt: "When one end of a metal rod is heated, heat flows along the rod from", options: ["the cold end to the hot end", "the hot end to the cold end", "it does not flow", "both ends equally"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "Which statement about radiation is true?", options: ["It needs a medium.", "It travels at the speed of light.", "It only happens in liquids.", "It moves particles of the medium."], answer: "B" },
    { number: 16, kind: "Theory", prompt: "Describe the three methods of heat transfer, giving one example of each.", answer: "Conduction is the transfer of heat through a solid without the material moving; example: heat travelling along a metal spoon. Convection is the transfer of heat through a fluid by the movement of the fluid; example: warm air rising from a radiator. Radiation is the transfer of heat by electromagnetic waves, which needs no medium; example: heat from the Sun reaching the Earth." },
    { number: 17, kind: "Theory", prompt: "Explain why the handle of a metal cooking pan is often made of wood or plastic.", answer: "Wood and plastic are poor conductors of heat. Heat from the pan travels to the handle mainly by conduction, so a poor conductor stops the handle becoming too hot to hold." },
    { number: 18, kind: "Theory", prompt: "Explain how convection currents form in a beaker of water heated at the bottom.", answer: "The water at the bottom is heated and becomes less dense, so it rises. Cooler, denser water from the top sinks to take its place. This movement sets up a convection current, which carries heat through the whole beaker until the water is evenly warm." },
    { number: 19, kind: "Theory", prompt: "Explain how a vacuum flask keeps a drink hot. Refer to conduction, convection and radiation.", answer: "The vacuum between the double walls stops heat moving by conduction and convection, because there are no particles to carry the heat. The silvered surfaces reflect radiation back into the flask and so reduce heat loss by radiation. A stopper that is a poor conductor reduces loss through the top." },
    { number: 20, kind: "Theory", prompt: "A solar water heater has a dull black panel. Explain why this is a good choice, using the idea of radiation.", answer: "A dull black surface is the best absorber of radiation. The Sun’s radiation that falls on the panel is absorbed and turned into heat, which warms the water in the pipes. A shiny surface would reflect much of the radiation and would heat the water less." },
  ] as PracticeQuestion[],
};
