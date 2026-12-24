import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondBiologyWeek2: Lesson = {
  id: "ss2-second-biology-week-2",
  week: "Week 02",
  title: "Feeding habits",
  subtitle: "Name the feeding habits of animals, and explain how mouthparts, teeth and the gut are modified for each kind of diet.",
  source: "Written by Edify for the SS2 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Enumerate the main feeding habits of animals: herbivory, carnivory, omnivory, detritivory, parasitism and filter feeding.",
    "Explain holozoic nutrition and its five stages.",
    "Describe how the mouthparts and teeth of animals are modified for their feeding habit.",
    "Explain how the length of the alimentary canal is linked to the diet of an animal.",
    "Describe the feeding mechanism of a filter feeder.",
  ],
  sections: [
    {
      heading: "1. Holozoic nutrition",
      paragraphs: [
        "Most animals feed holozoically. They take in solid or liquid food, digest it inside the body, absorb the digested food into the blood or lymph, and then use it. The stages are ingestion (taking food in), digestion (breaking it down), absorption (passing the small molecules into the body), assimilation (using them in the cells) and egestion (passing out the undigested waste).",
        "Plants and some protists make their own food by photosynthesis. Animals must find food, so their feeding habits and the structures that go with them are a central part of their biology.",
      ],
    },
    {
      heading: "2. The main feeding habits",
      paragraphs: [
        "A herbivore eats plants only. A carnivore eats other animals. An omnivore eats both plants and animals. A detritivore feeds on dead organic matter in the soil, such as the earthworm, which takes in soil and decaying leaves. A scavenger feeds on the bodies of animals that are already dead, such as the vulture.",
        "A parasite lives on or in a host and takes food from it, usually harming the host. The tapeworm lives in the intestine of a host and the female mosquito takes a blood meal from a host. A filter feeder strains small food particles out of water. Flamingos and baleen whales are filter feeders.",
        "Example: the chickens kept by Mrs Bello in her compound scratch for insects, peck at grains and eat kitchen scraps. Chickens are omnivores, and their diet shows that this habit is not always strict.",
      ],
    },
    {
      heading: "3. Mouthparts and teeth as adaptations",
      paragraphs: [
        "The shape of an animal's teeth or mouthparts matches its food. A lion has long, sharp canines to kill and tear flesh, and its cheek teeth shear meat. A cow has broad, flat molars at the back of the jaw that grind grass. It has no upper incisors, but it bites grass against a hard pad on the upper jaw.",
        "A grasshopper has mandibles that chew leaves. A female mosquito has a piercing and sucking mouthpart that enters the skin to reach blood. A butterfly has a long, coiled proboscis that unrolls to reach the nectar in flowers. Birds show the same link between structure and food: a finch has a short, thick beak for cracking seeds, a hummingbird has a long, thin bill for reaching nectar, and a heron has a long, pointed bill for catching fish.",
      ],
      table: {
        caption: "Feeding habit, diet and the structure that matches it",
        head: ["Feeding habit", "Example", "Structure", "Diet"],
        rows: [
          ["Herbivore", "Cow", "Broad, flat molars; long gut; four-compartment stomach", "Grass and leaves"],
          ["Carnivore", "Lion", "Long, sharp canines; shearing cheek teeth; short gut", "Other animals"],
          ["Omnivore", "Man", "Incisors, canines, premolars and molars", "Plants and animals"],
          ["Filter feeder", "Flamingo", "Bill with fine lamellae", "Tiny organisms strained from water"],
          ["Parasite", "Tapeworm", "Hooked head; no alimentary canal", "Digested food of the host"],
        ],
      },
    },
    {
      heading: "4. Length of the gut and diet",
      paragraphs: [
        "Plant material is hard to digest because the cell walls contain cellulose, and animals cannot make the enzymes to break it down. Herbivores therefore tend to have a longer alimentary canal than carnivores of a similar size, which gives food more time to be digested and absorbed.",
        "The cow is a ruminant. Its stomach has four compartments: the rumen, the reticulum, the omasum and the abomasum. Microorganisms in the rumen break down cellulose, and the cow later chews the cud and swallows it again. The abomasum is the true stomach, the part that secretes acid and enzymes, like the stomach of man.",
      ],
    },
    {
      heading: "5. Filter feeding",
      paragraphs: [
        "A flamingo feeds with its head upside down in shallow water. It pumps water through its bill, and fine comb-like plates called lamellae trap small organisms, such as algae and small crustaceans, while the water flows out. The tongue then pushes the food to the throat.",
        "A baleen whale has plates of baleen hanging from its upper jaw instead of teeth. It takes in a large mouthful of water containing krill, pushes the water out through the baleen, and the krill are trapped and swallowed. Both animals show that filter feeding is useful where food is small and abundant.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Holozoic nutrition has five stages: ingestion, digestion, absorption, assimilation and egestion.",
    "A herbivore usually has a longer alimentary canal and flat grinding molars.",
    "The cow has a four-compartment stomach. Microorganisms in the rumen break down cellulose.",
    "The female mosquito has a piercing and sucking mouthpart. The male does not bite.",
    "Flamingos and baleen whales are filter feeders.",
    "A scavenger feeds on dead animals. A detritivore feeds on dead organic matter in the soil.",
  ],
  summary:
    "Animals feed as herbivores, carnivores, omnivores, detritivores, scavengers, parasites or filter feeders. Their teeth and mouthparts are shaped for their food, so a lion has sharp canines and a cow has flat molars. Herbivores usually have a longer gut because plant cellulose is hard to digest. Filter feeders such as flamingos and baleen whales strain small food from water.",
  quick: {
    intro: "Week 2 revision sheet. Feeding habits, the structures that match them, and filter feeding.",
    blocks: [
      {
        heading: "1. Feeding habits",
        points: [
          "Herbivore: plants. Carnivore: animals. Omnivore: both.",
          "Detritivore: dead organic matter in soil. Scavenger: dead animals.",
          "Parasite: lives on or in a host and takes food from it.",
        ],
      },
      {
        heading: "2. Structures and diet",
        points: [
          "Lion: long, sharp canines for killing and tearing flesh.",
          "Cow: flat molars for grinding grass. Four-compartment stomach.",
          "Mosquito: piercing and sucking mouthparts. Butterfly: coiled proboscis for nectar.",
        ],
        warning: "The male mosquito does not bite. Only the female takes blood.",
      },
      {
        heading: "3. Filter feeding",
        points: [
          "Flamingo: lamellae in the bill trap small organisms.",
          "Baleen whale: baleen plates trap krill.",
        ],
      },
    ],
    likely: [
      { question: "What is holozoic nutrition?", answer: "Taking in solid or liquid food, digesting it inside the body, and absorbing and using the digested food." },
      { question: "What is a detritivore?", answer: "An organism that feeds on dead organic matter in the soil, such as the earthworm." },
      { question: "Why do herbivores often have a longer gut?", answer: "Plant cellulose is hard to digest, so food needs more time in the gut." },
      { question: "What is the function of the rumen?", answer: "It holds food where microorganisms break down cellulose." },
      { question: "Name two filter feeders.", answer: "Flamingos and baleen whales." },
      { question: "What is a scavenger?", answer: "An animal that feeds on the bodies of animals that are already dead." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Which term describes an animal that feeds only on plants?", options: ["herbivore", "carnivore", "omnivore", "detritivore"], answer: "A", explanation: "A herbivore eats plants only. A detritivore feeds on dead organic matter in the soil." },
    { number: 2, kind: "Objective", prompt: "Which term describes an animal that eats both plants and other animals?", options: ["herbivore", "carnivore", "omnivore", "parasite"], answer: "C", explanation: "An omnivore takes in both plant and animal food, as man and the chicken do." },
    { number: 3, kind: "Objective", prompt: "Which term best describes an earthworm that feeds on dead leaves and other organic matter in the soil?", options: ["parasite", "carnivore", "detritivore", "herbivore"], answer: "C", explanation: "A detritivore feeds on dead organic matter. The earthworm takes in soil and decaying material." },
    { number: 4, kind: "Objective", prompt: "A tapeworm living in the intestine of a host and taking food from it shows", options: ["commensalism", "parasitism", "saprophytism", "predation"], answer: "B", explanation: "Parasitism is a relationship in which one organism lives on or in another and takes food from it, usually harming it." },
    { number: 5, kind: "Objective", prompt: "Filter feeding is practised by", options: ["lions", "vultures", "snakes", "flamingos"], answer: "D", explanation: "Flamingos pump water through their bills and trap small organisms on lamellae." },
    { number: 6, kind: "Objective", prompt: "The long, sharp canine teeth of a lion are an adaptation for", options: ["killing and tearing flesh", "grinding grass", "cutting seeds", "filtering water"], answer: "A", explanation: "Canines are pointed and tear food. A carnivore uses them to kill prey and tear the flesh." },
    { number: 7, kind: "Objective", prompt: "The broad, flat molars of a cow are an adaptation for", options: ["tearing flesh", "piercing skin", "sucking nectar", "grinding plant material"], answer: "D", explanation: "Flat molars work against each other to grind grass and leaves before swallowing." },
    { number: 8, kind: "Objective", prompt: "The long, coiled proboscis of a butterfly is an adaptation for", options: ["sucking nectar", "tearing flesh", "crushing seeds", "filtering plankton"], answer: "A", explanation: "The proboscis unrolls to reach the nectar at the base of flowers." },
    { number: 9, kind: "Objective", prompt: "A female mosquito takes a blood meal using", options: ["a beak with lamellae", "piercing and sucking mouthparts", "flat grinding molars", "a muscular gizzard"], answer: "B", explanation: "The female mosquito has mouthparts that pierce the skin and draw up blood." },
    { number: 10, kind: "Objective", prompt: "In a cow, cellulose is broken down with the help of microorganisms in the", options: ["rumen", "abomasum", "duodenum", "crop"], answer: "A", explanation: "The rumen is the first compartment of the cow's stomach, and it contains microorganisms that digest cellulose." },
    { number: 11, kind: "Objective", prompt: "The stomach of a cow has how many compartments?", options: ["one", "four", "three", "two"], answer: "B", explanation: "The four compartments are the rumen, reticulum, omasum and abomasum." },
    { number: 12, kind: "Objective", prompt: "A scavenger is an animal that feeds mainly on", options: ["living plants", "the blood of hosts", "dead animal remains", "algae in water"], answer: "C", explanation: "A scavenger eats animals that are already dead, such as the vulture." },
    { number: 13, kind: "Objective", prompt: "Holozoic nutrition means", options: ["making food from sunlight", "absorbing dissolved food through the body surface", "taking in food and digesting it inside the body", "feeding on decaying matter outside the body"], answer: "C", explanation: "Holozoic animals take in food, digest it inside the body, and then absorb and use the digested food." },
    { number: 14, kind: "Objective", prompt: "The correct sequence of the stages of holozoic nutrition is", options: ["digestion, ingestion, absorption, egestion", "absorption, ingestion, digestion, egestion", "egestion, ingestion, digestion, absorption", "ingestion, digestion, absorption, egestion"], answer: "D", explanation: "Food is first taken in, then digested, then absorbed, and undigested waste is finally egested." },
    { number: 15, kind: "Objective", prompt: "The mandibles of a grasshopper are adapted for", options: ["filtering plankton", "sucking blood", "sipping nectar", "chewing plant material"], answer: "D", explanation: "Mandibles are hard jaws that bite and chew leaves." },
    { number: 16, kind: "Theory", prompt: "Explain how the teeth of a carnivore differ from those of a herbivore, and link each difference to the diet.", answer: "A carnivore has long, sharp canines that kill and tear flesh, and cheek teeth that shear meat. A herbivore has broad, flat molars that grind plant material, and it often has no upper incisors. The shape of each tooth matches the hardness and texture of the food it must process." },
    { number: 17, kind: "Theory", prompt: "Describe the feeding mechanism of a filter feeder, using either the flamingo or the baleen whale as your example.", answer: "The flamingo feeds with its head upside down and pumps water through its bill. Fine lamellae in the bill trap small organisms, and the water flows out. The tongue pushes the trapped food to the throat. A baleen whale takes in a mouthful of water with krill, forces the water out through the baleen plates, and swallows the trapped krill." },
    { number: 18, kind: "Theory", prompt: "Explain why a herbivore usually has a longer alimentary canal than a carnivore of similar size.", answer: "Plant material contains cellulose, which the animal cannot digest without help from microorganisms. A longer gut gives the food more time in contact with enzymes and microorganisms, and so more of it is digested and absorbed. Meat is easier to digest, so a carnivore does not need as long a gut." },
    { number: 19, kind: "Theory", prompt: "Describe how the stomach of a cow digests grass, naming the compartment where microorganisms work and the part that secretes acid and enzymes.", answer: "Grass is swallowed and passes first into the rumen, where microorganisms break down cellulose. The cow later regurgitates the food as cud, chews it, and swallows it again. Food then passes through the reticulum and omasum to the abomasum, which is the true stomach. The abomasum secretes acid and enzymes, as the stomach of man does." },
    { number: 20, kind: "Theory", prompt: "Name two beak adaptations of birds to their diets, and give one example for each.", answer: "A short, thick beak for cracking seeds, as in the finch. A long, thin bill for reaching nectar, as in the hummingbird. A long, pointed bill for catching fish, as in the heron. Any two of these, with a matching example, is correct." },
  ] as PracticeQuestion[],
};
