import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondBiologyWeek8: Lesson = {
  id: "ss2-second-biology-week-8",
  week: "Week 08",
  title: "Practical work: digestion, skeleton and circulation",
  subtitle: "Identify the parts of a digestive tract, a skeleton and a heart, and draw and label them to specification.",
  source: "Written by Edify for the SS2 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Identify the main parts of the digestive system of a fowl from a dissected specimen.",
    "Identify the main bones of a mammal's skeleton from a dried skeleton or a model.",
    "Identify the chambers and great vessels of a sheep's or goat's heart.",
    "Draw and label a biological diagram to specification, with a title and a clear label line.",
    "Calculate the magnification of a drawing and state what it means.",
  ],
  sections: [
    {
      heading: "1. Safety and preparation",
      paragraphs: [
        "Wear a lab coat, gloves and eye protection when you dissect. Use a dissecting tray and keep the specimen pinned down. Never taste or smell a specimen. Keep long hair tied back, and do not eat or drink in the laboratory.",
        "After the practical, wash your hands and the tray with disinfectant, and place the waste in the container provided by the teacher. Do not throw specimens into the general dustbin. Report any cut or spill at once.",
      ],
    },
    {
      heading: "2. Drawing to specification",
      paragraphs: [
        "A biological drawing is a record of what you see, not a picture. Use a sharp HB pencil and draw single, clean lines with no shading and no colour. Make the drawing as large as the space allows, usually at least half of the space on the page. Draw the outline first, then the details.",
        "Label the drawing with straight label lines, drawn with a ruler. The label lines should not cross each other, and each should touch the structure it names. Write every label horizontally, outside the drawing. Give the drawing a title that names the specimen, and state the magnification or the scale.",
        "Magnification is found by dividing the size of the drawing by the actual size of the specimen. Both measurements must be in the same unit. Worked example: a bone is 3 cm long, and its drawing is 12 cm long. The magnification is 12 ÷ 3 = 4, so the drawing is four times the actual size.",
      ],
      diagram: "Draw a labelled diagram of a fowl's crop and gizzard, as they appear in the dissection. Use single lines with no shading. Make the label lines straight, ruled lines that do not cross, with each label written horizontally outside the outline. Add a title and the magnification.",
    },
    {
      heading: "3. The digestive tract of a fowl",
      paragraphs: [
        "Open the body cavity and find the oesophagus, which runs down the neck. Near the base of the neck, the crop is a thin-walled sac that stores and softens food. The proventriculus is the glandular stomach, a small swelling that secretes gastric juice. The gizzard, or muscular stomach, is a thick-walled, rounded organ, and its lining is hard and rough, which grinds food with grit.",
        "Follow the tube below the gizzard. The small intestine is long and coiled. Two blind sacs, the caeca, lie at the junction of the small and large intestines. The large intestine is short, and it opens into the cloaca, the common chamber that receives the digestive, urinary and reproductive openings.",
      ],
      table: {
        caption: "Parts of the digestive tract of a fowl",
        head: ["Part", "Key feature", "Function"],
        rows: [
          ["Crop", "Thin-walled sac at the base of the neck", "Stores and softens food"],
          ["Proventriculus", "Small glandular swelling", "Secretes gastric juice"],
          ["Gizzard", "Thick, muscular wall with a hard lining", "Grinds food with grit"],
          ["Caeca", "Two blind sacs at the junction of the intestines", "Help digestion and absorption"],
          ["Cloaca", "Common chamber at the end of the tract", "Receives digestive, urinary and reproductive openings"],
        ],
      },
    },
    {
      heading: "4. The skeleton of a mammal",
      paragraphs: [
        "The skull has a cranium, which encloses the brain, and a lower jaw, the mandible. The vertebral column is made of many vertebrae. The ribs join the vertebral column at the back and the sternum at the front, which forms the chest cavity. The forelimb has a humerus in the upper arm, a radius and an ulna in the forearm, and small carpals, metacarpals and phalanges in the hand. The scapula is a flat, triangular bone on the back of the shoulder.",
        "The hind limb has a femur in the thigh, which is the longest bone in the body, and a patella in front of the knee. The tibia is the thicker bone of the lower leg on the inner side, and the fibula is the thinner bone beside it. The pelvic girdle is made of the ilium, ischium and pubis.",
      ],
    },
    {
      heading: "5. The heart of a sheep or goat",
      paragraphs: [
        "Identify the heart by its shape, which is pointed at the apex. Find the two atria at the top and the two ventricles below. The right atrium receives the two vena cavae, and the left atrium receives the pulmonary veins. The pulmonary artery leaves the right ventricle, and the aorta leaves the left ventricle.",
        "Cut the heart open with care, following the line of the septum. The left ventricle has a thick, muscular wall, and in cross section it appears rounded. The right ventricle wall is thin. Coronary vessels run over the surface of the heart muscle, and they supply the heart itself.",
      ],
      points: [
        "Thick, rounded wall: left ventricle.",
        "Thin wall: right ventricle.",
        "Thick, elastic vessel leaving the left ventricle: aorta.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Magnification is the size of the drawing divided by the actual size of the specimen.",
    "Label lines are straight, do not cross, and each touches the structure it names.",
    "The gizzard of a fowl has a thick muscular wall and grinds food with grit.",
    "The femur is the single long bone of the thigh, and the humerus is the bone of the upper arm.",
    "The left ventricle has the thickest wall in the heart.",
    "Never taste or smell a specimen during a practical.",
  ],
  summary:
    "Practical work needs safe handling, careful dissection and clear drawings. A fowl's crop stores food, its gizzard grinds it, and its caeca lie at the junction of the intestines. A mammal's skeleton is identified by bones such as the femur, humerus, scapula and sternum. In a sheep's heart, the thick, rounded left ventricle wall and the aorta are the key features.",
  quick: {
    intro: "Week 8 practical sheet. Safe dissection, drawing to specification, and identification of specimens.",
    blocks: [
      {
        heading: "1. Drawing",
        points: [
          "Magnification = size of drawing ÷ actual size, in the same unit.",
          "Sharp HB pencil. Single lines. Straight ruled label lines that do not cross.",
        ],
        warning: "Do not shade or colour a biological drawing.",
      },
      {
        heading: "2. Fowl",
        points: [
          "Crop: stores and softens food. Gizzard: muscular, grinds with grit.",
          "Caeca: two blind sacs at the junction of the intestines.",
        ],
      },
      {
        heading: "3. Skeleton and heart",
        points: [
          "Femur: thigh. Humerus: upper arm. Tibia: thicker lower leg bone. Fibula: thinner.",
          "Heart: thick, rounded left ventricle wall. Thin right ventricle wall.",
        ],
      },
    ],
    likely: [
      { question: "What is the formula for magnification?", answer: "Size of the drawing divided by the actual size of the specimen." },
      { question: "Which part of a fowl grinds food?", answer: "The gizzard, with its hard lining and grit." },
      { question: "Which bone is in the upper arm?", answer: "The humerus." },
      { question: "Which heart chamber has the thicker wall?", answer: "The left ventricle." },
      { question: "What is the cranium?", answer: "The part of the skull that encloses the brain." },
      { question: "Why must label lines not cross?", answer: "Crossing lines make the labels hard to read and do not meet the specification." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The magnification of a biological drawing is found by", options: ["actual size ÷ image size", "image size ÷ actual size", "image size × actual size", "image size − actual size"], answer: "B", explanation: "Magnification is the size of the drawing divided by the actual size of the specimen, in the same unit." },
    { number: 2, kind: "Objective", prompt: "A bone measures 3 cm in real life and 12 cm on the drawing. The magnification is", options: ["0.25", "9", "4", "15"], answer: "C", explanation: "The drawing is 12 cm and the actual bone is 3 cm, so 12 ÷ 3 = 4." },
    { number: 3, kind: "Objective", prompt: "The correct tool for a biological drawing is", options: ["a sharp HB pencil", "a felt-tip pen", "a coloured pencil", "a ballpoint pen"], answer: "A", explanation: "A sharp HB pencil gives clean, fine single lines, and it does not need colour or shading." },
    { number: 4, kind: "Objective", prompt: "The label lines on a biological drawing should be", options: ["straight and not crossing each other", "curved and crossing each other", "drawn in coloured pencil", "written inside the outline"], answer: "A", explanation: "Straight label lines that do not cross make the labels clear, as the specification requires." },
    { number: 5, kind: "Objective", prompt: "The thin-walled sac at the base of a fowl's neck that stores and softens food is the", options: ["cloaca", "gizzard", "caecum", "crop"], answer: "D", explanation: "The crop is an enlargement of the oesophagus, and it stores and softens food before digestion." },
    { number: 6, kind: "Objective", prompt: "The gizzard of a fowl is", options: ["thin-walled and stores food", "muscular and grinds food with grit", "a pouch that absorbs water", "a gland that makes bile"], answer: "B", explanation: "The gizzard has a thick muscular wall and a hard lining, and it grinds food with the grit that the bird swallows." },
    { number: 7, kind: "Objective", prompt: "The two blind sacs at the junction of the small and large intestines of a fowl are the", options: ["tonsils", "villi", "caeca", "lacteals"], answer: "C", explanation: "The caeca are blind sacs at the junction of the small and large intestines of a fowl." },
    { number: 8, kind: "Objective", prompt: "The bone of the upper arm in a mammal is the", options: ["tibia", "femur", "radius", "humerus"], answer: "D", explanation: "The humerus is the single long bone of the upper arm, between the shoulder and the elbow." },
    { number: 9, kind: "Objective", prompt: "The single long bone of the thigh is the", options: ["humerus", "femur", "ulna", "fibula"], answer: "B", explanation: "The femur is the longest bone of the body, and it lies in the thigh." },
    { number: 10, kind: "Objective", prompt: "The thicker bone of the lower leg, on the inner side, is the", options: ["tibia", "fibula", "radius", "ulna"], answer: "A", explanation: "The tibia is the thicker bone of the lower leg, and the fibula is the thinner bone beside it." },
    { number: 11, kind: "Objective", prompt: "The flat bone at the centre of the front of the ribcage is the", options: ["clavicle", "scapula", "sternum", "pelvis"], answer: "C", explanation: "The sternum, or breastbone, is the flat bone that joins the ribs at the front of the chest." },
    { number: 12, kind: "Objective", prompt: "The flat, triangular bone on the back of the shoulder is the", options: ["femur", "sternum", "scapula", "ilium"], answer: "C", explanation: "The scapula, or shoulder blade, is a flat triangular bone on the back of the shoulder." },
    { number: 13, kind: "Objective", prompt: "The part of the skull that encloses the brain is the", options: ["mandible", "cranium", "maxilla", "vertebra"], answer: "B", explanation: "The cranium is the part of the skull that encloses and protects the brain." },
    { number: 14, kind: "Objective", prompt: "The many bones that make up the spine are called", options: ["vertebrae", "phalanges", "carpals", "metacarpals"], answer: "A", explanation: "The vertebrae form the vertebral column, which runs down the back." },
    { number: 15, kind: "Objective", prompt: "The coronary arteries are found", options: ["in the lumen of the aorta", "inside the right atrium only", "in the septum only", "on the surface of the heart muscle"], answer: "D", explanation: "The coronary arteries run over the outside of the heart and supply the heart muscle itself." },
    { number: 16, kind: "Theory", prompt: "Describe the safety precautions you would take during the dissection of a fowl.", answer: "Wear a lab coat, gloves and eye protection. Use a dissecting tray and pin the specimen down. Never taste or smell the specimen, and tie back long hair. Wash the hands and tray after the practical, and place waste in the container provided. Report any cut or spill to the teacher at once." },
    { number: 17, kind: "Theory", prompt: "Describe how you would make a labelled biological drawing that meets the specification.", answer: "Use a sharp HB pencil and draw single, clean lines without shading or colour. Make the drawing large, using at least half the space. Draw the outline first, then the details. Use a ruler for straight label lines that do not cross, and write each label horizontally outside the drawing. Add a title that names the specimen and the magnification." },
    { number: 18, kind: "Theory", prompt: "A drawing of a specimen is 9 cm long, and the actual specimen is 1.5 cm long. Calculate the magnification and state what it means.", answer: "Magnification = 9 ÷ 1.5 = 6. The drawing is six times the actual size of the specimen." },
    { number: 19, kind: "Theory", prompt: "Explain how you would tell the left ventricle from the right ventricle of a sheep's heart.", answer: "The left ventricle has a much thicker muscular wall, and in cross section it looks rounded. The right ventricle wall is thin. The aorta leaves the left ventricle, and the pulmonary artery leaves the right ventricle, so following the great vessels confirms which chamber is which." },
    { number: 20, kind: "Theory", prompt: "Name four bones you would identify in the skeleton of a mammal, and give one feature of each that helps you identify it.", answer: "The femur is the longest bone of the body, and it lies in the thigh. The humerus is the single long bone of the upper arm. The scapula is a flat, triangular bone on the back of the shoulder. The sternum is the flat breastbone at the front of the chest." },
  ] as PracticeQuestion[],
};
