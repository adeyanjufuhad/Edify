import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondBiologyWeek3: Lesson = {
  id: "ss2-second-biology-week-3",
  week: "Week 03",
  title: "Transport systems",
  subtitle: "Explain why organisms need a transport system, list the materials carried and how they move, and describe the composition, structure and function of mammalian blood.",
  source: "Written by Edify for the SS2 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Highlight the need for a transport system in large organisms, using the surface area to volume ratio.",
    "List the materials transported in living organisms and the mode of transport for each.",
    "Explain the composition of mammalian blood and the function of each part.",
    "Describe the structure of a red blood cell and link it to its function.",
    "Describe the structure and function of white blood cells and platelets.",
  ],
  sections: [
    {
      heading: "1. Why organisms need a transport system",
      paragraphs: [
        "Every cell needs oxygen, food and water, and it must get rid of carbon dioxide and other wastes. A single-celled organism such as an amoeba can do this by diffusion across its surface, because every part of it is close to the outside.",
        "A large organism cannot do this. Its volume grows much faster than its surface area as it gets bigger. The surface area to volume ratio therefore falls, and the distance from the surface to the inner cells becomes too great for diffusion alone. A transport system solves this by carrying materials quickly between the exchange surfaces and all the cells.",
        "Worked example: take a cube with a side of 2 cm. Its surface area is 6 × 2 × 2 = 24 cm², and its volume is 2 × 2 × 2 = 8 cm³. The ratio is 24 ÷ 8 = 3, so the ratio is 3:1. A cube with a side of 1 cm has a ratio of 6:1. The bigger cube has a smaller ratio.",
      ],
    },
    {
      heading: "2. Materials and how they move",
      paragraphs: [
        "The materials transported in living organisms include oxygen, carbon dioxide, digested food such as glucose and amino acids, water, mineral salts, hormones, urea and heat. The mode of transport depends on the material and the distance it travels.",
        "Diffusion is the movement of particles from a region of higher concentration to a region of lower concentration, and it needs no energy. Oxygen and carbon dioxide move by diffusion across the lungs and between the blood and the cells. Osmosis is the movement of water across a partially permeable membrane from a dilute solution to a concentrated one. Active transport moves substances against a concentration gradient and needs energy from respiration. Bulk flow is the movement of a whole fluid, such as blood pumped by the heart.",
      ],
    },
    {
      heading: "3. The composition of mammalian blood",
      paragraphs: [
        "Mammalian blood is a tissue made of a liquid, the plasma, and cells and cell fragments that float in it. The plasma is a pale straw-coloured fluid, and it is mostly water. It carries dissolved food, carbon dioxide, urea, hormones, plasma proteins and heat around the body.",
        "The cells are red blood cells, white blood cells and platelets. Red blood cells are by far the most numerous. Their functions and structure are explained in the table, which you should learn.",
      ],
      table: {
        caption: "Composition and functions of mammalian blood",
        head: ["Part", "Structure", "Function"],
        rows: [
          ["Plasma", "Pale straw-coloured liquid, mostly water", "Carries dissolved food, carbon dioxide, urea, hormones and heat"],
          ["Red blood cells", "Biconcave discs with no nucleus; contain haemoglobin", "Carry oxygen from the lungs to the body cells"],
          ["White blood cells", "Have a nucleus; larger than red cells", "Defend the body against infection by engulfing bacteria or making antibodies"],
          ["Platelets", "Small cell fragments with no nucleus", "Help the blood to clot at a wound"],
        ],
      },
    },
    {
      heading: "4. The red blood cell",
      paragraphs: [
        "A mammalian red blood cell is a biconcave disc, which means it is thin in the middle and thicker at the rim. This shape gives a large surface area for the diffusion of oxygen in and out of the cell, and it lets the cell bend as it passes through narrow capillaries.",
        "Mature mammalian red cells have no nucleus. This leaves more space for haemoglobin, the red pigment that carries oxygen. Each haemoglobin molecule binds oxygen where the oxygen concentration is high, in the lungs, and releases it where the concentration is low, in the body tissues. Haemoglobin contains iron, which is why iron is needed in the diet.",
      ],
      points: [
        "Biconcave disc: large surface area and flexible.",
        "No nucleus: more room for haemoglobin.",
        "Haemoglobin: binds oxygen in the lungs and releases it in the tissues.",
      ],
    },
    {
      heading: "5. White blood cells and platelets",
      paragraphs: [
        "White blood cells have a nucleus and are larger than red cells, but there are far fewer of them. Phagocytes engulf and digest bacteria. Lymphocytes make antibodies that bind to specific pathogens, and they help to destroy them.",
        "Platelets are small fragments of cells that have no nucleus. When a blood vessel is cut, platelets stick to the damaged edge and release substances that help the blood clot. A clot seals the wound and stops blood loss.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The surface area to volume ratio falls as an organism gets bigger, so large organisms need a transport system.",
    "Mature mammalian red blood cells have no nucleus, and they contain haemoglobin.",
    "Plasma carries carbon dioxide, urea and hormones, not only food.",
    "Haemoglobin contains iron and binds oxygen where its concentration is high.",
    "Platelets are cell fragments, not complete cells, and they help the blood to clot.",
    "Diffusion needs no energy. Active transport needs energy from respiration.",
  ],
  summary:
    "A large organism needs a transport system because its surface area to volume ratio is too small for diffusion to supply all its cells. Materials move by diffusion, osmosis, active transport and bulk flow. Mammalian blood is made of plasma, red blood cells that carry oxygen, white blood cells that defend the body, and platelets that help clotting.",
  quick: {
    intro: "Week 3 revision sheet. Transport needs, modes of transport, and the parts of mammalian blood.",
    blocks: [
      {
        heading: "1. Need for transport",
        points: [
          "Surface area to volume ratio falls as size increases.",
          "Cube, side 2 cm: 24 cm² surface, 8 cm³ volume, ratio 3:1.",
        ],
      },
      {
        heading: "2. Modes of transport",
        points: [
          "Diffusion and osmosis: passive, no energy.",
          "Active transport: against a gradient, needs energy from respiration.",
          "Bulk flow: the whole fluid moves, as in blood pumped by the heart.",
        ],
      },
      {
        heading: "3. Blood",
        points: [
          "Plasma: carries food, carbon dioxide, urea, hormones.",
          "Red cells: oxygen, using haemoglobin. White cells: defence. Platelets: clotting.",
        ],
        warning: "Mature mammalian red blood cells have no nucleus.",
      },
    ],
    likely: [
      { question: "Why must a large organism have a transport system?", answer: "Its surface area to volume ratio is too small for diffusion to supply all its cells." },
      { question: "Which mode of transport needs energy?", answer: "Active transport, which uses energy from respiration." },
      { question: "What is the function of plasma?", answer: "It carries dissolved food, carbon dioxide, urea, hormones and heat." },
      { question: "Why are red blood cells biconcave?", answer: "The shape gives a large surface area for diffusion and lets the cell bend through narrow capillaries." },
      { question: "What do platelets do?", answer: "They help the blood to clot at a wound." },
      { question: "Which blood cells contain a nucleus?", answer: "White blood cells." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "As an organism gets larger, its surface area to volume ratio", options: ["decreases", "increases", "stays the same", "becomes exactly 1 to 1"], answer: "A", explanation: "The volume grows faster than the surface area, so the ratio falls and diffusion alone becomes too slow." },
    { number: 2, kind: "Objective", prompt: "A cube with a side of 2 cm has a surface area to volume ratio of", options: ["1:3", "3:1", "8:1", "12:1"], answer: "B", explanation: "The surface area is 24 cm² and the volume is 8 cm³, so 24 ÷ 8 = 3 and the ratio is 3:1." },
    { number: 3, kind: "Objective", prompt: "Oxygen moves from the lungs into the blood mainly by", options: ["diffusion", "osmosis", "active transport", "egestion"], answer: "A", explanation: "Oxygen moves down its concentration gradient from the alveoli into the blood by diffusion." },
    { number: 4, kind: "Objective", prompt: "The movement of water across a partially permeable membrane is called", options: ["diffusion", "ultrafiltration", "active transport", "osmosis"], answer: "D", explanation: "Osmosis is the movement of water from a dilute solution to a more concentrated one through a partially permeable membrane." },
    { number: 5, kind: "Objective", prompt: "The liquid part of blood, in which food, hormones and urea are carried, is the", options: ["plasma", "platelets", "lymph", "haemoglobin"], answer: "A", explanation: "Plasma is the straw-coloured liquid in which the blood cells float and dissolved substances are carried." },
    { number: 6, kind: "Objective", prompt: "Mature mammalian red blood cells are adapted for oxygen transport because they have", options: ["a nucleus and a flagellum", "no nucleus and haemoglobin", "chloroplasts and starch", "cilia and mucus"], answer: "B", explanation: "The lack of a nucleus leaves room for haemoglobin, which binds the oxygen." },
    { number: 7, kind: "Objective", prompt: "The cell fragments that help blood to clot are", options: ["phagocytes", "lymphocytes", "erythrocytes", "platelets"], answer: "D", explanation: "Platelets stick to a damaged vessel and release substances that bring about clotting." },
    { number: 8, kind: "Objective", prompt: "White blood cells defend the body mainly by", options: ["carrying oxygen", "clotting blood", "fighting infection", "carrying glucose"], answer: "C", explanation: "Phagocytes engulf bacteria and lymphocytes make antibodies, both of which fight infection." },
    { number: 9, kind: "Objective", prompt: "Which of these is moved through the blood plasma as a dissolved substance?", options: ["red blood cells", "glucose", "platelets", "white cells"], answer: "B", explanation: "Glucose dissolves in plasma. The cells mentioned are solid particles carried in the plasma, not dissolved in it." },
    { number: 10, kind: "Objective", prompt: "Which of these is a passive means of transport?", options: ["active transport", "phagocytosis", "diffusion", "endocytosis"], answer: "C", explanation: "Diffusion needs no energy. Active transport, phagocytosis and endocytosis all use energy." },
    { number: 11, kind: "Objective", prompt: "The energy for active transport in cells comes mainly from", options: ["photosynthesis", "respiration", "osmosis", "diffusion"], answer: "B", explanation: "Respiration releases energy from food, and this energy drives active transport." },
    { number: 12, kind: "Objective", prompt: "A large organism needs a transport system because", options: ["its surface area to volume ratio is too small for diffusion alone", "it has too few cells to carry oxygen", "diffusion is faster in large organisms", "its cells have no membranes"], answer: "A", explanation: "In a large organism, diffusion across the surface cannot supply the inner cells quickly enough." },
    { number: 13, kind: "Objective", prompt: "The shape of a mammalian red blood cell is", options: ["spheres with flagella", "long spirals", "cubes", "biconcave discs"], answer: "D", explanation: "A biconcave disc gives a large surface area and lets the cell bend through narrow vessels." },
    { number: 14, kind: "Objective", prompt: "Which blood cells have a nucleus and are larger than red cells?", options: ["white blood cells", "red blood cells", "platelets", "plasma"], answer: "A", explanation: "White blood cells have a nucleus, and mature red blood cells do not. Plasma is a liquid, not a cell." },
    { number: 15, kind: "Objective", prompt: "The hormone insulin is carried around the body in the", options: ["nucleus", "platelets", "plasma", "haemoglobin"], answer: "C", explanation: "Hormones are carried in the plasma to their target organs." },
    { number: 16, kind: "Theory", prompt: "A cube has a side of 3 cm. Calculate its surface area and volume, then its surface area to volume ratio. Explain what this ratio means for an organism of this size.", answer: "Surface area = 6 × 3 × 3 = 54 cm². Volume = 3 × 3 × 3 = 27 cm³. Ratio = 54 ÷ 27 = 2, so the ratio is 2:1. A small ratio means there is little surface for each unit of volume, so diffusion across the surface cannot supply the inner parts of a large organism quickly enough. A transport system is needed." },
    { number: 17, kind: "Theory", prompt: "Explain why a single-celled amoeba does not need a transport system, while a mammal does.", answer: "Every part of an amoeba is close to its surface, so oxygen, food and wastes can diffuse directly into and out of the cell. In a mammal the cells are far from the surface, and the volume of the body is very large compared with the surface area. A transport system carries materials between the lungs, gut and kidneys and the cells." },
    { number: 18, kind: "Theory", prompt: "Describe the composition of mammalian blood and state one function of each part.", answer: "Blood is made of plasma, which is a liquid that carries dissolved food, carbon dioxide, urea and hormones. It also contains red blood cells, which carry oxygen using haemoglobin, white blood cells, which defend the body against infection, and platelets, which are cell fragments that help the blood to clot." },
    { number: 19, kind: "Theory", prompt: "Explain how the structure of a mammalian red blood cell adapts it to carry oxygen.", answer: "The cell is a biconcave disc, so it has a large surface area for the diffusion of oxygen. It has no nucleus, which leaves more space for haemoglobin. Haemoglobin binds oxygen in the lungs, where its concentration is high, and releases it in the tissues, where it is low. The flexible shape lets the cell pass through narrow capillaries." },
    { number: 20, kind: "Theory", prompt: "Name three materials carried in the blood of a mammal, and state how oxygen moves from the alveoli into the blood.", answer: "Three materials carried in mammalian blood are glucose, carbon dioxide and urea. Oxygen moves from the alveoli into the blood by diffusion, because its concentration is higher in the alveolus than in the blood, and it needs no energy." },
  ] as PracticeQuestion[],
};
