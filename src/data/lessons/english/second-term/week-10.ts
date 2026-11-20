import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const eng2Week10: Lesson = {
  id: "ss1-second-english-week-10",
  week: "Week 10",
  title: "Following directions; record keeping; sentence types",
  subtitle: "Follow spoken and written directions, keep records such as the minutes of a meeting, and classify sentences by function and by structure.",
  source: "Written by Edify for the SS1 Second Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Follow and give clear directions using words of place and movement.",
    "Explain why records are kept and write the minutes of a meeting.",
    "Classify sentences by function: declarative, interrogative, imperative and exclamatory.",
    "Classify sentences by structure: simple, compound, complex and compound-complex.",
  ],
  sections: [
    {
      heading: "1. Listening and reading: following directions",
      paragraphs: [
        "Directions tell someone how to get to a place or how to do a task, step by step. Useful words: go straight (ahead), turn left, turn right, take the first (second) turning, cross the road, at the junction, at the roundabout, opposite, next to, beside, behind, in front of, between, at the end of, past the, until you reach. A landmark is a well-known building or feature that helps a person find the way: a filling station, a mosque, a big tree.",
        "Directions (to be read aloud): ‘From the school gate, turn right and walk straight until you reach the roundabout. Take the second turning on the left. Walk past the filling station, and the clinic is opposite the mosque, between a pharmacy and a bookshop.’ Listen for the order of steps and the signal words first, then, until and after that. When you give directions, keep the steps in order, mention landmarks and say how far.",
      ],
      points: ["turn left/right; go straight", "at the junction / roundabout", "opposite, beside, between, past", "Landmarks: filling station, mosque"],
    },
    {
      heading: "2. Writing: record keeping and minutes",
      paragraphs: [
        "Records are written accounts kept for future reference: class registers, diaries, logbooks, receipts and account books, inventories (lists of items), and the minutes of meetings. They help us remember what happened, prove that something was done or paid for, and plan ahead.",
        "Minutes are the official written record of a meeting, taken by the secretary. Their usual parts: (1) a heading with the name of the group, the date, time and venue; (2) attendance: members present, absent with apologies, and in attendance; (3) the opening (prayer, chairman’s welcome); (4) reading and adoption of the minutes of the last meeting, with a proposer and a seconder; (5) matters arising from those minutes; (6) the main agenda items and the decisions taken; (7) any other business (AOB); (8) the date of the next meeting and the adjournment, with the time; (9) the names and signatures of the secretary and the chairman.",
        "Minutes are written in the past tense and in reported speech, briefly and accurately: ‘The chairman welcomed members and declared the meeting open at 2.15 p.m. The treasurer reported that the club had ₦12,500 in its account. It was resolved that a fund-raising sale would hold on 14th March.’",
      ],
      points: ["Heading: group, date, time, venue", "Attendance; adoption of last minutes", "Matters arising; agenda; AOB", "Adjournment; signatures. Past tense, reported speech"],
    },
    {
      heading: "3. Grammar: sentence types",
      paragraphs: [
        "By function: a declarative sentence makes a statement and ends with a full stop (‘The meeting starts at two.’); an interrogative sentence asks a question and ends with a question mark (‘Where is the clinic?’); an imperative sentence gives a command or request, often without a stated subject (‘Turn left at the junction.’); an exclamatory sentence expresses strong feeling and ends with an exclamation mark (‘What a long meeting that was!’).",
        "By structure: a simple sentence has one main clause (‘The secretary read the minutes.’); a compound sentence has two or more main clauses (‘The secretary read the minutes, and the members adopted them.’); a complex sentence has one main clause and at least one subordinate clause (‘When the secretary read the minutes, the members adopted them.’); a compound-complex sentence has at least two main clauses and at least one subordinate clause (‘When the chairman arrived, the secretary read the minutes, and the members adopted them.’).",
      ],
      points: ["Declarative: statement (.)", "Interrogative: question (?)", "Imperative: command", "Exclamatory: strong feeling (!)", "Simple / compound / complex / compound-complex"],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Minutes are written in the past tense and reported speech, not in direct speech.",
    "The minutes of the last meeting are adopted after a member proposes and another seconds.",
    "AOB means any other business, taken near the end of the meeting.",
    "An imperative sentence usually has no stated subject: the ‘you’ is understood.",
    "‘What a lovely day!’ is exclamatory, though it begins with ‘What’.",
    "Compound-complex = at least two main clauses + at least one subordinate clause.",
  ],
  summary:
    "Directions use words of movement and place (turn left, go straight, at the roundabout, opposite, between) and landmarks, given in clear order. Records such as registers, receipts, inventories and minutes are kept for future reference; minutes record a meeting’s date, venue, attendance, adoption of previous minutes, matters arising, agenda decisions, any other business and adjournment, in the past tense and reported speech, signed by the secretary and the chairman. Sentences are declarative, interrogative, imperative or exclamatory by function, and simple, compound, complex or compound-complex by structure.",
  quick: {
    intro: "Week 10 revision sheet. Directions, minutes and sentence types.",
    blocks: [
      {
        heading: "1. Directions",
        points: ["turn left/right, go straight, take the second turning.", "opposite, between, past, at the roundabout.", "Use landmarks and keep the steps in order."],
      },
      {
        heading: "2. Minutes",
        points: ["Heading → attendance → opening → last minutes adopted.", "Matters arising → agenda → AOB → adjournment.", "Secretary and chairman sign."],
        memory: "Past tense, reported speech, brief.",
      },
      {
        heading: "3. Sentence types",
        points: ["Function: declarative, interrogative, imperative, exclamatory.", "Structure: simple, compound, complex, compound-complex."],
        warning: "‘What a day!’ is exclamatory, not interrogative.",
      },
    ],
    likely: [
      { question: "What is a landmark?", answer: "A well-known building or feature that helps people find the way." },
      { question: "Who takes the minutes of a meeting?", answer: "The secretary." },
      { question: "What does AOB stand for?", answer: "Any other business." },
      { question: "In what tense are minutes written?", answer: "The past tense, in reported speech." },
      { question: "What type of sentence is ‘Close the door.’?", answer: "Imperative." },
      { question: "What is a compound-complex sentence?", answer: "A sentence with at least two main clauses and at least one subordinate clause." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A well-known building or feature that helps a person find the way is a", options: ["landmark", "junction", "roundabout", "signpost"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "‘The clinic is ___ the mosque, on the other side of the road.’", options: ["behind", "opposite", "inside", "under"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "The official written record of a meeting is called the", options: ["agenda", "register", "minutes", "inventory"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "The minutes of a meeting are usually taken by the", options: ["chairman", "treasurer", "time-keeper", "secretary"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Minutes are usually written in", options: ["the past tense and reported speech", "the future tense", "direct speech", "the present continuous tense"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "In minutes, ‘AOB’ stands for", options: ["absent on business", "any other business", "all officers present", "adoption of budget"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "A list of all the items kept in a store is an", options: ["agenda", "itinerary", "inventory", "editorial"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "‘Turn left at the junction.’ This is a", options: ["declarative sentence", "interrogative sentence", "exclamatory sentence", "imperative sentence"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "‘What a long meeting that was!’ This is an", options: ["exclamatory sentence", "interrogative sentence", "imperative sentence", "incomplete sentence"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "‘Where is the clinic?’ This is an", options: ["imperative sentence", "interrogative sentence", "exclamatory sentence", "declarative sentence"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "‘The secretary read the minutes, and the members adopted them.’ By structure, this is a", options: ["simple sentence", "complex sentence", "compound sentence", "compound-complex sentence"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "‘When the chairman arrived, the secretary read the minutes, and the members adopted them.’ By structure, this is a", options: ["simple sentence", "compound sentence", "complex sentence", "compound-complex sentence"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "‘The meeting starts at two o’clock.’ By function, this is a", options: ["declarative sentence", "imperative sentence", "interrogative sentence", "exclamatory sentence"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Before the minutes of the last meeting are adopted, one member proposes and another", options: ["adjourns", "seconds", "resigns", "abstains"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Write clear directions, of about five steps, from your school gate to a nearby clinic, mentioning at least two landmarks.", answer: "Sample: ‘From the school gate, turn right and walk straight for about two minutes until you reach the roundabout. Take the second turning on the left. Walk past the filling station on your right. Cross the road at the zebra crossing. The clinic is opposite the central mosque, between a pharmacy and a bookshop.’" },
    { number: 16, kind: "Theory", prompt: "Give five kinds of records and say why records are kept.", answer: "Kinds: class register, diary, logbook, receipts and account books, inventory, minutes of meetings. Records are kept for future reference: to remember what happened, to prove that something was done or paid for, to check progress and to plan ahead." },
    { number: 17, kind: "Theory", prompt: "List, in order, the main parts of the minutes of a meeting.", answer: "(1) Heading: name of group, date, time, venue. (2) Attendance: present, absent with apologies, in attendance. (3) Opening: prayer and welcome. (4) Reading and adoption of the last minutes (proposer and seconder). (5) Matters arising. (6) Agenda items and decisions. (7) Any other business. (8) Date of next meeting and adjournment, with the time. (9) Names and signatures of the secretary and the chairman." },
    { number: 18, kind: "Theory", prompt: "You are the secretary of your school’s Literary and Debating Society. Write the minutes of a meeting held to plan an inter-house debate.", answer: "Sample: ‘Minutes of the meeting of the Literary and Debating Society, held on Friday 6th March 2027 in the SS1 Gold classroom at 2.00 p.m. Present: 18 members. Absent with apologies: 2. In attendance: Mrs Bello (patron). The meeting opened with a prayer by Ada Okafor. The minutes of the last meeting were read, and adopted on the motion of Musa Bello, seconded by Tolu Ade. Matters arising: none. Inter-house debate: it was resolved that the debate would hold on 20th March, on the motion ‘Day schools are better than boarding schools’. AOB: members were reminded to pay their dues. The next meeting will hold on 13th March. The meeting was adjourned at 3.05 p.m. Signed: (Secretary) Kemi Ojo; (Chairman) Femi Ade.’" },
    { number: 19, kind: "Theory", prompt: "Write one example each of a declarative, an interrogative, an imperative and an exclamatory sentence.", answer: "Declarative: ‘The bus leaves at noon.’ Interrogative: ‘When does the bus leave?’ Imperative: ‘Wait for the bus here.’ Exclamatory: ‘How crowded the bus is!’" },
    { number: 20, kind: "Theory", prompt: "Say whether each sentence is simple, compound, complex or compound-complex: (a) The club met on Friday. (b) The club met on Friday, but the patron was absent. (c) Although the patron was absent, the club met on Friday. (d) Although it rained, the club met, and the members chose a motion.", answer: "(a) Simple. (b) Compound. (c) Complex. (d) Compound-complex." },
  ] as PracticeQuestion[],
};
