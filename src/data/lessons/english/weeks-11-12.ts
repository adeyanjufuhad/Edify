import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const engWeeks1112: Lesson = {
  id: "ss1-first-english-weeks-11-12",
  week: "Weeks 11–12",
  title: "Revision & examination",
  subtitle: "Revise the term’s sounds, vocabulary, grammar, comprehension and writing, then practise with a 30-question exam-style paper.",
  source: "Written by Edify for the SS1 First Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Recall the consonant sounds and clusters studied this term.",
    "Recall the vocabulary of the home, family life, agriculture, fishing and animal husbandry.",
    "Apply the rules for nouns, articles, nominalisation and irregular verbs.",
    "Use the methods for comprehension, listening and essay writing.",
    "Answer a full exam-style paper under timed conditions.",
  ],
  sections: [
    {
      heading: "1. Sounds",
      paragraphs: [
        "/θ/ thin, three; /ð/ this, mother; /z/ zoo, dogs; /ʒ/ measure, vision; /j/ yes, university. Clusters with /w/: queen, twin, swim, dwell, language (silent w in write, two, sword, answer). Clusters with /j/: pure, beauty, cute, few, view, music, huge, and in British pronunciation tune, duty and new (but not food, moon, do or noon).",
      ],
    },
    {
      heading: "2. Vocabulary",
      paragraphs: [
        "Home: ladle, sieve, grater, cutlery, crockery, pantry, settee, wardrobe. Family life: siblings, in-laws, spouse, courtship, naming ceremony, condolence, widow, orphan, heir. Agriculture: food and cash crops, clearing, tilling, weeding, mulching, thinning, irrigation, harvesting, fallow; implements such as the hoe, sickle, rake, wheelbarrow, knapsack sprayer, harrow and combine harvester. Fishing: canoe, trawler, net, bait, catch, fingerlings, fishmonger, aquaculture. Animal husbandry: calf, lamb, kid, piglet, layers, broilers, sty, pen, fodder, incubator, veterinary doctor.",
      ],
    },
    {
      heading: "3. Grammar",
      paragraphs: [
        "Nouns: plural rules (boxes, babies, knives, potatoes, men, sons-in-law, crises); no plural (furniture, advice, information, news); four genders and gender pairs; countable and uncountable nouns with many/much and fewer/less; proper, common, concrete, abstract and collective nouns.",
        "Articles: use ‘the’ for things known, unique or superlative, rivers, oceans, deserts, ranges, countries like the United States, instruments and groups (the rich). Leave it out with most countries, single lakes and mountains, diseases, meals, languages, sports, institutions used for their purpose and general statements.",
        "Nominalisation: adjectives → nouns (kindness, ability, freedom, bravery, length, pride); verbs → nouns (arrival, decision, development, failure, growth, choice, success); gerunds and agent nouns. Irregular verbs: learn the three forms, use the simple past alone and the participle after has/have/had or be.",
      ],
    },
    {
      heading: "4. Comprehension, listening and writing",
      paragraphs: [
        "Comprehension: work out word meanings from context, find each paragraph’s main idea and answer in your own words. Listening: note signal words, speakers and main points. Writing: narrative essays tell events in order in the past tense, building to a climax; descriptive essays paint a scene through the senses; oral compositions are clear, ordered and well paced.",
        "Exam technique: read each question twice, underline the key word (plural, past participle, opposite gender), answer in complete sentences in theory questions, and check spelling, especially of nouns such as explanation, generosity and criteria.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "No plural: furniture, equipment, information, advice, luggage. ‘News’ takes a singular verb.",
    "Widower and bridegroom are the masculine words; nephew → niece, monk → nun.",
    "Fewer with countable nouns, less with uncountable ones.",
    "No ‘the’ with malaria, Nigeria, Lake Chad, Mount Everest, breakfast, English or football.",
    "‘The poor’ takes a plural verb and no -s.",
    "Has/have/had + past participle: has gone, has rung, had begun. Never ‘has went’.",
    "Thomas and Thames begin with /t/; quay is /kiː/; food and moon have no /j/.",
    "Explanation, generosity and criteria are frequently misspelt.",
  ],
  summary:
    "This term covered consonant sounds (/θ/, /ð/, /z/, /ʒ/, /j/) and clusters with /w/ and /j/; vocabulary of the home, family life, agriculture, fishing and animal husbandry; nouns (number, gender, countability and types); the definite article and when to leave it out; nominalisation of adjectives and verbs; and irregular verbs. Comprehension and listening practice focused on meaning from context and main ideas, and writing covered narrative and descriptive essays and oral compositions.",
  quick: {
    intro: "Weeks 11–12 revision sheet. One block per strand: read it the night before the exam.",
    blocks: [
      {
        heading: "1. Sounds",
        points: [
          "/θ/ thin; /ð/ this; /z/ dogs; /ʒ/ measure; /j/ yes.",
          "/w/ clusters: queen, twin, swim (silent w: write, sword).",
          "/j/ clusters: cute, few, music; tune, duty, new.",
        ],
      },
      {
        heading: "2. Nouns and articles",
        points: [
          "knives, potatoes, mice, sons-in-law, crises; no plural: advice.",
          "Genders: masculine, feminine, common, neuter.",
          "the Niger, the Alps, the United States; but Nigeria, Lake Chad, malaria.",
        ],
      },
      {
        heading: "3. Word forms",
        points: [
          "brave → bravery; wise → wisdom; long → length.",
          "arrive → arrival; decide → decision; grow → growth.",
          "swim–swam–swum; write–wrote–written; teach–taught–taught.",
        ],
        warning: "has gone, not ‘has went’.",
      },
      {
        heading: "4. Writing",
        points: [
          "Narrative: past tense, events in order, climax, ending.",
          "Descriptive: senses, precise adjectives, clear order.",
        ],
        memory: "Narrative tells; descriptive shows.",
      },
    ],
    likely: [
      { question: "Give the plural of leaf, passer-by and criterion.", answer: "leaves, passers-by, criteria." },
      { question: "Give the feminine of monk and the masculine of bride.", answer: "nun; bridegroom." },
      { question: "Which word contains /ʒ/: sugar, pleasure, shoe?", answer: "pleasure." },
      { question: "Correct: ‘Less students attended this year.’", answer: "‘Fewer students attended this year.’" },
      { question: "Give the noun forms of true and refuse.", answer: "truth and refusal." },
      { question: "Give the past tense and past participle of begin.", answer: "began, begun." },
      { question: "Fill in: ‘We visited ___ Republic of Benin.’", answer: "the." },
      { question: "State one difference between narrative and descriptive essays.", answer: "A narrative tells a sequence of events; a descriptive essay paints a picture of a person, place or scene through the senses." },
      { question: "Who speaks against the motion in a debate?", answer: "The opposer." },
      { question: "What is the young of a sheep called?", answer: "a lamb." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "What is the plural of ‘leaf’?", options: ["leaves", "leafs", "leafes", "leave"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "What is the plural of ‘passer-by’?", options: ["passer-bys", "passers-by", "passers-bys", "passer-by"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "What is the feminine of ‘monk’?", options: ["monkess", "mistress", "nun", "maiden"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Which of these nouns is of common gender?", options: ["aunt", "bull", "niece", "cousin"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Which of these words contains the sound /ð/?", options: ["mother", "moth", "Thomas", "think"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Which of these words contains the sound /ʒ/?", options: ["sugar", "pleasure", "shoe", "nation"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Which of these is an uncountable noun?", options: ["book", "bag", "equipment", "box"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Choose the correct option: ‘___ students attended the lecture than last year.’", options: ["Less", "Little", "Much", "Fewer"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Complete with the correct collective noun: ‘a ___ of ships’.", options: ["fleet", "flock", "herd", "pride"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Which of these is an abstract noun?", options: ["freely", "freedom", "free", "freer"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "In which of these words is the letter w silent?", options: ["swim", "twin", "answer", "swell"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Choose the correct option: ‘We visited ___ Republic of Benin last year.’", options: ["no article", "a", "an", "the"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Choose the correct option: ‘___ typhoid is spread through contaminated food and water.’", options: ["no article", "The", "A", "An"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Choose the correct option: ‘She can play ___ piano very well.’", options: ["a", "the", "an", "no article"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "What is the noun form of ‘true’?", options: ["trueness", "truely", "truth", "truthful"], answer: "C" },
    { number: 16, kind: "Objective", prompt: "What is the noun form of ‘refuse’?", options: ["refusement", "refusation", "refusance", "refusal"], answer: "D" },
    { number: 17, kind: "Objective", prompt: "A person who sells fish is a", options: ["fishmonger", "fisherman", "trawler", "angler"], answer: "A" },
    { number: 18, kind: "Objective", prompt: "What is the young of a sheep called?", options: ["kid", "lamb", "calf", "foal"], answer: "B" },
    { number: 19, kind: "Objective", prompt: "Which of these words contains the cluster /kj/?", options: ["coop", "cut", "cute", "coat"], answer: "C" },
    { number: 20, kind: "Objective", prompt: "What is the past participle of ‘begin’?", options: ["began", "beginned", "begin", "begun"], answer: "D" },
    { number: 21, kind: "Objective", prompt: "Choose the correct option: ‘The window was ___ by the boys.’", options: ["broken", "broke", "breaked", "break"], answer: "A" },
    { number: 22, kind: "Objective", prompt: "Choose the correct option: ‘I ___ the film last week.’", options: ["seen", "saw", "have seen", "see"], answer: "B" },
    { number: 23, kind: "Objective", prompt: "A narrative essay is usually written in the", options: ["future tense", "imperative mood", "past tense", "present continuous tense"], answer: "C" },
    { number: 24, kind: "Objective", prompt: "In a debate, the speaker who argues against the motion is the", options: ["proposer", "chairperson", "timekeeper", "opposer"], answer: "D" },
    { number: 25, kind: "Theory", prompt: "Give the plural of each noun: wife, hero, mouse, criterion, sheep, roof.", answer: "wives, heroes, mice, criteria, sheep, roofs." },
    { number: 26, kind: "Theory", prompt: "Correct the errors in this passage: ‘The informations about the malaria was given by the nurse. The poors has suffered much, and less families can afford the treatment.’", answer: "‘The information about malaria was given by the nurse. The poor have suffered much, and fewer families can afford the treatment.’ (Information has no plural; malaria takes no article; ‘the poor’ takes a plural verb and no -s; families are countable, so fewer.)" },
    { number: 27, kind: "Theory", prompt: "Give the noun form of each word: arrive, decide, brave, wise, grow, deep.", answer: "arrival, decision, bravery, wisdom, growth, depth." },
    { number: 28, kind: "Theory", prompt: "Give the past tense and past participle of each verb: swim, teach, flee, choose, ring, lie (to rest).", answer: "swam, swum; taught, taught; fled, fled; chose, chosen; rang, rung; lay, lain." },
    { number: 29, kind: "Theory", prompt: "Write five sentences, one for each, using the article correctly with: (a) something unique, (b) a river, (c) a country, (d) a disease, (e) a meal.", answer: "Sample answers: (a) ‘The moon was full last night.’ (b) ‘The River Benue joins the Niger at Lokoja.’ (c) ‘Ghana is west of Nigeria.’ (no article) (d) ‘Cholera spreads through dirty water.’ (no article) (e) ‘We had dinner at eight.’ (no article)" },
    { number: 30, kind: "Theory", prompt: "Explain the difference between a narrative essay and a descriptive essay, and write an outline for a descriptive essay titled ‘A visit to a fish market’.", answer: "A narrative essay tells a sequence of events in the past tense, building to a climax. A descriptive essay paints a vivid picture of a person, place or scene, appealing to the senses. Outline: Introduction: when I went and my first impression of the market. Body 1 (sight): stalls of fresh and smoked fish, canoes at the jetty, the crowd. Body 2 (sound): traders calling prices, haggling buyers, the slap of fish on wooden tables. Body 3 (smell and touch): the strong smell of fish and smoke, the wet, slippery ground. Body 4: the people: fishermen, fishmongers and buyers. Conclusion: my feelings as I left." },
  ] as PracticeQuestion[],
};
