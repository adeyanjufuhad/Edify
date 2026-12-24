import type { Lesson, LessonSection, PracticeQuestion } from "../../../types";

export const ss2SecondPhysicsWeek10: Lesson = {
  id: "ss2-second-physics-week-10",
  week: "Week 10",
  title: "Light waves: reflection and refraction",
  subtitle: "Explain how light travels, reflects and refracts, draw images in plane and curved mirrors, and use the critical angle and total internal reflection.",
  source: "Written by Edify for the SS2 Second Term Physics scheme of work. The explanations, examples and practice questions are original.",
  objectives: [
    "Investigate the sources of light, and describe the rectilinear propagation of light and its applications.",
    "Compare reflection and refraction, state their laws, and measure angles of incidence and refraction.",
    "Draw ray diagrams to show the images formed by plane and curved mirrors, and explain their practical applications.",
    "Calculate the number of images formed in two inclined plane mirrors.",
    "Distinguish between the critical angle and total internal reflection, and relate the critical angle to the refractive index.",
  ],
  sections: [
    {
      heading: "1. Sources of light and rectilinear propagation",
      paragraphs: [
        "A luminous object produces its own light, such as the Sun, a flame or an electric bulb. A non-luminous, or illuminated, object is seen because light from a source reaches it and is reflected to the eye. The Moon, a book and a wall are illuminated objects.",
        "In a uniform medium, light travels in straight lines. This is called rectilinear propagation. It explains shadows, and it is the principle of the pinhole camera, where the image is formed by light travelling in straight lines through a small hole. A solar eclipse happens when the Moon comes between the Sun and the Earth and casts a shadow on the Earth.",
      ],
    },
    {
      heading: "2. Reflection at plane mirrors",
      paragraphs: [
        "The laws of reflection state that the incident ray, the normal and the reflected ray all lie in the same plane, and that the angle of incidence equals the angle of reflection. Both angles are measured from the normal.",
        "The image in a plane mirror is virtual, upright and the same size as the object. It is the same distance behind the mirror as the object is in front of it, and it is laterally inverted, which is why the word ‘AMBULANCE’ is written reversed on the front of an ambulance.",
        "When an object is placed between two plane mirrors inclined at an angle θ, several images are formed. If 360/θ is a whole number, the number of images is n = 360/θ − 1. For mirrors at 60°, the number of images is 360/60 − 1 = 5. For mirrors at 90°, it is 360/90 − 1 = 3.",
      ],
      diagram: "Draw a ray diagram for a plane mirror. Show an object in front of the mirror, two rays from the top of the object reflecting from the mirror, and the virtual image behind the mirror where the reflected rays appear to come from. Mark the angles of incidence and reflection to the normal.",
    },
    {
      heading: "3. Curved mirrors",
      paragraphs: [
        "A concave mirror is curved inwards, like the inside of a spoon. It converges parallel rays to a point called the focus, F, at a distance f, the focal length, from the mirror. The centre of curvature, C, is at a distance 2f. A convex mirror is curved outwards, and it diverges parallel rays as though they came from a point behind the mirror.",
        "For a concave mirror, an object beyond C gives a real, inverted, diminished image between F and C. An object between F and C gives a real, inverted, magnified image beyond C. An object inside F gives a virtual, upright, magnified image behind the mirror. This is why a concave mirror is used as a shaving or make-up mirror. A convex mirror always gives a virtual, upright, diminished image, and this is why it is used as a driving mirror, since it gives a wide field of view.",
        "The mirror formula is 1/f = 1/u + 1/v, where u is the object distance and v is the image distance. Real distances are positive and virtual distances are negative. The focal length of a convex mirror is negative. Worked example: a concave mirror has f = 10 cm and the object is at u = 30 cm. Then 1/v = 1/10 − 1/30 = 3/30 − 1/30 = 2/30, so v = 15 cm. The image is real, 15 cm in front of the mirror. The magnification is m = v/u = 15/30 = 0.5, so the image is half the size of the object.",
      ],
      diagram: "Draw a ray diagram for a concave mirror with the object beyond C. Draw a ray parallel to the axis that reflects through F, a ray through C that reflects back along itself, and show the real, inverted image between F and C.",
    },
    {
      heading: "4. Refraction and refractive index",
      paragraphs: [
        "Refraction is the bending of light when it passes from one medium into another, because its speed changes. Light slows down when it enters a denser medium and bends towards the normal. The refractive index n of a medium is the speed of light in a vacuum divided by the speed of light in the medium. For glass, n is about 1.5. For water, n is about 1.33.",
        "Snell’s law gives n = sin i/sin r, where i is the angle of incidence and r is the angle of refraction. Worked example: light goes from air into glass of refractive index 1.5 at an angle of incidence of 60°. Then sin r = sin 60°/1.5 = 0.866/1.5 = 0.577, so r = 35.3°.",
        "The apparent depth of an object under water or glass is less than its real depth. Apparent depth = real depth/n. An object 3.0 m deep in glass of refractive index 1.5 appears to be at a depth of 3.0/1.5 = 2.0 m.",
      ],
    },
    {
      heading: "5. Critical angle and total internal reflection",
      paragraphs: [
        "When light passes from a denser medium into a less dense one, it bends away from the normal. As the angle of incidence increases, the angle of refraction increases until it reaches 90°. The angle of incidence that gives a refracted ray along the surface is the critical angle, C. It is given by sin C = 1/n.",
        "For glass of refractive index 1.5, sin C = 1/1.5 = 0.667, so C = 41.8°, or about 42°. If the angle of incidence is greater than the critical angle, the light is totally reflected back into the denser medium. This is total internal reflection. Its conditions are: the light must travel from a denser medium to a less dense medium, and the angle of incidence must be greater than the critical angle.",
        "Total internal reflection is used in optical fibres, which carry signals over long distances in telephone and internet cables and in medical endoscopes. It is also used in prisms that turn light through 90° or 180° in periscopes and binoculars.",
      ],
    },
  ] as LessonSection[],
  hiddenFacts: [
    "Images in a plane mirror are virtual, upright, the same size, the same distance behind the mirror, and laterally inverted.",
    "For two plane mirrors inclined at θ, the number of images is 360/θ − 1 when 360/θ is a whole number.",
    "Mirror formula: 1/f = 1/u + 1/v, with real distances positive. A convex mirror has a negative focal length.",
    "Apparent depth = real depth/n. Refractive index n = sin i/sin r.",
    "Critical angle: sin C = 1/n. Total internal reflection needs light going from denser to less dense medium and an angle above the critical angle.",
    "Optical fibres and 45° prisms rely on total internal reflection.",
  ],
  summary:
    "Light travels in straight lines in a uniform medium, and luminous objects produce their own light. Plane mirrors form virtual, upright, same-size images at the same distance behind the mirror, and curved mirrors are described by the mirror formula 1/f = 1/u + 1/v. Refraction follows Snell’s law, with n = sin i/sin r and apparent depth = real depth/n. Light passing from a denser to a less dense medium undergoes total internal reflection when the angle of incidence exceeds the critical angle, given by sin C = 1/n.",
  quick: {
    intro: "Week 10 revision sheet. Light, mirrors, refraction and total internal reflection.",
    blocks: [
      {
        heading: "1. Mirrors",
        points: [
          "Plane mirror: virtual, upright, same size, laterally inverted.",
          "Two inclined plane mirrors: n = 360/θ − 1 images.",
          "Mirror formula: 1/f = 1/u + 1/v.",
        ],
        warning: "Concave mirror: object inside F gives a virtual, upright, magnified image. Convex mirror: always virtual, upright and diminished.",
      },
      {
        heading: "2. Refraction",
        points: [
          "Snell’s law: n = sin i/sin r.",
          "Apparent depth = real depth/n.",
        ],
      },
      {
        heading: "3. Critical angle",
        points: [
          "sin C = 1/n.",
          "Glass (n = 1.5): C about 42°.",
          "Total internal reflection: denser to less dense, and angle of incidence greater than C.",
        ],
      },
    ],
    likely: [
      { question: "What is the number of images formed by two plane mirrors at 90°?", answer: "360/90 − 1 = 3." },
      { question: "What kind of image does a convex mirror form?", answer: "Virtual, upright and diminished." },
      { question: "What is the mirror formula?", answer: "1/f = 1/u + 1/v, with real distances positive." },
      { question: "What is the apparent depth of an object 4.0 m deep in water of refractive index 1.33?", answer: "4.0/1.33 = 3.0 m, approximately." },
      { question: "What is the formula for the critical angle?", answer: "sin C = 1/n." },
      { question: "What is the condition for total internal reflection?", answer: "Light goes from a denser to a less dense medium, and the angle of incidence exceeds the critical angle." },
    ],
  },
  questions: [
    { number: 1, kind: "Objective", prompt: "A luminous object is one that", options: ["reflects light from another source", "transmits all the light that falls on it", "produces its own light", "absorbs all the light that falls on it"], answer: "C", explanation: "A luminous object, such as the Sun, a flame or a bulb, produces its own light. An illuminated object only reflects light from elsewhere." },
    { number: 2, kind: "Objective", prompt: "The Moon is best described as", options: ["a luminous object, which gives out its own light", "a source of light", "a non-luminous, or illuminated, object", "a source of heat only"], answer: "C", explanation: "The Moon reflects light from the Sun, so it is an illuminated object, not a source of light." },
    { number: 3, kind: "Objective", prompt: "Light travels in straight lines through a uniform medium. This is called", options: ["reflection of light from a surface", "rectilinear propagation", "diffraction", "dispersion"], answer: "B", explanation: "Rectilinear propagation is the straight-line travel of light in a uniform medium. It explains shadows and the pinhole camera." },
    { number: 4, kind: "Objective", prompt: "The law of reflection states that", options: ["the angle of incidence is greater than the angle of reflection", "the angle of incidence equals the angle of reflection", "the angle of reflection is always 90°", "light bends towards the normal on reflection"], answer: "B", explanation: "Both angles are measured from the normal, and they are equal. The incident ray, the normal and the reflected ray lie in one plane." },
    { number: 5, kind: "Objective", prompt: "The image formed by a plane mirror is", options: ["real and inverted", "virtual and magnified", "magnified and real, formed on a screen beyond the mirror", "virtual, upright and the same size as the object"], answer: "D", explanation: "A plane mirror forms a virtual, upright image that is the same size as the object." },
    { number: 6, kind: "Objective", prompt: "The distance of the image behind a plane mirror, compared with the distance of the object in front of it, is", options: ["greater", "smaller", "the same", "twice as great"], answer: "C", explanation: "The image is as far behind the mirror as the object is in front of it." },
    { number: 7, kind: "Objective", prompt: "Two plane mirrors are inclined at 60°. An object placed between them forms", options: ["5 images", "3 images", "6 images", "4 images"], answer: "A", explanation: "n = 360/60 − 1 = 6 − 1 = 5 images." },
    { number: 8, kind: "Objective", prompt: "A concave mirror has a focal length of 10 cm. An object is placed 30 cm in front of it. The image is", options: ["15 cm in front of the mirror, and real", "15 cm behind the mirror, and virtual", "5 cm in front of the mirror, and real", "30 cm behind the mirror, and virtual"], answer: "A", explanation: "1/v = 1/f − 1/u = 1/10 − 1/30 = 2/30, so v = 15 cm. A positive value means the image is real and in front of the mirror." },
    { number: 9, kind: "Objective", prompt: "An image formed by a convex mirror is always", options: ["real and inverted", "virtual and magnified", "real and magnified, and formed only on a screen", "virtual, upright and diminished"], answer: "D", explanation: "A convex mirror always forms a virtual, upright and diminished image of any object." },
    { number: 10, kind: "Objective", prompt: "A concave mirror is used as a shaving mirror because, with the face close to it, the image is", options: ["real, inverted and diminished", "virtual, upright and magnified", "real and magnified, upside down", "virtual and diminished"], answer: "B", explanation: "With the object inside the focal length, a concave mirror forms a virtual, upright and magnified image." },
    { number: 11, kind: "Objective", prompt: "A convex mirror is used as a driving mirror because it", options: ["gives a magnified image of the road", "increases the focal length of the mirror", "forms real images only", "gives a wider field of view"], answer: "D", explanation: "A convex mirror diverges the reflected rays, so the driver can see a wider area behind the vehicle." },
    { number: 12, kind: "Objective", prompt: "The refractive index of a medium is defined as", options: ["the speed of light in the medium divided by the speed of light in a vacuum", "the speed of light in a vacuum divided by the speed of light in the medium", "the angle of incidence divided by the angle of refraction", "the angle of refraction divided by the angle of incidence"], answer: "B", explanation: "Refractive index is the speed of light in a vacuum divided by the speed of light in the medium. Snell’s law uses the sines of the angles, not the angles themselves." },
    { number: 13, kind: "Objective", prompt: "Light passes from air into glass of refractive index 1.5 at an angle of incidence of 60°. Using sin r = sin 60°/1.5, the angle of refraction is about", options: ["41.8°", "60°", "35°", "90°"], answer: "C", explanation: "sin r = 0.866/1.5 = 0.577, so r = 35.3°, which is about 35°." },
    { number: 14, kind: "Objective", prompt: "An object 3.0 m deep in a glass block of refractive index 1.5 appears to be at a depth of", options: ["3.0 m", "4.5 m", "1.5 m", "2.0 m"], answer: "D", explanation: "Apparent depth = real depth/n = 3.0/1.5 = 2.0 m. The object appears shallower than it really is." },
    { number: 15, kind: "Objective", prompt: "The critical angle for glass of refractive index 1.5 is given by sin C = 1/n. The critical angle is about", options: ["42°", "24°", "60°", "90°"], answer: "A", explanation: "sin C = 1/1.5 = 0.667, so C = 41.8°, which is about 42°." },
    { number: 16, kind: "Theory", prompt: "State the conditions for total internal reflection, and explain the difference between the critical angle and total internal reflection.", answer: "Total internal reflection occurs when light travels from a denser medium into a less dense medium, and the angle of incidence is greater than the critical angle. The critical angle is the angle of incidence for which the refracted ray travels along the surface, with an angle of refraction of 90°. Total internal reflection is the effect that occurs for all angles of incidence greater than the critical angle, where all the light is reflected back into the denser medium." },
    { number: 17, kind: "Theory", prompt: "A concave mirror has a focal length of 10 cm. An object is placed 30 cm in front of it. Find the position, nature and magnification of the image.", answer: "1/v = 1/10 − 1/30 = 2/30, so v = 15 cm. The image is real, 15 cm in front of the mirror, and inverted. The magnification is m = v/u = 15/30 = 0.5, so the image is diminished, half the size of the object." },
    { number: 18, kind: "Theory", prompt: "Explain why a convex mirror always forms a virtual, upright and diminished image.", answer: "A convex mirror bulges outwards, so the reflected rays spread out and do not meet in front of the mirror. Extended backwards, the rays appear to come from a point behind the mirror, which gives a virtual image. The image is upright, as it is a virtual image seen behind the mirror, and it is diminished because the diverging rays form an image smaller than the object." },
    { number: 19, kind: "Theory", prompt: "Explain how an optical fibre uses total internal reflection to carry light along its length.", answer: "The core of the fibre has a higher refractive index than the cladding around it. Light entering one end strikes the boundary between the core and the cladding at an angle greater than the critical angle, so it is totally internally reflected. It is reflected repeatedly along the fibre with little loss. Optical fibres are used in telephone and internet cables and in endoscopes." },
    { number: 20, kind: "Theory", prompt: "Diamond has a refractive index of 2.4. Calculate its critical angle, and explain what this means for light inside the diamond.", answer: "sin C = 1/n = 1/2.4 = 0.417, so C = 24.6°, approximately. Light inside the diamond that meets a surface at an angle greater than 24.6° is totally internally reflected, which helps give a diamond its sparkle." },
  ] as PracticeQuestion[],
};
