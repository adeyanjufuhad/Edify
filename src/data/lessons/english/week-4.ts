import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const engWeek4: Lesson = {
  id: "ss1-first-english-week-4",
  week: "Week 04",
  title: "Types of nouns; narrative essay",
  subtitle: "Listen to a poem for its meaning and mood, read for word meanings, write a narrative essay with a strong climax, and classify nouns as proper, common, concrete, abstract or collective.",
  source: "Written by Edify for the SS1 First Term English Studies scheme of work. The poem, passages, explanations and practice questions are original.",
  objectives: [
    "Listen to a poem and identify its subject, mood and images.",
    "Plan and write a narrative essay titled ‘A day I will never forget’.",
    "Identify proper, common, concrete, abstract and collective nouns.",
    "Capitalise proper nouns correctly.",
    "Use the correct collective nouns and make verbs agree with them.",
  ],
  sections: [
    {
      heading: "1. Listening comprehension: a poem",
      paragraphs: [
        "When listening to a poem, ask: what is it about (its subject), how does it make you feel (its mood), and which pictures does it put in your mind (its images)? Poems are arranged in stanzas, groups of lines like the paragraphs of a story.",
        "Poem (to be read aloud): Market Morning. ‘Before the cock has cleared its throat, / the women take the misty road, / their baskets piled with peppers red, / with yams and greens and loaves of bread. // By noon the market hums and sways, / a thousand voices, a thousand ways / to bargain, laugh, complain and greet, / till dusk sweeps dust along the street.’",
        "The poem follows a market from before dawn to dusk. Its mood is lively and busy. ‘Before the cock has cleared its throat’ means very early, before the cock crows. ‘The market hums and sways’ presents the market as a living thing, and ‘dusk sweeps dust along the street’ gives evening the action of a person sweeping, which is personification.",
      ],
    },
    {
      heading: "2. Reading comprehension: meaning from context",
      paragraphs: [
        "Remember the method from Week 1: read the whole sentence, look for clues before and after the word, and test your guess by putting it in place of the word. If the sentence still makes sense, your guess is probably right.",
        "Example: ‘After the long drought, the farmers were jubilant when the rain finally came; they danced in the open fields.’ The dancing shows that jubilant means very happy. Example: ‘The road was so treacherous after the storm that three lorries skidded into the ditch.’ The skidding shows that treacherous means dangerous.",
      ],
    },
    {
      heading: "3. Writing: ‘A day I will never forget’",
      paragraphs: [
        "This narrative topic asks for one memorable day, happy or frightening. Choose a real or realistic event with a clear turning point: winning a competition, getting lost, a road accident you witnessed, a surprise visit.",
        "Plan it in five paragraphs. Introduction: the day and the setting, ending with a hint that something unusual was coming. Body: the events in order, building tension, then the climax, the most dramatic moment. Then the falling action: what happened straight after. Conclusion: why you will never forget it, and what it taught you.",
        "Sample opening: ‘It was the last Friday of the second term, and the sky over Ilorin was a clear, innocent blue. Nobody in JSS 3B could have guessed that, before the closing bell rang, our whole class would be standing in the principal’s office.’ The final sentence creates suspense, which makes the reader want to continue.",
      ],
      points: [
        "Pick one day with a clear turning point",
        "Build tension towards a climax",
        "Use vivid details and the past tense",
        "End with why the day was unforgettable",
      ],
    },
    {
      heading: "4. Grammar: types of nouns",
      paragraphs: [
        "A proper noun names a particular person, place, day, month, festival or organisation, and always begins with a capital letter: Tunde, Lagos, River Niger, Monday, March, Christmas, Unity College. A common noun names any member of a class: boy, city, river, day, school.",
        "A concrete noun names something you can see, touch, hear, smell or taste: table, stone, music, rice. An abstract noun names an idea, quality, feeling or state that cannot be touched: honesty, courage, joy, freedom, childhood, friendship, knowledge.",
        "A collective noun names a group as one unit: a team of players, a flock of sheep or birds, a herd of cattle, a swarm of bees, a school (or shoal) of fish, a pride of lions, a bunch of keys or bananas, a fleet of ships, a crew of sailors, a band of musicians, a jury, a committee, an army, an audience.",
        "When the group acts as one unit, use a singular verb: ‘The committee has submitted its report.’ When the members act separately, a plural verb is possible: ‘The jury were divided in their opinions.’ Whatever you choose, keep the verb and the pronoun consistent.",
      ],
      points: [
        "Proper: Lagos, Monday (capital letter)",
        "Common: city, day",
        "Concrete: stone, rice",
        "Abstract: honesty, freedom",
        "Collective: team, flock, herd, swarm",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Proper nouns always take a capital letter, including days, months and festivals: Monday, March, Christmas. Seasons do not: harmattan, rainy season.",
    "A pride of lions, a swarm of bees, a school of fish, a herd of cattle, a flock of sheep: these pairs are tested often.",
    "With a collective noun acting as one unit, keep the verb and pronoun singular: ‘The team has won its match.’",
    "An abstract noun names something you cannot touch, such as honesty or childhood. Music and air are concrete, because you can hear or feel them.",
    "In a narrative essay, the climax should come near the end of the body, not in the first paragraph.",
    "Use the substitution test for word meanings: put your guess in place of the word and see if the sentence still makes sense.",
    "Personification gives human actions to things, as in ‘dusk sweeps dust along the street’.",
  ],
  summary:
    "When you listen to a poem, identify its subject, mood and images; ‘Market Morning’ shows a lively market from dawn to dusk and uses personification. Context and the substitution test reveal word meanings. ‘A day I will never forget’ is a narrative essay built around a turning point and climax. Nouns can be proper (Lagos, with a capital), common (city), concrete (stone), abstract (honesty) or collective (a flock, a herd, a swarm), and a collective noun acting as one unit takes a singular verb.",
  quick: {
    intro: "Week 4 revision sheet. Five kinds of noun and the collective pairs.",
    blocks: [
      {
        heading: "1. Noun types",
        points: [
          "Proper: Tunde, Lagos, Monday (capital letter).",
          "Common: boy, city. Concrete: table, music.",
          "Abstract: honesty, courage, childhood.",
        ],
      },
      {
        heading: "2. Collective nouns",
        points: [
          "team of players; flock of sheep; herd of cattle.",
          "swarm of bees; school of fish; pride of lions.",
          "bunch of keys; fleet of ships; crew of sailors.",
        ],
        warning: "‘The committee has submitted its report’: singular when acting as one.",
      },
      {
        heading: "3. Poems and essays",
        points: [
          "Poem: subject, mood, images; stanzas.",
          "Narrative: setting → rising events → climax → ending.",
        ],
        memory: "A narrative climbs to its climax, then comes down.",
      },
    ],
    likely: [
      { question: "Give the collective noun for lions, bees and fish.", answer: "a pride of lions, a swarm of bees, a school (or shoal) of fish." },
      { question: "Identify the abstract noun: table, honesty, teacher.", answer: "honesty." },
      { question: "Correct: ‘We travelled to kano on friday.’", answer: "‘We travelled to Kano on Friday.’" },
      { question: "Choose: ‘The committee (has/have) submitted its report.’", answer: "has." },
      { question: "What is the climax of a story?", answer: "Its most exciting or dramatic moment, near the end of the body." },
      { question: "What is personification?", answer: "Giving human qualities or actions to things, e.g. ‘dusk sweeps dust along the street’." },
      { question: "What does ‘jubilant’ mean in ‘the farmers were jubilant when the rain came; they danced in the fields’?", answer: "Very happy." },
      { question: "Classify ‘music’: concrete or abstract?", answer: "Concrete, because it can be heard." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which of these is a proper noun?", options: ["Lagos", "city", "river", "market"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Which of these is an abstract noun?", options: ["table", "honesty", "teacher", "Ibadan"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "Complete with the correct collective noun: ‘a ___ of sheep’.", options: ["herd", "swarm", "flock", "pride"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Complete with the correct collective noun: ‘a ___ of lions’.", options: ["herd", "school", "flock", "pride"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Complete with the correct collective noun: ‘a ___ of bees’.", options: ["swarm", "flock", "team", "crew"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Which sentence uses capital letters correctly?", options: ["We visited lagos on monday.", "We visited Lagos on Monday.", "we Visited Lagos on monday.", "We visited Lagos On Monday."], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Which of these is a concrete noun?", options: ["kindness", "freedom", "stone", "childhood"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Choose the correct option: ‘The committee ___ report yesterday.’", options: ["have submitted their", "are submitting its", "were submitting its", "submitted its"], answer: "D", explanation: "The committee acted as one unit, so the verb and pronoun are singular, and ‘yesterday’ needs the simple past." },
    { number: 9, kind: "Objective", prompt: "Complete with the correct collective noun: ‘a ___ of cattle’.", options: ["herd", "flock", "bunch", "swarm"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Which abstract noun is formed from ‘child’?", options: ["childish", "childhood", "children", "childly"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Identify the collective noun in this sentence: ‘The jury reached its verdict after six hours.’", options: ["verdict", "hours", "jury", "its"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Which of these is a common noun?", options: ["Nigeria", "Monday", "Christmas", "teacher"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "In a poem, a group of lines that forms a unit is called a", options: ["stanza", "paragraph", "chapter", "scene"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "The most exciting or dramatic point of a story is its", options: ["introduction", "climax", "conclusion", "setting"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Explain each of these types of noun and give two examples of each: proper, common, concrete, abstract and collective.", answer: "Proper: names a particular person, place or thing and takes a capital letter (Tunde, Lagos). Common: names any member of a class (boy, city). Concrete: something that can be seen, touched, heard, smelt or tasted (stone, music). Abstract: an idea, quality or feeling that cannot be touched (honesty, joy). Collective: a group seen as one unit (team, herd)." },
    { number: 16, kind: "Theory", prompt: "Give the collective noun for each: fish, keys, soldiers, ships, musicians, players.", answer: "a school (or shoal) of fish, a bunch of keys, an army (or regiment) of soldiers, a fleet of ships, a band (or orchestra) of musicians, a team of players." },
    { number: 17, kind: "Theory", prompt: "Identify the nouns in this sentence and state the type of each: ‘The team from Kano showed great courage at the stadium.’", answer: "team: collective noun; Kano: proper noun; courage: abstract noun; stadium: common (and concrete) noun." },
    { number: 18, kind: "Theory", prompt: "Write an outline for a narrative essay titled ‘A day I will never forget’, and write its opening paragraph.", answer: "Outline: Introduction: the date, the place and a hint of what was coming. Body 1: how the day began normally. Body 2: events that built the tension. Body 3 (climax): the most dramatic moment. Body 4: what happened immediately after. Conclusion: why the day is unforgettable and what it taught me. Opening paragraph (sample): ‘It was the last Friday of the second term, and the sky over Ilorin was a clear, innocent blue. Nobody in JSS 3B could have guessed that, before the closing bell rang, our whole class would be standing in the principal’s office.’" },
    { number: 19, kind: "Theory", prompt: "Listen to (or read) the poem ‘Market Morning’ in section 1. (a) What is the poem about? (b) What is its mood? (c) What does ‘before the cock has cleared its throat’ mean? (d) Quote one example of personification.", answer: "(a) A day at a market, from the women setting out before dawn to the quiet street at dusk. (b) Lively and busy. (c) Very early in the morning, before the cock crows. (d) ‘dusk sweeps dust along the street’ (or ‘the market hums and sways’)." },
    { number: 20, kind: "Theory", prompt: "Explain the meaning of the words in capitals using context clues: (a) ‘After the long drought, the farmers were JUBILANT when the rain finally came; they danced in the open fields.’ (b) ‘The road was so TREACHEROUS after the storm that three lorries skidded into the ditch.’", answer: "(a) Jubilant means very happy; the clue is that the farmers danced when the rain came. (b) Treacherous means dangerous; the clue is that three lorries skidded into the ditch." },
  ] as PracticeQuestion[],
};
