import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondBiologyWeek7: Lesson = {
  id: "ss2-second-biology-week-7",
  week: "Week 07",
  title: "Mid-term review",
  subtitle: "A tight recap of weeks 1 to 6: digestion, feeding, blood, the heart, plant transport and cell division, with worked examples.",
  source: "Written by Edify for the SS2 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Recall the order of the alimentary canal and the enzymes of digestion, with where each is made and what it produces.",
    "Match feeding habits and the structures that go with them.",
    "State the composition and functions of mammalian blood, and explain the need for a transport system.",
    "Trace the blood through the heart and compare arteries, veins and capillaries.",
    "Explain transpiration, translocation and the stages of mitosis and meiosis, and solve the worked calculations in these topics.",
  ],
  sections: [
    {
      heading: "1. Digestion in one page",
      paragraphs: [
        "Food moves from the mouth through the pharynx, oesophagus, stomach, small intestine and large intestine to the anus. Salivary amylase, made in the salivary glands, starts starch digestion in the mouth. Pepsin, made in the stomach wall, breaks proteins into peptides in the acid of the stomach. The pancreas makes pancreatic amylase, trypsin and pancreatic lipase, and these act in the small intestine. The lining of the small intestine makes maltase, sucrase, lactase and peptidases.",
        "Bile is made by the liver and stored in the gall bladder. It contains no enzymes. It emulsifies fats so that lipase can act on them.",
        "Worked example: a student is asked which enzyme digests lactose. Lactose is a sugar, so the answer is lactase. Lactase is made in the small intestine and gives glucose and galactose. Pepsin is wrong because it acts on proteins.",
      ],
    },
    {
      heading: "2. Feeding habits and structure",
      paragraphs: [
        "Herbivores eat plants, carnivores eat animals, omnivores eat both, detritivores feed on dead organic matter in soil, and scavengers feed on dead animals. Parasites take food from a host, and filter feeders strain small food from water.",
        "Teeth and mouthparts match the diet. A lion has sharp canines. A cow has broad, flat molars. A mosquito has piercing and sucking mouthparts. Herbivores tend to have a longer gut, because cellulose is hard to digest.",
        "Dental formula: the adult human formula is 2123/2123. Each half of each jaw has 2 + 1 + 2 + 3 = 8 teeth, so the total is 4 × 8 = 32 permanent teeth.",
      ],
    },
    {
      heading: "3. Blood and the need for transport",
      paragraphs: [
        "Surface area to volume ratio falls as an organism gets larger. A cube with a side of 1 cm has a surface area of 6 cm² and a volume of 1 cm³, so the ratio is 6:1. A cube with a side of 2 cm has a surface area of 24 cm² and a volume of 8 cm³, so the ratio is 3:1. A larger organism needs a transport system.",
        "Mammalian blood is made of plasma, red blood cells, white blood cells and platelets. Red blood cells are biconcave discs without a nucleus, and they carry oxygen on haemoglobin. White blood cells defend against infection. Platelets help the blood to clot.",
      ],
    },
    {
      heading: "4. The heart and the vessels",
      paragraphs: [
        "The heart has four chambers. The right atrium receives blood from the vena cavae and sends it to the right ventricle. The right ventricle pumps it to the lungs through the pulmonary artery. Blood returns through the pulmonary veins to the left atrium, then the left ventricle pumps it through the aorta to the body.",
        "Valves keep the blood moving forward. The tricuspid and bicuspid valves lie between the atria and ventricles. The pulmonary and aortic valves guard the exits. Arteries have thick elastic walls and carry blood away from the heart under high pressure. Veins have thin walls and valves and carry blood back at low pressure. Capillaries have walls one cell thick.",
        "Worked example: stroke volume 70 cm³ and heart rate 72 beats per minute give a cardiac output of 70 × 72 = 5040 cm³ per minute.",
      ],
    },
    {
      heading: "5. Transport in plants",
      paragraphs: [
        "Root hairs absorb water by osmosis and mineral ions by active transport. Water moves across the root to the xylem. The Casparian strip in the endodermis makes the water pass through the cytoplasm of the endodermal cells.",
        "Transpiration is the loss of water vapour, mostly through the stomata. It is faster in light, heat, dry air and wind. Transpiration pull and cohesion move water up the xylem. Translocation moves sugar and amino acids in the phloem from a source, such as a leaf, to a sink, such as a root or fruit.",
        "Worked example: a plant loses 200 cm³ of water by transpiration in a day and takes in 150 cm³ through its roots. The net loss is 200 − 150 = 50 cm³. If this continues, the cells lose turgor and the plant wilts.",
      ],
    },
    {
      heading: "6. Cell division",
      paragraphs: [
        "Mitosis has the stages prophase, metaphase, anaphase and telophase, followed by cytokinesis. It gives two identical diploid cells. Meiosis has two divisions, and it gives four haploid cells that are genetically different. Crossing over happens in prophase I, and homologous chromosomes separate in anaphase I.",
        "Worked example: a body cell with 2n = 8 undergoes mitosis. Each daughter cell has 8 chromosomes. A cell with 2n = 8 that undergoes meiosis gives gametes with 8 ÷ 2 = 4 chromosomes each. A human sperm has 23 chromosomes because a human body cell has 46.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Bile contains no enzymes. It emulsifies fats.",
    "Lactase, maltase and sucrase are made in the lining of the small intestine.",
    "A cube with a side of 1 cm has a surface area to volume ratio of 6:1.",
    "The stomata are the main site of transpiration, and they open in light.",
    "Crossing over happens in prophase I of meiosis, and not in mitosis.",
    "The adult human dental formula is 2123/2123, which gives 32 teeth.",
  ],
  summary:
    "Digestive enzymes are made by the salivary glands, stomach wall, pancreas and intestinal lining, and bile emulsifies fats without containing enzymes. Feeding structures match diet, and the surface area to volume ratio explains why transport systems are needed. Blood, the heart and plant transport follow fixed pathways, and each can be checked with a simple calculation. Mitosis gives two identical diploid cells, while meiosis gives four haploid cells that differ genetically.",
  quick: {
    intro: "Mid-term review. A recap of weeks 1 to 6 for quick checking before the second half of the term.",
    blocks: [
      {
        heading: "1. Digestion and feeding",
        points: [
          "Pepsin: stomach wall, proteins to peptides. Lipase: pancreas, fats to fatty acids and glycerol.",
          "Herbivore: plants. Carnivore: animals. Filter feeder: strains small food from water.",
        ],
        warning: "Bile is not an enzyme.",
      },
      {
        heading: "2. Blood, heart and plants",
        points: [
          "Red cells: oxygen, no nucleus. Platelets: clotting. White cells: defence.",
          "Left ventricle: thickest wall. Pulmonary artery: deoxygenated.",
          "Xylem: water upward. Phloem: sugars from source to sink.",
        ],
      },
      {
        heading: "3. Cell division",
        points: [
          "Mitosis: two identical diploid cells. Meiosis: four haploid cells.",
          "Meiosis I: homologous chromosomes separate. Meiosis II: sister chromatids separate.",
        ],
      },
    ],
    likely: [
      { question: "What does salivary amylase produce from starch?", answer: "Maltose." },
      { question: "Which heart valve lies between the right atrium and right ventricle?", answer: "The tricuspid valve." },
      { question: "What is the surface area to volume ratio of a 2 cm cube?", answer: "3:1." },
      { question: "How many daughter cells does meiosis produce?", answer: "Four." },
      { question: "What is translocation?", answer: "The movement of sugars and amino acids in the phloem." },
      { question: "Name the structure in a bird that grinds food.", answer: "The muscular gizzard." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which of these is the correct order of the first five parts of the alimentary canal in man?", options: ["mouth, stomach, pharynx, oesophagus, small intestine", "mouth, pharynx, oesophagus, stomach, small intestine", "pharynx, mouth, stomach, oesophagus, small intestine", "mouth, oesophagus, pharynx, small intestine, stomach"], answer: "B", explanation: "Food enters at the mouth, passes through the pharynx and oesophagus, and then reaches the stomach and small intestine." },
    { number: 2, kind: "Objective", prompt: "Which organ produces trypsin?", options: ["pancreas", "liver", "gall bladder", "stomach wall"], answer: "A", explanation: "Trypsin is made in the pancreas as trypsinogen, and it acts on proteins in the small intestine." },
    { number: 3, kind: "Objective", prompt: "Which tissue carries water and dissolved mineral salts up a plant?", options: ["xylem", "phloem", "epidermis", "cortex"], answer: "A", explanation: "The xylem carries water and dissolved minerals from the roots to the leaves." },
    { number: 4, kind: "Objective", prompt: "Bile is stored in the", options: ["pancreas", "liver", "gall bladder", "duodenum"], answer: "C", explanation: "The liver makes bile, and the gall bladder stores it until it is released into the duodenum." },
    { number: 5, kind: "Objective", prompt: "The valve that stops blood flowing back from the aorta into the left ventricle is the", options: ["bicuspid valve", "tricuspid valve", "aortic valve", "pulmonary valve"], answer: "C", explanation: "The aortic valve is a semilunar valve at the exit of the left ventricle. It closes when the ventricle relaxes, so blood cannot flow back into the ventricle." },
    { number: 6, kind: "Objective", prompt: "The vessel that carries deoxygenated blood from the body into the right atrium is the", options: ["coronary artery", "aorta", "pulmonary vein", "vena cava"], answer: "D", explanation: "The superior and inferior vena cava bring deoxygenated blood back from the body into the right atrium." },
    { number: 7, kind: "Objective", prompt: "The mammalian heart has how many chambers?", options: ["two", "three", "four", "five"], answer: "C", explanation: "The heart has two atria and two ventricles, which makes four chambers." },
    { number: 8, kind: "Objective", prompt: "A stoma is bordered by two", options: ["guard cells", "root hairs", "sieve tubes", "companion cells"], answer: "A", explanation: "Guard cells control the opening of each stoma by changing their turgor." },
    { number: 9, kind: "Objective", prompt: "The loss of water vapour from the aerial parts of a plant is called", options: ["translocation", "transpiration", "osmosis", "egestion"], answer: "B", explanation: "Transpiration is the loss of water vapour, mostly through the stomata of the leaves." },
    { number: 10, kind: "Objective", prompt: "The organelle that organises the spindle in animal cells is the", options: ["ribosome", "chloroplast", "centriole", "vacuole"], answer: "C", explanation: "Centrioles move to the poles in an animal cell and help form the spindle fibres." },
    { number: 11, kind: "Objective", prompt: "The wave of muscle contraction that pushes food along the oesophagus is called", options: ["translocation", "emulsification", "osmosis", "peristalsis"], answer: "D", explanation: "Peristalsis is a wave of muscle contraction that moves food along the alimentary canal." },
    { number: 12, kind: "Objective", prompt: "The part of the small intestine that receives bile and pancreatic juice is the", options: ["anus", "caecum", "rectum", "duodenum"], answer: "D", explanation: "Bile and pancreatic juice enter the duodenum, the first part of the small intestine." },
    { number: 13, kind: "Objective", prompt: "A cube with a side of 1 cm has a surface area to volume ratio of", options: ["6:1", "1:6", "1:1", "2:1"], answer: "A", explanation: "The surface area is 6 cm² and the volume is 1 cm³, so the ratio is 6:1." },
    { number: 14, kind: "Objective", prompt: "Homologous chromosomes are", options: ["two copies of one chromosome", "one from each parent, carrying genes for the same traits", "sister chromatids joined at a centromere", "chromosomes found in two different species"], answer: "B", explanation: "Homologous chromosomes are a pair, one inherited from each parent, and they carry genes for the same characteristics." },
    { number: 15, kind: "Objective", prompt: "Which perforated end walls join the sieve tube elements of the phloem?", options: ["lenticels", "pits", "stomata", "sieve plates"], answer: "D", explanation: "Sieve plates are perforated end walls between the sieve tube elements of the phloem." },
    { number: 16, kind: "Theory", prompt: "Compare the role of the stomach and the duodenum in the digestion of protein, naming the enzyme in each.", answer: "In the stomach, pepsin from the gastric glands acts in acid and breaks proteins into peptides. In the duodenum, trypsin from the pancreas acts on proteins and peptides, and peptidases in the lining of the small intestine break peptides into amino acids. The stomach gives the first stage, and the duodenum and small intestine complete the digestion." },
    { number: 17, kind: "Theory", prompt: "Explain how the heart keeps oxygenated blood and deoxygenated blood separate.", answer: "The septum is a wall that divides the heart into a left side and a right side, so the two sides do not connect. The right atrium and right ventricle carry deoxygenated blood to the lungs, while the left atrium and left ventricle carry oxygenated blood to the body. Valves keep blood flowing in one direction on each side." },
    { number: 18, kind: "Theory", prompt: "Explain why a plant needs both xylem and phloem. For each tissue, name one substance carried and its direction of movement.", answer: "The xylem carries water and dissolved mineral salts upward from the roots to the leaves. The phloem carries sugars such as sucrose from sources, such as leaves, to sinks, such as roots and growing points. The plant needs water and minerals for photosynthesis and sugar for growth and storage, and the two tissues supply these needs." },
    { number: 19, kind: "Theory", prompt: "Explain why interphase must come before mitosis, and state what happens to the DNA during interphase.", answer: "Interphase prepares the cell for division. The DNA is copied, so each chromosome consists of two identical sister chromatids. The cell also grows and makes the proteins and organelles it needs. Without the copied DNA, each daughter cell would receive an incomplete set of genetic material." },
    { number: 20, kind: "Theory", prompt: "A maize plant loses 200 cm³ of water through transpiration in a day and takes in 150 cm³ through its roots. Calculate the net water loss, and explain what happens to the plant if this continues.", answer: "Net loss = 200 − 150 = 50 cm³. Water is lost faster than it is taken in, so the cells lose turgor. The leaves wilt and the plant droops until the water supply improves." },
  ] as PracticeQuestion[],
};
