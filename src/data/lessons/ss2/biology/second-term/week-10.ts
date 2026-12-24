import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondBiologyWeek10: Lesson = {
  id: "ss2-second-biology-week-10",
  week: "Week 10",
  title: "Comparing reproduction and reproductive behaviour in animals",
  subtitle: "Compare how vertebrate groups fertilise eggs, develop their young and feed their embryos, and describe reproductive behaviour with named examples.",
  source: "Written by Edify for the SS2 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Compare reproduction in the vertebrate groups by mode of fertilisation, development of the zygote, feeding of the embryo and parental care.",
    "Explain the terms oviparous, ovoviviparous and viviparous, with an example of each.",
    "Describe with examples the reproductive behaviours of animals, including courtship, nest building and parental care.",
    "Explain how the method of fertilisation affects the number of eggs and the amount of care given to the young.",
  ],
  sections: [
    {
      heading: "1. Fertilisation: external or internal",
      paragraphs: [
        "In external fertilisation, the sperm and the ova meet outside the body of the female, usually in water. Most bony fish and frogs and toads fertilise their eggs in this way. The male releases sperm over the eggs after the female lays them. Because the eggs are exposed, many more are usually produced than in animals with internal fertilisation.",
        "In internal fertilisation, the sperm are deposited inside the female's body, and the zygote forms there. Reptiles, birds and mammals fertilise their eggs internally. Internal fertilisation means that the eggs are protected, and the animal can produce fewer eggs with better chances of survival.",
      ],
    },
    {
      heading: "2. Development of the zygote",
      paragraphs: [
        "An oviparous animal lays eggs that develop outside the mother's body. Most fish, amphibians, birds and reptiles are oviparous. The eggs have a shell or a protective coat, and the embryo develops in the egg until it hatches.",
        "An ovoviviparous animal keeps the eggs inside its body until they hatch, so the young are born alive, but they are not nourished through a placenta. Some sharks and some vipers are ovoviviparous, and the embryo is fed from the yolk in its egg.",
        "A viviparous animal gives birth to live young that have developed inside the mother's body. In placental mammals, the embryo develops in the uterus and is nourished by the placenta. Marsupials, such as the kangaroo, give birth to young at a very early stage of development, and the young then complete their growth in a pouch.",
      ],
      table: {
        caption: "Reproduction in the vertebrate groups",
        head: ["Group", "Fertilisation", "Development", "Feeding of embryo", "Parental care"],
        rows: [
          ["Fish (most bony fish)", "External", "Oviparous; eggs develop outside", "Yolk", "Usually none; some males guard the nest"],
          ["Amphibians (frogs and toads)", "External", "Oviparous; eggs in water, tadpole larva", "Yolk", "Little or none"],
          ["Reptiles (lizards, snakes, crocodiles)", "Internal", "Mostly oviparous with leathery or hard shelled eggs", "Yolk", "Little; some crocodiles guard the nest"],
          ["Birds", "Internal", "Oviparous with hard shelled eggs", "Yolk", "Incubation and feeding of chicks"],
          ["Monotremes (platypus, echidna)", "Internal", "Oviparous; lay eggs", "Yolk", "Young feed on milk"],
          ["Placental mammals", "Internal", "Viviparous", "Placenta", "Milk from the mammary glands"],
          ["Marsupials (kangaroo)", "Internal", "Viviparous; young born at an early stage", "Short placenta, then milk in the pouch", "Pouch and milk"],
        ],
      },
    },
    {
      heading: "3. Feeding the embryo",
      paragraphs: [
        "The yolk is a store of food in the egg. Fish, amphibians, reptiles and birds feed their embryos from the yolk, and the embryo uses it until it hatches or is ready to feed itself.",
        "In placental mammals, the placenta supplies the embryo with food and oxygen from the mother's blood, and it removes wastes. After birth, the young are fed on milk produced by the mammary glands. Birds feed their chicks after hatching, when the yolk has been used up.",
      ],
    },
    {
      heading: "4. Parental care",
      paragraphs: [
        "Parental care is any behaviour by a parent that improves the survival of its young. It is most developed in birds and mammals. Birds incubate their eggs to keep them warm and bring food to the chicks. Mammals nurse their young on milk and protect them from danger.",
        "Parental care is rare in most fish and amphibians. Many species lay large numbers of eggs and leave them. Some fish, such as the male three-spined stickleback, guard the nest and the young.",
      ],
    },
    {
      heading: "5. Reproductive behaviour in animals",
      paragraphs: [
        "Courtship is the behaviour that brings a male and female together for mating. Many animals use displays, sounds or dances. Territorial behaviour is when a male defends an area, which may contain food, a mate or a nest site.",
        "The three-spined stickleback is a fish. During the breeding season, the male develops a red belly and builds a nest from plant material, held together with a sticky secretion from his kidneys. He performs a zigzag dance to lead a female to the nest. After she lays eggs in it, he fertilises them and guards the nest until the young leave.",
        "The village weaver is a bird found in Nigeria. The male weaves a hanging nest of grass and leaves. He hangs upside down on the nest to display to females. The female inspects the nests, and she tends to choose a male whose nest is well made. After mating, the female builds the inside of the nest and lays her eggs in it.",
        "In frogs, males call to attract females during the breeding season. During amplexus, the male grasps the female from behind and releases sperm over the eggs as she lays them.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Fish and most amphibians have external fertilisation. Reptiles, birds and mammals have internal fertilisation.",
    "The platypus and the echidna are mammals that lay eggs.",
    "Ovoviviparous animals keep the eggs inside the body until they hatch, but they are not nourished by a placenta.",
    "A young kangaroo completes its development in the pouch after an early birth.",
    "The male three-spined stickleback builds the nest and performs a zigzag dance.",
    "In a frog, the tadpole is the larval stage that lives in water and breathes with gills.",
  ],
  summary:
    "Fish and amphibians usually fertilise externally, while reptiles, birds and mammals fertilise internally. Eggs may develop outside the mother (oviparous), inside her until hatching (ovoviviparous), or inside her body with live birth (viviparous). The yolk feeds embryos of fish, amphibians, reptiles and birds, and the placenta feeds placental mammal embryos. Reproductive behaviours such as courtship, nest building and territory defence are shown by animals such as the stickleback, the village weaver and the frog.",
  quick: {
    intro: "Week 10 revision sheet. Fertilisation, development, embryo feeding, parental care and reproductive behaviour in vertebrates.",
    blocks: [
      {
        heading: "1. Fertilisation and development",
        points: [
          "External: fish, frogs and toads. Internal: reptiles, birds, mammals.",
          "Oviparous: eggs develop outside. Ovoviviparous: eggs hatch inside. Viviparous: live birth.",
        ],
      },
      {
        heading: "2. Feeding the embryo",
        points: [
          "Yolk: fish, amphibians, reptiles, birds, monotremes.",
          "Placenta: placental mammals. Milk after birth: mammals.",
        ],
        warning: "The platypus is a mammal that lays eggs.",
      },
      {
        heading: "3. Behaviour",
        points: [
          "Stickleback: nest, kidney secretion, zigzag dance.",
          "Village weaver: hanging nest of grass. Frog: calling and amplexus.",
        ],
      },
    ],
    likely: [
      { question: "What is external fertilisation?", answer: "Fertilisation that takes place outside the body of the female, usually in water." },
      { question: "What is an oviparous animal?", answer: "An animal that lays eggs that develop outside the mother's body." },
      { question: "How does a placental mammal feed its embryo?", answer: "Through the placenta, which passes food and oxygen from the mother's blood." },
      { question: "What is amplexus?", answer: "The mating position in frogs, in which the male grasps the female while she lays eggs." },
      { question: "What is the larval stage of a frog?", answer: "The tadpole, which lives in water and breathes with gills." },
      { question: "Which parent does most of the nest work in the village weaver?", answer: "The male builds the hanging nest, and the female finishes the inside." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Fertilisation takes place outside the body in", options: ["reptiles", "birds", "most mammals", "most bony fish"], answer: "D", explanation: "Most bony fish release eggs and sperm into water, where fertilisation takes place outside the female's body." },
    { number: 2, kind: "Objective", prompt: "Birds fertilise their eggs", options: ["externally, after the egg is laid", "internally, before the egg is laid", "by budding", "by spores"], answer: "B", explanation: "In birds, the sperm meets the ovum inside the female's oviduct, and the egg is then laid with its shell." },
    { number: 3, kind: "Objective", prompt: "An oviparous animal is one that", options: ["lays eggs that develop outside the mother's body", "gives birth to live young", "carries its young in a pouch", "produces milk for its young"], answer: "A", explanation: "Oviparous animals lay eggs, and the embryo develops outside the mother." },
    { number: 4, kind: "Objective", prompt: "A placental mammal feeds its embryo through the", options: ["gizzard", "crop", "placenta", "yolk sac alone"], answer: "C", explanation: "The placenta passes food and oxygen from the mother's blood to the embryo and takes away wastes." },
    { number: 5, kind: "Objective", prompt: "Which of these is an egg-laying mammal?", options: ["platypus", "kangaroo", "bat", "dolphin"], answer: "A", explanation: "The platypus is a monotreme, which means a mammal that lays eggs. The kangaroo, bat and dolphin all give birth to live young." },
    { number: 6, kind: "Objective", prompt: "Young kangaroos complete their development in the", options: ["nest of grass", "pouch", "oviduct", "water"], answer: "B", explanation: "A young kangaroo is born at an early stage and moves into the pouch, where it feeds on milk and continues to grow." },
    { number: 7, kind: "Objective", prompt: "The male three-spined stickleback attracts a female by", options: ["flying above the water", "laying eggs", "singing at dawn only", "a zigzag dance around the nest"], answer: "D", explanation: "The male leads the female to the nest with a zigzag swimming display." },
    { number: 8, kind: "Objective", prompt: "Which bird builds a hanging nest woven from grass?", options: ["flamingo", "hummingbird", "village weaver", "ostrich"], answer: "C", explanation: "The village weaver weaves a hanging nest from grass and leaves, and it is common in Nigeria." },
    { number: 9, kind: "Objective", prompt: "The sticky secretion that holds the nest of a male stickleback together comes from his", options: ["gizzard", "liver", "salivary glands", "kidneys"], answer: "D", explanation: "The male stickleback uses a secretion from his kidneys to glue the plant material of the nest together." },
    { number: 10, kind: "Objective", prompt: "The mating position in frogs in which the male clasps the female is called", options: ["amplexus", "courtship", "incubation", "metamorphosis"], answer: "A", explanation: "In amplexus, the male grasps the female, and he releases sperm over the eggs as she lays them." },
    { number: 11, kind: "Objective", prompt: "The larval stage of a frog, which lives in water and breathes with gills, is the", options: ["nymph", "tadpole", "caterpillar", "fingerling"], answer: "B", explanation: "The tadpole is the larva of a frog. It has gills and a tail, and it later changes into a frog." },
    { number: 12, kind: "Objective", prompt: "Parental care in birds includes", options: ["fertilising the eggs externally", "incubating the eggs and feeding the chicks", "giving birth to live young", "carrying the young in a pouch"], answer: "B", explanation: "Birds keep eggs warm by incubating them and bring food to the chicks after they hatch." },
    { number: 13, kind: "Objective", prompt: "In most fish, the embryo is fed mainly by", options: ["the blood of the mother", "placenta", "milk", "yolk"], answer: "D", explanation: "Fish eggs contain a yolk, which is a store of food for the developing embryo." },
    { number: 14, kind: "Objective", prompt: "The feature of reptile eggs that allows them to be laid on land is", options: ["a gelatinous coat in the water", "a thin jelly coat that needs water", "a shell that stops the egg drying out", "an open tube at one end"], answer: "C", explanation: "Reptile eggs have a leathery or hard shell and membranes that protect the embryo from drying out on land." },
    { number: 15, kind: "Objective", prompt: "The method of reproduction in which eggs hatch inside the mother, who then gives birth to live young, is called", options: ["ovoviviparity", "oviparity", "placental viviparity", "budding"], answer: "A", explanation: "Ovoviviparous animals retain the eggs inside the body until they hatch, as in some sharks and some vipers." },
    { number: 16, kind: "Theory", prompt: "Compare how a fish, a bird and a placental mammal feed their embryos.", answer: "A fish and a bird feed their embryos from the yolk stored in the egg. A placental mammal feeds its embryo through the placenta, which passes food and oxygen from the mother's blood and removes wastes. After birth, the mammal young are fed on milk, while the bird chicks are fed by their parents after hatching." },
    { number: 17, kind: "Theory", prompt: "Explain the difference between external and internal fertilisation, and give one group of animals that uses each.", answer: "In external fertilisation, sperm and ova meet outside the female's body, usually in water. Fish and frogs are examples. In internal fertilisation, sperm are deposited inside the female, and the zygote forms in her body. Birds, reptiles and mammals are examples." },
    { number: 18, kind: "Theory", prompt: "Describe the reproductive behaviour of the three-spined stickleback.", answer: "During the breeding season, the male develops a red belly. He builds a nest from plant material held together with a sticky secretion from his kidneys. He performs a zigzag dance to lead a female to the nest. After she lays her eggs, he fertilises them and guards the nest until the young leave." },
    { number: 19, kind: "Theory", prompt: "Describe the nest building and courtship of the village weaver.", answer: "The male weaves a hanging nest from grass and leaves, and he displays to females, sometimes hanging upside down on the nest. Females inspect the nests and tend to choose a male whose nest is well made. After mating, the female builds the inside of the nest and lays her eggs in it." },
    { number: 20, kind: "Theory", prompt: "Describe the parental care shown by a bird and by a fish, and explain the advantage of this care for the young.", answer: "A bird incubates its eggs to keep them warm and brings food to the chicks after they hatch. A male stickleback guards the nest and the young. Parental care improves the chances of survival of the young, so fewer eggs need to be produced than in a species with no care." },
  ] as PracticeQuestion[],
};
