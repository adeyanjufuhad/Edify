import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const engWeek1: Lesson = {
  id: "ss1-first-english-week-1",
  week: "Week 01",
  title: "Nouns: number; vocabulary of the home",
  subtitle: "Give a short oral narrative, learn the words for things in the home, work out word meanings from context, and form the plurals of nouns correctly, including the tricky ones.",
  source: "Written by Edify for the SS1 First Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Tell a short story aloud in a clear order, using a picture or an event as a guide.",
    "Name and use common words for the kitchen, the pantry, the living room and the bedroom.",
    "Work out the meaning of a word from its context, and use a dictionary to check it.",
    "Form the plurals of regular and irregular nouns.",
    "Avoid common errors with nouns that have no plural or are always plural.",
  ],
  sections: [
    {
      heading: "1. Spoken English: oral narrative composition",
      paragraphs: [
        "An oral narrative is a story told aloud. When you are given a picture chart, look at it carefully first and ask: who is in it, where are they, what is happening, what happened just before, and what might happen next? Then tell the events in the order they happened.",
        "A good oral narrative has a clear beginning that sets the scene (‘Last Saturday, my mother sent me to the market…’), a middle where the events build up, and an ending that rounds the story off. Speak in the past tense, use linking words such as first, then, suddenly, after that and finally, and speak clearly at a steady pace, looking at your listeners.",
      ],
      points: [
        "Beginning: who, where and when",
        "Middle: events in order, building to the main point",
        "Ending: how it finished and how people felt",
        "Use the past tense and linking words",
      ],
    },
    {
      heading: "2. Vocabulary: the home",
      paragraphs: [
        "Kitchen: cooker (or stove), oven, kettle, pot, frying pan, saucepan, ladle (a deep spoon for serving soup), sieve (for separating fine particles from coarse ones), grater, mortar and pestle, grinding stone, chopping board, cutlery (knives, forks and spoons), crockery (plates, cups, bowls and dishes), refrigerator and freezer.",
        "Pantry: a small room or cupboard where food is stored, such as bags of rice, tins of tomato paste and tubers of yam. Living room (also called the sitting room or parlour): sofa or settee, armchair, centre table, rug, curtains, bookshelf, ceiling fan and television. Bedroom: wardrobe, mattress, pillow, bedspread and dressing table.",
      ],
    },
    {
      heading: "3. Reading comprehension: meaning from context",
      paragraphs: [
        "Passage: Mama Nkechi’s kitchen. ‘Mama Nkechi’s kitchen was small but spotless. Every morning she scrubbed the pots until they gleamed, and she hung the ladles and sieves on nails above the sink. On the shelf beside the window stood a row of tins: salt, crayfish, dried pepper and tomato paste, each one labelled in her neat handwriting. Her children teased her that the kitchen was tidier than the parlour. “A clean kitchen keeps the family healthy,” she would reply. “Germs love a dirty pot.” When the rains flooded the backyard one July, the water crept under the kitchen door, but nothing was ruined: Mama Nkechi had already stored the bags of rice and garri on the highest shelf of the pantry.’",
        "Context means the words and sentences around a word. If you meet an unfamiliar word, read the whole sentence and the sentences near it. ‘She scrubbed the pots until they gleamed’ tells us that gleamed means shone brightly, because scrubbing makes pots shiny. ‘Spotless’ is explained by the rest of the paragraph: the kitchen was completely clean. After guessing from context, check the meaning in a dictionary, which also gives the part of speech and the pronunciation. Newspapers and magazines are good places to meet new words in real use.",
      ],
    },
    {
      heading: "4. Grammar: nouns and number",
      paragraphs: [
        "Number tells us whether a noun is singular (one) or plural (more than one). Most nouns add -s: book → books. Nouns ending in s, ss, sh, ch, x or z add -es: bus → buses, church → churches, box → boxes.",
        "Nouns ending in a consonant + y change y to ies: baby → babies, lady → ladies. Nouns ending in a vowel + y simply add -s: day → days, key → keys. Many nouns ending in f or fe change to ves: knife → knives, wife → wives, leaf → leaves, but some just add -s: roof → roofs, chief → chiefs, belief → beliefs.",
        "Nouns ending in o: some add -es (potato → potatoes, tomato → tomatoes, hero → heroes, echo → echoes) and others add -s (piano → pianos, photo → photos, radio → radios, video → videos). Irregular plurals change their vowel or ending: man → men, woman → women, foot → feet, tooth → teeth, mouse → mice, child → children, ox → oxen. Some nouns are the same in both forms: sheep, deer, fish, aircraft.",
        "Compound nouns usually pluralise the main word: son-in-law → sons-in-law, passer-by → passers-by, commander-in-chief → commanders-in-chief. Some nouns from Latin and Greek keep their original plurals: crisis → crises, analysis → analyses, criterion → criteria, phenomenon → phenomena, radius → radii, medium → media.",
        "Some nouns have no plural form in standard English and take a singular verb: furniture, equipment, information, advice, luggage, news. Say ‘a piece of advice’ or ‘two items of furniture’, never ‘advices’ or ‘furnitures’. Others are always plural: scissors, trousers, spectacles, pliers, so ‘my trousers are torn’.",
      ],
      points: [
        "s, ss, sh, ch, x, z → add -es",
        "consonant + y → ies; vowel + y → s",
        "f/fe → ves (but roofs, chiefs, beliefs)",
        "Irregular: men, feet, teeth, mice, children, oxen",
        "No plural: furniture, equipment, information, advice, luggage, news",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "‘Furnitures’, ‘equipments’, ‘informations’, ‘advices’ and ‘luggages’ are wrong in standard English. These nouns have no plural.",
    "‘News’ looks plural but takes a singular verb: ‘The news is good.’",
    "Roof, chief and belief just add -s. Do not write ‘rooves’ or ‘chieves’.",
    "Potato, tomato, hero and echo add -es; piano, photo, radio and video add only -s.",
    "In compound nouns, the main word takes the plural: sons-in-law, not son-in-laws.",
    "Crisis → crises, criterion → criteria, phenomenon → phenomena: learn these, as they come up often.",
    "When guessing a word from context, read the whole sentence and the one after it before deciding.",
  ],
  summary:
    "This week you practised telling a short story aloud in order, learned words for the kitchen, pantry, living room and bedroom, and saw how the words around an unfamiliar word reveal its meaning. Most nouns form their plural with -s or -es; words ending in consonant + y take -ies, many f/fe words take -ves, and irregular nouns such as man, tooth and child change form. Compound nouns pluralise the main word, foreign words keep their own plurals, and nouns such as furniture, advice and information have no plural at all.",
  quick: {
    intro: "Week 1 revision sheet. Learn the plural rules and the exceptions examiners love.",
    blocks: [
      {
        heading: "1. Regular plurals",
        points: [
          "book → books; box → boxes; church → churches.",
          "baby → babies; day → days.",
          "knife → knives; roof → roofs; chief → chiefs.",
          "potato → potatoes; piano → pianos.",
        ],
      },
      {
        heading: "2. Irregular and special",
        points: [
          "man → men; tooth → teeth; mouse → mice; child → children.",
          "sheep, deer, fish, aircraft: same in both forms.",
          "son-in-law → sons-in-law; passer-by → passers-by.",
          "crisis → crises; criterion → criteria; phenomenon → phenomena.",
        ],
      },
      {
        heading: "3. No plural / always plural",
        points: [
          "No plural: furniture, equipment, information, advice, luggage, news.",
          "Always plural: scissors, trousers, spectacles.",
        ],
        warning: "Never ‘advices’ or ‘furnitures’.",
      },
      {
        heading: "4. Home vocabulary",
        points: [
          "Ladle: deep serving spoon. Sieve: separates fine from coarse.",
          "Cutlery: knives, forks, spoons. Crockery: plates, cups, bowls.",
          "Pantry: room or cupboard for storing food.",
        ],
        memory: "Cutlery cuts; crockery holds.",
      },
    ],
    likely: [
      { question: "Give the plural of knife, roof and chief.", answer: "knives, roofs, chiefs." },
      { question: "Give the plural of son-in-law.", answer: "sons-in-law." },
      { question: "Give the plural of crisis and criterion.", answer: "crises and criteria." },
      { question: "Correct: ‘She gave me many advices about the furnitures.’", answer: "‘She gave me a lot of advice about the furniture.’" },
      { question: "Is it ‘The news is’ or ‘The news are’?", answer: "‘The news is’: news takes a singular verb." },
      { question: "What is a pantry?", answer: "A small room or cupboard where food is stored." },
      { question: "What is the difference between cutlery and crockery?", answer: "Cutlery is knives, forks and spoons; crockery is plates, cups, bowls and dishes." },
      { question: "State three features of a good oral narrative.", answer: "A clear beginning, events told in order with linking words, and a rounded-off ending, in the past tense." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "What is the plural of ‘knife’?", options: ["knives", "knifes", "knifeses", "knive"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "What is the plural of ‘chief’?", options: ["chieves", "chiefs", "chiefes", "chief"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "Which of these nouns has no plural form in standard English?", options: ["chair", "table", "furniture", "stool"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "What is the plural of ‘son-in-law’?", options: ["son-in-laws", "sons-in-laws", "son-ins-law", "sons-in-law"], answer: "D", explanation: "The main word, son, takes the plural." },
    { number: 5, kind: "Objective", prompt: "What is the plural of ‘crisis’?", options: ["crises", "crisises", "crisis", "crisi"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Choose the correct sentence.", options: ["The news are bad.", "The news is bad.", "The newses is bad.", "The new is bad."], answer: "B" },
    { number: 7, kind: "Objective", prompt: "What is the plural of ‘potato’?", options: ["potatos", "potatoe", "potatoes", "potato’s"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "What is the plural of ‘photo’?", options: ["photoes", "photo’s", "photoss", "photos"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "What is the plural of ‘child’?", options: ["children", "childs", "childrens", "childes"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "What is the plural of ‘phenomenon’?", options: ["phenomenas", "phenomena", "phenomenon", "phenomenums"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Which kitchen item is used to separate fine flour from lumps?", options: ["ladle", "grater", "sieve", "kettle"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "A small room or cupboard in a house where food is stored is called a", options: ["parlour", "lobby", "porch", "pantry"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Choose the word nearest in meaning to the word in capitals: ‘Their new flat is SPACIOUS enough for the whole family.’", options: ["roomy", "crowded", "beautiful", "expensive"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Which of these is traditionally used to pound pepper and other spices in a Nigerian kitchen?", options: ["grater", "mortar and pestle", "ladle", "sieve"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Give the plural of each of these nouns: box, baby, day, wife, roof, hero, piano, mouse, tooth, sheep.", answer: "boxes, babies, days, wives, roofs, heroes, pianos, mice, teeth, sheep." },
    { number: 16, kind: "Theory", prompt: "Explain, with two examples of each, how to form the plural of nouns ending in y.", answer: "If a consonant comes before the y, change y to ies: baby → babies, lady → ladies. If a vowel comes before the y, just add s: day → days, key → keys." },
    { number: 17, kind: "Theory", prompt: "Correct the errors in this sentence and explain them: ‘My uncle bought new furnitures, and the salesman gave him many advices and informations.’", answer: "‘My uncle bought new furniture, and the salesman gave him a lot of advice and information.’ Furniture, advice and information have no plural form in standard English, so they cannot take -s. To count them, use phrases such as ‘pieces of advice’ or ‘items of furniture’." },
    { number: 18, kind: "Theory", prompt: "Name five things found in a kitchen and five found in a living room. Use two of them in sentences of your own.", answer: "Kitchen (any five): cooker, kettle, pot, frying pan, ladle, sieve, grater, mortar and pestle, refrigerator, cutlery, crockery. Living room (any five): sofa, armchair, centre table, rug, curtains, bookshelf, ceiling fan, television. Sample sentences: ‘Mother stirred the soup with a ladle.’ ‘We sat on the sofa to watch the news.’" },
    { number: 19, kind: "Theory", prompt: "Read the passage ‘Mama Nkechi’s kitchen’ in section 3. (a) What does ‘spotless’ mean, and how does the passage show it? (b) What does ‘gleamed’ mean? (c) Why was nothing ruined when the backyard flooded?", answer: "(a) Spotless means completely clean. The passage shows it by describing scrubbed pots, ladles hung neatly, labelled tins and a kitchen tidier than the parlour. (b) Gleamed means shone brightly, as the scrubbed pots did. (c) Because Mama Nkechi had already stored the bags of rice and garri on the highest shelf of the pantry, above the flood water." },
    { number: 20, kind: "Theory", prompt: "State four features of a good oral narrative, then give the opening two sentences of a story about a busy market day.", answer: "Features: a clear beginning that says who, where and when; events told in the order they happened; linking words such as first, then, suddenly and finally; the past tense; a rounded-off ending; and clear speech at a steady pace. Sample opening: ‘Last Saturday, my mother woke me up at dawn to help her at Oyingbo Market. By the time we arrived, the market was already alive with traders shouting their prices.’" },
  ] as PracticeQuestion[],
};
