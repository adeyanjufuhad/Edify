import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondEconomicsWeek9: Lesson = {
  id: "ss1-second-economics-week-9",
  week: "Week 09",
  title: "Population distribution: where people live, their ages, work and sex, and rural-urban migration",
  subtitle: "Explain geographical, age, occupational and sex distribution of population, the dependency ratio, and the causes and effects of rural-urban migration.",
  source: "Written by Edify for the SS1 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain what population distribution means and describe geographical distribution.",
    "Describe age distribution, including the dependent population and the dependency ratio.",
    "Describe occupational and sex distribution of a population.",
    "Explain the push and pull factors of rural-urban migration.",
    "State the effects of rural-urban migration on towns and villages.",
  ],
  sections: [
    {
      heading: "1. What population distribution means",
      paragraphs: [
        "Population distribution describes how people are spread out, either across an area or among different groups. Geographical distribution is about where people live. Age distribution is about how many people fall into each age group. Occupational distribution is about the types of work people do. Sex distribution is about the number of males and females.",
      ],
    },
    {
      heading: "2. Geographical distribution",
      paragraphs: [
        "People are usually concentrated where living conditions are good. Fertile soil, reliable rainfall or water supply, flat land, good transport and access to minerals or jobs all attract people. River valleys, coastal areas and large towns often have high population densities. Deserts, dense forests, high mountains and swamps usually have few people, because they are hard to farm, travel through or build on.",
        "Security and history also matter. Areas that have been affected by conflict may lose population, and areas with new industries or government services may gain it.",
      ],
      points: [
        "High concentration: fertile land, water, transport, jobs, towns.",
        "Low concentration: deserts, dense forests, high mountains, swamps.",
      ],
    },
    {
      heading: "3. Age distribution and the dependency ratio",
      paragraphs: [
        "Age distribution groups people into children (usually 0 to 14), working-age people (usually 15 to 64) and elderly people (65 and over). Children and elderly people are called the dependent population, because they usually depend on the working-age population for support. The dependency ratio shows how many dependants there are for every 100 working-age people.",
        "Dependency ratio = (children under 15 + people aged 65 and over) ÷ people aged 15 to 64 × 100.",
        "The shape of an age distribution can be shown as a population pyramid. A wide base shows many children and a high birth rate. A narrow top shows fewer elderly people. A narrow base shows a falling birth rate and an ageing population.",
      ],
      table: {
        caption: "Worked example: dependency ratio for a country of 240,000 people",
        head: ["Age group", "Number", "Working"],
        rows: [
          ["Under 15", "60,000", "Dependants"],
          ["15 to 64", "150,000", "Working-age people"],
          ["65 and over", "30,000", "Dependants"],
          ["Total dependants", "90,000", "60,000 + 30,000"],
          ["Dependency ratio", "60", "(90,000 ÷ 150,000) × 100 = 60 dependants per 100 workers"],
        ],
      },
    },
    {
      heading: "4. Occupational and sex distribution",
      paragraphs: [
        "Occupational distribution shows how the working population is spread across types of work, such as farming, manufacturing and services. In a developing economy, many people often work in farming. As an economy develops, more people usually move into industry and services. Education and skills affect which occupations people can enter.",
        "Sex distribution shows the proportion of males and females in a population. It can be affected by migration, for example when more men move to cities for work, and by differences in life expectancy, since women often live longer on average. Sex distribution affects marriage, family size and the kinds of work available to each group.",
      ],
    },
    {
      heading: "5. Rural-urban migration",
      paragraphs: [
        "Rural-urban migration is the movement of people from villages and farms to towns and cities. It is driven by push factors, which make people want to leave rural areas, and pull factors, which attract them to towns. Push factors include poverty, lack of jobs, poor schools and hospitals, low farm incomes and insecurity. Pull factors include jobs in factories and offices, better schools and hospitals, electricity, water and entertainment.",
      ],
      table: {
        caption: "Push and pull factors in rural-urban migration",
        head: ["Push factors (leaving the village)", "Pull factors (attracting to the town)"],
        rows: [
          ["Lack of jobs and low farm incomes", "Jobs in factories, offices and trade"],
          ["Poor schools and health services", "Better schools, hospitals and training"],
          ["Lack of electricity and clean water", "Electricity, water and services"],
          ["Insecurity or conflict", "Safety and public order"],
        ],
      },
    },
    {
      heading: "6. Effects of rural-urban migration",
      paragraphs: [
        "In towns, rapid migration can cause overcrowding, pressure on housing, shortages of water and electricity, traffic problems, and the growth of slums. Unemployment and crime can rise when there are more job-seekers than jobs. In villages, migration can leave fewer young people to farm, so food output may fall and the population becomes older. Some migrants send money home, which can help their families, and migrants also bring skills and new ideas back to rural areas.",
      ],
      points: [
        "Towns: overcrowding, slums, pressure on services, unemployment.",
        "Villages: labour shortage, older population, falling farm output.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Population distribution covers geography, age, occupation and sex.",
    "Children under 15 and people aged 65 and over make up the dependent population.",
    "The dependency ratio = (dependants) ÷ (working-age people) × 100.",
    "A wide base in a population pyramid shows a high birth rate; a narrow base shows a falling birth rate.",
    "Push factors make people leave rural areas; pull factors attract them to towns.",
    "Rapid rural-urban migration can cause overcrowding and slums in towns and labour shortages in villages.",
  ],
  summary:
    "Population distribution describes where people live, their age and sex, and the work they do. People cluster where land, water and jobs are good, while deserts and forests have few people. The dependency ratio compares children and elderly people with working-age people. Rural-urban migration is driven by push factors, such as poverty and lack of jobs, and pull factors, such as jobs and services in towns, and it causes overcrowding in towns and labour shortages in villages.",
  quick: {
    intro: "Week 9 revision sheet. Geographical, age, occupational and sex distribution, the dependency ratio and rural-urban migration.",
    blocks: [
      {
        heading: "1. Types of distribution",
        points: [
          "Geographical: where people live.",
          "Age: children, working-age and elderly groups.",
          "Occupational: the types of work people do.",
          "Sex: the proportion of males and females.",
        ],
      },
      {
        heading: "2. Dependency ratio",
        points: [
          "Dependants = children under 15 + people aged 65 and over.",
          "Dependency ratio = dependants ÷ people aged 15 to 64 × 100.",
        ],
        warning: "Use the working-age group (15 to 64) as the divisor, not the total population.",
      },
      {
        heading: "3. Rural-urban migration",
        points: [
          "Push factors: poverty, lack of jobs, poor services, insecurity.",
          "Pull factors: jobs, schools, hospitals, electricity, water.",
          "Effects: overcrowding and slums in towns; labour shortage in villages.",
        ],
      },
    ],
    likely: [
      { question: "What is population distribution?", answer: "How people are spread across an area or among groups." },
      { question: "Which groups form the dependent population?", answer: "Children under 15 and people aged 65 and over." },
      { question: "What is the usual working-age group?", answer: "People aged 15 to 64." },
      { question: "What is a push factor in rural-urban migration?", answer: "Such as lack of jobs or poor services in the village." },
      { question: "What is a pull factor in rural-urban migration?", answer: "Such as jobs, schools or hospitals in the town." },
      { question: "Name one effect of rural-urban migration on towns.", answer: "Overcrowding, slums or pressure on housing." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Population distribution means", options: ["the total number of births in a year", "how people are spread across an area or among groups", "the rate at which people die", "the number of people who have migrated abroad"], answer: "B", explanation: "Distribution describes how people are spread out." },
    { number: 2, kind: "Objective", prompt: "A fertile river valley is most likely to have", options: ["very few roads and no railway", "no farming at all in the valley", "no water supply for the farms", "a high concentration of people"], answer: "D", explanation: "Good soil and water attract settlement and farming." },
    { number: 3, kind: "Objective", prompt: "The age group usually regarded as working age is", options: ["0 to 14", "65 and above", "15 to 64", "0 to 9"], answer: "C", explanation: "Working age is usually taken as 15 to 64 for dependency calculations." },
    { number: 4, kind: "Objective", prompt: "A country has 90,000 children under 15, 135,000 people aged 15 to 64, and 15,000 aged 65 and over. The dependency ratio is", options: ["77.8", "66.7", "88.9", "111.1"], answer: "A", explanation: "(90,000 + 15,000) ÷ 135,000 × 100 = 77.8." },
    { number: 5, kind: "Objective", prompt: "A population pyramid with a wide base usually shows", options: ["a population that is shrinking quickly", "a falling birth rate and an ageing population", "a population with a high proportion of elderly people", "a high birth rate and a young population"], answer: "D", explanation: "Many children at the base indicate a high birth rate." },
    { number: 6, kind: "Objective", prompt: "A population pyramid with a narrow base usually shows", options: ["a falling birth rate and an ageing population", "a very high birth rate", "a population with very many children", "a fast-growing number of young children"], answer: "A", explanation: "Fewer children at the base indicate falling births." },
    { number: 7, kind: "Objective", prompt: "Rural-urban migration is", options: ["the movement of workers between two farms", "the movement of goods from towns to villages", "the movement of people from villages to towns", "the movement of traders between markets in a city"], answer: "C", explanation: "It refers to people moving from rural areas to urban ones." },
    { number: 8, kind: "Objective", prompt: "Which of these is a push factor in rural-urban migration?", options: ["jobs in factories in the town", "lack of jobs in the village", "electricity in the city", "better hospitals in the town"], answer: "B", explanation: "Push factors make rural life unattractive." },
    { number: 9, kind: "Objective", prompt: "Which of these is a pull factor in rural-urban migration?", options: ["insecurity and fear of attack in the village", "poor roads and no transport in the village", "low farm incomes for most families", "better schools and hospitals in the town"], answer: "D", explanation: "Pull factors draw people to towns." },
    { number: 10, kind: "Objective", prompt: "A common effect of rapid rural-urban migration is", options: ["a rise in the number of young people in villages", "an increase in the number of farmers in villages", "a fall in the number of job-seekers in towns", "overcrowding and the growth of slums in cities"], answer: "D", explanation: "Fast migration can outpace housing and services in towns." },
    { number: 11, kind: "Objective", prompt: "Sex distribution refers to", options: ["the proportion of males and females in a population", "the number of people who work on farms", "the age at which people marry", "the number of years people live"], answer: "A", explanation: "Sex distribution is the balance of males and females." },
    { number: 12, kind: "Objective", prompt: "In many countries, women outnumber men at older ages mainly because", options: ["men migrate more to cities", "women tend to live longer on average", "women are more often farmers", "women are more often employed in cities"], answer: "B", explanation: "Women often have a higher life expectancy, so more survive to old age." },
    { number: 13, kind: "Objective", prompt: "Occupational distribution shows", options: ["where people are born and where they grew up", "how people are spread across different types of work", "how many children each family has in a year", "how far people live from the nearest school or clinic"], answer: "B", explanation: "Occupational distribution is about the spread of jobs." },
    { number: 14, kind: "Objective", prompt: "Which of these is a geographical factor affecting population distribution?", options: ["the availability of water and fertile land", "the level of education of the people", "the age of the population", "the number of hospitals in the country"], answer: "A", explanation: "Water and fertile land are physical features that attract people." },
    { number: 15, kind: "Objective", prompt: "Which of these groups forms the dependent population?", options: ["all women who are not in paid work", "people aged 15 to 64 who are in work", "children under 15 and people aged 65 and over", "all people who work in towns and cities"], answer: "C", explanation: "The dependent population is children and elderly people." },
    { number: 16, kind: "Theory", prompt: "Explain what is meant by population distribution, and name the four types.", answer: "Population distribution describes how people are spread across an area or among groups. The four types are geographical distribution, which is where people live; age distribution, which is how many people are in each age group; occupational distribution, which is the types of work people do; and sex distribution, which is the proportion of males and females." },
    { number: 17, kind: "Theory", prompt: "Describe the push factors and the pull factors of rural-urban migration.", answer: "Push factors make people want to leave villages, and include poverty, lack of jobs, poor schools and hospitals, low farm incomes and insecurity. Pull factors attract people to towns, and include jobs in factories and offices, better schools and hospitals, electricity and water." },
    { number: 18, kind: "Theory", prompt: "Explain two effects of rural-urban migration on towns and two effects on villages.", answer: "In towns, migration causes overcrowding, pressure on housing and services, and the growth of slums, and it can increase unemployment when there are more job-seekers than jobs. In villages, migration can cause a shortage of young workers, so farm output may fall, and the population becomes older." },
    { number: 19, kind: "Theory", prompt: "A country has 60,000 children under 15, 150,000 people aged 15 to 64, and 30,000 people aged 65 and over. Calculate the dependency ratio, and explain what it means.", answer: "Dependants = 60,000 + 30,000 = 90,000. Dependency ratio = (90,000 ÷ 150,000) × 100 = 60. This means there are 60 dependants for every 100 working-age people, so each worker supports, on average, 0.6 of a dependant." },
    { number: 20, kind: "Theory", prompt: "Explain how climate and water supply affect the geographical distribution of population.", answer: "Areas with reliable rainfall and water supply can support farming and settlement, so they tend to attract large populations. Areas with very dry climates, such as deserts, or very wet and unhealthy swamps, are hard to farm and live in, so they usually have few people. People are therefore concentrated where water and climate make life and work possible." },
  ] as PracticeQuestion[],
};
