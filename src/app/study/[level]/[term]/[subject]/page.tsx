import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Lock } from "@/components/icons";
import { catalog, plural } from "@/data/catalog";
import { classFromPath, classOpenTo, contentClassFor } from "@/data/curriculum";
import UnlockPanel from "@/components/unlock-panel";
import { requireAnyLearner } from "@/lib/session";
import { loadStudy, percent } from "@/lib/study";

type Params = { level: string; term: string; subject: string };

const findSubject = ({ level, term, subject }: Params) => catalog.find((entry) => entry.term.classLevel === classFromPath(level) && entry.term.slug === term && entry.subject.slug === subject);

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const entry = findSubject(await params);
  return { title: entry ? `${entry.subject.name} scheme of work — Edify` : "Edify" };
}

// A subject's scheme of work: its week-by-week plan, with the learner's progress, linking to each lesson.
export default async function SchemeOfWorkPage({ params }: { params: Promise<Params> }) {
  const { level, term: termSlug, subject: subjectSlug } = await params;
  const lessonClass = classFromPath(level);
  if (!lessonClass || !findSubject({ level, term: termSlug, subject: subjectSlug })) notFound();
  const learner = await requireAnyLearner();
  if (!classOpenTo(lessonClass, learner.classLevel)) notFound();
  const { trial, loadFailed, term, subjects, ownClass, contentClass } = await loadStudy(learner, termSlug, lessonClass);
  const entry = subjects.find((row) => row.term.slug === termSlug && row.subject.slug === subjectSlug);
  if (!entry) notFound();

  const { subject, weeks, completed, ready } = entry;
  const upNext = weeks.find((row) => row.open && !row.completed);

  return (
    <div className="page">
      <Link href="/study/subjects" className="back-link"><ArrowLeft size={15} /> All subjects</Link>
      <header className="page-head">
        <div>
          <span className="kicker">{contentClass} · {term.name} · Scheme of work</span>
          <h1>{subject.name}</h1>
          <p>{ownClass ? `The week-by-week plan for ${term.name.toLowerCase()} ${subject.name}. Work through it in order, and finished lessons stay open for revision.` : contentClassFor(learner.classLevel) === learner.classLevel ? `The ${contentClass} plan for ${term.name.toLowerCase()} ${subject.name}, open for revision.` : `${learner.classLevel} lessons are on the way. Until then you can use this ${contentClass} ${subject.name} plan.`}</p>
        </div>
        {upNext && <Link href={upNext.href} className="pill-button">{trial ? "Open free lesson" : completed ? "Continue" : "Start"}: {upNext.week.label} <ArrowRight /></Link>}
      </header>

      {loadFailed && <p role="alert" className="form-error">Your progress could not be loaded. Refresh the page to try again.</p>}

      {trial && <UnlockPanel learnerId={learner.id} />}

      <section className="panel path-card" aria-labelledby="scheme-title">
        <header className="path-head">
          <span className="subject-symbol" aria-hidden="true">{subject.name[0]}</span>
          <div className="path-title"><h2 id="scheme-title">Week by week</h2><span>{completed} of {plural(weeks.length, "lesson")} done · {percent(completed, weeks.length)}% · {ready} ready</span></div>
          <span className="meter" aria-hidden="true"><span style={{ transform: `scaleX(${weeks.length ? completed / weeks.length : 0})` }} /></span>
        </header>
        <ol className="path">
          {weeks.map(({ week, lesson, completed: isDone, open, href }) => {
            const locked = !!lesson && !open;
            const isNext = upNext?.week.slug === week.slug;
            const state = isDone ? "done" : isNext ? "next" : locked ? "locked" : lesson ? "ready" : "soon";
            const body = <>
              <span className="path-node" aria-hidden="true">{isDone ? <Check size={13} /> : null}</span>
              <span className="path-week">{week.label}</span>
              <span className="path-topic">{week.topic}</span>
              <span className="path-action">{locked ? <><Lock size={14} /> Locked</> : <>{isDone ? "Review" : isNext ? (trial ? "Free" : "Up next") : lesson ? "Start" : "Coming soon"}{lesson && <ArrowRight size={14} />}</>}</span>
            </>;
            return <li key={week.slug} className={`path-step is-${state}`}>{lesson ? <Link href={locked ? `/billing?learner=${learner.id}` : href} aria-label={locked ? `${week.label}: ${week.topic}. Locked, see plans` : `${isDone ? "Review" : "Start"} ${week.label}: ${week.topic}`}>{body}</Link> : <div>{body}</div>}</li>;
          })}
        </ol>
      </section>
    </div>
  );
}
