import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const eng2Week6: Lesson = {
  id: "ss1-second-english-week-6",
  week: "Week 06",
  title: "Mood, tone and purpose; complex sentences",
  subtitle: "Recognise the mood, tone and purpose of a passage, and build complex sentences with a main clause and a subordinate clause.",
  source: "Written by Edify for the SS1 Second Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Distinguish mood, tone and purpose in a passage.",
    "Identify the mood, tone and purpose of a passage from its words.",
    "Identify the main clause and the subordinate clause in a complex sentence.",
    "Write complex sentences with suitable subordinators.",
  ],
  sections: [
    {
      heading: "1. Mood, tone and purpose",
      paragraphs: [
        "Mood is the feeling or atmosphere a passage creates in the reader: gloomy, joyful, tense, peaceful, frightening, hopeful. Tone is the writer’s attitude to the subject or the reader, shown by the choice of words: serious, humorous, sarcastic, sympathetic, angry, admiring, critical. Purpose is why the writer wrote: to inform, to persuade, to entertain, to describe, to instruct or to warn.",
        "Words are the clues. ‘Dark clouds hung over the silent village, and not even a dog barked’ creates a gloomy, tense mood. ‘Oh yes, our wonderful leaders have given us another road that lasted a whole week’ has a sarcastic tone: the writer says ‘wonderful’ but means the opposite. A passage that lists steps for making soap has the purpose of instructing.",
      ],
      points: ["Mood: what the reader feels", "Tone: the writer’s attitude", "Purpose: why it was written"],
    },
    {
      heading: "2. Reading: finding mood, tone and purpose",
      paragraphs: [
        "Passage: The Night the Lights Went Out. ‘The generator coughed twice and died. In the sudden darkness, the hostel was perfectly still. Somewhere a door creaked open and slowly closed again. Ngozi held her breath and listened to footsteps crossing the corridor, one by one, coming closer. Then the door burst open, a torch flashed in her face, and a familiar voice shouted, “Surprise! Happy birthday!”’",
        "The mood begins tense and frightening (sudden darkness, creaking door, footsteps coming closer) and changes to joyful at the end. The tone is light and playful, because the writer builds fear only to surprise the reader. The purpose is to entertain.",
      ],
    },
    {
      heading: "3. Grammar: complex sentences",
      paragraphs: [
        "A clause is a group of words with a subject and a finite verb. A main (independent) clause makes complete sense on its own. A subordinate (dependent) clause does not; it begins with a subordinator and depends on the main clause. A complex sentence has one main clause and at least one subordinate clause.",
        "Common subordinators: because, since, as (reason); when, while, before, after, until, as soon as (time); if, unless (condition); although, though, even though (concession); so that (purpose); who, which, that, whose (relative). Example: ‘Although it was raining, the match continued.’ Main clause: ‘the match continued’. Subordinate clause: ‘Although it was raining’. When the subordinate clause comes first, put a comma after it.",
      ],
      points: ["Main clause: complete on its own", "Subordinate clause: starts with a subordinator", "Complex = 1 main + 1 or more subordinate", "Subordinate first → comma"],
    },
    {
      heading: "4. Building complex sentences",
      paragraphs: [
        "Join two simple sentences by turning one into a subordinate clause. ‘The bell rang. The students went home.’ → ‘When the bell rang, the students went home.’ ‘He was ill. He came to school.’ → ‘Although he was ill, he came to school.’ ‘I met a girl. She speaks four languages.’ → ‘I met a girl who speaks four languages.’ Choose the subordinator that shows the right link: time, reason, condition, contrast or purpose.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Mood belongs to the reader; tone belongs to the writer. Do not confuse them.",
    "Sarcasm says the opposite of what is meant, often with praise words.",
    "A subordinate clause never stands alone as a sentence: ‘Because I was late.’ is a fragment.",
    "Put a comma after a subordinate clause that begins the sentence.",
    "Although and but are not used together: ‘Although he tried, but he failed’ is wrong.",
    "Who is for people, which for things, that for either.",
  ],
  summary:
    "Mood is the atmosphere a passage creates in the reader, tone is the writer’s attitude shown in the choice of words, and purpose is why the writer wrote: to inform, persuade, entertain, describe, instruct or warn. A complex sentence has one main clause, which makes sense alone, and at least one subordinate clause introduced by a subordinator such as because, when, if, although, so that, who or which. A subordinate clause at the start of a sentence is followed by a comma, and it cannot stand alone.",
  quick: {
    intro: "Week 6 revision sheet. Mood, tone, purpose and complex sentences.",
    blocks: [
      {
        heading: "1. Mood, tone, purpose",
        points: ["Mood: reader’s feeling (gloomy, joyful, tense).", "Tone: writer’s attitude (sarcastic, serious, humorous).", "Purpose: inform, persuade, entertain, instruct."],
        memory: "Mood is me (reader); tone is the author.",
      },
      {
        heading: "2. Complex sentences",
        points: ["1 main clause + 1 or more subordinate clauses.", "because, when, if, although, so that, who, which."],
        warning: "‘Although…, but…’ is wrong.",
      },
    ],
    likely: [
      { question: "Distinguish mood from tone.", answer: "Mood is the feeling a passage creates in the reader; tone is the writer’s attitude." },
      { question: "Name four purposes of writing.", answer: "To inform, to persuade, to entertain, to instruct (also to describe, to warn)." },
      { question: "What is a complex sentence?", answer: "A sentence with one main clause and at least one subordinate clause." },
      { question: "Identify the subordinate clause: ‘We stayed indoors because it was raining.’", answer: "because it was raining." },
      { question: "Join: ‘The bell rang. The students went home.’", answer: "‘When the bell rang, the students went home.’" },
      { question: "Correct: ‘Although he tried, but he failed.’", answer: "‘Although he tried, he failed.’ or ‘He tried, but he failed.’" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The feeling or atmosphere that a piece of writing creates in the reader is its", options: ["mood", "tone", "purpose", "plot"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The writer’s attitude to the subject, shown by the choice of words, is the", options: ["mood", "tone", "setting", "theme"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "‘Dark clouds hung over the silent village, and not even a dog barked.’ The mood of this sentence is", options: ["joyful", "humorous", "gloomy", "careless"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "‘Oh yes, our wonderful council has given us another road that lasted a whole week.’ The tone is", options: ["admiring", "sympathetic", "neutral", "sarcastic"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "A text that lists the steps for making liquid soap is mainly written to", options: ["instruct", "entertain", "frighten", "praise"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "A complex sentence contains", options: ["two main clauses only", "one main clause and at least one subordinate clause", "no verb", "only a subordinate clause"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Identify the subordinate clause: ‘We stayed indoors because it was raining.’", options: ["We stayed", "We stayed indoors", "because it was raining", "indoors"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Identify the main clause: ‘Although she was tired, Amina finished the work.’", options: ["Although she was tired", "she was tired", "Although she", "Amina finished the work"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Choose the correct subordinator: ‘You will fail ___ you study hard.’", options: ["unless", "because", "so that", "while"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Choose the correct sentence.", options: ["Although he tried, but he failed.", "Although he tried, he failed.", "Although he tried and he failed.", "Although, he tried he failed."], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Choose the correct option: ‘I met a girl ___ speaks four languages.’", options: ["which", "whose", "who", "whom"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Which of these is a subordinate clause that cannot stand alone?", options: ["The rain stopped.", "We went home.", "She smiled.", "When the rain stopped"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "An advertisement that urges readers to buy a product is mainly written to", options: ["persuade", "instruct", "mourn", "narrate"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Choose the correct subordinator: ‘He saved money ___ he could buy a bicycle.’", options: ["although", "so that", "unless", "until"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Explain the difference between mood, tone and purpose, with an example of each.", answer: "Mood is the atmosphere the passage creates in the reader, e.g. gloomy or joyful. Tone is the writer’s attitude, shown by word choice, e.g. sarcastic or sympathetic. Purpose is why the writer wrote, e.g. to inform, persuade or entertain." },
    { number: 16, kind: "Theory", prompt: "Read ‘The Night the Lights Went Out’ in section 2. Describe how the mood changes and state the writer’s purpose.", answer: "The mood starts tense and frightening (sudden darkness, the creaking door, footsteps coming closer) and changes to joyful when the friends shout ‘Surprise! Happy birthday!’ The purpose is to entertain." },
    { number: 17, kind: "Theory", prompt: "Underline the main clause and the subordinate clause in each sentence: (a) If you work hard, you will pass. (b) The boy who won the prize is my brother. (c) We waited until the rain stopped.", answer: "(a) Main: you will pass; subordinate: If you work hard. (b) Main: The boy is my brother; subordinate: who won the prize. (c) Main: We waited; subordinate: until the rain stopped." },
    { number: 18, kind: "Theory", prompt: "Join each pair into a complex sentence: (a) He was ill. He came to school. (b) The bell rang. The students went home. (c) I bought a phone. It has a good camera.", answer: "(a) Although he was ill, he came to school. (b) When the bell rang, the students went home. (c) I bought a phone which (or that) has a good camera." },
    { number: 19, kind: "Theory", prompt: "Write five complex sentences, each with a different subordinator, and underline the subordinate clause.", answer: "Sample: (1) I was late because the bus broke down. (2) When the teacher entered, the class stood up. (3) If it rains, the match will be postponed. (4) Although she was nervous, she spoke well. (5) He whispered so that the baby would not wake up." },
    { number: 20, kind: "Theory", prompt: "Write a short paragraph of about 60 words with a joyful mood, then say which words create that mood.", answer: "Sample: ‘The sun rose bright over the compound. Children laughed as they chased each other between the mango trees, and the smell of frying akara drifted from the kitchen. Mama was humming her favourite song. Today was Christmas, and everyone we loved was finally home.’ Words: bright, laughed, humming, favourite, everyone we loved, finally home." },
  ] as PracticeQuestion[],
};
