import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondEconomicsWeek8: Lesson = {
  id: "ss1-second-economics-week-8",
  week: "Week 08",
  title: "Theories of population: Malthus and the demographic transition",
  subtitle: "Explain Malthus’s theory of population and its checks, the demographic transition theory, and the criticisms of each.",
  source: "Written by Edify for the SS1 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain Malthus’s theory of population using arithmetic and geometric progression.",
    "Distinguish between preventive checks and positive checks.",
    "Describe the stages of the demographic transition theory.",
    "Explain why birth rates tend to fall as a country develops.",
    "State criticisms of Malthus’s theory and of the demographic transition model.",
  ],
  sections: [
    {
      heading: "1. Key terms",
      paragraphs: [
        "A theory of population is an explanation of how population grows and what limits its growth. Two theories are commonly studied: the Malthusian theory, and the demographic transition theory. Both try to link population to food, health, education and the level of development of a country.",
        "An arithmetic progression increases by adding the same amount each time, for example 1, 2, 3, 4, 5. A geometric progression increases by multiplying by the same amount each time, for example doubling: 1, 2, 4, 8, 16.",
      ],
    },
    {
      heading: "2. Malthus’s theory of population",
      paragraphs: [
        "Thomas Malthus, an English clergyman and economist, published his views in 1798 in An Essay on the Principle of Population. He argued that population tends to grow in a geometric progression, doubling over regular periods if there are no limits. He argued that food supply can only grow in an arithmetic progression, because good new land is limited. So population tends to outgrow the food supply.",
      ],
      table: {
        caption: "Malthus’s comparison, using a simple illustration",
        head: ["Period", "Population (doubling)", "Food supply (adding 1 each period)"],
        rows: [
          ["1", "1", "1"],
          ["2", "2", "2"],
          ["3", "4", "3"],
          ["4", "8", "4"],
          ["5", "16", "5"],
        ],
      },
      points: [
        "Population grows geometrically, food arithmetically.",
        "By period 5 the population of 16 cannot be fed from a food supply of 5.",
      ],
    },
    {
      heading: "3. Checks on population",
      paragraphs: [
        "Malthus said that population would be kept in line with food supply by checks. Preventive checks reduce births before they happen. Examples are late marriage, and restraint in marriage and sexual behaviour, which Malthus called moral restraint. Positive checks raise the death rate. Examples are famine, disease, war and natural disasters.",
        "Malthus believed that, without enough moral restraint, positive checks would be the main way population was brought back into line with food. He saw much of the misery of the poor as the result of population growing faster than food.",
      ],
      points: [
        "Preventive checks: late marriage, moral restraint, fewer births.",
        "Positive checks: famine, disease, war, natural disasters.",
      ],
    },
    {
      heading: "4. Criticisms of Malthus",
      paragraphs: [
        "Malthus’s theory has been criticised on several grounds. He underestimated the effect of improvements in farming technology, which have raised food output in many countries. He also did not allow fully for the fall in birth rates that has followed rising incomes and higher education in many countries. In addition, his theory mainly focused on the quantity of food, and paid less attention to how food is shared out.",
      ],
    },
    {
      heading: "5. The demographic transition theory",
      paragraphs: [
        "The demographic transition theory describes how the birth rate and death rate change as a country develops. It is usually shown in stages. At first both rates are high, so the population is roughly stable. Then the death rate falls first, because of better food, sanitation and health care, while the birth rate stays high. This causes rapid population growth. Later, the birth rate falls too, as education, urban living and women’s employment make smaller families more common. Growth slows, and eventually both rates are low.",
      ],
      table: {
        caption: "The stages of the demographic transition",
        head: ["Stage", "Birth rate", "Death rate", "Population change"],
        rows: [
          ["1: pre-industrial", "High", "High", "Roughly stable, growing slowly"],
          ["2: early development", "High", "Falling", "Rapid growth"],
          ["3: late development", "Falling", "Low", "Growth slowing"],
          ["4: mature", "Low", "Low", "Stable or growing slowly"],
        ],
      },
    },
    {
      heading: "6. Criticisms of the demographic transition model",
      paragraphs: [
        "The model is useful, but it is a simplified description. Not every country passes through the stages at the same pace, and some countries have had falling birth rates without the same rise in income. Some versions add a fifth stage, in which the birth rate falls below the death rate and the population declines. The model does not explain why birth rates fall, and it does not, on its own, show how government policy can speed up or slow down the transition.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Malthus said population grows geometrically and food supply grows arithmetically.",
    "Preventive checks reduce births; positive checks raise deaths, through famine, disease and war.",
    "Malthus underestimated improvements in farming technology.",
    "Population grows fastest in stage 2 of the demographic transition, when death rates fall and birth rates are still high.",
    "In stage 4, both the birth rate and the death rate are low.",
    "Some versions of the demographic transition add a fifth stage in which the population declines.",
  ],
  summary:
    "Malthus argued that population grows geometrically while food supply grows arithmetically, so population is checked by preventive checks such as late marriage and by positive checks such as famine and disease. His theory has been criticised for underestimating improvements in farming technology. The demographic transition theory describes four stages, in which the death rate falls before the birth rate, so population grows fastest in stage 2 and then slows as the birth rate falls.",
  quick: {
    intro: "Week 8 revision sheet. Malthus’s theory, its checks, the demographic transition and the criticisms.",
    blocks: [
      {
        heading: "1. Malthus",
        points: [
          "Population grows geometrically; food grows arithmetically.",
          "Preventive checks: late marriage, moral restraint, fewer births.",
          "Positive checks: famine, disease, war, natural disasters.",
        ],
      },
      {
        heading: "2. Demographic transition",
        points: [
          "Stage 1: both birth and death rates high.",
          "Stage 2: death rate falls, birth rate high, rapid growth.",
          "Stage 3: birth rate falls, growth slows.",
          "Stage 4: both rates low.",
        ],
        warning: "The fastest population growth is in stage 2, not stage 4.",
      },
      {
        heading: "3. Criticisms",
        points: [
          "Malthus underestimated farming technology.",
          "The transition model is simplified and does not explain why birth rates fall.",
        ],
      },
    ],
    likely: [
      { question: "What did Malthus say about population growth?", answer: "Population tends to grow geometrically, faster than food supply." },
      { question: "What did Malthus say about food supply?", answer: "Food supply grows arithmetically." },
      { question: "Give two preventive checks.", answer: "Late marriage and moral restraint." },
      { question: "Give two positive checks.", answer: "Famine, disease, war, natural disasters." },
      { question: "In which stage of the demographic transition does population grow fastest?", answer: "Stage 2, when the death rate falls and the birth rate is still high." },
      { question: "What happens to both rates in stage 4?", answer: "Both are low." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Malthus argued that population tends to grow", options: ["faster than the food supply", "at the same rate as the food supply", "slower than the food supply", "not at all"], answer: "A", explanation: "Malthus believed population would outgrow food supply unless checked." },
    { number: 2, kind: "Objective", prompt: "According to Malthus, population increases in", options: ["an arithmetic progression", "a fixed number each year", "a random pattern", "a geometric progression"], answer: "D", explanation: "Population doubles over regular periods, which is geometric growth." },
    { number: 3, kind: "Objective", prompt: "According to Malthus, the food supply increases in", options: ["a geometric progression", "an arithmetic progression", "a random pattern", "a steadily falling amount each year"], answer: "B", explanation: "Food supply grows by adding the same amount each period." },
    { number: 4, kind: "Objective", prompt: "Malthus’s preventive checks include", options: ["famine and war in the region", "disease and floods in the rainy season", "late marriage and moral restraint", "earthquakes and drought"], answer: "C", explanation: "Preventive checks reduce births before they happen." },
    { number: 5, kind: "Objective", prompt: "Positive checks, in Malthus’s theory, are", options: ["better farming and education", "late marriage and restraint", "famine, disease and war", "rising wages and better housing"], answer: "C", explanation: "Positive checks raise the death rate." },
    { number: 6, kind: "Objective", prompt: "The demographic transition theory explains", options: ["how food is grown on farms", "how birth and death rates change as a country develops", "how trade is organised between countries", "how banks lend money"], answer: "B", explanation: "The theory describes changes in birth and death rates over development stages." },
    { number: 7, kind: "Objective", prompt: "In stage 1 of the demographic transition, the birth rate and death rate are both", options: ["rising", "low", "falling", "high"], answer: "D", explanation: "Stage 1 has high birth and death rates, so population is roughly stable." },
    { number: 8, kind: "Objective", prompt: "The fastest population growth in the demographic transition occurs in", options: ["stage 1, when both rates are high and stable", "stage 3, when the birth rate falls and growth slows", "stage 2, when death rates fall and birth rates stay high", "stage 4, when both rates are low and stable"], answer: "C", explanation: "The gap between falling deaths and still-high births creates rapid growth in stage 2." },
    { number: 9, kind: "Objective", prompt: "Stage 4 of the demographic transition is characterised by", options: ["high birth rates and low death rates", "low birth rates and low death rates", "high birth rates and high death rates", "falling death rates only"], answer: "B", explanation: "Both rates are low in the mature stage." },
    { number: 10, kind: "Objective", prompt: "Which of these is a reason birth rates tend to fall as a country develops?", options: ["more women go to school and take up work outside the home", "people need more children to work on farms", "death rates rise sharply", "the number of children per family rises as incomes rise"], answer: "A", explanation: "Education and paid work for women are linked with smaller families." },
    { number: 11, kind: "Objective", prompt: "A population of 1,000 doubles every 25 years. After 50 years it will be", options: ["2,000", "3,000", "8,000", "4,000"], answer: "D", explanation: "1,000 → 2,000 after 25 years → 4,000 after 50 years." },
    { number: 12, kind: "Objective", prompt: "Food supply is 1,000 tonnes now and rises by 500 tonnes at the end of each year. What will it be at the end of the fourth year?", options: ["2,000 tonnes", "3,000 tonnes", "4,000 tonnes", "5,000 tonnes"], answer: "B", explanation: "1,000 + (4 × 500) = 3,000 tonnes." },
    { number: 13, kind: "Objective", prompt: "A major criticism of Malthus is that he", options: ["said that population never affects food supply", "said food grows faster than people", "ignored all forms of birth control", "underestimated improvements in farming technology"], answer: "D", explanation: "Improved farming raised food output more than Malthus expected." },
    { number: 14, kind: "Objective", prompt: "In the demographic transition model, a country in stage 3 is one where", options: ["death rates are rising sharply in every region", "both birth and death rates are high and rising", "birth rates are falling while death rates are low", "there is no population growth at all in the country"], answer: "C", explanation: "Stage 3 sees the birth rate fall as the death rate is already low." },
    { number: 15, kind: "Objective", prompt: "In some versions of the demographic transition, a fifth stage occurs when", options: ["birth rates fall below death rates, so population declines", "birth rates and death rates both rise together each year", "migration stops completely", "the population doubles every year"], answer: "A", explanation: "Some versions add a stage of decline when births fall below deaths." },
    { number: 16, kind: "Theory", prompt: "Explain Malthus’s theory of population, using the terms geometric and arithmetic progression.", answer: "Malthus argued that population tends to grow in a geometric progression, doubling over regular periods if unchecked. Food supply, he argued, can only grow in an arithmetic progression, by adding the same amount each period, because good new land is limited. So population tends to outgrow food supply, and checks are needed to bring population back into line." },
    { number: 17, kind: "Theory", prompt: "Distinguish between preventive checks and positive checks on population, with an example of each.", answer: "Preventive checks reduce the number of births before they happen, for example late marriage or moral restraint. Positive checks raise the death rate, for example famine, disease, war or natural disasters." },
    { number: 18, kind: "Theory", prompt: "Describe the four stages of the demographic transition theory.", answer: "In stage 1, both birth and death rates are high, so population is roughly stable. In stage 2, the death rate falls while the birth rate stays high, and population grows rapidly. In stage 3, the birth rate falls, so population growth slows. In stage 4, both birth and death rates are low, and population is stable or grows slowly." },
    { number: 19, kind: "Theory", prompt: "Give two criticisms of Malthus’s theory of population.", answer: "First, Malthus underestimated the effect of improvements in farming technology, which have raised food output in many countries. Second, he did not foresee that birth rates tend to fall as incomes rise and families become more educated. Critics also say he paid too little attention to how food is shared out." },
    { number: 20, kind: "Theory", prompt: "Explain how improvements in health, food supply and sanitation affect the stages of the demographic transition.", answer: "Improvements in health, food and sanitation lower the death rate first. This moves a country from stage 1 into stage 2, where births remain high and population grows rapidly. Later, education and changes in family life lower the birth rate, which moves the country into stages 3 and 4, where growth slows and becomes stable." },
  ] as PracticeQuestion[],
};
