import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondGovernmentWeek2: Lesson = {
  id: "ss1-second-government-week-2",
  week: "Week 02",
  title: "Federal government",
  subtitle: "Define a federation, explain why countries federate, describe its characteristics and resource control, and weigh its merits and demerits.",
  source: "Written by Edify for the SS1 Second Term Government scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define a federation and a federal government.",
    "Explain the reasons why countries choose federalism.",
    "Describe the main characteristics of a federal system.",
    "Explain how public resources are shared in a federation, using Nigeria as the example.",
    "Weigh the merits and demerits of federal government.",
  ],
  sections: [
    {
      heading: "1. What a federation is",
      paragraphs: [
        "A federation is a system in which the constitution divides power between a central government and smaller constituent units, such as states, provinces or regions. Each level of government has its own institutions, its own areas of responsibility, and its own powers over the people in its area. A federal government does not depend on the constituent units for its existence, and the constituent units do not depend on the centre for theirs.",
        "The power of each level comes from the constitution. In a unitary system, local units receive powers from the centre, and the centre can take them back. In a federation, the division of power is written into the constitution, so the central government cannot simply abolish the powers of the states. Only the constitution, amended through the procedure it sets out, can change the arrangement.",
        "The United States has 50 states, and Germany has 16 Länder, which are its constituent units. Nigeria is a federal republic with a central government and 36 states, together with the Federal Capital Territory, Abuja. Local government councils are the third tier below the states.",
      ],
    },
    {
      heading: "2. Why countries federate",
      paragraphs: [
        "Countries choose federalism for many reasons. The most common is that the country is made up of diverse peoples with different languages, histories and customs. A federation lets each group keep a large measure of self-government over its own affairs while the country stays together as one nation.",
        "Federalism is also used to protect minority groups. A minority that would be swallowed by a centralised system can have its own state or region, and its rights are written into the constitution. Another reason is to combine the strengths of union and local control. Matters that all citizens share, such as defence, foreign affairs and currency, are handled at the centre, while matters close to the people, such as local schools and markets, are handled nearer to home.",
        "The 1914 amalgamation joined the separate Northern and Southern Protectorates into one territory, which was then governed as a single unit. The 1954 Constitution made Nigeria a federation, and the number of states has grown since. Its many ethnic groups are one reason that the country has been organised as a federation.",
      ],
    },
    {
      heading: "3. Characteristics of a federal system",
      paragraphs: [
        "A federal system has several characteristics. It has a written constitution that is supreme, meaning that other laws which conflict with it are void to the extent of the conflict. The constitution divides legislative powers into lists. Matters on the exclusive list belong to the central government alone. Matters on the concurrent list may be legislated on by both levels, and if the two laws conflict, the federal law prevails. Matters on neither list are residual, and the constituent units legislate on them.",
        "A federation usually has an independent judiciary, which acts as the umpire between the levels of government when they disagree about their powers. The legislature is often bicameral, with an upper house in which the constituent units are represented. In Nigeria, each state has three senators in the Senate, so each state has equal representation there regardless of its population. Changing the constitution usually needs the agreement of the constituent units as well as the central legislature.",
      ],
      points: [
        "A written and supreme constitution.",
        "Division of powers into exclusive, concurrent and residual matters.",
        "An independent judiciary that settles disputes between levels.",
        "A bicameral legislature with the constituent units represented.",
        "Constitutional amendment that needs the consent of the constituent units.",
      ],
      diagram: "Draw two levels of government side by side. Label the left column Central government and the right column Constituent units. Under each, write the powers it has. Place a single box labelled Constitution across the top of both columns, with arrows pointing down into each column, to show that the constitution divides the powers.",
    },
    {
      heading: "4. Resource control in a federation",
      paragraphs: [
        "In a federation, each level of government has its own sources of revenue, and it controls the resources that fall within its powers. Some revenue is collected by the central government and paid into a common pool. In Nigeria, this pool is the Federation Account, set up by the Constitution. Revenue from the account is shared among the federal, state and local governments according to a formula. The Revenue Mobilisation, Allocation and Fiscal Commission advises on the formula and its review.",
        "Federal systems also use the principle of derivation. This principle gives a constituent unit a share of the revenue from natural resources found within its territory. The 1999 Constitution sets a minimum derivation share of 13 per cent for the state of origin of oil and gas and other natural resources. The aim is to reward the units that produce the wealth, although disputes still arise over how much each unit should receive and over the control of resources on land and at sea.",
      ],
      table: {
        caption: "Who controls what in Nigeria’s federal system (simplified)",
        head: ["Level", "Typical responsibilities", "Typical source of money"],
        rows: [
          ["Federal government", "Defence, foreign affairs and currency", "Federally collected revenue paid into the Federation Account"],
          ["State government", "State matters and residual matters", "Its share from the Federation Account and state revenue"],
          ["Local government", "Local services such as sanitation and markets", "Its share from the Federation Account and local revenue"],
        ],
      },
    },
    {
      heading: "5. Merits and demerits of federal government",
      paragraphs: [
        "A federation has real strengths. It allows diverse peoples to live together while keeping their identity. It protects minority groups from being overruled. It brings government closer to the people in the states and localities, so local decisions can be made by people who know local conditions. Power is divided, so there are checks on any one level becoming too strong.",
        "A federation also has weaknesses. Two levels of government can mean duplicated offices, higher costs and more officials to pay. Disputes can arise over who controls what, and courts may be needed to settle them. Revenue sharing can cause arguments, especially when some units are richer than others. Decisions on national matters can be slow because many units must agree. In some cases, regional identities have been used to create tension, so the system needs careful management.",
      ],
      table: {
        caption: "Merits and demerits of federal government",
        head: ["Merits", "Demerits"],
        rows: [
          ["Accommodates diverse peoples within one country", "Duplication of offices and higher running costs"],
          ["Protects the rights of minority groups", "Disputes over who controls what"],
          ["Brings government closer to the people", "Arguments over sharing revenue"],
          ["Divides power and so checks concentration", "Slower national decisions that need many units to agree"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "In a federation, the constitution itself divides power, so the central government cannot simply take back the states’ powers.",
    "Nigeria’s Federation Account is the common pool into which federally collected revenue is paid for sharing.",
    "Matters on the exclusive list belong to the federal government, while residual matters belong to the states.",
    "Where a federal law and a state law conflict on a concurrent matter, the federal law prevails.",
    "Each state in Nigeria has three senators, so every state has equal representation in the Senate.",
    "The principle of derivation gives a state a share of revenue from natural resources found within its territory.",
  ],
  summary:
    "A federation divides power between a central government and constituent units, and the constitution sets out that division. Countries federate to accommodate diverse peoples, to protect minorities, and to combine central authority with local control. Federal systems have a supreme written constitution, lists of legislative powers, an independent judiciary and often a bicameral legislature. Resources are shared through a common pool and the principle of derivation, which brings both strength and disputes.",
  quick: {
    intro: "Week 2 revision sheet. Federal government and the sharing of resources.",
    blocks: [
      {
        heading: "1. Meaning and reasons",
        points: [
          "A federation divides power between central and constituent units by constitution.",
          "Reasons: diverse peoples, protection of minorities, central unity with local control.",
        ],
      },
      {
        heading: "2. Characteristics",
        points: [
          "Written, supreme constitution.",
          "Exclusive, concurrent and residual lists.",
          "Independent judiciary as umpire.",
        ],
      },
      {
        heading: "3. Resource control and merits",
        points: [
          "The Federation Account is the common pool in Nigeria.",
          "Derivation gives a share to the state where resources are found.",
        ],
        warning: "Federal law prevails over state law on a concurrent matter when they conflict.",
      },
    ],
    likely: [
      { question: "What is a federation?", answer: "A system in which the constitution divides power between a central government and constituent units." },
      { question: "Give two reasons why countries federate.", answer: "To accommodate diverse peoples and to protect minority groups." },
      { question: "What is the Federation Account?", answer: "The common pool into which federally collected revenue is paid for sharing among the three tiers." },
      { question: "What is the principle of derivation?", answer: "A rule giving a state a share of revenue from resources found within its territory." },
      { question: "Which level of government controls the exclusive list?", answer: "The federal government." },
      { question: "Give one demerit of federal government.", answer: "Duplication of offices and higher running costs." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A federation is best described as a system in which", options: ["the head of state is chosen by inheritance from a royal family", "all power is held by a single national legislature in the capital", "power is divided by a constitution between central and constituent units", "independent states give limited powers to a weak common centre"], answer: "C", explanation: "In a federation, the constitution divides power between the central government and the constituent units." },
    { number: 2, kind: "Objective", prompt: "Which of these countries is a federation?", options: ["the French Republic", "the United Kingdom of Great Britain", "the Republic of Ghana", "the United States of America"], answer: "D", explanation: "The United States is a federation of 50 states. The other three are unitary states." },
    { number: 3, kind: "Objective", prompt: "Why do many countries choose federalism?", options: ["to remove all local government", "to accommodate diverse peoples while keeping one country", "to give one region total control of defence", "to avoid having a written constitution"], answer: "B", explanation: "Federalism allows diverse groups to keep self-government while the country stays united." },
    { number: 4, kind: "Objective", prompt: "In a federation, each level of government usually", options: ["must get the other level’s approval for its spending", "has its own sources of revenue", "is funded mainly by the other level", "has no power to raise its own revenue"], answer: "B", explanation: "Each level has its own revenue sources, which is part of what keeps the two levels independent of each other." },
    { number: 5, kind: "Objective", prompt: "In a federation, the constitution usually", options: ["divides power between the central and the constituent governments", "gives all power to the head of state", "allows the central government to abolish states at will", "has no provision on the powers of the states"], answer: "A", explanation: "The division of power is set out in the constitution, which is the basis of federal government." },
    { number: 6, kind: "Objective", prompt: "The court in a federal system often acts as", options: ["a committee of the legislature that examines the budget", "the legislature that makes every law for the whole federation", "an umpire between the central and constituent governments", "the agency that collects taxes for both levels"], answer: "C", explanation: "An independent court settles disputes about the powers of the different levels of government." },
    { number: 7, kind: "Objective", prompt: "Which list in the Nigerian Constitution contains matters that only the federal government may legislate on?", options: ["the Fundamental Rights List", "the Concurrent Legislative List", "the Residual Legislative List", "the Exclusive Legislative List"], answer: "D", explanation: "The Exclusive Legislative List is reserved to the federal government. The Concurrent list is shared, and residual matters belong to the states." },
    { number: 8, kind: "Objective", prompt: "Under the Nigerian Constitution, matters not listed in the Exclusive or Concurrent list are", options: ["reserved to the President alone for decision", "automatically abolished by the Constitution", "residual matters that the states may legislate on", "left to the Senate to decide alone"], answer: "C", explanation: "Residual matters are not on the federal lists, so the state Houses of Assembly legislate on them." },
    { number: 9, kind: "Objective", prompt: "A key feature of the Nigerian federal system is that", options: ["the Constitution is supreme over other laws", "the states can ignore all federal laws", "the local councils are the only level of government", "the Senate has no legislative role"], answer: "A", explanation: "The Constitution is the supreme law, and any other law that conflicts with it is void to the extent of the conflict." },
    { number: 10, kind: "Objective", prompt: "The Senate in a bicameral federal legislature often represents", options: ["the courts of appeal", "the population of the capital only", "the family of the head of state", "the constituent units equally"], answer: "D", explanation: "The upper house gives each constituent unit a voice, so the units are represented in it." },
    { number: 11, kind: "Objective", prompt: "Which is a demerit of a federal system?", options: ["checks on the concentration of power", "protection of minority identities", "government closer to the people", "duplication of offices and extra cost"], answer: "D", explanation: "Two levels of government can duplicate offices and raise the cost of running government." },
    { number: 12, kind: "Objective", prompt: "Which is a merit of a federal system?", options: ["it gives every unit an equal share of national revenue", "it can accommodate diverse peoples within one country", "it removes every dispute between governments", "it needs fewer officials than a unitary system"], answer: "B", explanation: "Federalism allows diverse peoples to keep their identity within one country, which is a recognised merit." },
    { number: 13, kind: "Objective", prompt: "The principle that gives a state a share of revenue from resources found within it is called", options: ["the principle of derivation", "the principle of unitary control", "the rule of unanimous confederal consent", "the principle of equal revenue for all states"], answer: "A", explanation: "Derivation rewards the state where a natural resource is found, by giving it a share of the revenue." },
    { number: 14, kind: "Objective", prompt: "The Federation Account in Nigeria is", options: ["a common pool of federal revenue shared among the three tiers", "a savings account owned by one state only", "a fund only for the salaries of National Assembly members", "a loan account held by foreign banks"], answer: "A", explanation: "Federally collected revenue is paid into the Federation Account and shared among the federal, state and local governments." },
    { number: 15, kind: "Objective", prompt: "Which body advises on the formula for sharing revenue in Nigeria?", options: ["the Central Bank of Nigeria for currency", "the Revenue Mobilisation, Allocation and Fiscal Commission", "the Auditor-General of the Federation for checking accounts", "the Federal Civil Service Commission for staff"], answer: "B", explanation: "The Revenue Mobilisation, Allocation and Fiscal Commission advises on the sharing formula and its review." },
    { number: 16, kind: "Theory", prompt: "Define a federation and state two features of a federal system.", answer: "A federation is a system in which the constitution divides power between a central government and constituent units, such as states or regions. Each level has its own government and acts directly on the people in its area of responsibility. Two features are a written constitution that divides powers, and a supreme constitution that neither level can override." },
    { number: 17, kind: "Theory", prompt: "Give three reasons why countries federate.", answer: "Countries federate to accommodate diverse peoples within one country, to protect the identity and rights of minority groups, and to combine central authority over matters such as defence and currency with local control over local affairs. Federation can also bring government closer to the people." },
    { number: 18, kind: "Theory", prompt: "Explain how revenue is shared between the tiers of government in Nigeria.", answer: "Federally collected revenue is paid into the Federation Account and shared among the federal, state and local governments under a formula. The Revenue Mobilisation, Allocation and Fiscal Commission advises on the formula. The principle of derivation also gives a state a share of revenue from natural resources found in its territory, with a minimum of 13 per cent set by the 1999 Constitution." },
    { number: 19, kind: "Theory", prompt: "Describe the roles of the exclusive and concurrent legislative lists.", answer: "The exclusive list contains matters on which only the federal government may make laws, such as defence and currency. The concurrent list contains matters on which both the federal and state governments may legislate, and when a federal law and a state law conflict, the federal law prevails. Matters on neither list are residual and belong to the states." },
    { number: 20, kind: "Theory", prompt: "Discuss two merits and two demerits of federal government.", answer: "Merits include the ability to accommodate diverse peoples and the protection of minority rights. Demerits include the higher cost of duplicated offices and disputes over who controls what and how revenue is shared. For example, in Nigeria the Federation Account lets states and local councils receive a share of federal revenue, which is a benefit of sharing, while disputes over the sharing formula show the demerit of disagreement between levels." },
  ] as PracticeQuestion[],
};
