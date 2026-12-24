import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondGovernmentWeek3: Lesson = {
  id: "ss1-second-government-week-3",
  week: "Week 03",
  title: "The presidential system of government",
  subtitle: "Define the presidential system, describe its characteristics, show how public resources are controlled under it, and weigh its advantages and disadvantages.",
  source: "Written by Edify for the SS1 Second Term Government scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define the presidential system of government.",
    "Describe the main characteristics of a presidential system.",
    "Explain how public resources are controlled under a presidential system.",
    "Discuss the advantages and disadvantages of the presidential system.",
    "Describe how the presidential system works in Nigeria under the 1999 Constitution.",
  ],
  sections: [
    {
      heading: "1. What the presidential system is",
      paragraphs: [
        "In a presidential system, one person, the President, is both the head of state and the head of government. The President is the public face of the country and its political leader, and also the person who directs the day-to-day work of government. The President is elected separately from the legislature, and does not need the legislature’s support to remain in office.",
        "The executive and the legislature are separate branches of government. Each has its own powers and its own source of authority, usually the voters. This separation is the central idea of the system. The United States, Ghana and Nigeria are examples of countries that use a presidential system.",
      ],
    },
    {
      heading: "2. Main characteristics",
      paragraphs: [
        "The first characteristic is the separation of powers. The President does not sit in the legislature and cannot be dismissed by a vote of no confidence from it. The second characteristic is a fixed term. The President serves for a set period, and the term does not end just because the legislature loses confidence in the government. The third characteristic is checks and balances, in which each branch can limit the other.",
        "In Nigeria, the President is elected by a direct vote of the people. To win, a candidate must receive a majority of the valid votes and at least one-quarter of the votes cast in each of at least two-thirds of the states. The President serves a four-year term and may be elected for no more than two terms. Ministers are appointed by the President and must be confirmed by the Senate. The President may be removed by impeachment for gross misconduct, not by a vote of no confidence.",
      ],
      points: [
        "Separation of powers between the executive and the legislature.",
        "A fixed term of office.",
        "Checks and balances between the branches.",
        "The President is head of state and head of government.",
        "Ministers are not removed by a vote of no confidence.",
      ],
    },
    {
      heading: "3. Checks and balances",
      paragraphs: [
        "Each branch checks the other. The legislature approves the budget, confirms major appointments, and can impeach the President for gross misconduct. The President can refuse to sign a bill, which is called withholding assent. The legislature can override that refusal if each House passes the bill again with a two-thirds majority. The courts can declare an action of either branch unconstitutional.",
        "This system is meant to stop any one person or branch from gaining too much power. Each branch needs the cooperation or at least the restraint of the others. When the branches work well together, government is stable. When they disagree sharply, progress can slow down.",
      ],
    },
    {
      heading: "4. Resource control in a presidential system",
      paragraphs: [
        "The President, as head of the executive, prepares the annual budget and presents it to the legislature. The legislature examines the budget, can amend it, and passes the appropriation law that authorises the spending. Once the money is appropriated, the executive spends it through its ministries and agencies, and must spend it only for the purposes the legislature has approved.",
        "An independent auditor checks the public accounts after spending. In Nigeria, the Auditor-General of the Federation audits the accounts of the federal government and reports to the National Assembly. This structure means that control over public money is shared: the executive proposes and spends, the legislature approves and oversees, and the auditor checks. Weak oversight at any stage can allow waste or misuse of public funds.",
      ],
      diagram: "Draw a loop with four boxes: Executive proposes the budget, Legislature approves the appropriation, Executive spends the money, Auditor checks the accounts. Draw arrows joining the boxes in order and a return arrow from the last box to the first, labelled next year.",
    },
    {
      heading: "5. Advantages and disadvantages",
      paragraphs: [
        "The presidential system has clear strengths. A fixed term gives stability, so that government continues for a known period and policies can be planned ahead. The voters choose the President directly, which gives the office a clear mandate. Responsibility is clear, because one person leads the executive. Separation of powers reduces the risk that one branch will dominate the others.",
        "It also has weaknesses. When the executive and the legislature are controlled by opposing groups, deadlock can occur, and important bills or budgets may be delayed. A President who performs poorly cannot be removed simply because the legislature loses confidence, so the system depends on the impeachment process, which is difficult to use. A strong President may also be tempted to rule in a personal way if checks are weak.",
      ],
      table: {
        caption: "Advantages and disadvantages of the presidential system",
        head: ["Advantages", "Disadvantages"],
        rows: [
          ["A fixed term gives stability and predictable government", "Deadlock can occur when the two branches disagree"],
          ["Voters choose the President directly", "A poor President is hard to remove"],
          ["Responsibility for the executive is clear", "Important bills and budgets may be delayed"],
          ["Separation of powers limits the power of each branch", "A strong President may rule in a personal way if checks are weak"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "In a presidential system, the President is both head of state and head of government.",
    "The President is not removed by a vote of no confidence from the legislature.",
    "In Nigeria, the President must win at least one-quarter of the votes cast in each of at least two-thirds of the states, as well as a majority.",
    "In Nigeria, ministers are appointed by the President and must be confirmed by the Senate.",
    "In Nigeria, the President can withhold assent to a bill, and a two-thirds majority in each House can override the refusal.",
    "The Auditor-General of the Federation audits public accounts and reports to the National Assembly.",
  ],
  summary:
    "In a presidential system, the President is head of state and head of government, and is elected separately from the legislature. The executive and the legislature are separate branches, with a fixed term and checks and balances between them. Public money is proposed by the executive, approved by the legislature and audited independently. The system gives stability and a clear chain of responsibility, but it can produce deadlock and make a poor leader hard to remove.",
  quick: {
    intro: "Week 3 revision sheet. The presidential system, with Nigeria as the example.",
    blocks: [
      {
        heading: "1. Meaning and characteristics",
        points: [
          "The President is both head of state and head of government.",
          "Separation of powers and a fixed term.",
          "Checks and balances between the branches.",
        ],
      },
      {
        heading: "2. Resource control",
        points: [
          "The executive proposes the budget.",
          "The legislature approves the appropriation.",
          "An auditor checks the public accounts.",
        ],
      },
      {
        heading: "3. Advantages and disadvantages",
        points: [
          "Advantage: stability and a clear chain of responsibility.",
          "Disadvantage: deadlock and difficulty of removing a poor President.",
        ],
        warning: "The President is removed by impeachment, not by a vote of no confidence.",
      },
    ],
    likely: [
      { question: "What is the presidential system?", answer: "A system in which one person, the President, is both head of state and head of government, and is elected separately from the legislature." },
      { question: "What is a fixed term?", answer: "A set period of office that does not end just because the legislature loses confidence in the government." },
      { question: "How long is a Nigerian President’s term?", answer: "Four years, and no person may be elected President more than twice." },
      { question: "Who approves the budget in a presidential system?", answer: "The legislature, which passes the appropriation law." },
      { question: "What is withholding assent?", answer: "When the President refuses to sign a bill passed by the legislature." },
      { question: "Give one disadvantage of the presidential system.", answer: "Deadlock can occur when the executive and the legislature disagree." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "In a presidential system, the head of state and the head of government are", options: ["the Prime Minister and the Speaker", "two separate people chosen by the legislature", "one person, the President", "a monarch and a cabinet"], answer: "C", explanation: "The President holds both offices in a presidential system." },
    { number: 2, kind: "Objective", prompt: "In Nigeria, the President is elected", options: ["by the National Assembly in a joint vote", "by the members of the cabinet after a vote", "in a direct election by the voters", "by the Chief Justice alone after screening"], answer: "C", explanation: "Nigeria’s President is elected directly by the voters, under the rules in the Constitution." },
    { number: 3, kind: "Objective", prompt: "A key feature of a presidential system is that", options: ["the legislature can dismiss the executive by a simple vote", "the cabinet is drawn from and answers to parliament", "the head of state is always chosen by the cabinet", "the executive and the legislature are separate branches"], answer: "D", explanation: "Separation of the executive and the legislature is the central idea of the presidential system." },
    { number: 4, kind: "Objective", prompt: "In a presidential system, the executive is usually removed from office by", options: ["a referendum called by the cabinet", "a simple vote of no confidence", "a decision of the head of the army", "impeachment, under procedures in the constitution"], answer: "D", explanation: "Impeachment is the constitutional route for removing a President for gross misconduct." },
    { number: 5, kind: "Objective", prompt: "The 1999 Constitution gives Nigeria’s President a fixed term of", options: ["four years", "five years", "seven years", "life"], answer: "A", explanation: "The President serves a four-year term, renewable once, so the maximum is two terms." },
    { number: 6, kind: "Objective", prompt: "Under the 1999 Constitution, the maximum number of terms a Nigerian President may serve is", options: ["one term", "two terms", "three terms", "no limit"], answer: "B", explanation: "No person may be elected President more than twice." },
    { number: 7, kind: "Objective", prompt: "Nigeria’s President must win the election with a majority of votes and at least one-quarter of the votes cast in each of", options: ["one state chosen by lot", "every state in the federation", "at least two-thirds of the states and the Federal Capital Territory", "only the states in the south"], answer: "C", explanation: "The Constitution requires this spread of support across the states, as well as the overall majority." },
    { number: 8, kind: "Objective", prompt: "In Nigeria, ministers are", options: ["appointed by the state governors", "elected in a separate ballot by the people", "appointed by the President, then confirmed by the Senate", "chosen by the Chief Justice of Nigeria"], answer: "C", explanation: "The President nominates ministers, and the Senate must confirm them." },
    { number: 9, kind: "Objective", prompt: "The Nigerian President can refuse to sign a bill, and the National Assembly can override that refusal", options: ["by a simple majority of the Senate alone", "by a two-thirds majority in each House", "by a decision of the Supreme Court alone", "by a resolution of the state governors only"], answer: "B", explanation: "An override needs a two-thirds majority in each House of the National Assembly." },
    { number: 10, kind: "Objective", prompt: "Which body approves the annual budget in a presidential system?", options: ["the legislature, which approves the appropriation", "the head of state, after consulting the ministers", "the armed forces command, which controls the revenue", "the auditors, who approve the revenue estimates"], answer: "A", explanation: "The executive proposes the budget, and the legislature approves it through an appropriation law." },
    { number: 11, kind: "Objective", prompt: "The role of the Auditor-General of the Federation is to", options: ["audit the public accounts of the federal government", "make laws for the states and the federal capital", "appoint the Chief Justice of the Federation", "command the armed forces of the Federation"], answer: "A", explanation: "The Auditor-General checks how public money is spent and reports to the National Assembly." },
    { number: 12, kind: "Objective", prompt: "A possible disadvantage of the presidential system is", options: ["the President has no power to propose a budget", "the President can be dismissed by a simple majority in the Senate", "the President must be a member of the legislature", "deadlock when the executive and the legislature disagree"], answer: "D", explanation: "When the two branches are opposed, bills and budgets can be delayed, which is a recognised weakness." },
    { number: 13, kind: "Objective", prompt: "A possible advantage of the presidential system is", options: ["the legislature may dismiss the executive at any time", "a fixed term gives stability and predictable government", "the President holds office only until the legislature wishes", "the separation of powers is abolished"], answer: "B", explanation: "A fixed term allows government to plan ahead for the length of the term." },
    { number: 14, kind: "Objective", prompt: "A bill passed by the National Assembly becomes law in Nigeria when", options: ["the Speaker announces it in the chamber", "the President signs it, or the veto is overridden", "the Chief Justice reads it aloud in court", "the state governors vote on it"], answer: "B", explanation: "Assent by the President, or an override of a refusal by a two-thirds majority, makes the bill law." },
    { number: 15, kind: "Objective", prompt: "In a presidential system, the ministers in the cabinet", options: ["are the leaders of the largest party in parliament", "are chosen by the legislature from among its members", "cannot be removed once appointed", "serve at the pleasure of the President"], answer: "D", explanation: "The President appoints and can dismiss ministers, so they serve at the President’s pleasure." },
    { number: 16, kind: "Theory", prompt: "Define the presidential system of government and state two of its characteristics.", answer: "The presidential system is a system in which one person, the President, is both head of state and head of government. The President is elected separately from the legislature and does not depend on it to remain in office. Two characteristics are the separation of powers between the executive and the legislature, and a fixed term of office." },
    { number: 17, kind: "Theory", prompt: "Explain how public resources are controlled under a presidential system.", answer: "The President, as head of the executive, prepares the annual budget and presents it to the legislature. The legislature examines and approves the budget through an appropriation law, and the executive then spends the money only on the approved purposes. An independent auditor checks the accounts afterwards." },
    { number: 18, kind: "Theory", prompt: "Give two advantages and two disadvantages of the presidential system.", answer: "Advantages are a fixed term that gives stability and planning, and a clear chain of responsibility because one person leads the executive. Disadvantages are deadlock when the executive and the legislature disagree, and the difficulty of removing a President who performs poorly." },
    { number: 19, kind: "Theory", prompt: "Explain how checks and balances work between the President and the legislature.", answer: "The legislature approves the budget, confirms major appointments, and can impeach the President for gross misconduct. The President can withhold assent to a bill, and the legislature can override the refusal with a two-thirds majority in each House. Each branch limits the other, so neither can act without some restraint." },
    { number: 20, kind: "Theory", prompt: "Describe how the President of Nigeria is elected, how long the term lasts, and how the President may be removed.", answer: "The President is elected by a direct vote and must win a majority and at least one-quarter of the votes cast in each of two-thirds of the states. The term is four years, and no person may be elected President more than twice. The President may be removed by impeachment for gross misconduct, under the procedure in the Constitution, and not by a vote of no confidence." },
  ] as PracticeQuestion[],
};
