import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const eng2Week8: Lesson = {
  id: "ss1-second-english-week-8",
  week: "Week 08",
  title: "Mood and tone in poems and debates; adverbial clauses",
  subtitle: "Listen for mood and tone in a poem and in a debate speech, set out a debate correctly, and use adverbial clauses of time, place, reason, condition, concession, purpose and result.",
  source: "Written by Edify for the SS1 Second Term English Studies scheme of work. The poem, passages, explanations and practice questions are original.",
  objectives: [
    "Identify the mood and tone of a poem read aloud.",
    "Identify a speaker’s tone in a debate and set out a debate speech correctly.",
    "Identify adverbial clauses and say what each one tells us.",
    "Write sentences with different kinds of adverbial clauses.",
  ],
  sections: [
    {
      heading: "1. Listening: mood and tone in a poem",
      paragraphs: [
        "Poem (to be read aloud): ‘Harmattan Morning’. ‘The dust hangs low on the sleeping town, / The sun is a coin of pale, cold brown; / The trees stand bare with their arms held high, / And nothing sings in the empty sky. / But wait: from the market, a drum, a cry, / A child’s bright laugh as the bus rolls by!’",
        "In the first four lines, words such as dust, sleeping, pale, cold, bare and empty create a dull, lonely mood. The word ‘But’ marks a change: the drum, the cry and the child’s bright laugh create a lively, hopeful mood. The poet’s tone is calm and observant at first and becomes cheerful. When you listen to a poem, notice the speed and loudness of the reader’s voice as well as the words: slow, quiet reading suits a sad mood; quick, bright reading suits a happy one.",
      ],
    },
    {
      heading: "2. Speaking: tone and format in a debate",
      paragraphs: [
        "A debate is a formal argument in which speakers support or oppose a motion, for example ‘Day schools are better than boarding schools’. The proposer speaks for the motion and the opposer against it. A debate speech opens with the salutation: ‘The Chairman, the panel of judges, the accurate time-keeper, my co-debaters, ladies and gentlemen,’ followed by ‘I am Ada Okafor, and I am here to support (or oppose) the motion which states that…’",
        "Each point gets its own paragraph, with facts and examples, and the speaker may answer the other side. The closing restates the stand: ‘With these few points, I am sure I have convinced you that… Thank you.’ A good debater’s tone is confident, respectful and persuasive. An angry or mocking tone loses marks and audience support.",
      ],
      points: ["Salutation: Chairman, judges, time-keeper, co-debaters…", "‘I am here to support/oppose the motion…’", "One point per paragraph", "Close: ‘With these few points…’"],
    },
    {
      heading: "3. Grammar: adverbial clauses",
      paragraphs: [
        "An adverbial clause is a subordinate clause that does the work of an adverb: it tells us when, where, why, how, under what condition or with what result the action of the main clause happens.",
        "Time (when?): ‘When the bell rang, we went home.’ (when, while, before, after, until, as soon as). Place (where?): ‘Sit wherever you like.’ (where, wherever). Reason (why?): ‘He was absent because he was ill.’ (because, since, as). Condition: ‘If you study, you will pass.’ (if, unless, provided that). Concession or contrast: ‘Although it rained, the match continued.’ (although, though, even though). Purpose: ‘She saved money so that she could buy a phone.’ (so that, in order that). Result: ‘He ran so fast that he won the race.’ (so… that, such… that). Manner (how?): ‘He spoke as if he were the principal.’ (as, as if, as though).",
      ],
      points: ["Time: when, before, until", "Reason: because, since", "Condition: if, unless", "Concession: although", "Purpose: so that; Result: so… that"],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "In a debate, the proposer supports the motion and the opposer speaks against it.",
    "Do not leave out the time-keeper in the debate salutation.",
    "‘So that’ shows purpose; ‘so… that’ shows result.",
    "‘Unless’ means ‘if not’: never write ‘unless you do not study’.",
    "A clause of concession with ‘although’ never takes ‘but’ in the main clause.",
    "In a poem, a word such as ‘but’ or ‘yet’ often marks a change of mood.",
  ],
  summary:
    "The mood and tone of a poem come from its words and from the way it is read: slow, quiet reading suits a sad mood, quick reading a lively one, and words such as ‘but’ often mark a change. A debate speech opens with the salutation to the chairman, judges, time-keeper, co-debaters, ladies and gentlemen, states whether the speaker supports or opposes the motion, presents one point per paragraph and closes by restating the stand, in a confident and respectful tone. Adverbial clauses tell when (when, until), where (wherever), why (because), on what condition (if, unless), despite what (although), for what purpose (so that), with what result (so… that) and how (as if).",
  quick: {
    intro: "Week 8 revision sheet. Poems, debates and adverbial clauses.",
    blocks: [
      {
        heading: "1. Mood and tone",
        points: ["Words + reading voice create the mood.", "‘But’ or ‘yet’ often marks a change."],
      },
      {
        heading: "2. Debate",
        points: ["Chairman, judges, time-keeper, co-debaters, ladies and gentlemen.", "Proposer supports; opposer opposes.", "Confident, respectful, persuasive."],
      },
      {
        heading: "3. Adverbial clauses",
        points: ["Time: when, until. Place: where.", "Reason: because. Condition: if, unless.", "Concession: although. Purpose: so that. Result: so… that."],
        warning: "‘Unless you do not…’ is a double negative.",
      },
    ],
    likely: [
      { question: "Who speaks against the motion in a debate?", answer: "The opposer." },
      { question: "Write the salutation of a debate speech.", answer: "‘The Chairman, the panel of judges, the accurate time-keeper, my co-debaters, ladies and gentlemen,’" },
      { question: "What is an adverbial clause?", answer: "A subordinate clause that works as an adverb, telling when, where, why, how, on what condition or with what result." },
      { question: "Name the clause: ‘He was absent because he was ill.’", answer: "Adverbial clause of reason." },
      { question: "Name the clause: ‘Although it rained, the match continued.’", answer: "Adverbial clause of concession." },
      { question: "Name the clause: ‘He ran so fast that he won.’", answer: "Adverbial clause of result." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "In a debate, the speaker who supports the motion is the", options: ["proposer", "opposer", "chairman", "time-keeper"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Which is the correct way to begin a debate speech?", options: ["Dear Sir,", "The Chairman, the panel of judges, the accurate time-keeper, my co-debaters, ladies and gentlemen,", "Hello everybody,", "To whom it may concern,"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "The best tone for a debater is", options: ["angry and mocking", "shy and uncertain", "confident and respectful", "bored and flat"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "‘The dust hangs low on the sleeping town; the trees stand bare and nothing sings.’ The mood of these lines is", options: ["excited", "joyful", "humorous", "dull and lonely"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "In a poem, a word such as ‘but’ or ‘yet’ at the start of a line often signals", options: ["a change of mood", "the title", "the end of the poem", "the poet’s name"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "‘He was absent because he was ill.’ The clause ‘because he was ill’ is an adverbial clause of", options: ["time", "reason", "place", "result"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "‘Although it rained, the match continued.’ The clause ‘Although it rained’ is an adverbial clause of", options: ["purpose", "time", "concession", "condition"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "‘He ran so fast that he won the race.’ The clause ‘that he won the race’ shows", options: ["purpose", "condition", "place", "result"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "‘She saved money so that she could buy a phone.’ The clause ‘so that she could buy a phone’ shows", options: ["purpose", "result", "time", "manner"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Choose the correct option: ‘You will not pass ___ you study.’", options: ["because", "unless", "although", "where"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "‘Sit wherever you like.’ The clause ‘wherever you like’ is an adverbial clause of", options: ["time", "reason", "place", "concession"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "‘When the bell rang, we went home.’ The clause ‘When the bell rang’ is an adverbial clause of", options: ["place", "condition", "manner", "time"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "‘He spoke as if he were the principal.’ The clause ‘as if he were the principal’ shows", options: ["manner", "time", "place", "reason"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "The usual closing of a debate speech begins with", options: ["‘Yours faithfully’", "‘With these few points, I am sure I have convinced you…’", "‘Once upon a time…’", "‘Dear Chairman’"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Listen to (or read) the poem ‘Harmattan Morning’ in section 1. Describe the mood of the first four lines and of the last two lines, and quote the words that create each mood.", answer: "First four lines: dull, lonely, still. Words: dust hangs low, sleeping town, pale, cold, bare, nothing sings, empty sky. Last two lines: lively and hopeful. Words: drum, cry, child’s bright laugh, bus rolls by. ‘But wait’ marks the change." },
    { number: 16, kind: "Theory", prompt: "Write the opening paragraph of a debate speech supporting the motion ‘Day schools are better than boarding schools’.", answer: "Sample: ‘The Chairman, the panel of judges, the accurate time-keeper, my co-debaters, ladies and gentlemen, I am Ada Okafor of SS1 Gold, and I am here to support the motion which states that day schools are better than boarding schools. Permit me to present my points.’" },
    { number: 17, kind: "Theory", prompt: "Name the kind of adverbial clause in each sentence: (a) If it rains, we will stay at home. (b) We waited until the bus came. (c) As he was tired, he slept early. (d) Though she was poor, she was honest.", answer: "(a) Condition. (b) Time. (c) Reason. (d) Concession." },
    { number: 18, kind: "Theory", prompt: "Write one sentence containing each of these adverbial clauses: time, reason, condition, concession, purpose and result.", answer: "Sample: Time: ‘After we ate, we washed the plates.’ Reason: ‘I stayed home because I was sick.’ Condition: ‘If you hurry, you will catch the bus.’ Concession: ‘Although he is small, he is strong.’ Purpose: ‘She spoke loudly so that everyone could hear.’ Result: ‘The food was so hot that I burnt my tongue.’" },
    { number: 19, kind: "Theory", prompt: "State five features of a good debate speech.", answer: "(1) The correct salutation to the chairman, judges, time-keeper, co-debaters, ladies and gentlemen. (2) The speaker introduces himself or herself and states the stand on the motion. (3) Clear points, one per paragraph, with facts and examples. (4) A confident, respectful, persuasive tone, with replies to the other side. (5) A closing that restates the stand and thanks the audience." },
    { number: 20, kind: "Theory", prompt: "Correct these sentences: (a) Unless you do not hurry, you will miss the bus. (b) Although he worked hard, but he failed. (c) She saved money so she can bought a bag.", answer: "(a) Unless you hurry, you will miss the bus. (b) Although he worked hard, he failed. (c) She saved money so that she could buy a bag." },
  ] as PracticeQuestion[],
};
