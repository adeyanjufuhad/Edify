import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondEconomicsWeek6: Lesson = {
  id: "ss1-second-economics-week-6",
  week: "Week 06",
  title: "Population and the census",
  subtitle: "Define population, explain what a census is for, describe the information it collects, and discuss the problems of carrying one out.",
  source: "Written by Edify for the SS1 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define population and population density.",
    "Define a population census and describe the information it collects.",
    "Explain the importance of a population census to government and business.",
    "Describe the main problems of carrying out a census.",
    "Calculate population density, sex ratio and percentages from census figures.",
  ],
  sections: [
    {
      heading: "1. What population means",
      paragraphs: [
        "The population of an area is the total number of people living there at a given time. A country has a population, and so does a town, a state or a village. Population is a stock, meaning a count taken at one moment, and it changes over time as people are born, die and move in or out.",
        "Population density is the number of people living in each unit of land area. It is found by dividing the population by the land area. A small country with many people has a high density, while a large area with few people has a low density.",
      ],
    },
    {
      heading: "2. What a census is",
      paragraphs: [
        "A population census is an official count of all the people in a country or area at a set time, together with information about them. It is usually carried out at regular intervals, often every ten years. Trained enumerators visit households and record the information on forms or electronic devices.",
        "The census collects more than a head count. It records details such as age, sex, marital status, occupation, level of education, language, and the type of housing people live in. This information is what makes the census useful for planning.",
      ],
      table: {
        caption: "Examples of information collected and what it is used for",
        head: ["Information collected", "Example use"],
        rows: [
          ["Age and sex", "Planning schools for children and health services for the elderly"],
          ["Occupation", "Planning jobs, training and the labour force"],
          ["Education level", "Planning schools, colleges and adult education"],
          ["Housing", "Planning water, electricity and sanitation"],
          ["Place of residence", "Deciding where to build roads, hospitals and markets"],
        ],
      },
    },
    {
      heading: "3. Why a census is important",
      paragraphs: [
        "Governments need census figures to plan. Without knowing how many people there are, and where and how they live, it is hard to decide how many schools, hospitals and roads are needed. Census figures are also used to share out funds among states and local areas, and to decide the boundaries of electoral constituencies so that each has a fair number of voters.",
        "Businesses use census data to judge the size of a market for a product, decide where to open a shop, and plan the workforce they need. Researchers use it to study population growth and migration over time.",
      ],
      points: [
        "Planning of schools, hospitals, roads and water supplies.",
        "Sharing of funds and drawing of electoral boundaries.",
        "Market research and business planning.",
        "Studying population growth and movement over time.",
      ],
    },
    {
      heading: "4. Problems of carrying out a census",
      paragraphs: [
        "A census is expensive and takes a long time to organise. Enumerators must be recruited and trained, and forms and transport must be paid for. Remote, flooded or insecure areas are hard to reach, so people there may be missed. People who move often, such as nomadic groups and migrant workers, may be counted twice in two places or not at all.",
        "Some people refuse to take part because they suspect the count will be used to tax them, or they do not understand why it matters. Illiteracy can make it hard for people to fill in forms correctly. Incorrect ages are common, because many people do not know their exact date of birth. Political interference, and lack of up-to-date maps and addresses, can also reduce accuracy.",
      ],
      points: [
        "Cost and time.",
        "Remote or insecure areas that are hard to reach.",
        "Double counting or omission of people who move.",
        "Refusal, suspicion and illiteracy.",
        "Inaccurate ages and out-of-date maps.",
      ],
    },
    {
      heading: "5. Working with census figures",
      paragraphs: [
        "Population density = population ÷ land area. Example: an area of 1,200 km² has 480,000 people. Density = 480,000 ÷ 1,200 = 400 persons per km².",
        "Sex ratio, for this lesson, is the number of males per 100 females. Example: a town has 48,000 males and 52,000 females. Sex ratio = (48,000 ÷ 52,000) × 100 = 92.3 males per 100 females. The number is below 100, so there are more females than males.",
        "Percentage of a group = (group ÷ total) × 100. Example: in the town above, 25,000 people out of 100,000 are under 15. Percentage = (25,000 ÷ 100,000) × 100 = 25 per cent.",
      ],
      table: {
        caption: "A worked census table for a small town",
        head: ["Group", "Number", "Working", "Result"],
        rows: [
          ["Males", "48,000", "Sex ratio = 48,000 ÷ 52,000 × 100", "92.3 males per 100 females"],
          ["Females", "52,000", "Total population = 48,000 + 52,000", "100,000 people"],
          ["Under 15", "25,000", "Percentage = 25,000 ÷ 100,000 × 100", "25 per cent"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A census is an official count with information about each person, not just a head count.",
    "Population density is population divided by land area.",
    "A census is usually taken at regular intervals, often every ten years.",
    "Double counting and omission of people who move are common census problems.",
    "Census figures help decide electoral boundaries and the sharing of funds.",
    "Inaccurate ages are a common problem, because many people do not know their exact date of birth.",
  ],
  summary:
    "Population is the total number of people in an area at a given time, and density is population divided by land area. A census is an official count, usually taken at regular intervals, that records information such as age, sex, occupation and housing. Governments and businesses use census data for planning, sharing funds, drawing electoral boundaries and market research. Carrying out a census is expensive and difficult, with problems such as hard-to-reach areas, double counting, refusal and inaccurate ages.",
  quick: {
    intro: "Week 6 revision sheet. Population, density, the census, its importance and its problems.",
    blocks: [
      {
        heading: "1. Key terms",
        points: [
          "Population: total number of people in an area at a given time.",
          "Population density: population ÷ land area.",
          "Census: official count of people with information about them.",
        ],
      },
      {
        heading: "2. Importance and problems",
        points: [
          "Importance: planning, sharing funds, electoral boundaries, business research.",
          "Problems: cost, remote areas, double counting, refusal, inaccurate ages.",
        ],
      },
      {
        heading: "3. Calculations",
        points: [
          "Density = population ÷ area.",
          "Percentage = (group ÷ total) × 100.",
        ],
        warning: "Check that the area is in the same unit throughout, such as km² and not a mix of km² and m².",
      },
    ],
    likely: [
      { question: "What is a population census?", answer: "An official count of the people in an area, with information about them." },
      { question: "What is population density?", answer: "The number of people per unit of land area." },
      { question: "Name two uses of census data.", answer: "Planning schools and hospitals, sharing funds, drawing electoral boundaries, business research." },
      { question: "Why can a census miss people?", answer: "Remote areas are hard to reach, people move, and some refuse to take part." },
      { question: "Why might a census count someone twice?", answer: "A person who moves may be recorded in both the old and the new place." },
      { question: "How often is a census taken?", answer: "At regular intervals, often every ten years." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Population is best defined as", options: ["the total land area of a country in square kilometres", "the number of births and deaths in a year across the country", "the number of people who have migrated to another country", "the total number of people living in a particular area at a given time"], answer: "D", explanation: "Population is a count of people in an area at a given moment." },
    { number: 2, kind: "Objective", prompt: "A population census is", options: ["an official count of the people in a country, with information about them", "a list of the country’s businesses and their owners and staff", "a survey of the prices of food in every local market each month", "a record of the tax paid by firms each year"], answer: "A", explanation: "A census counts people and records information about them." },
    { number: 3, kind: "Objective", prompt: "Population density is the", options: ["number of people per unit of land area", "number of births per thousand people", "total population of a country", "land area divided by the population"], answer: "A", explanation: "Density measures how many people live in each unit of land." },
    { number: 4, kind: "Objective", prompt: "An area of 1,200 km² has 480,000 people. The population density is", options: ["2.5 persons per km²", "4,000 persons per km²", "400 persons per km²", "576,000 persons per km²"], answer: "C", explanation: "480,000 ÷ 1,200 = 400 persons per km²." },
    { number: 5, kind: "Objective", prompt: "A census is useful to a government for", options: ["setting the interest rate that banks charge", "planning the number of schools and hospitals needed", "deciding the price of imported goods", "deciding the length of the school year"], answer: "B", explanation: "Knowing the number and location of people helps plan public services." },
    { number: 6, kind: "Objective", prompt: "The main reason double counting is a problem in a census is that it", options: ["makes the total population appear larger than it really is", "makes it harder to plan the census in advance", "makes people refuse to answer the questions", "reduces the number of enumerators needed"], answer: "A", explanation: "Counting a person twice inflates the total." },
    { number: 7, kind: "Objective", prompt: "Census information on age and sex helps governments to", options: ["set the minimum wage for every worker", "fix the retirement age for civil servants", "plan services for different age groups", "set the minimum age for marriage"], answer: "C", explanation: "Age and sex data show how many people need schools, health care and jobs." },
    { number: 8, kind: "Objective", prompt: "A town has 48,000 males and 52,000 females. The number of males per 100 females is", options: ["92.3", "108.3", "48", "4,000"], answer: "A", explanation: "(48,000 ÷ 52,000) × 100 = 92.3, to one decimal place." },
    { number: 9, kind: "Objective", prompt: "A census of 20,000 people finds 5,000 aged under 15. The percentage under 15 is", options: ["4 per cent", "75 per cent", "40 per cent", "25 per cent"], answer: "D", explanation: "(5,000 ÷ 20,000) × 100 = 25 per cent." },
    { number: 10, kind: "Objective", prompt: "A population census is normally carried out", options: ["every month", "once in the history of a country", "at regular intervals", "only when there is an election"], answer: "C", explanation: "Censuses are repeated at intervals, often every ten years." },
    { number: 11, kind: "Objective", prompt: "The trained people who visit households to collect census information are called", options: ["auditors", "trade unionists", "bankers", "enumerators"], answer: "D", explanation: "Enumerators collect the census information." },
    { number: 12, kind: "Objective", prompt: "A business might use census data to", options: ["set the interest rate it must pay on loans", "estimate the size of the market for a product", "calculate its profit for the year exactly", "decide its legal name"], answer: "B", explanation: "Population figures show how many potential customers live in an area." },
    { number: 13, kind: "Objective", prompt: "A census is most likely to undercount", options: ["people in large towns with fixed addresses", "nomadic groups that move frequently", "families in permanent houses", "workers in registered offices"], answer: "B", explanation: "Frequent movement makes people difficult to find and count." },
    { number: 14, kind: "Objective", prompt: "Census figures can be used to decide", options: ["the amount of tax each person must pay", "the minimum age for registering to vote", "the number of candidates each party may field", "the number of voters each electoral constituency should have"], answer: "D", explanation: "Electoral boundaries are drawn using population figures." },
    { number: 15, kind: "Objective", prompt: "Census data is most useful for planning when it is", options: ["accurate and up to date", "collected only from large towns", "updated only when a new government is elected", "based only on opinion polls"], answer: "A", explanation: "Planning depends on accurate and recent figures." },
    { number: 16, kind: "Theory", prompt: "Define population and a population census, and explain why census data is useful.", answer: "Population is the total number of people living in an area at a given time. A population census is an official count of all the people in a country or area, with information about them such as age, sex and occupation. The data is useful because governments and businesses need to know how many people there are and where they live in order to plan services, share funds and judge markets." },
    { number: 17, kind: "Theory", prompt: "Explain three uses of population census data.", answer: "First, governments use it to plan schools, hospitals, roads and water supplies in the places where people live. Second, it is used to share out funds among states and local areas and to draw electoral boundaries. Third, businesses and researchers use it to judge the size of a market and to study population growth and movement." },
    { number: 18, kind: "Theory", prompt: "Explain three problems of carrying out a population census.", answer: "Cost and time: enumerators must be recruited, trained and paid, and the count takes a long time. Remote or insecure areas are hard to reach, so people there may be missed. People who move may be counted twice or not at all, and some people refuse to take part because they fear the count is for taxation." },
    { number: 19, kind: "Theory", prompt: "A town has a population of 240,000 living in an area of 800 km². Calculate the population density, and explain what the answer tells us.", answer: "Population density = 240,000 ÷ 800 = 300 persons per km². This means that, on average, there are 300 people living in each square kilometre of the town’s land. It helps planners judge how crowded the area is and how many services it will need." },
    { number: 20, kind: "Theory", prompt: "Explain why some people refuse to take part in a census, and how this affects the planning that depends on it.", answer: "Some people refuse because they suspect the count will be used to tax them, or because they do not understand its purpose or distrust officials. If people are missed, the figures understate the population, so schools, hospitals and water supplies may be planned for fewer people than will need them. Funds and electoral boundaries based on the count may also be unfair." },
  ] as PracticeQuestion[],
};
