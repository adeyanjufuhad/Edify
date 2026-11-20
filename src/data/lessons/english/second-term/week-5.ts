import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const eng2Week5: Lesson = {
  id: "ss1-second-english-week-5",
  week: "Week 05",
  title: "Religious expressions; stress on two-syllable words; dictation",
  subtitle: "Learn common English expressions that come from religion, place stress correctly on two-syllable words, and write accurately from dictation.",
  source: "Written by Edify for the SS1 Second Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Explain and use common expressions that come from religion.",
    "Place stress correctly on two-syllable nouns, adjectives and verbs.",
    "Tell the noun from the verb in pairs such as REcord and reCORD.",
    "Write a passage from dictation with correct spelling and punctuation.",
  ],
  sections: [
    {
      heading: "1. Vocabulary: expressions from religion",
      paragraphs: [
        "Many everyday English expressions come from religious stories. A good Samaritan is a person who helps a stranger in need. A doubting Thomas is someone who will not believe without proof. The prodigal son is a person who wastes his money and later returns home sorry. The patience of Job is very great patience in suffering. A Judas is a traitor, someone who betrays a friend. Manna from heaven is help that comes unexpectedly when it is badly needed.",
        "Others: to cast the first stone (to be the first to blame someone); to turn the other cheek (to refuse to take revenge); to go the extra mile (to do more than is expected); the salt of the earth (a very good, honest person); a labour of love (work done for pleasure, not pay); holier-than-thou (acting as if you are morally better than others); a cross to bear (a burden you must live with). Expressions such as ‘God willing’, ‘God forbid’ and ‘by the grace of God’ are also common in Nigerian speech.",
      ],
      points: ["good Samaritan: helps a stranger", "doubting Thomas: needs proof", "a Judas: a traitor", "go the extra mile: do more than expected"],
    },
    {
      heading: "2. Spoken English: stress on two-syllable words",
      paragraphs: [
        "Stress is the extra force given to one syllable in a word. Most two-syllable nouns and adjectives are stressed on the first syllable: TAble, MOther, WAter, WINdow, TEAcher, HAPpy, CLEver. Most two-syllable verbs are stressed on the second syllable: beGIN, reLAX, deCIDE, inVITE, forGET. Some nouns and other words are exceptions: hoTEL, poLICE, maCHINE, aBOUT, aLONE.",
        "Some words change stress with their word class. The noun or adjective is stressed on the first syllable; the verb on the second: REcord / reCORD, PREsent / preSENT, OBject / obJECT, CONduct / conDUCT, IMport / imPORT, EXport / exPORT, REbel / reBEL, CONtest / conTEST. ‘I will reCORD the song’, but ‘This RECord is old.’",
      ],
      points: ["Nouns/adjectives: TAble, HAPpy", "Verbs: beGIN, reLAX", "Exceptions: hoTEL, poLICE", "REcord (noun) / reCORD (verb)"],
    },
    {
      heading: "3. Dictation",
      paragraphs: [
        "In dictation, the teacher reads a passage and you write it down exactly. The passage is usually read three times: first at normal speed so that you can listen for meaning, then slowly in short phrases while you write, and finally at normal speed so that you can check. Listen for the full stop, comma and question mark in the reader’s voice, and remember capital letters for names and sentence beginnings.",
        "Practice passage: ‘On Friday afternoon, the whole community gathered at the town hall. The chairman thanked the visitors, especially the Emir and the Bishop, for their support. “Peace is the foundation of progress,” he said. Was anyone surprised when the two leaders shook hands?’ Check: capitals (Friday, Emir, Bishop), the comma after the opening phrase, quotation marks around the spoken words, and the question mark at the end.",
        "Words often misspelt in dictation: accommodate, necessary, separate, receive, believe, occasion, committee, embarrass, privilege, definitely, government, environment.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A good Samaritan helps; a Judas betrays. Examiners love these two.",
    "Most two-syllable verbs are stressed on the second syllable: beGIN, reLAX.",
    "PREsent is the noun (a gift); preSENT is the verb (to give or show).",
    "Hotel and police are nouns stressed on the second syllable.",
    "Receive and believe: i before e except after c.",
    "Accommodate has double c and double m; necessary has one c and double s.",
  ],
  summary:
    "Many English expressions come from religion: a good Samaritan helps a stranger, a doubting Thomas needs proof, a Judas betrays, the patience of Job endures, and to go the extra mile is to do more than expected. Most two-syllable nouns and adjectives are stressed on the first syllable (TAble, HAPpy) and most verbs on the second (beGIN), with exceptions such as hoTEL and poLICE; in pairs such as REcord and reCORD, the noun takes first-syllable stress and the verb second. In dictation, listen first for meaning, write in phrases, then check spelling, capitals and punctuation.",
  quick: {
    intro: "Week 5 revision sheet. Expressions, stress and dictation.",
    blocks: [
      {
        heading: "1. Expressions",
        points: ["good Samaritan (helper), doubting Thomas (needs proof).", "a Judas (traitor), patience of Job.", "turn the other cheek; go the extra mile; salt of the earth."],
      },
      {
        heading: "2. Two-syllable stress",
        points: ["Noun/adjective: TAble, HAPpy.", "Verb: beGIN, reLAX.", "REcord / reCORD; PREsent / preSENT; OBject / obJECT."],
        warning: "Exceptions: hoTEL, poLICE, maCHINE.",
      },
      {
        heading: "3. Dictation",
        points: ["Listen, write in phrases, then check.", "Capitals, commas, quotation and question marks."],
        memory: "accommodate: 2 c, 2 m. necessary: 1 c, 2 s.",
      },
    ],
    likely: [
      { question: "What is a good Samaritan?", answer: "A person who helps a stranger in need." },
      { question: "Who is a doubting Thomas?", answer: "Someone who will not believe without proof." },
      { question: "What does ‘to go the extra mile’ mean?", answer: "To do more than is expected." },
      { question: "Where is the stress in ‘hotel’?", answer: "On the second syllable: hoTEL." },
      { question: "Mark the stress: ‘present’ as a verb.", answer: "preSENT." },
      { question: "Mark the stress: ‘record’ as a noun.", answer: "REcord." },
      { question: "Spell correctly: ‘neccessary’, ‘recieve’, ‘acommodate’.", answer: "necessary, receive, accommodate." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A person who helps a stranger in need is called", options: ["a good Samaritan", "a Judas", "a doubting Thomas", "a prodigal son"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "‘Musa refused to believe the news until he saw it himself; he is a real doubting Thomas.’ A doubting Thomas is someone who", options: ["betrays his friends", "will not believe without proof", "wastes money", "helps strangers"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "‘He was the Judas in the group.’ This means he was", options: ["the leader", "the youngest", "a traitor", "very patient"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "‘Our teacher always goes the extra mile for her students.’ This means she", options: ["walks long distances", "travels often", "gives fewer lessons", "does more than is expected"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Which word is stressed on the second syllable?", options: ["hotel", "table", "mother", "window"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Which word is stressed on the first syllable?", options: ["begin", "water", "relax", "police"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "In ‘They will reCORD the choir’, the word ‘record’ is a", options: ["noun stressed on the first syllable", "noun stressed on the second syllable", "verb stressed on the second syllable", "verb stressed on the first syllable"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "In which sentence is ‘present’ stressed on the first syllable?", options: ["They will present the award.", "Please present your card.", "She will present the report.", "He gave me a present."], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Choose the correctly spelt word.", options: ["accommodate", "acommodate", "accomodate", "acomodate"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Choose the correctly spelt word.", options: ["neccessary", "necessary", "necesary", "neccesary"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "‘After years of wasting his money abroad, the prodigal son returned.’ A prodigal son is a person who", options: ["never leaves home", "is very patient", "wastes money and later returns sorry", "betrays a friend"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "‘Turn the other cheek’ means to", options: ["look away", "be rude", "take revenge", "refuse to take revenge"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "In dictation, the passage is usually read first at normal speed so that you can", options: ["listen for the meaning", "write every word quickly", "check your spelling", "count the sentences"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Which of these is a noun stressed on the first syllable?", options: ["reBEL (verb)", "OBject", "deCIDE", "forGET"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Explain the meaning of each expression and use it in a sentence: (a) a good Samaritan, (b) the patience of Job, (c) manna from heaven, (d) to cast the first stone.", answer: "(a) A person who helps a stranger in need: ‘A good Samaritan took the injured man to hospital.’ (b) Very great patience: ‘You need the patience of Job to teach that class.’ (c) Unexpected help when it is badly needed: ‘The scholarship was manna from heaven.’ (d) To be the first to blame someone: ‘None of us is perfect, so who will cast the first stone?’" },
    { number: 16, kind: "Theory", prompt: "Give two two-syllable nouns stressed on the first syllable, two verbs stressed on the second, and two exceptions.", answer: "Sample answers: nouns TAble, WAter; verbs beGIN, reLAX; exceptions hoTEL, poLICE (also maCHINE)." },
    { number: 17, kind: "Theory", prompt: "Mark the stress in each word and say whether it is a noun or a verb: (a) We must obJECT. (b) The OBject fell. (c) She will conDUCT the choir. (d) His CONduct is good.", answer: "(a) obJECT: verb. (b) OBject: noun. (c) conDUCT: verb. (d) CONduct: noun." },
    { number: 18, kind: "Theory", prompt: "Write this passage correctly, adding capital letters and punctuation: ‘on monday the principal said we must all be here by seven oclock did anyone come late asked the teacher’", answer: "‘On Monday, the principal said, “We must all be here by seven o’clock.” “Did anyone come late?” asked the teacher.’ (Reported form also accepted: ‘On Monday, the principal said that we must all be there by seven o’clock. “Did anyone come late?” asked the teacher.’)" },
    { number: 19, kind: "Theory", prompt: "Correct the spelling of these words: recieve, seperate, embarass, ocassion, comittee, goverment.", answer: "receive, separate, embarrass, occasion, committee, government." },
    { number: 20, kind: "Theory", prompt: "Describe the three readings in a dictation exercise and what you should do in each.", answer: "First reading: at normal speed; listen for the meaning and do not write. Second reading: slowly in short phrases; write each phrase accurately with punctuation. Third reading: at normal speed again; check your work, correct spelling, capitals and punctuation, and fill any gaps." },
  ] as PracticeQuestion[],
};
