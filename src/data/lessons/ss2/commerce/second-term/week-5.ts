import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondCommerceWeek5: Lesson = {
  id: "ss2-second-commerce-week-5",
  week: "Week 05",
  title: "Insurance: principles and risk",
  subtitle: "What insurance is, why it matters, the six principles of insurance, and the different types of risk.",
  source: "Written by Edify for the SS2 Second Term Commerce scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Define insurance and justify its importance to individuals and businesses.",
    "Explain the principles of insurance: insurable interest, utmost good faith, indemnity, proximate cause, contribution and subrogation.",
    "Differentiate between insurable and non-insurable risk, and between pure and speculative risk.",
    "Explain why life assurance is not a contract of indemnity.",
  ],
  sections: [
    {
      heading: "1. Meaning of insurance and risk",
      paragraphs: [
        "Insurance is a contract in which one party, the insurer, promises to pay compensation to another party, the insured, if a specified loss happens, in return for a payment called the premium. A risk is the possibility of loss. Insurance does not prevent the loss. It spreads the cost of a loss over many people who pay premiums, so that no single person has to bear the whole loss alone.",
        "Insurance is important to individuals, because it protects a family against the cost of illness, accident or the death of the main earner. It is important to businesses, because a fire or a theft can close a firm. Banks often require a business to insure its property before they lend to it, and the insurance protects the lender too.",
      ],
    },
    {
      heading: "2. Types of risk",
      paragraphs: [
        "A pure risk is one where the only outcomes are loss or no loss. Fire damage to a shop is a pure risk: the shop either burns or it does not, and there is no chance of gaining from the fire. A speculative risk is one where the outcome may be a gain or a loss, such as buying goods hoping to sell them at a profit. Insurance covers pure risks, not speculative ones.",
        "An insurable risk is one that an insurer can cover. It usually has these features: the loss must be accidental, the loss must be measurable in money, a large number of similar risks must exist so that losses can be predicted, and the premium must be affordable. A non-insurable risk does not meet these conditions. Examples include a fall in demand for a product, a loss caused by bad management, and a speculative venture where a gain is possible.",
      ],
      table: {
        caption: "Types of risk",
        head: ["Type of risk", "Possible outcomes", "Example"],
        rows: [
          ["Pure risk", "Loss or no loss", "Fire damage to a warehouse"],
          ["Speculative risk", "Gain, loss or no change", "Buying shares hoping for a rise in price"],
          ["Insurable risk", "Accidental, measurable and predictable", "Theft of a motor vehicle"],
          ["Non-insurable risk", "Not accidental or not measurable", "A fall in customer demand"],
        ],
      },
    },
    {
      heading: "3. Principle of insurable interest",
      paragraphs: [
        "The insured must have an insurable interest in the thing insured. This means the insured must stand to suffer a financial loss if the insured event happens. The owner of a car has an insurable interest in the car. A stranger who has no link to the car has none, and cannot insure it. In property insurance, the interest must exist at the time of the loss. In life assurance, it must exist when the policy is taken out.",
      ],
    },
    {
      heading: "4. Principles of utmost good faith and indemnity",
      paragraphs: [
        "Insurance is a contract of utmost good faith, which is written in Latin as uberrimae fidei. Both parties must be completely honest. The insured must disclose every material fact, which is a fact that would affect the insurer’s decision to accept the risk or the premium. The insurer must give the terms of the policy honestly and clearly. A material fact that is hidden can make the policy void.",
        "The principle of indemnity means that the insured is put back in the same financial position as before the loss, and no better. A business that loses goods worth ₦500,000 in a fire can claim, at most, ₦500,000. It cannot make a profit from the loss. This principle applies to property insurance, such as fire and motor insurance.",
      ],
    },
    {
      heading: "5. Proximate cause, contribution and subrogation",
      paragraphs: [
        "The principle of proximate cause means that the insurer pays only if the dominant or effective cause of the loss is an insured peril. For example, if a storm damages a house and the damage is due to a fire that followed, the insurer examines which cause was the main one.",
        "The principle of contribution applies when the same risk is insured with two or more insurers. Each insurer pays a share of the loss, so that the insured does not recover more than the actual loss. The principle of subrogation means that once the insurer has paid the claim, it takes over the insured’s rights against any third party who caused the loss.",
      ],
      points: [
        "Contribution example: a building worth ₦1,000,000 is insured with insurer A for ₦600,000 and with insurer B for ₦400,000. A loss of ₦500,000 occurs. A pays 600/1,000 × ₦500,000 = ₦300,000. B pays 400/1,000 × ₦500,000 = ₦200,000. The total is ₦500,000.",
      ],
    },
    {
      heading: "6. Life assurance is not a contract of indemnity",
      paragraphs: [
        "Life assurance pays a fixed sum, known as the sum assured, when the insured dies or when the policy matures. The sum is not based on a loss that can be measured in money, so the principle of indemnity does not apply. A person cannot be paid back a value for their life in the same way that a fire victim is paid back the value of goods. This is why life assurance is not a contract of indemnity. The insurable interest in life assurance is the link between the policyholder and the life insured, such as a spouse, a child or a business partner.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The six principles are insurable interest, utmost good faith, indemnity, proximate cause, contribution and subrogation.",
    "Utmost good faith means both parties must disclose every material fact honestly.",
    "Indemnity puts the insured back in the same position as before the loss, and no better.",
    "Subrogation lets the insurer take over the insured’s rights against a third party after paying the claim.",
    "Life assurance pays a fixed sum assured and is not a contract of indemnity.",
    "Insurance covers pure risks. Speculative risks are not insured.",
  ],
  summary:
    "Insurance is a contract in which an insurer pays for a specified loss in return for a premium, spreading the cost of loss over many people. Insurable risks are accidental, measurable and predictable, while pure risks offer only loss or no loss. The principles of insurance are insurable interest, utmost good faith, indemnity, proximate cause, contribution and subrogation. Life assurance is not a contract of indemnity, because it pays a fixed sum assured.",
  quick: {
    intro: "Week 5 revision sheet. Principles of insurance and types of risk.",
    blocks: [
      {
        heading: "1. Risk",
        points: [
          "Pure risk: loss or no loss. Speculative risk: gain or loss.",
          "Insurable risk: accidental, measurable, predictable, affordable premium.",
        ],
      },
      {
        heading: "2. Principles",
        points: [
          "Insurable interest: the insured stands to lose financially.",
          "Utmost good faith: full and honest disclosure of material facts.",
          "Indemnity: restored to the same position, no profit.",
          "Proximate cause: the dominant cause must be an insured peril.",
          "Contribution: insurers share a loss when the risk is insured twice.",
          "Subrogation: the insurer takes over the insured’s rights against a third party.",
        ],
        warning: "Life assurance is not a contract of indemnity. It pays a fixed sum assured.",
      },
    ],
    likely: [
      { question: "What is insurable interest?", answer: "A financial stake in the thing insured, so that the insured would suffer loss if the event happened." },
      { question: "What does utmost good faith require?", answer: "Both parties must be honest, and the insured must disclose every material fact." },
      { question: "What does indemnity mean?", answer: "The insured is put back in the same financial position as before the loss, and no better." },
      { question: "What is subrogation?", answer: "The insurer takes over the insured’s rights against a third party after paying the claim." },
      { question: "What is contribution?", answer: "Where the same risk is insured with more than one insurer, each insurer pays a share of the loss." },
      { question: "Why is life assurance not a contract of indemnity?", answer: "It pays a fixed sum assured, not an amount equal to a measured loss." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "Insurance is a contract in which the insurer agrees to pay compensation for a specified loss in return for a", options: ["premium", "dividend", "deposit", "bonus"], answer: "A", explanation: "The insured pays a premium to the insurer, and the insurer pays compensation if the specified loss happens." },
    { number: 2, kind: "Objective", prompt: "A pure risk is one where the only possible outcomes are", options: ["profit or bankruptcy", "gain or loss", "gain or no change", "loss or no loss"], answer: "D", explanation: "A pure risk offers no chance of gain. The outcome is either a loss or no loss." },
    { number: 3, kind: "Objective", prompt: "Buying shares in the hope that their price will rise is an example of a", options: ["certain loss", "pure risk", "non-insurable fire", "speculative risk"], answer: "D", explanation: "A speculative risk can result in a gain or a loss, and buying shares in hope of a rise is one such risk." },
    { number: 4, kind: "Objective", prompt: "The principle that the insured must have a financial stake in the thing insured is called", options: ["insurable interest", "indemnity, which limits the claim to the loss", "subrogation", "contribution"], answer: "A", explanation: "Insurable interest means the insured stands to suffer a financial loss if the insured event happens." },
    { number: 5, kind: "Objective", prompt: "Utmost good faith means that", options: ["the policy is valid only for one day", "the insured may hide facts if the premium is low", "the insurer may refuse all claims", "both parties must disclose all material facts honestly"], answer: "D", explanation: "Both the insured and the insurer must be completely honest, and the insured must disclose every material fact." },
    { number: 6, kind: "Objective", prompt: "The principle of indemnity means that the insured is", options: ["paid a fixed sum whatever the loss", "given a profit from the loss of the goods insured", "put back in the same financial position as before the loss", "freed from paying any future premium"], answer: "C", explanation: "Indemnity restores the insured to the same position, and no better, so that the insured cannot profit from a loss." },
    { number: 7, kind: "Objective", prompt: "The principle of proximate cause requires the insurer to look at the", options: ["time of day the loss occurred", "dominant or effective cause of the loss", "age of the building that was damaged", "name of the insured’s bank"], answer: "B", explanation: "The insurer pays only if the dominant or effective cause of the loss is an insured peril." },
    { number: 8, kind: "Objective", prompt: "When the same risk is insured with two insurers, the principle that makes each insurer pay a share of the loss is", options: ["contribution", "subrogation", "utmost good faith", "insurable interest"], answer: "A", explanation: "Contribution means each insurer pays a share, so that the insured does not recover more than the loss." },
    { number: 9, kind: "Objective", prompt: "After an insurer has paid a claim, the principle of subrogation lets it", options: ["take over the insured’s rights against a third party who caused the loss", "keep the premium paid by the insured after the claim is settled", "sell the policy to another insured person", "cancel the policy for past years"], answer: "A", explanation: "Subrogation transfers the insured’s rights of recovery against a third party to the insurer that has paid." },
    { number: 10, kind: "Objective", prompt: "A building worth ₦1,000,000 is insured with insurer A for ₦600,000 and insurer B for ₦400,000. A loss of ₦500,000 occurs. The amount paid by insurer A under contribution is", options: ["₦500,000", "₦200,000", "₦300,000", "₦600,000"], answer: "C", explanation: "A pays 600,000 ÷ 1,000,000 × ₦500,000 = ₦300,000, and B pays ₦200,000, which totals ₦500,000." },
    { number: 11, kind: "Objective", prompt: "Life assurance is not a contract of indemnity because it pays", options: ["only the cost of funeral expenses", "a fixed sum assured", "a loss measured by the value of the goods", "back the premiums paid, with no sum assured"], answer: "B", explanation: "Life assurance pays the sum assured when the insured dies or the policy matures, so no measured loss is repaid." },
    { number: 12, kind: "Objective", prompt: "Which of these is an insurable risk?", options: ["a gain from a speculative venture", "a fall in the demand for a product", "a loss caused by poor management", "theft of a motor vehicle"], answer: "D", explanation: "Theft of a motor vehicle is accidental, measurable in money and predictable across many vehicles." },
    { number: 13, kind: "Objective", prompt: "A non-insurable risk is one that is", options: ["caused by someone the insured knows well", "not accidental or cannot be measured in money", "covered by a government scheme", "shared by many people in the same area"], answer: "B", explanation: "A risk that is not accidental or cannot be measured in money cannot normally be insured." },
    { number: 14, kind: "Objective", prompt: "In property insurance, the insurable interest must exist", options: ["at the time of the loss", "only on the day the policy is signed", "only after the claim is paid", "only if the insured is a company"], answer: "A", explanation: "In property insurance the insured must have an interest at the time of the loss." },
    { number: 15, kind: "Objective", prompt: "A business that loses goods worth ₦500,000 in a fire can claim, at most, from its insurer", options: ["₦750,000", "₦500,000", "₦1,000,000", "any amount it chooses"], answer: "B", explanation: "Under indemnity the claim cannot exceed the actual loss, which here is ₦500,000." },
    { number: 16, kind: "Theory", prompt: "Define insurance and explain the role of the premium.", answer: "Insurance is a contract in which an insurer promises to pay compensation to the insured if a specified loss happens. The insured pays a premium to the insurer in return. The premiums paid by many people are pooled, so the cost of a loss is spread across them." },
    { number: 17, kind: "Theory", prompt: "Explain the difference between a pure risk and a speculative risk, and say which of the two can be insured.", answer: "A pure risk offers only two outcomes, loss or no loss, as in fire damage to a shop. A speculative risk can result in a gain, a loss or no change, as in buying goods hoping for a profit. Only pure risks are insured, because a speculative risk offers a chance of gain that insurance does not cover." },
    { number: 18, kind: "Theory", prompt: "Explain the principle of utmost good faith, and state what happens if the insured hides a material fact.", answer: "Utmost good faith means both parties must be completely honest. The insured must disclose every material fact, which is a fact that would affect the insurer’s decision to accept the risk or set the premium. If a material fact is hidden, the insurer may treat the policy as void, so it may refuse to pay a claim." },
    { number: 19, kind: "Theory", prompt: "Explain why life assurance is not a contract of indemnity, and state what the policyholder receives.", answer: "The principle of indemnity pays back a measured loss. Life assurance cannot measure the value of a life in money, so it pays a fixed sum assured on death or at the maturity of the policy. The sum is agreed in advance and is not limited to the loss of an item." },
    { number: 20, kind: "Theory", prompt: "Explain the principles of indemnity and subrogation in the context of a motor vehicle insurance claim.", answer: "Indemnity means the insured is paid no more than the actual loss in repairing or replacing the vehicle, so the insured does not profit. If a third party caused the accident, the insurer pays the claim and then takes over the insured’s right to recover the cost from that third party. This is subrogation." },
  ] as PracticeQuestion[],
};
