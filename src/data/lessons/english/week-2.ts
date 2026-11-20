import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const engWeek2: Lesson = {
  id: "ss1-first-english-week-2",
  week: "Week 02",
  title: "Nouns and gender; family life; narrative writing",
  subtitle: "Learn the vocabulary of family life and family ceremonies, listen for word meanings in context, plan a narrative essay, and use the four genders of nouns correctly.",
  source: "Written by Edify for the SS1 First Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Use words for relatives, family activities and family ceremonies correctly.",
    "Work out word meanings from context while listening to a passage.",
    "Plan and write a narrative essay with a clear beginning, middle and end.",
    "Identify masculine, feminine, common and neuter nouns.",
    "Give the masculine or feminine form of common nouns.",
  ],
  sections: [
    {
      heading: "1. Vocabulary: family life",
      paragraphs: [
        "Relatives: a nuclear family is a father, a mother and their children; an extended family also includes grandparents, uncles, aunts, cousins, nephews and nieces. Your siblings are your brothers and sisters. In-laws are relatives by marriage, such as a mother-in-law or a brother-in-law. A step-mother is your father’s wife who is not your mother, and a half-brother shares one parent with you. Your spouse is your husband or wife.",
        "Family activities and ceremonies: courtship (the period when a couple get to know each other before marriage), engagement, introduction, bride price, wedding, the bride and the bridegroom; naming ceremony (when a newborn baby is given a name, often on the eighth day); burial or funeral, mourners, wake-keeping, condolence (sympathy for the bereaved). A widow is a woman whose husband has died, a widower a man whose wife has died, an orphan a child who has lost both parents, and an heir someone who inherits property.",
      ],
    },
    {
      heading: "2. Listening comprehension: meaning in context",
      paragraphs: [
        "In listening comprehension you hear a passage once or twice and must answer from memory, so listen for the main events and for clues around new words. Note down key names, numbers and words while you listen.",
        "Passage (to be read aloud): The naming ceremony. ‘On the eighth day after baby Tolani was born, the whole extended family gathered in the compound before sunrise. Grandmother, the eldest present, held the infant and touched her lips with honey, salt and water, praying that her life would be sweet, meaningful and never dry. Relatives whispered the names they had chosen, and the baby received seven names in all. After the prayers, the guests feasted on jollof rice and moin-moin until noon. My uncle, who is usually reserved, surprised everyone by dancing until his cap fell off.’",
        "From context, ‘infant’ must mean a very young baby, because Grandmother held her on the eighth day after her birth. ‘Reserved’ means quiet and not showing much feeling: we know because his dancing ‘surprised everyone’.",
      ],
    },
    {
      heading: "3. Writing: the narrative essay",
      paragraphs: [
        "A narrative essay tells a story, usually about something that happened to you. It is written in the first person (I, we) and in the past tense, and it follows the order of events. Topic for practice: ‘My first day at college’.",
        "Plan before you write. Introduction: set the scene: when it was, where, and how you felt (excited, nervous). Body: two or three paragraphs, each covering one stage of the day, for example arriving at the gate, the first lessons, and a surprising or funny incident that is the high point (climax). Conclusion: how the day ended and what you learned or felt afterwards.",
        "Sample opening: ‘I will never forget the morning of my first day at Unity College. My new sandals pinched my feet and my school bag felt heavier than a bag of cement, yet my heart was racing with excitement as Father drove through the big blue gate.’ Notice how the details let the reader see and feel the moment.",
      ],
      points: [
        "First person and past tense",
        "Introduction sets the scene",
        "Body follows the order of events and builds to a climax",
        "Conclusion says how it ended and what you felt or learned",
      ],
    },
    {
      heading: "4. Grammar: nouns and gender",
      paragraphs: [
        "English nouns fall into four genders. Masculine nouns refer to males: king, father, bull, cock, nephew. Feminine nouns refer to females: queen, mother, cow, hen, niece. Common-gender nouns can refer to either: teacher, doctor, parent, child, student, cousin. Neuter nouns refer to things without sex: table, book, stone, river.",
        "Feminine forms are made in three main ways. Adding -ess: host → hostess, heir → heiress, prince → princess, lion → lioness, actor → actress. Using a different word: bachelor → spinster, nephew → niece, monk → nun, ram → ewe, drake → duck, gander → goose, stallion → mare, lad → lass, bull → cow, wizard → witch. Changing part of a compound: landlord → landlady, grandfather → grandmother, he-goat → she-goat.",
        "Two unusual pairs: widower comes from the feminine widow, and bridegroom from the feminine bride, so here the masculine word is the longer one. In modern English many job titles such as actor, author and chairperson are used for both sexes.",
      ],
      points: [
        "Masculine: male (king, bull)",
        "Feminine: female (queen, cow)",
        "Common: either (teacher, parent)",
        "Neuter: no sex (table, stone)",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Common gender means the noun can be male or female (teacher, parent). Neuter means it has no sex at all (table).",
    "The masculine of widow is widower, and the masculine of bride is bridegroom.",
    "Nephew → niece, monk → nun, drake → duck, gander → goose, stallion → mare, ram → ewe. These are often tested.",
    "Siblings are brothers and sisters; in-laws are relatives by marriage.",
    "In listening comprehension you cannot look back, so note key names and events as you listen.",
    "A narrative essay must keep to the past tense. Switching tenses in the middle loses marks.",
    "Give a narrative a climax: the most exciting moment, near the end of the body.",
  ],
  summary:
    "This week you learned the words for relatives and family ceremonies such as courtship, weddings, naming ceremonies and funerals, and practised working out word meanings while listening. A narrative essay is written in the first person and past tense, with an introduction that sets the scene, a body that follows the events to a climax, and a conclusion. Nouns are masculine, feminine, common or neuter, and feminine forms are made with -ess, with a different word, or by changing part of a compound.",
  quick: {
    intro: "Week 2 revision sheet. Learn the gender pairs and the family words.",
    blocks: [
      {
        heading: "1. Four genders",
        points: [
          "Masculine: king, bull. Feminine: queen, cow.",
          "Common: teacher, parent, child. Neuter: table, stone.",
        ],
      },
      {
        heading: "2. Gender pairs",
        points: [
          "host/hostess, heir/heiress, prince/princess.",
          "bachelor/spinster, nephew/niece, monk/nun, ram/ewe.",
          "drake/duck, gander/goose, stallion/mare, lad/lass.",
          "widower/widow, bridegroom/bride, landlord/landlady.",
        ],
        warning: "Widower and bridegroom are the masculine words.",
      },
      {
        heading: "3. Family words",
        points: [
          "Nuclear vs extended family; siblings; in-laws; spouse.",
          "Courtship, wedding, naming ceremony, burial, condolence.",
          "Widow, widower, orphan, heir.",
        ],
      },
      {
        heading: "4. Narrative essay",
        points: [
          "First person, past tense, events in order.",
          "Introduction → body with climax → conclusion.",
        ],
        memory: "Who, where, when → what happened → how it ended.",
      },
    ],
    likely: [
      { question: "Give the feminine of nephew, host and bachelor.", answer: "niece, hostess, spinster." },
      { question: "Give the masculine of widow and duck.", answer: "widower and drake." },
      { question: "Name the four genders of nouns, with an example of each.", answer: "Masculine (king), feminine (queen), common (teacher), neuter (table)." },
      { question: "What is the difference between a nuclear and an extended family?", answer: "A nuclear family is parents and their children; an extended family also includes grandparents, uncles, aunts, cousins and other relatives." },
      { question: "What is courtship?", answer: "The period when a couple get to know each other before marriage." },
      { question: "What is an orphan?", answer: "A child who has lost both parents." },
      { question: "State three features of a narrative essay.", answer: "First person, past tense, and events in order building to a climax." },
      { question: "Which gender is the noun ‘parent’?", answer: "Common gender: a parent can be male or female." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "What is the feminine of ‘nephew’?", options: ["niece", "nephewess", "aunt", "cousin"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "What is the masculine of ‘duck’?", options: ["gander", "drake", "cock", "stallion"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "Which of these nouns is of common gender?", options: ["king", "queen", "teacher", "table"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Which of these nouns is of neuter gender?", options: ["uncle", "nurse", "pupil", "book"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "What is the feminine of ‘bachelor’?", options: ["spinster", "widow", "bride", "mistress"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "What is the masculine of ‘widow’?", options: ["widowman", "widower", "widows", "husband"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "A ceremony at which a newborn baby is given a name is called a", options: ["wedding", "burial", "naming ceremony", "coronation"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "The son of my father’s brother is my", options: ["nephew", "uncle", "brother-in-law", "cousin"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "The period during which a man and a woman get to know each other before marriage is", options: ["courtship", "wedding", "dowry", "divorce"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "‘Siblings’ means", options: ["parents", "brothers and sisters", "cousins", "grandparents"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "What is the feminine of ‘host’?", options: ["hostman", "hosty", "hostess", "guest"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "A child who has lost both parents is", options: ["an heir", "a ward", "a spinster", "an orphan"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "What is the masculine of ‘mare’?", options: ["stallion", "colt", "bull", "ram"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Which word refers to people related to you through marriage?", options: ["siblings", "in-laws", "ancestors", "descendants"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Name the four genders of nouns and give two examples of each.", answer: "Masculine (male): king, father. Feminine (female): queen, mother. Common (either sex): teacher, parent. Neuter (no sex): table, stone." },
    { number: 16, kind: "Theory", prompt: "Give the opposite gender of each word: king, nun, ram, heir, landlord, bride, cock, lad.", answer: "queen, monk, ewe, heiress, landlady, bridegroom, hen, lass." },
    { number: 17, kind: "Theory", prompt: "Write an outline for a narrative essay titled ‘My first day at college’ and state three features of a good narrative essay.", answer: "Outline: Introduction: the date, the school and my feelings that morning. Body 1: arriving at the gate and being shown to my class. Body 2: the first lessons and meeting new classmates. Body 3 (climax): a surprising or funny incident, such as being mistaken for a senior student. Conclusion: going home tired but happy, and what the day taught me. Features: written in the first person and past tense; events in the order they happened; a clear climax and conclusion; vivid details." },
    { number: 18, kind: "Theory", prompt: "Listen to (or read) the passage ‘The naming ceremony’ in section 2. (a) On which day was the ceremony held? (b) Why was the baby’s lip touched with honey? (c) What does ‘reserved’ mean, and what clue tells you?", answer: "(a) On the eighth day after the baby was born. (b) As a prayer that her life would be sweet. (c) Reserved means quiet and not showing much feeling. The clue is that the uncle’s dancing ‘surprised everyone’, which shows he does not usually behave that way." },
    { number: 19, kind: "Theory", prompt: "Use each of these words in a sentence that shows its meaning: condolence, spouse, heir, courtship, widower.", answer: "Sample answers: ‘We visited the family to offer our condolence after the funeral.’ ‘Each guest came with his or her spouse.’ ‘As the only son, he was the heir to his father’s farm.’ ‘Their courtship lasted two years before the wedding.’ ‘After his wife died, the widower raised their children alone.’" },
    { number: 20, kind: "Theory", prompt: "Explain the difference between a nuclear family and an extended family, and say which is more common in your community.", answer: "A nuclear family is made up of a father, a mother and their children. An extended family includes them and other relatives such as grandparents, uncles, aunts and cousins, who may live together or support one another closely. The second part is the student’s own observation, for example: ‘In my community, extended families are common because relatives often live in the same compound and help one another.’" },
  ] as PracticeQuestion[],
};
