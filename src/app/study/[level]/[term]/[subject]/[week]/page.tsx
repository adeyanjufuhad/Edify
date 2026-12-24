import { notFound, redirect } from "next/navigation";
import LessonView from "@/components/lesson-view";
import { classFromPath, classOpenTo, lessonPath, subjectOpenTo, subjectPath, termsOf } from "@/data/curriculum";
import { getLesson } from "@/data/lessons";
import { requireAnyLearner } from "@/lib/session";
import { getProgress } from "@/lib/progress";
import { canOpenLesson, canPractise } from "@/lib/lesson-access";

type Params = { level: string; term: string; subject: string; week: string };

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { level, term, subject, week } = await params;
  const lesson = getLesson(classFromPath(level) ?? "", term, subject, week);
  return { title: lesson ? `${lesson.title} — Edify` : "Edify" };
}

export default async function LessonPage({ params, searchParams }: { params: Promise<Params>; searchParams: Promise<{ view?: string | string[] }> }) {
  const { level, term, subject, week } = await params;
  const { view } = await searchParams;
  const lessonClass = classFromPath(level);
  const lesson = lessonClass && getLesson(lessonClass, term, subject, week);
  if (!lesson) notFound();
  const learner = await requireAnyLearner();
  // A subject that is not offered to this learner's department, or a later class's lesson, is treated as if it does not exist.
  const termData = termsOf(lessonClass).find((t) => t.slug === term);
  const subjectData = termData?.subjects.find((s) => s.slug === subject);
  if (!termData || !subjectData || !subjectOpenTo(subjectData, learner.stream) || !classOpenTo(lessonClass, learner.classLevel)) notFound();
  // Without a plan only the free week of each subject opens.
  const plansPage = `/billing?learner=${learner.id}`;
  if (!canOpenLesson(learner, lesson.id)) redirect(plansPage);
  const practiceAvailable = canPractise(learner, lesson.id);
  // Remove paid practice data on the server, before serializing client props.
  const visibleLesson = practiceAvailable ? lesson : { ...lesson, questions: [], quick: lesson.quick ? { ...lesson.quick, likely: [] } : undefined };

  let record = null;
  let loadFailed = false;
  try { record = await getProgress(learner.id, lesson.id); } catch { loadFailed = true; }

  const weekIndex = subjectData.weeks.findIndex((w) => w.slug === week);
  const nextWeek = subjectData.weeks.slice(weekIndex + 1).find((w) => getLesson(lessonClass, term, subject, w.slug));
  const nextLocked = !!nextWeek && !canOpenLesson(learner, getLesson(lessonClass, term, subject, nextWeek.slug)!.id);
  const crumbs = `${lessonClass} / ${termData.name} / ${subjectData.name} / ${lesson.week}`.toUpperCase();

  return (
    <LessonView
      lesson={visibleLesson}
      practiceAvailable={practiceAvailable}
      crumbs={crumbs}
      initialCompleted={record?.completed ?? false}
      initialNote={record?.notes ?? ""}
      loadFailed={loadFailed}
      initialView={view === "full" ? "full" : "quick"}
      next={nextWeek ? { href: nextLocked ? plansPage : lessonPath(termData, subjectData, nextWeek), label: nextLocked ? `${nextWeek.topic} (needs a plan)` : nextWeek.topic } : null}
      back={{ href: subjectPath(termData, subjectData), label: `${subjectData.name} scheme of work` }}
    />
  );
}
