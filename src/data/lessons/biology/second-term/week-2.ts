import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const bio2Week2: Lesson = {
  id: "ss1-second-biology-week-2",
  week: "Week 02",
  title: "Nutrition in mammals: diet, teeth and the gut",
  subtitle: "Read a mammal's dental formula, relate its teeth and gut to its diet, and follow how a ruminant breaks down tough plant material.",
  source: "Written by Edify for the SS1 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Write the dental formula of a mammal and count its teeth.",
    "Relate the teeth, jaws and gut of carnivores, herbivores and omnivores to their diets.",
    "Explain how a ruminant digests cellulose with the help of microbes.",
    "Describe the adaptations of the small intestine for absorption.",
  ],
  sections: [
    {
      heading: "1. Teeth and the dental formula",
      paragraphs: [
        "Mammals have four types of teeth: incisors for cutting, canines for tearing, premolars and molars for grinding. The dental formula shows how many of each type are in one half of the upper jaw and one half of the lower jaw. The upper numbers are given first, then the lower, in the order incisors, canines, premolars, molars. An adult human has I2/2 C1/1 PM2/2 M3/3, which is 32 teeth. A dog has I3/3 C1/1 P4/4 M2/3, which is 42 teeth.",
        "Carnivores have long, sharp canines and blade-like cheek teeth for cutting flesh. Herbivores have broad molars for grinding plants, and often a gap called the diastema between the incisors and the molars. A ruminant such as a cow has no upper incisors. Its lower incisors bite against a hard dental pad in the upper jaw.",
      ],
      points: [
        "Human: I2/2 C1/1 PM2/2 M3/3, total 32.",
        "Dog: I3/3 C1/1 P4/4 M2/3, total 42.",
        "Cow: I0/3 C0/1 P3/3 M3/3, total 32.",
      ],
    },
    {
      heading: "2. Digestion in a ruminant",
      paragraphs: [
        "Grass is rich in cellulose, but mammals cannot make the enzyme cellulase. A cow has a four-chambered stomach: the rumen, the reticulum, the omasum and the abomasum. The rumen contains bacteria and protozoa that produce cellulase, and they break cellulose down into smaller sugars and fatty acids that the cow can absorb. The cow chews the cud, which brings partly digested food back from the rumen to be chewed again. This breaks the plant material into smaller pieces for the microbes to act on. Only the abomasum, the true stomach, secretes pepsin and acid, and the food then passes into the small intestine.",
      ],
    },
    {
      heading: "3. Absorption in the small intestine",
      paragraphs: [
        "The small intestine is about six metres long, which gives a large distance for digestion and absorption. Its inner wall is covered in villi, and the cells of the villi have microvilli on their surface. Together these increase the surface area many times. Each villus has a thin wall, a rich blood supply to carry glucose and amino acids away, and a lacteal to carry fatty acids and glycerol into the lymphatic system.",
      ],
      points: [
        "Villi and microvilli: large surface area.",
        "Thin wall: a short distance for diffusion.",
        "Blood capillaries and lacteal: remove the absorbed food.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The human dental formula gives 32 teeth; the dog's gives 42.",
    "A cow has no upper incisors; its lower incisors press against a dental pad.",
    "Cellulase is made by microbes in the rumen, not by the cow.",
    "Only the abomasum secretes pepsin and acid.",
    "The small intestine is about six metres long, and its villi increase the surface area for absorption.",
  ],
  summary:
    "A dental formula gives the number of each tooth type in one half of each jaw. Carnivores have sharp canines and blade-like teeth; herbivores have broad molars and often a diastema. A ruminant digests cellulose with microbes in its rumen, and chews the cud. Villi and microvilli in the small intestine give a large surface area for absorption.",
  quick: {
    intro: "Week 2 revision sheet. Teeth, diet and the gut.",
    blocks: [
      {
        heading: "1. Dental formulas",
        points: [
          "Order: incisors, canines, premolars, molars; upper over lower.",
          "Human 32 teeth; dog 42; cow 32.",
        ],
      },
      {
        heading: "2. Diet and teeth",
        points: [
          "Carnivore: sharp canines. Herbivore: broad molars; diastema.",
        ],
      },
      {
        heading: "3. Ruminant and gut",
        points: [
          "Rumen microbes make cellulase. Cud chewing breaks food down.",
          "Villi and microvilli give a large surface area.",
        ],
        warning: "Mammals do not make cellulase themselves.",
      },
    ],
    likely: [
      { question: "What is the dental formula of an adult human?", answer: "I2/2 C1/1 PM2/2 M3/3, which gives 32 teeth." },
      { question: "Which organ of a cow makes cellulase?", answer: "None; the rumen microbes make it." },
      { question: "What is a diastema?", answer: "A gap between the incisors and the molars in herbivores." },
      { question: "What increases the surface area of the small intestine?", answer: "Villi and microvilli." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The dental formula of an adult human is", options: ["I2/2 C1/1 PM2/2 M3/3", "I3/3 C1/1 P4/4 M2/3", "I0/3 C0/1 P3/3 M3/3", "I1/1 C1/1 P1/1 M1/1"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "The total number of teeth in an adult human is", options: ["28", "32", "36", "42"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "The dental formula of an adult dog is I3/3 C1/1 P4/4 M2/3. Its total number of teeth is", options: ["42", "40", "36", "32"], answer: "A" },
    { number: 4, kind: "Objective", prompt: "Canines in a mammal are mainly used for", options: ["tearing flesh", "grinding plant food", "cutting grass", "chewing cud"], answer: "A" },
    { number: 5, kind: "Objective", prompt: "Broad molars in a herbivore are used for", options: ["grinding plant material into small pieces", "grasping prey before swallowing it whole", "biting off hair and feathers from its body", "sucking blood from the skin of its host"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "A gap between the incisors and the molars, called a diastema, is found in", options: ["carnivores such as lions and wolves", "herbivores such as horses and cattle", "humans and other omnivores with a mixed diet", "birds, which have no teeth at all"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "A ruminant such as a cow has a stomach with how many chambers?", options: ["one", "four", "two", "three"], answer: "B" },
    { number: 8, kind: "Objective", prompt: "Cellulose is digested in a cow's rumen mainly by", options: ["the cow's own cellulase", "pepsin in the abomasum", "bile salts", "bacteria and protozoa"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "Chewing the cud allows a ruminant to", options: ["digest protein in the mouth before the stomach", "produce milk in the mammary glands", "bring food back up for further chewing", "store extra water in the rumen"], answer: "C" },
    { number: 10, kind: "Objective", prompt: "The enzyme lipase is made in the pancreas and breaks down", options: ["starch", "fats", "maltose", "lactose"], answer: "B" },
    { number: 11, kind: "Objective", prompt: "Maltase, in the small intestine, changes maltose into", options: ["starch", "fatty acids", "glucose", "amino acids"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Bile is produced by the liver and stored in the", options: ["gall bladder", "pancreas", "stomach", "small intestine"], answer: "A" },
    { number: 13, kind: "Objective", prompt: "Bile does which of the following to fat?", options: ["digests it completely into glycerol and fatty acids", "breaks the glycerol off it so the fat can be absorbed", "emulsifies it into small droplets", "dissolves proteins so the body can absorb them"], answer: "C" },
    { number: 14, kind: "Objective", prompt: "The villi in the small intestine increase", options: ["the surface area for absorption", "the speed of peristalsis", "the volume of saliva", "the acidity of the gut"], answer: "A" },
    { number: 15, kind: "Objective", prompt: "A lion has sharp canines and blade-like cheek teeth because it", options: ["eats grass and plant matter that needs grinding", "grinds seeds and nuts with broad flat molars", "chews cud in the way a ruminant does", "tears and cuts flesh with its sharp canines"], answer: "D" },
    { number: 16, kind: "Theory", prompt: "Write the dental formula of a cow, which has no upper incisors, and find its total number of teeth. The cow's formula is I0/3 C0/1 P3/3 M3/3.", answer: "I0/3 C0/1 P3/3 M3/3. Upper half: 0 + 0 + 3 + 3 = 6. Lower half: 3 + 1 + 3 + 3 = 10. Total = 2 × 16 = 32 teeth." },
    { number: 17, kind: "Theory", prompt: "Explain how the rumen and cud chewing help a cow to digest grass.", answer: "The rumen contains microbes that produce cellulase, which breaks cellulose into smaller sugars and fatty acids that the cow can absorb. The cow regurgitates partly digested food and chews the cud, which breaks the plant material into smaller pieces, giving the microbes a larger surface to act on." },
    { number: 18, kind: "Theory", prompt: "Describe three adaptations of the small intestine for absorbing food.", answer: "It is long (about six metres), giving a large distance for absorption. Its wall has villi and microvilli, giving a large surface area. The villi have a thin wall, for a short diffusion distance, and a rich blood supply and lacteal, which carry the absorbed food away." },
    { number: 19, kind: "Theory", prompt: "Compare the teeth and gut of a carnivore with those of a herbivore.", answer: "A carnivore has sharp canines and blade-like cheek teeth for tearing and cutting flesh, and a short gut, since meat is easy to digest. A herbivore has broad molars for grinding plants, often a diastema, and a long gut or a fermentation chamber, since plant cellulose is hard to digest." },
    { number: 20, kind: "Theory", prompt: "Explain why a person who eats a meal very high in fat needs bile.", answer: "Fats do not mix with water, so they form large globules. Bile from the liver emulsifies the fat into small droplets, which gives a larger surface area for lipase from the pancreas to act on. Lipase then breaks the fat into fatty acids and glycerol, which can be absorbed." },
  ] as PracticeQuestion[],
};
