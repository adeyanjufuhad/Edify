import { contentClassFor, isFreeWeek, pickTerm, termsOf, type ClassLevel } from "@/data/curriculum";
import { catalogFor } from "@/data/catalog";
import { hasPlan } from "@/lib/access";
import type { LearnerProfile } from "@/lib/profiles";
import { getLearnerRecords, type LessonRecord } from "@/lib/progress";

// Everything the study pages need about one learner: their saved records and per-subject progress
// for one term: the term asked for (`termSlug`, e.g. from the subjects page tabs), otherwise the term the school
// calendar is in, falling back to the latest earlier term with lessons. `terms` lists every term with lessons. `ownClass` is false while the learner's
// class has no lessons yet; those of the nearest class that does (`contentClass`) are returned to browse.
// Only the subjects offered to the learner's department (`stream`) are returned.
// `trial` is true for a learner without a plan: only the free week of each subject is `open`, and they start on the
// earliest term, which is where the free weeks are.
// `lessonClass` asks for an earlier class's lessons, for revision; the caller checks classOpenTo first.
export async function loadStudy(learner: LearnerProfile, termSlug?: string, lessonClass?: ClassLevel) {
  const { id: learnerId, classLevel } = learner;
  const contentClass = lessonClass ?? contentClassFor(classLevel);
  const trial = !hasPlan(learner, "bronze");
  let records: LessonRecord[] = [];
  let loadFailed = false;
  try { records = await getLearnerRecords(learnerId); } catch { loadFailed = true; }

  const done = new Set(records.filter((record) => record.completed).map((record) => record.lessonId));
  const offered = catalogFor({ ...learner, classLevel: contentClass });
  const published = offered.filter((entry) => entry.ready > 0);
  const terms = termsOf(contentClass).filter((t) => published.some((entry) => entry.term.slug === t.slug));
  const term = pickTerm(terms, termSlug ?? (trial ? terms[0]?.slug : undefined));
  const subjects = offered.filter((entry) => entry.term.slug === term.slug).map((entry) => {
    const weeks = entry.weeks.map((row) => ({ ...row, completed: !!row.lesson && done.has(row.lesson.id), open: !!row.lesson && (!trial || isFreeWeek(contentClass, entry.term.slug, entry.subject.slug, row.week.slug)) }));
    return { ...entry, weeks, completed: weeks.filter((row) => row.completed).length };
  });
  const rows = subjects.flatMap((entry) => entry.weeks.map((row) => ({ ...row, subject: entry.subject })));
  const upcoming = rows.filter((row) => row.open && !row.completed);

  return { trial, records, loadFailed, term, terms, subjects, rows, upcoming, next: upcoming[0], completedCount: rows.filter((row) => row.completed).length, ownClass: classLevel === contentClass, contentClass };
}

export function percent(part: number, whole: number) {
  return whole ? Math.round((part / whole) * 100) : 0;
}
