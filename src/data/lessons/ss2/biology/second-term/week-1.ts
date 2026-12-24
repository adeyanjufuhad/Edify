import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondBiologyWeek1: Lesson = {
  id: "ss2-second-biology-week-1",
  week: "Week 01",
  title: "The digestive system",
  subtitle: "Trace food through the human alimentary canal, name the enzymes of digestion, and compare the digestive tracts of the earthworm, tapeworm, grasshopper and bird.",
  source: "Written by Edify for the SS2 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the alimentary canal of man and state the function of each main part.",
    "Name the digestive enzymes, where each is made, what it acts on and what it produces.",
    "Describe the digestive system of the earthworm, the tapeworm, man and the bird.",
    "State the similarities and differences between the alimentary tract of a bird and that of a grasshopper.",
    "Draw and label the alimentary tract of man and of a bird.",
  ],
  sections: [
    {
      heading: "1. The alimentary canal of man",
      paragraphs: [
        "The alimentary canal is a long tube from the mouth to the anus. Food enters at the mouth, where the teeth break it into small pieces and saliva moistens it. The food is swallowed into the pharynx and passes down the oesophagus by peristalsis, which is a wave of muscle contraction that pushes the food along.",
        "The stomach stores food and mixes it with gastric juice. The small intestine is about six metres long in an adult, and it is where most digestion and all the absorption of digested food takes place. The large intestine absorbs water and mineral salts, and the faeces are stored in the rectum before they leave through the anus.",
        "Three organs lie outside the canal but add secretions to it: the salivary glands, the liver and the pancreas. The gall bladder stores bile from the liver.",
      ],
      diagram: "Draw the alimentary canal as a long tube from mouth to anus. Label the mouth, pharynx, oesophagus, stomach, small intestine (duodenum, jejunum, ileum), large intestine (caecum with appendix, colon, rectum) and anus. Draw the liver, gall bladder and pancreas outside the tube, with their ducts joined to the duodenum.",
    },
    {
      heading: "2. Digestive enzymes and where they are made",
      paragraphs: [
        "Enzymes are biological catalysts. Each enzyme acts on one kind of substrate and produces a definite product. Learn the table below.",
        "Bile is not an enzyme. The liver makes bile and the gall bladder stores it. Bile breaks large fat globules into tiny droplets, a process called emulsification, so that lipase can act on a larger surface of fat. Bile is alkaline, and it helps to neutralise the acid from the stomach as it enters the duodenum.",
        "Example: a plate of jollof rice with fried plantain contains starch and fat. Starch is digested in the mouth and small intestine to maltose and then to glucose. Fat is emulsified by bile and digested by lipase to fatty acids and glycerol.",
      ],
      table: {
        caption: "Enzymes of digestion in man",
        head: ["Enzyme", "Made in", "Acts on", "Products"],
        rows: [
          ["Salivary amylase", "Salivary glands", "Starch", "Maltose"],
          ["Pepsin", "Stomach wall (gastric glands)", "Proteins", "Peptides"],
          ["Pancreatic amylase", "Pancreas", "Starch", "Maltose"],
          ["Trypsin", "Pancreas (secreted as trypsinogen)", "Proteins and peptides", "Peptides"],
          ["Pancreatic lipase", "Pancreas", "Fats", "Fatty acids and glycerol"],
          ["Maltase", "Lining of the small intestine", "Maltose", "Glucose"],
          ["Sucrase", "Lining of the small intestine", "Sucrose", "Glucose and fructose"],
          ["Lactase", "Lining of the small intestine", "Lactose", "Glucose and galactose"],
          ["Peptidases", "Lining of the small intestine", "Peptides", "Amino acids"],
        ],
      },
    },
    {
      heading: "3. Teeth and the dental formula",
      paragraphs: [
        "Man has four kinds of teeth. Incisors are chisel-shaped and cut food. Canines are pointed and tear food. Premolars and molars have broad surfaces and grind food. The dental formula records the number of each kind in one half of the upper jaw over one half of the lower jaw, in the order incisors, canines, premolars, molars.",
        "An adult human has the dental formula 2123/2123. Each half of the upper jaw has 2 incisors, 1 canine, 2 premolars and 3 molars, which is 8 teeth. There are four halves, so 4 × 8 = 32 permanent teeth in all.",
        "A child has milk teeth, which have no premolars. The formula is 2102/2102, and 2 + 1 + 0 + 2 = 5 teeth per half jaw, so 4 × 5 = 20 milk teeth. Care for the permanent teeth matters because they must last a lifetime.",
      ],
    },
    {
      heading: "4. Digestion in the earthworm and the tapeworm",
      paragraphs: [
        "The earthworm feeds on soil and decaying plant matter. Its alimentary canal is a straight tube from the mouth to the anus. The pharynx sucks in food, and the crop stores it. The muscular gizzard grinds the soil and food with small grains of sand, which the worm swallows. Digestion is completed in the intestine, which has a fold called the typhlosole to increase its surface area for absorption.",
        "The tapeworm lives in the intestine of a host, such as a pig or a man, and absorbs digested food through its body surface. It has no mouth, no alimentary canal and no anus. This is a clear example of a parasite that does not need its own digestive system, because the host has already digested the food.",
      ],
    },
    {
      heading: "5. The bird and the grasshopper",
      paragraphs: [
        "A bird has a beak and no teeth. Food passes down the oesophagus into the crop, a pouch where food is stored and softened. From the crop, food goes to the glandular stomach (proventriculus), where gastric juice is added, and then to the muscular gizzard, which grinds hard seeds with grit. The small intestine follows, then the short large intestine, which opens into the cloaca. Birds also have two caeca, which are small blind sacs at the junction of the small and large intestines.",
        "A grasshopper has strong mandibles that chew plant material. Its foregut has a crop and a gizzard, the gizzard having hard plates to grind food. The midgut is where digestion and absorption take place, and the hindgut absorbs water before the faeces are passed out through the anus.",
        "Similarities: both have a complete alimentary tract, with an opening for food at one end and an opening for faeces at the other, and both have a crop and a gizzard. Differences: the bird has a beak and no teeth, while the grasshopper has chewing mandibles. The bird has a cloaca, while the grasshopper has a separate anus.",
      ],
      points: [
        "Bird: beak, crop, proventriculus, gizzard, small intestine, caeca, large intestine, cloaca.",
        "Grasshopper: mandibles, crop, gizzard, midgut, hindgut, anus.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A tapeworm has no mouth and no alimentary canal. It absorbs digested food through its body surface.",
    "Bile contains no digestive enzymes. It emulsifies fats so that lipase can act on them.",
    "Pepsin works in the acid of the stomach and breaks proteins into peptides.",
    "The adult human dental formula is 2123/2123, which gives 32 permanent teeth.",
    "Trypsin is made in the pancreas, and maltase is made in the lining of the small intestine.",
    "A bird has a beak and no teeth, and its gizzard grinds food.",
  ],
  summary:
    "Food passes through the alimentary canal, where enzymes from the salivary glands, stomach, pancreas and intestinal wall digest starch, proteins and fats. Bile from the liver emulsifies fats but has no enzymes. The adult human dental formula is 2123/2123, giving 32 teeth. The earthworm and the bird have a crop and a gizzard, while the tapeworm absorbs food through its body surface.",
  quick: {
    intro: "Week 1 revision sheet. The alimentary canal, enzymes, teeth and the digestive tracts of the animals in the scheme.",
    blocks: [
      {
        heading: "1. The alimentary canal and its glands",
        points: [
          "Order: mouth, pharynx, oesophagus, stomach, small intestine, large intestine, rectum, anus.",
          "Liver makes bile. Gall bladder stores it. Pancreas makes pancreatic juice.",
        ],
      },
      {
        heading: "2. Enzymes",
        points: [
          "Pepsin: stomach wall, proteins to peptides.",
          "Lipase (pancreas): fats to fatty acids and glycerol.",
          "Maltase, sucrase, lactase: made in the small intestine wall.",
        ],
        warning: "Bile has no enzymes. Do not list it as one.",
      },
      {
        heading: "3. Teeth and animals",
        points: [
          "Adult dental formula: 2123/2123, which is 32 teeth.",
          "Bird: beak, crop, gizzard. Grasshopper: mandibles, crop, gizzard.",
          "Tapeworm: no alimentary canal, absorbs food through the body surface.",
        ],
      },
    ],
    likely: [
      { question: "Which enzyme digests proteins in the stomach?", answer: "Pepsin, made in the stomach wall." },
      { question: "Where is lactase made?", answer: "In the lining of the small intestine." },
      { question: "What is the adult human dental formula?", answer: "2123/2123, giving 32 teeth." },
      { question: "Why does a tapeworm not need a digestive system?", answer: "It lives in a host and absorbs digested food through its body surface." },
      { question: "What is the function of bile in fat digestion?", answer: "It emulsifies fats into small droplets so that lipase can act on them." },
      { question: "Which organ in a bird grinds hard seeds?", answer: "The muscular gizzard, with grit." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The enzyme in saliva that changes starch into maltose is", options: ["pepsin", "salivary amylase", "trypsin", "lactase"], answer: "B", explanation: "Salivary amylase is made in the salivary glands and begins starch digestion in the mouth, producing maltose." },
    { number: 2, kind: "Objective", prompt: "Pepsin is made in the", options: ["stomach wall", "pancreas", "liver", "small intestine"], answer: "A", explanation: "The gastric glands in the stomach wall make pepsin in an inactive form that is activated by acid." },
    { number: 3, kind: "Objective", prompt: "Pepsin acts on", options: ["starch", "fats", "proteins", "lactose"], answer: "C", explanation: "Pepsin breaks proteins into shorter chains called peptides. It works best in the acid conditions of the stomach." },
    { number: 4, kind: "Objective", prompt: "The main effect of hydrochloric acid in the stomach is to", options: ["absorb vitamins", "digest starch into maltose", "emulsify fats", "lower the pH and activate pepsinogen"], answer: "D", explanation: "Hydrochloric acid gives the stomach a pH of about 2, kills many bacteria, and converts pepsinogen to active pepsin." },
    { number: 5, kind: "Objective", prompt: "Bile is produced in the", options: ["gall bladder", "liver", "pancreas", "duodenum"], answer: "B", explanation: "The liver makes bile. The gall bladder only stores it until it is needed in the duodenum." },
    { number: 6, kind: "Objective", prompt: "The main function of bile in digestion is to", options: ["break down starch into maltose", "convert fats into glycerol only", "change proteins into amino acids", "emulsify fats so that lipase can act on them"], answer: "D", explanation: "Bile breaks large fat globules into small droplets. It contains no enzymes, so it does not digest fat directly." },
    { number: 7, kind: "Objective", prompt: "The enzyme maltase acts on maltose and produces", options: ["galactose", "fructose", "glucose", "amino acids"], answer: "C", explanation: "Maltose is made of two glucose units. Maltase splits it into two molecules of glucose." },
    { number: 8, kind: "Objective", prompt: "Lactase acts on lactose and produces", options: ["glucose and galactose", "glucose and fructose", "two molecules of maltose", "fatty acids and glycerol"], answer: "A", explanation: "Lactose is a sugar made of glucose and galactose. Lactase splits it into these two simple sugars." },
    { number: 9, kind: "Objective", prompt: "Sucrase acts on sucrose and produces", options: ["two molecules of glucose", "glucose and galactose", "glucose and fructose", "amino acids"], answer: "C", explanation: "Sucrose is made of one glucose and one fructose unit. Sucrase splits it into these two sugars." },
    { number: 10, kind: "Objective", prompt: "Pancreatic lipase acts on fats and produces", options: ["maltose", "glucose and fructose", "amino acids", "fatty acids and glycerol"], answer: "D", explanation: "Lipase splits fat into fatty acids and glycerol. It is made in the pancreas and acts in the small intestine." },
    { number: 11, kind: "Objective", prompt: "Villi in the small intestine give its lining a larger", options: ["store of bile", "surface area for absorption", "volume of gastric juice", "rate of chewing"], answer: "B", explanation: "Villi are finger-like folds covered with microvilli. Together they give a very large surface area for absorbing digested food." },
    { number: 12, kind: "Objective", prompt: "The dental formula of an adult human is", options: ["2123/2123", "2132/2132", "1123/1123", "2122/2122"], answer: "A", explanation: "Each half of the upper jaw has 2 incisors, 1 canine, 2 premolars and 3 molars, so the formula is 2123/2123." },
    { number: 13, kind: "Objective", prompt: "The teeth used for cutting food are the", options: ["premolars", "canines", "incisors", "molars"], answer: "C", explanation: "Incisors are chisel-shaped and cut food. Canines are pointed and tear, and molars and premolars grind." },
    { number: 14, kind: "Objective", prompt: "The muscular organ in an earthworm that grinds soil and food is the", options: ["crop", "gizzard", "pharynx", "mouth"], answer: "B", explanation: "The gizzard is muscular and contains grit, which grinds the soil and food. The crop only stores food." },
    { number: 15, kind: "Objective", prompt: "A tapeworm absorbs its digested food", options: ["through its mouth", "through its body surface", "through a gizzard", "through its anus"], answer: "B", explanation: "The tapeworm has no alimentary canal. It absorbs digested food from the host through its body surface." },
    { number: 16, kind: "Theory", prompt: "Describe the route of food through the alimentary canal of man from the mouth to the anus. Name the main part at each stage.", answer: "Food enters at the mouth, where the teeth cut and grind it and saliva moistens it. It is swallowed into the pharynx and passes down the oesophagus by peristalsis to the stomach. In the stomach it is mixed with gastric juice. It then passes into the small intestine, where digestion is completed and absorption takes place. Undigested material passes to the large intestine, where water is absorbed, and it is stored in the rectum before leaving through the anus." },
    { number: 17, kind: "Theory", prompt: "Compare the alimentary tract of a bird with that of a grasshopper. Give one similarity and one difference.", answer: "Similarity: both have a complete tract, with an opening for food at one end and an opening for faeces at the other, and both have a crop and a gizzard for storing and grinding food. Difference: a bird has a beak and no teeth, while a grasshopper has mandibles that chew plant material. The bird also ends in a cloaca, whereas the grasshopper has a separate anus." },
    { number: 18, kind: "Theory", prompt: "Explain why bile is needed for the digestion of fats even though bile contains no digestive enzymes.", answer: "Fats do not dissolve in water, so they form large globules. Bile emulsifies these globules into many tiny droplets, which gives lipase a much larger surface area to act on. Lipase then splits the fats into fatty acids and glycerol. Without bile, fat digestion would be much slower and less complete." },
    { number: 19, kind: "Theory", prompt: "Explain why a tapeworm does not need a mouth or a digestive system of its own.", answer: "The tapeworm lives in the intestine of a host and bathes in food that the host has already digested. It absorbs the digested food through its body surface, so it needs no mouth, alimentary canal or anus." },
    { number: 20, kind: "Theory", prompt: "Draw and label the alimentary canal of a bird, showing the crop, gizzard and cloaca. Give the function of the gizzard.", answer: "The labelled drawing shows mouth or beak, oesophagus, crop, glandular stomach (proventriculus), muscular gizzard, small intestine, caeca, large intestine and cloaca. The gizzard is a muscular organ with grit that grinds hard food such as seeds." },
  ] as PracticeQuestion[],
};
