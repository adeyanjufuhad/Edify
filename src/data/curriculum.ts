import type { StreamId } from "./streams";

// Nigerian secondary school classes. Lessons are published class by class; SS1 is first.
export const CLASS_LEVELS = ["JSS1", "JSS2", "JSS3", "SS1", "SS2", "SS3"] as const;
export type ClassLevel = (typeof CLASS_LEVELS)[number];
export const CURRICULUM_CLASS: ClassLevel = "SS1";
// For now Edify is for senior secondary students only, so these are the classes a parent can choose. CLASS_LEVELS
// stays whole so a junior learner added earlier keeps working; add the JSS classes here again to enrol them.
export const OFFERED_CLASS_LEVELS = ["SS1", "SS2", "SS3"] as const satisfies readonly ClassLevel[];

export function isClassLevel(value: string): value is ClassLevel {
  return (CLASS_LEVELS as readonly string[]).includes(value);
}

export type Week = { slug: string; label: string; topic: string };
// `excludedStreams` lists the senior departments a subject is NOT offered to. A subject with none is for everyone.
export type Subject = { slug: string; name: string; weeks: Week[]; excludedStreams?: readonly StreamId[] };
export type Term = { slug: string; name: string; subjects: Subject[] };

export const curriculum: Term[] = [
  {
    slug: "first-term", name: "First Term", subjects: [
      { slug: "chemistry", name: "Chemistry", weeks: [
        { slug: "week-1", label: "Week 01", topic: "Introduction to Chemistry" },
        { slug: "week-2", label: "Week 02", topic: "Familiarization with laboratory apparatus" },
        { slug: "week-3", label: "Week 03", topic: "Nature of matter" },
        { slug: "weeks-4-5", label: "Weeks 04–05", topic: "Chemical symbols & chemical formulas" },
        { slug: "weeks-6-7", label: "Weeks 06–07", topic: "Separation techniques" },
        { slug: "week-8", label: "Week 08", topic: "Particulate nature of matter" },
        { slug: "week-9", label: "Week 09", topic: "Dalton’s atomic theory & its modifications" },
        { slug: "week-10", label: "Week 10", topic: "Constituents of the atom" },
        { slug: "week-11", label: "Week 11", topic: "Electronic structure; isotopy" },
        { slug: "week-12", label: "Week 12", topic: "Electronic configuration" },
        { slug: "week-13", label: "Week 13", topic: "Revision & examination" },
      ] },
      { slug: "biology", name: "Biology", weeks: [
        { slug: "week-1", label: "Week 01", topic: "Introduction to Biology" },
        { slug: "week-2", label: "Week 02", topic: "Characteristics of living things" },
        { slug: "weeks-3-4", label: "Weeks 03–04", topic: "Classification of living things" },
        { slug: "week-5", label: "Week 05", topic: "Organisation of life" },
        { slug: "week-6", label: "Week 06", topic: "Energy: respiration and ATP" },
        { slug: "weeks-7-8", label: "Weeks 07–08", topic: "Plant nutrition: photosynthesis and chemosynthesis" },
        { slug: "week-9", label: "Week 09", topic: "Nutrient cycles" },
        { slug: "week-10", label: "Week 10", topic: "Animal nutrition: heterotrophic nutrition" },
        { slug: "week-11", label: "Week 11", topic: "Revision & examination" },
      ] },
      { slug: "physics", name: "Physics", weeks: [
        { slug: "week-1", label: "Week 01", topic: "Introduction to Physics" },
        { slug: "week-2", label: "Week 02", topic: "Fundamental and derived quantities and units" },
        { slug: "week-3", label: "Week 03", topic: "Position, distance and displacement" },
        { slug: "week-4", label: "Week 04", topic: "Measurement instruments and techniques" },
        { slug: "week-5", label: "Week 05", topic: "Concept of motion" },
        { slug: "week-6", label: "Week 06", topic: "Speed, velocity and acceleration" },
        { slug: "week-7", label: "Week 07", topic: "Mid-term review" },
        { slug: "week-8", label: "Week 08", topic: "Equations of uniformly accelerated motion" },
        { slug: "week-9", label: "Week 09", topic: "Graphical representation of motion" },
        { slug: "week-10", label: "Week 10", topic: "Forces and friction" },
        { slug: "week-11", label: "Week 11", topic: "Circular motion, density and relative density" },
        { slug: "weeks-12-13", label: "Weeks 12–13", topic: "Revision & examination" },
      ] },
      { slug: "mathematics", name: "Mathematics", excludedStreams: ["arts"], weeks: [
        { slug: "week-1", label: "Week 01", topic: "Number bases (Part 1)" },
        { slug: "week-2", label: "Week 02", topic: "Number bases (Part 2)" },
        { slug: "week-3", label: "Week 03", topic: "Modular arithmetic" },
        { slug: "week-4", label: "Week 04", topic: "Indices (laws of indices)" },
        { slug: "week-5", label: "Week 05", topic: "Logarithms (Part 1)" },
        { slug: "week-6", label: "Week 06", topic: "Logarithms (Part 2): four-figure tables" },
        { slug: "week-7", label: "Week 07", topic: "Mid-term review" },
        { slug: "week-8", label: "Week 08", topic: "Sets (theory and notation)" },
        { slug: "week-9", label: "Week 09", topic: "Venn diagrams and applications" },
        { slug: "week-10", label: "Week 10", topic: "Simple algebraic fractions" },
        { slug: "week-11", label: "Week 11", topic: "Linear equations and change of subject of a formula" },
        { slug: "weeks-12-13", label: "Weeks 12–13", topic: "Revision & examination" },
      ] },
      // Lagos State unified scheme, SSS1 First Term (English Studies). For every department.
      { slug: "english", name: "English Language", weeks: [
        { slug: "week-1", label: "Week 01", topic: "Nouns: number; vocabulary of the home" },
        { slug: "week-2", label: "Week 02", topic: "Nouns and gender; family life; narrative writing" },
        { slug: "week-3", label: "Week 03", topic: "Consonant sounds; countable and uncountable nouns" },
        { slug: "week-4", label: "Week 04", topic: "Types of nouns; narrative essay" },
        { slug: "week-5", label: "Week 05", topic: "Consonants with /w/; the definite article" },
        { slug: "week-6", label: "Week 06", topic: "When not to use ‘the’; listening for main points" },
        { slug: "week-7", label: "Week 07", topic: "Nominalisation of adjectives; descriptive writing" },
        { slug: "week-8", label: "Week 08", topic: "Nominalisation of verbs; main ideas" },
        { slug: "week-9", label: "Week 09", topic: "Consonants with /j/; irregular verbs" },
        { slug: "week-10", label: "Week 10", topic: "Irregular verbs in use; listening to a debate" },
        { slug: "weeks-11-12", label: "Weeks 11–12", topic: "Revision & examination" },
      ] },
      // Lagos State unified scheme, SSS1 First Term. The owner offers Further Mathematics to the Technology department only.
      { slug: "further-mathematics", name: "Further Mathematics", excludedStreams: ["medical", "arts", "business"], weeks: [
        { slug: "weeks-1-2", label: "Weeks 01–02", topic: "Sets" },
        { slug: "week-3", label: "Week 03", topic: "Indices and logarithms" },
        { slug: "week-4", label: "Week 04", topic: "Surds" },
        { slug: "week-5", label: "Week 05", topic: "Linear inequalities" },
        { slug: "week-6", label: "Week 06", topic: "Binary operations" },
        { slug: "week-7", label: "Week 07", topic: "Functions" },
        { slug: "week-8", label: "Week 08", topic: "Sequences and series" },
        { slug: "week-9", label: "Week 09", topic: "Arithmetic progressions" },
        { slug: "week-10", label: "Week 10", topic: "Geometric progressions" },
        { slug: "weeks-11-12", label: "Weeks 11–12", topic: "Revision & examination" },
      ] },
    ],
  },
  {
    slug: "second-term", name: "Second Term", subjects: [
      // Lagos State unified scheme, SSS1 Second Term. Mathematics is not offered to Arts, as in First Term.
      // Topics from syllabus.ng and schoolings.org; see docs/second-term-scheme.md.
      { slug: "mathematics", name: "Mathematics", excludedStreams: ["arts"], weeks: [
        { slug: "week-1", label: "Week 01", topic: "Constructions: triangles, bisectors and 30°, 45°, 60°, 90°" },
        { slug: "week-2", label: "Week 02", topic: "Constructions: copying angles, quadrilaterals and loci" },
        { slug: "week-3", label: "Week 03", topic: "Proofs of basic theorems: angles of a triangle and exterior angles" },
        { slug: "week-4", label: "Week 04", topic: "Riders: parallel lines, polygons, congruence and the intercept theorem" },
        { slug: "week-5", label: "Week 05", topic: "Trigonometric ratios of a right-angled triangle" },
        { slug: "week-6", label: "Week 06", topic: "Trigonometric ratios of 30°, 45° and 60°" },
        { slug: "week-7", label: "Week 07", topic: "Trigonometry in problems: elevation and depression" },
        { slug: "week-8", label: "Week 08", topic: "Trigonometric ratios and the unit circle" },
        { slug: "week-9", label: "Week 09", topic: "Graph of sine" },
        { slug: "week-10", label: "Week 10", topic: "Graphs of cosine and tangent" },
        { slug: "weeks-11-12", label: "Weeks 11–12", topic: "Revision & examination" },
      ] },
      { slug: "physics", name: "Physics", weeks: [
        { slug: "week-1", label: "Week 01", topic: "Work, energy and power I" },
        { slug: "week-2", label: "Week 02", topic: "Work, energy and power II" },
        { slug: "week-3", label: "Week 03", topic: "Work, energy and power III" },
        { slug: "week-4", label: "Week 04", topic: "Heat energy I: temperature and thermometers" },
        { slug: "week-5", label: "Week 05", topic: "Heat energy II: change of state and expansion" },
        { slug: "week-6", label: "Week 06", topic: "Heat energy III: transmission of heat" },
        { slug: "week-7", label: "Week 07", topic: "Electric charges I: production and types of charge" },
        { slug: "week-8", label: "Week 08", topic: "Electric charges II: distribution and storage of charge" },
        { slug: "week-9", label: "Week 09", topic: "Electric charges III: charged points" },
        { slug: "week-10", label: "Week 10", topic: "Overview of the term's work" },
        { slug: "weeks-11-12", label: "Weeks 11–12", topic: "Revision & examination" },
      ] },
      { slug: "chemistry", name: "Chemistry", weeks: [
        { slug: "week-1", label: "Week 01", topic: "Gas laws I: Boyle's law and the kelvin scale" },
        { slug: "week-2", label: "Week 02", topic: "Gas laws II: Charles' law, the pressure law and the combined gas law" },
        { slug: "week-3", label: "Week 03", topic: "Gas laws III: Avogadro's law, molar volume and the ideal gas equation" },
        { slug: "weeks-4-6", label: "Weeks 04–06", topic: "Separation techniques combined: choosing and combining methods" },
        { slug: "week-7", label: "Week 07", topic: "Acids: properties, reactions and safe dilution" },
        { slug: "week-8", label: "Week 08", topic: "Bases, alkalis and the pH scale" },
        { slug: "week-9", label: "Week 09", topic: "Salts: solubility, deliquescence, hygroscopy and efflorescence" },
        { slug: "week-10", label: "Week 10", topic: "Water: hardness, treatment and pollution" },
        { slug: "weeks-11-12", label: "Weeks 11–12", topic: "Revision & examination" },
      ] },
      { slug: "biology", name: "Biology", weeks: [
        { slug: "week-1", label: "Week 01", topic: "Tissues and supporting systems" },
        { slug: "week-2", label: "Week 02", topic: "Nutrition in mammals: diet, teeth and the gut" },
        { slug: "week-3", label: "Week 03", topic: "Feeding mechanisms and enzymes" },
        { slug: "week-4", label: "Week 04", topic: "Basic ecological concepts I: habitat, population and community" },
        { slug: "week-5", label: "Week 05", topic: "Basic ecological concepts II: ecological interactions" },
        { slug: "week-6", label: "Week 06", topic: "Basic ecological concepts III: sampling populations" },
        { slug: "week-7", label: "Week 07", topic: "Functions in the ecosystem" },
        { slug: "week-8", label: "Week 08", topic: "Energy transformation in nature" },
        { slug: "week-9", label: "Week 09", topic: "Relevance of Biology to agriculture I: crops and soil" },
        { slug: "week-10", label: "Week 10", topic: "Relevance of Biology to agriculture II: animals, pests and processing" },
        { slug: "weeks-11-12", label: "Weeks 11–12", topic: "Revision & examination" },
      ] },
      // Lagos State unified scheme, SSS1 Second Term (English Studies). For every department.
      { slug: "english", name: "English Language", weeks: [
        { slug: "week-1", label: "Week 01", topic: "Traditional religion words; tense forms; supporting details" },
        { slug: "week-2", label: "Week 02", topic: "Christian religion words; complex tenses; the informal letter" },
        { slug: "week-3", label: "Week 03", topic: "Islamic religion words; syllabic /l/; tenses in use" },
        { slug: "week-4", label: "Week 04", topic: "Syllabic /n/; signal words; informal letter language" },
        { slug: "week-5", label: "Week 05", topic: "Religious expressions; stress on two-syllable words; dictation" },
        { slug: "week-6", label: "Week 06", topic: "Mood, tone and purpose; complex sentences" },
        { slug: "week-7", label: "Week 07", topic: "Advertising words; three-syllable stress; the semi-formal letter" },
        { slug: "week-8", label: "Week 08", topic: "Mood and tone in poems and debates; adverbial clauses" },
        { slug: "week-9", label: "Week 09", topic: "Stock exchange words; four-syllable stress; compound sentences" },
        { slug: "week-10", label: "Week 10", topic: "Following directions; record keeping; sentence types" },
        { slug: "weeks-11-12", label: "Weeks 11–12", topic: "Revision & examination" },
      ] },
      // Lagos State unified scheme, SSS1 Second Term. Technology department only, as in First Term.
      { slug: "further-mathematics", name: "Further Mathematics", excludedStreams: ["medical", "arts", "business"], weeks: [
        { slug: "weeks-1-2", label: "Weeks 01–02", topic: "Trigonometric ratios of special angles; logical reasoning" },
        { slug: "week-3", label: "Week 03", topic: "Calculating devices, binary numbers and flowcharts" },
        { slug: "week-4", label: "Week 04", topic: "The straight line: distance, midpoint and gradient" },
        { slug: "week-5", label: "Week 05", topic: "The straight line: equations, parallel and perpendicular lines" },
        { slug: "week-6", label: "Week 06", topic: "Linear form and areas from coordinates" },
        { slug: "week-7", label: "Week 07", topic: "Vectors in two dimensions" },
        { slug: "week-8", label: "Week 08", topic: "Vectors: laws, resolution and the scalar product" },
        { slug: "weeks-9-12", label: "Weeks 09–12", topic: "Revision & examination" },
      ] },
    ],
  },
  { slug: "third-term", name: "Third Term", subjects: [] },
];

