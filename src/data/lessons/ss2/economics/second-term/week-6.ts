import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEconomicsWeek6: Lesson = {
  id: "ss2-second-economics-week-6",
  week: "Week 06",
  title: "Supply and demand for labour, wages and unemployment",
  subtitle: "Distinguish the demand for labour from the supply of labour, show how the wage is determined, describe unemployment and its types, and explain the role of trade unions.",
  source: "Written by Edify for the SS2 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Distinguish between the demand for labour and the supply of labour.",
    "Analyse how the wage is determined where demand and supply of labour meet.",
    "Describe unemployment and its main types.",
    "Explain the meaning and objectives of a trade union.",
  ],
  sections: [
    {
      heading: "1. The demand for labour",
      paragraphs: [
        "The demand for labour is a derived demand. Firms do not want workers for their own sake; they want workers because workers help produce the goods and services that firms sell. So the demand for labour depends on the demand for the product. When a bakery’s customers buy more bread, the bakery needs more bakers.",
        "Other things equal, a firm hires fewer workers when the wage rises, because each extra worker costs more. The demand for labour also depends on productivity, the price of other factors such as machines, and taxes or subsidies on employment. A higher wage therefore reduces the quantity of labour demanded.",
      ],
    },
    {
      heading: "2. The supply of labour",
      paragraphs: [
        "The supply of labour is the number of workers willing to work at each wage. Other things equal, a higher wage usually attracts more workers into a job, or persuades people who are not working to start work, so supply rises with the wage. The supply of labour also depends on the size of the population of working age, the skills people have, wages in other occupations, and working conditions.",
      ],
    },
    {
      heading: "3. How the wage is determined",
      paragraphs: [
        "The wage is set where the demand for labour equals the supply of labour. The schedule below is an invented example, not a real wage. At a wage of ₦1,000 a day, firms demand 100 workers but only 40 are supplied, so there is a shortage of 60. Firms compete for workers and the wage rises. At ₦3,000 a day, 100 workers are supplied but firms demand only 20, so there is a surplus of 80 and the wage falls. The equilibrium wage is ₦2,000 a day, where 60 workers are demanded and 60 are supplied.",
        "Real wage means the nominal wage adjusted for changes in prices. If prices rise by 20%, a nominal wage of ₦60,000 buys goods that now cost 20% more. Its real value in the old prices is 60,000 ÷ 1.20 = ₦50,000. A real wage can therefore fall even when the nominal wage rises, if prices rise faster.",
      ],
      table: {
        caption: "Invented schedule of daily wages and labour demand and supply (for teaching only)",
        head: ["Daily wage (₦)", "Workers demanded", "Workers supplied"],
        rows: [
          ["1,000", "100", "40"],
          ["1,500", "80", "60"],
          ["2,000", "60", "60"],
          ["2,500", "40", "80"],
          ["3,000", "20", "100"],
        ],
      },
      diagram: "Draw a graph with the number of workers on the horizontal axis and the daily wage on the vertical axis. Draw a demand for labour curve sloping downward and a supply of labour curve sloping upward. Mark where they cross as the equilibrium wage and number of workers. Shade the gap above the equilibrium wage to show a surplus of labour, and the gap below it to show a shortage.",
    },
    {
      heading: "4. Unemployment",
      paragraphs: [
        "Unemployment is the position of people who are willing and able to work at the going wage but cannot find a job. People who choose not to work, students and retired people are not unemployed in this sense. Unemployment is usually measured as a percentage of the labour force.",
        "Frictional unemployment is short-term unemployment while workers move between jobs or search for a first job. It is normal in a changing economy. Structural unemployment arises when workers’ skills do not match the jobs available, or when an industry declines. Cyclical unemployment comes from a fall in total spending in the economy. Seasonal unemployment depends on the time of year, such as the off-season for farm work. Technological unemployment arises when machines replace workers.",
      ],
      table: {
        caption: "Types of unemployment",
        head: ["Type", "Main cause", "Example"],
        rows: [
          ["Frictional", "Time taken to move between jobs or to find a first job", "A graduate searching for a first job"],
          ["Structural", "Skills do not match the jobs, or an industry declines", "Typists whose skills are no longer needed in an office"],
          ["Cyclical", "Fall in total spending in the economy", "Factory workers laid off in an economic downturn"],
          ["Seasonal", "Work depends on the time of year", "Farm labourers with little work in the off-season"],
          ["Technological", "New machines replace workers", "Bank tellers replaced by automated machines"],
        ],
      },
    },
    {
      heading: "5. Trade unions",
      paragraphs: [
        "A trade union is an organisation of workers that protects and promotes their interests. Its main objectives are to bargain with employers over wages and conditions, to protect members from unfair dismissal, to give legal and welfare support, and to improve working conditions in general.",
        "Unions use collective bargaining, which means that the union negotiates with employers on behalf of all its members, rather than each worker negotiating alone. If talks fail, the union may call a strike, which is a refusal to work as a means of pressing demands. Nigeria has national federations of trade unions that represent workers in many sectors.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The demand for labour is a derived demand: firms want workers for the goods and services they help to produce.",
    "The equilibrium wage is the wage at which the demand for labour equals the supply of labour.",
    "Unemployment counts only people who are willing and able to work at the going wage but have no job.",
    "Frictional unemployment is short-term and normal in a changing economy; structural unemployment comes from a mismatch of skills.",
    "A real wage falls when prices rise faster than the nominal wage.",
    "Trade unions bargain collectively on behalf of their members, usually over wages and conditions.",
  ],
  summary:
    "The demand for labour is derived from the demand for goods and falls as the wage rises, while the supply of labour usually rises with the wage. The wage settles where demand and supply are equal, and a wage above or below that point creates a surplus or a shortage. Unemployment has five main types: frictional, structural, cyclical, seasonal and technological. Trade unions bargain collectively for their members over pay and conditions.",
  quick: {
    intro: "Week 6 revision sheet. Labour demand and supply, the wage, unemployment and trade unions.",
    blocks: [
      {
        heading: "1. Demand and supply",
        points: [
          "Demand for labour: derived; falls as the wage rises.",
          "Supply of labour: usually rises as the wage rises.",
          "Equilibrium wage: demand equals supply.",
        ],
      },
      {
        heading: "2. Unemployment",
        points: [
          "Frictional: short-term, between jobs.",
          "Structural: skills mismatch or declining industry.",
          "Cyclical: fall in total spending.",
          "Seasonal: depends on the time of year.",
          "Technological: machines replace workers.",
        ],
        warning: "Students and retired people are not unemployed in the labour market sense.",
      },
      {
        heading: "3. Trade unions",
        points: [
          "Bargain collectively for wages and conditions.",
          "Protect members; provide welfare and legal support.",
        ],
      },
    ],
    likely: [
      { question: "Why is the demand for labour called a derived demand?", answer: "Firms want labour because it helps produce the goods and services they sell." },
      { question: "What is the equilibrium wage?", answer: "The wage at which the demand for labour equals the supply of labour." },
      { question: "What does a wage above the equilibrium create?", answer: "A surplus of labour." },
      { question: "What is real wage?", answer: "The nominal wage adjusted for changes in prices." },
      { question: "What is structural unemployment?", answer: "Unemployment caused by a mismatch of skills or the decline of an industry." },
      { question: "What is collective bargaining?", answer: "Negotiation by a trade union with employers on behalf of all its members." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The demand for labour is called a derived demand because", options: ["workers demand jobs from firms", "it depends only on the wage paid to other workers", "it is set by the government", "firms want labour for the goods and services it helps to produce"], answer: "D", explanation: "Firms demand labour because it produces goods and services for sale, so the demand is derived from the demand for those goods." },
    { number: 2, kind: "Objective", prompt: "When the wage rises, all else equal, the quantity of labour demanded by firms", options: ["rises", "falls", "stays exactly the same", "becomes infinite"], answer: "B", explanation: "Each extra worker costs more when the wage rises, so firms hire fewer workers." },
    { number: 3, kind: "Objective", prompt: "When the wage rises, all else equal, the quantity of labour supplied usually", options: ["falls", "rises", "is always zero", "is fixed by law"], answer: "B", explanation: "A higher wage usually attracts more people into work, so the quantity of labour supplied rises." },
    { number: 4, kind: "Objective", prompt: "The equilibrium wage is the wage at which", options: ["the demand for labour equals the supply of labour", "the government fixes wages", "workers are paid the highest wage in the market", "firms make the most profit"], answer: "A", explanation: "At the equilibrium wage there is neither a shortage nor a surplus of labour." },
    { number: 5, kind: "Objective", prompt: "At a wage above the equilibrium wage, there is a", options: ["shortage of labour", "zero supply of labour", "perfect balance between demand and supply", "surplus of labour"], answer: "D", explanation: "At a wage above equilibrium more workers are supplied than firms demand, which is a surplus." },
    { number: 6, kind: "Objective", prompt: "Real wage is", options: ["the wage paid by cheque", "the nominal wage adjusted for changes in prices", "the highest wage in an industry", "the wage paid to trade union leaders"], answer: "B", explanation: "The real wage shows what the nominal wage can buy, after allowing for changes in prices." },
    { number: 7, kind: "Objective", prompt: "If prices rise by 20%, the real value of a nominal wage of ₦60,000 is", options: ["₦72,000", "₦60,000", "₦50,000", "₦12,000"], answer: "C", explanation: "The nominal wage is divided by 1.20, giving 60,000 ÷ 1.20 = ₦50,000 in the old prices." },
    { number: 8, kind: "Objective", prompt: "Unemployment is best described as", options: ["people willing and able to work at the going wage but without a job", "people who choose not to work because they prefer leisure time", "students who are still in school and not looking for work", "people who have retired from paid work and receive a pension"], answer: "A", explanation: "Unemployment refers to people who want to work at the going wage but cannot find a job." },
    { number: 9, kind: "Objective", prompt: "Frictional unemployment is", options: ["long-term unemployment caused by a fall in total demand", "short-term unemployment while workers move between jobs", "unemployment caused by machines", "unemployment that occurs only in the dry season"], answer: "B", explanation: "Frictional unemployment is short-term and arises while workers are changing jobs or searching for work." },
    { number: 10, kind: "Objective", prompt: "Seasonal unemployment arises because", options: ["machines replace workers on the production line over time", "firms keep too many workers on the payroll all through the year", "work depends on the time of year, such as the off-season in farming", "the skills of workers do not match the jobs that are available"], answer: "C", explanation: "Some work, such as farm work, is available only at certain times of the year." },
    { number: 11, kind: "Objective", prompt: "Technological unemployment arises when", options: ["new machines replace workers", "workers move from one town to another", "the government raises taxes", "workers take a holiday"], answer: "A", explanation: "Technological unemployment happens when machines or automation take over tasks that workers did." },
    { number: 12, kind: "Objective", prompt: "Cyclical unemployment is caused by", options: ["workers changing jobs to get better pay and conditions", "seasonal changes in the demand for farm produce", "a mismatch between the skills workers have and the jobs", "a fall in total demand for goods and services"], answer: "D", explanation: "Cyclical unemployment follows a downturn in the economy, when total spending falls." },
    { number: 13, kind: "Objective", prompt: "A main objective of a trade union is to", options: ["abolish all wages and replace them with fixed allowances", "set the prices of goods and services sold in the market", "own the factories in which their members work every day", "bargain collectively with employers over wages and conditions"], answer: "D", explanation: "Trade unions negotiate for their members over pay and working conditions." },
    { number: 14, kind: "Objective", prompt: "Collective bargaining means", options: ["a union negotiates with employers on behalf of its members", "each worker negotiates alone with the employer for pay", "the government fixes wages by decree for each industry", "employers hire workers on the same terms without any talks"], answer: "A", explanation: "Collective bargaining is negotiation between employers and a union acting for all its members." },
    { number: 15, kind: "Objective", prompt: "A strike is best described as", options: ["the transfer of workers from one region to another for work", "the sale of shares in a firm to its own employees", "an increase in production by firms that pay higher wages", "the refusal of workers to work as a way of pressing their demands"], answer: "D", explanation: "A strike is a stoppage of work by workers to press demands on their employer." },
    { number: 16, kind: "Theory", prompt: "Explain why the demand for labour is called a derived demand.", answer: "Firms do not want labour for its own sake. They want workers because workers help produce the goods and services that the firm sells. So the demand for labour depends on the demand for those goods and services." },
    { number: 17, kind: "Theory", prompt: "At a daily wage of ₦3,000, 100 workers are supplied and 20 are demanded. Explain what happens to the wage and why.", answer: "There is a surplus of 80 workers, since 100 are supplied and only 20 are demanded. Workers who cannot find jobs will accept lower wages, and firms can pay less, so the wage falls towards the equilibrium, where demand equals supply." },
    { number: 18, kind: "Theory", prompt: "Distinguish between frictional unemployment and structural unemployment, giving one cause of each.", answer: "Frictional unemployment is short-term and arises while workers move between jobs or search for their first job, for example a graduate looking for work. Structural unemployment is long-term and arises when workers’ skills do not match the jobs available, or when an industry declines." },
    { number: 19, kind: "Theory", prompt: "Describe three objectives of a trade union.", answer: "Any three of: to bargain with employers over wages; to improve working conditions; to protect members from unfair dismissal; to provide welfare and legal support to members; and to represent members in disputes with employers." },
    { number: 20, kind: "Theory", prompt: "Explain why a worker’s real wage can fall even though the nominal wage rises.", answer: "The real wage measures what the nominal wage can buy. If prices rise faster than the nominal wage, the worker can buy fewer goods and services than before, so the real wage falls even though the money wage has risen." },
  ] as PracticeQuestion[],
};
