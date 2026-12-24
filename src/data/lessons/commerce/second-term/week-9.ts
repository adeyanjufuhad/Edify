import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondCommerceWeek9: Lesson = {
  id: "ss1-second-commerce-week-9",
  week: "Week 09",
  title: "Customs and excise; export promotion",
  subtitle: "Explain the functions of customs and excise, how smuggling and prohibited goods are controlled, and how the Nigerian Export Promotion Council promotes exports.",
  source: "Written by Edify for the SS1 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the functions of customs in foreign trade, with the Nigeria Customs Service as the example.",
    "Distinguish between customs duty and excise duty.",
    "Explain smuggling and prohibited goods, and how customs controls them.",
    "Define export promotion and explain why a country promotes non-oil exports.",
    "Describe the functions of the Nigerian Export Promotion Council.",
  ],
  sections: [
    {
      heading: "1. What customs is",
      paragraphs: [
        "Customs is the government department that controls the movement of goods across the country’s borders. In Nigeria, the agency responsible is the Nigeria Customs Service. Its officers work at seaports, airports and land borders, and they apply the customs laws and the tariff on imports and exports.",
        "The main functions of customs are to collect customs duty on goods entering and leaving the country, to check that goods meet the legal requirements, to prevent smuggling and the import or export of prohibited goods, and to record trade data. Customs also clears goods for trade. Clearance means completing the formalities and paying the duty so that the goods can be released to the owner.",
      ],
      points: [
        "Collect customs duty and other charges on goods crossing the border.",
        "Prevent smuggling and the movement of prohibited goods.",
        "Check documents, such as the invoice, packing list and import licence.",
        "Record trade data for government planning.",
      ],
    },
    {
      heading: "2. Customs duty and excise duty",
      paragraphs: [
        "Customs duty is charged on goods as they cross a border, most often on imports. Excise duty is a tax on certain goods that are produced or sold within the country. Examples of goods that attract excise duty are alcoholic drinks and tobacco products. The manufacturer usually pays the excise duty and builds it into the price, so the buyer pays it indirectly.",
        "The difference is the point at which the tax falls. Customs duty is collected at the border; excise duty is linked to the production or sale of the goods at home.",
      ],
      table: {
        caption: "Customs duty and excise duty compared",
        head: ["Feature", "Customs duty", "Excise duty"],
        rows: [
          ["Charged on", "Goods crossing a border", "Certain goods produced or sold at home"],
          ["Usual payer", "The importer or exporter, at the border", "The manufacturer, usually built into the price"],
          ["Example", "A duty on imported machinery", "A duty on alcoholic drinks"],
        ],
      },
    },
    {
      heading: "3. Smuggling and prohibited goods",
      paragraphs: [
        "Smuggling is the illegal movement of goods into or out of a country, usually to avoid paying duty or to avoid a legal control. Smuggling hurts the government’s revenue and can harm local producers who pay the proper duty. Customs fights smuggling by checking vehicles and cargo, inspecting documents, and working with security agencies at the border.",
        "Prohibited goods are goods whose import or export the law forbids. Some goods are prohibited for health, safety or security reasons. Customs must identify these goods and stop them from crossing the border, whether they are declared or hidden.",
      ],
    },
    {
      heading: "4. Why countries promote exports",
      paragraphs: [
        "Export promotion means taking deliberate steps to increase a country’s exports. Governments do this to earn more foreign exchange, to create jobs in export industries, and to spread the economy beyond one product. Nigeria’s exports have depended heavily on crude oil, and oil prices can fall sharply. Promoting non-oil exports, such as agricultural produce, processed foods, textiles and manufactured goods, reduces the country’s exposure to a single commodity.",
      ],
    },
    {
      heading: "5. The Nigerian Export Promotion Council",
      paragraphs: [
        "The Nigerian Export Promotion Council (NEPC) is the government agency charged with promoting and developing exports, especially non-oil exports. Its work includes giving exporters information about foreign markets, providing export training, helping producers to meet the standards that foreign buyers require, and organising trade fairs and missions so that Nigerian exporters can meet buyers abroad. The council works with exporters so that more Nigerian goods are sold overseas.",
      ],
      points: [
        "Provide information on foreign markets and buyers.",
        "Train exporters in export procedures and documentation.",
        "Organise trade fairs and trade missions abroad.",
        "Help exporters meet the standards of foreign buyers.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The Nigeria Customs Service controls the movement of goods at seaports, airports and land borders.",
    "Customs duty is charged on goods crossing a border; excise duty is charged on certain goods produced or sold at home.",
    "Alcoholic drinks and tobacco products are examples of goods that attract excise duty.",
    "Smuggling is the illegal movement of goods to avoid duty or legal control.",
    "The Nigerian Export Promotion Council promotes and develops exports, especially non-oil exports.",
    "Promoting non-oil exports reduces a country’s dependence on one commodity such as crude oil.",
  ],
  summary:
    "Customs controls the movement of goods across the border, collects customs duty, prevents smuggling and the movement of prohibited goods, and records trade data. Customs duty is charged on goods crossing the border, while excise duty is charged on certain goods produced or sold at home. Export promotion aims to earn foreign exchange and reduce dependence on crude oil, and the Nigerian Export Promotion Council supports this through information, training, standards and trade fairs.",
  quick: {
    intro: "Week 9 revision sheet. Customs, excise, smuggling and the work of the export promotion council.",
    blocks: [
      {
        heading: "1. Customs",
        points: [
          "Nigeria Customs Service: controls goods at seaports, airports and land borders.",
          "Functions: collect duty, prevent smuggling, check documents, record trade data.",
        ],
      },
      {
        heading: "2. Customs duty and excise duty",
        points: [
          "Customs duty: charged on goods crossing a border.",
          "Excise duty: charged on certain goods produced or sold at home.",
        ],
      },
      {
        heading: "3. Export promotion",
        points: [
          "Export promotion increases exports and earns foreign exchange.",
          "NEPC: market information, training, standards, trade fairs.",
        ],
        warning: "Customs collects duty at the border. Excise is tied to goods made or sold at home.",
      },
    ],
    likely: [
      { question: "Which agency controls the movement of goods at Nigeria’s borders?", answer: "The Nigeria Customs Service." },
      { question: "What is customs duty?", answer: "A duty charged on goods as they cross a country’s border." },
      { question: "What is excise duty?", answer: "A tax on certain goods produced or sold within the country." },
      { question: "What is smuggling?", answer: "The illegal movement of goods into or out of a country, usually to avoid duty or control." },
      { question: "What is export promotion?", answer: "Steps taken to increase a country’s exports." },
      { question: "What does the Nigerian Export Promotion Council do?", answer: "It promotes and develops exports, especially non-oil exports, through information, training, standards and trade fairs." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Customs duty is a charge on", options: ["wages paid to workers", "goods made and sold only inside the country", "goods crossing the country’s borders", "land bought by foreigners"], answer: "C", explanation: "Customs duty applies at the border, to goods entering or leaving." },
    { number: 2, kind: "Objective", prompt: "The Nigeria Customs Service is responsible for", options: ["running all seaports and airports nationwide","administering customs laws at the borders","licensing private schools","printing the national currency"], answer: "B", explanation: "Customs administers the laws at the border; port operations belong to other agencies." },
    { number: 3, kind: "Objective", prompt: "Excise duty is a tax on", options: ["certain goods made or sold at home","all imports entering at the border","foreign investment in local banks","exports of crude oil and gas only"], answer: "A", explanation: "Excise is linked to goods made or sold at home." },
    { number: 4, kind: "Objective", prompt: "Which of these goods is an example of goods that attract excise duty?", options: ["textbooks for schools", "rice and beans bought in bulk", "alcoholic drinks and tobacco products", "medicines for hospital use"], answer: "C", explanation: "Alcoholic drinks and tobacco products are typical excise goods." },
    { number: 5, kind: "Objective", prompt: "Prohibited goods are goods whose", options: ["import or export the law forbids","storage must be in a bonded warehouse","sale is limited to the government","import duty set at double the usual rate"], answer: "A", explanation: "Prohibited goods are banned by law from crossing the border." },
    { number: 6, kind: "Objective", prompt: "Customs clearance means", options: ["insuring goods with a bank in advance","cleaning and labelling goods before sale","booking cargo space on a shipping line early","completing formalities and paying duty to release goods"], answer: "D", explanation: "Goods are released to the owner only after clearance is complete." },
    { number: 7, kind: "Objective", prompt: "Customs records of trade help the government by", options: ["setting the price charged for imports","providing data on the value and volume of trade","raising the import duty on all goods","replacing the central bank as lender"], answer: "B", explanation: "Trade data is used to plan policy and to check revenue." },
    { number: 8, kind: "Objective", prompt: "Export promotion means", options: ["fixing the price of imports","limiting exports to protect local buyers","stopping exports to foreign buyers","actions taken to increase a country’s exports"], answer: "D", explanation: "It involves active support for exporters, not restriction." },
    { number: 9, kind: "Objective", prompt: "The Nigerian Export Promotion Council is concerned with", options: ["collecting customs duties at the ports","promoting and developing non-oil exports","running airports and airstrips nationwide","controlling the money supply and interest"], answer: "B", explanation: "NEPC is the agency that supports the growth of exports." },
    { number: 10, kind: "Objective", prompt: "A country promotes non-oil exports mainly to", options: ["stop buying any goods from abroad","increase its imports of finished consumer goods","reduce dependence on one commodity and earn foreign exchange","raise tariffs on its own exports"], answer: "C", explanation: "Spreading exports across many goods makes the economy less exposed to one price." },
    { number: 11, kind: "Objective", prompt: "Export promotion support from a council can include", options: ["a bank loan at a low interest rate","a licence to build and run a seaport","control of airline fares and flight routes","export training and information on foreign markets"], answer: "D", explanation: "Information and training help exporters find and serve buyers abroad." },
    { number: 12, kind: "Objective", prompt: "A trader who hides goods in a vehicle to avoid paying duty at the border commits", options: ["bulk purchasing", "smuggling", "pre-packing", "branding"], answer: "B", explanation: "Hiding goods to avoid duty or control is smuggling." },
    { number: 13, kind: "Objective", prompt: "Excise duty is usually paid by", options: ["the manufacturer, who often builds it into the price","the foreign buyer only, at the border","the customs officer personally at the port","the bank that lends the money to traders"], answer: "A", explanation: "The manufacturer carries the duty and the buyer pays it through the price." },
    { number: 14, kind: "Objective", prompt: "Customs officers check goods against the", options: ["rent charged on shop premises","list of retail prices in the market","customers’ bank statements for the month","documents presented, such as the invoice"], answer: "D", explanation: "Documents show what the goods are, how many there are and their value." },
    { number: 15, kind: "Objective", prompt: "A country that depends on one export commodity is exposed when", options: ["its imports fall to zero", "its local factories increase output", "its world price falls sharply", "its customs stations close for holidays"], answer: "C", explanation: "A fall in the world price cuts the income from that one commodity." },
    { number: 16, kind: "Theory", prompt: "Describe four functions of the Nigeria Customs Service in foreign trade.", answer: "The service collects customs duty on goods entering and leaving the country. It checks goods and documents so that legal requirements are met. It prevents smuggling and the movement of prohibited goods. It clears goods for trade, and it records trade data for the government." },
    { number: 17, kind: "Theory", prompt: "Distinguish between customs duty and excise duty, giving one example of each.", answer: "Customs duty is charged on goods as they cross a country’s border, usually on imports, and it is collected at the border. Excise duty is a tax on certain goods produced or sold within the country, and it is usually paid by the manufacturer and built into the price. An example of customs duty is the duty on imported machinery. An example of excise duty is the duty on alcoholic drinks." },
    { number: 18, kind: "Theory", prompt: "Explain what smuggling is and describe two ways in which customs controls it.", answer: "Smuggling is the illegal movement of goods into or out of a country, usually to avoid paying duty or to avoid a legal control. Customs controls it by inspecting vehicles and cargo and by checking the documents that accompany goods. It also works with security agencies at the border to stop goods that are hidden or prohibited." },
    { number: 19, kind: "Theory", prompt: "Explain what is meant by export promotion, and describe two roles of the Nigerian Export Promotion Council.", answer: "Export promotion means taking deliberate steps to increase a country’s exports. Two roles of the Nigerian Export Promotion Council are providing exporters with information about foreign markets and buyers, and training exporters in export procedures and documentation. The council also organises trade fairs and helps exporters meet the standards that foreign buyers require." },
    { number: 20, kind: "Theory", prompt: "Explain why a country such as Nigeria promotes non-oil exports. Give two reasons.", answer: "First, non-oil exports reduce dependence on crude oil, whose price can fall sharply and cut the country’s income. Second, exports earn foreign exchange and create jobs in export industries such as agriculture, processed foods and manufacturing. Spreading exports across many products makes the economy more stable." },
  ] as PracticeQuestion[],
};