// Whether a learner in this department can see the subject. A learner with no department (JSS, or a senior
// profile that has not chosen one yet) sees every subject.
export function subjectOpenTo(subject: Subject, stream: StreamId | null | undefined) {
  return !stream || !subject.excludedStreams?.includes(stream);
}

// The free week of each subject: the first week of the first term it is taught in. Anyone with a learner can open it
// without a plan, practice questions included. One week per subject, so a subject's later terms have none.
const freeWeeks = new Map<string, string>();
for (const term of curriculum) for (const subject of term.subjects) {
  if (!freeWeeks.has(subject.slug) && subject.weeks[0]) freeWeeks.set(subject.slug, `${term.slug}/${subject.weeks[0].slug}`);
}
export function isFreeWeek(termSlug: string, subjectSlug: string, weekSlug: string) {
  return freeWeeks.get(subjectSlug) === `${termSlug}/${weekSlug}`;
}

export function lessonPath(term: Term, subject: Subject, week: Week) {
  return `/study/ss1/${term.slug}/${subject.slug}/${week.slug}`;
}

// The school term the calendar is in (Nigerian session): First Term September to December, Second Term January
// to April, Third Term May to August. Lagos time, so the switch happens at local midnight.
export function calendarTermSlug(now: Date = new Date()) {
  const month = Number(new Intl.DateTimeFormat("en-GB", { month: "numeric", timeZone: "Africa/Lagos" }).format(now));
  return month >= 9 ? "first-term" : month <= 4 ? "second-term" : "third-term";
}

// Which term to show, given the terms that have lessons for this learner (`open`, in curriculum order): the one asked
// for if it has lessons; otherwise the calendar term, or the latest term before it that has lessons.
export function pickTerm(open: readonly Term[], asked?: string, now: Date = new Date()) {
  const chosen = open.find((term) => term.slug === asked);
  if (chosen) return chosen;
  const today = curriculum.findIndex((term) => term.slug === calendarTermSlug(now));
  const earlier = open.filter((term) => curriculum.indexOf(term) <= today);
  return earlier.at(-1) ?? open[0] ?? curriculum[0];
}
