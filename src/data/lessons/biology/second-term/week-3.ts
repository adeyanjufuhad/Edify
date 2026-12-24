import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const bio2Week3: Lesson = {
  id: "ss1-second-biology-week-3",
  week: "Week 03",
  title: "Feeding mechanisms and enzymes",
  subtitle: "Compare how animals take in food, then learn how enzymes act on food, what affects them, and the named enzymes of the human gut.",
  source: "Written by Edify for the SS1 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the feeding mechanisms of grazers, filter feeders, piercing and sucking feeders, and nectar feeders.",
    "Explain the lock and key model and the effects of temperature and pH on enzymes.",
    "Name the enzymes of the human gut, where each is made, and its substrate and product.",
    "Describe a practical to test the effect of pH on an enzyme.",
  ],
  sections: [
    {
      heading: "1. Feeding mechanisms",
      paragraphs: [
        "Animals feed in different ways, and the mouthparts or body structures show how. A cow grazes: it wraps its tongue around grass, and bites and tears it against the dental pad. A baleen whale is a filter feeder: it takes in large amounts of sea water with small animals, then pushes the water out through the baleen plates, which trap the food. A mosquito is a piercing and sucking feeder: its mouthparts pierce the skin, and it sucks blood. A bird with a long, curved beak that probes flowers feeds on nectar.",
      ],
    },
    {
      heading: "2. Enzymes and their properties",
      paragraphs: [
        "Enzymes are biological catalysts. They are proteins that speed up reactions without being used up. Each enzyme has an active site with a specific shape. In the lock and key model, only a substrate with the matching shape fits the active site, and it forms an enzyme-substrate complex, which breaks into the product.",
        "Enzyme activity increases as temperature rises, up to an optimum, which for most human enzymes is about 37 °C. Above the optimum, the enzyme is denatured: heat breaks the bonds that hold its shape, so the active site changes and no longer fits the substrate. Denaturation is permanent. Each enzyme also has an optimum pH. Pepsin works best at about pH 2, while trypsin works best at about pH 8.",
      ],
      points: [
        "Lock and key: a specific active site fits a specific substrate.",
        "Optimum temperature for human enzymes: about 37 °C.",
        "Denaturation: a changed active site; permanent.",
      ],
      warning: "Heating an enzyme above its optimum does not simply stop it for a while. It can destroy its shape for good.",
    },
    {
      heading: "3. The digestive enzymes",
      paragraphs: [
        "Amylase is made in the salivary glands and the pancreas. It breaks starch into maltose. Maltase, made in the small intestine, breaks maltose into glucose. Pepsin is made in the stomach wall, and it breaks proteins into polypeptides at about pH 2. Trypsin is made in the pancreas, and it breaks proteins into peptides in the small intestine. Lipase is made in the pancreas, and it breaks fats into fatty acids and glycerol. Lactase, made in the small intestine, breaks lactose into glucose and galactose.",
      ],
      points: [
        "Amylase (saliva, pancreas): starch to maltose.",
        "Maltase (small intestine): maltose to glucose.",
        "Pepsin (stomach): proteins to polypeptides.",
        "Trypsin (pancreas): proteins to peptides.",
        "Lipase (pancreas): fats to fatty acids and glycerol.",
        "Lactase (small intestine): lactose to glucose and galactose.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Enzymes are proteins; each has a specific active site.",
    "Most human enzymes work best at about 37 °C.",
    "Pepsin works best at about pH 2; trypsin at about pH 8.",
    "Lipase is made in the pancreas and breaks fats into fatty acids and glycerol.",
    "Lactase breaks lactose into glucose and galactose.",
  ],
  summary:
    "Animals feed by grazing, filter feeding, piercing and sucking, or taking nectar. Enzymes are specific protein catalysts with an active site. Each has an optimum temperature and pH, and heat above the optimum denatures it permanently. The named digestive enzymes differ in where they are made, their substrate and their product.",
  quick: {
    intro: "Week 3 revision sheet. Feeding and enzymes.",
    blocks: [
      {
        heading: "1. Feeding",
        points: [
          "Grazing: cow. Filter feeding: baleen whale. Piercing and sucking: mosquito. Nectar: long beak.",
        ],
      },
      {
        heading: "2. Enzyme properties",
        points: [
          "Lock and key; optimum about 37 °C for human enzymes.",
          "Denaturation is permanent.",
        ],
        memory: "Pepsin pH 2; trypsin pH 8.",
      },
      {
        heading: "3. Named enzymes",
        points: [
          "Amylase: starch to maltose. Maltase: maltose to glucose.",
          "Pepsin: proteins to polypeptides. Trypsin: proteins to peptides.",
          "Lipase: fats to fatty acids and glycerol. Lactase: lactose to glucose and galactose.",
        ],
        warning: "Enzyme names: say where it is made, its substrate and its product.",
      },
    ],
    likely: [
      { question: "Which enzyme breaks down fats?", answer: "Lipase, made in the pancreas, which gives fatty acids and glycerol." },
      { question: "What is the optimum temperature of most human enzymes?", answer: "About 37 °C." },
      { question: "What is the product of lactase?", answer: "Glucose and galactose." },
      { question: "Why does a denatured enzyme not work?", answer: "Its active site has changed shape and no longer fits the substrate." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Enzymes are", options: ["inorganic catalysts made of metal salts", "hormones that travel in the blood to target organs", "minerals that the body needs in small amounts", "protein catalysts that speed up reactions"], answer: "D" },
    { number: 2, kind: "Objective", prompt: "According to the lock and key model, an enzyme's active site", options: ["changes shape to fit any substrate that comes near it", "has a specific shape that matches its substrate", "is used up in the reaction and must be replaced", "is found mainly in the stomach lining of animals"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "The optimum temperature of most human enzymes is about", options: ["100 °C", "60 °C", "37 °C", "0 °C"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "An enzyme is denatured at high temperature because", options: ["its active site changes shape and no longer fits the substrate", "its substrate evaporates from the reaction mixture", "it dissolves into the cytoplasm of the cell", "it becomes too acidic for the substrate to enter"], answer: "A" },
    { number: 5, kind: "Objective", prompt: "The optimum pH of pepsin is about", options: ["12", "9", "7", "2"], answer: "D" },
    { number: 6, kind: "Objective", prompt: "Amylase breaks down", options: ["starch to maltose", "fats to glycerol", "proteins to amino acids", "maltose to glucose"], answer: "A" },
    { number: 7, kind: "Objective", prompt: "Maltase converts maltose into", options: ["starch", "fatty acids", "galactose only", "glucose"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "Lactase breaks lactose into", options: ["maltose and fructose", "glucose and galactose", "fatty acids and glycerol", "amino acids"], answer: "B" },
    { number: 9, kind: "Objective", prompt: "Trypsin, made in the pancreas, digests", options: ["fats into fatty acids and glycerol", "starch into maltose in the small intestine", "proteins into peptides in the small intestine", "lactose into glucose and galactose"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "Lipase breaks fats into", options: ["amino acids and glucose", "fatty acids and glycerol", "maltose and glucose", "peptides"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Filter feeding is used by", options: ["a lion that hunts zebra on the plains", "a mosquito that pierces skin with its mouthparts", "a baleen whale that strains krill from sea water", "a cow that grazes grass with its tongue"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "A mosquito feeds by", options: ["filtering tiny food particles out of the water", "grazing on grass with its tongue and teeth", "piercing skin with its mouthparts and sucking blood", "chewing cud after a long meal of plants"], answer: "C" },
    { number: 13, kind: "Objective", prompt: "A grazing cow takes in grass by", options: ["sucking sap out of the grass through a tube", "filtering the grass out of the water with fine plates", "piercing the grass stems with sharp teeth", "wrapping its tongue around it and tearing it against the dental pad"], answer: "D" },
    { number: 14, kind: "Objective", prompt: "A graph of enzyme activity against temperature rises to a peak and then falls sharply. The fall shows", options: ["the enzyme being made", "more substrate being added", "the end of the reaction", "denaturation"], answer: "D" },
    { number: 15, kind: "Objective", prompt: "The enzyme that breaks proteins in the stomach is", options: ["pepsin", "trypsin", "maltase", "lactase"], answer: "A" },
    { number: 16, kind: "Theory", prompt: "Give the name, the place where it is made, the substrate and the product of the enzyme that digests fats.", answer: "Lipase. It is made in the pancreas. Its substrate is fats, and its products are fatty acids and glycerol." },
    { number: 17, kind: "Theory", prompt: "Explain why an enzyme works fastest at its optimum temperature, and why its activity falls above it.", answer: "Up to the optimum, a rise in temperature gives the enzyme and substrate molecules more kinetic energy, so they collide and react more often. Above the optimum, the enzyme is denatured. Its bonds break, the active site changes shape, and the substrate no longer fits, so the rate falls." },
    { number: 18, kind: "Theory", prompt: "Describe an experiment to investigate the effect of pH on the activity of amylase, using starch and iodine solution.", answer: "Add the same volume of amylase to buffer solutions at several pH values, such as 3, 5, 7 and 9, keeping the temperature at 37 °C. Add starch to each tube and, at regular intervals, place a drop of the mixture on a spotting tile with iodine. Record the time for the blue-black colour to disappear. The pH with the shortest time is the optimum." },
    { number: 19, kind: "Theory", prompt: "Explain why pepsin and trypsin work in different parts of the gut.", answer: "Pepsin is made in the stomach and works at about pH 2, where the acid is high. Trypsin is made in the pancreas and works in the small intestine at about pH 8, after the acidic food is neutralised by alkaline secretions. Each enzyme works best at its own optimum pH." },
    { number: 20, kind: "Theory", prompt: "Amylase is heated to 80 °C, cooled to 37 °C and added to starch. No reaction takes place. Explain why.", answer: "Heating to 80 °C denatured the amylase. The bonds that hold its shape broke, so the active site changed. When the enzyme was cooled, its shape did not return, so the active site no longer fits starch and no reaction occurs." },
  ] as PracticeQuestion[],
};
