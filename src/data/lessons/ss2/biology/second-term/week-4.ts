import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondBiologyWeek4: Lesson = {
  id: "ss2-second-biology-week-4",
  week: "Week 04",
  title: "The circulatory system in mammals",
  subtitle: "Describe the chambers, valves and great vessels of the mammalian heart, the structure of arteries, veins and capillaries, and open, closed, single and double circulation.",
  source: "Written by Edify for the SS2 Second Term Biology scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Draw and label the structure of the mammalian heart, showing the chambers, great vessels and valves.",
    "Trace the route of blood through the heart in the order in which the blood moves.",
    "Distinguish between arteries, veins and capillaries in structure and function.",
    "Explain double circulation in mammals and state its advantage.",
    "Distinguish between open and closed circulation, and between single and double circulation, giving examples.",
  ],
  sections: [
    {
      heading: "1. The chambers and the great vessels",
      paragraphs: [
        "The mammalian heart has four chambers. The two upper chambers are the atria, which receive blood. The two lower chambers are the ventricles, which pump blood out. The right side of the heart pumps deoxygenated blood to the lungs, and the left side pumps oxygenated blood to the body. A wall called the septum separates the two sides completely, so the two kinds of blood never mix.",
        "Blood from the body enters the right atrium through the superior vena cava (from the head and arms) and the inferior vena cava (from the lower body). It passes into the right ventricle and leaves through the pulmonary artery to the lungs. Oxygenated blood returns from the lungs through the four pulmonary veins to the left atrium, passes into the left ventricle, and leaves through the aorta to the body.",
        "The left ventricle has the thickest muscular wall of the four chambers. It must push blood through the whole body, so it generates much higher pressure than the right ventricle, which only pumps to the nearby lungs.",
      ],
      diagram: "Draw the heart as seen from the front. Show the right atrium and right ventricle on the left of the drawing and the left atrium and left ventricle on the right. Label the superior and inferior vena cava entering the right atrium, the pulmonary artery leaving the right ventricle, the pulmonary veins entering the left atrium, and the aorta leaving the left ventricle. Mark the tricuspid valve, bicuspid (mitral) valve, pulmonary valve and aortic valve. Make the left ventricle wall thicker than the right.",
    },
    {
      heading: "2. The valves and the heartbeat",
      paragraphs: [
        "There are two kinds of valve. The atrioventricular valves lie between each atrium and ventricle. The tricuspid valve is on the right and has three flaps. The bicuspid valve, also called the mitral valve, is on the left and has two flaps. The semilunar valves guard the exits of the ventricles: the pulmonary valve is at the pulmonary artery, and the aortic valve is at the aorta. All valves allow blood to flow in one direction only.",
        "The heartbeat starts in the sinoatrial node (SA node), a patch of specialised muscle in the wall of the right atrium. It acts as the pacemaker. The atria contract together, and the impulse is passed to the atrioventricular node (AV node) and then to the ventricles, which contract from the bottom upward. This pushes blood out of the heart.",
        "Worked example: a heart has a stroke volume of 70 cm³ and a heart rate of 72 beats per minute. The cardiac output is stroke volume × heart rate = 70 × 72 = 5040 cm³ per minute.",
      ],
    },
    {
      heading: "3. Arteries, veins and capillaries",
      paragraphs: [
        "Arteries carry blood away from the heart under high pressure. Their walls are thick and elastic, and the lumen is narrow. The elastic wall stretches with each beat and recoils between beats. Arteries have no valves, except at the semilunar valves of the heart.",
        "Veins carry blood back to the heart under low pressure. Their walls are thin, and the lumen is wide. Many veins have valves that stop blood flowing backwards, and the squeezing of muscles helps the blood move up the veins. The pulmonary vein is the exception to the rule, because it carries oxygenated blood.",
        "Capillaries are the smallest vessels. Their walls are only one cell thick, which allows oxygen, food and wastes to pass between the blood and the body cells. Capillaries have no valves, and they form networks in the tissues.",
      ],
      table: {
        caption: "Comparison of blood vessels in mammals",
        head: ["Feature", "Artery", "Vein", "Capillary"],
        rows: [
          ["Direction of flow", "Away from the heart", "Towards the heart", "Between arteries and veins"],
          ["Wall", "Thick and elastic", "Thin", "One cell thick"],
          ["Lumen", "Narrow", "Wide", "Very narrow"],
          ["Valves", "Absent (except at heart exits)", "Often present", "Absent"],
          ["Pressure", "High", "Low", "Lower than arteries"],
        ],
      },
    },
    {
      heading: "4. Double circulation in mammals",
      paragraphs: [
        "In mammals, blood passes through the heart twice in one complete circuit of the body. This is double circulation. The pulmonary circulation carries blood from the right ventricle to the lungs and back to the left atrium. The systemic circulation carries blood from the left ventricle to the body and back to the right atrium.",
        "Its advantage is that blood returns to the heart after the lungs and is pumped again at high pressure. This keeps the blood pressure high in the systemic circulation, so oxygen and food are delivered to the body quickly. Birds also have double circulation.",
      ],
    },
    {
      heading: "5. Open, closed, single and double circulation",
      paragraphs: [
        "In open circulation, the blood is not always contained in vessels. It flows through body cavities and bathes the organs directly. Insects, such as the grasshopper, and most molluscs have open circulation. In closed circulation, the blood is always inside vessels, as in vertebrates and the earthworm.",
        "In single circulation, blood passes through the heart once for each complete circuit, so it goes to the gills and then straight to the body. A fish has single circulation. In double circulation, as described above, blood passes through the heart twice. Mammals and birds have closed, double circulation.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "The left ventricle has the thickest muscular wall, because it pumps blood to the whole body.",
    "The pulmonary artery carries deoxygenated blood, and the pulmonary vein carries oxygenated blood.",
    "The tricuspid valve has three flaps, and the bicuspid valve has two.",
    "Capillary walls are one cell thick, which allows exchange of materials.",
    "A fish has single circulation. Mammals and birds have double circulation.",
    "Cardiac output is stroke volume multiplied by heart rate.",
  ],
  summary:
    "The mammalian heart has four chambers, and the septum keeps oxygenated and deoxygenated blood apart. Valves keep blood flowing in one direction, and the SA node sets the heartbeat. Arteries have thick elastic walls, veins have valves and thin walls, and capillaries are one cell thick for exchange. Mammals have closed, double circulation, which keeps blood pressure high in the body.",
  quick: {
    intro: "Week 4 revision sheet. The heart, its valves and vessels, and the types of circulation.",
    blocks: [
      {
        heading: "1. The heart",
        points: [
          "Right atrium: receives blood from the vena cavae. Right ventricle: pumps to the lungs.",
          "Left atrium: receives blood from the pulmonary veins. Left ventricle: pumps to the body through the aorta.",
          "Tricuspid valve: right. Bicuspid (mitral) valve: left. Pulmonary and aortic valves: semilunar.",
        ],
        warning: "The pulmonary artery carries deoxygenated blood. The pulmonary vein carries oxygenated blood.",
      },
      {
        heading: "2. Vessels",
        points: [
          "Arteries: thick elastic walls, high pressure, away from the heart.",
          "Veins: thin walls, valves, low pressure, towards the heart.",
          "Capillaries: one cell thick, for exchange.",
        ],
      },
      {
        heading: "3. Circulation",
        points: [
          "Open: blood not always in vessels (insects). Closed: always in vessels (vertebrates).",
          "Single: fish. Double: mammals and birds.",
        ],
      },
    ],
    likely: [
      { question: "Which chamber pumps blood to the body?", answer: "The left ventricle, through the aorta." },
      { question: "Why is the left ventricle wall thicker than the right?", answer: "It pumps blood around the whole body at higher pressure." },
      { question: "What is the function of valves in veins?", answer: "They prevent blood from flowing backwards." },
      { question: "Which node is the pacemaker of the heart?", answer: "The sinoatrial (SA) node in the wall of the right atrium." },
      { question: "What is cardiac output?", answer: "Stroke volume multiplied by heart rate." },
      { question: "What is the advantage of double circulation?", answer: "Blood is pumped again at high pressure after the lungs, so it reaches the body quickly." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "The chamber of the heart that receives oxygenated blood from the lungs is the", options: ["right atrium", "right ventricle", "left atrium", "left ventricle"], answer: "C", explanation: "The pulmonary veins bring oxygenated blood from the lungs into the left atrium." },
    { number: 2, kind: "Objective", prompt: "The chamber that pumps oxygenated blood to the body is the", options: ["left atrium", "left ventricle", "right ventricle", "right atrium"], answer: "B", explanation: "The left ventricle pumps blood into the aorta, which carries it to the whole body." },
    { number: 3, kind: "Objective", prompt: "The vessel that carries oxygenated blood from the left ventricle to the body is the", options: ["pulmonary artery", "pulmonary vein", "vena cava", "aorta"], answer: "D", explanation: "The aorta is the main artery leaving the left ventricle." },
    { number: 4, kind: "Objective", prompt: "The vessel that carries deoxygenated blood from the right ventricle to the lungs is the", options: ["aorta", "pulmonary vein", "pulmonary artery", "superior vena cava"], answer: "C", explanation: "The pulmonary artery leaves the right ventricle and carries deoxygenated blood to the lungs." },
    { number: 5, kind: "Objective", prompt: "The valve between the right atrium and the right ventricle is the", options: ["tricuspid valve", "bicuspid valve", "aortic valve", "pulmonary valve"], answer: "A", explanation: "The tricuspid valve has three flaps and lies between the right atrium and right ventricle." },
    { number: 6, kind: "Objective", prompt: "The natural pacemaker that starts each heartbeat is the", options: ["sinoatrial node", "atrioventricular node", "aortic valve", "coronary artery"], answer: "A", explanation: "The sinoatrial node in the wall of the right atrium sets the rhythm of the heart." },
    { number: 7, kind: "Objective", prompt: "The thickest muscular wall in the heart belongs to the", options: ["right atrium", "left atrium", "left ventricle", "right ventricle"], answer: "C", explanation: "The left ventricle pumps blood to the whole body, so its wall is the thickest." },
    { number: 8, kind: "Objective", prompt: "Blood in a pulmonary vein is", options: ["deoxygenated", "oxygenated", "mainly carbon dioxide", "free of haemoglobin"], answer: "B", explanation: "The pulmonary veins carry freshly oxygenated blood from the lungs to the left atrium." },
    { number: 9, kind: "Objective", prompt: "The blood vessels that carry blood away from the heart and have thick elastic walls are the", options: ["veins", "capillaries", "venules", "arteries"], answer: "D", explanation: "Arteries carry blood away from the heart, under high pressure, and their walls are thick and elastic." },
    { number: 10, kind: "Objective", prompt: "Capillaries are suited for exchange of materials because their walls are", options: ["thick and muscular", "reinforced with cartilage", "lined with cilia", "one cell thick"], answer: "D", explanation: "A wall one cell thick is a short distance for oxygen, food and wastes to cross." },
    { number: 11, kind: "Objective", prompt: "Valves are present in veins in order to", options: ["increase blood pressure", "prevent the backflow of blood", "make blood flow faster", "store blood"], answer: "B", explanation: "Valves stop blood from flowing back down the vein, which is important because veins carry blood at low pressure." },
    { number: 12, kind: "Objective", prompt: "Double circulation means that blood", options: ["passes through the heart twice in one complete circuit of the body", "never enters the heart", "passes through the lungs only once", "flows in open spaces around the organs"], answer: "A", explanation: "In mammals, blood goes through the heart once on the way to the lungs and once on the way to the body." },
    { number: 13, kind: "Objective", prompt: "A fish has which type of circulation?", options: ["open circulation", "double circulation", "single circulation", "no circulation"], answer: "C", explanation: "In a fish, blood passes through the heart once for each complete circuit of the body." },
    { number: 14, kind: "Objective", prompt: "The systemic blood pressure is higher than the pulmonary blood pressure mainly because", options: ["the aorta is narrower than the pulmonary artery", "the lungs are larger than the body", "capillaries are absent from the lungs", "the left ventricle has a thicker muscular wall"], answer: "D", explanation: "The left ventricle must pump blood around the whole body, so its thick wall generates the higher pressure." },
    { number: 15, kind: "Objective", prompt: "A stroke volume of 70 cm³ and a heart rate of 72 beats per minute give a cardiac output of", options: ["2520 cm³ per minute", "142 cm³ per minute", "5040 cm³ per minute", "7200 cm³ per minute"], answer: "C", explanation: "Cardiac output = stroke volume × heart rate = 70 × 72 = 5040 cm³ per minute." },
    { number: 16, kind: "Theory", prompt: "Trace the path of a red blood cell from the body, through the heart and lungs, and back to the body.", answer: "The cell returns to the right atrium through the vena cava. It passes through the tricuspid valve into the right ventricle, then leaves through the pulmonary artery to the lungs. In the lungs it picks up oxygen, and it returns through a pulmonary vein to the left atrium. It passes through the bicuspid valve into the left ventricle, and leaves through the aorta to the body." },
    { number: 17, kind: "Theory", prompt: "Explain why the wall of the left ventricle is thicker than the wall of the right ventricle.", answer: "The left ventricle pumps oxygenated blood through the aorta to the whole body. The right ventricle pumps blood only to the nearby lungs. The thicker muscular wall of the left ventricle produces the higher pressure needed to push blood through the long systemic circuit." },
    { number: 18, kind: "Theory", prompt: "Distinguish between an artery and a vein, using three differences in their structure or function.", answer: "An artery carries blood away from the heart, while a vein carries blood towards the heart. An artery has a thick, elastic wall, whereas a vein has a thin wall. An artery has a narrow lumen and no valves apart from the heart valves, while a vein has a wide lumen and valves that prevent backflow. Arteries carry blood at high pressure and veins at low pressure." },
    { number: 19, kind: "Theory", prompt: "Explain the advantage of double circulation in mammals.", answer: "Blood returns from the lungs to the heart and is pumped again at high pressure. This keeps the blood pressure high in the systemic circulation, so oxygen and food are delivered to the body tissues quickly. Single circulation, as in a fish, lets the pressure fall as blood passes through the gills." },
    { number: 20, kind: "Theory", prompt: "Describe the function of the valves in the heart and explain how they keep blood moving in one direction.", answer: "The atrioventricular valves (tricuspid and bicuspid) lie between the atria and the ventricles. They close when the ventricles contract, so blood cannot flow back into the atria. The semilunar valves (pulmonary and aortic) guard the exits of the ventricles and close to stop blood flowing back into the ventricles. Together they ensure blood moves forward only." },
  ] as PracticeQuestion[],
};
