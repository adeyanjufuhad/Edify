import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const eng2Week7: Lesson = {
  id: "ss1-second-english-week-7",
  week: "Week 07",
  title: "Advertising words; three-syllable stress; the semi-formal letter",
  subtitle: "Learn the vocabulary of advertising, place stress correctly on three-syllable words, and write a semi-formal letter to someone you respect.",
  source: "Written by Edify for the SS1 Second Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Use words associated with advertising correctly.",
    "Place stress correctly on three-syllable words.",
    "Set out a semi-formal letter with the correct address, salutation and subscript.",
    "Write in a polite, respectful tone suitable for a semi-formal letter.",
  ],
  sections: [
    {
      heading: "1. Vocabulary: advertising",
      paragraphs: [
        "An advertisement (advert) is a public notice that promotes a product, service or event. An advertiser pays for it, and the consumer is the person who buys and uses the product. The target audience is the group of people the advert is meant for. A brand is the name of a company’s product, and a logo is its symbol. A slogan is a short, catchy phrase, such as ‘Clean teeth, bright smile’, and a jingle is a short, catchy song used in radio or television adverts. A commercial is an advert on radio or television.",
        "Adverts appear on billboards (large outdoor boards), in newspapers and magazines, on handbills or flyers (printed sheets given out by hand), on posters, and on social media. A campaign is a planned series of adverts. A sponsor pays for an event in return for publicity, and a celebrity may endorse a product (say publicly that it is good). A testimonial is a statement from a satisfied customer. Publicity is public attention; a promo is a special offer.",
      ],
      points: ["slogan: catchy phrase; jingle: catchy song", "billboard, handbill/flyer, poster, commercial", "brand, logo, target audience, consumer", "sponsor, endorse, testimonial, campaign"],
    },
    {
      heading: "2. Spoken English: stress on three-syllable words",
      paragraphs: [
        "Three-syllable words may be stressed on the first, second or third syllable, so learn each one. First syllable: BEAUtiful, CApital, FAmily, POsitive, HOSpital, ENergy, ADvertise. Second syllable: toMAto, baNAna, poTAto, comPUter, imPORtant, deCIsion, deVElop. Third syllable: enterTAIN, introDUCE, underSTAND, afterNOON, engiNEER, refuGEE, JapaNESE.",
        "Two helpful patterns: words ending in -tion, -sion and -ic are usually stressed on the syllable just before the ending (deCIsion, poLLUtion, faNAtic, eLECtric; POLitics and ARabic are exceptions); words ending in -eer, -ee and -ese are usually stressed on that ending (engiNEER, refuGEE, JapaNESE).",
      ],
      points: ["1st: BEAUtiful, CApital, FAmily", "2nd: toMAto, comPUter, deCIsion", "3rd: enterTAIN, afterNOON, engiNEER"],
    },
    {
      heading: "3. Writing: the semi-formal letter",
      paragraphs: [
        "A semi-formal letter is written to someone you know but must address with respect: a teacher, your principal on a personal matter, a family friend, a neighbour, your pastor or imam, or a friend’s parent. It sits between the informal and the formal letter.",
        "Its parts: (1) the writer’s address and the date in the top right-hand corner; (2) no recipient’s address; (3) a respectful salutation with a title and surname: ‘Dear Mr Okoro,’ ‘Dear Mrs Bello,’ ‘Dear Dr Ahmed,’; (4) an optional title in capital letters, if your teacher asks for one; (5) an opening paragraph with polite greetings and the reason for writing; (6) the body; (7) a polite closing; (8) the subscript ‘Yours sincerely,’ followed by your full name: ‘Ada Okafor’.",
        "The tone is polite and respectful but warm. Avoid slang, contractions and over-familiar jokes. Sample opening: ‘Dear Mrs Bello, I hope you and your family are well. I am writing to thank you for the encouragement you gave me before the debate competition last week.’",
      ],
      points: ["Address + date: top right", "‘Dear Mr Okoro,’", "‘Yours sincerely,’ + full name", "Polite, no slang or contractions"],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A slogan is a phrase; a jingle is a song.",
    "A billboard stands outdoors; a handbill is given out by hand.",
    "To endorse a product is to say publicly that it is good.",
    "Semi-formal subscript: ‘Yours sincerely,’ + your full name. Informal uses first name only.",
    "Never begin a semi-formal letter with a first name only: write ‘Dear Mr Okoro,’ not ‘Dear Emeka,’.",
    "Banana, tomato and potato are stressed on the second syllable; engineer and afternoon on the third.",
  ],
  summary:
    "Advertising vocabulary includes advertisement, advertiser, consumer, target audience, brand, logo, slogan, jingle, commercial, billboard, handbill, campaign, sponsor, endorse and testimonial. Three-syllable words may be stressed on any syllable: BEAUtiful and CApital on the first, toMAto and comPUter on the second, enterTAIN and engiNEER on the third; words ending in -tion and -sion stress the syllable before. A semi-formal letter to someone you respect has the writer’s address and date at top right, a salutation with title and surname, a polite tone without slang or contractions, and the subscript ‘Yours sincerely’ with the full name.",
  quick: {
    intro: "Week 7 revision sheet. Advertising, three-syllable stress and the semi-formal letter.",
    blocks: [
      {
        heading: "1. Advertising",
        points: ["slogan (phrase), jingle (song), logo (symbol).", "billboard, handbill, commercial, campaign.", "sponsor, endorse, testimonial, target audience."],
      },
      {
        heading: "2. Three-syllable stress",
        points: ["1st: BEAUtiful, FAmily.", "2nd: toMAto, comPUter, deCIsion.", "3rd: enterTAIN, engiNEER, afterNOON."],
        memory: "-tion/-sion: stress the syllable before.",
      },
      {
        heading: "3. Semi-formal letter",
        points: ["Address + date top right.", "‘Dear Mrs Bello,’.", "‘Yours sincerely, Ada Okafor’."],
        warning: "No slang, no contractions, no first-name greeting.",
      },
    ],
    likely: [
      { question: "What is a slogan?", answer: "A short, catchy phrase used in advertising." },
      { question: "What is a jingle?", answer: "A short, catchy song used in radio or television adverts." },
      { question: "What does it mean to endorse a product?", answer: "To say publicly that it is good." },
      { question: "Mark the stress: computer, afternoon, beautiful.", answer: "comPUter, afterNOON, BEAUtiful." },
      { question: "Write a suitable salutation for a semi-formal letter to your teacher.", answer: "‘Dear Mrs Bello,’ (title and surname)." },
      { question: "Write a suitable subscript for a semi-formal letter.", answer: "‘Yours sincerely,’ followed by your full name." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A short, catchy phrase used to advertise a product is a", options: ["slogan", "jingle", "logo", "billboard"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "A short, catchy song used in a radio advert is a", options: ["slogan", "jingle", "handbill", "testimonial"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "A large outdoor board on which adverts are displayed is a", options: ["handbill", "flyer", "billboard", "brochure"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "When a famous footballer says publicly that a drink is good, he is said to", options: ["sponsor the drink", "consume the drink", "advertise the drink’s logo", "endorse the drink"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "The group of people an advertisement is meant for is the", options: ["target audience", "advertiser", "sponsor", "brand"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Which word is stressed on the second syllable?", options: ["beautiful", "banana", "family", "capital"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Which word is stressed on the third syllable?", options: ["computer", "tomato", "afternoon", "hospital"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Which word is stressed on the first syllable?", options: ["engineer", "decision", "entertain", "positive"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "A semi-formal letter is suitable for writing to", options: ["your teacher", "your best friend", "a company’s manager about a job", "your younger brother"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Which salutation suits a semi-formal letter to a family friend?", options: ["Dear Sir,", "Dear Mr Okoro,", "Dear Emeka,", "Hi Okoro,"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Which subscript suits a semi-formal letter?", options: ["Your friend, Ada", "Yours faithfully, A. Okafor", "Yours sincerely, Ada Okafor", "Cheers, Ada"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Which of these should be avoided in a semi-formal letter?", options: ["a polite greeting", "the writer’s address", "the date", "slang and contractions"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "A company that pays for a football tournament in return for publicity is its", options: ["sponsor", "consumer", "referee", "audience"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "A statement from a satisfied customer praising a product is a", options: ["jingle", "testimonial", "logo", "campaign"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Explain the meaning of six words associated with advertising.", answer: "Sample answers: slogan: a short catchy phrase; jingle: a short catchy song; billboard: a large outdoor board for adverts; brand: the name of a company’s product; logo: a company’s symbol; target audience: the people an advert is meant for; sponsor: one who pays for an event for publicity; endorse: to say publicly that a product is good; testimonial: a statement from a satisfied customer." },
    { number: 16, kind: "Theory", prompt: "Write two three-syllable words stressed on each of the first, second and third syllables, marking the stress.", answer: "Sample answers: first: BEAUtiful, FAmily; second: toMAto, comPUter; third: enterTAIN, engiNEER (also afterNOON, refuGEE)." },
    { number: 17, kind: "Theory", prompt: "State five differences between an informal and a semi-formal letter.", answer: "(1) Informal is to a friend or relative; semi-formal to someone you respect, e.g. a teacher. (2) Informal salutation uses a first name (‘Dear Tolu,’); semi-formal uses title and surname (‘Dear Mr Okoro,’). (3) Informal subscript ends with the first name; semi-formal with the full name. (4) Informal allows contractions and a relaxed tone; semi-formal is polite and avoids contractions. (5) A semi-formal letter may carry a title; an informal letter does not." },
    { number: 18, kind: "Theory", prompt: "Write the address, date, salutation and opening paragraph of a semi-formal letter to your former teacher, thanking her for her help.", answer: "Sample: (top right) 8 Ojo Road, Ikeja, Lagos. 3rd February, 2027. (left) Dear Mrs Bello, I hope you and your family are well. I am writing to thank you for the extra lessons you gave me in my final year, which helped me to pass my entrance examination." },
    { number: 19, kind: "Theory", prompt: "Design a short advertisement for a new brand of school bag. Include a slogan, the target audience and two persuasive words.", answer: "Sample: ‘SMARTPACK school bags: Carry More, Worry Less! Strong, waterproof and stylish, with a padded laptop pocket. Perfect for secondary school students. Available at all bookshops.’ Slogan: Carry More, Worry Less. Target audience: secondary school students (and their parents). Persuasive words: strong, stylish, perfect." },
    { number: 20, kind: "Theory", prompt: "Write the closing paragraph and subscript of a semi-formal letter to a family friend who helped you during your admission.", answer: "Sample: ‘Thank you once again for your kindness and support. Please extend my greetings to Mrs Adeyemi and the children. I hope to visit you during the next holiday. Yours sincerely, Tunde Bakare.’" },
  ] as PracticeQuestion[],
};
