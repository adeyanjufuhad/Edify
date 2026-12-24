import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondGovernmentWeek9: Lesson = {
  id: "ss2-second-government-week-9",
  week: "Week 09",
  title: "The 1960 and 1963 Constitutions (the First Republic)",
  subtitle: "Explain the features of the Independence Constitution of 1960 and the Republican Constitution of 1963, the features they shared, and the differences between them.",
  source: "Written by Edify for the SS2 Second Term Government scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the features of the Independence Constitution of 1960.",
    "Explain the features of the Republican Constitution of 1963.",
    "Outline the common features of the 1960 and 1963 Constitutions.",
    "Identify the differences between the 1960 and 1963 Constitutions.",
    "Explain how the change from a dominion to a republic affected the head of state.",
  ],
  sections: [
    {
      heading: "1. Independence on 1 October 1960",
      paragraphs: [
        "Nigeria became independent on 1 October 1960 under the Nigeria Independence Act passed by the British Parliament. The country became a dominion within the Commonwealth of Nations. Queen Elizabeth II remained the monarch, and she was known as Queen of Nigeria. Her powers in Nigeria were exercised by a Governor-General, who was appointed on the advice of the Nigerian Prime Minister.",
        "The constitution followed the Westminster model. The Prime Minister led the government, and the Governor-General was a ceremonial head of state with some important formal powers, such as summoning, proroguing and dissolving parliament on the advice of ministers.",
      ],
    },
    {
      heading: "2. The 1960 Constitution: features",
      paragraphs: [
        "The 1960 Constitution kept the federal structure created by the Lyttleton Constitution. The federal units were the three regions and the Federal Territory of Lagos. Each region had its own government and legislature, and the federal government and regions shared power through a list of powers for each level.",
        "Parliament had two houses at the centre, and the government was responsible to the House of Representatives. The Prime Minister was the leader of the majority in the House. Nigeria was a member of the Commonwealth, and the Queen remained the source of the Crown’s authority in the country.",
      ],
      points: [
        "Head of state: the Queen, represented by the Governor-General.",
        "Head of government: the Prime Minister.",
        "Structure: federal, with three regions and the Federal Territory of Lagos.",
      ],
    },
    {
      heading: "3. The 1963 Constitution: the republic",
      paragraphs: [
        "On 1 October 1963, Nigeria became a federal republic. The Governor-General was replaced by a President as head of state, and the Queen ceased to be head of state. The monarchy was abolished and Nigeria remained within the Commonwealth. Nnamdi Azikiwe, who had been Governor-General, became the first President of Nigeria on that date.",
        "The President was chosen indirectly by Parliament, not directly by voters. The Prime Minister continued to lead the government. The federation also gained a fourth region, the Mid-Western Region, created in August 1963, so the 1963 Constitution set up four regions. The 1963 Constitution also made the Supreme Court of Nigeria the final court, replacing the Privy Council in London as the highest court of appeal.",
      ],
      table: {
        caption: "The 1960 and 1963 Constitutions compared",
        head: ["Feature", "1960 Constitution", "1963 Constitution"],
        rows: [
          ["Status", "Dominion within the Commonwealth", "Federal republic within the Commonwealth"],
          ["Head of state", "The Queen, represented by a Governor-General", "A President"],
          ["Head of government", "Prime Minister", "Prime Minister"],
          ["Structure", "Federal, with three regions and Lagos", "Federal, with four regions (the Mid-Western Region was created in 1963) and Lagos"],
          ["Final court", "Privy Council in London", "Supreme Court of Nigeria"],
        ],
      },
    },
    {
      heading: "4. Features the two constitutions shared",
      paragraphs: [
        "Both constitutions created a federal state, with power shared between the centre and the regions. Both had a parliamentary system, in which the government depended on the support of the legislature. Both kept the Prime Minister as leader of government, and both were the work of the Nigerian leaders who took the country to independence.",
        "The shared features show continuity. The 1963 Constitution did not change the basic structure of government. It changed the head of state and the highest court, and it made Nigeria a republic.",
      ],
      points: [
        "Shared: a federal structure.",
        "Shared: a parliamentary system with a Prime Minister.",
      ],
    },
    {
      heading: "5. Worked example: a difference and a similarity",
      paragraphs: [
        "A question may ask for a difference and a similarity to be identified. Step one: the difference is the head of state. In 1960 it was the Queen, represented by a Governor-General, and in 1963 it was a President. Step two: the similarity is the federal structure, which both constitutions kept. Step three: explain why the similarity shows continuity between the two constitutions.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Nigeria became independent on 1 October 1960, as a dominion within the Commonwealth.",
    "The Governor-General in 1960 was appointed on the advice of the Prime Minister and represented the Queen.",
    "On 1 October 1963, the Governor-General was replaced by a President as head of state.",
    "Nnamdi Azikiwe, who had been Governor-General, became the first President in 1963.",
    "The 1963 Constitution made the Supreme Court the final court, in place of the Privy Council.",
    "Both constitutions kept a federal structure and a Prime Minister as head of government.",
  ],
  summary:
    "The 1960 Constitution gave Nigeria independence as a dominion within the Commonwealth, with the Queen represented by a Governor-General and a Prime Minister leading government. The 1963 Constitution made Nigeria a federal republic, with a President as head of state and the Supreme Court as the final court. Both kept the federal structure and the parliamentary system, so the main change was in the head of state.",
  quick: {
    intro: "Week 9 revision sheet. The 1960 and 1963 Constitutions.",
    blocks: [
      {
        heading: "1. 1960 Constitution",
        points: [
          "Independence on 1 October 1960. Dominion within the Commonwealth.",
          "Queen represented by a Governor-General. Prime Minister led government.",
        ],
      },
      {
        heading: "2. 1963 Constitution",
        points: [
          "1 October 1963: federal republic, with a President as head of state.",
          "Azikiwe, the former Governor-General, became the first President.",
          "The Supreme Court became the final court, in place of the Privy Council.",
        ],
        warning: "The President was chosen indirectly by Parliament.",
      },
      {
        heading: "3. Shared features",
        points: [
          "Federal structure and a parliamentary system with a Prime Minister.",
        ],
      },
    ],
    likely: [
      { question: "What status did Nigeria have in 1960?", answer: "A dominion within the Commonwealth." },
      { question: "On whose advice was the Governor-General appointed in 1960?", answer: "On the advice of the Prime Minister." },
      { question: "What changed on 1 October 1963?", answer: "Nigeria became a federal republic, with a President as head of state." },
      { question: "Who became the first President of Nigeria?", answer: "Nnamdi Azikiwe." },
      { question: "What was one feature shared by the two constitutions?", answer: "A federal structure and a Prime Minister leading government." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Nigeria became independent on", options: ["1 October 1960", "1 October 1963", "1 October 1954", "1 January 1914"], answer: "A", explanation: "Nigeria became independent on 1 October 1960. The other dates refer to the Republic of 1963, the Lyttleton Constitution and the amalgamation." },
    { number: 2, kind: "Objective", prompt: "In 1960 Nigeria became a dominion within the", options: ["Economic Community of West African States", "Organisation of African Unity", "Commonwealth of Nations", "League of Nations"], answer: "C", explanation: "Nigeria became a dominion within the Commonwealth of Nations. The other bodies were not the framework for the 1960 status." },
    { number: 3, kind: "Objective", prompt: "In 1960, the Queen’s powers in Nigeria were exercised by a", options: ["Regional Premier", "President", "Governor-General", "Prime Minister"], answer: "C", explanation: "The Queen’s powers in Nigeria were exercised by a Governor-General. A President came in 1963, and the Prime Minister led the government rather than exercising the Queen’s powers." },
    { number: 4, kind: "Objective", prompt: "Under the 1960 Constitution, the Governor-General was appointed on the advice of the", options: ["Northern House of Chiefs", "Prime Minister", "Chief Justice of Lagos", "regional military governor"], answer: "B", explanation: "The Governor-General was appointed on the advice of the Nigerian Prime Minister. The other options were not part of the appointment." },
    { number: 5, kind: "Objective", prompt: "Which of these was the head of government under both the 1960 and 1963 Constitutions?", options: ["the Prime Minister", "the President", "the Governor-General", "the Chief Justice"], answer: "A", explanation: "The Prime Minister led the government under both constitutions. The President was head of state in 1963, and the Governor-General was the Queen’s representative in 1960." },
    { number: 6, kind: "Objective", prompt: "On 1 October 1963, Nigeria became a", options: ["unitary monarchy", "federal republic", "military dictatorship", "one-party state"], answer: "B", explanation: "On 1 October 1963 Nigeria became a federal republic. It was not a unitary monarchy, a dictatorship or a one-party state." },
    { number: 7, kind: "Objective", prompt: "The first President of Nigeria, from 1963, was", options: ["Ahmadu Bello", "Obafemi Awolowo", "Herbert Macaulay", "Nnamdi Azikiwe"], answer: "D", explanation: "Nnamdi Azikiwe became the first President on 1 October 1963, after serving as Governor-General. The other figures were not the first President." },
    { number: 8, kind: "Objective", prompt: "How was the President chosen under the 1963 Constitution?", options: ["by the Senate alone", "by direct vote of every adult", "by the regional houses of assembly", "indirectly, by Parliament"], answer: "D", explanation: "The President was chosen indirectly by Parliament, not by direct vote. The Senate alone and the regional houses did not choose him." },
    { number: 9, kind: "Objective", prompt: "The 1963 Constitution made which court the final court of Nigeria?", options: ["the Privy Council in London", "the Supreme Court of Nigeria", "the Native Authority court of Kano", "the Western Region’s High Court"], answer: "B", explanation: "The 1963 Constitution made the Supreme Court of Nigeria the final court. The Privy Council in London had been the final court under the earlier arrangement, and the other bodies were not courts of final appeal." },
    { number: 10, kind: "Objective", prompt: "Which of these was true of the 1960 Constitution?", options: ["it made Nigeria a federal republic", "it made the Supreme Court a regional court", "it replaced the Prime Minister with a President", "it kept the federal structure of the Lyttleton Constitution"], answer: "D", explanation: "The 1960 Constitution kept the federal structure set up by the Lyttleton Constitution. It did not make Nigeria a republic, and it kept the Prime Minister as head of government." },
    { number: 11, kind: "Objective", prompt: "Which of these features did the 1960 and 1963 Constitutions share?", options: ["a federal structure", "a monarchy under the Queen", "a single regional government", "a French-style centralised state"], answer: "A", explanation: "Both constitutions kept a federal structure. The Queen remained head of state only in 1960, there was no single regional government, and Nigeria was not a French-style state." },
    { number: 12, kind: "Objective", prompt: "The change from the 1960 to the 1963 Constitution affected mainly which office?", options: ["the Chief Justice of Lagos", "the head of state", "the regional governors", "the Lagos municipality"], answer: "B", explanation: "The change mainly affected the head of state, who was replaced by a President. The other offices and areas were not the main change." },
    { number: 13, kind: "Objective", prompt: "Which constitution gave Nigeria a President as head of state?", options: ["the Lyttleton Constitution of 1954", "the Independence Constitution of 1960", "the Republican Constitution of 1963", "the Clifford Constitution of 1922"], answer: "C", explanation: "The Republican Constitution of 1963 made the President head of state. The 1960 Constitution had a Queen represented by a Governor-General, and the other constitutions came earlier." },
    { number: 14, kind: "Objective", prompt: "Which of these was a region under the 1960 federal structure?", options: ["the Western Region", "the Lagos municipality", "the Southern Protectorate", "the British Cameroons Trust Territory alone"], answer: "A", explanation: "The Western Region was one of the regions in the federal structure. The Lagos municipality was a city within the Western Region, the Southern Protectorate was an older administrative division, and the Cameroons were not a region." },
    { number: 15, kind: "Objective", prompt: "Which statement about the 1963 Constitution is accurate?", options: ["it returned Nigeria to dominion status", "it made the Governor-General elected by the people", "it abolished the monarchy and made the head of state a President", "it abolished the federal structure"], answer: "C", explanation: "The 1963 Constitution abolished the monarchy and made the head of state a President. It did not make the Governor-General elected, return dominion status, or end the federal structure." },
    { number: 16, kind: "Theory", prompt: "Describe the main features of the Independence Constitution of 1960.", answer: "The 1960 Constitution made Nigeria a dominion within the Commonwealth from 1 October 1960. The Queen remained head of state, represented by a Governor-General appointed on the advice of the Prime Minister. The Prime Minister led government, and the federal structure of three regions and the Federal Territory of Lagos was kept." },
    { number: 17, kind: "Theory", prompt: "Describe the main features of the Republican Constitution of 1963.", answer: "The 1963 Constitution made Nigeria a federal republic on 1 October 1963. A President replaced the Governor-General as head of state, and the President was chosen indirectly by the Parliament. The Supreme Court became the final court in place of the Privy Council, and the monarchy was abolished." },
    { number: 18, kind: "Theory", prompt: "Outline two features that the 1960 and 1963 Constitutions had in common.", answer: "Both constitutions kept a federal structure, with power shared between the centre and the regions. Both kept the Prime Minister as the head of government, with a parliamentary system in which the government depended on the legislature." },
    { number: 19, kind: "Theory", prompt: "Explain one difference between the 1960 and 1963 Constitutions and why it mattered.", answer: "The head of state changed. In 1960 it was the Queen, represented by a Governor-General, and in 1963 it became a President. This mattered because it ended Nigeria’s link with the British monarchy and made Nigeria a republic, with its own head of state." },
    { number: 20, kind: "Theory", prompt: "Explain why the 1963 Constitution is described as showing continuity with the 1960 Constitution.", answer: "The 1963 Constitution kept the federal structure and the parliamentary system with a Prime Minister leading government. It changed the head of state and the highest court, but it did not change the basic structure of government, so the main changes were in the head of state and the final court." },
  ] as PracticeQuestion[],
};
