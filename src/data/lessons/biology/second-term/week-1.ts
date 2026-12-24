import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const bio2Week1: Lesson = {
  id: "ss1-second-biology-week-1",
  week: "Week 01",
  title: "Tissues and supporting systems",
  subtitle: "Find out how plants and animals stay upright and move, from the cells that give support to the skeletons and muscles that work together.",
  source: "Written by Edify for the SS1 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Name the supporting tissues of plants and state where each is found.",
    "Compare the endoskeleton, the exoskeleton and the hydrostatic skeleton.",
    "Describe the tissues of bone and cartilage and their functions.",
    "Explain how muscles and joints work together to produce movement.",
  ],
  sections: [
    {
      heading: "1. Supporting tissues in plants",
      paragraphs: [
        "A herbaceous plant stays upright mainly because of turgor. Water inside the vacuoles of parenchyma cells presses against the cell wall and makes the stem firm. Collenchyma is a living supporting tissue, found just under the epidermis of young stems and leaf stalks; its cells have thick cellulose walls at the corners, which allow the stem to bend without breaking. Sclerenchyma is a dead supporting tissue, with thick walls strengthened by lignin. Sclerenchyma fibres are found in mature stems and in woody plants, where they provide strength.",
      ],
      points: [
        "Turgor: water in vacuoles pushing on the cell wall.",
        "Collenchyma: living cells with thick corners; flexible support in young stems.",
        "Sclerenchyma: dead cells with lignified walls; strong support in mature stems.",
      ],
    },
    {
      heading: "2. Skeletons in animals",
      paragraphs: [
        "An endoskeleton is inside the body. The vertebrate skeleton is an endoskeleton made of bone and cartilage. It supports the body, protects organs (the skull protects the brain and the ribs protect the heart and lungs), gives attachment points for muscles and produces blood cells in the bone marrow. An exoskeleton is a hard covering outside the body, such as the chitin exoskeleton of an insect. It protects the body, but it must be shed (moulted) for the animal to grow.",
        "A hydrostatic skeleton uses a fluid under pressure in a body cavity to give shape and allow movement. An earthworm has a fluid-filled body cavity. Its circular and longitudinal muscles work against the fluid, so the worm can push its segments forward.",
      ],
    },
    {
      heading: "3. Bone, cartilage and joints",
      paragraphs: [
        "Bone is a living connective tissue. Its matrix contains collagen, which gives flexibility, and calcium phosphate, which gives hardness. Cartilage is softer and more flexible than bone, because its matrix has no hard calcium deposits. It covers the ends of bones at joints, where it reduces friction and absorbs shock. Ligaments join bone to bone, and tendons join muscle to bone.",
        "Muscles work in antagonistic pairs. The biceps contracts to bend the elbow, while the triceps relaxes; to straighten the arm, the triceps contracts and the biceps relaxes. The two muscles pull in opposite directions, so movement is controlled in both directions.",
      ],
      points: [
        "Bone: collagen for flexibility and calcium phosphate for hardness.",
        "Cartilage: no calcium deposits; covers the ends of bones.",
        "Tendon: muscle to bone. Ligament: bone to bone.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Turgor pressure keeps soft plants upright; a wilting plant has lost turgor.",
    "Collenchyma and sclerenchyma are both supporting tissues, but only sclerenchyma is dead.",
    "An insect's exoskeleton is made of chitin and must be moulted to grow.",
    "Bone marrow produces blood cells.",
    "Muscles pull but cannot push, so they work in antagonistic pairs.",
  ],
  summary:
    "Plants stay upright by turgor, and by collenchyma and sclerenchyma. Animals have endoskeletons (vertebrates), exoskeletons (insects) or hydrostatic skeletons (earthworms). Bone is hard because of calcium phosphate and flexible because of collagen. Muscles pull through tendons, and antagonistic pairs produce controlled movement.",
  quick: {
    intro: "Week 1 revision sheet. Support in plants and animals.",
    blocks: [
      {
        heading: "1. Plants",
        points: [
          "Turgor in parenchyma; living collenchyma; dead lignified sclerenchyma.",
        ],
      },
      {
        heading: "2. Animals",
        points: [
          "Endoskeleton (vertebrates); exoskeleton of chitin (insects); hydrostatic (earthworm).",
          "Bone: collagen plus calcium phosphate. Cartilage: no calcium deposits.",
        ],
        warning: "An exoskeleton must be moulted for the animal to grow.",
      },
      {
        heading: "3. Movement",
        points: [
          "Tendon: muscle to bone. Ligament: bone to bone.",
          "Muscles work in antagonistic pairs.",
        ],
      },
    ],
    likely: [
      { question: "Which plant tissue is dead and lignified?", answer: "Sclerenchyma." },
      { question: "What material makes an insect's exoskeleton?", answer: "Chitin." },
      { question: "What joins muscle to bone?", answer: "A tendon." },
      { question: "Why does cartilage feel softer than bone?", answer: "It has no hard calcium deposits in its matrix." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Collenchyma gives support to young plant stems because its cells are", options: ["dead and hollow, with lignin in every cell wall", "filled with starch grains that make the stem rigid", "living, with thick cellulose walls at the corners", "thin-walled cells whose strength comes from their starch"], answer: "C" },
    { number: 2, kind: "Objective", prompt: "A dead plant cell with a thick, lignified wall, used for strength, is a", options: ["sieve tube that carries sugars through the phloem", "sclerenchyma fibre", "guard cell that opens and closes the stoma", "root hair that absorbs water from the soil"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "A herbaceous plant stays upright because water in its vacuoles pushes against the cell walls. This is called", options: ["turgor", "transpiration", "osmosis only", "photosynthesis"], answer: "A" },
    { number: 4, kind: "Objective", prompt: "The skeleton of a vertebrate, made of bone inside the body, is an example of a type of", options: ["hydrostatic skeleton", "exoskeleton", "cuticle", "endoskeleton"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "The exoskeleton of an insect is made mainly of", options: ["chitin", "bone", "cartilage", "keratin only"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "An earthworm moves because fluid under pressure in its body cavity works against its", options: ["bones", "shell", "muscles", "eyes"], answer: "C" },
    { number: 7, kind: "Objective", prompt: "Bone is hard mainly because of its", options: ["collagen, the protein that makes bone hard", "water held in the living bone cells", "fat stored in the bone marrow cavity", "calcium phosphate deposited in the matrix"], answer: "D" },
    { number: 8, kind: "Objective", prompt: "Cartilage differs from bone because cartilage", options: ["contains no living cells, so it cannot repair itself", "is a tissue found in the stems of plants and fungi", "has no hard calcium deposits in its matrix, so it is more flexible", "is hollow and filled with bone marrow"], answer: "C" },
    { number: 9, kind: "Objective", prompt: "A ligament joins", options: ["bone to bone", "muscle to bone", "nerve to muscle", "skin to skin"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "A tendon joins", options: ["muscle to bone", "bone to bone", "nerve to gland", "skin to bone"], answer: "A" },
    { number: 11, kind: "Objective", prompt: "The cambium in a woody stem is important because it", options: ["stores starch for the plant to use in the dry season", "carries water and mineral salts up from the roots", "makes the chlorophyll that traps light energy", "produces new xylem and phloem, so the stem thickens"], answer: "D" },
    { number: 12, kind: "Objective", prompt: "The cuticle on a leaf helps the plant to", options: ["absorb water through its surface", "produce food", "move sugars", "reduce water loss"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "When a biceps contracts to bend the elbow, the triceps", options: ["also contracts strongly", "produces the movement", "joins bone to bone", "relaxes"], answer: "D" },
    { number: 14, kind: "Objective", prompt: "The skull protects the", options: ["heart", "brain", "lungs", "stomach"], answer: "B" },
    { number: 15, kind: "Objective", prompt: "Red blood cells are produced in the", options: ["liver", "kidney", "heart", "bone marrow"], answer: "D" },
    { number: 16, kind: "Theory", prompt: "Describe the difference between an endoskeleton and an exoskeleton, giving one example of each.", answer: "An endoskeleton is inside the body and supports it, with muscles attached to it; it grows with the body, as in the vertebrate skeleton of bone. An exoskeleton is a hard covering outside the body, made of chitin in insects. It protects the body but must be moulted for the animal to grow." },
    { number: 17, kind: "Theory", prompt: "Explain how a plant stem stays upright without bones.", answer: "Turgor in the parenchyma cells pushes against the cell walls and keeps the stem firm. Living collenchyma under the epidermis gives flexible support. In mature stems, dead sclerenchyma fibres with lignified walls add strength." },
    { number: 18, kind: "Theory", prompt: "Explain how the hydrostatic skeleton of an earthworm allows it to move forward.", answer: "The body cavity is filled with fluid that cannot be compressed. When the circular muscles of a segment contract, the segment becomes thin and long. The longitudinal muscles then contract to shorten and thicken the segment. Setae anchor the worm, so the segment can push forward against the fluid." },
    { number: 19, kind: "Theory", prompt: "Give two functions of the human skeleton, other than support.", answer: "Protection of organs, such as the skull protecting the brain and the ribs protecting the heart and lungs. Production of blood cells in the bone marrow. Attachment for muscles, which allow movement. Storage of calcium." },
    { number: 20, kind: "Theory", prompt: "A seedling wilts when it has not been watered, even though its stem has no lignified tissue. Explain why.", answer: "The seedling depends on turgor for support. When water is short, the vacuoles lose water and the cells lose turgor, so the soft stem cannot stay firm and wilts. When water is restored, the cells take it in again, turgor returns and the stem stands upright." },
  ] as PracticeQuestion[],
};
