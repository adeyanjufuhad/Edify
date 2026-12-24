import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondLiteratureInEnglishWeek1: Lesson = {
  id: "ss1-second-literature-in-english-week-1",
  week: "Week 01",
  title: "Drama: features and terms (Part 1)",
  subtitle: "Recognise a play on the page, and explain the cast, the playwright, the plot, asides, soliloquies, flashback and suspense.",
  source: "Written by Edify for the SS1 Second Term Literature in English scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain what drama is and why a play is written to be performed.",
    "Identify the features that show a text is a play: the cast list, dialogue, stage directions and the division into acts and scenes.",
    "Distinguish between a playwright and the audience, and explain the word cast.",
    "Explain the difference between an aside and a soliloquy.",
    "Explain how plot, flashback and suspense work in a play.",
  ],
  sections: [
    {
      heading: "1. What drama is",
      paragraphs: [
        "Drama is a story told mainly through action and speech, and it is written to be performed on a stage before an audience. A novel can be read alone at any pace. A play, by contrast, is a script for actors, and its meaning comes alive when people speak the lines and move on the stage.",
        "When you study a play in class, you study the written text. But always keep in mind that the text was written so that it could be acted. Many of the choices a dramatist makes, such as short speeches or a sudden change of place, are there to be seen and heard in performance.",
      ],
    },
    {
      heading: "2. Features of a play on the page",
      paragraphs: [
        "A written play has a few features that you can spot at once. The first is the cast list, which names the characters who appear in the play. The second is dialogue, which is the talk between characters. The third is stage directions, which are notes the writer gives about movement, setting, lighting or the way a character speaks. Stage directions are usually set apart from the dialogue, often in brackets or italics. The fourth is the division into acts and scenes, which breaks the action into larger and smaller parts.",
        "Example: a playscript may open with a list such as ‘Mama Ola, a trader’ and ‘Bayo, her son’. Below that, a stage direction may say that Mama Ola enters the room with a basket. The lines that follow are the dialogue. Learning to read all three parts together helps you picture the play.",
      ],
      points: [
        "Cast list: the characters in the play.",
        "Dialogue: the spoken lines between characters.",
        "Stage directions: the writer’s notes on action, setting and manner.",
        "Acts and scenes: the divisions of the action.",
      ],
    },
    {
      heading: "3. The playwright and the cast",
      paragraphs: [
        "The playwright is the person who writes a play. Another word for the same person is dramatist. The playwright decides the characters, the order of events and the words each character speaks.",
        "The cast is the group of characters in a play, and also the actors who perform them on stage. In a cast list, the writer names each character and sometimes gives a short description, such as ‘a retired teacher’. A reader can use the cast list to keep track of who is who before the action begins.",
      ],
    },
    {
      heading: "4. Plot",
      paragraphs: [
        "The plot is the arrangement of events in a play. It is the playwright’s choice of what happens, in what order, and why. Two plays can contain the same events and still have different plots if the writer arranges them differently. When you describe a plot, say what happens first, what follows, and how the action ends.",
        "Example: in a play about a market woman who loses her stall, the plot might begin with the loss, move through her search for money, and end with a surprising help from a neighbour. Each event must be linked to the one before it.",
      ],
    },
    {
      heading: "5. Aside and soliloquy",
      paragraphs: [
        "An aside is a short remark that a character makes directly to the audience. The other characters on stage are supposed not to hear it. Asides let the audience know what a character really feels or plans, while the rest of the cast pretends not to notice.",
        "A soliloquy is a longer speech in which a character is alone on stage and speaks his or her thoughts aloud. Because no one else is present, the soliloquy shows the inner mind of the speaker. The difference to remember is this: an aside is a short comment, delivered while others are on stage, and a soliloquy is a longer speech made when the character is alone.",
      ],
    },
    {
      heading: "6. Flashback and suspense",
      paragraphs: [
        "A flashback is a scene that goes back in time to show events that happened before the present action. Flashbacks explain why a character behaves as he or she does. A dramatist may use a flashback to show a quarrel that took place years earlier.",
        "Suspense is the feeling of uncertainty about what will happen next. A playwright builds suspense by hiding information, by letting a character walk towards a locked door, or by letting the audience know something that a character does not. The audience waits anxiously, and the wait holds their attention.",
      ],
      points: [
        "Flashback: a scene set in the past.",
        "Suspense: the audience is unsure what will happen next.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A play is written to be performed, so its meaning comes alive on stage.",
    "The cast list names the characters, and a cast is also the actors who perform them.",
    "Stage directions are the writer’s notes on action and setting, and are not spoken by the actors.",
    "An aside is a short comment to the audience; a soliloquy is a longer speech by a character alone on stage.",
    "A flashback shows events from the past, and suspense is the audience’s uncertainty about what comes next.",
    "Playwright and dramatist both mean the person who writes a play.",
  ],
  summary:
    "A play is a story written to be performed, and its features on the page include the cast list, dialogue, stage directions and acts and scenes. The playwright chooses the plot, which is the arrangement of events. Asides are short remarks made to the audience, while soliloquies are longer speeches made by a character alone on stage. Flashbacks show the past, and suspense keeps the audience waiting for what comes next.",
  quick: {
    intro: "Week 1 revision sheet. Recognising a play and the first group of drama terms.",
    blocks: [
      {
        heading: "1. Features of a play",
        points: [
          "Cast list: names the characters.",
          "Dialogue: talk between characters.",
          "Stage directions: notes on action, setting and manner.",
          "Acts and scenes: divisions of the action.",
        ],
      },
      {
        heading: "2. Speeches",
        points: [
          "Aside: a short remark to the audience, not heard by the others on stage.",
          "Soliloquy: a longer speech by a character alone on stage.",
        ],
        warning: "An aside is not the same as a soliloquy. Check whether other characters are present.",
      },
      {
        heading: "3. Time and tension",
        points: [
          "Flashback: a scene that goes back to earlier events.",
          "Suspense: the audience is unsure what will happen next.",
          "Plot: the arrangement of events chosen by the playwright.",
        ],
      },
    ],
    likely: [
      { question: "What is a cast list?", answer: "A list naming the characters in a play." },
      { question: "What is an aside?", answer: "A short remark made by a character directly to the audience, which the other characters on stage are not supposed to hear." },
      { question: "What is a soliloquy?", answer: "A speech in which a character is alone on stage and speaks his or her thoughts aloud." },
      { question: "What is a flashback?", answer: "A scene that goes back in time to show events that happened earlier." },
      { question: "What is suspense?", answer: "The audience’s uncertainty about what will happen next." },
      { question: "What is the plot of a play?", answer: "The arrangement of events in the play, as chosen by the playwright." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The list at the start of a play that names the characters is called the", options: ["prologue", "cast", "diction", "epilogue"], answer: "B", explanation: "The cast list names the characters who appear in the play. A prologue is an introduction, diction is word choice and an epilogue is a closing section." },
    { number: 2, kind: "Objective", prompt: "Which person writes a play?", options: ["the critic", "the stage manager", "the audience", "the playwright"], answer: "D", explanation: "The playwright is the person who writes the play. The critic judges it, the audience watches it and the stage manager runs the performance." },
    { number: 3, kind: "Objective", prompt: "An aside is", options: ["a short remark made to the audience that the other characters on stage are not supposed to hear", "a long speech that a character makes alone on stage, thinking aloud", "a list of the characters in a play, with a short note on each one", "a scene that goes back to events which happened earlier in the story"], answer: "A", explanation: "An aside is a short remark made directly to the audience. The other characters present are supposed not to hear it." },
    { number: 4, kind: "Objective", prompt: "A soliloquy is a speech in which a character", options: ["speaks to the audience in a whisper while others are present", "introduces the play before the action begins", "reads a letter from another character", "is alone on stage and speaks his or her thoughts aloud"], answer: "D", explanation: "A soliloquy is a longer speech made when the character is alone on stage, and it reveals the character’s inner thoughts." },
    { number: 5, kind: "Objective", prompt: "A scene that shows events from earlier in the story is called a", options: ["stage direction", "cast list", "flashback", "soliloquy"], answer: "C", explanation: "A flashback goes back in time. A cast list names characters, a stage direction gives instructions, and a soliloquy is a speech." },
    { number: 6, kind: "Objective", prompt: "Suspense in a play is the feeling that", options: ["the characters are all related", "the audience knows exactly how the play will end", "the audience is unsure what will happen next", "the actors have forgotten their lines"], answer: "C", explanation: "Suspense keeps the audience uncertain about the outcome, so they wait anxiously for what happens next." },
    { number: 7, kind: "Objective", prompt: "The arrangement of events in a play, as chosen by the playwright, is its", options: ["plot", "setting", "diction", "cast"], answer: "A", explanation: "The plot is the arrangement of events. The setting is the place and time, diction is word choice and the cast is the group of characters." },
    { number: 8, kind: "Objective", prompt: "Notes written by the playwright about movement, setting or manner are called", options: ["the spoken lines of the actors", "stage directions", "a list of the characters", "a short remark to the audience"], answer: "B", explanation: "Stage directions are the playwright’s notes. They are not usually spoken aloud by the actors." },
    { number: 9, kind: "Objective", prompt: "The spoken exchanges between characters in a play are known as", options: ["stage directions", "dialogue", "a cast list", "suspense"], answer: "B", explanation: "Dialogue is the talk between characters. Stage directions are notes for the performers, and suspense is an effect on the audience." },
    { number: 10, kind: "Objective", prompt: "The larger divisions of the action in a play are called", options: ["chapters", "stanzas", "acts", "paragraphs"], answer: "C", explanation: "A play is usually divided into acts, and acts can be divided into scenes. Stanzas belong to poems, chapters to novels and paragraphs to prose." },
    { number: 11, kind: "Objective", prompt: "In a typical written play, which of these is usually missing?", options: ["a list that names every character in the cast", "speech that characters make to one another", "notes that tell the actors how to move and speak", "a narrator who describes events between the scenes"], answer: "D", explanation: "Most plays do not have a narrator who tells the story. The story is shown through the characters’ speech and action." },
    { number: 12, kind: "Objective", prompt: "The people who watch a play performed are called the", options: ["audience", "cast", "playwright", "dialogue"], answer: "A", explanation: "The audience watches the performance. The cast performs it, and the playwright writes it." },
    { number: 13, kind: "Objective", prompt: "A play is written mainly", options: ["to be read as a list of facts", "to be sung as a ballad", "to be published as a short story", "to be performed on a stage"], answer: "D", explanation: "A play is a script for performance, and its meaning comes alive when actors speak and move on stage." },
    { number: 14, kind: "Objective", prompt: "A section of an act in a play is called a", options: ["canto", "stanza", "scene", "verse"], answer: "C", explanation: "An act can be divided into scenes. A stanza, canto and verse belong to poetry." },
    { number: 15, kind: "Objective", prompt: "The time and place in which the action of a play takes place is its", options: ["setting", "plot", "aside", "cast"], answer: "A", explanation: "The setting is the time and place of the action. The plot is the arrangement of events, an aside is a remark to the audience and the cast is the group of characters." },
    { number: 16, kind: "Theory", prompt: "Name three features that show a written text is a play and not a short story. Give one example of each.", answer: "Three features are a cast list, dialogue and stage directions. A cast list names the characters, for example ‘Mama Ola, a trader’. Dialogue is the talk between characters, such as one character asking another a question. Stage directions are the writer’s notes, such as ‘(She enters, carrying a basket)’. Acts and scenes are also acceptable as a feature, with an example such as Act One." },
    { number: 17, kind: "Theory", prompt: "Explain the difference between an aside and a soliloquy.", answer: "An aside is a short remark that a character makes directly to the audience, and the other characters on stage are not supposed to hear it. A soliloquy is a longer speech that a character makes when alone on stage, and it shows the character’s thoughts. The aside happens while others are present, and the soliloquy happens when the speaker is alone." },
    { number: 18, kind: "Theory", prompt: "Explain how a flashback helps an audience understand a character’s behaviour in the present.", answer: "A flashback shows an event that happened earlier. When the audience sees that event, it learns the reason for the character’s present behaviour. For example, a flashback to an old quarrel can explain why a character now refuses to speak to a relative." },
    { number: 19, kind: "Theory", prompt: "Explain how a playwright can build suspense in a scene.", answer: "The playwright can build suspense by hiding information from some characters or from the audience, by letting a character move towards danger, or by letting the audience know a fact that a character does not know. The audience then waits anxiously to see what will happen next." },
    { number: 20, kind: "Theory", prompt: "Explain the difference between the story of a play and its plot.", answer: "The story is the set of events in the order in which they happened. The plot is the arrangement of those events chosen by the playwright, which may place some events earlier or later, or show some of them through flashbacks. Two plays with the same events can have different plots." },
  ] as PracticeQuestion[],
};
