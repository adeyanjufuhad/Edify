import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const eng2Week2: Lesson = {
  id: "ss1-second-english-week-2",
  week: "Week 02",
  title: "Christian religion words; complex tenses; the informal letter",
  subtitle: "Learn the vocabulary of Christianity, listen for signal words, set out an informal letter correctly, and use the continuous, perfect and perfect continuous tenses.",
  source: "Written by Edify for the SS1 Second Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Use words associated with the Christian religion correctly.",
    "Identify signal words of cause and effect, example, restatement and contrast.",
    "Set out an informal letter with the correct address, salutation and subscript.",
    "Use the continuous, perfect and perfect continuous tenses, and modal perfect passives.",
  ],
  sections: [
    {
      heading: "1. Vocabulary: the Christian religion",
      paragraphs: [
        "Christians believe in one God and follow the teachings of Jesus Christ recorded in the Holy Bible. The clergy are the people ordained for church work: the Pope (head of the Roman Catholic Church), archbishops and bishops (who oversee a diocese, a group of churches), priests, pastors, reverends and deacons. The laity are the church members who are not clergy. A catechist teaches the faith to new members.",
        "Places and parts: church, cathedral (a bishop’s main church), parish, altar, pulpit (the raised platform for preaching), pews, choir. Practices and events: worship, sermon (a talk on a religious subject), baptism (admission into the church with water), Holy Communion, confirmation, ordination (making someone a member of the clergy), crusade (a large open-air evangelistic meeting), prayer, hymn, tithe. Seasons: Lent, Good Friday, Easter, Christmas. The congregation is the people attending a service.",
      ],
    },
    {
      heading: "2. Listening comprehension: signal words",
      paragraphs: [
        "Signal words tell a listener how the ideas are linked. Cause and effect: because, since, as a result, consequently, therefore. Examples: for example, for instance, such as. Restatement: in other words, that is to say. Contrast: however, but, on the other hand. Addition: moreover, furthermore, also. Sequence: first, then, finally.",
        "Talk (to be read aloud): ‘The church hall needs repairs because the roof leaks badly. As a result, the youth meeting has moved to the vestry. Members can help in several ways, for example by donating cement or giving a day’s labour. In other words, every contribution, large or small, will count.’ Here, because and as a result signal cause and effect, for example introduces examples, and in other words restates the point.",
      ],
    },
    {
      heading: "3. Writing: the informal letter",
      paragraphs: [
        "An informal letter is written to someone you know well, such as a friend, a brother or a cousin. Its parts: (1) the writer’s address, with the date below it, in the top right-hand corner; (2) the salutation on the left, using the first name or a family title: ‘Dear Tolu,’ or ‘Dear Mummy,’; (3) the opening paragraph, with greetings and a friendly enquiry; (4) the body, one paragraph for each main point; (5) the closing paragraph, with greetings to others and a promise to write again; (6) the subscript: ‘Yours sincerely,’ or ‘Your friend,’ or ‘Your loving brother,’ followed by your first name only. An informal letter has no recipient’s address and no title.",
        "Sample opening: ‘Dear Tolu, How are you and your family? I hope the rains have not flooded your street again. I am writing to tell you all about my new school, which I started last month.’",
      ],
      points: ["Writer’s address and date: top right", "‘Dear Tolu,’", "Opening, body, closing paragraphs", "‘Yours sincerely, Ada’ (first name only)"],
    },
    {
      heading: "4. Grammar: complex tense forms",
      paragraphs: [
        "Continuous (progressive) tenses use be + -ing for actions in progress: ‘I am coming’ (present), ‘I was eating when the phone rang’ (past), ‘I will be travelling tomorrow’ (future).",
        "Perfect tenses use have + past participle to link a past action to a later time: ‘She has finished her homework already’ (present perfect), ‘The bus had left before we arrived’ (past perfect), ‘By noon I will have finished’ (future perfect).",
        "Perfect continuous tenses use have been + -ing for an action that continued over a period: ‘I have been coming here for years.’ ‘I had been waiting for two hours before the bus came.’",
        "Modal perfect passives combine a modal, have been and a past participle to talk about possibility in the past: ‘I may have been deceived.’ ‘The letter must have been lost in the post.’",
      ],
      points: ["I am coming (present continuous)", "I have come (present perfect)", "I have been coming (present perfect continuous)", "I may have been deceived (modal perfect passive)"],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "An informal letter has only the writer’s address; it never includes the recipient’s address.",
    "End an informal letter with your first name only, never your full name or ‘Yours faithfully’.",
    "The pulpit is for preaching; the altar is the table for the Communion service.",
    "The laity are church members who are not clergy.",
    "Use the past perfect for the earlier of two past actions: ‘The bus had left before we arrived.’",
    "‘May have been deceived’ needs both have and been; ‘may been deceived’ is wrong.",
    "In other words signals a restatement; for example signals an example; as a result signals an effect.",
  ],
  summary:
    "Christian vocabulary includes the clergy (Pope, bishop, priest, pastor, deacon), the laity, the congregation, the pulpit and altar, and practices such as baptism, Holy Communion, ordination and the sermon. Signal words show how ideas link: because and as a result for cause and effect, for example for examples, in other words for restatement, however for contrast. An informal letter has the writer’s address and date at top right, a first-name salutation, opening, body and closing paragraphs, and a subscript with the first name only. Continuous, perfect and perfect continuous tenses and modal perfect passives express actions in progress, completed before another time, or possible in the past.",
  quick: {
    intro: "Week 2 revision sheet. Letter layout and the tense family.",
    blocks: [
      {
        heading: "1. Christian words",
        points: ["Pope, bishop, priest, pastor, deacon (clergy); laity; congregation.", "pulpit, altar, pew; baptism, Communion, sermon, crusade."],
      },
      {
        heading: "2. Signal words",
        points: ["Cause/effect: because, as a result, consequently.", "Example: for example, such as. Restatement: in other words.", "Contrast: however. Addition: moreover."],
      },
      {
        heading: "3. Informal letter",
        points: ["Address + date top right; ‘Dear Tolu,’.", "Opening → body → closing.", "‘Yours sincerely, Ada’."],
        warning: "No recipient’s address, no ‘Yours faithfully’.",
      },
      {
        heading: "4. Tenses",
        points: ["am coming / have come / have been coming.", "was eating; had left; had been waiting.", "may have been deceived."],
        memory: "be + -ing = in progress; have + participle = completed before.",
      },
    ],
    likely: [
      { question: "Who is the head of the Roman Catholic Church?", answer: "The Pope." },
      { question: "What is a pulpit?", answer: "A raised platform from which a preacher speaks." },
      { question: "Give two signal words of cause and effect.", answer: "because, as a result (also consequently, therefore)." },
      { question: "Where is the writer’s address placed in an informal letter?", answer: "In the top right-hand corner, with the date below it." },
      { question: "Write a suitable subscript for an informal letter.", answer: "‘Yours sincerely, Ada’ or ‘Your friend, Ada’." },
      { question: "Fill in: ‘I ___ (wait) for two hours before the bus came.’", answer: "had been waiting." },
      { question: "Fill in: ‘She ___ (finish) her homework already.’", answer: "has finished." },
      { question: "What does ‘in other words’ signal?", answer: "A restatement of what was just said." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Who is the head of the Roman Catholic Church?", options: ["the Pope", "a bishop", "a deacon", "a catechist"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The ceremony in which a person is admitted into the church with water is", options: ["ordination", "baptism", "a crusade", "a sermon"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "The raised platform from which a preacher speaks is the", options: ["altar", "pew", "pulpit", "aisle"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "The people attending a church service are the", options: ["clergy", "choir", "diocese", "congregation"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Which of these signal words shows a result?", options: ["consequently", "for example", "in other words", "such as"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Which of these signal words introduces an example?", options: ["as a result", "for example", "therefore", "because"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Choose the correct option: ‘I ___ for two hours before the bus came.’", options: ["have waited", "am waiting", "had been waiting", "will wait"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Choose the correct option: ‘She ___ her homework already.’", options: ["finish", "finishing", "had finish", "has finished"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Choose the correct option: ‘I ___ my lunch when the phone rang.’", options: ["was eating", "ate", "have eaten", "eat"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Choose the correct option: ‘The old man ___ by the fake pastor.’", options: ["may deceive", "may have been deceived", "may been deceived", "may have deceive"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Which salutation suits an informal letter to a friend?", options: ["Dear Sir,", "To whom it may concern,", "Dear Tolu,", "Sir/Madam,"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "In an informal letter, the writer’s address is placed", options: ["at the bottom left", "after the salutation", "at the top left with the recipient’s address", "in the top right-hand corner"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Which is a suitable subscript for an informal letter?", options: ["Your friend, Tolu", "Yours faithfully, Tolu Adeyemi", "Thanks, Mr Adeyemi", "Signed, the writer"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "The phrase ‘in other words’ signals", options: ["contrast", "restatement", "an example", "time"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Explain the meaning of five words associated with the Christian religion.", answer: "Sample answers: clergy: people ordained for church work; baptism: admission into the church with water; pulpit: raised platform for preaching; sermon: a religious talk given during a service; congregation: the people attending a service; diocese: a group of churches under a bishop; laity: church members who are not clergy." },
    { number: 16, kind: "Theory", prompt: "Give two signal words for each purpose: cause and effect, example, restatement and contrast.", answer: "Cause and effect: because, as a result (also consequently, therefore). Example: for example, such as. Restatement: in other words, that is to say. Contrast: however, on the other hand." },
    { number: 17, kind: "Theory", prompt: "Fill each gap with the correct form of the verb in brackets: (a) By the time we arrived, the service ___ (start). (b) I ___ (live) in Lagos for five years now. (c) Look! The choir ___ (sing). (d) The money must ___ (steal) last night.", answer: "(a) had started, (b) have been living (or have lived), (c) is singing, (d) have been stolen." },
    { number: 18, kind: "Theory", prompt: "Write the address, date, salutation, opening paragraph and subscript of an informal letter to a friend telling him or her about your new school.", answer: "Sample: (top right) 15 Adeola Street, Surulere, Lagos. 12th January, 2027. (left) Dear Tolu, How are you and your family? I hope you are enjoying your holiday. I am writing to tell you about my new school, which I started last month. (Body and closing paragraphs follow.) Subscript: Yours sincerely, Ada." },
    { number: 19, kind: "Theory", prompt: "State five features of an informal letter.", answer: "(1) The writer’s address and the date in the top right-hand corner. (2) No recipient’s address. (3) A friendly salutation with the first name, e.g. ‘Dear Tolu,’. (4) An opening paragraph with greetings, a body with one paragraph per point, and a closing paragraph. (5) A friendly subscript with the first name only, e.g. ‘Yours sincerely, Ada’. Also: a relaxed, friendly tone." },
    { number: 20, kind: "Theory", prompt: "Listen to (or read) the talk about the church hall in section 2. Identify the signal words and say what each one signals.", answer: "‘because’: cause (the roof leaks). ‘As a result’: effect (the meeting has moved). ‘for example’: examples of how to help (donating cement, giving labour). ‘In other words’: restatement (every contribution counts)." },
  ] as PracticeQuestion[],
};
