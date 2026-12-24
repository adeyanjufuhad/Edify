import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondGovernmentWeek9: Lesson = {
  id: "ss1-second-government-week-9",
  week: "Week 09",
  title: "The executive",
  subtitle: "Explain how the executive is composed under parliamentary and presidential systems, its functions, how it is controlled, and why honesty and integrity matter in executive office.",
  source: "Written by Edify for the SS1 Second Term Government scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the composition of the executive under parliamentary and presidential systems.",
    "Explain the main functions of the executive.",
    "Explain how the executive is controlled and held accountable.",
    "Describe what honesty and integrity require of executive office holders.",
    "Explain how the executive controls and spends public resources.",
  ],
  sections: [
    {
      heading: "1. What the executive is and how it is composed",
      paragraphs: [
        "The executive is the branch of government that carries out and administers the laws and policies of the state. It is made up of the head of government and the ministers, together with the civil service that implements their decisions. Where the state has a separate head of state, that office is usually counted with the executive for ceremonial and formal purposes.",
        "In a parliamentary system, the executive is composed of the Prime Minister and the cabinet. The Prime Minister chooses the cabinet from members of the legislature, and the cabinet remains answerable to the legislature. In a presidential system, the executive is composed of the President and ministers appointed by the President. The ministers are not chosen in a separate election. In Nigeria, the President appoints ministers and the Senate confirms them, and the Vice President is elected together with the President on the same ticket.",
      ],
    },
    {
      heading: "2. Functions of the executive",
      paragraphs: [
        "The first function of the executive is to implement the laws passed by the legislature. Laws must be put into practice through ministries, agencies and public services. The second is to initiate policy and propose bills, because the executive usually understands the problems that government must solve. The third is to prepare the annual budget, which translates the policy into planned spending.",
        "The executive also manages the economy and public services, conducts foreign relations, appoints senior officials and heads of agencies, and maintains law and order through the security services. In Nigeria, the President is the Commander-in-Chief of the Armed Forces. These functions are large, and they make the executive the most visible part of government.",
      ],
      points: [
        "Implementing the laws passed by the legislature.",
        "Initiating policy and proposing bills.",
        "Preparing the annual budget.",
        "Managing the economy and public services.",
        "Conducting foreign relations and commanding the armed forces.",
        "Appointing senior officials and maintaining law and order.",
      ],
    },
    {
      heading: "3. How the executive is controlled",
      paragraphs: [
        "The executive must not be left unchecked. The legislature controls it through the approval of the budget, the confirmation of major appointments, oversight committees that examine the work of ministries, and the power to question ministers. In a parliamentary system, the legislature can also remove the government by a vote of no confidence. In a presidential system, the legislature can impeach the President for gross misconduct.",
        "The courts control the executive by reviewing its actions, and they can declare an action unlawful or unconstitutional. The citizens control it through elections, the press and civil society. Auditors and anti-corruption bodies check whether public money has been used properly. Each form of control has limits, and the strength of the control depends on how independent each body is.",
      ],
      table: {
        caption: "Ways the executive is controlled",
        head: ["Controller", "Main method of control"],
        rows: [
          ["The legislature", "Approves the budget, confirms appointments, questions ministers, and can remove the government or impeach the President"],
          ["The courts", "Review executive actions and declare unlawful or unconstitutional acts invalid"],
          ["The citizens", "Vote in elections and use the press and civil society to question government"],
          ["Auditors and anti-corruption bodies", "Check how public money is spent and investigate misuse"],
        ],
      },
    },
    {
      heading: "4. Honesty and integrity in executive office",
      paragraphs: [
        "A public office is held in trust for the people. Honesty and integrity require office holders to use their powers for public purposes and not for personal gain. A conflict of interest arises when a private interest can influence a public duty, and officers must avoid such situations or declare them. Accepting bribes, awarding contracts to relatives or hiding public money in private accounts are serious breaches of integrity.",
        "In Nigeria, the Code of Conduct Bureau deals with the declaration of assets by public officers, and the Code of Conduct Tribunal hears cases under the code. The Economic and Financial Crimes Commission and the Independent Corrupt Practices and Other Related Offences Commission investigate corruption. An officer who is found to have misused public funds may be investigated and prosecuted under the law, whatever the officer’s rank.",
      ],
    },
    {
      heading: "5. How the executive controls public resources",
      paragraphs: [
        "The executive controls public resources in several ways. It proposes the budget, which sets out the planned revenue and spending. After the legislature approves the appropriation, the executive spends the money through ministries and agencies, but only within the limits of the approved appropriation. The executive also awards public contracts, and so it must follow rules of procurement that are open and fair, to prevent waste and favouritism.",
        "Transparency is the key to the executive’s control of resources. Publishing budgets, keeping accounts, and allowing the auditor and the legislature to examine the spending all help citizens judge whether public money is being used well. Without these checks, the executive could spend resources in ways that the people never approved.",
      ],
      diagram: "Draw a flow from left to right with four steps: Executive proposes budget, Legislature approves appropriation, Executive spends within limits, Auditor and citizens check spending. Under the third step, write the note: spending above the approved amount is not allowed.",
    },
  ] as LessonSection[],
  hiddenFacts: [
    "In a parliamentary system, the Prime Minister chooses the cabinet from members of the legislature.",
    "In Nigeria, the Vice President is elected together with the President on the same ticket.",
    "In Nigeria, the President is the Commander-in-Chief of the Armed Forces.",
    "In Nigeria, the Code of Conduct Bureau handles the declaration of assets by public officers.",
    "The executive may spend public money only within the limits of the appropriation approved by the legislature.",
    "A conflict of interest arises when a private interest can influence a public duty.",
  ],
  summary:
    "The executive carries out and administers laws and policy, and it is composed differently in parliamentary and presidential systems. Its functions include implementing laws, proposing bills and the budget, and managing public services. It is controlled by the legislature, the courts, citizens and auditors, and public office requires honesty and integrity. The executive proposes the budget and spends public money, so transparency and fair procurement are essential.",
  quick: {
    intro: "Week 9 revision sheet. The executive, its functions, its control and its honesty.",
    blocks: [
      {
        heading: "1. Composition",
        points: [
          "Parliamentary: the Prime Minister and cabinet are drawn from the legislature.",
          "Presidential: the President appoints ministers; in Nigeria the Senate confirms them.",
        ],
      },
      {
        heading: "2. Functions and control",
        points: [
          "Functions: implement laws, propose bills and the budget, manage services.",
          "Control: legislature, courts, citizens, auditors and anti-corruption bodies.",
        ],
      },
      {
        heading: "3. Integrity and resources",
        points: [
          "Public office is held in trust for the people.",
          "Spending must stay within the approved appropriation.",
        ],
        warning: "A conflict of interest must be avoided or declared.",
      },
    ],
    likely: [
      { question: "What is the executive?", answer: "The branch of government that carries out and administers the laws and policies of the state." },
      { question: "Who makes up the executive in a parliamentary system?", answer: "The Prime Minister and the cabinet, drawn from the legislature." },
      { question: "Name two functions of the executive.", answer: "Implementing laws, proposing bills, preparing the budget, managing public services." },
      { question: "Who is the Commander-in-Chief of the Armed Forces in Nigeria?", answer: "The President." },
      { question: "What is a conflict of interest?", answer: "A situation in which a private interest can influence a public duty." },
      { question: "Within what limit may the executive spend public money?", answer: "Within the appropriation approved by the legislature." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "In a parliamentary system, the cabinet is usually formed from", options: ["the army command", "members of the legislature", "foreign diplomats", "the Supreme Court judges"], answer: "B", explanation: "The Prime Minister chooses the cabinet from members of the legislature." },
    { number: 2, kind: "Objective", prompt: "The Vice President of Nigeria is", options: ["chosen by the state governors", "appointed by the Senate after the election", "elected together with the President", "a hereditary office within the presidency"], answer: "C", explanation: "The Vice President is elected on the same ticket as the President." },
    { number: 3, kind: "Objective", prompt: "Which of these is a function of the executive?", options: ["implementing the laws passed by the legislature", "making final decisions on disputed laws", "trying criminal cases in every court", "electing the members of the legislature"], answer: "A", explanation: "The executive puts laws into practice through ministries and agencies." },
    { number: 4, kind: "Objective", prompt: "In Nigeria, the Commander-in-Chief of the Armed Forces is", options: ["the Senate President", "the Chief of Army Staff", "the President", "the Chief Justice of Nigeria"], answer: "C", explanation: "The President is the Commander-in-Chief of the Armed Forces under the Constitution." },
    { number: 5, kind: "Objective", prompt: "In Nigeria, who presents the annual budget proposal to the National Assembly?", options: ["the Chief Justice", "the President", "the Senate President alone", "the Auditor-General"], answer: "B", explanation: "The executive, through the President, prepares and presents the budget proposal to the legislature." },
    { number: 6, kind: "Objective", prompt: "The Code of Conduct Bureau is concerned with", options: ["printing the national currency", "electing the President every four years", "building roads in the states", "public officers declaring their assets"], answer: "D", explanation: "The Code of Conduct Bureau handles asset declarations by public officers in Nigeria." },
    { number: 7, kind: "Objective", prompt: "Honesty and integrity in public office means", options: ["accepting gifts from contractors before awards", "ensuring one’s family benefits from public contracts", "keeping public money in a private account", "using office for public purposes, not personal gain"], answer: "D", explanation: "Public office is held in trust, so it must not be used for personal gain." },
    { number: 8, kind: "Objective", prompt: "A conflict of interest in public office arises when", options: ["a private interest can influence a public duty", "an officer disagrees with a colleague in a meeting", "an officer takes a day off for a holiday", "an officer speaks at a public debate"], answer: "A", explanation: "A conflict of interest exists when personal interests could sway a public decision." },
    { number: 9, kind: "Objective", prompt: "Which of these is a check on the executive by the courts?", options: ["the power to impeach the President", "approval of the annual budget", "the power of confirmation of ministers", "judicial review of executive action"], answer: "D", explanation: "Courts review executive action and can declare it unlawful or unconstitutional." },
    { number: 10, kind: "Objective", prompt: "A government minister who misuses public funds may be", options: ["exempted from all laws during office", "promoted automatically to a higher office", "investigated and prosecuted under the law", "given a permanent seat in the cabinet"], answer: "C", explanation: "Public officers are subject to investigation and prosecution for misuse of funds." },
    { number: 11, kind: "Objective", prompt: "Which is an example of the executive carrying out its function of implementing policy?", options: ["amending the constitution by a simple vote", "running a national programme through ministries", "hearing appeals against judgments", "passing a bill into law without assent"], answer: "B", explanation: "Implementing policy means carrying out programmes through ministries and agencies." },
    { number: 12, kind: "Objective", prompt: "Before taking up public office, a Nigerian public officer must", options: ["take the oath of office", "submit a written report to the legislature", "pay a fixed fee to the treasury", "win a seat in the legislature"], answer: "A", explanation: "Public officers take an oath of office before they begin their duties." },
    { number: 13, kind: "Objective", prompt: "The executive’s spending must be", options: ["left unrecorded to protect the state", "as large as the head of state wishes", "decided by traditional rulers in each area", "within the limits of the approved appropriation"], answer: "D", explanation: "Spending beyond the appropriation approved by the legislature is not authorised." },
    { number: 14, kind: "Objective", prompt: "Which group typically forms the civil service?", options: ["career staff who carry out government policy", "ministers elected by the public in a vote", "members of the legislature for their terms", "judges of the Court of Appeal for life"], answer: "A", explanation: "The civil service is made up of career public servants who implement government policy." },
    { number: 15, kind: "Objective", prompt: "Which of these best describes the executive?", options: ["the branch that interprets the constitution finally", "the branch that makes all the laws alone", "the branch that carries out and administers laws and policy", "the branch that audits the public accounts"], answer: "C", explanation: "The executive administers the laws and policies that the legislature and courts shape." },
    { number: 16, kind: "Theory", prompt: "Describe the composition of the executive in a parliamentary system and in a presidential system.", answer: "In a parliamentary system, the executive consists of the Prime Minister and the cabinet, drawn from the legislature and answerable to it. In a presidential system, the executive consists of the President and ministers appointed by the President, who are not chosen in a separate election. In Nigeria, the Senate confirms the President’s ministerial nominees." },
    { number: 17, kind: "Theory", prompt: "Explain three functions of the executive.", answer: "The executive implements the laws passed by the legislature through ministries and agencies. It initiates policy and proposes bills, and it prepares the annual budget that plans public spending. It also manages the economy and public services, and it appoints senior officials to carry out policy." },
    { number: 18, kind: "Theory", prompt: "Explain how the executive is controlled by the legislature and by the courts.", answer: "The legislature controls the executive by approving the budget, confirming major appointments, questioning ministers and using oversight committees. In a parliamentary system it can remove the government by a vote of no confidence, and in a presidential system it can impeach the President. The courts control the executive by reviewing its actions and declaring unlawful or unconstitutional acts invalid." },
    { number: 19, kind: "Theory", prompt: "Explain what honesty and integrity require of a public office holder, and name one body that enforces this in Nigeria.", answer: "Honesty and integrity require a public office holder to use office for public purposes, to avoid or declare conflicts of interest, and not to take bribes or misuse public funds. In Nigeria, the Code of Conduct Bureau handles the declaration of assets by public officers, and the Code of Conduct Tribunal hears cases under the code." },
    { number: 20, kind: "Theory", prompt: "Explain how the executive controls public resources and why transparency matters in this control.", answer: "The executive proposes the budget, spends the money approved by the legislature through ministries and agencies, and awards public contracts. Transparency matters because publishing budgets and accounts, and allowing auditors and the legislature to examine spending, lets citizens judge whether public money is used properly and prevents misuse." },
  ] as PracticeQuestion[],
};
