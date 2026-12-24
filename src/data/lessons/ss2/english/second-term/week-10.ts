import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEnglishWeek10: Lesson = {
  id: "ss2-second-english-week-10",
  week: "Week 10",
  title: "Active and passive sentences, technology words and article writing",
  subtitle: "Change sentences between the active and passive voice, learn the words of technology, and write a newspaper or magazine article.",
  source: "Written by Edify for the SS2 Second Term English Language scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Differentiate between active and passive sentence patterns.",
    "Write the active and passive forms of verbs in different tenses.",
    "Construct sentences in the active and passive voice, and explain each one.",
    "List the words associated with technology and explain each of them.",
    "Differentiate article writing from letter writing and list the features of an article.",
  ],
  sections: [
    {
      heading: "1. Active and passive sentences",
      paragraphs: [
        "In an active sentence, the subject does the action. ‘The teacher marks the scripts.’ The teacher is the doer, and the scripts receive the action. In a passive sentence, the object of the active sentence becomes the subject, and the subject becomes the doer in a phrase beginning with by. ‘The scripts are marked by the teacher.’ The scripts now receive the action, and the teacher appears in the by phrase.",
        "A passive verb is made with a form of the verb be followed by the past participle, such as ‘is marked’, ‘was broken’ or ‘will be built’. The past participle of a regular verb ends in -ed, and irregular verbs have their own forms, such as broken and written.",
      ],
    },
    {
      heading: "2. Changing an active sentence into the passive",
      paragraphs: [
        "To change an active sentence into the passive, follow three steps. First, make the object of the active verb the new subject. Second, put the verb into be plus the past participle, keeping the same tense as the active verb. Third, place the old subject after by, in the object form.",
        "Worked examples. Present simple: ‘The farmers sell yams.’ becomes ‘Yams are sold by the farmers.’ Past simple: ‘The police arrested the thief.’ becomes ‘The thief was arrested by the police.’ Future: ‘They will build the bridge.’ becomes ‘The bridge will be built by them.’ Present perfect: ‘Someone has stolen my bag.’ becomes ‘My bag has been stolen.’ Notice that the by phrase is left out when the doer is not known or not important.",
      ],
    },
    {
      heading: "3. When to use the passive",
      paragraphs: [
        "Use the passive when the doer of the action is unknown, unimportant or obvious. ‘The window was broken last night.’ does not say who broke it, which may be what the writer wants. The passive is also common in reports and scientific writing, where the action or the result matters more than the person who did it: ‘The water was tested in the laboratory.’ Use the active when the doer is the focus of the sentence.",
      ],
    },
    {
      heading: "4. Words of technology",
      paragraphs: [
        "These are the words to learn this week, with their meanings:",
      ],
      points: [
        "Email: a message sent electronically from one person to another.",
        "Facebook: a social networking website where people share news and photographs.",
        "Network: a group of computers or people linked together so that they can share information.",
        "Password: a secret word or set of characters used to access an account.",
        "Satellite: an object that orbits the earth and is used to send signals for communication or television.",
        "Keyboard: the set of keys used to type text into a computer.",
        "Innovation: a new idea, method or device put into practice.",
        "YouTube: a website where people upload, watch and share videos.",
        "Username: the name used to identify a user on a computer system or website.",
        "Virus: a harmful program that spreads between computers and damages files.",
      ],
    },
    {
      heading: "5. Article writing",
      paragraphs: [
        "An article is a piece of writing for a newspaper or magazine. It is written for general readers, and it is usually on one subject. Its features are a headline that catches attention, a byline that gives the writer’s name, an introduction that states the subject, sub-headings if the article is long, a body with paragraphs in a logical order, and a conclusion that sums up the main points. Facts can be used to support the writer’s opinion.",
      ],
    },
    {
      heading: "6. Article writing and letter writing",
      paragraphs: [
        "An article has a title, a headline and a byline, and it has no address, greeting or closing. A letter is written to a particular person or organisation, so it has the sender’s address, the date, a greeting such as ‘Dear Sir’ and a closing such as ‘Yours faithfully’. An article is addressed to any reader, and its style is shaped by the publication it appears in. When you are asked to write an article, do not use a letter’s layout.",
      ],
    },
    {
      heading: "7. Words to learn this week",
      paragraphs: [
        "Learn each word and its meaning, then use each one in a sentence. In British spelling, ‘tantalising’ is written with an s.",
      ],
      points: [
        "nuzzle: to rub or push gently with the nose",
        "platitude: a dull remark that has been used too often",
        "feisty: lively, spirited and quick to argue",
        "oust: to force someone out of a position",
        "disarmament: the reduction or removal of weapons",
        "vestige: a small trace that remains of something",
        "exude: to show or give off a quality or a smell",
        "rattle: to shake noisily, or to unsettle someone",
        "tantalising: tempting but out of reach",
        "unbridled: not controlled or restrained",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The object of an active sentence becomes the subject of the passive sentence.",
    "The passive keeps the tense of the active verb: ‘are sold’ for the present, ‘was arrested’ for the past.",
    "The by phrase can be left out when the doer is unknown or not important.",
    "A password protects an account, and a virus is a harmful program that spreads between computers.",
    "An article has a headline and a byline, and it has no address, greeting or closing.",
    "The British spelling is tantalising, with an s.",
  ],
  summary:
    "In the active voice the subject does the action, and in the passive voice the object becomes the subject and the verb is be plus the past participle. The passive keeps the tense of the active verb, and the by phrase can be omitted when the doer is unknown. Words of technology include email, network, password, username, keyboard and virus, and an article for a newspaper or magazine has a headline, a byline and paragraphs in a logical order, with no address or greeting.",
  quick: {
    intro: "Week 10 revision sheet. Active and passive sentences, technology words, and article writing.",
    blocks: [
      {
        heading: "1. Active and passive",
        points: [
          "Active: the subject does the action. Passive: the object becomes the subject.",
          "Passive verb: be plus past participle, in the same tense as the active verb.",
        ],
        warning: "The by phrase is optional. Leave it out when the doer is unknown.",
      },
      {
        heading: "2. Technology",
        points: [
          "Password: a secret word for an account. Username: the name that identifies you.",
          "Network: linked computers. Virus: a harmful program. Innovation: a new idea in practice.",
        ],
      },
      {
        heading: "3. Article writing",
        points: [
          "An article has a headline, a byline, an introduction, paragraphs and a conclusion.",
          "A letter has an address, a greeting and a closing. An article has none of these.",
        ],
      },
    ],
    likely: [
      { question: "Change ‘The police arrested the thief.’ into the passive.", answer: "The thief was arrested by the police." },
      { question: "What is the passive form of ‘They will build the bridge.’?", answer: "The bridge will be built by them." },
      { question: "What is a password?", answer: "A secret word or set of characters used to access an account." },
      { question: "What is a network?", answer: "A group of computers or people linked together to share information." },
      { question: "What is a byline?", answer: "The line that gives the writer’s name in an article." },
      { question: "Does an article have a greeting and a closing?", answer: "No. An article has a headline and a byline, but no greeting or closing." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "In an active sentence, the subject", options: ["comes after the verb in every sentence", "receives the action", "is the object of the verb", "does the action"], answer: "D", explanation: "In an active sentence the subject does the action. In the passive, the subject receives the action. The subject does not always come after the verb, and it is not the object of the verb." },
    { number: 2, kind: "Objective", prompt: "Which sentence is the passive form of ‘The teacher marks the scripts.’?", options: ["The scripts were marked by the teacher.", "The teacher is marked by the scripts.", "The scripts marks the teacher.", "The scripts are marked by the teacher."], answer: "D", explanation: "The object ‘the scripts’ becomes the subject, the verb becomes ‘are marked’ to keep the present simple tense, and ‘the teacher’ goes into the by phrase." },
    { number: 3, kind: "Objective", prompt: "Which sentence is the active form of ‘The thief was arrested by the police.’?", options: ["The police were arrested by the thief.", "The thief arrested the police.", "The police arrested the thief.", "The thief has arrested the police."], answer: "C", explanation: "The police are the doer, so they become the subject of the active sentence. The past simple ‘was arrested’ becomes ‘arrested’." },
    { number: 4, kind: "Objective", prompt: "Which passive sentence matches ‘They will build the bridge.’?", options: ["The bridge is built by them.", "The bridge will be built by them.", "The bridge will build them.", "The bridge was built by them."], answer: "B", explanation: "The future active ‘will build’ becomes the future passive ‘will be built’. The other sentences change the tense or the structure incorrectly." },
    { number: 5, kind: "Objective", prompt: "Which passive sentence matches ‘Someone has stolen my bag.’?", options: ["My bag has been stolen.", "My bag is stolen.", "My bag have stolen.", "My bag had been stolen by someone."], answer: "A", explanation: "The present perfect active ‘has stolen’ becomes the present perfect passive ‘has been stolen’. The other options use the wrong tense or verb form." },
    { number: 6, kind: "Objective", prompt: "In a passive sentence, the phrase beginning with by shows", options: ["the place where the action happens", "the doer of the action", "the time of the action", "the object of the sentence"], answer: "B", explanation: "The by phrase names the doer of the action, which is the agent. Place and time are shown by other phrases, and the object has become the subject." },
    { number: 7, kind: "Objective", prompt: "When the doer of an action is unknown, a writer often", options: ["changes the sentence into a command", "adds a second subject", "leaves out the by phrase", "writes the sentence as a question"], answer: "C", explanation: "When the doer is unknown or unimportant, the by phrase is left out, as in ‘The window was broken.’ The other options do not change the voice." },
    { number: 8, kind: "Objective", prompt: "Which past participle completes ‘The window was ___ by the wind.’?", options: ["breaks", "broke", "breaking", "broken"], answer: "D", explanation: "A passive sentence needs the past participle, and the past participle of ‘break’ is ‘broken’. ‘Broke’ is the past simple, ‘breaking’ is the present participle and ‘breaks’ is the present simple." },
    { number: 9, kind: "Objective", prompt: "Which technology word means a secret word used to access an account?", options: ["password", "username", "keyboard", "satellite"], answer: "A", explanation: "A password is a secret word or set of characters used to access an account. A username identifies the user, and the other two are devices." },
    { number: 10, kind: "Objective", prompt: "Which technology word means a group of computers linked together so they can share information?", options: ["network", "virus", "innovation", "email"], answer: "A", explanation: "A network is a group of computers or people linked together to share information. A virus is a harmful program, an innovation is a new idea and an email is a message." },
    { number: 11, kind: "Objective", prompt: "Which technology word means a harmful program that spreads between computers and damages files?", options: ["keyboard", "satellite", "virus", "username"], answer: "C", explanation: "A virus is a harmful program that spreads between computers and damages files. A satellite orbits the earth, a keyboard is for typing and a username identifies a user." },
    { number: 12, kind: "Objective", prompt: "Which technology word means a new idea or method put into practice?", options: ["email", "innovation", "password", "network"], answer: "B", explanation: "An innovation is a new idea, method or device put into practice. The other words name a message, a secret word and a group of linked computers." },
    { number: 13, kind: "Objective", prompt: "Which word is the name used to identify a user on a website or computer system?", options: ["satellite", "password", "keyboard", "username"], answer: "D", explanation: "A username identifies a user on a system or website. A password is the secret word that goes with it, and the other two are devices." },
    { number: 14, kind: "Objective", prompt: "Which feature is typical of a newspaper article but not of a letter?", options: ["a closing such as Yours faithfully", "a greeting such as Dear Sir", "a headline", "a sender’s address at the top right"], answer: "C", explanation: "A headline is a title at the top of an article that catches the reader’s attention. A letter has a greeting, a closing and a sender’s address." },
    { number: 15, kind: "Objective", prompt: "A byline in an article shows", options: ["the date of the event", "the writer’s name", "the address of the publisher", "the greeting to the reader"], answer: "B", explanation: "A byline gives the writer’s name, usually under the headline. The other options are not the purpose of a byline." },
    { number: 16, kind: "Theory", prompt: "Change this active sentence into the passive: ‘The students cleaned the hall.’ Show the three steps you used.", answer: "The passive is ‘The hall was cleaned by the students.’ The steps are: the object ‘the hall’ becomes the subject; the verb becomes ‘was cleaned’ to keep the past simple tense; and the old subject ‘the students’ goes into a by phrase." },
    { number: 17, kind: "Theory", prompt: "Explain what an email is and what a username is, and say how the two are used together to get into an email account.", answer: "An email is a message sent electronically from one person to another. A username is the name that identifies the user on the system. To get into an email account, the user enters the username and then the password, which is the secret word that goes with it." },
    { number: 18, kind: "Theory", prompt: "Rewrite the passive sentences in the active voice. (1) ‘The letter was written by Ada.’ (2) ‘The meeting has been cancelled by the chairman.’", answer: "(1) Ada wrote the letter. (2) The chairman has cancelled the meeting. In each case the doer moves to the subject, and the verb returns to the active form in the same tense." },
    { number: 19, kind: "Theory", prompt: "Give three differences between an article for a newspaper and a formal letter.", answer: "Any three of these are correct: an article has a headline and a byline, while a letter does not; an article has no sender’s address, date or greeting in the usual letter form; an article is written for general readers, while a letter is written to a named person or organisation; and a letter ends with a closing such as ‘Yours faithfully’, which an article does not." },
    { number: 20, kind: "Theory", prompt: "Write a headline and a short introduction for a newspaper article about the use of mobile phones in secondary schools.", answer: "A suitable answer gives a clear headline, for example ‘Phones in the Classroom: Help or Distraction?’, followed by an introduction that states the subject and gives one or two facts or questions that will be explored in the article. The introduction should be neutral and clear." },
  ] as PracticeQuestion[],
};
