import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondCommerceWeek6: Lesson = {
  id: "ss2-second-commerce-week-6",
  week: "Week 06",
  title: "Types of insurance",
  subtitle: "Fire, fidelity guarantee, motor, marine and life insurance, and the key terms used in insurance such as underwriting, reinsurance and prospectus.",
  source: "Written by Edify for the SS2 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "List and discuss the main types of insurance, including fire, fidelity guarantee and motor vehicle insurance.",
    "Distinguish between underwriting and an underwriter.",
    "Describe the terms used in insurance, such as prospectus and reinsurance.",
    "Explain why life cover is called assurance.",
    "Differentiate between an endowment policy and a whole life policy.",
  ],
  sections: [
    {
      heading: "1. Property and general insurance",
      paragraphs: [
        "Fire insurance pays for the loss or damage to property caused by fire. A business that insures its stock, machines and building against fire can be compensated for the loss, subject to the principle of indemnity. Some fire policies also cover loss caused by lightning, explosion or storms, if the policy says so. The policy describes exactly what is covered and what is excluded.",
        "Motor vehicle insurance covers the owner of a vehicle against damage to the vehicle, and against the costs of injury or damage caused to other people by the vehicle. Marine insurance covers ships, cargo and freight while they are at sea. Burglary insurance covers loss caused by theft or a forced entry into premises. Public liability insurance covers a business against claims made by members of the public who are hurt on its premises.",
      ],
    },
    {
      heading: "2. Fidelity guarantee insurance",
      paragraphs: [
        "Fidelity guarantee insurance protects an employer against loss caused by the dishonesty of an employee, such as theft of cash, fraud or the misuse of stock. The insurer pays the employer when the dishonesty is proved. The policy is often taken out where an employee handles money, such as a cashier or a store keeper.",
        "A business that uses fidelity guarantee insurance can still check its staff. The insurer usually expects the employer to keep proper records, to check accounts regularly and to take up references before hiring a person who will handle money.",
      ],
      points: [
        "Protects the employer against an employee’s dishonesty.",
        "Common for cashiers, store keepers and anyone who handles money or stock.",
      ],
    },
    {
      heading: "3. Life insurance: whole life and endowment",
      paragraphs: [
        "Life cover is also called life assurance. The word assurance is used because the event covered, death, is certain to happen, and only the time of death is uncertain. The word insurance is used for events that may or may not happen.",
        "A whole life policy pays the sum assured when the insured dies, whenever that happens. It has no fixed maturity date, so the sum is paid only on death. An endowment policy pays the sum assured at the end of a stated term if the insured is still alive, or on death within the term if the insured dies earlier. It therefore combines protection with savings.",
      ],
      table: {
        caption: "Whole life and endowment policies compared",
        head: ["Feature", "Whole life policy", "Endowment policy"],
        rows: [
          ["When the sum assured is paid", "On death, whenever it happens", "At the end of the term if alive, or on death within the term"],
          ["Maturity date", "None", "A fixed date at the end of the term"],
          ["Main purpose", "Protection for dependants", "Protection plus savings for a future date"],
        ],
      },
    },
    {
      heading: "4. Terms used in insurance",
      paragraphs: [
        "Underwriting is the process by which an insurer studies a proposal, assesses the risk, and decides whether to accept it and at what premium. An underwriter is the person who carries out this work. Underwriting is the process and the underwriter is the person, so the two words are not the same.",
        "Reinsurance is when an insurer passes part of a large risk on to another insurer, so that it does not carry the whole loss itself. A prospectus is a document that gives the public the details of an insurance company, its policies and its terms, so that people can decide whether to take out a policy or invest. A proposal form is the form the applicant fills in to ask for cover. A policy is the contract that is issued once the proposal is accepted. A premium is the payment made to keep the policy in force.",
      ],
    },
    {
      heading: "5. Worked example: premiums",
      paragraphs: [
        "Mr Okafor pays a premium of ₦12,000 a month for a whole life policy. His premium for one year is 12 × ₦12,000 = ₦144,000. If he pays for 5 years without a claim, he has paid 5 × ₦144,000 = ₦720,000 in premiums, although the policy may pay a much larger sum assured on his death. In practice, the premium depends on the age and health of the insured, which is why the underwriter studies the proposal.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Underwriting is the process of assessing and accepting a risk. An underwriter is the person who does it.",
    "Life cover is called assurance because death is certain, and only its timing is uncertain.",
    "A whole life policy has no maturity date. An endowment policy has a fixed term.",
    "Fidelity guarantee insurance protects an employer against an employee’s dishonesty.",
    "Reinsurance is an insurer passing part of a large risk on to another insurer.",
    "A prospectus gives the public the details of a company and its policies.",
  ],
  summary:
    "Insurance covers many kinds of risk, including fire, burglary, motor vehicles, marine cargo and public liability. Fidelity guarantee insurance protects an employer against dishonesty by an employee. Life insurance pays a sum on death, and an endowment policy also pays at the end of its term, while a whole life policy has no maturity date. Underwriting assesses risk, and reinsurance spreads large risks between insurers.",
  quick: {
    intro: "Week 6 revision sheet. Types of insurance and insurance terms.",
    blocks: [
      {
        heading: "1. Types of insurance",
        points: [
          "Fire, burglary, motor vehicle, marine and public liability.",
          "Fidelity guarantee: protects the employer against an employee’s dishonesty.",
        ],
      },
      {
        heading: "2. Life policies",
        points: [
          "Life cover is called assurance because death is certain, only its timing is not.",
          "Whole life: paid on death, no maturity date.",
          "Endowment: paid at the end of the term if alive, or on death within the term.",
        ],
        warning: "The endowment policy has a maturity date. The whole life policy does not.",
      },
      {
        heading: "3. Terms",
        points: [
          "Underwriting is the process. The underwriter is the person.",
          "Reinsurance: an insurer passes part of a risk to another insurer.",
          "Prospectus: a document giving details of the company and its policies.",
        ],
      },
    ],
    likely: [
      { question: "What does fidelity guarantee insurance cover?", answer: "Loss caused to an employer by the dishonesty of an employee." },
      { question: "Why is life cover called assurance?", answer: "Because death is certain, and only the time of death is uncertain." },
      { question: "When does a whole life policy pay?", answer: "On the death of the insured, whenever it happens." },
      { question: "What is the difference between underwriting and an underwriter?", answer: "Underwriting is the process of assessing risk. The underwriter is the person who does it." },
      { question: "What is reinsurance?", answer: "When an insurer passes part of a large risk on to another insurer." },
      { question: "What is a proposal form?", answer: "The form an applicant fills in to ask for insurance cover." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Fire insurance pays for loss or damage to property caused by", options: ["fire", "a fall in demand", "a change of management", "a rise in the price of goods"], answer: "A", explanation: "Fire insurance covers loss or damage to property caused by fire, subject to the policy terms." },
    { number: 2, kind: "Objective", prompt: "Fidelity guarantee insurance protects an employer against", options: ["a change in the tax law", "a fall in the price of raw materials", "delay in delivery by a supplier", "loss caused by the dishonesty of an employee"], answer: "D", explanation: "Fidelity guarantee insurance covers loss caused by an employee’s dishonesty, such as theft or fraud." },
    { number: 3, kind: "Objective", prompt: "Marine insurance covers", options: ["crops in a farm", "houses in a town", "the health of office workers", "ships, cargo and freight at sea"], answer: "D", explanation: "Marine insurance covers ships, cargo and freight while they are at sea." },
    { number: 4, kind: "Objective", prompt: "Motor vehicle insurance can cover an owner against", options: ["a rise in the price of spare parts for the car at the garage", "a loss of customers in the market", "damage to the vehicle and costs of injury or damage caused to others", "the cost of building a new road"], answer: "C", explanation: "Motor insurance covers the vehicle and the liabilities that arise from its use, as the policy states." },
    { number: 5, kind: "Objective", prompt: "Public liability insurance covers a business against", options: ["the loss of its trademark to a rival firm", "a fall in its share price", "claims by members of the public hurt on its premises", "the expiry of its licence"], answer: "C", explanation: "Public liability insurance covers claims made by members of the public who are injured on business premises." },
    { number: 6, kind: "Objective", prompt: "Life cover is called assurance because", options: ["it protects only the lives of animals", "death, the event it covers, is certain to happen", "it is paid only in a hospital", "the premium is always paid for life"], answer: "B", explanation: "Assurance is the word used where the event insured against is certain. Death is certain, so only its timing is uncertain." },
    { number: 7, kind: "Objective", prompt: "A whole life policy pays the sum assured", options: ["on the death of the insured, whenever it happens", "only at the end of a fixed term of ten years", "only if the insured lives to age 100", "only to the employer of the insured"], answer: "A", explanation: "A whole life policy has no maturity date. The sum is paid on death, whenever that occurs." },
    { number: 8, kind: "Objective", prompt: "An endowment policy pays the sum assured", options: ["only if the insured changes jobs", "only on the death of the insured after the policy has run for ten years", "only to the insurer as a commission", "at the end of a stated term if the insured is alive, or on death within the term"], answer: "D", explanation: "An endowment policy combines protection and savings, paying at the end of the term or on earlier death." },
    { number: 9, kind: "Objective", prompt: "Underwriting is best described as", options: ["the sale of shares in an insurance company to the public", "the payment of a claim by an insurer", "the process of assessing a risk and deciding whether to accept it", "the printing of a policy document"], answer: "C", explanation: "Underwriting is the process of studying a proposal, assessing the risk and setting the premium." },
    { number: 10, kind: "Objective", prompt: "An underwriter is", options: ["the government officer who taxes all insurance policies", "the insured who pays the premium", "the bank that lends money to the insured", "the person who assesses a risk and decides whether to accept it"], answer: "D", explanation: "An underwriter is the person who assesses risk. Underwriting is the process the underwriter carries out." },
    { number: 11, kind: "Objective", prompt: "Reinsurance is when an insurer", options: ["opens a new branch in every state of the country", "gives its premium back to the insured", "passes part of a large risk on to another insurer", "sells its policies to the public at no cost"], answer: "C", explanation: "Reinsurance spreads a large risk between insurers so that no single insurer bears the whole loss." },
    { number: 12, kind: "Objective", prompt: "A prospectus in insurance is a document that", options: ["records a claim made by the insured", "gives the public details of the company and its policies", "shows the number of workers in an insurer’s office", "stores the premium paid by a policyholder"], answer: "B", explanation: "A prospectus gives details of the company, its policies and its terms so that the public can decide whether to take out a policy." },
    { number: 13, kind: "Objective", prompt: "The form that an applicant fills in to ask for insurance cover is called a", options: ["proposal form", "bill of lading", "consular invoice", "delivery note"], answer: "A", explanation: "The proposal form gives the insurer the information it needs to decide whether to accept the risk." },
    { number: 14, kind: "Objective", prompt: "Mr Okafor pays ₦12,000 a month for a year. His total premium for that year is", options: ["₦120,000", "₦12,000", "₦144,000", "₦1,200,000"], answer: "C", explanation: "12 months × ₦12,000 = ₦144,000 for the year." },
    { number: 15, kind: "Objective", prompt: "Which policy is most suitable for a person who wants protection for dependants and no fixed payout date?", options: ["whole life policy", "endowment policy with a ten-year term", "fire policy on a warehouse", "marine policy on a cargo ship"], answer: "A", explanation: "A whole life policy has no maturity date, so it pays the sum assured on death whenever it happens." },
    { number: 16, kind: "Theory", prompt: "List three types of insurance and explain what each one covers.", answer: "Fire insurance covers loss or damage to property caused by fire. Motor vehicle insurance covers damage to the vehicle and the costs of injury or damage caused to others by the vehicle. Marine insurance covers ships, cargo and freight while at sea. Fidelity guarantee insurance and burglary insurance are other examples." },
    { number: 17, kind: "Theory", prompt: "Explain why fidelity guarantee insurance is useful to an employer who employs a cashier.", answer: "A cashier handles the employer’s money, so there is a risk that the cashier may steal or commit fraud. Fidelity guarantee insurance pays the employer for a loss caused by such dishonesty. It protects the business against a loss it could not otherwise recover." },
    { number: 18, kind: "Theory", prompt: "Distinguish between a whole life policy and an endowment policy.", answer: "A whole life policy pays the sum assured on the death of the insured, whenever it happens, and it has no maturity date. An endowment policy pays the sum assured at the end of a stated term if the insured is alive, or on death within the term. An endowment therefore combines protection with savings." },
    { number: 19, kind: "Theory", prompt: "Explain the difference between underwriting and an underwriter, and describe the role of reinsurance.", answer: "Underwriting is the process of assessing a risk and deciding whether to accept it and at what premium. An underwriter is the person who carries out this work. Reinsurance is the passing of part of a large risk from one insurer to another, so that the first insurer does not carry the whole loss itself." },
    { number: 20, kind: "Theory", prompt: "Explain why the word assurance is used for life cover, and state the difference between insurance and assurance.", answer: "Assurance is used for life cover because the event covered, death, is certain to happen, and only its timing is uncertain. Insurance is used for events that may or may not happen, such as fire or theft." },
  ] as PracticeQuestion[],
};
