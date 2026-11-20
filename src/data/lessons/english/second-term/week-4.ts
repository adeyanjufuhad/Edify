import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const eng2Week4: Lesson = {
  id: "ss1-second-english-week-4",
  week: "Week 04",
  title: "Syllabic /n/; signal words; informal letter language",
  subtitle: "Hear and say the syllabic /n/, use signal words to follow a reading passage, and choose the right expressions to open and close an informal letter.",
  source: "Written by Edify for the SS1 Second Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Pronounce and identify words that end in a syllabic /n/.",
    "Use signal words to follow the ideas in a reading passage.",
    "Use suitable language to open, develop and close an informal letter.",
  ],
  sections: [
    {
      heading: "1. Spoken English: the syllabic /n/",
      paragraphs: [
        "Like the syllabic /l/, the syllabic /n/ forms a syllable on its own, with no vowel before it. It is common after /t/, /d/, /s/ and /z/ in unstressed endings spelt -en, -on or -an: button /ˈbʌtn̩/, cotton /ˈkɒtn̩/, kitten /ˈkɪtn̩/, written /ˈrɪtn̩/, garden /ˈɡɑːdn̩/, sudden /ˈsʌdn̩/, hidden /ˈhɪdn̩/, lesson /ˈlesn̩/, season /ˈsiːzn̩/, reason /ˈriːzn̩/. In listen /ˈlɪsn̩/ and fasten /ˈfɑːsn̩/ the t is silent.",
        "The /n/ is not syllabic when it is stressed or follows a full vowel, as in ten, pen, nine, again and begin.",
      ],
      points: ["After /t/: button, cotton, written", "After /d/: garden, sudden, hidden", "After /s/, /z/: lesson, season, listen", "Not syllabic: ten, pen, begin"],
    },
    {
      heading: "2. Reading: a passage with signal words",
      paragraphs: [
        "Passage: The School Garden. ‘Last term, our class started a vegetable garden behind the laboratory. At first, the soil was hard and full of stones; however, after we added manure and watered it every morning, it became soft and dark. We planted tomatoes, peppers and okra. Moreover, our teacher showed us how to make compost from kitchen waste. Unfortunately, goats broke in one weekend and ate half of the seedlings. As a result, we built a bamboo fence around the plot. In the end, the harvest was good enough to sell at the school gate, and we used the money to buy new watering cans.’",
        "Signal words guide you through a passage. Time and sequence: at first, then, after, in the end. Contrast: however, but, although. Addition: moreover, also, in addition. Cause and effect: because, as a result, so. In the passage, however marks the change from hard soil to good soil, moreover adds a new point, and as a result shows why the fence was built.",
      ],
    },
    {
      heading: "3. Using signal words to answer questions",
      paragraphs: [
        "When a question asks why something happened, look for because, since, as a result or so near the event. When it asks what changed, look for however, but or although. When it asks for the order of events, follow first, then, after that and finally. Signal words also help you to guess the meaning of a difficult word: in ‘The soil was hard; however, it became soft’, however tells you the second idea is the opposite of the first.",
      ],
    },
    {
      heading: "4. Writing: informal letter language",
      paragraphs: [
        "Opening expressions: ‘How are you and everyone at home?’ ‘I hope this letter finds you in good health.’ ‘It was lovely to receive your last letter.’ ‘I am sorry I have not written for so long.’ Linking the body: ‘Guess what happened last week…’ ‘Another piece of news is that…’ ‘By the way…’",
        "Closing expressions: ‘Please greet your parents for me.’ ‘I look forward to hearing from you soon.’ ‘Do write back when you can.’ The tone is warm and personal, contractions such as ‘I’m’ and ‘don’t’ are acceptable, and you may share feelings. Avoid slang, text spelling (‘u’, ‘pls’) and formal phrases such as ‘I wish to inform you’ or ‘Yours faithfully’.",
      ],
      points: ["Open: ‘I hope this letter finds you well.’", "Link: ‘Another piece of news is that…’", "Close: ‘I look forward to hearing from you.’", "Avoid: slang, ‘pls’, ‘Yours faithfully’"],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Button, garden and lesson end in a syllabic /n/: no vowel sound before the /n/.",
    "Listen and fasten have a silent t.",
    "‘However’ signals contrast; ‘moreover’ signals addition. Do not mix them up.",
    "‘As a result’ introduces an effect, so the cause comes before it.",
    "Contractions are fine in an informal letter but not in a formal one.",
    "‘I wish to inform you’ is too formal for a letter to a friend.",
  ],
  summary:
    "The syllabic /n/ forms a syllable without a vowel, after /t/, /d/, /s/ or /z/ in unstressed endings: button, cotton, garden, sudden, lesson, season, listen. Signal words guide a reader: at first and in the end show sequence, however shows contrast, moreover adds, and as a result shows an effect; they help to answer why, what changed and in what order. An informal letter uses warm opening and closing expressions, friendly links between points and contractions, but avoids slang, text spelling and formal phrases.",
  quick: {
    intro: "Week 4 revision sheet. Syllabic /n/, signal words and letter language.",
    blocks: [
      {
        heading: "1. Syllabic /n/",
        points: ["button, cotton, written; garden, sudden.", "lesson, season; listen (silent t)."],
        warning: "ten, pen, begin: not syllabic.",
      },
      {
        heading: "2. Signal words",
        points: ["Sequence: at first, then, in the end.", "Contrast: however, although. Addition: moreover.", "Effect: as a result, so."],
      },
      {
        heading: "3. Letter language",
        points: ["Open: ‘I hope this letter finds you well.’", "Close: ‘Please greet your parents.’"],
        memory: "Warm, personal, correct: no ‘pls’ or ‘u’.",
      },
    ],
    likely: [
      { question: "Give three words that end in a syllabic /n/.", answer: "button, garden, lesson (also cotton, sudden, season)." },
      { question: "Which letter is silent in ‘listen’?", answer: "t." },
      { question: "What does ‘however’ signal?", answer: "Contrast." },
      { question: "What does ‘moreover’ signal?", answer: "Addition." },
      { question: "In ‘The School Garden’, why was a fence built?", answer: "Goats broke in and ate half of the seedlings." },
      { question: "Write a suitable opening sentence for a letter to a friend.", answer: "‘I hope this letter finds you in good health.’" },
      { question: "Write a suitable closing sentence for a letter to a friend.", answer: "‘I look forward to hearing from you soon.’" },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which of these words ends in a syllabic /n/?", options: ["button", "ten", "pen", "begin"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Which of these words does NOT end in a syllabic /n/?", options: ["garden", "again", "cotton", "lesson"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "In which of these words is the letter t silent?", options: ["button", "kitten", "listen", "written"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Which signal word shows contrast?", options: ["moreover", "as a result", "then", "however"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Which signal word adds a further point?", options: ["moreover", "although", "in the end", "but"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "‘Goats ate the seedlings. As a result, we built a fence.’ The phrase ‘as a result’ introduces", options: ["a contrast", "an effect", "an example", "a time"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Which group of signal words shows the order of events?", options: ["however, but", "because, since", "at first, then, in the end", "for example, such as"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Which is the best opening sentence for a letter to a close friend?", options: ["I wish to inform you of the following.", "Sir, I write to complain.", "Kindly find attached my request.", "I hope this letter finds you in good health."], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Which is the best closing sentence for a letter to a close friend?", options: ["I look forward to hearing from you soon.", "Thank you for your anticipated cooperation.", "Yours faithfully.", "Please treat this matter as urgent."], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Which of these is NOT acceptable in an informal letter?", options: ["contractions such as ‘I’m’", "text spelling such as ‘pls’ and ‘u’", "sharing your feelings", "greetings to the family"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "‘The soil was hard; however, it became soft after we added manure.’ The word ‘however’ shows that the second idea", options: ["repeats the first", "is an example of the first", "is opposite to the first", "causes the first"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Which of these words ends in a syllabic /n/ after the sound /d/?", options: ["pen", "nine", "lesson", "sudden"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "To answer a question that asks why something happened, look for signal words such as", options: ["because and as a result", "however and but", "first and finally", "for example and such as"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "The tone of an informal letter should be", options: ["cold and official", "warm and personal", "angry and rude", "full of slang"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "What is a syllabic /n/? Write six words that contain it.", answer: "A syllabic /n/ forms a syllable on its own without a vowel sound, usually after /t/, /d/, /s/ or /z/ in an unstressed ending. Examples: button, cotton, garden, sudden, lesson, season (also written, hidden, listen, reason)." },
    { number: 16, kind: "Theory", prompt: "Read ‘The School Garden’ in section 2 of this lesson. (a) What made the soil soft? (b) What did the goats do? (c) What did the class do with the money from the harvest?", answer: "(a) Adding manure and watering it every morning. (b) They broke in one weekend and ate half of the seedlings. (c) They bought new watering cans." },
    { number: 17, kind: "Theory", prompt: "Pick out four signal words from ‘The School Garden’ and say what each one signals.", answer: "Any four: ‘At first’: time/sequence. ‘however’: contrast. ‘Moreover’: addition. ‘Unfortunately’: the writer’s attitude (a bad turn of events). ‘As a result’: effect. ‘In the end’: sequence/conclusion." },
    { number: 18, kind: "Theory", prompt: "Write three suitable opening sentences and three suitable closing sentences for a letter to a friend.", answer: "Opening: ‘How are you and everyone at home?’ ‘I hope this letter finds you in good health.’ ‘I am sorry I have not written for so long.’ Closing: ‘Please greet your parents for me.’ ‘I look forward to hearing from you soon.’ ‘Do write back when you can.’" },
    { number: 19, kind: "Theory", prompt: "Rewrite this paragraph from a letter to a friend in suitable informal language: ‘I wish to inform you that I have been admitted into SS1. Kindly note that my school is in Ibadan. pls reply asap.’", answer: "Sample: ‘Guess what? I’ve been admitted into SS1! My new school is in Ibadan, so I’m a long way from home now. Please write back as soon as you can and tell me all your news.’" },
    { number: 20, kind: "Theory", prompt: "Join each pair of sentences with a suitable signal word: (a) It rained heavily. The match went on. (b) He trained every day. He won the race. (c) She sings well. She plays the drums.", answer: "(a) It rained heavily; however, the match went on. (b) He trained every day; as a result, he won the race. (c) She sings well; moreover, she plays the drums. (Other suitable signal words are accepted.)" },
  ] as PracticeQuestion[],
};
