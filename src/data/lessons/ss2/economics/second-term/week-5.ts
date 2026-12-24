import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEconomicsWeek5: Lesson = {
  id: "ss2-second-economics-week-5",
  week: "Week 05",
  title: "The labour market: labour force, its size, and the efficiency and mobility of labour",
  subtitle: "Define the labour market and the labour force, list the factors that change its size, and explain the efficiency and mobility of labour.",
  source: "Written by Edify for the SS2 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Analyse the meaning of the labour market and the labour force.",
    "Enumerate the factors that affect the size of the labour force, and suggest solutions where the size is too small or too large.",
    "Describe the efficiency of labour and the ways it can be improved.",
    "Describe the types of labour mobility and why mobility matters.",
  ],
  sections: [
    {
      heading: "1. The labour market",
      paragraphs: [
        "The labour market is the arrangement through which workers offer their labour and employers demand it. Workers are the suppliers of labour and firms are the demanders. The wage is the price of labour, and it is settled through the interaction of supply and demand, as prices are in other markets.",
        "A labour market can be local, national or even international. A building contractor in one town may hire labour from the same town, while a company with branches across the country may recruit from the whole country. The conditions in each market, such as skills, pay and distance, decide who applies and who is hired.",
      ],
    },
    {
      heading: "2. The labour force",
      paragraphs: [
        "The labour force is the part of the population of working age that is willing and able to work. It includes people who are employed and people who are unemployed but actively seeking work. The exact age range used for working age is set by the law or by the national statistics office, so students should use the definition given in their own course notes.",
        "Some people are not counted in the labour force. Full-time students in school or university, full-time homemakers who do not seek paid work, people who are retired, and people who cannot work because of illness or disability are all excluded.",
      ],
    },
    {
      heading: "3. Factors affecting the size of the labour force",
      paragraphs: [
        "The size of the labour force depends on the size and age structure of the population. A country with many young people will have more people reaching working age each year. The retirement age, the school-leaving age, the level of education, cultural attitudes to paid work, especially for women, the health of the population, migration, and the wages and conditions offered by employers also affect how many people join or leave the labour force.",
        "Where the labour force is too small, a government can expand education and training, improve health services, and encourage more people to take up work. Where it is too large for the jobs available, policies that improve skills and create jobs are more suitable.",
      ],
      table: {
        caption: "Factors affecting the size of the labour force, and possible solutions",
        head: ["Factor", "Effect on the labour force", "Possible solution"],
        rows: [
          ["Population growth", "More people reach working age each year", "Create jobs and training places for new entrants"],
          ["Retirement age", "A higher age keeps more people in the labour force", "Set the age at a level suited to health and the job market"],
          ["Education and training", "Longer schooling delays entry into work", "Offer vocational and skills training alongside schooling"],
          ["Health", "Illness and disability reduce the number able to work", "Improve health services and workplace safety"],
          ["Cultural attitudes", "Limits on women’s paid work reduce the labour force", "Support flexible working and equal access to jobs"],
        ],
      },
    },
    {
      heading: "4. Efficiency of labour",
      paragraphs: [
        "The efficiency of labour is the output a worker produces in a given time, such as the number of loaves baked in an hour or the number of items sewn in a day. A worker who is more efficient produces more at the same cost, so firms and the economy gain.",
        "Efficiency depends on education and training, health, the tools and technology available, good management, motivation, and fair pay and working conditions. For example, two bakers may work in the same shop. If one has been trained in dough preparation and has a reliable oven, she will bake more loaves in an hour than the other, even though both work the same number of hours.",
      ],
    },
    {
      heading: "5. Mobility of labour",
      paragraphs: [
        "Mobility of labour is the ability of workers to move between jobs or places. There are two main types. Geographical mobility is the movement of workers from one area or region to another to find work. Occupational mobility is the movement of workers from one type of job to another, usually after training or experience.",
        "Mobility matters because it helps match workers’ skills to available jobs, reduces unemployment in areas with few jobs, and allows firms to find the workers they need. Obstacles include the cost of moving, the shortage of affordable housing, family ties, lack of information about jobs in other areas, and qualifications that are not recognised in another field.",
      ],
      table: {
        caption: "Types of labour mobility",
        head: ["Type of mobility", "Meaning", "Example"],
        rows: [
          ["Geographical", "Movement of workers from one area or region to another", "A nurse moves from a rural town to a city to take a post"],
          ["Occupational", "Movement of workers from one type of job to another", "A farmer retrains as a mobile phone repairer"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The labour force counts people of working age who are willing and able to work, whether employed or seeking work.",
    "Full-time students and full-time homemakers who do not seek paid work are not counted in the labour force.",
    "Efficiency of labour means output per worker in a given time.",
    "The two main types of labour mobility are geographical and occupational.",
    "The cost of moving and the lack of information about jobs are common obstacles to mobility.",
    "Education and training raise the efficiency of labour as well as its skills.",
  ],
  summary:
    "The labour market is where workers offer their labour and employers demand it, and the wage is the price of labour. The labour force is the working-age population that is willing and able to work, and its size depends on population, age structure, education, health, culture and employer conditions. Efficiency of labour is output per worker in a given time, and it rises with training, health, tools and good management. Mobility, either geographical or occupational, helps match workers to jobs.",
  quick: {
    intro: "Week 5 revision sheet. The labour market, the labour force, efficiency and mobility.",
    blocks: [
      {
        heading: "1. Labour market and force",
        points: [
          "Labour market: where workers offer labour and employers demand it.",
          "Labour force: working-age people willing and able to work, employed or seeking work.",
        ],
      },
      {
        heading: "2. Size and efficiency",
        points: [
          "Size: population, age structure, retirement age, education, health, culture.",
          "Efficiency: output per worker per time; improved by training, health, tools and management.",
        ],
      },
      {
        heading: "3. Mobility",
        points: [
          "Geographical: moving between areas or regions.",
          "Occupational: moving between types of job.",
        ],
        warning: "Students in full-time education are not counted in the labour force.",
      },
    ],
    likely: [
      { question: "What is the labour market?", answer: "The arrangement through which workers offer their labour and employers demand it." },
      { question: "What is the labour force?", answer: "The part of the working-age population that is willing and able to work." },
      { question: "Name two factors that affect the size of the labour force.", answer: "For example, population growth, age structure, retirement age, education, health or cultural attitudes." },
      { question: "What is efficiency of labour?", answer: "The output a worker produces in a given time." },
      { question: "What is geographical mobility of labour?", answer: "The movement of workers from one area or region to another in search of work." },
      { question: "What is occupational mobility of labour?", answer: "The movement of workers from one type of job to another." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The labour market is", options: ["a building where goods are sold to customers every day", "a bank that lends money to workers and their families", "a place or system where workers offer their labour and employers demand it", "the number of machines and tools kept in a factory building"], answer: "C", explanation: "The labour market is the system through which workers supply labour and employers demand it." },
    { number: 2, kind: "Objective", prompt: "The price of labour is", options: ["wages", "rent", "profit", "interest"], answer: "A", explanation: "Wages are the payment for labour, so they are the price of labour." },
    { number: 3, kind: "Objective", prompt: "The labour force consists of people who are", options: ["all the people living in a country", "of working age and willing and able to work", "retired", "students in school"], answer: "B", explanation: "The labour force includes working-age people who are willing and able to work, whether or not they have a job." },
    { number: 4, kind: "Objective", prompt: "Full-time students are normally not counted in the labour force because they", options: ["earn high wages from part-time work during their studies", "are over the age at which they may retire from work", "are in full-time education and not seeking paid work", "cannot be employed by any firm because of their age"], answer: "C", explanation: "A full-time student is in education and is not seeking paid work, so is not counted in the labour force." },
    { number: 5, kind: "Objective", prompt: "A rise in the retirement age is likely to", options: ["reduce the size of the labour force", "reduce the population", "have no effect on the labour force", "increase the size of the labour force"], answer: "D", explanation: "When people stay in work for longer, more of them remain in the labour force." },
    { number: 6, kind: "Objective", prompt: "Which of the following is a factor affecting the size of the labour force?", options: ["the colour of the office walls", "the brand of machine used", "population growth and age structure", "the speed of a computer"], answer: "C", explanation: "The number of people of working age depends on population size and its age structure." },
    { number: 7, kind: "Objective", prompt: "Efficiency of labour means", options: ["the output produced per worker in a given time", "the number of workers employed", "the wage paid to each worker", "the number of days a worker is absent"], answer: "A", explanation: "Efficiency is measured by how much each worker produces in a given time." },
    { number: 8, kind: "Objective", prompt: "Which of these is most likely to increase the efficiency of labour?", options: ["closing the workplace early", "reducing the number of machines", "keeping workers untrained", "training and better tools"], answer: "D", explanation: "Training and better tools let each worker produce more in the same time." },
    { number: 9, kind: "Objective", prompt: "Geographical mobility of labour means", options: ["moving from one job to another in the same town", "moving from one area or region to another to find work", "working in two jobs at the same time", "losing a job"], answer: "B", explanation: "Geographical mobility is the movement of workers between areas or regions." },
    { number: 10, kind: "Objective", prompt: "A farmer who becomes a mobile phone repairer has shown", options: ["geographical mobility", "occupational mobility", "no mobility", "industrial action"], answer: "B", explanation: "Changing from one type of job to another is occupational mobility." },
    { number: 11, kind: "Objective", prompt: "Which of these is an obstacle to labour mobility?", options: ["good transport links", "a wide range of information about jobs", "high cost of moving and of housing", "equal wages in all areas"], answer: "C", explanation: "The cost of moving and of housing discourages workers from moving to find work." },
    { number: 12, kind: "Objective", prompt: "Labour mobility matters because it", options: ["helps match workers’ skills to available jobs", "stops all unemployment in every area of the country", "reduces the efficiency of workers in their new jobs", "makes wages fall everywhere in the economy at once"], answer: "A", explanation: "When workers can move to where their skills are needed, jobs and skills are better matched." },
    { number: 13, kind: "Objective", prompt: "The labour force excludes", options: ["people seeking paid work", "people in paid employment", "people who are retired", "people who are unemployed and seeking work"], answer: "C", explanation: "Retired people are normally outside the labour force, while people seeking paid work, whether employed or unemployed, are included." },
    { number: 14, kind: "Objective", prompt: "Education and training affect the labour force mainly by", options: ["reducing the population of the country by moving people away", "removing the need for workers to be paid a wage at all", "improving the skills and productivity of workers", "stopping workers from migrating to other countries for work"], answer: "C", explanation: "Education and training increase the skills of workers, so each worker is more productive." },
    { number: 15, kind: "Objective", prompt: "The health of workers affects the labour market because", options: ["poor health reduces the efficiency and productivity of workers", "it has no effect on the output that workers produce each day", "it increases the number of hours worked by everyone in the firm", "it has no link with the size or quality of the labour force"], answer: "A", explanation: "Illness reduces the time workers can give and the output they can produce, so it lowers efficiency." },
    { number: 16, kind: "Theory", prompt: "Define the labour market and the labour force.", answer: "The labour market is the arrangement through which workers offer their labour and employers demand it, and the wage is the price of labour. The labour force is the part of the working-age population that is willing and able to work, including those who are employed and those who are unemployed and seeking work." },
    { number: 17, kind: "Theory", prompt: "State four factors that affect the size of the labour force.", answer: "Any four of: population size; age structure of the population; the retirement age; the school-leaving age or level of education; health of the population; cultural attitudes to paid work, especially for women; migration; and the wages and working conditions offered." },
    { number: 18, kind: "Theory", prompt: "Explain the meaning of efficiency of labour, and give two ways of improving it.", answer: "Efficiency of labour is the output a worker produces in a given time. It can be improved by training and education, which raise skills, and by providing better tools and technology. Better health, good management and fair pay also raise it." },
    { number: 19, kind: "Theory", prompt: "Explain what is meant by occupational mobility and geographical mobility, and give one example of each.", answer: "Occupational mobility is the movement of workers from one type of job to another, for example a teacher who becomes an accountant after training. Geographical mobility is the movement of workers from one area or region to another, for example a trader who moves from a village to a city to find work." },
    { number: 20, kind: "Theory", prompt: "Describe two obstacles to labour mobility, and suggest one way to reduce each.", answer: "One obstacle is the high cost of moving and of housing, which can be reduced by transport allowances or affordable housing schemes. Another is the lack of information about jobs in other areas, which can be reduced by job information centres and online job boards." },
  ] as PracticeQuestion[],
};
