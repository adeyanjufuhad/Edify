import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondLiteratureInEnglishWeek2: Lesson = {
  id: "ss1-second-literature-in-english-week-2",
  week: "Week 02",
  title: "Drama: features and terms (Part 2)",
  subtitle: "Explain the protagonist, antagonist, conflict, climax, tragic hero, tragic flaw, characterisation, prologue, epilogue and diction.",
  source: "Written by Edify for the SS1 Second Term Literature in English scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Identify the protagonist and the antagonist in a play, and explain how they relate to each other.",
    "Explain conflict and climax, and say where the climax usually falls in the action.",
    "Explain the terms tragic hero and tragic flaw, using a simple example.",
    "Describe the two main ways a dramatist presents a character, which are direct and indirect characterisation.",
    "Explain the purpose of a prologue, an epilogue and the dramatist’s diction.",
  ],
  sections: [
    {
      heading: "1. Protagonist and antagonist",
      paragraphs: [
        "The protagonist is the main character of a play, the one whose choices and fortunes the action follows most closely. The antagonist is the character or force that opposes the protagonist. The antagonist does not have to be a villain. It may be a rival, a society, an institution or even a part of the protagonist’s own nature.",
        "Example: in a play about a young teacher who refuses to take a bribe, the teacher is the protagonist. The headmaster who pressures her to accept the money is the antagonist. The clash between them drives the play forward.",
      ],
    },
    {
      heading: "2. Conflict and climax",
      paragraphs: [
        "Conflict is the struggle between opposing forces. A play needs conflict to hold the audience. The conflict may be between two characters, between a character and society, or inside one character who must choose between two things he or she wants.",
        "The climax is the point of highest tension in the action, usually the moment when the conflict must be resolved one way or the other. After the climax, the action moves towards its ending. Students often confuse the climax with the end of the play. The climax is the turning point, and the ending comes after it.",
      ],
      points: [
        "Conflict: the struggle between opposing forces.",
        "Climax: the turning point of highest tension.",
      ],
    },
    {
      heading: "3. Tragic hero and tragic flaw",
      paragraphs: [
        "A tragic hero is a central character, usually a person of some standing or goodness, whose fortunes fall because of his or her own action. The tragic flaw is the weakness, error or fault in the character that brings about the fall. It may be pride, greed, jealousy or a failure of judgement.",
        "Example: a village chief who is proud of his power may refuse to listen to a warning. His refusal, which comes from his pride, leads to his downfall. In this example, the pride is the tragic flaw. Note that the tragic hero is not simply unlucky. The fall follows from something in the hero’s own character.",
      ],
    },
    {
      heading: "4. Characterisation",
      paragraphs: [
        "Characterisation is the way a dramatist presents a character. Direct characterisation is when the writer or another character states what the character is like. Indirect characterisation is when the audience learns about the character from what he or she says, what he or she does, how others react, and how he or she dresses or behaves.",
        "In a play there is no narrator to describe the characters, so the dramatist relies on indirect methods. An audience learns that a character is greedy by watching him take the largest share of the food, or by hearing him count the money in the dark. The skilful reader notices both the words and the actions.",
      ],
    },
    {
      heading: "5. Prologue and epilogue",
      paragraphs: [
        "The prologue is an introduction placed at the beginning of a play. It may give background information, set the mood, or introduce the situation before the main action starts. The epilogue is a closing speech or section placed at the end of the play. It may comment on the action, sum up its meaning, or speak directly to the audience.",
        "Not every play has a prologue or an epilogue. When a play has one, the reader should ask what it adds. A prologue often prepares the audience for what is to come, and an epilogue often leaves the audience with a final thought.",
      ],
    },
    {
      heading: "6. Diction",
      paragraphs: [
        "Diction is the choice of words and the style of speech a writer uses. A dramatist uses diction to show the social background, education and mood of a character. A character who speaks in formal English, with long words, creates a different impression from one who speaks in simple, direct words or in pidgin.",
        "When you comment on diction, do not stop at saying that the words are ‘good’. Show what the words reveal. For example, a character who uses many polite phrases when speaking to a superior, but harsh words when speaking to a servant, reveals a concern with status.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The antagonist is the force that opposes the protagonist, and it need not be a villain.",
    "The climax is the turning point of highest tension, and the ending comes after it.",
    "A tragic flaw is a fault in the character, and the tragic hero falls because of it.",
    "Indirect characterisation shows a character through speech, action and the reactions of others.",
    "A prologue introduces the play and an epilogue closes it; neither is compulsory.",
    "Diction is the writer’s choice of words, and it reveals a character’s background and attitude.",
  ],
  summary:
    "The protagonist is the main character and the antagonist opposes him or her. Conflict is the struggle between opposing forces, and the climax is the turning point of highest tension. A tragic hero falls because of a tragic flaw in his or her character. Dramatists present characters directly or indirectly, and a prologue or epilogue frames the action. Diction is the choice of words that reveals the character and the writer’s purpose.",
  quick: {
    intro: "Week 2 revision sheet. The characters, the tension and the framing of a play.",
    blocks: [
      {
        heading: "1. Characters",
        points: [
          "Protagonist: the main character.",
          "Antagonist: the character or force that opposes the protagonist.",
          "Tragic hero: a central character whose fall comes from a flaw in his or her own nature.",
        ],
        warning: "The antagonist is not always a villain. A tragic flaw is a fault inside the character, not bad luck.",
      },
      {
        heading: "2. Tension",
        points: [
          "Conflict: the struggle between opposing forces.",
          "Climax: the turning point of highest tension.",
        ],
      },
      {
        heading: "3. Presentation",
        points: [
          "Characterisation: direct (stated) or indirect (shown through speech, action and reactions).",
          "Prologue: an opening introduction. Epilogue: a closing section.",
          "Diction: the choice of words and style.",
        ],
      },
    ],
    likely: [
      { question: "Who is the protagonist?", answer: "The main character of the play, whose fortunes the action follows most closely." },
      { question: "What is an antagonist?", answer: "The character or force that opposes the protagonist." },
      { question: "What is the climax of a play?", answer: "The point of highest tension, which is the turning point of the action." },
      { question: "What is a tragic flaw?", answer: "A weakness or fault in a character that brings about the character’s fall." },
      { question: "What is indirect characterisation?", answer: "Showing a character through what he or she says and does, and through the reactions of others." },
      { question: "What is diction?", answer: "The choice of words and style of speech used by a writer." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The main character of a play, whose fortunes the action follows most closely, is the", options: ["antagonist", "protagonist", "narrator", "chorus of townspeople"], answer: "B", explanation: "The protagonist is the main character. The antagonist opposes him or her." },
    { number: 2, kind: "Objective", prompt: "The character or force that opposes the protagonist is the", options: ["diction", "protagonist", "epilogue", "antagonist"], answer: "D", explanation: "The antagonist opposes the protagonist. The protagonist is the main character, the epilogue is a closing section and diction is word choice." },
    { number: 3, kind: "Objective", prompt: "The struggle between opposing forces in a play is called", options: ["prologue", "conflict", "characterisation", "diction"], answer: "B", explanation: "Conflict is the struggle between opposing forces. A prologue is an introduction, characterisation is the presentation of characters and diction is word choice." },
    { number: 4, kind: "Objective", prompt: "The point of highest tension in the action of a play is the", options: ["prologue", "epilogue", "climax", "cast list"], answer: "C", explanation: "The climax is the turning point of highest tension. The epilogue comes at the end, the prologue at the beginning and the cast list names the characters." },
    { number: 5, kind: "Objective", prompt: "A central character whose fall results from a weakness in his or her own nature is called a", options: ["tragic hero", "narrator", "chorus", "stage manager"], answer: "A", explanation: "A tragic hero falls because of a fault in his or her own character, which is the tragic flaw." },
    { number: 6, kind: "Objective", prompt: "The fault in a character that brings about his or her downfall is the", options: ["climax", "tragic flaw", "setting", "dialogue"], answer: "B", explanation: "The tragic flaw is the weakness that leads the tragic hero to fall." },
    { number: 7, kind: "Objective", prompt: "When a character is shown through what he or she does and how others react to him or her, the dramatist is using", options: ["direct characterisation", "an epilogue", "a prologue", "indirect characterisation"], answer: "D", explanation: "Indirect characterisation shows a character through action, speech and reactions, rather than by stating what the character is like." },
    { number: 8, kind: "Objective", prompt: "When the writer or another character states plainly what a character is like, the method used is", options: ["direct characterisation", "indirect characterisation", "a soliloquy", "an aside"], answer: "A", explanation: "Direct characterisation states the character’s qualities openly." },
    { number: 9, kind: "Objective", prompt: "The introduction placed at the beginning of a play is the", options: ["climax", "epilogue", "prologue", "flashback"], answer: "C", explanation: "A prologue comes at the start, an epilogue comes at the end, the climax is the turning point and a flashback goes back in time." },
    { number: 10, kind: "Objective", prompt: "The closing section of a play, which may sum up its meaning, is the", options: ["prologue", "epilogue", "protagonist", "antagonist"], answer: "B", explanation: "An epilogue comes at the end of the play. A prologue comes at the start, and the protagonist and antagonist are characters." },
    { number: 11, kind: "Objective", prompt: "The writer’s choice of words and style of speech is called", options: ["characterisation", "conflict", "suspense", "diction"], answer: "D", explanation: "Diction is the choice of words and style. Conflict is a struggle, suspense is uncertainty and characterisation is the presentation of characters." },
    { number: 12, kind: "Objective", prompt: "A dramatist shows that a chief is greedy by having him take the largest share of the food at a feast. This is an example of", options: ["direct characterisation", "indirect characterisation", "a prologue", "a cast list"], answer: "B", explanation: "The greed is shown through the character’s action, not stated, so it is indirect characterisation." },
    { number: 13, kind: "Objective", prompt: "In a play about a village chief who refuses to listen to a warning, his pride is best described as the", options: ["tragic flaw", "epilogue", "prologue", "cast list"], answer: "A", explanation: "Pride is the fault in the chief’s character that brings about his fall, so it is the tragic flaw." },
    { number: 14, kind: "Objective", prompt: "A tragic hero’s fall is caused mainly by", options: ["bad luck alone, with no link to his choices", "the stage lighting that the audience dislikes", "the people who sit in the front row of the hall", "a flaw in his or her own character"], answer: "D", explanation: "The fall follows from the tragic flaw in the hero’s own nature, so it is not simply luck or outside influence." },
    { number: 15, kind: "Objective", prompt: "Which example best shows diction that reveals a character’s social status?", options: ["a stage direction saying ‘(she sits down slowly)’", "a cast list naming six characters in order", "a servant calling a minister ‘Your Excellency’", "a short pause between two acts of the play"], answer: "C", explanation: "The formal title chosen by the servant shows deference, which reveals status through diction. The other options are not about the choice of words." },
    { number: 16, kind: "Theory", prompt: "Explain the difference between the protagonist and the antagonist, and give an example of each in a play you know.", answer: "The protagonist is the main character whose fortunes the action follows, and the antagonist is the character or force that opposes him or her. An example from a play about a teacher who refuses a bribe is that the teacher is the protagonist and the headmaster who pressures her is the antagonist. Students may choose any play, provided the roles are clear." },
    { number: 17, kind: "Theory", prompt: "Explain the difference between the climax and the ending of a play.", answer: "The climax is the point of highest tension and the turning point of the action, where the conflict must be resolved one way or the other. The ending comes after the climax and shows the outcome and the state of the characters. The climax is the moment of decision, and the ending is what follows from it." },
    { number: 18, kind: "Theory", prompt: "Explain what makes a character a tragic hero, using the idea of a tragic flaw.", answer: "A tragic hero is a central character, usually of some standing or goodness, whose fortunes fall. The fall is caused by a tragic flaw, a weakness or fault in the character, such as pride or greed. The hero is not simply unlucky, because the fall follows from something in the hero’s own character." },
    { number: 19, kind: "Theory", prompt: "Explain the difference between direct and indirect characterisation, and say why indirect methods are important in a play.", answer: "Direct characterisation is when the writer or another character states what a character is like. Indirect characterisation shows the character through speech, action and the reactions of others. Indirect methods are important in a play because a play has no narrator who can describe the characters, so the audience must learn about them from what is shown and said." },
    { number: 20, kind: "Theory", prompt: "Explain how a writer’s diction can reveal a character’s attitude, with a short example.", answer: "Diction reveals attitude through the choice of words. A character who uses polite phrases to a superior but harsh words to a servant reveals concern with social status. The reader should explain what the words show, not simply say that the words are good." },
  ] as PracticeQuestion[],
};
