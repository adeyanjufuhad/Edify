import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondCommerceWeek10: Lesson = {
  id: "ss2-second-commerce-week-10",
  week: "Week 10",
  title: "Transportation",
  subtitle: "What transportation is and why it matters, the forms of transport with their advantages and disadvantages, the documents used, and how to choose a means of transport.",
  source: "Written by Edify for the SS2 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define transportation and discuss its importance.",
    "Mention the forms of transportation and discuss the advantages and disadvantages of each.",
    "Identify the documents used in transportation, such as the bill of lading, airway bill and manifest.",
    "List and explain the factors to be considered when choosing a means of transportation.",
  ],
  sections: [
    {
      heading: "1. Meaning and importance of transportation",
      paragraphs: [
        "Transportation is the movement of goods and people from one place to another. Producers are often far from the consumers who buy their goods, so transport is needed to bring them together. A farmer in the north may grow the tomatoes that are sold in a southern city, and transport links the two.",
        "Transportation is important because it makes trade possible, opens new markets, reduces the cost of moving goods and creates jobs for drivers, pilots, dockworkers and many others. It also helps people to reach work, school and health services. A business with poor transport links finds it hard to reach its customers.",
      ],
    },
    {
      heading: "2. Forms of transportation",
      paragraphs: [
        "There are four main forms: land transport, which includes road and rail, water transport, which includes sea and inland waterways, air transport, and pipelines. Each form suits different goods and distances. The table shows the main points for each form.",
      ],
      table: {
        caption: "Forms of transportation",
        head: ["Form", "Advantages", "Disadvantages"],
        rows: [
          ["Road", "Door-to-door service and flexible routes", "Congestion, accidents and limited load per vehicle"],
          ["Rail", "Cheap and safe for bulk goods over long distances", "Needs fixed tracks, high cost to build and fixed routes"],
          ["Sea", "Cheapest for large, heavy cargo over long distances", "Slow, and depends on ports and weather"],
          ["Inland waterway", "Cheap for bulk goods along navigable rivers", "Few routes, and slow"],
          ["Air", "Fastest form, suited to perishable or high-value goods", "Expensive, and limited in the weight of cargo carried"],
          ["Pipeline", "Continuous and safe for oil and gas", "Very high cost to build, and used only for certain goods"],
        ],
      },
    },
    {
      heading: "3. Documents used in transportation",
      paragraphs: [
        "A bill of lading is issued by a shipping company. It is a receipt for the goods shipped and evidence of the contract to carry them. An airway bill is the document used for goods carried by air. A manifest is a list of the cargo carried on a ship, aircraft or vehicle, and it is checked by officers at the port or airport. A delivery note is given with goods to show what was sent, and the buyer signs it when the goods arrive.",
        "A consignment note is a document that accompanies goods sent by road or rail and gives details of the consignor, the consignee and the goods. The exact document used depends on the form of transport, so a student should match the document to the mode of transport.",
      ],
    },
    {
      heading: "4. Factors in choosing a means of transport",
      paragraphs: [
        "The first factor is cost, which includes the freight charge, insurance and handling. The second is speed. Perishable goods, such as fresh fish, need a fast and reliable route. The third is the nature of the goods, such as whether they are fragile, bulky, dangerous or heavy. The fourth is distance, since some forms of transport are better for long distances and others for short ones.",
        "Other factors include safety and security of the goods, reliability of the service, the availability of routes and infrastructure such as roads, ports and airports, and the insurance cover available. A business should weigh these factors together, rather than choosing on cost alone.",
      ],
      points: [
        "Cost of transport, including freight, insurance and handling",
        "Speed and reliability",
        "Nature of the goods: bulky, fragile, perishable or dangerous",
        "Distance and the route available",
        "Safety, security and insurance cover",
      ],
    },
    {
      heading: "5. Worked example",
      paragraphs: [
        "Mrs Bello buys 40 cartons of fresh tomatoes and wants them moved to a market 300 kilometres away. A haulier charges ₦5,000 for each carton, so the transport charge is 40 × ₦5,000 = ₦200,000. The haulier can deliver the goods the same day, which matters for fresh tomatoes. A slower option may cost less, but the speed reduces spoilage, which can be worth more than the difference in cost. This shows why cost and speed must be weighed together.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A bill of lading is a receipt for goods shipped and evidence of the contract to carry them.",
    "An airway bill is the document used for goods carried by air.",
    "A manifest lists the cargo carried on a ship, aircraft or vehicle.",
    "Air transport is the fastest form but is expensive and limited in the weight of cargo.",
    "Pipelines are used for oil and gas, not for ordinary goods.",
    "The choice of transport should weigh cost, speed, the nature of the goods and safety together.",
  ],
  summary:
    "Transportation moves goods and people between producers and consumers, which makes trade possible. The main forms are road, rail, sea, inland waterway, air and pipeline, each with its own advantages and disadvantages. Documents such as the bill of lading, airway bill, manifest and delivery note record the movement of goods. The choice of transport depends on cost, speed, the nature of the goods, distance, safety and the routes available.",
  quick: {
    intro: "Week 10 revision sheet. Transportation, its forms, documents and choice of transport.",
    blocks: [
      {
        heading: "1. Forms",
        points: [
          "Road: door-to-door. Rail: bulk over long distances, needs tracks.",
          "Sea: cheap for heavy cargo, slow. Air: fast, expensive, limited weight.",
          "Inland waterway: bulk along rivers. Pipeline: oil and gas.",
        ],
      },
      {
        heading: "2. Documents",
        points: [
          "Bill of lading: sea receipt and evidence of the contract.",
          "Airway bill: for goods carried by air.",
          "Manifest: list of cargo on a ship, aircraft or vehicle.",
          "Delivery note: shows goods sent, signed by the buyer on arrival.",
        ],
        warning: "The bill of lading is for sea transport. The airway bill is for air transport.",
      },
      {
        heading: "3. Choosing transport",
        points: [
          "Weigh cost, speed, nature of the goods, distance, safety and routes together.",
        ],
      },
    ],
    likely: [
      { question: "What is transportation?", answer: "The movement of goods and people from one place to another." },
      { question: "Which form of transport is fastest?", answer: "Air transport." },
      { question: "What is a bill of lading?", answer: "A receipt for goods shipped and evidence of the contract to carry them." },
      { question: "What is a manifest?", answer: "A list of the cargo carried on a ship, aircraft or vehicle." },
      { question: "Which form of transport is used for oil and gas?", answer: "Pipeline." },
      { question: "Why is speed important when choosing transport for tomatoes?", answer: "Fresh tomatoes spoil quickly, so a fast route reduces losses." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Transportation is best defined as", options: ["the printing of documents used by traders in exports", "the storage of goods in a warehouse", "the sale of goods to a retailer", "the movement of goods and people from one place to another"], answer: "D", explanation: "Transportation is the movement of goods and people from one place to another." },
    { number: 2, kind: "Objective", prompt: "The most suitable form of transport for heavy bulk cargo over a long distance by sea is", options: ["air transport", "sea transport", "road transport in small vehicles", "a pipeline for dry goods"], answer: "B", explanation: "Sea transport is the cheapest for large, heavy cargo over long distances, although it is slow." },
    { number: 3, kind: "Objective", prompt: "The fastest form of transportation, suited to perishable or high-value goods over long distances, is", options: ["inland waterway", "rail transport", "air transport", "pipeline"], answer: "C", explanation: "Air transport is the fastest form, although it is expensive and limited in the weight of cargo." },
    { number: 4, kind: "Objective", prompt: "A main advantage of road transport over rail transport is that road transport", options: ["is never affected by traffic jams or bad weather", "carries heavy bulk goods more cheaply over long distances", "gives door-to-door service on flexible routes", "runs to a fixed timetable on its own track"], answer: "C", explanation: "Road transport can reach almost any place on flexible routes, while rail depends on fixed tracks." },
    { number: 5, kind: "Objective", prompt: "A main disadvantage of rail transport is that it", options: ["depends on fixed tracks, which are costly to build", "must always carry passengers rather than goods", "needs an airport at every station along its line", "cannot be used in towns or cities"], answer: "A", explanation: "Rail needs fixed tracks, which are costly to build, and it cannot easily change its routes." },
    { number: 6, kind: "Objective", prompt: "Crude oil and natural gas are most often moved by", options: ["river barge", "pipeline", "air freight", "animal transport"], answer: "B", explanation: "Pipelines are a continuous and safe way to move oil and gas over land." },
    { number: 7, kind: "Objective", prompt: "A barge carrying grain along a navigable river is using", options: ["a pipeline built for crude oil only", "air transport", "rail transport", "inland waterway transport"], answer: "D", explanation: "Inland waterway transport uses rivers and canals for bulk goods, and it is cheap but slow." },
    { number: 8, kind: "Objective", prompt: "The list of the cargo carried on a ship, aircraft or vehicle is called a", options: ["manifest", "bill of exchange", "standing order", "letter of enquiry"], answer: "A", explanation: "A manifest lists the cargo carried, and officers check it at the port or airport." },
    { number: 9, kind: "Objective", prompt: "The document used for goods carried by air is the", options: ["bill of exchange for air cargo", "bill of lading", "delivery note issued at the airport", "airway bill"], answer: "D", explanation: "The airway bill is the document used for goods carried by air." },
    { number: 10, kind: "Objective", prompt: "A haulier charges ₦5,000 a carton to carry 40 cartons of tomatoes. The total transport charge is", options: ["₦45,000", "₦8,000", "₦200,000", "₦2,000,000"], answer: "C", explanation: "40 × ₦5,000 = ₦200,000." },
    { number: 11, kind: "Objective", prompt: "When a trader is choosing transport for fragile goods, the most important factor to check is", options: ["the number of seats in the vehicle", "the packing and handling the goods need", "the number of drivers at the depot", "the name of the transport company’s owner"], answer: "B", explanation: "Fragile goods need suitable packing and careful handling to arrive undamaged." },
    { number: 12, kind: "Objective", prompt: "Perishable goods such as fresh fish need a transport choice that gives priority to", options: ["the lowest possible insurance cover", "speed and reliability", "the longest possible route", "the heaviest load per trip"], answer: "B", explanation: "Perishable goods lose value quickly, so a fast and reliable route reduces spoilage." },
    { number: 13, kind: "Objective", prompt: "A main disadvantage of air transport is that it", options: ["is expensive and limited in the weight of cargo", "is too slow for most goods carried over long distances", "depends on navigable rivers", "is only used for passengers, never goods"], answer: "A", explanation: "Air transport is costly and the weight of cargo an aircraft can carry is limited." },
    { number: 14, kind: "Objective", prompt: "Transportation helps trade mainly by", options: ["making all goods the same", "removing the need for money", "fixing the price of goods in every market", "linking producers to consumers in different places"], answer: "D", explanation: "Transport brings goods from producers to consumers who may be far away, which makes trade possible." },
    { number: 15, kind: "Objective", prompt: "The document that the buyer signs on arrival of goods to show they were received is the", options: ["manifest", "bill of lading", "delivery note", "airway bill"], answer: "C", explanation: "A delivery note accompanies the goods and is signed by the buyer on arrival." },
    { number: 16, kind: "Theory", prompt: "Explain two ways in which transportation is important to businesses and to the economy.", answer: "Transportation makes trade possible by linking producers to consumers in different places, so that businesses can reach new markets. It also reduces the cost of moving goods and creates jobs for drivers, pilots, dockworkers and others." },
    { number: 17, kind: "Theory", prompt: "Compare road transport and rail transport, giving one advantage and one disadvantage of each.", answer: "Road transport gives door-to-door service on flexible routes, but it suffers from congestion and accidents, and each vehicle carries a limited load. Rail transport is cheap and safe for bulk goods over long distances, but it needs fixed tracks that are costly to build and cannot easily change its routes." },
    { number: 18, kind: "Theory", prompt: "Explain the purpose of a bill of lading and a manifest in the transport of goods.", answer: "A bill of lading is issued by a shipping company as a receipt for goods shipped and as evidence of the contract to carry them. A manifest is a list of the cargo carried on a ship, aircraft or vehicle, and it is checked by officers at the port or airport." },
    { number: 19, kind: "Theory", prompt: "Explain three factors a business should consider when choosing a means of transport.", answer: "The business should consider cost, including freight, insurance and handling. It should consider speed and reliability, especially for perishable goods. It should also consider the nature of the goods, such as whether they are fragile, bulky or dangerous, and whether the routes and facilities for the chosen form of transport are available." },
    { number: 20, kind: "Theory", prompt: "Explain why a trader might choose a faster and more expensive means of transport, using a named example.", answer: "A trader may choose a faster means of transport when the goods are perishable, because the speed reduces spoilage and may be worth more than the difference in cost. For example, Mrs Bello may pay more to move fresh tomatoes by road in one day, because a slower option would spoil part of the load." },
  ] as PracticeQuestion[],
};
