import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondEconomicsWeek10: Lesson = {
  id: "ss1-second-economics-week-10",
  week: "Week 10",
  title: "The labour market: labour force, efficiency and mobility of labour",
  subtitle: "Define the labour force, calculate participation and unemployment rates, explain the efficiency and mobility of labour, and list the factors that affect the size of the labour force.",
  source: "Written by Edify for the SS1 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define the labour force and identify who is not part of it.",
    "Calculate the labour force participation rate and the unemployment rate.",
    "Explain the efficiency of labour and the factors that affect it.",
    "Explain geographical and occupational mobility of labour and the barriers to each.",
    "Explain how age, sex, occupation and education affect the size of the labour force.",
  ],
  sections: [
    {
      heading: "1. What the labour market is",
      paragraphs: [
        "The labour market is the place, real or abstract, where workers offer their labour and employers demand it. Like other markets, it is shaped by demand and supply. The price of labour is the wage or salary paid for work. When many people are looking for few jobs, wages tend to fall; when jobs are plentiful and workers scarce, wages tend to rise.",
      ],
    },
    {
      heading: "2. The concept of labour force",
      paragraphs: [
        "The labour force is the number of people of working age who are either in employment or actively seeking work. It is made up of two groups: the employed and the unemployed. Working age is usually taken as 15 to 64, though definitions vary between countries.",
        "People who are not in the labour force include students studying full time, people who stay at home to care for family, people who are retired, and people who are unable to work because of illness or disability. They are not counted in the labour force because they are not available for work or are not looking for it.",
      ],
      points: [
        "Labour force = employed + unemployed (people actively seeking work).",
        "Not in the labour force: full-time students, homemakers, retired people, the long-term sick.",
      ],
    },
    {
      heading: "3. Worked example: rates from labour force figures",
      paragraphs: [
        "Two rates are common in this topic. The labour force participation rate is the share of the working-age population that is in the labour force. The unemployment rate is the share of the labour force that is unemployed.",
        "Labour force participation rate = (labour force ÷ working-age population) × 100. Unemployment rate = (unemployed ÷ labour force) × 100.",
      ],
      table: {
        caption: "Worked example: a working-age population of 135,000",
        head: ["Item", "Working", "Result"],
        rows: [
          ["Employed", "Given", "90,000"],
          ["Unemployed (seeking work)", "Given", "10,000"],
          ["Labour force", "90,000 + 10,000", "100,000"],
          ["Not in the labour force", "135,000 − 100,000", "35,000"],
          ["Participation rate", "(100,000 ÷ 135,000) × 100", "74.1 per cent"],
          ["Unemployment rate", "(10,000 ÷ 100,000) × 100", "10 per cent"],
        ],
      },
    },
    {
      heading: "4. Efficiency of labour",
      paragraphs: [
        "The efficiency of labour, also called labour productivity, is the output each worker produces in a given time. It depends on the skills, education and training of workers, their health and motivation, the tools and machines they use, and the working conditions and management they face. A labour force that is well trained and well equipped produces more goods and services, which raises incomes.",
      ],
      points: [
        "Skills, education and training raise efficiency.",
        "Health, motivation, tools and good management also raise efficiency.",
      ],
    },
    {
      heading: "5. Mobility of labour",
      paragraphs: [
        "Mobility of labour is how easily workers can move to where jobs are, or change to different jobs. Geographical mobility is the ability to move from one place to another. Occupational mobility is the ability to move from one type of job to another, usually by acquiring new skills.",
        "Barriers to geographical mobility include the cost of transport and housing in a new area, family ties, lack of information about jobs elsewhere, and insecurity. Barriers to occupational mobility include lack of qualifications, the cost of training, and the time needed to learn a new trade. Low mobility can leave jobs unfilled in one area while people are unemployed in another.",
      ],
      table: {
        caption: "Two kinds of labour mobility",
        head: ["Type", "What it means", "Example barrier"],
        rows: [
          ["Geographical", "Moving to where the jobs are", "High cost of moving and housing"],
          ["Occupational", "Changing from one type of job to another", "Lack of training or qualifications"],
        ],
      },
    },
    {
      heading: "6. Factors affecting the size of the labour force",
      paragraphs: [
        "Age: the labour force is largest when many people are of working age. Children below working age and older people who have retired are not in the labour force, so an ageing population can shrink it.",
        "Sex: the number of women who take up paid work affects the size of the labour force. Social customs, childcare and access to education can all change how many women participate.",
        "Occupation: the number and types of jobs available affect who joins the labour force. When there are many jobs in a sector, more people are likely to enter it.",
        "Education: education delays entry into work for many young people, but it also raises skills. Better-educated workers are more likely to find employment and to be productive once they enter the labour force.",
      ],
      points: [
        "Age: how many people are of working age.",
        "Sex: how many women take up paid work.",
        "Occupation: the number and types of jobs available.",
        "Education: the time spent in school and the skills gained.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The labour force is the employed plus the unemployed who are actively seeking work.",
    "Full-time students and homemakers are not counted in the labour force.",
    "Unemployment rate uses the labour force as the divisor, not the working-age population.",
    "Labour efficiency means the output each worker produces in a given time.",
    "Geographical mobility is moving to where jobs are; occupational mobility is changing types of work.",
    "Age, sex, occupation and education each affect the size of the labour force.",
  ],
  summary:
    "The labour force is the number of working-age people who are employed or actively seeking work. The participation rate divides the labour force by the working-age population, and the unemployment rate divides the unemployed by the labour force. Labour efficiency is the output each worker produces, and mobility is how easily workers move between places and types of work. Age, sex, occupation and education all affect how large the labour force is.",
  quick: {
    intro: "Week 10 revision sheet. The labour force, the two rates, efficiency and mobility of labour, and the factors affecting the labour force.",
    blocks: [
      {
        heading: "1. Labour force",
        points: [
          "Labour force = employed + unemployed (seeking work).",
          "Not in the labour force: full-time students, homemakers, retired, long-term sick.",
        ],
      },
      {
        heading: "2. Rates",
        points: [
          "Participation rate = (labour force ÷ working-age population) × 100.",
          "Unemployment rate = (unemployed ÷ labour force) × 100.",
        ],
        warning: "The unemployment rate uses the labour force as its base. Using the working-age population gives a wrong answer.",
      },
      {
        heading: "3. Labour efficiency and mobility",
        points: [
          "Efficiency: output per worker, raised by skills, training and tools.",
          "Geographical mobility: moving to where jobs are.",
          "Occupational mobility: changing type of job.",
        ],
      },
    ],
    likely: [
      { question: "What is the labour force?", answer: "The employed plus the unemployed who are actively seeking work, among people of working age." },
      { question: "Is a full-time student in the labour force?", answer: "No, a full-time student is not counted in the labour force." },
      { question: "How is the unemployment rate calculated?", answer: "(Unemployed ÷ labour force) × 100." },
      { question: "What is efficiency of labour?", answer: "The output each worker produces in a given time." },
      { question: "What is geographical mobility of labour?", answer: "The ability of workers to move to places where jobs are." },
      { question: "Name one factor that affects the size of the labour force.", answer: "Age, sex, occupation or education." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The labour force of a country consists of", options: ["only people who hold a government job", "all people in the country, including children and the old", "people of working age who are employed or actively seeking work", "only people who are paid by the government"], answer: "C", explanation: "The labour force is the employed plus those actively seeking work." },
    { number: 2, kind: "Objective", prompt: "A full-time student is", options: ["employed in a full-time job", "not in the labour force", "unemployed and looking for work", "self-employed as a trader"], answer: "B", explanation: "A full-time student is not working or seeking work, so is outside the labour force." },
    { number: 3, kind: "Objective", prompt: "The labour force participation rate is calculated as", options: ["(working-age population ÷ labour force) × 100", "(unemployed ÷ working-age population) × 100", "(employed ÷ unemployed) × 100", "(labour force ÷ working-age population) × 100"], answer: "D", explanation: "It shows what share of working-age people are in the labour force." },
    { number: 4, kind: "Objective", prompt: "The unemployment rate is calculated as", options: ["(employed ÷ labour force) × 100", "(unemployed ÷ working-age population) × 100", "(unemployed ÷ labour force) × 100", "(labour force ÷ unemployed) × 100"], answer: "C", explanation: "The unemployed are divided by the labour force, not the whole working-age population." },
    { number: 5, kind: "Objective", prompt: "A working-age population of 135,000 has a labour force of 100,000, of whom 10,000 are unemployed. The unemployment rate is", options: ["10 per cent", "7.4 per cent", "11.1 per cent", "74.1 per cent"], answer: "A", explanation: "(10,000 ÷ 100,000) × 100 = 10 per cent." },
    { number: 6, kind: "Objective", prompt: "In the same population of 135,000 with a labour force of 100,000, the participation rate is", options: ["74.1 per cent", "25.9 per cent", "7.4 per cent", "100 per cent"], answer: "A", explanation: "(100,000 ÷ 135,000) × 100 = 74.1 per cent to one decimal place." },
    { number: 7, kind: "Objective", prompt: "Efficiency of labour refers to", options: ["the number of hours a worker is paid for each week", "the output each worker produces, given skills, training and tools", "the total number of workers in the public sector", "the amount of tax paid by workers each year"], answer: "B", explanation: "Efficiency measures output per worker." },
    { number: 8, kind: "Objective", prompt: "Geographical mobility of labour means", options: ["the number of workers who retire early each year", "the ability of workers to change their jobs", "the ability of workers to move to where jobs are", "the wages workers receive for each hour worked"], answer: "C", explanation: "Geographical mobility is movement between places for work." },
    { number: 9, kind: "Objective", prompt: "Occupational mobility of labour means", options: ["the number of job vacancies in each sector", "the ability of workers to move to a new town for work", "the number of workers who are self-employed", "the ability of workers to change from one type of job to another"], answer: "D", explanation: "Occupational mobility is a change of type of work." },
    { number: 10, kind: "Objective", prompt: "A factor that reduces the geographical mobility of labour is", options: ["good road networks linking the towns", "high cost of transport and housing in the new area", "free transport for all workers every day", "a shortage of workers in the area"], answer: "B", explanation: "High moving and housing costs stop workers relocating." },
    { number: 11, kind: "Objective", prompt: "Education tends to affect the labour force by", options: ["raising the skill level of workers", "lowering the value of workers’ skills", "raising the cost of training for employers", "making every worker a self-employed trader"], answer: "A", explanation: "Education raises skills and productivity." },
    { number: 12, kind: "Objective", prompt: "Which group is normally outside the labour force because of age?", options: ["people aged 40 to 50", "young adults in their twenties", "children below working age", "people aged 30 to 60"], answer: "C", explanation: "Children below working age are not part of the labour force." },
    { number: 13, kind: "Objective", prompt: "Which factor is most likely to increase the size of a country’s labour force?", options: ["a fall in the number of working-age people", "more people leaving the labour force to retire early", "an increase in the number of women seeking paid work", "more people leaving the country for good"], answer: "C", explanation: "More people seeking work adds to the labour force." },
    { number: 14, kind: "Objective", prompt: "How does the type of occupation available affect the size of the labour force?", options: ["through the number of years of schooling each worker has", "through the trade union membership of the workers", "through the number of people who retire each year", "through the pay and number of jobs available in each type of work"], answer: "D", explanation: "Available jobs and their pay attract or discourage people from entering the labour force." },
    { number: 15, kind: "Objective", prompt: "A country’s labour force is likely to be larger when", options: ["the proportion of children is very high", "the proportion of working-age people is high", "the proportion of elderly people is very high", "almost everyone is in full-time education"], answer: "B", explanation: "A large working-age group provides more potential workers." },
    { number: 16, kind: "Theory", prompt: "Define the labour force, and state who is not included in it.", answer: "The labour force is the number of people of working age who are either employed or actively seeking work, made up of the employed and the unemployed. People not included are full-time students, people who stay at home to care for family, retired people, and people who are unable to work because of illness or disability, since they are not available for work or not looking for it." },
    { number: 17, kind: "Theory", prompt: "Explain the efficiency of labour, and give three factors that affect it.", answer: "The efficiency of labour is the output each worker produces in a given time. Three factors that affect it are the skills and training of workers, the tools and machines they use, and their health and motivation. Good management and working conditions also affect efficiency." },
    { number: 18, kind: "Theory", prompt: "Explain geographical and occupational mobility of labour, with one barrier to each.", answer: "Geographical mobility is the ability of workers to move to places where jobs are available, and a barrier is the high cost of transport and housing in a new area. Occupational mobility is the ability of workers to change from one type of job to another, and a barrier is the lack of training or qualifications needed for the new job." },
    { number: 19, kind: "Theory", prompt: "A country has a working-age population of 200,000, of whom 120,000 are employed and 15,000 are unemployed and seeking work. Calculate the labour force, the participation rate and the unemployment rate.", answer: "Labour force = 120,000 + 15,000 = 135,000. Participation rate = (135,000 ÷ 200,000) × 100 = 67.5 per cent. Unemployment rate = (15,000 ÷ 135,000) × 100 = 11.1 per cent to one decimal place." },
    { number: 20, kind: "Theory", prompt: "Explain how education and occupation affect the size of a country’s labour force.", answer: "Education keeps many young people in school for longer, which delays their entry into the labour force, but it also raises skills, so better-educated people are more likely to find work. Occupation affects the labour force through the number and pay of jobs available in each type of work. When more jobs and higher pay are offered in a sector, more people are attracted to join the labour force." },
  ] as PracticeQuestion[],
};
