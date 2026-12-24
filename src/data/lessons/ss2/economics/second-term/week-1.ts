import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondEconomicsWeek1: Lesson = {
  id: "ss2-second-economics-week-1",
  week: "Week 01",
  title: "Production possibility curve and the law of variable proportions",
  subtitle: "Draw and read a production possibility curve, state the law of variable proportions, and separate total, average and marginal product.",
  source: "Written by Edify for the SS2 Second Term Economics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe what a production possibility curve shows, and draw one with a graph.",
    "Explain why the curve is bowed outward, and name what can shift it.",
    "State the law of variable proportions.",
    "Distinguish between total product, average product and marginal product, and calculate each from a schedule.",
    "Identify the three stages of production from a total product schedule.",
  ],
  sections: [
    {
      heading: "1. The production possibility curve",
      paragraphs: [
        "A production possibility curve (PPC) shows the largest combinations of two goods that an economy can produce in a given period, when its resources are fully and efficiently used and its technology does not change. Suppose a country can produce only two goods, food and manufactured goods. Each point on the curve is one possible combination of the two.",
        "Points on the curve are efficient, because every resource is in use. A point inside the curve is attainable but inefficient, since some labour or land is idle. A point outside the curve cannot be reached with the present resources and technology.",
        "The curve is bowed outward, away from the origin. Resources are not equally suited to both goods: land that is good for farming is not always good for factories. As more food is produced, the economy must give up increasing amounts of manufactured goods to free the less suitable resources for farming. So the opportunity cost of each extra unit of food rises.",
        "The curve moves outward when the resources of the economy grow, for example through more labour or more capital, or when technology improves. A move along the curve means producing more of one good and less of the other; a shift of the curve means the whole range of possible output has changed.",
      ],
      diagram: "Draw a horizontal axis labelled Food (units) and a vertical axis labelled Manufactured goods (units). Draw a curve from the vertical axis down to the horizontal axis, bowed outward away from the origin. Mark one point on the curve as efficient, one point inside as inefficient, and one point outside as unattainable. Draw a second, dashed curve further out to show an outward shift caused by better technology.",
    },
    {
      heading: "2. The law of variable proportions",
      paragraphs: [
        "The law of variable proportions says that when one factor of production is increased while the others are held fixed, the extra output from each additional unit of the variable factor will eventually fall. At first, output may rise quickly because the variable factor makes better use of the fixed factor. After a point, each new unit adds less than the one before.",
        "Take a small plot of land, which is the fixed factor, and add workers one at a time. The first few workers can share the work, specialise and make good use of the land. Later workers crowd the plot, get in each other’s way and add less to output. This is why the law is also called the law of diminishing returns to a variable factor.",
      ],
    },
    {
      heading: "3. Total, average and marginal product",
      paragraphs: [
        "Total product (TP) is the total output produced from all the units of the variable factor. Average product (AP) is the output per unit of the variable factor: AP = TP ÷ number of units of the variable factor. Marginal product (MP) is the extra output from one more unit of the variable factor: MP = change in TP ÷ change in the variable factor.",
        "The schedule below is for a farm with fixed land. Check the workings: with 4 workers, AP = 25 ÷ 4 = 6.25, and MP = 25 − 18 = 7, because TP rose from 18 units with 3 workers to 25 units with 4 workers. With 7 workers, TP is 33 and AP is 33 ÷ 7 = 4.71, to two decimal places. With 8 workers, MP is 31 − 33 = −2, so adding that worker reduces total output.",
      ],
      table: {
        caption: "Output from a farm with fixed land (figures in bags of maize)",
        head: ["Workers (variable factor)", "Total product (TP)", "Marginal product (MP)", "Average product (AP)"],
        rows: [
          ["0", "0", "", ""],
          ["1", "4", "4", "4"],
          ["2", "10", "6", "5"],
          ["3", "18", "8", "6"],
          ["4", "25", "7", "6.25"],
          ["5", "30", "5", "6"],
          ["6", "33", "3", "5.5"],
          ["7", "33", "0", "4.71"],
          ["8", "31", "−2", "3.88"],
        ],
      },
    },
    {
      heading: "4. The three stages of production",
      paragraphs: [
        "Stage I runs from no workers up to the point where average product is at its highest. Here MP rises first, reaching its peak at 3 workers, and then falls. MP stays above AP until 4 workers, so AP keeps rising. In the schedule, AP is highest at 4 workers, at 6.25 bags.",
        "Stage II runs from 4 workers to 7 workers. Total product still rises, but at a decreasing rate. MP is positive but falling, and it drops below AP, so AP falls. Total product is at its maximum of 33 bags where MP is zero, at 7 workers.",
        "Stage III begins when MP becomes negative. Adding workers now reduces total product. A producer who wants to maximise output will not operate here, and a rational producer chooses a level of input within Stage II.",
      ],
      points: [
        "Stage I: AP rises; MP rises, then falls.",
        "Stage II: TP rises at a decreasing rate; MP is positive but falling.",
        "Stage III: MP is negative; TP falls.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The PPC is bowed outward because resources are not equally suited to every good, so the opportunity cost of more food rises.",
    "A point inside the PPC is attainable but inefficient; a point outside it is unattainable with present resources.",
    "MP is the change in TP divided by the change in the variable factor; AP is TP divided by the units of the variable factor.",
    "AP is at its maximum where MP is equal to AP, and this is the end of Stage I.",
    "MP is zero when TP is at its maximum, and MP is negative in Stage III.",
    "A rational producer operates in Stage II, not in Stage III.",
  ],
  summary:
    "A production possibility curve shows the efficient combinations of two goods that an economy can produce with its resources and technology, and it is bowed outward because resources are not equally suited to both goods. The law of variable proportions says that, when one factor is varied and others are fixed, the marginal product eventually falls. Total, average and marginal product are linked by the formulas AP = TP ÷ units and MP = change in TP ÷ change in units. Production has three stages, and a rational producer works in Stage II.",
  quick: {
    intro: "Week 1 revision sheet. The production possibility curve, the law of variable proportions, and TP, AP and MP.",
    blocks: [
      {
        heading: "1. The production possibility curve",
        points: [
          "Points on the curve are efficient; inside is inefficient; outside is unattainable.",
          "Outward shift: more resources or better technology.",
          "Bowed outward: opportunity cost rises as more of one good is made.",
        ],
      },
      {
        heading: "2. Law of variable proportions",
        points: [
          "One factor varied, others fixed.",
          "Marginal product eventually falls.",
          "Three stages: I (AP rises), II (TP rises at a decreasing rate), III (MP negative).",
        ],
      },
      {
        heading: "3. TP, AP and MP",
        points: [
          "AP = TP ÷ units of the variable factor.",
          "MP = change in TP ÷ change in units of the variable factor.",
        ],
        warning: "AP is not the same as MP. AP is the average output per unit; MP is the extra output from the last unit.",
      },
    ],
    likely: [
      { question: "What does a point outside the production possibility curve show?", answer: "A combination that cannot be produced with present resources and technology." },
      { question: "Why is the production possibility curve bowed outward?", answer: "Resources are not equally suited to both goods, so the opportunity cost of more of one good rises." },
      { question: "State the law of variable proportions.", answer: "When one factor is increased while others are fixed, the marginal product eventually falls." },
      { question: "Calculate AP when TP is 25 units from 4 workers.", answer: "25 ÷ 4 = 6.25 units per worker." },
      { question: "In which stage of production does a rational producer operate?", answer: "Stage II, where total product rises at a decreasing rate and MP is positive." },
      { question: "When is total product at its maximum?", answer: "When marginal product is zero." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A production possibility curve shows", options: ["the price at which two goods exchange for each other in a market", "the number of goods a firm sells in one month, with its prices and costs", "the total income that all households in a country receive in a year", "the maximum combinations of two goods that an economy can produce with full resource use"], answer: "D", explanation: "The curve shows the combinations of two goods that can be produced when resources are fully and efficiently used, with given technology." },
    { number: 2, kind: "Objective", prompt: "A point inside a production possibility curve shows", options: ["combinations that are unattainable", "the most efficient combinations", "combinations that are attainable but inefficient, with resources idle", "combinations that can be reached only after a rise in price"], answer: "C", explanation: "A point inside the curve can be produced, but some resources are idle or wasted, so the economy is not using its full potential." },
    { number: 3, kind: "Objective", prompt: "A production possibility curve bowed outward shows that the opportunity cost of one more unit of a good", options: ["falls as more of it is produced", "rises as more of it is produced", "stays the same whatever is produced", "is always zero"], answer: "B", explanation: "Resources are not equally suited to both goods, so each extra unit of one good costs more of the other good than the unit before." },
    { number: 4, kind: "Objective", prompt: "An outward shift of the production possibility curve is most likely caused by", options: ["a fall in the price of goods", "an improvement in technology", "a fall in the number of skilled workers", "unemployment of resources"], answer: "B", explanation: "Better technology, or a growth in resources, lets the economy produce more of both goods, which moves the whole curve outward." },
    { number: 5, kind: "Objective", prompt: "The law of variable proportions states that when one factor is increased while others are fixed, the marginal product eventually", options: ["increases", "remains constant", "diminishes", "becomes equal to total product"], answer: "C", explanation: "After a point, each extra unit of the variable factor adds less output than the unit before it." },
    { number: 6, kind: "Objective", prompt: "Total product is the", options: ["output per unit of the variable input", "extra output from one more unit of input", "sum of the outputs of all firms in an industry", "total output produced from all units of the variable input"], answer: "D", explanation: "Total product is the whole output from all the units of the variable input used together." },
    { number: 7, kind: "Objective", prompt: "Average product is calculated as", options: ["total product divided by the number of units of the variable input", "total product multiplied by the number of workers", "change in total product divided by change in workers", "total product minus marginal product"], answer: "A", explanation: "Average product is the output per unit of the variable input, so it is total product divided by the number of units." },
    { number: 8, kind: "Objective", prompt: "Marginal product is calculated as", options: ["the change in total product divided by the change in the variable input", "total product divided by the number of units of the variable input", "the price multiplied by the quantity sold", "the total product minus the average product"], answer: "A", explanation: "Marginal product measures the extra output from one more unit of the variable input, so it is the change in total product over the change in input." },
    { number: 9, kind: "Objective", prompt: "A farm produces 36 bags of maize with 6 workers. The average product is", options: ["42 bags per worker", "216 bags per worker", "30 bags per worker", "6 bags per worker"], answer: "D", explanation: "Average product is 36 ÷ 6, which is 6 bags per worker." },
    { number: 10, kind: "Objective", prompt: "Total product rises from 18 bags to 25 bags when one more worker is added. The marginal product of that worker is", options: ["7 bags", "43 bags", "18 bags", "25 bags"], answer: "A", explanation: "Marginal product is the change in total product, 25 − 18, which is 7 bags." },
    { number: 11, kind: "Objective", prompt: "Stage I of production ends at the point where", options: ["total product is at its maximum", "marginal product is negative", "average product is at its maximum", "total product starts to fall"], answer: "C", explanation: "Stage I runs up to the point where average product is at its highest. Total product is still rising beyond this point." },
    { number: 12, kind: "Objective", prompt: "Stage II of production is the stage in which", options: ["marginal product is negative and total product is falling fast", "total product falls steadily while average product keeps rising", "total product rises at a decreasing rate and marginal product is positive", "average product rises, while marginal product is always zero"], answer: "C", explanation: "In Stage II marginal product is positive but falling, so total product still rises, but more slowly." },
    { number: 13, kind: "Objective", prompt: "A rational producer avoids Stage III because", options: ["the law of variable proportions does not apply there", "average product is at its maximum", "prices are at their highest", "marginal product is negative and total product falls"], answer: "D", explanation: "In Stage III each extra worker reduces total output, so there is no sense in employing workers there." },
    { number: 14, kind: "Objective", prompt: "The fixed factor in the law of variable proportions is one whose quantity", options: ["changes with the price of the product", "cannot be changed in the short run", "is always labour", "is always measured in money"], answer: "B", explanation: "A fixed factor is one that the firm cannot change in the short run, such as the plot of land in the farm example." },
    { number: 15, kind: "Objective", prompt: "Which combination lies outside a production possibility curve?", options: ["a combination that is produced with some resources left idle", "a combination that cannot be produced with present resources", "the efficient point nearest the origin, with all resources in use", "a combination lying exactly on the production possibility curve"], answer: "B", explanation: "A point outside the curve is beyond what the present resources and technology can produce." },
    { number: 16, kind: "Theory", prompt: "Explain what a production possibility curve shows, and say why it is bowed outward.", answer: "The curve shows the maximum combinations of two goods that an economy can produce with fully used resources and given technology. It is bowed outward because resources are not equally suited to both goods. As more of one good is produced, the economy must give up increasing amounts of the other, so the opportunity cost rises." },
    { number: 17, kind: "Theory", prompt: "Define the law of variable proportions and name the three stages of production.", answer: "The law of variable proportions says that when one factor is increased while others are fixed, the marginal product eventually falls. The three stages are Stage I, where average product rises; Stage II, where total product rises at a decreasing rate and marginal product is positive; and Stage III, where marginal product is negative and total product falls." },
    { number: 18, kind: "Theory", prompt: "A farm uses 4 workers to produce 25 bags of maize and 5 workers to produce 30 bags. Calculate the marginal product of the fifth worker and the average product with 5 workers, showing your working.", answer: "Marginal product of the fifth worker = 30 − 25 = 5 bags. Average product with 5 workers = 30 ÷ 5 = 6 bags per worker." },
    { number: 19, kind: "Theory", prompt: "Explain why a producer does not keep hiring workers after total product has reached its maximum.", answer: "When total product is at its maximum, marginal product is zero. Any worker hired after this point makes marginal product negative, so total output falls. Hiring more workers would raise the cost of labour without adding output, so the producer would lose money." },
    { number: 20, kind: "Theory", prompt: "Distinguish between a point inside and a point outside a production possibility curve, giving one cause of each.", answer: "A point inside the curve is attainable but inefficient, for example because workers are unemployed or land is left unused. A point outside the curve cannot be reached with the present resources and technology, so it is unattainable until resources grow or technology improves." },
  ] as PracticeQuestion[],
};
