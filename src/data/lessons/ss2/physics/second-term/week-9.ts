import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondPhysicsWeek9: Lesson = {
  id: "ss2-second-physics-week-9",
  week: "Week 09",
  title: "Properties of waves",
  subtitle: "Investigate reflection, refraction, diffraction, interference and polarisation, explain stationary waves, and apply these ideas in the ripple tank and to Polaroid.",
  source: "Written by Edify for the SS2 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Investigate the properties of waves: reflection, refraction, diffraction, interference and polarisation.",
    "Produce plane and circular waves using a ripple tank, and use them to show these properties.",
    "Demonstrate stationary waves, and describe nodes and antinodes.",
    "Explain the term Polaroid, with emphasis on its applications.",
    "Differentiate between ordinary light and plane-polarised light.",
  ],
  sections: [
    {
      heading: "1. Reflection and refraction",
      paragraphs: [
        "Reflection is the bouncing back of a wave when it meets a barrier. In a ripple tank, a plane wave hitting a flat barrier at an angle is reflected at the same angle. The angle of incidence, measured from the normal, equals the angle of reflection. The reflected wave has the same speed, wavelength and frequency as the incident wave, because it is still in the same medium. An echo is a reflected sound wave.",
        "Refraction is the change of direction of a wave when it passes from one medium into another, because its speed changes. In a ripple tank, waves cross from deep water into shallower water. Their speed falls, and their wavelength falls with it. The frequency does not change. The waves bend towards the normal when they slow down, and away from the normal when they speed up.",
      ],
      diagram: "Draw a ripple tank with a deeper region on the left and a shallower region on the right. Show straight wavefronts approaching the boundary at an angle, bending towards the normal in the shallow region. Label the frequency as unchanged.",
    },
    {
      heading: "2. Diffraction",
      paragraphs: [
        "Diffraction is the spreading of a wave as it passes through a gap or round the edge of an obstacle. It is most noticeable when the width of the gap is about the same size as the wavelength. A wide gap, much larger than the wavelength, lets the wave pass almost straight through with little spreading.",
        "This is why sound can be heard round the corner of a building, while a torch beam cannot be seen round the same corner. Sound has a wavelength of about a metre, which is comparable with the size of a doorway, so it diffracts well. Light has a far smaller wavelength, so it spreads very little.",
      ],
    },
    {
      heading: "3. Interference",
      paragraphs: [
        "Interference is what happens when two waves meet at a point and combine by superposition. Two sources that produce waves with the same frequency and a constant phase relationship are called coherent sources. At points where crests meet crests, the waves reinforce each other, and the amplitude is greater. This is constructive interference. At points where crests meet troughs, the waves cancel each other, and this is destructive interference.",
        "The type of interference depends on the path difference between the two waves. Constructive interference occurs when the path difference is a whole number of wavelengths. Destructive interference occurs when the path difference is an odd number of half-wavelengths. Worked example: two coherent sources emit waves of wavelength 0.20 m. A point is 0.60 m from one source and 0.80 m from the other. The path difference is 0.80 − 0.60 = 0.20 m, which is 1 wavelength. The interference at that point is constructive.",
      ],
      diagram: "Draw two dippers in a ripple tank making a pattern of straight lines. Mark the lines of constructive interference as bright, and the lines of destructive interference as dark.",
    },
    {
      heading: "4. Stationary waves",
      paragraphs: [
        "A stationary wave is formed when two identical waves travel in opposite directions and superpose. The result is a pattern that does not move along the medium. Points with zero displacement at all times are called nodes. Points of maximum displacement are called antinodes. The distance between two adjacent nodes is half a wavelength, λ/2, and the distance from a node to an adjacent antinode is a quarter of a wavelength, λ/4.",
        "Worked example: a stationary wave has nodes 0.15 m apart. Then λ/2 = 0.15 m, so λ = 0.30 m. A stationary wave on a string can be shown with a string fixed at both ends and driven by a vibrator, as in Melde’s experiment.",
      ],
    },
    {
      heading: "5. Polarisation and Polaroid",
      paragraphs: [
        "Polarisation is possible only for transverse waves. Ordinary light is unpolarised: its vibrations are in all planes at right angles to the direction of travel. Plane-polarised light has vibrations in one plane only. Sound is a longitudinal wave, so it cannot be polarised.",
        "Polaroid is a material that transmits only light vibrating in one plane. An ideal Polaroid sheet passes half of ordinary light. If two Polaroid sheets are placed one behind the other with their transmission directions at right angles, almost no light gets through the second sheet. This shows that light is a transverse wave.",
        "Applications of Polaroid include sunglasses, which reduce glare from horizontal surfaces such as water or roads, camera filters, and the screens of many calculators and watches. Glare reflected from a horizontal surface is mostly horizontally polarised, and Polaroid sunglasses are arranged to block it.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "In reflection, the angle of incidence equals the angle of reflection, and the speed, wavelength and frequency are unchanged.",
    "In refraction, the speed and wavelength change but the frequency does not. A wave slowing down bends towards the normal.",
    "Diffraction is most noticeable when the gap is about the size of the wavelength.",
    "Constructive interference: path difference a whole number of wavelengths. Destructive: an odd number of half-wavelengths.",
    "The distance between two adjacent nodes in a stationary wave is λ/2, not λ.",
    "Only transverse waves can be polarised. Sound cannot be polarised.",
  ],
  summary:
    "Waves reflect at the same angle as the incident angle, and refract towards the normal when they slow down, with frequency unchanged. Diffraction is greatest when the gap is about the wavelength, and interference depends on the path difference. A stationary wave has nodes spaced λ/2 apart. Polaroid transmits light in one plane only, which shows that light is transverse and gives applications such as sunglasses and camera filters.",
  quick: {
    intro: "Week 9 revision sheet. Reflection, refraction, diffraction, interference, stationary waves and polarisation.",
    blocks: [
      {
        heading: "1. Reflection, refraction, diffraction",
        points: [
          "Reflection: angle of incidence = angle of reflection.",
          "Refraction: speed and wavelength change; frequency does not. Slower: bends towards the normal.",
          "Diffraction: greatest when the gap is about the wavelength.",
        ],
      },
      {
        heading: "2. Interference and stationary waves",
        points: [
          "Constructive: path difference = whole number of wavelengths.",
          "Destructive: path difference = odd number of half-wavelengths.",
          "Adjacent nodes are λ/2 apart.",
        ],
        warning: "Nodes are points of zero displacement; antinodes are points of maximum displacement.",
      },
      {
        heading: "3. Polarisation",
        points: [
          "Only transverse waves can be polarised.",
          "Ideal Polaroid passes half of ordinary light.",
          "Crossed Polaroids block almost all light.",
        ],
      },
    ],
    likely: [
      { question: "What is the angle of reflection equal to?", answer: "The angle of incidence." },
      { question: "What happens to the wavelength when water waves slow down?", answer: "It decreases, and the waves bend towards the normal." },
      { question: "When is diffraction most noticeable?", answer: "When the gap is about the same size as the wavelength." },
      { question: "What is the condition for destructive interference?", answer: "The path difference is an odd number of half-wavelengths." },
      { question: "What is the distance between adjacent nodes?", answer: "Half a wavelength, λ/2." },
      { question: "Why can light be polarised but sound cannot?", answer: "Light is transverse, and sound is longitudinal." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "When a wave is reflected at a plane barrier, the angle of incidence", options: ["is greater than the angle of reflection", "is always 90°", "equals the angle of reflection", "equals twice the angle of reflection"], answer: "C", explanation: "The law of reflection states that the angle of incidence equals the angle of reflection, both measured from the normal." },
    { number: 2, kind: "Objective", prompt: "When a water wave is reflected from a fixed barrier, its frequency", options: ["increases", "stays the same", "decreases", "becomes zero"], answer: "B", explanation: "Reflection does not change the frequency of a wave, because the wave stays in the same medium." },
    { number: 3, kind: "Objective", prompt: "When water waves pass from deep water into shallower water, their speed", options: ["increases", "decreases", "stays the same", "becomes zero"], answer: "B", explanation: "The speed of water waves falls in shallower water, and the wavelength falls with it." },
    { number: 4, kind: "Objective", prompt: "When water waves slow down on entering shallower water, they bend", options: ["away from the normal", "through a right angle", "towards the normal", "backwards"], answer: "C", explanation: "A wave that slows down bends towards the normal at the boundary." },
    { number: 5, kind: "Objective", prompt: "Which property of a wave does not change on refraction?", options: ["frequency", "wavelength", "direction", "speed"], answer: "A", explanation: "On refraction, the speed, wavelength and direction change. The frequency stays the same, because it is set by the source." },
    { number: 6, kind: "Objective", prompt: "Diffraction of a wave is most noticeable when", options: ["the gap is about the same size as the wavelength", "the gap is much wider than the wavelength", "the wave has zero frequency", "the wave is reflected from a mirror"], answer: "A", explanation: "Diffraction is greatest when the size of the gap is about the same as the wavelength." },
    { number: 7, kind: "Objective", prompt: "Two waves meet so that their crests coincide. The resulting wave is", options: ["cancelled out completely, so there is no wave at that point", "polarised", "reflected back", "reinforced, with a greater amplitude"], answer: "D", explanation: "Crests meeting crests is constructive interference. The waves reinforce each other, and the amplitude is greater." },
    { number: 8, kind: "Objective", prompt: "Destructive interference occurs at points where the path difference is", options: ["a whole number of wavelengths", "twice the wavelength", "zero only", "an odd number of half-wavelengths"], answer: "D", explanation: "Destructive interference occurs when the path difference is an odd number of half-wavelengths, so that crests meet troughs." },
    { number: 9, kind: "Objective", prompt: "In a stationary wave, the distance between two adjacent nodes is", options: ["one wavelength", "a quarter of a wavelength", "half a wavelength", "twice the wavelength"], answer: "C", explanation: "Adjacent nodes are separated by half a wavelength, λ/2." },
    { number: 10, kind: "Objective", prompt: "The points on a stationary wave that have zero displacement at all times are called", options: ["antinodes", "compressions", "crests", "nodes"], answer: "D", explanation: "Nodes are points of zero displacement. Antinodes are points of maximum displacement." },
    { number: 11, kind: "Objective", prompt: "A stationary wave is formed when", options: ["two identical waves travel in opposite directions and superpose", "a wave is reflected from a curved mirror", "a wave changes its frequency at a boundary", "two different waves travel in the same direction"], answer: "A", explanation: "Two identical waves travelling in opposite directions superpose to give a pattern of nodes and antinodes that does not move along the medium." },
    { number: 12, kind: "Objective", prompt: "Ordinary light is", options: ["plane-polarised", "unpolarised, with vibrations in all planes at right angles to its direction of travel", "a longitudinal wave, like sound, that vibrates along its direction of travel", "a mechanical wave that needs air"], answer: "B", explanation: "Ordinary light vibrates in every plane at right angles to its direction of travel. Plane-polarised light has vibrations in one plane only." },
    { number: 13, kind: "Objective", prompt: "A Polaroid sheet transmits", options: ["light vibrating in one plane only", "all the light that falls on it", "only sound waves", "light vibrating along the direction of travel"], answer: "A", explanation: "A Polaroid sheet transmits only light vibrating in one plane. This is what makes it a polariser." },
    { number: 14, kind: "Objective", prompt: "Two Polaroid sheets are placed one behind the other with their transmission directions at right angles. Light from an ordinary source passing through both is", options: ["brighter than light through one sheet", "almost completely blocked", "the same as light through one sheet", "polarised along the direction of travel"], answer: "B", explanation: "The first sheet polarises the light in one plane, and the second sheet, set at right angles, blocks almost all of it." },
    { number: 15, kind: "Objective", prompt: "Polaroid sunglasses reduce glare because they", options: ["block all the light that reaches the eyes from every direction at once", "magnify distant objects", "change the colour of the light that reaches the eyes", "block most of the horizontally polarised light that makes up much of reflected glare"], answer: "D", explanation: "Glare reflected from horizontal surfaces is mostly horizontally polarised. Polaroid sunglasses are arranged to block this light, which reduces the glare." },
    { number: 16, kind: "Theory", prompt: "Describe how a ripple tank can be used to show reflection of water waves.", answer: "Set up the ripple tank with shallow water and a plane dipper that produces plane waves. Place a flat barrier in the tank at an angle to the incoming waves. Observe that the reflected waves leave the barrier at the same angle to the normal as the incident waves. Measure the two angles from the normal to confirm that they are equal." },
    { number: 17, kind: "Theory", prompt: "Explain what is meant by interference, and determine whether the point described below has constructive or destructive interference. Two coherent sources emit waves of wavelength 0.20 m. A point is 0.60 m from one source and 0.80 m from the other.", answer: "Interference is the superposition of two waves from coherent sources, which reinforce or cancel each other at a point. The path difference is 0.80 − 0.60 = 0.20 m, which is 0.20/0.20 = 1 wavelength. A path difference of a whole number of wavelengths gives constructive interference, so the point has constructive interference." },
    { number: 18, kind: "Theory", prompt: "Explain how the Polaroid experiment with two sheets shows that light is a transverse wave.", answer: "The first Polaroid sheet transmits light vibrating in one plane only. When the second sheet is turned until its transmission direction is at right angles to the first, almost no light passes. This happens only if the vibrations of the light are transverse, because only transverse waves can be restricted to one plane. A longitudinal wave such as sound cannot be polarised in this way." },
    { number: 19, kind: "Theory", prompt: "A stationary wave has nodes 0.15 m apart. Calculate its wavelength, and state the distance from a node to the next antinode.", answer: "The distance between adjacent nodes is λ/2, so λ = 2 × 0.15 = 0.30 m. The distance from a node to the next antinode is λ/4 = 0.30/4 = 0.075 m." },
    { number: 20, kind: "Theory", prompt: "Explain why sound can be heard round the corner of a building, but light cannot easily be seen round the same corner.", answer: "Diffraction is greatest when the size of the gap or obstacle is about the wavelength. Sound has a wavelength of about a metre, which is comparable with the size of a doorway or corner, so it spreads round the corner. Light has a wavelength of about 5 × 10⁻⁷ m, far smaller than the corner, so it spreads very little and casts a sharp shadow." },
  ] as PracticeQuestion[],
};
