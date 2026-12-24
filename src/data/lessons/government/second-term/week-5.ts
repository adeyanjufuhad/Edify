import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondGovernmentWeek5: Lesson = {
  id: "ss1-second-government-week-5",
  week: "Week 05",
  title: "Confederal government",
  subtitle: "Explain what a confederation is, its main features, how resources are controlled, its merits and demerits, and how it compares with federalism.",
  source: "Written by Edify for the SS1 Second Term Government scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the meaning of a confederation.",
    "Identify the main features of confederal government.",
    "Explain how resources are controlled and shared in a confederation.",
    "Discuss the merits and demerits of confederal government.",
    "Compare a confederation with a federation.",
  ],
  sections: [
    {
      heading: "1. What a confederation is",
      paragraphs: [
        "A confederation is a union of sovereign states that agree to join together for limited common purposes, such as trade, defence or foreign policy. Each member state keeps its sovereignty, which means it keeps the final authority over its own affairs. The union is created by an agreement among the states, often a treaty, and the central body exists only because the members have chosen to create it.",
        "The best-known historical example is the United States under the Articles of Confederation, which governed the country from 1781 to 1789. The national body was weak, and the states kept most of the power. Switzerland was also a confederacy of cantons before 1848. Modern Switzerland is officially called the Swiss Confederation, but its system is federal. The name is a historical one, which is a useful point to remember when reading about government.",
      ],
    },
    {
      heading: "2. Main features of a confederation",
      paragraphs: [
        "The first feature is that sovereignty rests with the member states. The central body has only the powers that the members give it, and it cannot enlarge those powers without the members’ agreement. The second is that the central body usually acts through the member states rather than directly on the citizens. Its decisions often need the agreement of the members, and in some cases a unanimous decision is required.",
        "The third feature is that a member state can usually leave the union by its own choice, because membership rests on agreement. The fourth is that the central body is often small, with few officials and few independent institutions of its own. It depends on the members to carry out its decisions, and it often lacks a court or a police force that can enforce them directly.",
      ],
      points: [
        "Sovereignty rests with the member states.",
        "The central body has only the powers its members give it.",
        "The central body acts mainly through the member states.",
        "Decisions often require the agreement of the members.",
        "A member state can usually leave the union.",
      ],
    },
    {
      heading: "3. Resource control in a confederation",
      paragraphs: [
        "In a confederation, each member state controls its own resources and collects its own taxes. The central body is funded mainly by contributions from the member states, which are sometimes fixed by agreement. Because the central body usually cannot tax citizens directly, it may not have enough money for its tasks, and it depends on the willingness of the members to pay.",
        "This arrangement protects the independence of the members, but it leaves the central body weak. A member that refuses to pay, or that disagrees with a decision, may block or delay the work of the union. The central body has few means of forcing compliance. Control of public resources therefore rests mainly with the member states, and the central body must negotiate for whatever money and cooperation it needs.",
      ],
      diagram: "Draw a central circle labelled Central body and surround it with four smaller circles labelled Member state A, B, C and D. Draw two-way arrows between the central circle and each member, labelled contributions and agreed decisions, to show that money and decisions move through agreement.",
    },
    {
      heading: "4. Merits and demerits of confederal government",
      paragraphs: [
        "Confederation has real merits. Member states keep their independence and identity, and they cooperate only on the matters they choose. Membership can be voluntary, so a state that no longer benefits can leave. Because the central body is weak, it is unlikely to become a dictatorship, and power stays with the states that founded the union.",
        "Its weaknesses are serious. A weak central body struggles to enforce its decisions, and disagreements among members can make decisions slow or impossible. The central body may not have enough money to carry out its tasks. Because membership can be withdrawn, the union may be unstable and may break up when members disagree strongly.",
      ],
      table: {
        caption: "Merits and demerits of confederal government",
        head: ["Merits", "Demerits"],
        rows: [
          ["Member states keep their independence and identity", "A weak central body struggles to enforce decisions"],
          ["Cooperation is voluntary and limited to chosen matters", "Decisions can be slow because members must agree"],
          ["Membership can be left if it stops being useful", "The central body may lack the money for its tasks"],
          ["Little risk that the centre will dominate the members", "The union may break up when members disagree"],
        ],
      },
    },
    {
      heading: "5. Confederation compared with federation",
      paragraphs: [
        "A confederation and a federation both involve more than one level of authority, but the source of power is different. In a federation, the constitution creates both the central government and the constituent units, and both act directly on citizens. In a confederation, the member states create the central body by agreement, and the central body acts mainly through them. The difference shows most clearly in who has the final power, how the central body is funded, and whether a member can leave.",
      ],
      table: {
        caption: "Confederation and federation compared",
        head: ["Feature", "Confederation", "Federation"],
        rows: [
          ["Source of the central body", "Created by agreement among member states", "Created by the constitution"],
          ["Final power", "Rests with the member states", "Divided by the constitution between two levels"],
          ["Action on citizens", "Usually acts through the member states", "Acts directly on citizens in its areas"],
          ["Funding of the central body", "Mainly contributions from members", "Has its own revenue sources and shares revenue"],
          ["Leaving the union", "A member can usually leave", "Constituent units cannot leave by simple choice"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "In a confederation, the member states keep sovereignty, and the central body has only the powers its members give it.",
    "The central body of a confederation usually cannot tax citizens directly, so it depends on contributions from the members.",
    "Under the Articles of Confederation, the national government of the United States was weak and depended on the states for money.",
    "A member state can usually leave a confederation by its own choice.",
    "Modern Switzerland is called the Swiss Confederation, but its system is federal.",
    "In a federation, the constitution creates both levels of government, while in a confederation the member states create the central body.",
  ],
  summary:
    "A confederation is a union of sovereign states that join by agreement for limited common purposes. The member states keep their sovereignty, and the central body acts mainly through them and depends on their contributions. The system protects the independence of members and allows voluntary membership, but a weak central body struggles to enforce decisions and the union may break up. In a federation, by contrast, the constitution creates both levels of government, and both act directly on citizens.",
  quick: {
    intro: "Week 5 revision sheet. Confederal government and how it differs from federalism.",
    blocks: [
      {
        heading: "1. Meaning and features",
        points: [
          "A union of sovereign states joined by agreement for limited aims.",
          "The member states keep sovereignty.",
          "The central body acts mainly through the members.",
        ],
      },
      {
        heading: "2. Resource control and merits",
        points: [
          "Member states control their own resources and taxes.",
          "The central body is funded by contributions from members.",
          "Merit: members keep their independence.",
          "Demerit: a weak centre struggles to enforce decisions.",
        ],
      },
      {
        heading: "3. Comparison with federalism",
        points: [
          "Confederation: member states create the central body by agreement.",
          "Federation: the constitution creates both levels of government.",
        ],
        warning: "The Swiss Confederation is a federal state; the name is historical.",
      },
    ],
    likely: [
      { question: "What is a confederation?", answer: "A union of sovereign states that agree to join together for limited common purposes." },
      { question: "Who keeps sovereignty in a confederation?", answer: "The member states." },
      { question: "How is the central body of a confederation usually funded?", answer: "By contributions from the member states, since it usually cannot tax citizens directly." },
      { question: "Give one merit of confederal government.", answer: "Member states keep their independence and identity." },
      { question: "Give one demerit of confederal government.", answer: "A weak central body struggles to enforce its decisions." },
      { question: "What is the main difference between a confederation and a federation?", answer: "In a confederation, the member states create the central body by agreement; in a federation, the constitution creates both levels of government." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A confederation is best described as", options: ["sovereign states joined by agreement for limited aims", "a single state in which the regions keep their own legislatures", "a unitary state where all power is held at the centre", "an empire in which one ruler governs many territories"], answer: "A", explanation: "A confederation is a union of sovereign states that agree to cooperate for limited purposes." },
    { number: 2, kind: "Objective", prompt: "In a confederation, sovereignty usually rests with", options: ["the citizens of the central body only", "the central body alone", "the member states", "a single royal family"], answer: "C", explanation: "The member states keep sovereignty, and the central body has only the powers they give it." },
    { number: 3, kind: "Objective", prompt: "A central body in a confederation usually", options: ["holds all powers without limit", "has only the powers that its member states give it", "is elected directly as the head of state", "controls every local council in each state"], answer: "B", explanation: "Because the members created the central body, its powers come from them." },
    { number: 4, kind: "Objective", prompt: "Which of these is usually true of a confederal central body?", options: ["it appoints the governors of the member states", "it collects all taxes from every citizen", "it cannot usually tax citizens directly", "it replaces the constitution of each member"], answer: "C", explanation: "The central body usually relies on contributions from the members rather than direct taxation of citizens." },
    { number: 5, kind: "Objective", prompt: "Members of a confederation can usually", options: ["give up their own constitution to the centre", "be removed by the central body at will", "leave the union by their own choice", "be ruled by a monarch from abroad"], answer: "C", explanation: "Membership rests on agreement, so a member can usually withdraw." },
    { number: 6, kind: "Objective", prompt: "The Articles of Confederation governed the United States from", options: ["1999 to 2007", "1914 to 1918", "1960 to 1966", "1781 to 1789"], answer: "D", explanation: "The Articles of Confederation were in force from 1781 until the Constitution took effect in 1789." },
    { number: 7, kind: "Objective", prompt: "The national government under the Articles of Confederation was weak mainly because it", options: ["could not make treaties with foreign states at all", "had too many courts and judges to manage its work", "was headed by a president who held office for life", "depended on the states for money and could not tax directly"], answer: "D", explanation: "The national government had to request money from the states and could not levy taxes on citizens." },
    { number: 8, kind: "Objective", prompt: "A major demerit of a confederation is", options: ["a strong central body that overrides its members", "a weak central body that struggles to enforce decisions", "the total loss of the members’ independence", "the abolition of all local government"], answer: "B", explanation: "A central body that depends on its members can find it hard to enforce its decisions." },
    { number: 9, kind: "Objective", prompt: "A major merit of a confederation is that member states", options: ["keep their independence and cooperate on shared aims", "lose all their own laws and institutions to the centre", "must always accept the rulings of the central body", "cannot leave the union without the centre’s permission"], answer: "A", explanation: "Member states keep their independence while cooperating only on the matters they choose." },
    { number: 10, kind: "Objective", prompt: "Which is a feature of a confederation rather than a federation?", options: ["the central body acts directly on all citizens", "the constitution creates both levels of government", "the central body relies on member states to enforce decisions", "the courts settle disputes between the two levels"], answer: "C", explanation: "In a confederation the central body depends on its members to carry out its decisions." },
    { number: 11, kind: "Objective", prompt: "In a federation, the powers of the central government come from", options: ["the constitution that creates both levels", "a treaty signed by the member states each year", "the decisions of the member states’ armies", "the agreement of the head of state alone"], answer: "A", explanation: "In a federation the constitution divides power and creates both the central and constituent governments." },
    { number: 12, kind: "Objective", prompt: "Modern Switzerland is called the Swiss Confederation, but it is best described as", options: ["a unitary state", "a federal state", "a monarchy", "an absolute dictatorship"], answer: "B", explanation: "The name is historical; the modern Swiss system is federal." },
    { number: 13, kind: "Objective", prompt: "A key difference between a confederation and a federation is that in a confederation", options: ["the member states create the central body by agreement", "the citizens elect a national president", "the constitution has no amendment procedure", "the central body is elected directly by the citizens"], answer: "A", explanation: "The central body of a confederation is created by the member states, whereas a federation’s constitution creates both levels." },
    { number: 14, kind: "Objective", prompt: "In a confederation, decisions of the central body often require", options: ["approval from only the largest member state", "a single decision made by the head of state alone", "a decision by the national parliament of the strongest state", "the agreement of the member states, sometimes unanimous"], answer: "D", explanation: "Since the members are sovereign, their agreement is usually needed, and sometimes unanimity is required." },
    { number: 15, kind: "Objective", prompt: "Which of these is a federation?", options: ["the Swiss Confederacy before 1848", "the Articles of Confederation government of the United States", "Nigeria", "the United Kingdom, a unitary state"], answer: "C", explanation: "Nigeria is a federal republic. The Swiss and United States options are historical confederations, and the United Kingdom is a unitary state." },
    { number: 16, kind: "Theory", prompt: "Define a confederation and give two of its features.", answer: "A confederation is a union of sovereign states that agree to join together for limited common purposes, such as trade or defence. Two features are that sovereignty rests with the member states, and that the central body has only the powers the members give it. A member can usually leave the union by its own choice." },
    { number: 17, kind: "Theory", prompt: "Describe how resources are controlled and shared in a confederation.", answer: "Each member state controls its own resources and collects its own taxes. The central body is funded mainly by contributions from the member states, because it usually cannot tax citizens directly. Its funds therefore depend on the willingness of the members to pay, and the central body must negotiate for money and cooperation." },
    { number: 18, kind: "Theory", prompt: "Give two merits and two demerits of confederal government.", answer: "Merits are that member states keep their independence and identity, and that membership is voluntary and limited to chosen matters. Demerits are that a weak central body struggles to enforce its decisions, and that the union may break up when members disagree strongly." },
    { number: 19, kind: "Theory", prompt: "Explain how a confederation differs from a federation.", answer: "In a confederation, the member states create the central body by agreement, and the central body acts mainly through them. In a federation, the constitution creates both the central government and the constituent units, and both act directly on citizens. A member of a confederation can usually leave, while the constituent units of a federation cannot leave by simple choice." },
    { number: 20, kind: "Theory", prompt: "Explain why a confederal central body may find it difficult to enforce its decisions.", answer: "The central body depends on its member states to carry out and fund its decisions, and it usually cannot tax citizens directly. If a member refuses to comply or to pay its contribution, the central body has few means of forcing it. Decisions can also be delayed by the need for agreement among independent members." },
  ] as PracticeQuestion[],
};
