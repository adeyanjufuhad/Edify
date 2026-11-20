import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const eng2Week1: Lesson = {
  id: "ss1-second-english-week-1",
  week: "Week 01",
  title: "Traditional religion words; tense forms; supporting details",
  subtitle: "Learn the vocabulary of traditional religion, pronounce the clusters /kw/ and /skw/, find the details that support a main idea, and use the simple tenses correctly.",
  source: "Written by Edify for the SS1 Second Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Use words associated with traditional religion correctly.",
    "Pronounce and identify the clusters /kw/ and /skw/.",
    "Identify supporting details and explain how they support a main idea.",
    "Use the simple present, simple past and simple future tenses correctly.",
  ],
  sections: [
    {
      heading: "1. Vocabulary: traditional religion",
      paragraphs: [
        "A deity is a god or goddess, and a shrine is the place where a deity is worshipped. The priest or priestess serves the deity. A diviner consults the gods or spirits to find hidden knowledge or foretell the future; the act is called divination. An oracle is a shrine or person through which a deity is believed to speak.",
        "A ritual is a set of actions performed in a fixed way during a ceremony. A sacrifice is an offering, often an animal or food, made to a deity. Libation is the pouring of drink, such as palm wine or gin, as an offering to the gods or ancestors. A charm is an object or words believed to have magical power, and an amulet is a charm worn on the body for protection. A cult is a group devoted to a particular deity, and a totem is an animal or object that a family or clan treats as sacred. Festivals and masquerades honour deities and ancestors.",
      ],
    },
    {
      heading: "2. Spoken English: /kw/ and /skw/",
      paragraphs: [
        "The cluster /kw/ is usually spelt qu: queen, quarter, question, quiet, quick. It can also appear in the middle of words: equal, require, liquid, frequent, conquest. With s before it we get /skw/: square, squeeze, squad, squash, squirrel, squat.",
        "Not every qu or similar spelling gives /kw/. Queue and cue are pronounced /kjuː/, quay is /kiː/, and in words such as technique, unique and antique the qu is just /k/.",
      ],
      points: ["/kw/: queen, equal, liquid", "/skw/: square, squeeze, squad", "No /w/: queue /kjuː/, quay /kiː/, unique"],
    },
    {
      heading: "3. Reading comprehension: supporting details",
      paragraphs: [
        "Passage: The New Yam Festival. ‘In many Igbo communities, the New Yam Festival is the most important celebration of the year. It marks the end of the harvest and gives thanks for the yams that feed the people. Before the festival, no one in some communities eats the new yams. On the day itself, the eldest man of the community offers the first yams to the deities and ancestors and pours a libation. Then the feasting begins: families roast and pound yams, masquerades dance through the streets, and people who live in the cities travel home to join their relatives. For many, the festival is as much about unity as about food.’",
        "The main idea is that the New Yam Festival is a thanksgiving celebration that brings the community together. The supporting details back it up with facts and examples: the first yams are offered to the deities, there is feasting and masquerade dancing, and city dwellers come home. Supporting details answer questions such as how, why, when and for example; they never introduce a completely new topic.",
      ],
    },
    {
      heading: "4. Grammar: the simple tenses",
      paragraphs: [
        "The simple present is used for habits, general truths and fixed timetables: ‘She goes to church every Sunday.’ ‘The sun rises in the east.’ ‘Water boils at 100 °C.’ With he, she, it or a singular noun, the verb takes -s or -es.",
        "The simple past is used for completed actions at a definite past time: ‘They went to the shrine yesterday.’ Regular verbs add -ed; irregular verbs change (go → went, see → saw).",
        "The simple future uses will (or shall with I and we) + the base verb for actions to come: ‘Next week, the priest will open the festival.’ ‘Be going to’ is also used for plans: ‘We are going to travel home.’",
      ],
      points: ["Present: habits and truths (she goes)", "Past: completed actions (they went)", "Future: will + base verb (he will open)"],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "An amulet is worn on the body; a shrine is a place. Do not confuse them.",
    "Libation is drink poured as an offering; a sacrifice can be any offering, often an animal.",
    "Queue is /kjuː/ and quay is /kiː/: neither has /kw/.",
    "General truths use the simple present: ‘Water boils at 100 °C’, not ‘boiled’.",
    "‘Yesterday’ needs the simple past: ‘Yesterday he went’, not ‘go’.",
    "Supporting details support the main idea; a sentence on a new topic is not a supporting detail.",
  ],
  summary:
    "Traditional religion vocabulary includes deity, shrine, priest, diviner, divination, oracle, ritual, sacrifice, libation, charm, amulet, cult and totem. The cluster /kw/ appears in queen and equal and /skw/ in square and squeeze, but queue, quay and unique have no /kw/. Supporting details are the facts, examples and reasons that back up a main idea. The simple present expresses habits and truths, the simple past completed actions, and the simple future, with will, actions to come.",
  quick: {
    intro: "Week 1 revision sheet. Words, sounds, details and simple tenses.",
    blocks: [
      {
        heading: "1. Traditional religion",
        points: [
          "shrine (place), deity (god), diviner (foretells), oracle (voice of a god).",
          "ritual, sacrifice, libation (drink offering), charm, amulet (worn), totem.",
        ],
      },
      {
        heading: "2. /kw/ and /skw/",
        points: ["queen, equal, liquid; square, squeeze.", "No /kw/: queue, quay, unique."],
        warning: "Queue is /kjuː/.",
      },
      {
        heading: "3. Simple tenses",
        points: ["Present: ‘She goes every Sunday.’", "Past: ‘They went yesterday.’", "Future: ‘He will open it next week.’"],
      },
      {
        heading: "4. Supporting details",
        points: ["Facts, examples and reasons that back the main idea."],
        memory: "The main idea is the roof; supporting details are the pillars.",
      },
    ],
    likely: [
      { question: "What is a shrine?", answer: "A place where a deity is worshipped." },
      { question: "What is libation?", answer: "Drink poured as an offering to the gods or ancestors." },
      { question: "Distinguish a charm from an amulet.", answer: "A charm is any object or words believed to have magical power; an amulet is a charm worn on the body for protection." },
      { question: "Which word contains /skw/: scare, square, score?", answer: "square." },
      { question: "Is there /kw/ in ‘queue’?", answer: "No, it is pronounced /kjuː/." },
      { question: "Correct: ‘Water boiled at 100 °C.’", answer: "‘Water boils at 100 °C’ (a general truth)." },
      { question: "What are supporting details?", answer: "Facts, examples and reasons that back up the main idea." },
      { question: "State the main idea of ‘The New Yam Festival’.", answer: "It is a thanksgiving celebration that brings the community together." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "In traditional religion, a place where a deity is worshipped is a", options: ["shrine", "oracle", "amulet", "charm"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "A person who consults the gods to find hidden knowledge or foretell the future is a", options: ["drummer", "diviner", "chief", "trader"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "An object worn on the body for protection against evil is", options: ["a shrine", "a ritual", "an amulet", "a libation"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "The pouring of drink as an offering to the gods or ancestors is called", options: ["sacrifice", "divination", "ritual", "libation"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Which of these words contains the cluster /skw/?", options: ["square", "scare", "score", "sword"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Which of these words contains the cluster /kw/?", options: ["echo", "equal", "cue", "quay"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Choose the correct option: ‘They ___ to the shrine yesterday.’", options: ["go", "goes", "went", "have gone"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Choose the correct option: ‘The sun ___ in the east.’", options: ["rose", "is rising", "will rise", "rises"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Choose the correct option: ‘Next week, the priest ___ the festival.’", options: ["will open", "opened", "has opened", "was opening"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Which sentence is a supporting detail for the main idea ‘Festivals unite communities’?", options: ["Festivals are boring.", "Families travel home for the festival every year.", "Some people dislike noise.", "The weather was hot last year."], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Supporting details in a paragraph", options: ["replace the main idea", "introduce a new topic", "give facts, examples or reasons for the main idea", "always come in the last sentence"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Choose the correct option: ‘She ___ to church every Sunday.’", options: ["go", "going", "gone", "goes"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "A ‘ritual’ is", options: ["a set of actions performed in a fixed way in a ceremony", "a person who sells charms", "a sacred animal", "a drink offering"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Which of these words does NOT contain the cluster /kw/?", options: ["quarter", "queue", "question", "quiet"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Explain the meaning of five words associated with traditional religion.", answer: "Sample answers: shrine: a place where a deity is worshipped; diviner: a person who consults the gods to find hidden knowledge; libation: drink poured as an offering; amulet: a charm worn for protection; ritual: a set of actions performed in a fixed way in a ceremony; deity: a god or goddess; oracle: a shrine or person through which a god is believed to speak." },
    { number: 16, kind: "Theory", prompt: "Write two words containing /kw/ and two containing /skw/, and name one word spelt with qu that has no /kw/.", answer: "Sample answers: /kw/ queen, equal; /skw/ square, squeeze. No /kw/: queue (/kjuː/), quay (/kiː/) or unique." },
    { number: 17, kind: "Theory", prompt: "Explain the uses of the simple present, simple past and simple future tenses, with an example of each.", answer: "Simple present: habits and general truths: ‘She goes to church every Sunday.’ Simple past: completed actions at a definite past time: ‘They went to the shrine yesterday.’ Simple future: actions to come, with will + base verb: ‘The priest will open the festival next week.’" },
    { number: 18, kind: "Theory", prompt: "Read the passage ‘The New Yam Festival’ in section 3. State its main idea and give three supporting details.", answer: "Main idea: the New Yam Festival is a thanksgiving celebration that brings the community together. Supporting details (any three): the first yams are offered to the deities and ancestors; a libation is poured; families roast and pound yams; masquerades dance; people from the cities travel home to join their relatives." },
    { number: 19, kind: "Theory", prompt: "Correct the tense errors: ‘Yesterday my uncle go to the farm. Water boiled at 100 °C. Tomorrow we went to Ibadan.’", answer: "‘Yesterday my uncle went to the farm. Water boils at 100 °C. Tomorrow we will go to Ibadan.’" },
    { number: 20, kind: "Theory", prompt: "Write a short paragraph with the main idea ‘Festivals are important to Nigerian communities’, and three supporting details.", answer: "Sample: ‘Festivals are important to Nigerian communities. They give people a chance to give thanks for the harvest and to honour their ancestors. They bring family members home from the cities, which keeps relatives close. They also attract visitors and traders, which brings money into the town.’" },
  ] as PracticeQuestion[],
};
