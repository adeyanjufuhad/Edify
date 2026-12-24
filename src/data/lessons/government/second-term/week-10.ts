import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondGovernmentWeek10: Lesson = {
  id: "ss1-second-government-week-10",
  week: "Week 10",
  title: "The legislature and the judiciary",
  subtitle: "Explain the functions of the legislature, unicameral and bicameral systems, how a bill becomes law, the functions and independence of the judiciary, and honesty in both arms.",
  source: "Written by Edify for the SS1 Second Term Government scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the main functions of the legislature.",
    "Distinguish between unicameral and bicameral legislatures.",
    "Describe the stages through which a bill passes into law.",
    "Explain the functions of the judiciary and how judges are selected.",
    "Explain judicial independence, its reasons, and the factors that limit it.",
  ],
  sections: [
    {
      heading: "1. Functions of the legislature",
      paragraphs: [
        "The legislature is the law-making body of the state. Its first function is to make laws for the whole country or, in a federation, for its own level of government. Laws are passed only after debate and voting, so that the views of the representatives are heard before a law takes effect.",
        "The legislature also represents the people. Members take the concerns of their constituencies to the house and speak for them. It approves the budget and the appropriation that authorise public spending, which gives it the power of the purse. It oversees the executive by questioning ministers and examining the work of government agencies. It confirms major appointments, ratifies treaties and takes part in amending the constitution.",
      ],
      points: [
        "Making laws after debate and voting.",
        "Representing the views and concerns of the people.",
        "Approving the budget and the appropriation for public spending.",
        "Overseeing the executive and questioning ministers.",
        "Confirming major appointments and ratifying treaties.",
        "Taking part in amending the constitution.",
      ],
    },
    {
      heading: "2. Unicameral and bicameral legislatures",
      paragraphs: [
        "A legislature with one chamber is called unicameral. A legislature with two chambers, usually an upper house and a lower house, is called bicameral. The choice between the two often reflects the structure of the state. Federations often use a bicameral legislature so that the constituent units are represented in the upper house. Nigeria’s National Assembly is bicameral, with a Senate of 109 members and a House of Representatives of 360 members. The Houses of Assembly of the states of Nigeria are unicameral.",
        "A bicameral legislature allows one chamber to review and check the work of the other, which slows down hasty legislation. It can represent different interests, such as the units of a federation and the people as individuals. Its weaknesses are cost, delay and the risk of deadlock between the two houses. A unicameral legislature is usually quicker and cheaper, and responsibility for decisions is clearer, but a single chamber may pass laws without a second look.",
      ],
      table: {
        caption: "Unicameral and bicameral legislatures compared",
        head: ["Feature", "Unicameral", "Bicameral"],
        rows: [
          ["Number of chambers", "One", "Two, usually an upper and a lower house"],
          ["Speed of law-making", "Usually quicker", "Often slower, because both houses must agree"],
          ["Cost", "Usually lower", "Usually higher, with more members and staff"],
          ["Checking of hasty laws", "Relies on the one chamber", "A second chamber can review the work of the first"],
          ["Nigerian example", "The State Houses of Assembly", "The National Assembly"],
        ],
      },
    },
    {
      heading: "3. How a bill becomes law",
      paragraphs: [
        "A bill is a proposal for a new law or a change to an existing law. In Nigeria, a bill passes through the National Assembly in several stages. At the first reading, the title of the bill is read and it is formally introduced, without debate on its merits. At the second reading, the general principles of the bill are debated and voted on. If the bill passes, it goes to a committee stage, where it is examined clause by clause and amendments may be made.",
        "After the committee stage, the bill is read a third time, debated and voted on as a whole. It then goes through the same stages in the other chamber. When both chambers have passed the same text, it is sent to the President for assent. If the President signs it, the bill becomes law. If the President withholds assent, the National Assembly can override the refusal by a two-thirds majority in each House.",
      ],
      points: [
        "First reading: the title is read and the bill is introduced.",
        "Second reading: the general principles are debated and voted on.",
        "Committee stage: the bill is examined clause by clause and amended.",
        "Third reading: the whole bill is debated and voted on.",
        "Passage in the other chamber, through the same stages.",
        "Assent by the President, or an override by two-thirds in each House.",
      ],
      diagram: "Draw a vertical line of six boxes from top to bottom, labelled First reading, Second reading, Committee stage, Third reading, Other chamber, and Assent. Beside the last box, draw a side arrow labelled refused, pointing to a box labelled Override by two-thirds in each House, which then points back to Law.",
    },
    {
      heading: "4. Functions of the judiciary",
      paragraphs: [
        "The judiciary is the branch of government that interprets the law and settles disputes. Its courts decide disputes between individuals, between citizens and the government, and between the different levels of government. They interpret the constitution and the laws, so that the meaning of a rule is settled by the courts when it is disputed.",
        "The judiciary also protects the fundamental rights of citizens and punishes offenders after a fair trial. Through judicial review, the courts can check the actions of the legislature and the executive and declare them unlawful or unconstitutional. In Nigeria, the Chief Justice of Nigeria heads the judiciary of the federation, and the Supreme Court is the highest court in the land.",
      ],
    },
    {
      heading: "5. Selection, status and conditions of judges",
      paragraphs: [
        "In Nigeria, judges of the superior courts are recommended for appointment by the National Judicial Council, a body within the judiciary. The President or the state Governor then makes the appointment, subject to confirmation by the Senate or by the state House of Assembly as the Constitution requires. This process is designed so that the judiciary has a voice in choosing its members, and that the legislature has a check on the choice.",
        "The status of a judge brings conditions and privileges. A judge must meet minimum qualifications, serve under a retirement age set by law and enjoy security of tenure, which means that a judge cannot be removed arbitrarily during service. Judges’ remuneration is protected by law, and they are generally immune from civil suits for things done in the course of their judicial work. These conditions help a judge decide cases without fear or favour.",
      ],
    },
    {
      heading: "6. Judicial independence and the factors that limit it",
      paragraphs: [
        "Judicial independence means that judges decide cases according to the law and the evidence, free from pressure from the government, the legislature, the parties or the public. It is necessary because the courts protect the rights of citizens against the powerful and must be seen as impartial. Independence depends on security of tenure, financial arrangements that the executive cannot use to punish judges, appointments on merit, and freedom to give judgments without interference.",
        "Several factors limit judicial independence. If the executive controls the funding of the courts, it can delay or reduce the money that the judiciary needs. If the executive or the legislature controls the appointment, promotion or removal of judges, judges may feel pressure to favour them. Corruption, political interference, delayed or ignored judgments, poor working conditions and large case backlogs also weaken the courts.",
      ],
      table: {
        caption: "Support for and limits on judicial independence",
        head: ["Supports independence", "Limits independence"],
        rows: [
          ["Security of tenure during service", "Executive control of the funding of the courts"],
          ["Appointments made on merit after screening", "Political pressure over appointment, promotion or removal"],
          ["Freedom to give judgments without interference", "Corruption and delayed or ignored judgments"],
          ["Protected remuneration set by law", "Poor working conditions and large case backlogs"],
        ],
      },
    },
    {
      heading: "7. Honesty, integrity and resource control in the two arms",
      paragraphs: [
        "Members of the legislature and judges must both act with honesty and integrity. Legislators must declare their assets, avoid conflicts of interest and refuse bribes, because a vote that is bought betrays the people. Judges must decide cases on the law and the evidence, disclose any interest that could affect their impartiality, and avoid any favour from parties before them. The Code of Conduct Bureau and the discipline procedures of the National Judicial Council are among the bodies that set and enforce these standards in Nigeria.",
        "On resource control, the legislature approves the budget that funds the work of the whole government, including the courts. The judiciary receives its money through this appropriation. This means that the legislature controls the purse, but it must also respect the independence of the courts, because a legislature that starves the courts of funds can weaken their ability to check the other branches.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Nigeria’s National Assembly is bicameral, with a Senate of 109 members and a House of Representatives of 360 members.",
    "The Houses of Assembly of Nigeria’s states are unicameral.",
    "A bill passes through first reading, second reading, committee stage and third reading in each chamber before assent.",
    "The President may withhold assent to a bill, and a two-thirds majority in each House can override the refusal.",
    "In Nigeria, judges of the superior courts are recommended by the National Judicial Council and confirmed as the Constitution requires.",
    "Security of tenure protects a judge from being removed arbitrarily during service.",
  ],
  summary:
    "The legislature makes laws, represents the people, approves the budget, oversees the executive and confirms major appointments. A bicameral legislature has two chambers, and a bill passes through several stages before it becomes law. The judiciary interprets the law, settles disputes and protects rights, and its independence depends on security of tenure and funding that the executive cannot use to pressure judges. Both arms must act with honesty and integrity, and the legislature controls the purse that funds the courts.",
  quick: {
    intro: "Week 10 revision sheet. The legislature, how a bill becomes law, and the judiciary.",
    blocks: [
      {
        heading: "1. Legislature",
        points: [
          "Functions: law-making, representation, budget approval, oversight, confirmation of appointments.",
          "Unicameral: one chamber. Bicameral: two chambers. Nigeria: National Assembly is bicameral.",
        ],
      },
      {
        heading: "2. Stages of a bill",
        points: [
          "First reading, second reading, committee stage, third reading.",
          "Passage in the other chamber, then assent by the President.",
        ],
        warning: "The President may withhold assent; a two-thirds majority in each House can override it.",
      },
      {
        heading: "3. Judiciary and independence",
        points: [
          "Functions: interpret the law, settle disputes, protect rights, judicial review.",
          "Independence: security of tenure, protected funding, appointments on merit.",
        ],
      },
    ],
    likely: [
      { question: "Name two functions of the legislature.", answer: "Making laws, approving the budget, representing the people, overseeing the executive, or confirming appointments." },
      { question: "What is a bicameral legislature?", answer: "A legislature with two chambers, usually an upper house and a lower house." },
      { question: "What is the first reading of a bill?", answer: "The reading of its title and its formal introduction, without debate on its merits." },
      { question: "What is the committee stage?", answer: "The stage at which a bill is examined clause by clause and amended." },
      { question: "What is security of tenure?", answer: "Protection from being removed arbitrarily while a judge is in service." },
      { question: "What is judicial review?", answer: "The power of courts to examine whether government actions are lawful or constitutional." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which of these is a function of the legislature?", options: ["carrying out the daily tasks of ministries", "making laws for the whole country", "trying criminal cases in the High Court", "preparing the annual budget for the cabinet"], answer: "B", explanation: "Law-making is the primary function of the legislature, while ministries carry out policy and the executive prepares the budget." },
    { number: 2, kind: "Objective", prompt: "A legislature with two chambers is called", options: ["unicameral", "bicameral", "federal", "confederal"], answer: "B", explanation: "Bicameral means two chambers, usually an upper and a lower house." },
    { number: 3, kind: "Objective", prompt: "Nigeria’s National Assembly is", options: ["a council of traditional rulers", "unicameral, with one chamber of 360 members", "a single chamber of 109 members", "bicameral, with a Senate and a House of Representatives"], answer: "D", explanation: "The National Assembly has a Senate and a House of Representatives under the 1999 Constitution." },
    { number: 4, kind: "Objective", prompt: "The Senate of Nigeria’s National Assembly has", options: ["360 members", "109 members", "36 members", "774 members"], answer: "B", explanation: "The Senate has 109 members, and the House of Representatives has 360." },
    { number: 5, kind: "Objective", prompt: "Each state of Nigeria has how many senators?", options: ["six", "two", "one", "three"], answer: "D", explanation: "Each state has three senators, so the states are equally represented in the Senate." },
    { number: 6, kind: "Objective", prompt: "A merit of a bicameral legislature is that a second chamber", options: ["can review and check hasty bills", "passes laws faster because it has more members", "removes the need for any committees", "has no members elected by the people"], answer: "A", explanation: "A second chamber gives an additional check on the work of the first chamber." },
    { number: 7, kind: "Objective", prompt: "The stage at which the general principles of a bill are debated is called", options: ["committee stage", "first reading", "second reading", "assent"], answer: "C", explanation: "At the second reading, the general principles of the bill are debated and voted on." },
    { number: 8, kind: "Objective", prompt: "At which stage is a bill examined in detail, clause by clause, with amendments?", options: ["committee stage", "first reading", "second reading", "the head of state’s assent"], answer: "A", explanation: "The committee stage is where the detailed examination and amendment of the bill takes place." },
    { number: 9, kind: "Objective", prompt: "The first reading of a bill is", options: ["the detailed examination of each clause", "the final vote on the bill", "the reading of its title, with no debate on its merits", "the signing of the bill by the head of state"], answer: "C", explanation: "At the first reading the bill is introduced by its title, and its merits are not yet debated." },
    { number: 10, kind: "Objective", prompt: "In Nigeria, judges of the superior courts are recommended for appointment by", options: ["the Code of Conduct Bureau", "the Electoral Commission", "the National Judicial Council", "the Revenue Mobilisation, Allocation and Fiscal Commission"], answer: "C", explanation: "The National Judicial Council recommends candidates for appointment as judges of the superior courts." },
    { number: 11, kind: "Objective", prompt: "Security of tenure for a judge means", options: ["a judge can be moved to another court whenever the executive chooses", "a judge is elected every four years", "a judge serves at the pleasure of the legislature", "a judge cannot be removed arbitrarily during service"], answer: "D", explanation: "Security of tenure protects a judge from arbitrary removal, which supports independence." },
    { number: 12, kind: "Objective", prompt: "Which of these is a factor that limits judicial independence?", options: ["judges serve for fixed and protected terms", "the executive controls the funding of the courts", "judgments are published openly", "appointments are made on merit after screening"], answer: "B", explanation: "If the executive controls the courts’ funding, it can pressure the judiciary." },
    { number: 13, kind: "Objective", prompt: "Judicial review means", options: ["the appeal of a case to the legislature", "the review of judges by voters at a general election", "the power of courts to examine government acts for legality", "the appointment of judges by a vote of citizens"], answer: "C", explanation: "Judicial review lets the courts check whether acts of government are lawful or constitutional." },
    { number: 14, kind: "Objective", prompt: "Which court is the highest in Nigeria?", options: ["the National Industrial Court", "the Federal High Court", "the Court of Appeal", "the Supreme Court"], answer: "D", explanation: "The Supreme Court is the highest court in Nigeria." },
    { number: 15, kind: "Objective", prompt: "Which of these is a function of the judiciary?", options: ["making the annual budget for the state", "interpreting the law and settling disputes", "commanding the armed forces", "appointing ministers to the cabinet"], answer: "B", explanation: "Interpreting the law and settling disputes are core functions of the courts." },
    { number: 16, kind: "Theory", prompt: "Explain four functions of the legislature.", answer: "The legislature makes laws after debate and voting. It represents the views and concerns of the people. It approves the budget and the appropriation that authorise public spending. It oversees the executive by questioning ministers and examining government agencies, and it confirms major appointments." },
    { number: 17, kind: "Theory", prompt: "Distinguish between unicameral and bicameral legislatures, and give one merit of each.", answer: "A unicameral legislature has one chamber, while a bicameral legislature has two. A merit of a unicameral legislature is that it is usually quicker and cheaper, with clearer responsibility for decisions. A merit of a bicameral legislature is that a second chamber can review and check hasty laws, and can represent the units of a federation." },
    { number: 18, kind: "Theory", prompt: "Describe the stages through which a bill passes into law in Nigeria.", answer: "A bill is first read, when its title is introduced. At the second reading its general principles are debated and voted on. At the committee stage it is examined clause by clause and amended, and at the third reading the whole bill is debated and voted on. It then passes through the same stages in the other chamber, and when both chambers agree, the President gives assent. If assent is withheld, a two-thirds majority in each House can override the refusal." },
    { number: 19, kind: "Theory", prompt: "Explain how judges are selected in Nigeria and why judicial independence matters.", answer: "Judges of the superior courts are recommended by the National Judicial Council, and the President or the state Governor appoints them, subject to confirmation by the Senate or the state House of Assembly as the Constitution requires. Judicial independence matters because judges must decide cases on the law and evidence and protect the rights of citizens against the powerful, free from pressure." },
    { number: 20, kind: "Theory", prompt: "Explain why both legislators and judges must act with honesty and integrity, giving one example for each.", answer: "Honesty protects the trust that the people place in both arms. A legislator must declare assets and refuse bribes, because a vote that is bought betrays the people. A judge must decide on the law and evidence and disclose any interest that could affect impartiality, rather than favour a party." },
  ] as PracticeQuestion[],
};
