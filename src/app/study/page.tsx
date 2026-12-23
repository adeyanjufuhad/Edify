import Link from "next/link";
import { ArrowRight, Monitor, Note } from "@/components/icons";
import Mascot from "@/components/mascot";
import NavTour from "@/components/nav-tour";
import { Sparkle, Star } from "@/components/doodles";
import { lessonIndex, lessonOpenTo, plural } from "@/data/catalog";
import { listAttempts, type AttemptSummary } from "@/lib/cbt";
import UnlockPanel from "@/components/unlock-panel";
import AttemptList from "./cbt/attempt-list";
import "./cbt/cbt.css";
import { requireAnyLearner } from "@/lib/session";
import { loadStudy, percent } from "@/lib/study";

export const metadata = { title: "Dashboard — Edify" };

function greeting() {
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: "Africa/Lagos" }).format(new Date()));
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}

export default async function DashboardPage() {
  const learner = await requireAnyLearner();
  const { trial, records, loadFailed, term, subjects, rows, upcoming, next, completedCount, ownClass, contentClass } = await loadStudy(learner);
  const notes = records.filter((record) => record.notes.trim() && lessonOpenTo(record.lessonId, learner.stream));
  const firstName = learner.name.split(" ")[0];
  const readyQuestions = rows.reduce((sum, row) => sum + (row.lesson?.questions.length ?? 0), 0);
  let attempts: AttemptSummary[] = [];
  try { attempts = await listAttempts(learner.id, 3); } catch {}

  return (
    <div className="page">
      <header className="page-head hello-head">
        <Mascot pose="wave" className="hello-mascot" />
        <div>
          <span className="kicker">{learner.classLevel} · {term.name}</span>
          <h1>{greeting()}, {firstName}! <Star className="hello-star" /></h1>
          <p>{!ownClass ? <>Lessons for {learner.classLevel} are being written. You can get a head start with the {contentClass} lessons that are ready.</> : trial ? (next ? <>Start with <strong>{next.week.topic}</strong> in {next.subject.name}. The first week of every subject is free.</> : "You’ve finished every free lesson. A plan opens all the other weeks.") : next ? <>Your next lesson is <strong>{next.week.topic}</strong> in {next.subject.name}.</> : "You’ve finished every lesson that’s ready. New lessons are on the way."}</p>
          <div className="hello-tour"><NavTour id={learner.id} name={firstName} autoOpen={!loadFailed && records.length === 0} /></div>
        </div>
        {ownClass && next && <Link href={next.href} className="pill-button">{trial ? "Open free lesson" : "Continue learning"} <ArrowRight /></Link>}
      </header>

      {loadFailed && <p role="alert" className="form-error">Your progress could not be loaded. Refresh the page to try again.</p>}

      {!ownClass ? (
        <section className="panel coming-class">
          <Mascot pose="read" className="coming-mascot" />
          <div>
            <span className="kicker">On the way</span>
            <h2>{learner.classLevel} lessons are coming soon.</h2>
            <p>We’re writing and checking lessons for {learner.classLevel} now. They’ll appear on this dashboard automatically. Until then, you can read the {contentClass} lessons that are ready; your notes and ticks are saved as usual.</p>
            <Link href="/study/subjects" className="pill-button">Browse ready lessons <ArrowRight /></Link>
          </div>
        </section>
      ) : <>
      <section className="stat-grid" aria-label="Your progress">
        <div className="stat-tile is-navy">
          <span>Lessons completed</span>
          <strong>{completedCount}<small> / {rows.length}</small></strong>
          <span className="meter" aria-hidden="true"><span style={{ transform: `scaleX(${rows.length ? completedCount / rows.length : 0})` }} /></span>
        </div>
        <div className="stat-tile"><span>Term progress</span><strong>{percent(completedCount, rows.length)}%</strong><small>of {term.name.toLowerCase()} lessons</small></div>
        <div className="stat-tile"><span>Notes written</span><strong>{notes.length}</strong><small>{notes.length ? "saved to your account" : "add one in any lesson"}</small></div>
        <div className="stat-tile"><span>Practice questions</span><strong>{readyQuestions}</strong><small>across {plural(rows.filter((row) => row.lesson).length, "ready lesson")}</small></div>
      </section>

      <div className="overview-grid">
        <div className="overview-col">
          {next && (
            <section className="next-card" aria-labelledby="next-title">
              <Sparkle className="next-sparkle" color="#fdf0d5" />
              <span className="next-meta">{trial ? "Free lesson" : "Up next"} · {next.subject.name} · {next.week.label}</span>
              <h2 id="next-title">{next.week.topic}</h2>
              <p>{next.lesson?.subtitle}</p>
              <div className="next-actions">
                <Link href={next.href} className="btn-navy">Start lesson <ArrowRight /></Link>
                <span>{next.lesson?.questions.length} practice questions</span>
              </div>
            </section>
          )}

          {trial && <UnlockPanel learnerId={learner.id} />}

          <section className="panel" aria-labelledby="subjects-title">
            <header className="panel-head"><h2 id="subjects-title">Your subjects</h2><Link href="/study/subjects" className="text-link small">All lessons <ArrowRight size={14} /></Link></header>
            <ul className="subject-list">
              {subjects.map(({ subject, weeks, completed, ready }) => (
                <li key={subject.slug}>
                  <span className="subject-symbol" aria-hidden="true">{subject.name[0]}</span>
                  <div className="subject-info">
                    <div className="subject-line"><strong>{subject.name}</strong><span>{percent(completed, weeks.length)}%</span></div>
                    <span className="meter" aria-hidden="true"><span style={{ transform: `scaleX(${weeks.length ? completed / weeks.length : 0})` }} /></span>
                    <small>{completed} of {plural(weeks.length, "lesson")} done · {ready} ready</small>
                  </div>
                </li>
              ))}
              <li className="subject-soon"><span className="subject-symbol" aria-hidden="true">+</span><div className="subject-info"><strong>More subjects</strong><small>Appear here as soon as their first lessons are ready.</small></div></li>
            </ul>
          </section>
        </div>

        <div className="overview-col">
          <section className="panel" aria-labelledby="upcoming-title">
            <header className="panel-head"><h2 id="upcoming-title">{trial ? "Free lessons" : "Coming up"}</h2></header>
            {upcoming.length ? (
              <ol className="upcoming-list">
                {upcoming.slice(0, trial ? undefined : 5).map((row) => (
                  <li key={row.href}><Link href={row.href}><span className="week-tag">{row.week.label.replace("Week", "Wk").replace("Weeks", "Wks")}</span><span className="upcoming-topic"><strong>{row.week.topic}</strong><small>{row.subject.name}</small></span><ArrowRight size={16} /></Link></li>
                ))}
              </ol>
            ) : <p className="empty">Nothing left to start. Revisit a lesson and retry its quiz.</p>}
          </section>

          <section className="panel" aria-labelledby="cbt-title">
            <header className="panel-head"><h2 id="cbt-title">CBT tests</h2><Link href="/study/cbt" className="text-link small">{attempts.length ? "All tests" : "Start one"} <ArrowRight size={14} /></Link></header>
            {attempts.length ? <AttemptList attempts={attempts} /> : (
              <div className="empty"><Monitor size={22} /><p>Practise like the real exam: timed questions on screen, one at a time, with your grade at the end.{trial && " Included in Gold."}</p><Link href="/study/cbt" className="pill-outline small">Take a CBT test</Link></div>
            )}
          </section>

          <section className="panel" aria-labelledby="notes-title">
            <header className="panel-head"><h2 id="notes-title">Recent notes</h2>{notes.length > 0 && <Link href="/study/notes" className="text-link small">All notes <ArrowRight size={14} /></Link>}</header>
            {notes.length ? (
              <ul className="note-previews">
                {notes.slice(0, 3).map((record) => {
                  const entry = lessonIndex.get(record.lessonId)!;
                  return <li key={record.lessonId}><Link href={entry.href}><small>{entry.subject.name} · {entry.week.label}</small><strong>{entry.week.topic}</strong><p>{record.notes}</p></Link></li>;
                })}
              </ul>
            ) : (
              <div className="empty"><Note size={22} /><p>Notes you write at the bottom of a lesson appear here, so you can revise them in one place.</p></div>
            )}
          </section>
        </div>
      </div>
      </>}
    </div>
  );
}
