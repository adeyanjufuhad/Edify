import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondEconomicsWeek7: Lesson = {
  id: "ss1-second-economics-week-7",
  week: "Week 07",
  title: "Population growth, and over-, under- and optimum population",
  subtitle: "Explain how birth rate, death rate and migration determine population change, and what over-, under- and optimum population mean for a country.",
  source: "Written by Edify for the SS1 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain how birth rate, death rate and migration determine population change.",
    "Calculate birth rate, death rate, natural increase, net migration and population growth.",
    "Define over-population, under-population and optimum population.",
    "Describe what a declining population means and why it matters.",
    "Explain the effects of the size and growth of a population on a country.",
  ],
  sections: [
    {
      heading: "1. The three determinants of population change",
      paragraphs: [
        "A population changes in three ways. People are born, which adds to the population. People die, which removes from it. And people migrate, which means they move in or out of the area. Birth rate, death rate and migration are the determinants of population change.",
        "The crude birth rate is the number of live births in a year for every 1,000 people. The crude death rate is the number of deaths in a year for every 1,000 people. Crude birth rate = (births ÷ total population) × 1,000. Crude death rate = (deaths ÷ total population) × 1,000. The word crude means that these rates use the whole population, not only women of childbearing age.",
        "Natural increase is the number of births minus the number of deaths. Net migration is the number of immigrants minus the number of emigrants. Immigrants come into an area, and emigrants leave it. Net migration can be positive, negative or zero.",
      ],
    },
    {
      heading: "2. Worked example: population change",
      paragraphs: [
        "A town has a population of 240,000 at the start of the year. During the year there are 4,800 births, 2,400 deaths, 1,200 immigrants and 900 emigrants. The steps are shown in the table below.",
      ],
      table: {
        caption: "Population change for one year",
        head: ["Step", "Working", "Result"],
        rows: [
          ["Crude birth rate", "(4,800 ÷ 240,000) × 1,000", "20 per 1,000"],
          ["Crude death rate", "(2,400 ÷ 240,000) × 1,000", "10 per 1,000"],
          ["Natural increase", "4,800 − 2,400", "2,400 people"],
          ["Net migration", "1,200 − 900", "+300 people"],
          ["Total change", "2,400 + 300", "2,700 people"],
          ["Population at end of year", "240,000 + 2,700", "242,700 people"],
          ["Growth rate", "(2,700 ÷ 240,000) × 100", "1.1 per cent to one decimal place"],
        ],
      },
    },
    {
      heading: "3. Over-population, under-population and optimum population",
      paragraphs: [
        "Over-population means that there are too many people for the resources available. Land, water, housing and services are stretched, and output per person falls, so living standards drop. Unemployment and poverty can rise, because there are more people looking for work than there are jobs.",
        "Under-population means that there are too few people to make full use of the resources available. Land and minerals remain unused, and there may not be enough workers, consumers or skills to develop the economy.",
        "Optimum population is the size of population at which the available resources give the highest output or standard of living per person. It is the best balance between people and resources. In practice, the optimum is not fixed, because it changes when technology, skills or resources change.",
      ],
      points: [
        "Over-population: too many people for the resources.",
        "Under-population: too few people to use the resources fully.",
        "Optimum population: the best balance, with the highest output per person.",
      ],
    },
    {
      heading: "4. Declining population",
      paragraphs: [
        "A declining population is one that is falling over time. This happens when deaths and emigration are greater than births and immigration. A low birth rate, a high death rate or large numbers of people leaving the country can all cause decline.",
        "A declining population can lead to a smaller labour force, fewer consumers and a population that is older on average. Fewer workers may have to support more elderly people, and some industries may lose their markets. Governments may respond by encouraging births, attracting immigrants or improving health care for older people.",
      ],
    },
    {
      heading: "5. Effects of population size and growth",
      paragraphs: [
        "Rapid population growth puts pressure on schools, hospitals, housing, water and transport. The government must provide more places and services each year, which can be costly. Jobs must also grow quickly if young people are to find work. A large, growing population can also add to demand for food and land, which can damage the environment if not managed well.",
        "A population that is growing at a sensible rate, and that is educated and healthy, can be an asset. More workers can produce more goods and services, and a large market attracts investment. The effect of population on an economy depends on whether people have the skills and jobs to contribute.",
      ],
      points: [
        "Rapid growth: pressure on schools, hospitals, housing and jobs.",
        "Sensible growth with skills: more workers, bigger markets.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Population changes through births, deaths and migration, and these are its three determinants.",
    "Crude birth and death rates are given per 1,000 people, using the whole population.",
    "Natural increase is births minus deaths; net migration is immigrants minus emigrants.",
    "Over-population means too many people for the resources; under-population means too few to use them fully.",
    "Optimum population is the size that gives the highest output or living standard per person, and it can change over time.",
    "A declining population happens when deaths and emigration are greater than births and immigration.",
  ],
  summary:
    "Population changes through births, deaths and migration. The crude birth rate and crude death rate are given per 1,000 people, and natural increase plus net migration gives the total change. Over-population means too many people for the resources, under-population means too few to use them, and optimum population gives the highest output per person. A declining population has fewer workers and an older average age, while rapid growth puts pressure on services and jobs.",
  quick: {
    intro: "Week 7 revision sheet. Population change, the rates, and over-, under- and optimum population.",
    blocks: [
      {
        heading: "1. Determinants and rates",
        points: [
          "Births, deaths and migration change the population.",
          "Crude birth rate = (births ÷ population) × 1,000.",
          "Crude death rate = (deaths ÷ population) × 1,000.",
        ],
      },
      {
        heading: "2. Change and growth",
        points: [
          "Natural increase = births − deaths.",
          "Net migration = immigrants − emigrants.",
          "Growth rate = (total change ÷ population) × 100.",
        ],
        warning: "Do not forget to subtract deaths when finding natural increase. Adding births and deaths gives a wrong answer.",
      },
      {
        heading: "3. Types of population",
        points: [
          "Over-population: too many people for the resources.",
          "Under-population: too few people to use the resources.",
          "Optimum: the highest output or living standard per person.",
          "Declining: deaths and emigration exceed births and immigration.",
        ],
      },
    ],
    likely: [
      { question: "What are the three determinants of population change?", answer: "Birth rate, death rate and migration." },
      { question: "What is natural increase?", answer: "Births minus deaths." },
      { question: "What is net migration?", answer: "Immigrants minus emigrants." },
      { question: "What is over-population?", answer: "Too many people for the resources available." },
      { question: "What is optimum population?", answer: "The size of population that gives the highest output or standard of living per person." },
      { question: "When does a population decline?", answer: "When deaths and emigration exceed births and immigration." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The crude birth rate is calculated as", options: ["births ÷ deaths", "(deaths ÷ total population) × 1,000", "(births ÷ total population) × 1,000", "total population ÷ births × 1,000"], answer: "C", explanation: "The crude birth rate uses births divided by the total population, per 1,000." },
    { number: 2, kind: "Objective", prompt: "Natural increase in a population is", options: ["deaths minus births", "births plus deaths", "births minus deaths", "immigrants minus emigrants"], answer: "C", explanation: "Natural increase is births minus deaths." },
    { number: 3, kind: "Objective", prompt: "Net migration is", options: ["births plus immigrants", "births minus emigrants", "births minus immigrants", "immigrants minus emigrants"], answer: "D", explanation: "Net migration is the difference between people arriving and people leaving." },
    { number: 4, kind: "Objective", prompt: "A population of 240,000 has 4,800 births in a year. The crude birth rate per 1,000 is", options: ["20", "2", "50", "200"], answer: "A", explanation: "(4,800 ÷ 240,000) × 1,000 = 20." },
    { number: 5, kind: "Objective", prompt: "A population of 240,000 has 2,400 deaths in a year. The crude death rate per 1,000 is", options: ["1", "10", "24", "100"], answer: "B", explanation: "(2,400 ÷ 240,000) × 1,000 = 10." },
    { number: 6, kind: "Objective", prompt: "A town has 1,200 immigrants and 900 emigrants in a year. Its net migration is", options: ["−300", "300", "2,100", "1,200"], answer: "B", explanation: "1,200 − 900 = 300, so net migration is +300." },
    { number: 7, kind: "Objective", prompt: "A town has 240,000 people, 4,800 births and 2,400 deaths in a year, with no migration. The population at the end of the year is", options: ["240,000", "237,600", "244,800", "242,400"], answer: "D", explanation: "240,000 + (4,800 − 2,400) = 242,400." },
    { number: 8, kind: "Objective", prompt: "Over-population means", options: ["there are too few workers in a country to run its industries", "there are too many people for the resources available, so living standards fall", "the birth rate is always higher than the death rate in every year", "the death rate is higher than the birth rate"], answer: "B", explanation: "Over-population puts pressure on resources and lowers output per person." },
    { number: 9, kind: "Objective", prompt: "Under-population means", options: ["the population has no workers in the rural areas", "there are too many schools for the number of pupils", "there are too few people to make full use of the resources", "every resource is fully used and nothing is spare"], answer: "C", explanation: "Under-population leaves resources unused for lack of people." },
    { number: 10, kind: "Objective", prompt: "Optimum population is the size at which", options: ["births and deaths are exactly equal each year", "the population is as large as possible for the land", "resources give the highest output or standard of living per person", "the population is growing at the fastest possible rate"], answer: "C", explanation: "The optimum balances people and resources to give the best output per person." },
    { number: 11, kind: "Objective", prompt: "A declining population is one in which", options: ["deaths and emigration are greater than births and immigration", "births are greater than deaths only in rural areas", "the number of births is exactly equal to the number of deaths", "there are no migrants in the area during the year"], answer: "A", explanation: "The population falls when losses exceed gains." },
    { number: 12, kind: "Objective", prompt: "Which of these is a likely effect of rapid population growth?", options: ["a shortage of children in schools", "a fall in demand for food", "a fall in the number of jobs needed", "pressure on schools, hospitals and housing"], answer: "D", explanation: "Services and housing struggle to keep up with fast growth." },
    { number: 13, kind: "Objective", prompt: "A country with a declining population would most likely face", options: ["a shortage of workers in the future", "too many workers for the jobs available", "a rising need for school places", "a rise in the number of school-age children"], answer: "A", explanation: "Fewer young people means fewer workers to support an older population." },
    { number: 14, kind: "Objective", prompt: "Which of these is a determinant of population change?", options: ["the number of schools in the country", "the birth rate", "the number of banks in the country", "the price of a bag of cement"], answer: "B", explanation: "Births, deaths and migration are the determinants of population change." },
    { number: 15, kind: "Objective", prompt: "An area has 1,000 people and a natural increase of 15 per 1,000 in a year. The natural increase in people is", options: ["15", "1.5", "150", "1,015"], answer: "A", explanation: "15 per 1,000 of 1,000 people is 15 people." },
    { number: 16, kind: "Theory", prompt: "Explain how birth rate, death rate and migration determine the change in a country’s population.", answer: "Births add to the population and deaths remove from it, so the difference between them, the natural increase, changes the population. Migration also changes the population: immigrants add to it and emigrants take people away, so net migration is added to or subtracted from the natural increase. Together these give the total change in population over a period." },
    { number: 17, kind: "Theory", prompt: "Explain the meaning of over-population, under-population and optimum population.", answer: "Over-population means there are too many people for the resources available, so output per person and living standards fall. Under-population means there are too few people to make full use of the resources, so land and minerals remain unused. Optimum population is the size at which resources give the highest output or standard of living per person." },
    { number: 18, kind: "Theory", prompt: "Describe two effects of rapid population growth on a country.", answer: "First, the government must provide more schools, hospitals, housing and water each year, which can be costly and difficult to keep up with. Second, jobs must grow quickly to absorb young people entering the labour force, and if they do not, unemployment and poverty can rise." },
    { number: 19, kind: "Theory", prompt: "A town has a population of 180,000, with 5,400 births and 1,800 deaths in a year. Calculate its crude birth rate and crude death rate per 1,000 people.", answer: "Crude birth rate = (5,400 ÷ 180,000) × 1,000 = 30 per 1,000. Crude death rate = (1,800 ÷ 180,000) × 1,000 = 10 per 1,000. Births are three times deaths, so the population is growing from natural increase." },
    { number: 20, kind: "Theory", prompt: "Explain why a country might face problems from a declining population.", answer: "A declining population has fewer workers, so the labour force shrinks and firms may struggle to find staff. There are also fewer consumers, so some markets may shrink. The population tends to become older on average, so fewer workers must support more elderly people through taxes and pensions." },
  ] as PracticeQuestion[],
};
