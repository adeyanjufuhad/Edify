import type { Lesson, LessonSection, PracticeQuestion } from "../../types";

export const fm2Week3: Lesson = {
  id: "ss1-second-further-mathematics-week-3",
  week: "Week 03",
  title: "Calculating devices, binary numbers and flowcharts",
  subtitle: "Trace calculating devices from the abacus to the computer, convert between decimal and binary, add, subtract and multiply in binary, and read and draw flowcharts.",
  source: "Written by Edify for the SS1 Second Term Further Mathematics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the development of calculating devices from the abacus to the computer.",
    "Convert numbers between the decimal and binary systems.",
    "Add, subtract and multiply binary numbers.",
    "Name and use the standard flowchart symbols.",
    "Draw and trace a flowchart for a simple procedure.",
  ],
  sections: [
    {
      heading: "1. Calculating devices",
      paragraphs: [
        "People have always built tools to calculate. The abacus, a frame of beads on rods, was used for thousands of years in Asia and elsewhere; each rod stands for a place value. In the 1600s John Napier invented logarithms and ‘Napier’s bones’ for multiplying, and the slide rule used logarithmic scales to multiply and divide. Mechanical calculators with gears followed, then electronic calculators and finally the digital computer, which does arithmetic in the binary system using millions of tiny switches that are either off (0) or on (1).",
      ],
    },
    {
      heading: "2. Decimal and binary",
      paragraphs: [
        "Decimal (base 10) uses the digits 0 to 9 and place values 1, 10, 100, … . Binary (base 2) uses only 0 and 1, with place values 1, 2, 4, 8, 16, 32, 64, … .",
        "Binary to decimal: multiply each digit by its place value and add. 10110₂ = 16 + 0 + 4 + 2 + 0 = 22. 111111₂ = 32 + 16 + 8 + 4 + 2 + 1 = 63.",
        "Decimal to binary: divide repeatedly by 2 and read the remainders from the bottom up. 45 ÷ 2 = 22 r 1, 22 ÷ 2 = 11 r 0, 11 ÷ 2 = 5 r 1, 5 ÷ 2 = 2 r 1, 2 ÷ 2 = 1 r 0, 1 ÷ 2 = 0 r 1. Reading upwards, 45 = 101101₂. Check: 32 + 8 + 4 + 1 = 45.",
      ],
    },
    {
      heading: "3. Binary arithmetic",
      paragraphs: [
        "Addition rules: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10 (write 0, carry 1), 1 + 1 + 1 = 11 (write 1, carry 1). Example: 1011₂ + 1101₂ = 11000₂ (11 + 13 = 24).",
        "Subtraction rules: 1 − 0 = 1, 1 − 1 = 0, 0 − 1 needs a borrow, which brings 2 from the next column, so 10₂ − 1 = 1. Example: 1100₂ − 101₂ = 111₂ (12 − 5 = 7).",
        "Multiplication works like long multiplication, but each partial product is either 0 or the number itself shifted left. Example: 1101₂ × 11₂: 1101 + 11010 = 100111₂ (13 × 3 = 39). Always check by converting to decimal.",
      ],
      points: ["1 + 1 = 10₂ (carry 1)", "10₂ − 1 = 1", "Check every answer in decimal"],
    },
    {
      heading: "4. Flowcharts",
      paragraphs: [
        "A flowchart shows the steps of a procedure (an algorithm) with standard symbols joined by arrows. The oval (terminal) marks Start and Stop. The parallelogram is for input and output (‘Read A, B’; ‘Print area’). The rectangle is a process or calculation (‘Area = L × B’). The diamond is a decision with a yes/no question (‘Is A > B?’), and two arrows leave it. Arrows show the direction of flow.",
        "Example: to find the larger of two numbers: Start → Input A, B → Is A > B? → if yes, Output A; if no, Output B → Stop. Example: to add 1 + 2 + … + 5: Start → Sum = 0, N = 1 → Sum = Sum + N → N = N + 1 → Is N > 5? → if no, go back to ‘Sum = Sum + N’; if yes, Output Sum → Stop. Tracing it gives Sum = 15.",
      ],
      points: ["Oval: start/stop", "Parallelogram: input/output", "Rectangle: process", "Diamond: decision"],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "In binary, 1 + 1 = 10, not 2. The digit 2 never appears in binary.",
    "When converting to binary, read the remainders from the bottom up.",
    "Check binary answers by converting to decimal: 1011₂ + 1101₂ = 11000₂ because 11 + 13 = 24.",
    "A decision diamond has two exits (yes and no); every other box has one.",
    "Input and output use the parallelogram, not the rectangle.",
    "A loop in a flowchart needs a counter and a decision that can end it, or it never stops.",
  ],
  summary:
    "Calculating devices developed from the abacus and Napier’s bones through the slide rule and mechanical calculators to electronic calculators and computers, which work in binary. Binary uses 0 and 1 with place values 1, 2, 4, 8, …; convert to decimal by adding place values and from decimal by repeated division by 2. Binary arithmetic follows 1 + 1 = 10 with carries and borrows. A flowchart uses ovals for start and stop, parallelograms for input and output, rectangles for processes and diamonds for decisions.",
  quick: {
    intro: "Week 3 revision sheet. Conversions, binary sums and flowchart symbols.",
    blocks: [
      {
        heading: "1. Conversions",
        points: [
          "Place values: 1, 2, 4, 8, 16, 32, 64.",
          "10110₂ = 22; 111111₂ = 63; 45 = 101101₂; 13 = 1101₂.",
        ],
      },
      {
        heading: "2. Arithmetic",
        points: [
          "1011₂ + 1101₂ = 11000₂.",
          "1100₂ − 101₂ = 111₂.",
          "1101₂ × 11₂ = 100111₂.",
        ],
        warning: "No digit 2 in binary.",
      },
      {
        heading: "3. Flowcharts",
        points: [
          "Oval: start/stop. Parallelogram: input/output.",
          "Rectangle: process. Diamond: decision.",
        ],
        memory: "Diamonds decide; rectangles do.",
      },
    ],
    likely: [
      { question: "Convert 13 to binary.", answer: "1101₂." },
      { question: "Convert 10110₂ to decimal.", answer: "22." },
      { question: "Add 101₂ + 11₂.", answer: "1000₂ (5 + 3 = 8)." },
      { question: "Which flowchart symbol is used for a decision?", answer: "The diamond." },
      { question: "Which symbol marks start and stop?", answer: "The oval (terminal)." },
      { question: "Name three calculating devices in the order they were invented.", answer: "Abacus, slide rule, electronic calculator (or computer)." },
      { question: "Multiply 1101₂ by 11₂.", answer: "100111₂ (13 × 3 = 39)." },
      { question: "Trace a flowchart that adds N to Sum from N = 1 to 5. What is printed?", answer: "15." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Convert 13 to a binary number.", options: ["1101", "1011", "1110", "1001"], answer: "A" },
    { number: 2, kind: "Objective", prompt: "Convert 10110₂ to a decimal number.", options: ["20", "22", "26", "24"], answer: "B" },
    { number: 3, kind: "Objective", prompt: "Find 101₂ + 11₂.", options: ["1100₂", "110₂", "1000₂", "1010₂"], answer: "C" },
    { number: 4, kind: "Objective", prompt: "Which flowchart symbol is used for a decision?", options: ["rectangle", "oval", "parallelogram", "diamond"], answer: "D" },
    { number: 5, kind: "Objective", prompt: "Which flowchart symbol marks the start or end of a procedure?", options: ["oval", "diamond", "rectangle", "circle with an arrow"], answer: "A" },
    { number: 6, kind: "Objective", prompt: "Which flowchart symbol is used for input and output?", options: ["rectangle", "parallelogram", "diamond", "oval"], answer: "B" },
    { number: 7, kind: "Objective", prompt: "Find 1101₂ × 11₂.", options: ["101111₂", "110111₂", "100111₂", "111001₂"], answer: "C", explanation: "13 × 3 = 39 = 32 + 4 + 2 + 1." },
    { number: 8, kind: "Objective", prompt: "An ancient calculating device made of beads on rods is the", options: ["slide rule", "calculator", "Napier’s bones", "abacus"], answer: "D" },
    { number: 9, kind: "Objective", prompt: "What is 1111₂ in decimal?", options: ["15", "16", "1111", "8"], answer: "A" },
    { number: 10, kind: "Objective", prompt: "Find 1100₂ − 101₂.", options: ["101₂", "111₂", "110₂", "1001₂"], answer: "B", explanation: "12 − 5 = 7 = 111₂." },
    { number: 11, kind: "Objective", prompt: "What is the base of the binary number system?", options: ["10", "8", "2", "1"], answer: "C" },
    { number: 12, kind: "Objective", prompt: "Convert 45 to a binary number.", options: ["110101", "101011", "100111", "101101"], answer: "D" },
    { number: 13, kind: "Objective", prompt: "In a flowchart, a rectangle represents", options: ["a process or calculation", "a decision", "input or output", "the start"], answer: "A" },
    { number: 14, kind: "Objective", prompt: "What is 111111₂ in decimal?", options: ["64", "63", "31", "127"], answer: "B" },
    { number: 15, kind: "Theory", prompt: "Convert (a) 87 to binary and (b) 110011₂ to decimal, showing your working.", answer: "(a) 87 ÷ 2 = 43 r 1, 43 ÷ 2 = 21 r 1, 21 ÷ 2 = 10 r 1, 10 ÷ 2 = 5 r 0, 5 ÷ 2 = 2 r 1, 2 ÷ 2 = 1 r 0, 1 ÷ 2 = 0 r 1. Reading upwards: 1010111₂. (b) 32 + 16 + 0 + 0 + 2 + 1 = 51." },
    { number: 16, kind: "Theory", prompt: "Work in binary: (a) 1011₂ + 1101₂ and (b) 11010₂ − 1111₂. Check each answer in decimal.", answer: "(a) 11000₂; check: 11 + 13 = 24 = 16 + 8. (b) 1011₂; check: 26 − 15 = 11 = 8 + 2 + 1." },
    { number: 17, kind: "Theory", prompt: "Describe a flowchart that reads two numbers and prints the larger one.", answer: "Start (oval) → Input A, B (parallelogram) → decision ‘Is A > B?’ (diamond). Yes → Output A (parallelogram). No → Output B (parallelogram). Both lead to Stop (oval)." },
    { number: 18, kind: "Theory", prompt: "Describe a flowchart that reads the length and breadth of a rectangle and prints its area and perimeter.", answer: "Start → Input L, B → Process: Area = L × B → Process: Perimeter = 2(L + B) → Output Area, Perimeter → Stop." },
    { number: 19, kind: "Theory", prompt: "Describe the development of calculating devices from the earliest to the modern, naming four devices.", answer: "The abacus (beads on rods, each rod a place value) came first. Napier’s bones and then the slide rule used logarithms to multiply and divide. Mechanical calculators used gears. Electronic calculators and digital computers now do arithmetic in binary using electronic switches." },
    { number: 20, kind: "Theory", prompt: "A flowchart sets Sum = 0 and N = 1, then repeats ‘Sum = Sum + N; N = N + 1’ until N > 5, and prints Sum. Trace it and state the output.", answer: "N = 1: Sum = 1. N = 2: Sum = 3. N = 3: Sum = 6. N = 4: Sum = 10. N = 5: Sum = 15. Then N = 6 > 5, so it prints 15." },
  ] as PracticeQuestion[],
};
