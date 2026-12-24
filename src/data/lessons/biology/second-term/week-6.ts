import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const bio2Week6: Lesson = {
  id: "ss1-second-biology-week-6",
  week: "Week 06",
  title: "Basic ecological concepts III: sampling populations",
  subtitle: "Estimate the size and spread of populations with quadrats, transects and capture-mark-recapture, and learn where the errors come from.",
  source: "Written by Edify for the SS1 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe how to use quadrats and transects, and when to use random or systematic sampling.",
    "Use the mean of quadrat counts to estimate the population of a whole area.",
    "Apply the Lincoln index to a capture-mark-recapture study.",
    "Identify sources of error in sampling and how to reduce them.",
  ],
  sections: [
    {
      heading: "1. Quadrats and transects",
      paragraphs: [
        "A quadrat is a square frame, often 1 m by 1 m or 0.5 m by 0.5 m, placed on the ground to sample the organisms inside it. Counting every organism in a large area is usually not possible, so a number of quadrats are placed at random, for example by using random numbers to choose coordinates. This is random sampling. Systematic sampling places quadrats at regular intervals along a line.",
        "A transect is a line laid across a habitat, with samples taken at regular intervals along it. Transects show how organisms change across a habitat, such as from a wet area to a dry one. For plants that cover the ground, the percentage cover in each quadrat can be estimated instead of counting every plant.",
      ],
      points: [
        "Random sampling: quadrats placed by random numbers.",
        "Systematic sampling: quadrats at regular intervals.",
        "Transect: a line with samples at intervals.",
      ],
    },
    {
      heading: "2. Mean density and estimating a population",
      paragraphs: [
        "The mean number of organisms per quadrat is the total of the counts divided by the number of quadrats. To estimate the whole population, multiply the mean density per unit area by the total area. Example: four quadrats give counts of 12, 15, 9 and 14. The mean is 50 ÷ 4 = 12.5 per quadrat. If the quadrat is 1 m², the density is 12.5 per m².",
      ],
    },
    {
      heading: "3. Capture-mark-recapture",
      paragraphs: [
        "Mobile animals are sampled by capture-mark-recapture. A sample of M animals is caught, marked and released. Later, a second sample of n animals is caught, and m of them are found to be marked. The Lincoln index estimates the total population: N = (M × n) ÷ m. The method assumes that the population is closed (no births, deaths or movement in or out), that marks do not wear off, and that marked and unmarked animals mix freely.",
        "Example: 30 snails are marked and released. Later, 40 snails are caught and 8 of them are marked. N = (30 × 40) ÷ 8 = 150 snails.",
      ],
      points: [
        "Lincoln index: N = (M × n) ÷ m.",
        "M: first sample marked. n: second sample total. m: marked in the second sample.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A quadrat is a square frame placed on the ground.",
    "Random sampling uses random numbers to choose where to place quadrats.",
    "The Lincoln index is N = (M × n) ÷ m.",
    "Capture-mark-recapture assumes no births, deaths or movement in or out.",
    "A transect shows how organisms change across a habitat.",
  ],
  summary:
    "Quadrats and transects sample populations that cannot be counted completely. The mean count per quadrat, multiplied by the total area, estimates the population. For mobile animals, the Lincoln index N = (M × n) ÷ m estimates the population from marked and recaptured animals. Errors come from non-random placement and from assumptions about the population.",
  quick: {
    intro: "Week 6 revision sheet. Sampling and estimating.",
    blocks: [
      {
        heading: "1. Methods",
        points: [
          "Quadrat: square frame. Transect: line of samples.",
          "Random: random numbers. Systematic: regular intervals.",
        ],
      },
      {
        heading: "2. Estimates",
        points: [
          "Mean per quadrat × total area.",
          "Lincoln index: N = (M × n) ÷ m.",
        ],
        warning: "The Lincoln index needs a closed population.",
      },
    ],
    likely: [
      { question: "What is a quadrat?", answer: "A square frame placed on the ground to sample the organisms inside it." },
      { question: "What does M stand for in the Lincoln index?", answer: "The number of animals marked in the first sample." },
      { question: "What is a transect?", answer: "A line across a habitat with samples taken at regular intervals along it." },
      { question: "What assumption does capture-mark-recapture make?", answer: "That the population is closed, with no births, deaths or movement." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A quadrat is", options: ["a type of animal that lives in the soil", "a square frame placed on the ground to sample organisms", "a measuring tape used to mark out a transect", "a type of food web drawn for a habitat"], answer: "B" },
    { number: 2, kind: "Objective", prompt: "A transect is", options: ["a type of tree that grows in wet habitats", "a kind of soil with large mineral particles", "a line along which samples are taken at intervals", "a fish trap set in a river or lake"], answer: "C" },
    { number: 3, kind: "Objective", prompt: "Random sampling is best done by", options: ["choosing the richest-looking area", "counting only large plants", "placing quadrats using random numbers", "catching animals at night only"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Capture-mark-recapture is used to estimate", options: ["the population size of mobile animals", "the number of species in a habitat", "the rate of photosynthesis in a plant", "the pH of the soil in a field"], answer: "A" },
    { number: 5, kind: "Objective", prompt: "In the Lincoln index N = (M × n) ÷ m, M is", options: ["the number marked in the first sample", "the number caught in the second sample", "the number marked in the second sample", "the total area"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Counting plants along a line at regular intervals is called", options: ["random sampling", "capture-mark-recapture", "systematic sampling", "gas analysis"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "A source of error in capture-mark-recapture is", options: ["marks that wash off or make animals easier to catch", "using a calculator to work out the answer", "using a quadrat that is too small", "recording the results in the wrong column"], answer: "A" },
    { number: 8, kind: "Objective", prompt: "The percentage cover of grass in a quadrat is estimated by", options: ["estimating the percentage of the quadrat covered by grass", "counting every single leaf on the plant", "weighing the grass in the quadrat", "measuring the soil temperature under the grass"], answer: "A" },
    { number: 9, kind: "Objective", prompt: "The mean number of organisms per quadrat is found by", options: ["multiplying each count by the area of the quadrat", "adding all the counts and dividing by the number of quadrats", "subtracting the smallest count from the largest count", "dividing the area of the field by the number of counts"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "The mean density is 4 per m² and the area is 500 m². The estimated total population is", options: ["20", "125", "504", "2000"], answer: "D" },
    { number: 11, kind: "Objective", prompt: "Sampling is needed because", options: ["all organisms of a species are exactly the same size", "quadrats are always placed in the exact same spots", "populations usually cannot be counted completely", "the sampled area is always the same size as the field"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "A larger number of samples generally gives", options: ["more reliable estimates", "less reliable results", "no difference", "only higher mean values"], answer: "A" },
    { number: 13, kind: "Objective", prompt: "The Lincoln index assumes that the population is closed, which means", options: ["there are no births, deaths or movement in or out", "all the animals in the population have been marked", "the population doubles in size after each sampling", "the marks are invisible to every animal in the sample"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "The number of quadrats needed is best decided by", options: ["how variable the population is and how precise the estimate must be", "how many quadrats you can carry in one trip to the field", "the colour and texture of the soil at the sampling site", "the number of students available to help on the day"], answer: "A" },
    { number: 15, kind: "Objective", prompt: "Pitfall traps are used to", options: ["estimate the pH of the soil under a plant", "catch ground-dwelling invertebrates", "measure the amount of rainfall in a month", "collect plant samples for a herbarium"], answer: "B" },
    { number: 16, kind: "Theory", prompt: "In a capture-mark-recapture study, 30 snails are marked and released. Later, 40 snails are caught and 8 of them are marked. Estimate the population using the Lincoln index.", answer: "N = (M × n) ÷ m = (30 × 40) ÷ 8 = 150 snails." },
    { number: 17, kind: "Theory", prompt: "Describe how a quadrat can be used to estimate the number of daisies in a field.", answer: "Place quadrats at random across the field, using random numbers to choose the positions. In each quadrat, count the daisies. Find the mean count per quadrat, then multiply by the number of quadrats that would fit in the field to estimate the total number of daisies." },
    { number: 18, kind: "Theory", prompt: "Explain why a transect is useful for showing how plants change across a habitat.", answer: "A transect is a line through the habitat with samples at regular intervals. Plants change in response to conditions such as light, water and soil, so taking samples along the line shows where the species change, and how their numbers or cover change with distance." },
    { number: 19, kind: "Theory", prompt: "Give two sources of error in quadrat sampling and explain how each can be reduced.", answer: "Placing quadrats in the richest-looking spots gives a biased result, so use random placement. Counting too few quadrats gives an unreliable mean, so use more quadrats. Counting carelessly, such as missing small organisms, can be reduced by counting carefully and checking the counts." },
    { number: 20, kind: "Theory", prompt: "A student counts 12, 15, 9 and 14 organisms in four quadrats. Calculate the mean number per quadrat.", answer: "Total = 12 + 15 + 9 + 14 = 50. Mean = 50 ÷ 4 = 12.5 organisms per quadrat." },
  ] as PracticeQuestion[],
};
