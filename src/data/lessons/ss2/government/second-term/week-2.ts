import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondGovernmentWeek2: Lesson = {
  id: "ss2-second-government-week-2",
  week: "Week 02",
  title: "British colonial administration",
  subtitle: "Explain indirect rule, how the British brought the regions together into one colony in 1914, and the advantages and disadvantages of colonial rule.",
  source: "Written by Edify for the SS2 Second Term Government scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain the principles and structure of British colonial administration in Nigeria, including indirect rule.",
    "Describe how the Lagos colony and the protectorates were brought together.",
    "Explain the role of Native Authorities under indirect rule.",
    "Discuss the impact of colonial administration on Nigeria and West Africa.",
    "Identify the advantages and disadvantages of colonial rule.",
  ],
  sections: [
    {
      heading: "1. Why the British governed indirectly",
      paragraphs: [
        "Britain ruled Nigeria as a colony and protectorate, not as one country with a single system. Governing a large and varied territory with few British officers was difficult. Lord Lugard, the most important figure in the early administration, developed a method called indirect rule. The British would rule through existing African rulers and institutions, and British officers would supervise them.",
        "Indirect rule was cheaper than direct rule because it needed fewer British officials. It also left the existing chiefs in place, so the British could collect taxes and keep order through people the population already accepted. In practice, the British often changed traditional authorities to suit their own needs.",
      ],
    },
    {
      heading: "2. From separate territories to one Nigeria",
      paragraphs: [
        "Britain had separate administrations in the south and north. In 1906, the Lagos colony and the Southern Protectorate were brought together. On 1 January 1914, Lugard amalgamated the Northern Nigeria Protectorate with the Colony and Protectorate of Southern Nigeria. The country was then governed as a single territory under one Governor-General, Lugard.",
        "The 1914 amalgamation was an administrative decision by Britain. The peoples of the different regions were not consulted, and the two areas had different laws, land systems and education policies, so the union was not a simple merger.",
      ],
      table: {
        caption: "Key steps in bringing the territories together",
        head: ["Date", "Event", "Significance"],
        rows: [
          ["1906", "Lagos colony and Southern Protectorate brought together", "A major step towards one colonial unit in the south"],
          ["1 January 1914", "Northern and Southern Nigeria amalgamated under Lugard", "One Nigeria, governed from Lagos"],
        ],
      },
    },
    {
      heading: "3. Structure of indirect rule",
      paragraphs: [
        "At the top was the Governor, a British officer answerable to the Colonial Office in London. Lugard had held the title Governor-General from 1914. From 1919 the head of government was called Governor, until 1954, when the title Governor-General was restored at the centre. Below him were Provinces and Divisions, each under British officers. In the north, emirs were used as Native Authorities, and they kept their courts and tax systems under British supervision. In the south, where there were fewer large kingdoms, the British often appointed chiefs, sometimes called warrant chiefs, to carry out British orders.",
        "Worked example: a village chief in the north was told by the emir to collect a tax that the British had set. The emir was the Native Authority, the chief was his agent, and the British District Officer supervised the whole arrangement. Each level answered to the one above it.",
      ],
      points: [
        "Governor: the highest British authority in Nigeria.",
        "District Officers: British officers who supervised the Native Authorities.",
        "Native Authorities: the local rulers and their councils who carried out orders.",
      ],
    },
    {
      heading: "4. The impact of colonial administration",
      paragraphs: [
        "Colonial rule changed Nigeria in many ways. It created a single country whose boundaries have largely lasted to the present day. It introduced a cash economy, new roads and railways, and Western schools and hospitals. Export crops such as cocoa and groundnuts were grown for sale abroad.",
        "Colonial rule also had serious costs. Africans had little say in government, and the British sometimes treated local rulers as agents rather than as leaders. In some places indirect rule increased the power of chiefs over their people, and some groups who had not been part of a kingdom were placed under rulers who were not their own. Colonial rule therefore left deep divisions that continued after independence.",
      ],
      points: [
        "Positive: unity of the territory, roads, railways, schools and hospitals.",
        "Negative: little African say in government, forced labour and taxes, and new divisions.",
      ],
    },
    {
      heading: "5. Advantages and disadvantages of colonial rule",
      paragraphs: [
        "The best way to revise this topic is to list the advantages and disadvantages separately and then explain each one. An advantage should be supported by an example, such as a railway that opened a region to trade. A disadvantage should also have an example, such as a tax that bore heavily on poor farmers.",
        "A balanced answer gives both sides. Colonial rule brought some lasting benefits, but it was imposed without consent and it served British interests first. Both points should appear in an exam answer.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Indirect rule meant ruling through existing African rulers and institutions, under British supervision.",
    "The Lagos colony and the Southern Protectorate were brought together in 1906.",
    "On 1 January 1914, Lugard amalgamated Northern and Southern Nigeria into one country.",
    "The Governor was British and answerable to the Colonial Office in London.",
    "Native Authorities in the north were emirs and their councils, who kept their courts under British supervision.",
    "Colonial rule gave Nigeria a single boundary but offered Africans little say in government.",
  ],
  summary:
    "British colonial rule in Nigeria was based on indirect rule, which used existing rulers under British supervision. The Lagos colony and the protectorates were united, and Northern and Southern Nigeria were amalgamated on 1 January 1914. Colonial rule brought roads, railways and schools, but it gave Africans little say in government and left lasting divisions.",
  quick: {
    intro: "Week 2 revision sheet. Indirect rule, the 1914 amalgamation and the impact of colonial rule.",
    blocks: [
      {
        heading: "1. Indirect rule",
        points: [
          "Rule through existing rulers, supervised by British officers.",
          "Cheaper than direct rule, because fewer British officials were needed.",
        ],
      },
      {
        heading: "2. Bringing the territories together",
        points: [
          "1906: Lagos colony and Southern Protectorate brought together.",
          "1 January 1914: Northern and Southern Nigeria amalgamated under Lugard.",
        ],
        warning: "The 1914 amalgamation did not involve the consent of the peoples of the regions.",
      },
      {
        heading: "3. Impact",
        points: [
          "Positive: a single territory, roads, railways, schools and hospitals.",
          "Negative: little African say in government, forced taxes, and lasting divisions.",
        ],
      },
    ],
    likely: [
      { question: "What is indirect rule?", answer: "Ruling through existing African rulers and institutions under British supervision." },
      { question: "When were Northern and Southern Nigeria amalgamated?", answer: "On 1 January 1914, under Lugard." },
      { question: "To whom was the Governor answerable?", answer: "The Colonial Office in London." },
      { question: "Name one advantage of colonial rule.", answer: "Railways and roads opened regions to trade, and schools and hospitals were built." },
      { question: "Name one disadvantage of colonial rule.", answer: "Africans had little say in government, and taxes were imposed without their consent." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Indirect rule in Nigeria meant ruling", options: ["through existing African rulers under British supervision", "by British officers only, with no African involvement", "through an elected parliament in Lagos", "by the Sokoto Caliphate alone"], answer: "A", explanation: "Under indirect rule the British used existing African rulers and institutions, supervised by British officers. It did not rely on British officers alone, and it was not an elected parliament." },
    { number: 2, kind: "Objective", prompt: "Lord Lugard is associated mainly with which method of colonial rule?", options: ["indirect rule", "direct rule", "assimilation", "association"], answer: "A", explanation: "Lugard is the main figure associated with indirect rule. Assimilation and association were French policies, and direct rule is a general term." },
    { number: 3, kind: "Objective", prompt: "The Lagos colony and the Southern Protectorate were brought together in which year?", options: ["1922", "1914", "1906", "1946"], answer: "C", explanation: "The Lagos colony and the Southern Protectorate were brought together in 1906. The amalgamation of Northern and Southern Nigeria came later, in 1914." },
    { number: 4, kind: "Objective", prompt: "Northern and Southern Nigeria were amalgamated on", options: ["1 October 1960", "1 January 1914", "29 May 1999", "1 October 1979"], answer: "B", explanation: "Northern and Southern Nigeria were amalgamated on 1 January 1914. The other dates belong to the independence constitution, the Fourth Republic and the Second Republic." },
    { number: 5, kind: "Objective", prompt: "Under indirect rule, the emirs in the north acted as", options: ["village assemblies", "elected members of the Legislative Council", "members of the Oyo Mesi", "Native Authorities"], answer: "D", explanation: "In the north, the emirs acted as Native Authorities, carrying out their own courts and tax systems under British supervision. The other options were not their role." },
    { number: 6, kind: "Objective", prompt: "The British Governor of Nigeria in the 1920s was answerable to", options: ["the Colonial Office in London", "the Sultan of Sokoto", "the Alaafin of Oyo", "the Nigerian Parliament"], answer: "A", explanation: "The Governor was a British official who answered to the Colonial Office in London. The other options were African rulers or an institution that did not exist at the time." },
    { number: 7, kind: "Objective", prompt: "One reason the British preferred indirect rule was that it was", options: ["based on the consent of every village", "more democratic than other systems, since every village voted", "cheaper, because fewer British officials were needed", "led by elected Nigerian presidents"], answer: "C", explanation: "Indirect rule was cheaper than direct rule, because it needed fewer British officials. It was not democratic, and Nigerian presidents did not exist at this time." },
    { number: 8, kind: "Objective", prompt: "The 1914 amalgamation is best described as", options: ["a merger agreed by a national assembly after a full public debate in every region", "an administrative decision by Britain, made without the consent of the peoples involved", "a union voted for in a referendum held in all the regions, with a majority in each", "a treaty signed by all the regional rulers"], answer: "B", explanation: "The 1914 amalgamation was an administrative decision by the British. The peoples of the regions were not asked to vote or agree to it." },
    { number: 9, kind: "Objective", prompt: "Which of these is a negative impact of colonial rule in Nigeria?", options: ["railways and roads built to serve colonial trade", "schools and hospitals introduced", "a single territory with one boundary", "Africans had little say in government"], answer: "D", explanation: "Africans had little say in government, which was a serious cost of colonial rule. The other options are usually listed as positive effects." },
    { number: 10, kind: "Objective", prompt: "Export crops such as cocoa and groundnuts were grown in colonial Nigeria mainly for", options: ["use as currency", "local religious festivals", "building materials", "sale abroad"], answer: "D", explanation: "Colonial export crops such as cocoa and groundnuts were grown for sale abroad. The other options do not describe their main purpose." },
    { number: 11, kind: "Objective", prompt: "Who was the most important figure in the early development of indirect rule in Nigeria?", options: ["Obafemi Awolowo", "Herbert Macaulay", "Frederick Lugard", "Nnamdi Azikiwe"], answer: "C", explanation: "Frederick Lugard developed and applied indirect rule. Macaulay, Awolowo and Azikiwe were later Nigerian nationalists." },
    { number: 12, kind: "Objective", prompt: "The District Officer in colonial Nigeria was responsible for", options: ["supervising the Native Authorities in his area", "making laws for the whole country", "electing the Governor-General", "collecting taxes for the Sokoto Caliphate"], answer: "A", explanation: "The District Officer was a British officer who supervised the Native Authorities in his district. He did not make laws for the whole country or elect the Governor-General." },
    { number: 13, kind: "Objective", prompt: "Which statement about colonial rule is most accurate?", options: ["It gave Nigerians full control of their own government and its finances", "It brought some lasting benefits, but it was imposed and served British interests first", "It had no effect on Nigeria’s boundaries", "It abolished all railways and roads"], answer: "B", explanation: "Colonial rule brought lasting benefits, such as roads, railways and a single territory, but it was imposed without consent and served British interests first. The other options contradict the facts." },
    { number: 14, kind: "Objective", prompt: "In the south, where there were fewer large kingdoms, the British often used which type of officials to carry out their orders?", options: ["elected town councillors", "the Ogboni council", "emirs of Kano", "warrant chiefs"], answer: "D", explanation: "In the south, the British often appointed warrant chiefs to carry out British orders. The Ogboni was a council of elders, and emirs belonged to the north, not to the south." },
    { number: 15, kind: "Objective", prompt: "Indirect rule was used in the north mainly because the north already had", options: ["few traditional rulers, so the British ruled directly", "large established kingdoms with emirs", "elected regional parliaments", "British-run village councils"], answer: "B", explanation: "The northern emirates already had established rulers and courts, so the British could govern through them. The other options do not describe the north before colonial rule." },
    { number: 16, kind: "Theory", prompt: "Explain the principles of indirect rule and describe how it worked in the north.", answer: "Indirect rule was a system in which the British governed through existing African rulers and institutions, supervised by British officers. In the north, the emirs acted as Native Authorities. They kept their courts and tax systems, and they carried out British policy under British supervision." },
    { number: 17, kind: "Theory", prompt: "Describe two steps that brought the separate territories of Nigeria together.", answer: "In 1906, the Lagos colony and the Southern Protectorate were brought together. On 1 January 1914, Lugard amalgamated the Northern Nigeria Protectorate with the Colony and Protectorate of Southern Nigeria, creating a single territory under one Governor-General." },
    { number: 18, kind: "Theory", prompt: "Discuss one advantage and one disadvantage of colonial rule in Nigeria, with an example of each.", answer: "An advantage was the building of roads and railways, such as those that opened regions to trade. A disadvantage was that Africans had little say in government and taxes were imposed without their consent, which made the rule unpopular." },
    { number: 19, kind: "Theory", prompt: "Explain why indirect rule could increase the power of some chiefs over their people.", answer: "Under indirect rule, the British supported certain rulers and chiefs as Native Authorities and gave them the power to collect taxes and enforce British orders. Because the chiefs answered to the British, they could use that power against their own people, sometimes in ways that were not traditional." },
    { number: 20, kind: "Theory", prompt: "Explain how the British role in the 1914 amalgamation affected the people of the two regions.", answer: "The amalgamation was decided by the British and was not based on the consent of the peoples of the two regions. The two regions had different laws, land systems and education policies, so bringing them into one country created difficulties that affected people in both areas." },
  ] as PracticeQuestion[],
};
