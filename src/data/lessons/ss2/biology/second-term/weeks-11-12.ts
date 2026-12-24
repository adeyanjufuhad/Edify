import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondBiologyWeeks1112: Lesson = {
  id: "ss2-second-biology-weeks-11-12",
  week: "Weeks 11–12",
  title: "Revision and examination practice",
  subtitle: "A review of the whole second term, from digestion and transport to reproduction, with new questions in the style of a school examination.",
  source: "Written by Edify for the SS2 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the main organs, enzymes and products of the digestive system and of the animals studied in the term.",
    "Explain the transport of materials in mammals and plants, using the heart, blood vessels, xylem and phloem.",
    "Solve the calculations of the term: surface area ratio, cardiac output, chromosome numbers and transpiration balance.",
    "Describe the stages of mitosis and meiosis and the reproductive events in vertebrates.",
    "Answer theory questions in full sentences, with a clear order of ideas and correct units.",
  ],
  sections: [
    {
      heading: "1. Digestion and nutrition",
      paragraphs: [
        "Food is digested in the alimentary canal by enzymes made in the salivary glands, the stomach wall, the pancreas and the lining of the small intestine. Salivary amylase starts starch digestion in the mouth. Pepsin works in the acid of the stomach, where hydrochloric acid gives a pH of about 2. The pancreas makes amylase, trypsin and lipase. The small intestine lining makes maltase, sucrase, lactase and peptidases.",
        "Bile is made in the liver and stored in the gall bladder. It has no enzymes, but it emulsifies fats so that lipase can act on them. The villi of the small intestine absorb the products. Glucose and amino acids enter the blood capillaries, and fatty acids and glycerol enter the lacteals.",
      ],
    },
    {
      heading: "2. Feeding and the animals of the term",
      paragraphs: [
        "Feeding habits include herbivory, carnivory, omnivory, detritivory, scavenging, parasitism and filter feeding. Teeth and mouthparts show the diet. A lion's canines kill and tear flesh, a cow's flat molars grind grass, and a flamingo's lamellae trap small organisms.",
        "The earthworm has a gizzard with grit, and an intestine with a typhlosole that increases the surface area. The grasshopper has mandibles that chew plant material. The bird has a beak, a crop and a gizzard, and no teeth. The tapeworm has no alimentary canal and absorbs its food through its body surface.",
      ],
      table: {
        caption: "Dental formulae used in the term",
        head: ["Animal", "Teeth", "Formula", "Total"],
        rows: [
          ["Adult man", "Permanent", "2123/2123", "32"],
          ["Child", "Milk teeth", "2102/2102", "20"],
        ],
      },
    },
    {
      heading: "3. Transport in mammals and plants",
      paragraphs: [
        "A large organism needs a transport system because its surface area to volume ratio is small. The mammalian heart has four chambers. The right side pumps blood to the lungs, and the left side pumps blood through the aorta to the body. Valves prevent backflow. Arteries carry blood away from the heart under high pressure, veins carry blood back at low pressure, and capillaries are one cell thick.",
        "In plants, root hairs absorb water by osmosis and mineral ions by active transport. Transpiration pull and cohesion move water up the xylem, and sugars move from sources to sinks in the phloem by mass flow. Transpiration is greater in bright, warm, dry and windy conditions.",
        "Worked example: a plant loses 200 cm³ of water in a day and takes in 150 cm³ through its roots. The net loss is 200 − 150 = 50 cm³, and the plant will wilt if this continues.",
      ],
    },
    {
      heading: "4. Cell division and reproduction",
      paragraphs: [
        "Mitosis has the stages prophase, metaphase, anaphase and telophase, followed by cytokinesis. It produces two identical diploid cells. Meiosis has two divisions and produces four haploid cells. Crossing over happens in prophase I, and homologous chromosomes separate in anaphase I. Worked example: a cell with 2n = 8 gives gametes with 4 chromosomes each.",
        "In man, sperm are made in the testes and stored in the epididymis. The ovum is released at ovulation and fertilised in the oviduct. The zygote implants in the uterus about a week later. The placenta exchanges materials without mixing the two bloods, and birth is started by oxytocin. Fish and amphibians usually fertilise externally, while reptiles, birds and mammals fertilise internally.",
      ],
    },
    {
      heading: "5. Practical work and how to answer",
      paragraphs: [
        "In practical work, wear gloves and eye protection, do not taste specimens, and wash the hands and tray afterwards. A biological drawing uses a sharp HB pencil, single clean lines, no shading, straight label lines that do not cross, and a title. Magnification is the size of the drawing divided by the actual size, in the same unit.",
        "In a theory answer, give the points in a clear order and use the correct term. Say the name of the structure, what it does and why it matters. Give units for every measurement and check the arithmetic a second time.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Pepsin works in acid, at a pH of about 2, and breaks proteins into peptides.",
    "Bile has no enzymes, but it emulsifies fats.",
    "The adult dental formula is 2123/2123, and the milk-tooth formula is 2102/2102.",
    "The pulmonary artery carries deoxygenated blood, and the pulmonary vein carries oxygenated blood.",
    "Crossing over happens in prophase I of meiosis, and in no stage of mitosis.",
    "The placenta keeps the blood of the mother and foetus separate.",
  ],
  summary:
    "The term covers digestion by enzymes from several glands, feeding structures that match diet, and transport by blood in mammals and by xylem and phloem in plants. Mitosis gives two identical diploid cells, while meiosis gives four haploid cells that differ genetically. Reproduction in vertebrates depends on whether fertilisation is external or internal, and on how the embryo is fed.",
  quick: {
    intro: "Revision sheet for weeks 11 and 12. Key facts from the whole term, checked against the examination style.",
    blocks: [
      {
        heading: "1. Digestion and transport",
        points: [
          "Amylase: starch to maltose. Pepsin: proteins to peptides. Lipase: fats to fatty acids and glycerol.",
          "Heart: right side to lungs, left side to the body. Xylem: water. Phloem: sugars.",
        ],
        warning: "Bile has no enzymes.",
      },
      {
        heading: "2. Division and reproduction",
        points: [
          "Mitosis: two diploid cells. Meiosis: four haploid cells.",
          "Fish and frogs: external fertilisation. Birds, reptiles and mammals: internal.",
        ],
      },
      {
        heading: "3. Calculations",
        points: [
          "Magnification = size of drawing ÷ actual size.",
          "Cardiac output = stroke volume × heart rate.",
        ],
      },
    ],
    likely: [
      { question: "What is the pH of the stomach where pepsin works?", answer: "About 2." },
      { question: "Name the enzyme that digests lactose.", answer: "Lactase." },
      { question: "What is the cardiac output with a stroke volume of 60 cm³ and a heart rate of 75 per minute?", answer: "4500 cm³ per minute." },
      { question: "How many cells does meiosis produce from one cell?", answer: "Four." },
      { question: "Why does an organism need a transport system?", answer: "Its surface area to volume ratio is too small for diffusion to supply all its cells." },
      { question: "What is the dental formula of an adult human?", answer: "2123/2123, giving 32 teeth." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which of these is NOT a function of the large intestine?", options: ["forming faeces", "absorbing water", "digesting starch to maltose", "absorbing mineral salts"], answer: "C", explanation: "Starch is digested in the mouth and small intestine. The large intestine absorbs water and mineral salts, and it forms and stores faeces." },
    { number: 2, kind: "Objective", prompt: "The fold in the intestine of an earthworm that increases the surface area for absorption is the", options: ["caecum", "villus", "lamella", "typhlosole"], answer: "D", explanation: "The typhlosole is a longitudinal fold in the earthworm's intestine, which increases the absorptive surface." },
    { number: 3, kind: "Objective", prompt: "The pH of the stomach where pepsin works is about", options: ["12", "7", "9", "2"], answer: "D", explanation: "Hydrochloric acid makes the stomach very acidic, with a pH of about 2." },
    { number: 4, kind: "Objective", prompt: "A grasshopper stores its food before grinding it in the", options: ["midgut", "crop", "hindgut", "Malpighian tubule"], answer: "B", explanation: "The crop, in the foregut, stores food. The gizzard then grinds it." },
    { number: 5, kind: "Objective", prompt: "Birds swallow small stones and grit so that these can help the", options: ["gizzard grind hard food", "crop absorb water", "cloaca store waste", "caeca produce bile"], answer: "A", explanation: "Grit in the muscular gizzard helps to grind hard seeds, because birds have no teeth." },
    { number: 6, kind: "Objective", prompt: "The colour of oxygenated haemoglobin is", options: ["green", "dark purple", "bright red", "colourless"], answer: "C", explanation: "Haemoglobin carrying oxygen is bright red, which is why arterial blood looks bright." },
    { number: 7, kind: "Objective", prompt: "The process by which white blood cells engulf and digest bacteria is", options: ["translocation", "diffusion", "phagocytosis", "bulk flow"], answer: "C", explanation: "Phagocytosis is the engulfing of solid particles, such as bacteria, by a cell that then digests them." },
    { number: 8, kind: "Objective", prompt: "A healthy adult human usually has a resting heart rate of about", options: ["10 to 20 beats per minute", "60 to 100 beats per minute", "200 to 300 beats per minute", "1 to 5 beats per minute"], answer: "B", explanation: "The normal resting heart rate of a healthy adult lies in the range of 60 to 100 beats per minute." },
    { number: 9, kind: "Objective", prompt: "Sugar is loaded into the sieve tubes at a source by", options: ["osmosis of sugar", "diffusion alone", "bulk flow in the xylem", "active transport"], answer: "D", explanation: "Sugar is moved into the sieve tubes against its gradient, which needs energy. Water then follows by osmosis." },
    { number: 10, kind: "Objective", prompt: "Root hairs grow as outgrowths from cells of the", options: ["epidermis", "endodermis", "phloem", "pith"], answer: "A", explanation: "Each root hair is a long extension of a cell in the root epidermis." },
    { number: 11, kind: "Objective", prompt: "The number of chromatids in each chromosome during metaphase of mitosis is", options: ["1", "4", "2", "0"], answer: "C", explanation: "The chromosomes have been copied in interphase, so each one consists of two sister chromatids until anaphase." },
    { number: 12, kind: "Objective", prompt: "The organ that stores and matures sperm is the", options: ["epididymis", "testis", "prostate gland", "seminal vesicle"], answer: "A", explanation: "Sperm pass into the epididymis after they are made, and they are stored and mature there." },
    { number: 13, kind: "Objective", prompt: "The fine lymph vessels that absorb fatty acids and glycerol are found in the", options: ["walls of the stomach", "villi of the small intestine", "pancreatic ducts", "gall bladder"], answer: "B", explanation: "Each villus contains a lacteal, which takes up fatty acids and glycerol." },
    { number: 14, kind: "Objective", prompt: "The enzyme that digests peptides into amino acids in the lining of the small intestine is", options: ["lipase", "pepsin", "peptidase", "amylase"], answer: "C", explanation: "Peptidases from the intestinal lining split short peptides into amino acids." },
    { number: 15, kind: "Objective", prompt: "In man, meiosis takes place in the", options: ["testes and ovaries", "liver and kidneys", "heart and lungs", "stomach and intestines"], answer: "A", explanation: "Gametes are made in the gonads, which are the testes in males and the ovaries in females." },
    { number: 16, kind: "Objective", prompt: "A zygote divides as it moves down the oviduct by", options: ["budding", "meiosis", "binary fission", "mitosis"], answer: "D", explanation: "The zygote divides by mitosis to form a ball of cells, which keeps the chromosome number the same." },
    { number: 17, kind: "Objective", prompt: "The bone that forms the lower jaw is the", options: ["clavicle", "maxilla", "cranium", "mandible"], answer: "D", explanation: "The mandible is the movable lower jaw, and the maxilla forms the upper jaw." },
    { number: 18, kind: "Objective", prompt: "The collar bone of a mammal is the", options: ["scapula", "clavicle", "sternum", "ilium"], answer: "B", explanation: "The clavicle is the collar bone, joining the sternum and the scapula at the front of the shoulder." },
    { number: 19, kind: "Objective", prompt: "The bone of the forearm on the thumb side is the", options: ["ulna", "radius", "humerus", "femur"], answer: "B", explanation: "The radius lies on the thumb side of the forearm, and the ulna lies on the little-finger side." },
    { number: 20, kind: "Objective", prompt: "Plasma makes up about what proportion of the volume of blood?", options: ["about 55 per cent", "about 5 per cent", "about 90 per cent", "about 25 per cent"], answer: "A", explanation: "Plasma makes up roughly 55 per cent of blood volume, and the cells make up the rest." },
    { number: 21, kind: "Objective", prompt: "Enzymes are best described as", options: ["hormones made in the liver", "fats stored in cells", "biological catalysts", "structural proteins in bone"], answer: "C", explanation: "Enzymes speed up reactions without being used up in them, and most enzymes are proteins." },
    { number: 22, kind: "Objective", prompt: "Which blood vessel carries blood from the small intestine to the liver?", options: ["hepatic portal vein", "pulmonary artery", "aorta", "vena cava"], answer: "A", explanation: "The hepatic portal vein carries blood rich in absorbed food from the intestine to the liver." },
    { number: 23, kind: "Theory", prompt: "Explain why a patient with too few red blood cells may feel tired and look pale.", answer: "Red blood cells carry oxygen on haemoglobin. With fewer red cells, less oxygen reaches the body tissues, so the cells cannot respire as fast, and the person feels tired. The reduced number of red cells and haemoglobin also makes the blood look paler." },
    { number: 24, kind: "Theory", prompt: "Describe the role of the pancreas in digestion, naming each secretion it makes and what it acts on.", answer: "The pancreas makes pancreatic juice, which is released into the duodenum. It contains pancreatic amylase, which acts on starch to give maltose. It contains trypsin, which acts on proteins to give peptides. It contains pancreatic lipase, which acts on fats to give fatty acids and glycerol. The juice is also alkaline, which neutralises the acid from the stomach." },
    { number: 25, kind: "Theory", prompt: "Describe the holozoic feeding of a grasshopper, from ingestion to egestion.", answer: "The grasshopper takes in plant material with its mandibles, which chew the food. The food passes down the oesophagus into the crop, where it is stored. The gizzard grinds the food. Digestion and absorption take place in the midgut, and water is absorbed in the hindgut. The undigested material is egested through the anus." },
    { number: 26, kind: "Theory", prompt: "Explain what happens to blood flow if the tricuspid valve does not close properly.", answer: "The tricuspid valve lies between the right atrium and the right ventricle. If it does not close, blood is pushed back from the right ventricle into the right atrium when the ventricle contracts. The heart then pumps less blood to the lungs with each beat, and the blood backs up into the veins." },
    { number: 27, kind: "Theory", prompt: "A maize plant is left in a dark room for two days. Explain how its transpiration and the opening of its stomata would be affected.", answer: "In the dark, the guard cells lose turgor, so the stomata close. Less water vapour leaves the leaves, and the rate of transpiration falls. Less water is lost, so the plant keeps more water, but the closed stomata also stop carbon dioxide from entering for photosynthesis." },
    { number: 28, kind: "Theory", prompt: "A single cell undergoes three rounds of mitosis, and every daughter cell divides in each round. Calculate the number of cells produced, and explain your answer.", answer: "Each round doubles the number of cells. After one round there are 2 cells, after two rounds 4 cells, and after three rounds 8 cells. Each cell is a copy of the original, with the same chromosome number." },
    { number: 29, kind: "Theory", prompt: "Explain what happens to an ovum that is not fertilised, and why the uterine lining is shed.", answer: "An unfertilised ovum degenerates after it is released at ovulation. Without an embryo, the uterine lining that was prepared to receive it is no longer needed. It breaks down and is shed through the vagina, which is menstruation." },
    { number: 30, kind: "Theory", prompt: "Explain why a biological drawing must not be coloured or shaded, and state what the drawing should show instead.", answer: "Shading and colour can be misleading, because they suggest features that the specimen may not have. A biological drawing shows the true shape, the outline and the structures clearly with single clean lines, and the labels show what each structure is." },
  ] as PracticeQuestion[],
};
