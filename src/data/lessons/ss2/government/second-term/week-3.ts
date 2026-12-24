import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondGovernmentWeek3: Lesson = {
  id: "ss2-second-government-week-3",
  week: "Week 03",
  title: "French colonial administration",
  subtitle: "Identify the policy of assimilation and the later policy of association in French West Africa, discuss their impact, and compare them with British rule.",
  source: "Written by Edify for the SS2 Second Term Government scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Identify the principles and structure of French colonial administration in French West Africa.",
    "Explain the policy of assimilation and the later policy of association.",
    "Discuss the impact of French colonial policy in West Africa.",
    "Outline the advantages and disadvantages of the French colonial policy.",
    "Compare the British and French colonial policies of administration.",
  ],
  sections: [
    {
      heading: "1. The French colonial empire in West Africa",
      paragraphs: [
        "France built a large colonial territory in West Africa in the late nineteenth century. A decree of 1895 created a Government-General of French West Africa, which brought several colonies under one senior authority. The early centre of the administration was Saint-Louis, and from 1902 the Governor-General was based in Dakar. Each colony had a Lieutenant-Governor, and these officers answered to the Governor-General.",
        "French West Africa was not one country. It was a federation of colonies, and the Governor-General managed them from above. Power was highly centralised and was exercised by French officials, with African participation limited.",
      ],
    },
    {
      heading: "2. The policy of assimilation",
      paragraphs: [
        "Assimilation was the earlier French policy. Its aim was to turn Africans into French citizens who shared French language, culture and law. The best-known example is Senegal, where the people of the Four Communes (Gorée, Dakar, Rufisque and Saint-Louis) were treated as full French citizens in theory.",
        "In practice, assimilation was limited. Only a small group of Africans, often called originaires, enjoyed French citizenship, and most Africans in the colonies remained subject to French administrative rule. Historians debate how far assimilation was really carried out, and many see it as much an ideal as a working policy for most of West Africa.",
      ],
      points: [
        "Aim: to make Africans French in language, culture and law.",
        "Test case: Senegal and the Four Communes.",
        "Limit: citizenship was held by a small group only.",
      ],
    },
    {
      heading: "3. The policy of association",
      paragraphs: [
        "Association later replaced assimilation as the main policy in West Africa. Under association, the French accepted that African societies had their own institutions and would be governed through them, while the French still controlled the colony. The emphasis moved to economic development, called mise en valeur, which meant developing the colonies to produce goods for France.",
        "Association was closer to indirect rule in some respects, because African chiefs and institutions were used. The difference was that the French gave less formal weight to local customs and expected African rulers to carry out French policy.",
      ],
      table: {
        caption: "Assimilation and association compared",
        head: ["Feature", "Assimilation", "Association"],
        rows: [
          ["Main aim", "To make Africans French in culture and law", "To govern through African institutions and develop the economy"],
          ["Africans’ status", "A small group could be full citizens", "Most Africans were subjects, governed through chiefs"],
          ["Main emphasis", "Culture and citizenship", "Economic development (mise en valeur)"],
          ["Local institutions", "Largely set aside", "Used under French control"],
        ],
      },
    },
    {
      heading: "4. Impact of French colonial policy",
      paragraphs: [
        "The French built roads, railways and ports to carry goods to the coast, and they introduced French schools. A small African elite was educated in French, and these graduates later took part in politics. Forced labour and heavy taxation were also imposed in many colonies, and African farmers were made to grow crops for export.",
        "The effect on West African societies was mixed. Some Africans gained education and opportunities, but the majority had little political voice and faced heavy demands from the colonial state. The French policy also left a legacy of French language and institutions in many countries of the region.",
      ],
      points: [
        "Advantages: roads, railways, ports, French-language schools, and an educated elite.",
        "Disadvantages: forced labour, heavy taxation, and little political voice for most Africans.",
      ],
    },
    {
      heading: "5. Comparing British and French policies",
      paragraphs: [
        "The British used indirect rule and kept many existing rulers in place. The French used assimilation, and later association, which aimed to make Africans French in culture and law. The British accepted cultural differences more readily, while the French hoped to turn Africans into French people, at least in theory.",
        "Worked example: compare the two policies. Step one: state the policy. Step two: give one example from Nigeria for the British and one from Senegal for the French. Step three: explain one difference in the aim of each. The answer shows that British rule was largely about governing through existing institutions, while French rule was about cultural change and central control.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The Government-General of French West Africa was created by a decree of 1895.",
    "From 1902, the Governor-General of French West Africa was based in Dakar.",
    "Assimilation aimed to make Africans French in language, culture and law.",
    "Association replaced assimilation as the main policy, with an emphasis on mise en valeur.",
    "Senegal and the Four Communes were the main example of assimilation.",
    "Under assimilation only a small group of Africans held full French citizenship.",
  ],
  summary:
    "French colonial rule in West Africa was centralised under a Governor-General. The policy of assimilation aimed to make Africans French, but in practice only a small group held full citizenship. Association later replaced it, with more use of African institutions and an emphasis on economic development. Compared with British indirect rule, French policy was more focused on cultural change and central control.",
  quick: {
    intro: "Week 3 revision sheet. Assimilation, association and the French system in West Africa.",
    blocks: [
      {
        heading: "1. Structure",
        points: [
          "Government-General of French West Africa, created by decree in 1895.",
          "Governor-General based in Dakar from 1902.",
        ],
      },
      {
        heading: "2. Assimilation and association",
        points: [
          "Assimilation: make Africans French in culture and law.",
          "Association: govern through African institutions and develop the economy (mise en valeur).",
        ],
        warning: "Only a small group held full French citizenship under assimilation.",
      },
      {
        heading: "3. Impact and comparison",
        points: [
          "Roads, railways, ports and French schools were built, but forced labour and taxes were imposed.",
          "British rule was indirect; French rule aimed at cultural change and central control.",
        ],
      },
    ],
    likely: [
      { question: "What was the policy of assimilation?", answer: "A policy to make Africans French in language, culture and law." },
      { question: "Which policy replaced assimilation?", answer: "Association, which emphasised economic development." },
      { question: "Where was the Governor-General of French West Africa based from 1902?", answer: "Dakar." },
      { question: "Name the Four Communes.", answer: "Gorée, Dakar, Rufisque and Saint-Louis." },
      { question: "How did French and British policies differ?", answer: "The British used indirect rule through existing rulers, while the French aimed at cultural change and central control." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The policy of assimilation in French West Africa aimed to", options: ["end all French rule in the region", "keep African rulers in full control of their states", "make Africans French in language, culture and law", "unite Africa under the Sokoto Caliphate"], answer: "C", explanation: "Assimilation aimed to make Africans French in language, culture and law. The other options describe policies or outcomes that do not match it." },
    { number: 2, kind: "Objective", prompt: "The Four Communes most closely associated with assimilation were in which colony?", options: ["Senegal", "Nigeria", "Ghana", "Sierra Leone"], answer: "A", explanation: "The Four Communes of Gorée, Dakar, Rufisque and Saint-Louis were in Senegal and were the main example of assimilation. Nigeria, Ghana and Sierra Leone were not French colonies." },
    { number: 3, kind: "Objective", prompt: "The Government-General of French West Africa was created by a decree in", options: ["1960", "1914", "1946", "1895"], answer: "D", explanation: "A decree of 1895 created the Government-General of French West Africa. The other years mark events in British Nigeria or later constitutional change." },
    { number: 4, kind: "Objective", prompt: "The policy that replaced assimilation in French West Africa is called", options: ["indirect rule", "association", "amalgamation", "the Richards policy"], answer: "B", explanation: "Association replaced assimilation as the main French policy. Indirect rule was the British method, amalgamation was a British union of territories, and the Richards policy was a Nigerian constitution." },
    { number: 5, kind: "Objective", prompt: "Under association, the emphasis of French policy was on", options: ["economic development, called mise en valeur", "building a single Muslim state under the Sultan of Sokoto", "electing a national parliament", "returning land to the chiefs"], answer: "A", explanation: "Association put its emphasis on economic development, known as mise en valeur, which meant developing colonies to produce goods for France. The other options were not its main focus." },
    { number: 6, kind: "Objective", prompt: "In French West Africa, the early seat of the colonial administration was", options: ["Lagos", "Saint-Louis", "Kano", "Ibadan"], answer: "B", explanation: "Saint-Louis was the early centre of the French administration before the Governor-General moved to Dakar in 1902. Lagos, Kano and Ibadan were British-era or Nigerian cities." },
    { number: 7, kind: "Objective", prompt: "Under assimilation, which group of Africans could hold full French citizenship?", options: ["only the Sultan of Sokoto and his emirs", "every African in West Africa, whatever their status", "a small group, mainly in the Four Communes", "only Muslim scholars"], answer: "C", explanation: "Only a small group, mainly those in the Four Communes, enjoyed full French citizenship under assimilation. Most Africans in the colonies did not." },
    { number: 8, kind: "Objective", prompt: "Which of these was a disadvantage of French colonial policy in West Africa?", options: ["roads and railways built to carry goods to the coast", "French-language schools", "forced labour and heavy taxation", "ports constructed for trade"], answer: "C", explanation: "Forced labour and heavy taxation were serious disadvantages for many Africans. Roads, railways, ports and schools are usually listed as advantages of French rule." },
    { number: 9, kind: "Objective", prompt: "Compared with British indirect rule, French policy was more focused on", options: ["cultural change and central control", "allowing each village to govern itself", "using the Ogboni council", "creating separate emirates"], answer: "A", explanation: "French policy aimed at cultural change, through assimilation, and it was more centralised. Indirect rule relied on existing rulers, while French rule expected African rulers to carry out French policy." },
    { number: 10, kind: "Objective", prompt: "Which town was the seat of the Governor-General of French West Africa from 1902?", options: ["Timbuktu", "Gorée", "Rufisque", "Dakar"], answer: "D", explanation: "From 1902 the Governor-General was based in Dakar. Gorée and Rufisque were among the Four Communes, and Timbuktu was not the seat of the administration." },
    { number: 11, kind: "Objective", prompt: "Under association, African chiefs were expected to", options: ["carry out French policy through their own institutions, under French control", "govern without any French supervision, with their own courts and laws", "elect the Governor-General", "make laws for the whole federation"], answer: "A", explanation: "Under association, African chiefs used African institutions but carried out French policy under French control. They did not govern without supervision." },
    { number: 12, kind: "Objective", prompt: "French West Africa is best described as", options: ["a dominion within the Commonwealth", "a single independent state with its own elected President", "a loose group of emirates", "a federation of colonies managed by a Governor-General"], answer: "D", explanation: "French West Africa was a federation of colonies managed by a Governor-General. It was not an independent state, a group of emirates or a Commonwealth dominion." },
    { number: 13, kind: "Objective", prompt: "Which statement about the French policies is most accurate?", options: ["Their effects were mixed, bringing some education but little political voice for most Africans", "Assimilation was carried out fully for all Africans, who all became French citizens", "They had no effect on African education", "They ended forced labour in every colony"], answer: "A", explanation: "The effects were mixed. Some Africans gained education and opportunities, but most had little political voice. Assimilation was limited, and forced labour continued in many colonies." },
    { number: 14, kind: "Objective", prompt: "Who were the originaires in the Four Communes?", options: ["French soldiers sent to Senegal", "Africans with full French citizenship", "British district officers", "emirs of the Sokoto Caliphate"], answer: "B", explanation: "The originaires were Africans in the Four Communes who held full French citizenship. The other options refer to groups outside that context." },
    { number: 15, kind: "Objective", prompt: "A Lieutenant-Governor in French West Africa was responsible for", options: ["collecting tribute for the Alaafin", "making laws for Paris, which the colonies could not vote on", "running an individual colony, answering to the Governor-General", "commanding the British army in Lagos"], answer: "C", explanation: "Each colony in French West Africa had a Lieutenant-Governor, who ran it and answered to the Governor-General. The other options do not match his role." },
    { number: 16, kind: "Theory", prompt: "Explain the policy of assimilation and say why it was limited in practice.", answer: "Assimilation was the French policy of making Africans French in language, culture and law. It was limited because only a small group, mainly the people of the Four Communes, held full French citizenship. Most Africans in the colonies remained subjects governed under French administration." },
    { number: 17, kind: "Theory", prompt: "Describe the policy of association and explain what mise en valeur meant.", answer: "Association replaced assimilation as the main French policy. It accepted that African societies had institutions which would be used under French control, and it put the emphasis on economic development. Mise en valeur meant developing the colonies to produce goods for France." },
    { number: 18, kind: "Theory", prompt: "Discuss one advantage and one disadvantage of French colonial policy in West Africa.", answer: "An advantage was the building of roads, railways and ports, and the provision of French-language schools that educated a small African elite. A disadvantage was that forced labour and heavy taxation were imposed on many Africans, who had little political voice." },
    { number: 19, kind: "Theory", prompt: "Compare the British policy of indirect rule with the French policy of assimilation.", answer: "Indirect rule used existing African rulers and institutions under British supervision, and it accepted cultural difference. Assimilation aimed to turn Africans into French people in language, culture and law. The British focused on governing through existing institutions, while the French focused on cultural change and central control." },
    { number: 20, kind: "Theory", prompt: "Explain what the structure of French West Africa shows about how power was held in the colonies.", answer: "French West Africa was a federation of colonies under one Governor-General, who was based in Dakar from 1902. Each colony was run by a Lieutenant-Governor who answered to him. This shows that power was centralised, with decisions made by French officials at the top rather than by African institutions." },
  ] as PracticeQuestion[],
};
