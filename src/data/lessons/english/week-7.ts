import type { Lesson, LessonSection, PracticeQuestion } from "../types";

export const engWeek7: Lesson = {
  id: "ss1-first-english-week-7",
  week: "Week 07",
  title: "Nominalisation of adjectives; descriptive writing",
  subtitle: "Describe a scene aloud, learn the vocabulary of fishing, write a descriptive essay that appeals to the senses, and turn adjectives into nouns.",
  source: "Written by Edify for the SS1 First Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Give a short oral description of a scene or picture.",
    "Use words for fishing, fishermen and their equipment correctly.",
    "Plan and write a descriptive essay using the five senses.",
    "Form nouns from adjectives using suffixes and changed forms.",
    "Use ‘the’ + adjective to name a group of people, with a plural verb.",
  ],
  sections: [
    {
      heading: "1. Spoken English: descriptive oral composition",
      paragraphs: [
        "A descriptive oral composition paints a picture with words rather than telling a story. Begin with an overall impression (‘The picture shows a crowded beach at sunset’), then describe the details in a clear order, for example from front to back or left to right, and end with how the scene makes you feel.",
        "Use precise adjectives and the senses: what can be seen, heard, smelt, felt and even tasted. ‘The air smells of smoked fish and salt’ is stronger than ‘The place is nice’. Use the present tense when describing a picture in front of you.",
      ],
    },
    {
      heading: "2. Vocabulary: fishing",
      paragraphs: [
        "People and places: fisherman, fishmonger (a person who sells fish), fishing village, jetty, creek, lagoon, fishing ground, fish pond and fish farm. Fish farming is also called aquaculture, and young fish raised in ponds are fingerlings.",
        "Equipment: canoe, paddle, outboard engine, trawler (a large boat that drags a net), net (drag net, cast net, gill net), hook and line, bait (food put on the hook to attract fish), fish trap and harpoon. Parts of a fish: scales, fins, gills (for breathing) and tail. Activities and problems: casting the net, the catch (the fish caught), smoking and drying fish for preservation, and overfishing, which reduces fish stocks.",
      ],
    },
    {
      heading: "3. Writing: the descriptive essay",
      paragraphs: [
        "A descriptive essay describes a person, place, object or scene so vividly that the reader can picture it. It appeals to the senses, uses carefully chosen adjectives and comparisons (‘the queue stretched like a long, tired snake’), and follows a clear order: from the general view to the details, or from one end of the scene to the other.",
        "Topic: ‘A petrol station during fuel scarcity.’ Introduction: the time and the overall scene. Body: the long queues of cars and jerrycans; the sounds (horns, shouting, arguments); the smells (petrol fumes, roasting corn sold to waiting drivers); the people (tired drivers, black-market sellers, attendants). Conclusion: your feelings about the scene.",
        "Sample opening: ‘By six in the morning, the queue at the filling station on Ikorodu Road already stretched beyond the bend, a long, tired snake of cars, buses and motorcycles. Horns blared, tempers flared, and the sharp smell of petrol hung over everything like a cloud.’",
      ],
      points: [
        "Appeal to sight, sound, smell, touch and taste",
        "Precise adjectives and comparisons",
        "A clear order: general to particular, or place by place",
      ],
    },
    {
      heading: "4. Grammar: nominalisation of adjectives",
      paragraphs: [
        "Nominalisation means forming a noun from another part of speech. Many nouns are made from adjectives by adding a suffix: -ness (kind → kindness, happy → happiness, dark → darkness), -ity (able → ability, generous → generosity, pure → purity, curious → curiosity), -ty (honest → honesty, poor → poverty, loyal → loyalty, cruel → cruelty), -dom (free → freedom, wise → wisdom), -ery (brave → bravery), -ce (important → importance, silent → silence, absent → absence), -cy (accurate → accuracy, fluent → fluency) and -th (warm → warmth).",
        "Some change their form: long → length, strong → strength, wide → width, deep → depth, high → height, true → truth, proud → pride, angry → anger, anxious → anxiety, jealous → jealousy, hot → heat.",
        "An adjective can also act as a noun with ‘the’ to name a whole group of people: the rich, the poor, the blind, the elderly, the injured. Such nouns take a plural verb and never take -s: ‘The poor need help’, not ‘The poors needs help’.",
        "Nominalisation lets us write more formally: ‘He was brave, and this impressed us’ becomes ‘His bravery impressed us.’",
      ],
      points: [
        "-ness: kindness; -ity: ability; -ty: honesty; -dom: freedom",
        "Changed forms: length, strength, depth, truth, pride, anxiety",
        "the + adjective: the poor need… (plural, no -s)",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Brave → bravery, wise → wisdom, poor → poverty, proud → pride, anxious → anxiety: these are tested often.",
    "‘The poor’, ‘the rich’ and ‘the blind’ take a plural verb and never add -s.",
    "Long → length, strong → strength, wide → width, deep → depth: the vowel and ending change.",
    "Generous → generosity (not ‘generousity’); curious → curiosity.",
    "A descriptive essay describes rather than tells a story; do not drift into a narrative.",
    "Describe a picture in the present tense; narrate past events in the past tense.",
    "Bait attracts the fish; the catch is what you get. Gills are for breathing, fins for swimming.",
  ],
  summary:
    "An oral description and a descriptive essay both paint a picture with words: give the overall impression, then details in a clear order, using the senses and precise adjectives. Fishing vocabulary includes the canoe, trawler, nets, hook, bait, catch, fingerlings and aquaculture. Nominalisation turns adjectives into nouns with suffixes such as -ness, -ity, -ty, -dom and -ery, or with changed forms such as length, strength and anxiety, and ‘the’ + adjective names a group of people with a plural verb.",
  quick: {
    intro: "Week 7 revision sheet. Adjective → noun, and describing with the senses.",
    blocks: [
      {
        heading: "1. Adjective → noun",
        points: [
          "kind → kindness; able → ability; honest → honesty.",
          "free → freedom; wise → wisdom; brave → bravery.",
          "long → length; strong → strength; proud → pride; anxious → anxiety.",
        ],
        warning: "generosity, not ‘generousity’.",
      },
      {
        heading: "2. the + adjective",
        points: [
          "the rich, the poor, the blind, the elderly.",
          "Plural verb, no -s: ‘The elderly deserve respect.’",
        ],
      },
      {
        heading: "3. Fishing words",
        points: [
          "canoe, paddle, trawler, net, hook, bait, harpoon.",
          "catch, fingerlings, aquaculture, fishmonger, overfishing.",
        ],
      },
      {
        heading: "4. Descriptive writing",
        points: [
          "Senses, precise adjectives, comparisons.",
          "General view → details → your feelings.",
        ],
        memory: "Show the reader; don’t just tell them.",
      },
    ],
    likely: [
      { question: "Give the nouns from brave, wise and poor.", answer: "bravery, wisdom, poverty." },
      { question: "Give the nouns from long, strong and deep.", answer: "length, strength, depth." },
      { question: "Correct: ‘The poors needs our help.’", answer: "‘The poor need our help.’" },
      { question: "What is bait?", answer: "Food put on a hook or in a trap to attract fish." },
      { question: "What are fingerlings?", answer: "Young fish, especially those raised in fish ponds." },
      { question: "What is the main feature of a descriptive essay?", answer: "It describes a person, place or scene vividly, appealing to the senses." },
      { question: "Rewrite with a noun: ‘He was honest, and this impressed the judges.’", answer: "‘His honesty impressed the judges.’" },
      { question: "Give the noun from generous.", answer: "generosity." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "What is the noun form of ‘brave’?", options: ["bravery", "bravely", "braveness", "braved"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "What is the noun form of ‘wise’?", options: ["wiseness", "wisdom", "wisely", "wiser"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "What is the noun form of ‘long’?", options: ["longness", "longer", "length", "longing"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "What is the noun form of ‘anxious’?", options: ["anxiously", "anxioused", "anxiouser", "anxiety"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Choose the correct option: ‘___ should be helped by the government.’", options: ["The poor", "The poors", "Poors", "A poor"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "What is the noun form of ‘proud’?", options: ["proudly", "pride", "prouder", "prouding"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "A large fishing boat that drags a net behind it is a", options: ["canoe", "ferry", "trawler", "raft"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Young fish raised in fish ponds are called", options: ["tadpoles", "calves", "cubs", "fingerlings"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Food put on a hook to attract fish is called", options: ["bait", "catch", "scale", "fin"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "The organs a fish uses to breathe are its", options: ["fins", "gills", "scales", "lungs"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "A descriptive essay mainly appeals to", options: ["the order of events", "an argument", "the senses", "a request"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "What is the noun form of ‘generous’?", options: ["generously", "generouser", "generousity", "generosity"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "What is the noun form of ‘deep’?", options: ["depth", "deeply", "deepen", "deeper"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "Which sentence is correct?", options: ["The blinds needs special schools.", "The blind need special schools.", "Blinds need special schools.", "A blinds need special schools."], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Give the noun form of each adjective: kind, happy, free, honest, strong, wide, true, able, poor, silent.", answer: "kindness, happiness, freedom, honesty, strength, width, truth, ability, poverty, silence." },
    { number: 16, kind: "Theory", prompt: "Rewrite each sentence using the noun form of the adjective in capitals: (a) She was very KIND, which surprised us. (b) The river is very DEEP, which frightens the children. (c) He was ANXIOUS about the result, and it showed on his face.", answer: "(a) Her kindness surprised us. (b) The depth of the river frightens the children. (c) His anxiety about the result showed on his face." },
    { number: 17, kind: "Theory", prompt: "Explain the meaning of five words connected with fishing.", answer: "Sample answers: trawler: a large boat that drags a net to catch fish; bait: food put on a hook to attract fish; catch: the fish caught on a trip; fingerlings: young fish raised in ponds; fishmonger: a person who sells fish; aquaculture: fish farming; gills: the organs a fish breathes with." },
    { number: 18, kind: "Theory", prompt: "Write an outline for a descriptive essay on ‘A petrol station during fuel scarcity’ and an opening paragraph that appeals to at least two senses.", answer: "Outline: Introduction: the time and the overall scene. Body 1: the long queues of vehicles and people with jerrycans (sight). Body 2: the noise of horns, arguments and engines (sound). Body 3: the smells of petrol fumes and roasting corn (smell), and the heat and dust (touch). Body 4: the people: attendants, tired drivers and black-market sellers. Conclusion: my feelings about the scene. Opening (sample): ‘By six in the morning, the queue at the filling station already stretched beyond the bend, a long, tired snake of cars, buses and motorcycles. Horns blared, tempers flared, and the sharp smell of petrol hung over everything like a cloud.’" },
    { number: 19, kind: "Theory", prompt: "State four things a speaker should do to give a good descriptive oral composition based on a picture.", answer: "(1) Begin with an overall impression of the scene. (2) Describe the details in a clear order, such as front to back or left to right. (3) Use the senses and precise adjectives. (4) Use the present tense for the picture, speak clearly and end with how the scene makes you feel." },
    { number: 20, kind: "Theory", prompt: "Explain how ‘the’ + adjective can be used as a noun, giving three examples in sentences.", answer: "‘The’ + adjective names a whole group of people who share that quality. It takes a plural verb and never adds -s. Examples: ‘The rich should pay fair taxes.’ ‘The elderly deserve our respect.’ ‘The injured were taken to hospital.’" },
  ] as PracticeQuestion[],
};
