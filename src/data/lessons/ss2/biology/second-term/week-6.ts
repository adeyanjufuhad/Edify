import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondBiologyWeek6: Lesson = {
  id: "ss2-second-biology-week-6",
  week: "Week 06",
  title: "Cell division: mitosis and meiosis",
  subtitle: "List the stages of mitosis and meiosis in order, and distinguish the two kinds of division by their products and their purpose.",
  source: "Written by Edify for the SS2 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "List the stages of mitosis in order and describe the main event of each stage.",
    "List the stages of meiosis I and meiosis II in order and describe the main event of each.",
    "Distinguish between mitosis and meiosis by the number of divisions, the daughter cells and their chromosome number.",
    "Explain how crossing over and independent assortment produce genetic variation in meiosis.",
    "Explain why meiosis is needed in sexually reproducing organisms.",
  ],
  sections: [
    {
      heading: "1. Chromosomes before division",
      paragraphs: [
        "Chromosomes carry the genes, and body cells of an organism have a fixed number of them. In man, a body cell has 46 chromosomes, arranged as 23 pairs. One chromosome in each pair comes from the mother and the other from the father. Chromosomes in a pair are called homologous chromosomes, and they carry genes for the same characteristics. A cell with two sets of chromosomes is diploid, written 2n.",
        "Before any division, the cell goes through interphase. During interphase the DNA is copied, so each chromosome now consists of two identical sister chromatids joined at the centromere. Interphase is preparation for division. It is not itself a stage of mitosis or meiosis.",
      ],
    },
    {
      heading: "2. The stages of mitosis",
      paragraphs: [
        "Mitosis gives two daughter cells that are genetically identical to the parent cell. Its stages are prophase, metaphase, anaphase and telophase, and these are followed by cytokinesis, which divides the cytoplasm.",
        "In prophase the chromosomes condense and become visible, the nuclear envelope breaks down, and the spindle forms. In metaphase the chromosomes line up at the equator of the cell, and each is attached to the spindle by its centromere. In anaphase the centromeres divide, and the sister chromatids are pulled to opposite poles. In telophase the chromosomes reach the poles and uncoil, and a new nuclear envelope forms around each set. Cytokinesis then divides the cytoplasm. In an animal cell a cleavage furrow pinches the cell in two. In a plant cell a cell plate forms across the middle.",
      ],
      table: {
        caption: "Stages of mitosis",
        head: ["Stage", "Main event"],
        rows: [
          ["Prophase", "Chromosomes condense and become visible; nuclear envelope breaks down; spindle forms"],
          ["Metaphase", "Chromosomes line up at the equator of the cell"],
          ["Anaphase", "Centromeres divide; sister chromatids move to opposite poles"],
          ["Telophase", "Chromosomes uncoil at the poles; nuclear envelope reforms"],
          ["Cytokinesis", "Cytoplasm divides into two daughter cells"],
        ],
      },
    },
    {
      heading: "3. The stages of meiosis",
      paragraphs: [
        "Meiosis is a reduction division. It produces four haploid cells, each with one set of chromosomes, from one diploid cell. It happens in two divisions, meiosis I and meiosis II, and it takes place in the ovaries and testes to make gametes.",
        "In meiosis I, prophase I is the longest stage. Homologous chromosomes pair up side by side. Crossing over happens here: non-sister chromatids exchange segments at points called chiasmata. In metaphase I the pairs of homologous chromosomes line up at the equator. In anaphase I the homologous chromosomes separate and move to opposite poles, while the sister chromatids stay together. In telophase I, two haploid cells form, each with chromosomes that still consist of two chromatids.",
        "In meiosis II, the chromosomes do not replicate again. Prophase II and metaphase II resemble mitosis, with single chromosomes at the equator. In anaphase II the sister chromatids separate and move to opposite poles. In telophase II four haploid cells are formed, and each cell contains chromosomes that are no longer paired.",
      ],
    },
    {
      heading: "4. Mitosis compared with meiosis",
      paragraphs: [
        "The two kinds of division are often confused. The table shows the main differences that you need to state in an examination. Use the table as a checklist when you compare them.",
      ],
      table: {
        caption: "Mitosis and meiosis compared",
        head: ["Feature", "Mitosis", "Meiosis"],
        rows: [
          ["Number of divisions", "One", "Two"],
          ["Daughter cells produced", "Two", "Four"],
          ["Chromosome number of daughter cells", "Same as the parent (diploid)", "Half that of the parent (haploid)"],
          ["Genetic makeup of daughter cells", "Identical to the parent", "Genetically different from the parent and from each other"],
          ["Pairing of homologous chromosomes", "Does not occur", "Occurs in prophase I"],
          ["Crossing over", "Does not occur", "Occurs in prophase I"],
          ["Purpose", "Growth, repair, replacement of cells and asexual reproduction", "Production of gametes for sexual reproduction"],
        ],
      },
    },
    {
      heading: "5. Worked example and the reason for meiosis",
      paragraphs: [
        "Worked example: an organism has 8 chromosomes in its body cells, so 2n = 8. After one mitotic division, each daughter cell has 8 chromosomes, the same as the parent. After meiosis, each gamete has 8 ÷ 2 = 4 chromosomes. If two gametes fuse at fertilisation, the zygote again has 4 + 4 = 8 chromosomes.",
        "Meiosis is necessary because fertilisation joins two gametes. If the gametes were diploid, the chromosome number would double in every generation. Meiosis halves the number so that the chromosome number stays constant from one generation to the next. Crossing over and independent assortment of chromosomes in metaphase I make each gamete genetically different, which gives variation for natural selection to act on.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Interphase is not a stage of mitosis. It is the preparation for division, when DNA is copied.",
    "Crossing over happens in prophase I of meiosis, not in mitosis.",
    "In meiosis I the homologous chromosomes separate. In anaphase II the sister chromatids separate.",
    "Mitosis gives two daughter cells, and meiosis gives four.",
    "A human body cell has 46 chromosomes, and a gamete has 23.",
    "In plant cells, cytokinesis forms a cell plate. In animal cells, a cleavage furrow forms.",
  ],
  summary:
    "Mitosis is one division that gives two identical diploid cells, with the stages prophase, metaphase, anaphase and telophase, followed by cytokinesis. Meiosis has two divisions and gives four haploid cells that differ genetically, because of crossing over in prophase I and independent assortment in metaphase I. Meiosis keeps the chromosome number constant across generations.",
  quick: {
    intro: "Week 6 revision sheet. The stages of mitosis and meiosis, and how they differ.",
    blocks: [
      {
        heading: "1. Mitosis",
        points: [
          "Prophase, metaphase, anaphase, telophase, then cytokinesis.",
          "Metaphase: chromosomes at the equator. Anaphase: chromatids move to the poles.",
          "Output: two diploid cells, genetically identical.",
        ],
      },
      {
        heading: "2. Meiosis",
        points: [
          "Meiosis I: prophase I (pairing and crossing over), metaphase I, anaphase I (homologues separate), telophase I.",
          "Meiosis II: prophase II, metaphase II, anaphase II (chromatids separate), telophase II.",
          "Output: four haploid cells, genetically different.",
        ],
        warning: "Crossing over happens in prophase I only, never in mitosis.",
      },
      {
        heading: "3. Worked numbers",
        points: [
          "A human body cell has 46 chromosomes. A gamete has 23.",
          "A cell with 2n = 8: mitosis gives 8 in each daughter; meiosis gives 4 in each gamete.",
        ],
      },
    ],
    likely: [
      { question: "In which stage do chromosomes line up at the equator in mitosis?", answer: "Metaphase." },
      { question: "In which division do homologous chromosomes separate?", answer: "Anaphase I of meiosis." },
      { question: "How many daughter cells does meiosis produce?", answer: "Four." },
      { question: "What is a chiasma?", answer: "The point where non-sister chromatids exchange segments during crossing over." },
      { question: "What is the chromosome number of a human gamete?", answer: "23." },
      { question: "What does cytokinesis do?", answer: "It divides the cytoplasm to form two daughter cells." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "In which stage of mitosis do the chromosomes line up at the equator of the cell?", options: ["prophase", "telophase", "anaphase", "metaphase"], answer: "D", explanation: "In metaphase, the chromosomes are attached to the spindle and lie across the equator." },
    { number: 2, kind: "Objective", prompt: "In which stage of mitosis do sister chromatids separate and move to opposite poles?", options: ["anaphase", "metaphase", "prophase", "telophase"], answer: "A", explanation: "In anaphase, the centromeres divide and the chromatids are pulled to opposite poles." },
    { number: 3, kind: "Objective", prompt: "The nuclear envelope breaks down, and chromosomes become visible, in", options: ["prophase", "telophase", "cytokinesis", "interphase"], answer: "A", explanation: "In prophase, the chromosomes condense and become visible and the nuclear envelope breaks down." },
    { number: 4, kind: "Objective", prompt: "The nuclear envelope reforms and the chromosomes uncoil during", options: ["anaphase", "prophase", "metaphase", "telophase"], answer: "D", explanation: "In telophase, the chromosomes reach the poles, uncoil and a new nuclear envelope forms." },
    { number: 5, kind: "Objective", prompt: "How many daughter cells does one mitotic division produce?", options: ["1", "4", "2", "8"], answer: "C", explanation: "Mitosis is one division that produces two identical daughter cells." },
    { number: 6, kind: "Objective", prompt: "How many divisions take place in meiosis?", options: ["1", "2", "3", "4"], answer: "B", explanation: "Meiosis has two divisions, meiosis I and meiosis II." },
    { number: 7, kind: "Objective", prompt: "The exchange of segments between non-sister chromatids of homologous chromosomes is called", options: ["crossing over", "cytokinesis", "spindle formation", "replication"], answer: "A", explanation: "Crossing over happens in prophase I, where the chromatids exchange segments at chiasmata." },
    { number: 8, kind: "Objective", prompt: "Homologous chromosomes separate and move to opposite poles in", options: ["anaphase I", "anaphase II", "metaphase II", "telophase I"], answer: "A", explanation: "In anaphase I, the homologous chromosomes separate and move apart, while the two sister chromatids of each chromosome stay together." },
    { number: 9, kind: "Objective", prompt: "A cell with 8 chromosomes undergoes meiosis. Each gamete produced contains", options: ["2 chromosomes", "8 chromosomes", "4 chromosomes", "16 chromosomes"], answer: "C", explanation: "Meiosis halves the chromosome number, so 8 ÷ 2 = 4 chromosomes in each gamete." },
    { number: 10, kind: "Objective", prompt: "A human body cell has 46 chromosomes. A sperm cell has", options: ["46 chromosomes", "92 chromosomes", "12 chromosomes", "23 chromosomes"], answer: "D", explanation: "Sperm cells are gametes, which are haploid. They contain 23 chromosomes, half the body cell number." },
    { number: 11, kind: "Objective", prompt: "The main purpose of mitosis in a mammal is", options: ["producing gametes", "growth and repair", "reducing the chromosome number", "crossing over"], answer: "B", explanation: "Mitosis produces identical cells for growth, repair and replacement of worn-out cells." },
    { number: 12, kind: "Objective", prompt: "Which process produces genetically different haploid cells?", options: ["mitosis", "cytokinesis", "meiosis", "interphase"], answer: "C", explanation: "Meiosis produces four haploid cells that differ genetically, because of crossing over and independent assortment." },
    { number: 13, kind: "Objective", prompt: "Independent assortment of chromosomes happens during", options: ["prophase II", "interphase", "telophase II", "metaphase I"], answer: "D", explanation: "In metaphase I, the pairs of homologous chromosomes line up at the equator in random orientation, which produces variation." },
    { number: 14, kind: "Objective", prompt: "Which term names a pair of homologous chromosomes joined together during prophase I?", options: ["nucleolus", "centriole", "spindle", "bivalent"], answer: "D", explanation: "A bivalent is a pair of homologous chromosomes, each with two chromatids, that are joined during prophase I." },
    { number: 15, kind: "Objective", prompt: "In plant cells, what forms the new cell wall during cytokinesis?", options: ["cleavage furrow", "cell plate", "centromere", "chiasma"], answer: "B", explanation: "A cell plate forms across the middle of a dividing plant cell. An animal cell is pinched by a cleavage furrow instead." },
    { number: 16, kind: "Theory", prompt: "List the stages of mitosis in order, and describe what happens to the chromosomes in anaphase.", answer: "The stages in order are prophase, metaphase, anaphase and telophase, followed by cytokinesis. In anaphase, the centromeres divide and the sister chromatids separate. Each chromatid is pulled to the pole on its side of the cell, so each pole receives a complete set of chromosomes." },
    { number: 17, kind: "Theory", prompt: "Compare mitosis and meiosis, giving three differences.", answer: "Mitosis involves one division and produces two cells, while meiosis has two divisions and produces four cells. The daughter cells of mitosis are diploid and identical to the parent, while the cells from meiosis are haploid and genetically different. Homologous chromosomes pair and cross over only in meiosis, not in mitosis." },
    { number: 18, kind: "Theory", prompt: "An organism has 8 chromosomes in each body cell. State the number of chromosomes in each daughter cell after mitosis and after meiosis, and explain the difference.", answer: "After mitosis, each daughter cell has 8 chromosomes, the same as the parent. After meiosis, each daughter cell has 4 chromosomes, half the parent number. The difference is that meiosis includes a reduction division, which separates the homologous pairs, so the cells become haploid." },
    { number: 19, kind: "Theory", prompt: "Explain how crossing over increases genetic variation in the gametes.", answer: "During prophase I, homologous chromosomes pair and non-sister chromatids exchange segments at chiasmata. This swaps alleles between the chromosomes from the mother and the father. Each chromosome that reaches a gamete therefore carries a new mixture of genes, so the gametes differ from the parent cell and from each other." },
    { number: 20, kind: "Theory", prompt: "Explain why meiosis must occur before fertilisation in sexually reproducing organisms.", answer: "Fertilisation joins two gametes. If the gametes were diploid, the zygote would have twice the normal chromosome number, and this would double in each generation. Meiosis halves the chromosome number, so that the zygote has the correct diploid number, and the number stays constant from one generation to the next." },
  ] as PracticeQuestion[],
};
