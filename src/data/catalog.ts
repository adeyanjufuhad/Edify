import { classOpenTo, contentClassFor, curriculum, isFreeWeek, lessonPath, subjectOpenTo, type Subject, type Term, type Week } from "./curriculum";
import { getLesson, lessons } from "./lessons";
import type { Lesson } from "./lessons/types";
import { STREAMS, streamLabel, type StreamId } from "./streams";

export type CatalogWeek = { week: Week; lesson: Lesson | undefined; href: string };
export type CatalogSubject = { term: Term; subject: Subject; weeks: CatalogWeek[]; ready: number };

// Every subject in the curriculum (all classes and terms), with the weeks that already have a published lesson.
export const catalog: CatalogSubject[] = curriculum.flatMap((term) => term.subjects.map((subject) => {
  const weeks = subject.weeks.map((week) => ({ week, lesson: getLesson(term.classLevel, term.slug, subject.slug, week.slug), href: lessonPath(term, subject, week) }));
  return { term, subject, weeks, ready: weeks.filter((entry) => entry.lesson).length };
}));

export const totals = {
  topics: catalog.reduce((sum, entry) => sum + entry.weeks.length, 0),
  readyTopics: catalog.reduce((sum, entry) => sum + entry.ready, 0),
  readySubjects: catalog.filter((entry) => entry.ready > 0).length,
  questions: Object.values(lessons).reduce((sum, lesson) => sum + lesson.questions.length, 0),
  likelyQuestions: Object.values(lessons).reduce((sum, lesson) => sum + (lesson.quick?.likely.length ?? 0), 0),
};

// The subjects that have at least one published lesson, for copy that names them.
export const readySubjects = [...new Set(catalog.filter((entry) => entry.ready > 0).map((entry) => entry.subject.name))];
// "SS1 and SS2": the classes with lessons, for copy that names them.
export const listWords = (items: string[]) => new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" }).format(items);

export function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

export type LessonEntry = CatalogWeek & { term: Term; subject: Subject; lesson: Lesson };

// Look up where a published lesson lives (term, subject, week, link) from its id.
export const lessonIndex: ReadonlyMap<string, LessonEntry> = new Map(
  catalog.flatMap(({ term, subject, weeks }) => weeks.flatMap((entry) => (entry.lesson ? [[entry.lesson.id, { ...entry, term, subject, lesson: entry.lesson }] as const] : []))),
);

// The parts of a learner's profile that decide what they can see. A LearnerProfile fits.
export type Viewer = { classLevel: string; stream: StreamId | null };

// What one learner studies: their class (see contentClassFor) and department (stream). Everything that lists subjects
// for a signed-in learner goes through this, so a subject that is not offered to a department stays out of sight.
export function catalogFor(viewer: Viewer) {
  const contentClass = contentClassFor(viewer.classLevel);
  return catalog.filter((entry) => entry.term.classLevel === contentClass && subjectOpenTo(entry.subject, viewer.stream));
}
export const readyLessonsFor = (viewer: Viewer) => catalogFor(viewer).reduce((sum, entry) => sum + entry.ready, 0);
// Whether a learner may open a lesson: their department takes the subject, and the lesson is from the class they study
// or an earlier one. A learner who moves up keeps their old lessons and notes.
export function lessonOpenTo(lessonId: string, viewer: Viewer) {
  const entry = lessonIndex.get(lessonId);
  return !!entry && subjectOpenTo(entry.subject, viewer.stream) && classOpenTo(entry.term.classLevel, viewer.classLevel);
}
// Whether the lesson belongs to the class the learner studies now, for progress totals.
export function lessonInClass(lessonId: string, viewer: Viewer) {
  return lessonOpenTo(lessonId, viewer) && lessonIndex.get(lessonId)!.term.classLevel === contentClassFor(viewer.classLevel);
}

// Lessons that open without a plan (see isFreeWeek).
export function isFreeLesson(lessonId: string) {
  const entry = lessonIndex.get(lessonId);
  return !!entry && isFreeWeek(entry.term.classLevel, entry.term.slug, entry.subject.slug, entry.week.slug);
}

const departments = (ids: readonly StreamId[]) => listWords(ids.map((id) => streamLabel(id) ?? id));
// The departments a subject is offered to, when that is fewer than the departments it leaves out ("Technology").
const onlyFor = (subject: Subject) => {
  const open = STREAMS.filter((stream) => !subject.excludedStreams?.includes(stream.id)).map((stream) => stream.id);
  return open.length < (subject.excludedStreams?.length ?? 0) ? open : null;
};

// "Not for Arts" or "Technology only" on a subject card, or null when the subject is for every department.
export const notForLabel = (subject: Subject) => {
  if (!subject.excludedStreams?.length) return null;
  const open = onlyFor(subject);
  return open ? `${departments(open)} only` : `Not for ${departments(subject.excludedStreams)}`;
};

// "Mathematics is for every department except Arts." One sentence per subject that leaves a department out.
export const departmentNotes: string[] = [...new Map(catalog.filter((entry) => entry.subject.excludedStreams?.length).map((entry) => [entry.subject.name, entry.subject] as const)).values()]
  .map((subject) => {
    const open = onlyFor(subject);
    return open ? `${subject.name} is for the ${departments(open)} department only.` : `${subject.name} is for every department except ${departments(subject.excludedStreams ?? [])}.`;
  });
