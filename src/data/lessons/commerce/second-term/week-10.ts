import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const ss1SecondCommerceWeek10: Lesson = {
  id: "ss1-second-commerce-week-10",
  week: "Week 10",
  title: "Airports and seaports in foreign trade",
  subtitle: "Explain the role of airports and seaports as entry and exit points for trade, the work of the Federal Airports Authority of Nigeria and the Nigerian Ports Authority, and the functions each port performs.",
  source: "Written by Edify for the SS1 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Explain why airports and seaports are important to foreign trade.",
    "State the correct name of the airport authority and describe its general functions.",
    "State the correct name of the ports authority and describe its general functions.",
    "Define berthing, pilotage, towage and dredging, and explain their importance to a seaport.",
    "Compare the cargo and functions of seaports and airports in foreign trade.",
  ],
  sections: [
    {
      heading: "1. Why ports and airports matter to trade",
      paragraphs: [
        "A seaport or airport is a gateway through which goods enter and leave a country. Without these gateways, imports could not arrive and exports could not be shipped. Most bulk imports and exports move by sea, because ships can carry very large quantities at a lower cost per tonne. Airports carry goods that must arrive quickly, or that are of high value and small size, and they carry passengers on international flights.",
        "Both kinds of gateway are places where customs officers check goods and documents, so the efficiency of a port or airport affects the cost and speed of all foreign trade.",
      ],
    },
    {
      heading: "2. The Federal Airports Authority of Nigeria",
      paragraphs: [
        "The Federal Airports Authority of Nigeria (FAAN) is the government agency that owns, operates and maintains the federal airports in Nigeria. Its work includes providing and maintaining runways, passenger terminals and cargo facilities, and providing services for airlines, passengers and cargo users. Examples of airports under federal control include Murtala Muhammed International Airport in Lagos and Nnamdi Azikiwe International Airport in Abuja.",
      ],
      points: [
        "Full name: Federal Airports Authority of Nigeria (FAAN).",
        "General function: provide, operate and maintain airport facilities and services.",
      ],
    },
    {
      heading: "3. The Nigerian Ports Authority",
      paragraphs: [
        "The Nigerian Ports Authority (NPA) is the government agency responsible for Nigeria’s seaports. It provides and maintains the port infrastructure, such as the wharves, berths and channels, and it arranges for the ports to be run in an orderly way. The authority oversees the major ports, which include the ports at Apapa and Tin Can Island in Lagos and the port at Port Harcourt.",
      ],
      points: [
        "Full name: Nigerian Ports Authority (NPA).",
        "General function: provide and maintain port infrastructure and ensure the ports run in an orderly way.",
      ],
    },
    {
      heading: "4. The functions of a seaport",
      paragraphs: [
        "Berthing means mooring a ship at a wharf or quay so that cargo can be loaded or unloaded. Pilotage is the guiding of a ship in and out of the port by a trained pilot who knows the channel. Towage is the help given by tugboats, which move ships safely into and out of their berths. Dredging is the deepening of the shipping channel, so that ships with a large draught can enter and leave safely.",
        "Cargo handling is the loading, unloading and movement of goods between ship and shore. Storage sheds and warehouses keep goods safe while they wait for customs clearance or collection. Container terminals handle cargo packed in standard metal containers. Customs clearance takes place at the port before the goods are released to the owner.",
      ],
      points: [
        "Berthing: mooring a ship at a wharf or quay.",
        "Pilotage: a trained pilot guides the ship through the channel.",
        "Towage: tugboats help the ship move safely.",
        "Dredging: the channel is deepened so ships can pass.",
      ],
    },
    {
      heading: "5. Seaports and airports compared",
      paragraphs: [
        "Seaports and airports serve trade in different ways. A seaport handles very large volumes of goods at a lower cost per unit, but the voyage takes longer. An airport handles goods that need speed and passengers who travel between countries, and it is often the faster route, although it is more costly per tonne.",
      ],
      table: {
        caption: "Seaports and airports in foreign trade",
        head: ["Feature", "Seaport", "Airport"],
        rows: [
          ["Main cargo", "Bulk goods, containers, crude oil, grain, cement", "Urgent, high-value or light goods"],
          ["Speed of transport", "Slower, because ships take time", "Faster, because aircraft are quick"],
          ["Cost per tonne", "Lower", "Higher"],
          ["Passengers", "Limited, mainly on ships", "Large numbers on international flights"],
          ["Authority", "Nigerian Ports Authority (NPA)", "Federal Airports Authority of Nigeria (FAAN)"],
        ],
      },
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The correct name of the airport authority is the Federal Airports Authority of Nigeria (FAAN).",
    "The correct name of the ports authority is the Nigerian Ports Authority (NPA).",
    "Berthing means mooring a ship at a wharf or quay for loading and unloading.",
    "Pilotage is the guiding of a ship in and out of port by a trained pilot.",
    "Dredging deepens the shipping channel so that ships can enter and leave safely.",
    "Most bulk imports and exports move by sea, while urgent and high-value goods often move by air.",
  ],
  summary:
    "Seaports and airports are the gateways through which Nigeria’s foreign trade passes. The Federal Airports Authority of Nigeria runs federal airports and their facilities, while the Nigerian Ports Authority provides and maintains the seaports. Seaports carry bulk goods at lower cost but more slowly, and berthing, pilotage, towage and dredging keep ships moving safely. Airports carry urgent and high-value goods and passengers more quickly, at a higher cost.",
  quick: {
    intro: "Week 10 revision sheet. The two authorities, the functions of a seaport, and how ports and airports differ.",
    blocks: [
      {
        heading: "1. The authorities",
        points: [
          "Federal Airports Authority of Nigeria (FAAN): federal airports and their facilities.",
          "Nigerian Ports Authority (NPA): seaports, wharves, berths and channels.",
        ],
      },
      {
        heading: "2. Seaport functions",
        points: [
          "Berthing: mooring a ship at a wharf. Pilotage: guiding the ship.",
          "Towage: tugboats help the ship. Dredging: deepening the channel.",
        ],
      },
      {
        heading: "3. Seaport and airport",
        points: [
          "Seaport: bulk cargo, lower cost, slower journey.",
          "Airport: urgent and high-value cargo, passengers, faster, higher cost.",
        ],
        warning: "Do not call them the Nigerian Airport Authority or the Nigerian Ports Authority of Lagos. Use the full correct names.",
      },
    ],
    likely: [
      { question: "What is the full name of FAAN?", answer: "The Federal Airports Authority of Nigeria." },
      { question: "What is the full name of NPA?", answer: "The Nigerian Ports Authority." },
      { question: "What does berthing mean?", answer: "Mooring a ship at a wharf or quay so that cargo can be loaded or unloaded." },
      { question: "What is pilotage?", answer: "Guiding a ship in and out of port by a trained pilot." },
      { question: "What is dredging?", answer: "Deepening the shipping channel so that ships can pass safely." },
      { question: "Why are airports used for some trade?", answer: "They move urgent and high-value goods quickly, and they carry passengers on international flights." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The Federal Airports Authority of Nigeria is responsible for", options: ["providing and maintaining runways and terminals","licensing private shipping and clearing firms","collecting customs duties at seaports and borders","running the national railway and road system"], answer: "A", explanation: "FAAN runs the federal airports and their facilities." },
    { number: 2, kind: "Objective", prompt: "The Nigerian Ports Authority is responsible for", options: ["all airports and airstrips in the country","Nigeria’s seaports and their port facilities","the national grid of electricity supply","the printing and issue of passports"], answer: "B", explanation: "NPA provides and maintains the seaports." },
    { number: 3, kind: "Objective", prompt: "Berthing means", options: ["inspecting a pilot’s licence", "booking a seat on an aircraft", "sending a bill to a shipper", "mooring a ship at a wharf or quay"], answer: "D", explanation: "A berthed ship is tied up so that cargo can be moved on or off." },
    { number: 4, kind: "Objective", prompt: "Pilotage refers to", options: ["guiding a ship in and out of a port", "training airline pilots", "painting the hulls of ships", "selling fuel at an airport"], answer: "A", explanation: "A trained pilot who knows the channel guides the ship safely." },
    { number: 5, kind: "Objective", prompt: "Towage is", options: ["the loading of containers onto lorries", "the transport of cargo by road", "help from tugboats in moving ships in a port", "a fee charged for storing goods"], answer: "C", explanation: "Tugboats move or steer large ships in confined waters." },
    { number: 6, kind: "Objective", prompt: "Dredging is", options: ["cleaning the passenger terminal building","deepening the channel so ships can pass safely","covering goods with marine insurance cover","packing goods in sealed standard containers"], answer: "B", explanation: "Dredging removes silt from the bottom of the channel." },
    { number: 7, kind: "Objective", prompt: "Cargo handling at a seaport means", options: ["flying cargo to buyers in other countries","selling tickets to passengers at the gate","loading and moving cargo between ship and shore","checking the health of the ships’ crews"], answer: "C", explanation: "Cargo handling is the physical work of moving goods at the port." },
    { number: 8, kind: "Objective", prompt: "Which cargo is most suited to air transport?", options: ["urgent, high-value goods needed quickly","bulk cement and grain in sacks","crude oil carried in large tankers","heavy machinery in long containers"], answer: "A", explanation: "Air is fast, so it suits goods where time matters more than cost." },
    { number: 9, kind: "Objective", prompt: "A container terminal at a seaport handles", options: ["letters and parcels sent by post","passengers travelling on the ships only","loose livestock and farm animals only","cargo packed in standard metal containers"], answer: "D", explanation: "Standard containers allow goods to be moved by ship, rail and road." },
    { number: 10, kind: "Objective", prompt: "A function of an international airport in foreign trade is", options: ["berthing oil tankers at the wharf for loading","handling air cargo and international passengers","dredging the shipping channel for ships","towing vessels into and out of a harbour"], answer: "B", explanation: "Airports handle both air cargo and passengers travelling between countries." },
    { number: 11, kind: "Objective", prompt: "Storage sheds and warehouses at a seaport are used to", options: ["park passenger cars and taxis at the gate","house the port authority’s head office","sell food and drinks to ships’ crews","keep cargo safe while it awaits clearance"], answer: "D", explanation: "Goods wait in the port’s storage until they are cleared and collected." },
    { number: 12, kind: "Objective", prompt: "Seaports are important to foreign trade mainly because", options: ["most bulk imports and exports move by sea","all imports are carried by air freight","seaports serve only passengers and crews","ships carry only passengers across the sea"], answer: "A", explanation: "Ships carry large volumes at a low cost per tonne." },
    { number: 13, kind: "Objective", prompt: "Airports need long runways so that", options: ["aircraft can take off and land safely with cargo","runways make it easier for ships to berth","cargo must be kept on the runway overnight","airline crews are paid by the port authority"], answer: "A", explanation: "Long runways give the aircraft room to take off and land safely when loaded." },
    { number: 14, kind: "Objective", prompt: "A customs officer at an airport checks goods to", options: ["check the health certificates of travellers","approve the fares charged by airlines","enforce customs laws and collect duty due","replace the airline ground staff"], answer: "C", explanation: "Customs applies the law to goods arriving at the airport." },
    { number: 15, kind: "Objective", prompt: "A seaport needs dredging mainly because", options: ["its wharves have been painted","silt has built up in the channel","too many passengers are waiting","its storage sheds are full"], answer: "B", explanation: "Silt settles in shipping channels over time, so they must be dredged to keep them deep enough for large ships." },
    { number: 16, kind: "Theory", prompt: "Give the full correct name of the airport authority and of the ports authority, and state one general function of each.", answer: "The airport authority is the Federal Airports Authority of Nigeria (FAAN). It provides and maintains airport facilities such as runways and terminals. The ports authority is the Nigerian Ports Authority (NPA). It provides and maintains port infrastructure, such as wharves, berths and channels, and it helps the ports run in an orderly way." },
    { number: 17, kind: "Theory", prompt: "Describe three functions of a seaport in foreign trade.", answer: "A seaport provides berths where ships can moor for loading and unloading. It handles cargo, moving goods between ship and shore, including container handling. It provides storage sheds and warehouses where goods wait for customs clearance or collection. Customs clearance also takes place at the port." },
    { number: 18, kind: "Theory", prompt: "Describe the role of an airport in foreign trade and name two types of cargo it handles well.", answer: "An airport is a gateway for goods and passengers travelling between countries. It handles air cargo and international passengers, and it is the faster route for goods that must arrive quickly. Two types of cargo it handles well are urgent goods and high-value goods, such as small, valuable items that need speedy delivery." },
    { number: 19, kind: "Theory", prompt: "Explain berthing, pilotage and dredging, and state why each is important to a seaport.", answer: "Berthing is mooring a ship at a wharf so that cargo can be loaded or unloaded, which keeps the ship’s time in port short. Pilotage is the guiding of a ship in and out of port by a trained pilot, which keeps it safe. Dredging is deepening the shipping channel so that large ships can enter and leave, which keeps the port open to them." },
    { number: 20, kind: "Theory", prompt: "Compare a seaport and an airport as points of entry for goods, using two differences.", answer: "First, a seaport carries very large volumes of bulk goods at a lower cost per tonne, but the journey takes longer. An airport carries urgent and high-value goods more quickly, but at a higher cost per tonne. Second, a seaport mainly handles cargo, while an airport also handles large numbers of passengers on international flights." },
  ] as PracticeQuestion[],
};
