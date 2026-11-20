import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const engWeek10: Lesson = {
  id: "ss1-first-english-week-10",
  week: "Week 10",
  title: "Irregular verbs in use; listening to a debate",
  subtitle: "Pronounce /j/ before /uː/ in words like tune, duty and new, follow the main points of a debate, find main ideas in a passage, and use irregular verb forms correctly in different tenses.",
  source: "Written by Edify for the SS1 First Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Pronounce /j/ after t, d, n and s before /uː/, as in tune, duty, new and assume.",
    "Identify the speakers and main points of a debate.",
    "State the main idea of a passage in your own words.",
    "Choose between the past tense and the past participle of irregular verbs.",
    "Use past participles correctly in perfect tenses and the passive voice.",
  ],
  sections: [
    {
      heading: "1. Spoken English: consonants followed by /j/ and /uː/",
      paragraphs: [
        "In standard British pronunciation, which Nigerian examinations follow, /j/ is heard after t, d, n and s before /uː/: tune /tjuːn/, Tuesday /ˈtjuːzdeɪ/, student /ˈstjuːdənt/, duty /ˈdjuːti/, due /djuː/, produce /prəˈdjuːs/, new /njuː/, news /njuːz/, nude /njuːd/, assume /əˈsjuːm/, suit (also said /suːt/).",
        "Compare words with plain /uː/: tool, two, tooth, do, doom, noon, moon, soon. The difference changes the word: do /duː/ and due /djuː/, too /tuː/ and tune /tjuːn/, noon /nuːn/ and new /njuː/.",
      ],
      points: [
        "/tj/ tune, Tuesday, student",
        "/dj/ duty, due, produce",
        "/nj/ new, news",
        "No /j/: tool, do, noon, moon",
      ],
    },
    {
      heading: "2. Listening comprehension: a short debate",
      paragraphs: [
        "In a debate, two sides argue about a motion (topic). The proposer speaks for the motion and the opposer against it. A chairperson keeps order and calls each speaker, and a timekeeper checks that no one speaks too long. Listen for each speaker’s side and the main reasons they give.",
        "Debate (to be read aloud). Motion: ‘Day school is better than boarding school.’ Proposer: ‘Day students go home to their parents every evening, so they receive guidance and love, eat home-cooked meals and are safer from bullying. Day school is also cheaper for families.’ Opposer: ‘Boarding students are not distracted by chores or television, so they study more. They learn independence, discipline and how to live with people from different backgrounds, and they make lifelong friends.’",
        "Main points for: parental guidance, safety and lower cost. Main points against: fewer distractions, independence and discipline, and wider friendships.",
      ],
    },
    {
      heading: "3. Reading comprehension: the main idea",
      paragraphs: [
        "Passage: Small savings. ‘Many students believe saving money is only for adults with salaries. Yet a student who keeps back just ₦100 from each day’s pocket money will have about ₦3,000 at the end of a month and over ₦30,000 by the end of a school year. That could pay for textbooks, a new pair of sandals or a contribution to the family’s school fees. Saving early also builds a habit: people who learn to save small amounts when they are young usually find it easier to manage larger sums later. The lesson is simple: it is not the size of your income but the discipline of saving that counts.’",
        "The main idea is stated in the last sentence, the topic sentence of this passage: discipline in saving matters more than the size of one’s income. The figures about ₦100 a day are supporting details. Main ideas are often, but not always, in the first or last sentence of a paragraph.",
      ],
    },
    {
      heading: "4. Grammar: irregular verbs in use",
      paragraphs: [
        "The simple past (went, saw, wrote) stands alone and is used with finished time expressions such as yesterday, last week and in 2019: ‘I saw him yesterday.’ The past participle (gone, seen, written) is never used alone as a verb. It follows has or have in the present perfect (‘She has eaten’), had in the past perfect (‘By the time we arrived, the film had begun’) and a form of be in the passive voice (‘The letter was written by the principal’).",
        "So: ‘I seen him’ is wrong (‘I saw him’ or ‘I have seen him’); ‘She has ate’ is wrong (‘She has eaten’); ‘The trophy was stole’ is wrong (‘The trophy was stolen’).",
        "In the passive voice, the object of the active sentence becomes the subject, and the verb becomes be + past participle: ‘The farmer sold the goats’ becomes ‘The goats were sold by the farmer.’ ‘They have built a new bridge’ becomes ‘A new bridge has been built.’",
      ],
      points: [
        "Past tense alone: I saw, she went, they wrote",
        "Participle after has/have/had: has eaten, had begun",
        "Participle after be (passive): was written, were sold",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Never use a past participle alone as a verb: ‘I seen’ and ‘He done it’ are wrong.",
    "After has, have or had, never use the simple past: ‘has ate’ and ‘had went’ are wrong.",
    "Yesterday, last week and ago need the simple past, not the present perfect: ‘I saw him yesterday’, not ‘I have seen him yesterday’.",
    "The passive needs be + past participle: ‘was stolen’, not ‘was stole’.",
    "In British pronunciation, tune, duty and new have /j/; tool, do and noon do not.",
    "The proposer speaks for the motion, the opposer against it, and the chairperson keeps order.",
    "Supporting details such as figures and examples are not the main idea; look for the sentence they all support.",
  ],
  summary:
    "In standard British pronunciation, /j/ comes before /uː/ after t, d, n and s (tune, duty, new, assume), unlike tool, do and noon. In a debate, the proposer argues for the motion and the opposer against it, under a chairperson. The main idea of a passage is the point its details support, often in the first or last sentence. Irregular verbs must be used in the right form: the simple past stands alone with finished time, while the past participle follows has, have or had and forms the passive with be.",
  quick: {
    intro: "Week 10 revision sheet. Past tense or past participle?",
    blocks: [
      {
        heading: "1. Which form?",
        points: [
          "Simple past alone: ‘I saw him yesterday.’",
          "has/have/had + participle: ‘She has eaten’, ‘It had begun’.",
          "be + participle (passive): ‘The cup was broken.’",
        ],
        warning: "‘I seen’, ‘has ate’, ‘was stole’ are all wrong.",
      },
      {
        heading: "2. /j/ before /uː/",
        points: [
          "tune, Tuesday, student; duty, due; new, news; assume.",
          "No /j/: tool, too, do, noon, moon.",
        ],
      },
      {
        heading: "3. Debates and main ideas",
        points: [
          "Proposer: for. Opposer: against. Chairperson: keeps order.",
          "Main idea = the point the details support.",
        ],
        memory: "Details prove it; the main idea is what they prove.",
      },
    ],
    likely: [
      { question: "Fill in: ‘By the time we arrived, the film had already ___ (begin).’", answer: "begun." },
      { question: "Correct: ‘I seen him yesterday.’", answer: "‘I saw him yesterday.’" },
      { question: "Put in the passive: ‘The farmer sold the goats.’", answer: "‘The goats were sold by the farmer.’" },
      { question: "Which word has /j/ in British English: do or due?", answer: "due /djuː/." },
      { question: "Who speaks against the motion in a debate?", answer: "The opposer." },
      { question: "Fill in: ‘She has ___ (eat) all her food.’", answer: "eaten." },
      { question: "What is a topic sentence?", answer: "The sentence that states the main idea of a paragraph." },
      { question: "State the main idea of ‘Small savings’.", answer: "The discipline of saving matters more than the size of one’s income." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "In standard British pronunciation, which of these words contains /tj/?", options: ["tune", "tool", "two", "tooth"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "In standard British pronunciation, which of these words contains /dj/?", options: ["do", "duty", "doom", "droop"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "In standard British pronunciation, which of these words contains /nj/?", options: ["noon", "moon", "new", "nook"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Which pair of words differs only in the sound /j/?", options: ["tune – tone", "new – now", "dew – dot", "do – due"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Choose the correct option: ‘By the time we arrived, the film had already ___.’", options: ["begun", "began", "begin", "begins"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Choose the correct option: ‘The letter was ___ by the principal himself.’", options: ["wrote", "written", "writ", "writing"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Choose the correct option: ‘I ___ him at the market yesterday.’", options: ["seen", "have seen", "saw", "see"], answer: "C", explanation: "Yesterday is finished time, so the simple past is needed." },
    { number: 8, kind: "Objective", prompt: "Choose the correct option: ‘She has ___ all her food.’", options: ["ate", "eat", "eated", "eaten"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "In a debate, the speaker who argues for the motion is the", options: ["proposer", "opposer", "chairperson", "timekeeper"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "In a debate, the person who keeps order and calls the speakers is the", options: ["proposer", "chairperson", "opposer", "audience"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Choose the correct option: ‘The boys ___ to the party last night.’", options: ["gone", "have gone", "went", "goed"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Choose the correct option: ‘The trophy had been ___ before the match ended.’", options: ["stole", "steal", "stealed", "stolen"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Choose the correct option: ‘He ___ his leg while playing football last week.’", options: ["hurt", "hurted", "hurts", "hurten"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "A topic sentence usually", options: ["ends the passage", "states the main idea of the paragraph", "gives an example", "asks a question"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Explain when /j/ is heard before /uː/ in standard British pronunciation, giving three words with it and three similar words without it.", answer: "In standard British pronunciation /j/ is heard after t, d, n and s before /uː/. With /j/: tune /tjuːn/, duty /ˈdjuːti/, new /njuː/ (also student, due, assume). Without /j/: tool /tuːl/, do /duː/, noon /nuːn/ (also too, moon, soon)." },
    { number: 16, kind: "Theory", prompt: "Fill each gap with the correct form of the verb in brackets: (a) By the time the police came, the robbers had ___ (flee). (b) The exam papers were ___ (give) out at nine. (c) I ___ (see) her at church last Sunday. (d) Have you ever ___ (fly) in an aeroplane? (e) The glass was ___ (break) by the wind.", answer: "(a) fled, (b) given, (c) saw, (d) flown, (e) broken." },
    { number: 17, kind: "Theory", prompt: "Explain the difference between the use of the simple past and the past participle, with two correct examples of each.", answer: "The simple past stands alone as the verb, usually with finished time: ‘She wrote the letter yesterday.’ ‘They went home early.’ The past participle is never used alone; it follows has, have or had in perfect tenses, or a form of be in the passive: ‘She has written the letter.’ ‘The letter was written by her.’" },
    { number: 18, kind: "Theory", prompt: "Listen to (or read) the debate in section 2. State the motion, then give two points made by the proposer and two by the opposer.", answer: "Motion: ‘Day school is better than boarding school.’ Proposer (any two): day students receive their parents’ guidance and love every day; they are safer from bullying; they eat home-cooked meals; day school is cheaper. Opposer (any two): boarders have fewer distractions and study more; they learn independence and discipline; they live with people from different backgrounds and make lifelong friends." },
    { number: 19, kind: "Theory", prompt: "Read the passage ‘Small savings’ in section 3. (a) State its main idea in your own words. (b) Which sentence states it? (c) Give one supporting detail.", answer: "(a) Being disciplined about saving is more important than how much money you receive. (b) The last sentence: ‘It is not the size of your income but the discipline of saving that counts.’ (c) Saving ₦100 a day gives about ₦3,000 a month and over ₦30,000 a year (or: early saving builds a habit that helps with larger sums later)." },
    { number: 20, kind: "Theory", prompt: "Change these sentences into the passive voice: (a) The farmer sold the goats. (b) They have built a new bridge. (c) The storm broke the windows.", answer: "(a) The goats were sold by the farmer. (b) A new bridge has been built. (c) The windows were broken by the storm." },
  ] as PracticeQuestion[],
};
