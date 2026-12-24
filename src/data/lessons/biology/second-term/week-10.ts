import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const bio2Week10: Lesson = {
  id: "ss1-second-biology-week-10",
  week: "Week 10",
  title: "Relevance of Biology to agriculture II: animals, pests and processing",
  subtitle: "Look at rearing animals, controlling pests without harming the environment, and using microbes to preserve and process food.",
  source: "Written by Edify for the SS1 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe livestock husbandry and what cattle, poultry and other animals provide.",
    "Compare chemical and biological control of pests, and describe integrated pest management.",
    "Explain how salting, drying, smoking and pickling preserve food.",
    "Describe how yeast and lactic acid bacteria are used in food processing.",
  ],
  sections: [
    {
      heading: "1. Livestock",
      paragraphs: [
        "Livestock husbandry is the rearing and care of farm animals. Cattle provide milk, meat and hides. Poultry provide eggs and meat. Good husbandry means providing feed, clean water, shelter, and protection from disease, which keeps animals healthy and productive.",
      ],
    },
    {
      heading: "2. Pests and their control",
      paragraphs: [
        "A pest is an organism that damages crops or livestock, or spreads disease. Chemical pesticides kill pests quickly, but they can also harm non-target organisms, such as bees and the natural predators of the pest. Biological control uses natural enemies of the pest, such as a predator or parasite, to keep its numbers down. Ladybirds, for example, eat aphids. Integrated pest management combines methods: it uses biological control and resistant crop varieties first, and uses a chemical only when the pest reaches a level that causes damage.",
      ],
      points: [
        "Chemical control: fast, but harms non-target organisms.",
        "Biological control: a natural enemy, such as a ladybird eating aphids.",
        "Integrated pest management: several methods, with chemicals only when needed.",
      ],
    },
    {
      heading: "3. Preserving and processing food",
      paragraphs: [
        "Salting and drying remove the water that microbes need, which stops them growing. Salting works by osmosis: the salt draws water out of the microbes' cells. Smoking dries food and adds chemicals that kill microbes. Pickling in vinegar makes food too acidic for most microbes. Yeast ferments sugar in the absence of oxygen to produce ethanol and carbon dioxide; in bread making, the carbon dioxide makes the dough rise. Lactic acid bacteria turn lactose in milk into lactic acid, which thickens the milk and makes yoghurt.",
      ],
      points: [
        "Salting and drying: remove water.",
        "Smoking: dries and adds microbe-killing chemicals.",
        "Yeast fermentation: ethanol and carbon dioxide.",
      ],
    },
    {
      heading: "4. Hygiene and feed in dairy and poultry",
      paragraphs: [
        "Good hygiene keeps livestock healthy and protects the food they produce. Cows should be milked in a clean place, and the milk should be cooled quickly. Pasteurising milk by heating it to a set temperature for a set time kills harmful bacteria. Poultry houses need dry litter, clean drinking water and regular cleaning, because damp conditions help disease to spread.",
        "Feed must be balanced. A laying hen needs protein for eggshell and egg white, and calcium for a strong shell. A dairy cow needs grass, hay and extra concentrate to give enough energy for milk production. Feeding too little reduces yield, while spoiled feed can make the animal ill.",
      ],
      points: [
        "Clean milking and cooling keep milk safe.",
        "Laying hens need protein and calcium.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Cattle provide milk, meat and hides; poultry provide eggs and meat.",
    "Chemical pesticides can harm bees and natural predators.",
    "Ladybirds are a biological control of aphids.",
    "Salting works by osmosis, drawing water out of microbes.",
    "Yeast in the absence of oxygen produces ethanol and carbon dioxide.",
  ],
  summary:
    "Livestock provide milk, meat, eggs and hides when well cared for. Biological control uses natural enemies, and integrated pest management uses chemicals only when needed. Salting, drying, smoking and pickling preserve food by removing water or making it hostile to microbes. Yeast and lactic acid bacteria are used in bread and yoghurt.",
  quick: {
    intro: "Week 10 revision sheet. Animals, pests and food processing.",
    blocks: [
      {
        heading: "1. Livestock",
        points: [
          "Cattle: milk, meat, hides. Poultry: eggs, meat.",
        ],
      },
      {
        heading: "2. Pests",
        points: [
          "Biological control: natural enemies. IPM: several methods.",
        ],
        warning: "Pesticides can harm bees and natural predators.",
      },
      {
        heading: "3. Preservation",
        points: [
          "Salting and drying remove water. Pickling makes food acidic.",
          "Yeast: ethanol and CO₂. Lactic acid bacteria: yoghurt.",
        ],
      },
    ],
    likely: [
      { question: "What is biological control of a pest?", answer: "Using a natural enemy of the pest, such as a predator or parasite." },
      { question: "How does salting preserve food?", answer: "Salt draws water out of microbes by osmosis, so they cannot grow." },
      { question: "What products does yeast make when it ferments sugar?", answer: "Ethanol and carbon dioxide." },
      { question: "Which bacteria make yoghurt?", answer: "Lactic acid bacteria, which turn lactose into lactic acid." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Livestock husbandry means", options: ["growing crops in water tanks without any soil", "treating the soil with lime and fertiliser each year", "rearing and caring for animals on a farm", "catching wild fish from rivers for sale in markets"], answer: "C" },
    { number: 2, kind: "Objective", prompt: "A pest is an organism that", options: ["damages crops or livestock, or spreads disease", "is useful to humans on the farm and in the home", "lives as a predator of fish in a river and lakes", "is a fertiliser that adds nitrogen to the crop soil"], answer: "A" },
    { number: 3, kind: "Objective", prompt: "Biological control of pests uses", options: ["chemical sprays that kill every insect in the field", "natural enemies, such as predators or parasites, of the pest", "heat treatment that kills the pests in the soil", "plant hormones that stop the pests from feeding"], answer: "B" },
    { number: 4, kind: "Objective", prompt: "Pesticides can harm", options: ["the sunlight that reaches the leaves of the crop", "non-target organisms such as bees and natural predators", "the farm machinery and the buildings on the farm", "the rainfall that falls on the field each season"], answer: "B" },
    { number: 5, kind: "Objective", prompt: "Integrated pest management combines several methods and uses chemical pesticides", options: ["as the main method, applied every time a pest is seen", "on a fixed calendar, whether or not pests are present", "only when the pest reaches a level that causes damage", "in place of all other methods, to save time and labour"], answer: "C" },
    { number: 6, kind: "Objective", prompt: "Salting preserves food because the salt", options: ["kills all the plants that grow on the food surface", "heats the food so that it cooks slowly over time", "draws water out of microbes by osmosis", "adds nutrients that the microbes cannot use"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "Drying preserves food by", options: ["increasing its water content", "adding sugar", "freezing it", "removing water that microbes need"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "Smoking food preserves it because the smoke", options: ["adds water to the food so it stays soft for longer", "adds nitrogen to the food so that it keeps its colour", "kills the plants that grow near the smoking shed", "dries the food and contains chemicals that kill microbes"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Yeast fermenting sugar without oxygen produces", options: ["oxygen and water, which the yeast releases as it grows", "ethanol and carbon dioxide, which make the dough rise", "lactic acid, which makes the dough sour and flat", "methane gas that is released by the fermenting dough"], answer: "B" },
    { number: 10, kind: "Objective", prompt: "Making yoghurt uses", options: ["yeast that ferments the lactose into alcohol", "fungi that produce oxygen while they grow in milk", "lactic acid bacteria that turn lactose into lactic acid", "viruses that break down the proteins in the milk"], answer: "C" },
    { number: 11, kind: "Objective", prompt: "Silage is made by", options: ["drying grass in the sun for several days until crisp", "anaerobic fermentation of grass stored airtight", "freezing fresh grass in large blocks in a freezer", "burning dry grass to make ash for the soil"], answer: "B" },
    { number: 12, kind: "Objective", prompt: "Insect pests of stored grain are controlled by", options: ["spreading the grain on wet ground", "leaving the grain open to rain", "adding water to the grain", "keeping the grain dry in airtight storage"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "Rearing cattle gives", options: ["meat and bones, which are sold to butchers", "milk, meat and hides", "eggs and feathers, which are sold to hatcheries", "wool and honey, which are sold to spinners"], answer: "B" },
    { number: 14, kind: "Objective", prompt: "Poultry farming produces", options: ["milk and cheese from the flock", "eggs and meat", "wool and fleece for the textile trade", "honey and wax for candles"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "Which of these is a pest of crops?", options: ["a ladybird that eats aphids", "an earthworm in the soil", "a bee pollinating flowers", "a locust swarm that eats leaves"], answer: "D" },
    { number: 16, kind: "Theory", prompt: "Explain how biological control works, giving one example.", answer: "Biological control uses a natural enemy of a pest to reduce its numbers. For example, ladybirds eat aphids, so releasing or encouraging ladybirds reduces the aphid population without using a chemical pesticide that might harm other organisms." },
    { number: 17, kind: "Theory", prompt: "Describe two problems that result from overuse of chemical pesticides.", answer: "Pesticides kill non-target organisms, such as bees, which are needed for pollination, and the natural predators of pests. Pests can also become resistant to the pesticide, so the pesticide stops working and stronger doses are needed." },
    { number: 18, kind: "Theory", prompt: "Explain how food can be preserved by pickling in vinegar.", answer: "Vinegar is an acid, so the food becomes too acidic for most microbes, which cannot grow or reproduce well at low pH. Pickled food therefore lasts much longer than fresh food." },
    { number: 19, kind: "Theory", prompt: "Explain why yeast is used in bread making, and name the product that makes the dough rise.", answer: "Yeast ferments the sugars in the dough, producing carbon dioxide and ethanol. The carbon dioxide forms bubbles in the dough, which make it rise. The ethanol evaporates during baking." },
    { number: 20, kind: "Theory", prompt: "Describe how silage is made, and explain why it is useful for livestock.", answer: "Freshly cut grass is packed tightly into an airtight silo. Bacteria ferment the sugars in the grass without oxygen, producing lactic acid, which lowers the pH and preserves the grass. The silage can be stored and fed to livestock in the dry season, when fresh grass is short." },
  ] as PracticeQuestion[],
};
