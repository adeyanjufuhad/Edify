import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const eng2Week3: Lesson = {
  id: "ss1-second-english-week-3",
  week: "Week 03",
  title: "Islamic religion words; syllabic /l/; tenses in use",
  subtitle: "Learn the vocabulary of Islam, hear and say the syllabic /l/, choose the right tense from the time words in a sentence, and write the body of an informal letter.",
  source: "Written by Edify for the SS1 Second Term English Studies scheme of work. The passages, explanations and practice questions are original.",
  objectives: [
    "Use words associated with the Islamic religion correctly.",
    "Pronounce and identify words that end in a syllabic /l/.",
    "Choose the correct tense from time words such as since, for, already, yet and by the time.",
    "Develop the body paragraphs of an informal letter.",
  ],
  sections: [
    {
      heading: "1. Vocabulary: the Islamic religion",
      paragraphs: [
        "Muslims worship one God, Allah, and follow the teachings of the Prophet Muhammad. The holy book is the Qur’an. The Hadith are the recorded sayings of the Prophet, and the Sunnah is his way of life, which Muslims try to copy. Muslims worship in a mosque; the tower of a mosque is the minaret, from which the muezzin gives the call to prayer. The imam leads the prayers. Jumu’ah is the Friday congregational prayer.",
        "The Five Pillars of Islam are: Shahada (the declaration of faith), Salat (the five daily prayers), Zakat (giving a fixed share of one’s wealth to the poor), Sawm (fasting during the month of Ramadan) and Hajj (the pilgrimage to Mecca, where the Kaaba stands). Before prayer, Muslims perform ablution (wudu), washing parts of the body. Eid-el-Fitr marks the end of the Ramadan fast; Eid-el-Kabir is the festival of sacrifice. In Nigeria, a man who has performed the Hajj is often called Alhaji and a woman Alhaja.",
      ],
    },
    {
      heading: "2. Spoken English: the syllabic /l/",
      paragraphs: [
        "A syllabic consonant forms a syllable on its own, with no vowel sound. The syllabic /l/ is common at the end of words spelt -le, -el or -al after a consonant, especially /t/ and /d/: bottle /ˈbɒtl̩/, little /ˈlɪtl̩/, middle /ˈmɪdl̩/, table /ˈteɪbl̩/, people /ˈpiːpl̩/, apple /ˈæpl̩/, tunnel /ˈtʌnl̩/, pedal /ˈpedl̩/. In castle /ˈkɑːsl̩/ and whistle /ˈwɪsl̩/ the t is silent, and the /l/ still forms the syllable.",
        "Do not add a vowel before the /l/: say /ˈbɒtl̩/, not ‘bot-tu’ or ‘bot-ul’ with a full vowel. Words such as smile, mile and feel end in an ordinary /l/ after a vowel, so their /l/ is not syllabic.",
      ],
      points: ["bottle, little, middle, table, people", "castle, whistle (silent t)", "Not syllabic: smile, feel, mile"],
    },
    {
      heading: "3. Grammar: tenses in use",
      paragraphs: [
        "Time words often decide the tense. Use the present perfect with since (a point in time), for (a period up to now), already, yet, just and ever: ‘I have lived here since 2020.’ ‘She has not finished yet.’ Use the simple past with a finished time: yesterday, last week, in 2019, ago: ‘He travelled two days ago.’",
        "Use the past perfect for the earlier of two past actions, often with by the time, before or after: ‘By the time the imam arrived, the people had gathered.’ Use the past continuous for a longer action interrupted by a shorter one with when or while: ‘While we were praying, the light went off.’ Keep the tense steady in a passage unless the time really changes; a sudden switch from past to present is a common error.",
      ],
      points: ["since/for/already/yet → have done", "yesterday/ago/last week → did", "by the time → had done", "while → was doing"],
    },
    {
      heading: "4. Writing: the body of an informal letter",
      paragraphs: [
        "The body carries the message. Give each main point its own paragraph and open it with a clear topic sentence. Support it with details, as you learnt in Week 1. Write in a friendly, natural voice, but in correct English: no text-message spelling such as ‘u’ or ‘gr8’.",
        "Sample body paragraph to a cousin: ‘Ramadan here was special this year. Every evening, our neighbours sent food across the fence when it was time to break the fast, and on Eid-el-Fitr my friend Musa invited me to his family’s celebration. I had never eaten so much ram meat in one day!’ The topic sentence comes first, and the details make the point vivid.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The muezzin calls Muslims to prayer; the imam leads the prayer. Examiners swap them.",
    "Zakat is almsgiving; Sawm is fasting; Hajj is the pilgrimage to Mecca.",
    "The Hadith are the Prophet’s recorded sayings; the Qur’an is the holy book.",
    "Since takes a point in time (since Monday); for takes a period (for three days).",
    "Do not use the present perfect with a finished time: ‘I have seen him yesterday’ is wrong; say ‘I saw him yesterday’.",
    "Little, bottle and table end in a syllabic /l/, with no vowel sound before it.",
  ],
  summary:
    "Islamic vocabulary includes the Qur’an, Hadith, Sunnah, mosque, minaret, muezzin, imam, ablution and the Five Pillars: Shahada, Salat, Zakat, Sawm and Hajj, as well as Ramadan, Eid-el-Fitr and Eid-el-Kabir. The syllabic /l/ forms a syllable without a vowel, as in bottle, little, table and castle. Time words guide tense choice: since, for, already and yet take the present perfect, finished times take the simple past, by the time takes the past perfect, and while often takes the past continuous. The body of an informal letter has one paragraph per point, each with a topic sentence and supporting details.",
  quick: {
    intro: "Week 3 revision sheet. Islam words, the syllabic /l/ and tense signals.",
    blocks: [
      {
        heading: "1. Islamic words",
        points: ["Qur’an, Hadith, Sunnah; mosque, minaret.", "muezzin (calls) vs imam (leads).", "Five Pillars: Shahada, Salat, Zakat, Sawm, Hajj."],
      },
      {
        heading: "2. Syllabic /l/",
        points: ["bottle, little, middle, table, people.", "No vowel before the /l/."],
        warning: "smile, feel, mile: ordinary /l/.",
      },
      {
        heading: "3. Tense signals",
        points: ["since/for/already/yet → present perfect.", "yesterday/ago → simple past.", "by the time → past perfect; while → past continuous."],
        memory: "A finished time never takes ‘have’.",
      },
      {
        heading: "4. Letter body",
        points: ["One point per paragraph.", "Topic sentence first, details after.", "Friendly but correct English."],
      },
    ],
    likely: [
      { question: "Who calls Muslims to prayer?", answer: "The muezzin." },
      { question: "Name the Five Pillars of Islam.", answer: "Shahada, Salat, Zakat, Sawm and Hajj." },
      { question: "What is Zakat?", answer: "Giving a fixed share of one’s wealth to the poor (almsgiving)." },
      { question: "Which festival marks the end of Ramadan?", answer: "Eid-el-Fitr." },
      { question: "Give three words that end in a syllabic /l/.", answer: "bottle, little, table (also middle, people, castle)." },
      { question: "Fill in: ‘I ___ (live) here since 2020.’", answer: "have lived." },
      { question: "Correct: ‘I have seen him yesterday.’", answer: "‘I saw him yesterday.’" },
      { question: "Fill in: ‘By the time we arrived, the prayer ___ (end).’", answer: "had ended." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The holy book of Islam is the", options: ["Qur’an", "Hadith", "Sunnah", "Kaaba"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The person who gives the call to prayer from the minaret is the", options: ["imam", "muezzin", "alhaji", "pilgrim"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "The pilgrimage to Mecca, one of the Five Pillars of Islam, is the", options: ["Zakat", "Salat", "Hajj", "Sawm"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "The washing of parts of the body before Muslim prayer is called", options: ["baptism", "libation", "sacrifice", "ablution"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Which of these words ends in a syllabic /l/?", options: ["bottle", "smile", "feel", "mile"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Which of these words does NOT end in a syllabic /l/?", options: ["little", "while", "middle", "table"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Choose the correct option: ‘I ___ in this town since 2020.’", options: ["live", "lived", "have lived", "am living"], answer: "C" },
    { number: 8, kind: "Objective", prompt: "Choose the correct option: ‘He ___ to Kano two days ago.’", options: ["has travelled", "had travelled", "travels", "travelled"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Choose the correct option: ‘By the time the imam arrived, the people ___.’", options: ["had gathered", "have gathered", "gather", "are gathering"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Choose the correct option: ‘While we ___, the light went off.’", options: ["pray", "were praying", "have prayed", "will pray"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "The recorded sayings of the Prophet Muhammad are called the", options: ["Qur’an", "Shahada", "Hadith", "minaret"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "The festival that marks the end of the Ramadan fast is", options: ["Eid-el-Kabir", "Easter", "Hajj", "Eid-el-Fitr"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Choose the correct option: ‘She has not finished her work ___.’", options: ["yet", "ago", "yesterday", "last week"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "In the body of an informal letter, each paragraph should", options: ["repeat the address", "deal with one main point", "end with ‘Yours faithfully’", "use text-message spelling"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Name the Five Pillars of Islam and explain each one briefly.", answer: "Shahada: the declaration of faith. Salat: the five daily prayers. Zakat: giving a fixed share of one’s wealth to the poor. Sawm: fasting during the month of Ramadan. Hajj: the pilgrimage to Mecca, for those who are able." },
    { number: 16, kind: "Theory", prompt: "Explain the difference between (a) an imam and a muezzin, (b) the Qur’an and the Hadith, (c) a mosque and a minaret.", answer: "(a) The imam leads the prayers; the muezzin gives the call to prayer. (b) The Qur’an is the holy book of Islam; the Hadith are the recorded sayings of the Prophet. (c) A mosque is the building where Muslims worship; a minaret is the tower of a mosque." },
    { number: 17, kind: "Theory", prompt: "What is a syllabic /l/? Give five words that contain it.", answer: "A syllabic /l/ forms a syllable on its own without a vowel sound, usually at the end of words spelt -le, -el or -al after a consonant. Examples: bottle, little, middle, table, people (also castle, tunnel, apple, pedal)." },
    { number: 18, kind: "Theory", prompt: "Fill each gap with the correct form of the verb in brackets: (a) We ___ (know) each other for ten years. (b) The bus ___ (leave) before I got to the park. (c) I ___ (see) Musa last Friday at the mosque. (d) While she ___ (cook), the gas ran out.", answer: "(a) have known, (b) had left, (c) saw, (d) was cooking." },
    { number: 19, kind: "Theory", prompt: "Correct the tense errors: ‘I have met him last week. We are friends since 2021. When I reached the station, the train already left.’", answer: "‘I met him last week. We have been friends since 2021. When I reached the station, the train had already left.’" },
    { number: 20, kind: "Theory", prompt: "Write two body paragraphs of an informal letter to a cousin describing how a religious festival was celebrated in your area.", answer: "Sample: ‘Eid-el-Kabir was colourful this year. Early in the morning, families in their best clothes walked to the praying ground, and after the prayer the rams were slaughtered and the meat shared with neighbours and the poor. / In the afternoon our street was full of visitors. Children went from house to house greeting the elders, and my mother cooked enough jollof rice to feed the whole compound.’ Each paragraph has one main point, a topic sentence and supporting details." },
  ] as PracticeQuestion[],
};
