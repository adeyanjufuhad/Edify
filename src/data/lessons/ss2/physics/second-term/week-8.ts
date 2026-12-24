import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondPhysicsWeek8: Lesson = {
  id: "ss2-second-physics-week-8",
  week: "Week 08",
  title: "Production and propagation of waves",
  subtitle: "Describe how waves are produced and how they travel, compare transverse with longitudinal and mechanical with electromagnetic waves, and use v = fλ.",
  source: "Written by Edify for the SS2 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Describe the terms wave and wave motion, and how waves are produced.",
    "Compare the classes of waves, with examples: mechanical and electromagnetic, transverse and longitudinal.",
    "Distinguish between the terms used in wave motion: amplitude, wavelength, frequency, period and wave speed.",
    "Derive and use the relationship v = fλ.",
    "Use the wave equation to solve problems.",
  ],
  sections: [
    {
      heading: "1. What a wave is",
      paragraphs: [
        "A wave is a disturbance that travels through a medium, or through space, and carries energy from one place to another. The particles of the medium do not travel with the wave. They vibrate about their fixed positions, and the energy passes along from particle to particle. A cork floating on a pond rises and falls as a water wave passes under it, but it does not move across the pond.",
        "Waves are produced by a vibrating source. A vibrating string, a tuning fork, the cone of a loudspeaker and the dipper in a ripple tank are all sources. In a ripple tank, a dipper touching the water is moved up and down at a steady rate, and the waves it produces spread outwards across the water.",
      ],
    },
    {
      heading: "2. Classes of waves",
      paragraphs: [
        "A mechanical wave needs a material medium to travel through. Sound, water waves, waves on a rope and seismic waves are mechanical. An electromagnetic wave does not need a medium. Light, radio waves, microwaves, infrared, ultraviolet, X-rays and gamma rays are electromagnetic. All electromagnetic waves travel at 3.0 × 10⁸ m/s in a vacuum. This is why light from the Sun reaches the Earth across empty space, but sound cannot.",
        "In a transverse wave, the particles vibrate at right angles to the direction in which the wave travels. Water ripples, waves on a stretched string and light are transverse. In a longitudinal wave, the particles vibrate along the direction of travel. A sound wave in air is longitudinal. It consists of compressions, where the particles are close together, and rarefactions, where they are spread apart.",
      ],
      diagram: "Draw two diagrams. First, a transverse wave: a sine-shaped line with arrows showing particles moving up and down, and the direction of travel shown by a separate arrow to the right. Second, a longitudinal wave: a row of dots with bunched and spread-out regions, labelled compression and rarefaction.",
    },
    {
      heading: "3. Terms used in wave motion",
      paragraphs: [
        "A crest is the highest point of a transverse wave, and a trough is the lowest point. The amplitude is the maximum displacement of a particle from its rest position. The wavelength, written λ, is the distance between two adjacent points that are in the same state of motion, such as two adjacent crests. It is measured in metres.",
        "The frequency f is the number of complete waves that pass a point each second. Its unit is the hertz, Hz. The period T is the time taken for one complete wave to pass a point. The period and frequency are related by T = 1/f. The wave speed v is the distance travelled by the wave each second.",
      ],
      points: [
        "Amplitude: maximum displacement from the rest position, in metres.",
        "Wavelength λ: distance from one crest to the next, in metres.",
        "Frequency f: waves per second, in hertz (Hz).",
        "Period T: time for one wave to pass a point, in seconds, with T = 1/f.",
      ],
    },
    {
      heading: "4. The wave equation",
      paragraphs: [
        "In one period, a wave travels one wavelength. So the speed is v = λ/T, and since f = 1/T, this gives v = fλ. Every wave problem uses this relationship. Make sure the wavelength is in metres and the frequency is in hertz before calculating the speed.",
        "Worked example 1: a wave has a frequency of 50 Hz and a wavelength of 2.0 m. Then v = fλ = 50 × 2.0 = 100 m/s.",
        "Worked example 2: a radio station broadcasts at 100 MHz. The frequency is 1.0 × 10⁸ Hz, and the wave travels at 3.0 × 10⁸ m/s. So λ = v/f = 3.0 × 10⁸/1.0 × 10⁸ = 3.0 m.",
      ],
    },
    {
      heading: "5. Producing plane and circular waves",
      paragraphs: [
        "In a ripple tank, a straight dipper produces plane waves, which are straight wavefronts moving across the tank. A point dipper produces circular waves, which spread out from the point in rings. The frequency of the waves is the same as the frequency of the dipper. Only the number of waves per second matters, so a dipper that vibrates 10 times each second produces waves with a frequency of 10 Hz.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "A wave transfers energy, not matter. The particles of the medium only vibrate about their rest positions.",
    "In a transverse wave the vibration is at right angles to the direction of travel. In a longitudinal wave it is along the direction of travel.",
    "Sound is a longitudinal mechanical wave. Light is a transverse electromagnetic wave.",
    "Electromagnetic waves travel at 3.0 × 10⁸ m/s in a vacuum and do not need a medium.",
    "The wave equation is v = fλ. The period is T = 1/f.",
    "A straight dipper in a ripple tank gives plane waves; a point dipper gives circular waves.",
  ],
  summary:
    "A wave transfers energy through a medium or through space, while the particles of the medium only vibrate about fixed positions. Mechanical waves need a medium, and electromagnetic waves do not. In transverse waves the vibration is at right angles to the direction of travel, and in longitudinal waves it is along the direction of travel. The wave speed is given by v = fλ, and the period is the reciprocal of the frequency.",
  quick: {
    intro: "Week 8 revision sheet. Wave production, types of wave, the terms used and v = fλ.",
    blocks: [
      {
        heading: "1. Types of wave",
        points: [
          "Mechanical waves need a medium. Electromagnetic waves do not.",
          "Transverse: vibration at right angles to travel. Longitudinal: vibration along travel.",
        ],
      },
      {
        heading: "2. Terms",
        points: [
          "Amplitude: maximum displacement. Wavelength λ: crest to crest, in metres.",
          "Frequency f in Hz. Period T in seconds, with T = 1/f.",
        ],
        warning: "Check units before calculating: wavelength in metres, frequency in hertz.",
      },
      {
        heading: "3. Equation and ripple tank",
        points: [
          "v = fλ. Speed of electromagnetic waves in a vacuum: 3.0 × 10⁸ m/s.",
          "Straight dipper: plane waves. Point dipper: circular waves.",
        ],
      },
    ],
    likely: [
      { question: "Which kind of wave does not need a medium?", answer: "An electromagnetic wave, such as light." },
      { question: "Is sound a transverse or longitudinal wave?", answer: "Longitudinal." },
      { question: "What is the relationship between speed, frequency and wavelength?", answer: "v = fλ." },
      { question: "What is the period of a wave of frequency 50 Hz?", answer: "T = 1/50 = 0.02 s." },
      { question: "What does a straight dipper produce in a ripple tank?", answer: "Plane waves." },
      { question: "What does a wave transfer?", answer: "Energy, not matter." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A wave transfers", options: ["matter from one place to another", "only sound from one place to another", "water molecules along the wave", "energy from one place to another"], answer: "D", explanation: "A wave transfers energy. The particles of the medium only vibrate about their rest positions." },
    { number: 2, kind: "Objective", prompt: "Which of these is an electromagnetic wave?", options: ["sound", "light", "water ripples", "a wave on a stretched string"], answer: "B", explanation: "Light is an electromagnetic wave. Sound, water ripples and waves on a string are mechanical waves." },
    { number: 3, kind: "Objective", prompt: "Which wave needs a material medium in order to travel?", options: ["sound", "radio waves", "light", "X-rays"], answer: "A", explanation: "Sound is a mechanical wave, so it needs a material medium. Light, radio waves and X-rays are electromagnetic and travel through a vacuum." },
    { number: 4, kind: "Objective", prompt: "In a transverse wave, the particles of the medium vibrate", options: ["parallel to the direction in which the wave travels", "in a random direction", "at right angles to the direction in which the wave travels", "at the speed of light"], answer: "C", explanation: "In a transverse wave, the vibration is at right angles to the direction of travel, as in water ripples." },
    { number: 5, kind: "Objective", prompt: "Which of these is an example of a longitudinal wave?", options: ["light travelling through glass", "water ripples on a pond", "a wave on a rope tied to a wall", "sound travelling through air"], answer: "D", explanation: "Sound in air is longitudinal, with compressions and rarefactions. The other three are transverse waves." },
    { number: 6, kind: "Objective", prompt: "The distance between two adjacent crests of a wave is called its", options: ["wavelength", "amplitude", "period", "frequency"], answer: "A", explanation: "The wavelength is the distance between two adjacent points in the same state of motion, such as two adjacent crests." },
    { number: 7, kind: "Objective", prompt: "The maximum displacement of a particle of a wave from its rest position is the", options: ["wavelength", "frequency", "amplitude", "period"], answer: "C", explanation: "The amplitude is the maximum displacement from the rest position." },
    { number: 8, kind: "Objective", prompt: "The number of complete waves that pass a point each second is the", options: ["period", "amplitude", "frequency", "wave speed"], answer: "C", explanation: "The frequency is the number of complete waves passing a point each second. Its unit is the hertz." },
    { number: 9, kind: "Objective", prompt: "The period of a wave is the time taken for", options: ["the wave to travel one metre", "one complete wave to pass a point", "the wave to double its amplitude", "the wave to double its frequency"], answer: "B", explanation: "The period is the time for one complete wave to pass a point. It is the reciprocal of the frequency." },
    { number: 10, kind: "Objective", prompt: "A wave has a frequency of 50 Hz and a wavelength of 2.0 m. Its speed is", options: ["25 m/s", "100 m/s", "52 m/s", "0.04 m/s"], answer: "B", explanation: "v = fλ = 50 × 2.0 = 100 m/s." },
    { number: 11, kind: "Objective", prompt: "A wave has a period of 0.02 s. Its frequency is", options: ["2 Hz", "0.02 Hz", "0.5 Hz", "50 Hz"], answer: "D", explanation: "f = 1/T = 1/0.02 = 50 Hz." },
    { number: 12, kind: "Objective", prompt: "A radio wave has a frequency of 1.0 × 10⁸ Hz. It travels at 3.0 × 10⁸ m/s. Its wavelength is", options: ["3.0 × 10¹⁶ m", "0.3 m", "30 m", "3.0 m"], answer: "D", explanation: "λ = v/f = 3.0 × 10⁸/1.0 × 10⁸ = 3.0 m." },
    { number: 13, kind: "Objective", prompt: "Electromagnetic waves travel in a vacuum at a speed of", options: ["1.5 × 10⁵ m/s", "3.4 × 10² m/s", "3.0 × 10⁸ m/s", "3.0 × 10⁴ m/s"], answer: "C", explanation: "All electromagnetic waves travel at 3.0 × 10⁸ m/s in a vacuum. Sound travels far more slowly in air." },
    { number: 14, kind: "Objective", prompt: "Water waves produced by a straight dipper in a ripple tank are", options: ["plane", "circular", "longitudinal", "stationary"], answer: "A", explanation: "A straight dipper produces plane waves, which move as straight wavefronts across the tank." },
    { number: 15, kind: "Objective", prompt: "In a ripple tank, the frequency of the waves produced is", options: ["equal to the frequency of the dipper", "twice the frequency of the dipper", "independent of the dipper", "equal to the wavelength of the waves"], answer: "A", explanation: "Each vibration of the dipper produces one wave, so the frequency of the waves equals the frequency of the dipper." },
    { number: 16, kind: "Theory", prompt: "Distinguish between a transverse wave and a longitudinal wave, and give one example of each.", answer: "In a transverse wave, the particles vibrate at right angles to the direction of travel, for example water ripples or light. In a longitudinal wave, the particles vibrate along the direction of travel, for example sound in air, which consists of compressions and rarefactions." },
    { number: 17, kind: "Theory", prompt: "Describe how a ripple tank can be used to produce plane waves and circular waves.", answer: "Set up a ripple tank with shallow water. To produce plane waves, use a straight dipper that touches the water along its length and vibrate it up and down at a steady rate. To produce circular waves, use a point dipper that touches the water at one point. The frequency of the waves equals the frequency of the dipper." },
    { number: 18, kind: "Theory", prompt: "Define the terms amplitude, wavelength and frequency for a wave.", answer: "The amplitude is the maximum displacement of a particle from its rest position. The wavelength is the distance between two adjacent points in the same state of motion, such as two adjacent crests, measured in metres. The frequency is the number of complete waves passing a point each second, measured in hertz." },
    { number: 19, kind: "Theory", prompt: "A sound wave of frequency 256 Hz travels at 340 m/s in air. Calculate its wavelength.", answer: "λ = v/f = 340/256 = 1.33 m, approximately." },
    { number: 20, kind: "Theory", prompt: "Explain why light from the Sun reaches the Earth, but sound from the Sun cannot.", answer: "Light is an electromagnetic wave, which does not need a medium and can travel through the vacuum of space. Sound is a mechanical wave, which needs a material medium such as air to carry its vibrations. Space is a vacuum, so sound cannot reach the Earth from the Sun." },
  ] as PracticeQuestion[],
};
