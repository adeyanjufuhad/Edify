"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import type { Lesson } from "@/data/lessons/types";
import { ArrowLeft, ArrowRight, Bolt, Check } from "@/components/icons";
import Mascot from "@/components/mascot";
import { examGrade } from "@/lib/grades";

type Props = {
  practiceAvailable: boolean;
  lesson: Lesson;
  crumbs: string;
  initialCompleted: boolean;
  initialNote: string;
  loadFailed: boolean;
  initialView: "quick" | "full";
  next: { href: string; label: string } | null;
  // Where "back" goes: the subject's scheme of work, or the subject list when not given.
  back?: { href: string; label: string };
};

const LETTERS = ["A", "B", "C", "D", "E"];
const AUTOSAVE_DELAY_MS = 1500;

export default function LessonView({ lesson, crumbs, initialCompleted, initialNote, loadFailed, initialView, next, back, practiceAvailable }: Props) {
  const [complete, setComplete] = useState(initialCompleted);
  const [note, setNote] = useState(initialNote);
  const [saveStatus, setSaveStatus] = useState(loadFailed ? "Your saved notes could not be loaded, so saving is paused. Refresh the page to try again." : "");
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [shownTheory, setShownTheory] = useState<Set<number>>(new Set());
  const [view, setView] = useState<"quick" | "full">(lesson.quick && initialView !== "full" ? "quick" : "full");
  const [shownQuick, setShownQuick] = useState<Set<number>>(new Set());

  const completeRef = useRef(initialCompleted);
  const noteRef = useRef(initialNote);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const dirty = useRef(false);
  const flushRef = useRef<() => void>(() => {});

  const objective = lesson.questions.filter((q) => q.kind === "Objective" && q.options);
  const theory = lesson.questions.filter((q) => q.kind === "Theory");
  const answered = objective.filter((q) => picks[q.number]).length;
  const score = objective.filter((q) => picks[q.number] === q.answer).length;
  const quick = lesson.quick;
  const showQuick = view === "quick" && !!quick;
  const allTheoryShown = theory.every((q) => shownTheory.has(q.number));
  const finished = objective.length > 0 && answered === objective.length;
  const percent = objective.length ? Math.round((score / objective.length) * 100) : 0;
  const result = examGrade(percent);
  const lastObjective = objective[objective.length - 1]?.number;
  const [activeId, setActiveId] = useState("");

  // Highlight the section the learner is reading in the side list.
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".lesson-content .lesson-section[id]");
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActiveId(visible.target.id);
    }, { rootMargin: "-96px 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [showQuick]);

  const toc: [string, string][] = [
    ...(showQuick
      ? [["quick", "Must-know notes"], ["likely", "Likely questions"], ["hidden-facts", "Exam tips"]] as [string, string][]
      : [["objectives", "Learning objectives"], ["notes", "Full notes"], ["hidden-facts", "Exam tips"], ["summary", "Key summary"]] as [string, string][]),
    ["practice", practiceAvailable ? `${lesson.questions.length} practice questions` : "Unlock practice"],
    ["my-notes", "My notes"],
  ];

  function request(nextComplete: boolean, text: string, keepalive = false) {
    return fetch("/api/progress", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      keepalive,
      body: JSON.stringify({ lessonId: lesson.id, completed: nextComplete, notes: text }),
    });
  }

  async function persist(nextComplete: boolean, text: string) {
    clearTimeout(timer.current);
    setSaveStatus("Saving…");
    try {
      const response = await request(nextComplete, text);
      if (!response.ok) throw new Error();
      if (noteRef.current === text) dirty.current = false;
      completeRef.current = nextComplete;
      setComplete(nextComplete);
      setSaveStatus("Saved to your account.");
    } catch {
      setSaveStatus("Could not save. Check your connection and try again.");
    }
  }

  function onNoteChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const text = event.target.value;
    noteRef.current = text;
    dirty.current = true;
    setNote(text);
    setSaveStatus("Unsaved changes…");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => persist(completeRef.current, noteRef.current), AUTOSAVE_DELAY_MS);
  }

  // If the learner leaves the page or closes the tab with an unsaved note, send it first.
  useEffect(() => {
    flushRef.current = () => {
      clearTimeout(timer.current);
      if (!dirty.current) return;
      dirty.current = false;
      request(completeRef.current, noteRef.current, true).catch(() => {});
    };
  });
  useEffect(() => {
    const onPageHide = () => flushRef.current();
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
      flushRef.current();
    };
  }, []);

  // Keep the chosen view in the URL so a refresh or shared link opens the same view.
  function chooseView(nextView: "quick" | "full") {
    setView(nextView);
    const url = new URL(window.location.href);
    if (nextView === "full") url.searchParams.set("view", "full");
    else url.searchParams.delete("view");
    window.history.replaceState(window.history.state, "", url);
  }

  function toggleTheory(number: number) {
    setShownTheory((current) => {
      const copy = new Set(current);
      if (!copy.delete(number)) copy.add(number);
      return copy;
    });
  }

  return (
    <div className="page lesson-shell">
      <div className="read-progress" aria-hidden="true" />
      <Link href={back?.href ?? "/study/subjects"} className="back-link"><ArrowLeft size={15} /> {back?.label ?? "All lessons"}</Link>
      <div className="lesson-head">
        <span className="kicker">{crumbs}</span>
        <h1>{lesson.title}<span className="dot">.</span></h1>
        <p>{lesson.subtitle}</p>
        <div className="lesson-head-actions">
          {quick && <div className="view-toggle" role="group" aria-label="Choose how much to read"><button type="button" aria-pressed={showQuick} className={showQuick ? "active" : ""} onClick={() => chooseView("quick")}><Bolt size={14} /> Quick exam notes</button><button type="button" aria-pressed={!showQuick} className={!showQuick ? "active" : ""} onClick={() => chooseView("full")}>Full notes</button></div>}
          <a href="#practice" className="text-link">Jump to practice <ArrowRight size={14} /></a>
        </div>
      </div>
      <div className="lesson-columns">
        <nav className="lesson-toc" aria-label="In this lesson">
          <strong>IN THIS LESSON</strong>
          {toc.map(([id, label]) => <a key={id} href={`#${id}`} className={activeId === id ? "active" : ""} aria-current={activeId === id ? "location" : undefined}>{label}</a>)}
        </nav>
        <div className="lesson-content">
          {showQuick && quick && (
            <>
              <section id="quick" className="lesson-section">
                <span className="kicker">01 / LEARN THIS FIRST</span><h2>Quick exam notes</h2>
                <p className="quick-intro">{quick.intro}</p>
                {quick.blocks.map((block) => (
                  <article className="quick-block" key={block.heading}>
                    <h3>{block.heading}</h3>
                    <ul>{block.points.map((point) => <li key={point}>{point}</li>)}</ul>
                    {block.memory && <p className="memory-aid"><b>Memory aid</b>{block.memory}</p>}
                    {block.warning && <p className="watch-out"><b>Watch out</b>{block.warning}</p>}
                  </article>
                ))}
              </section>
              <section id="likely" className="lesson-section">
                <span className="kicker">02 / COVER THE ANSWER, THEN CHECK</span><h2>Likely exam questions</h2>
                {!practiceAvailable && <p>Exam-style questions and answers are included in Silver and Gold. <Link href="/billing" className="text-link">View plans</Link></p>}
                <div className="likely-list">{quick.likely.map((item, index) => (
                  <div className="likely-item" key={item.question}>
                    <p><b>{index + 1}.</b> {item.question}</p>
                    <button type="button" className="text-button" aria-expanded={shownQuick.has(index)} onClick={() => setShownQuick((current) => { const copy = new Set(current); if (!copy.delete(index)) copy.add(index); return copy; })}>{shownQuick.has(index) ? "Hide answer" : "Show answer"}</button>
                    {shownQuick.has(index) && <div className="answer"><p>{item.answer}</p></div>}
                  </div>
                ))}</div>
              </section>
            </>
          )}

          {!showQuick && (<>
          <section id="objectives" className="lesson-section">
            <span className="kicker">01 / WHAT YOU&apos;LL LEARN</span><h2>Learning objectives</h2>
            <ul className="check-list">{lesson.objectives.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>

          <section id="notes" className="lesson-section">
            <span className="kicker">02 / THE FULL LESSON</span><h2>Let&apos;s understand it</h2>
            {lesson.sections.map((section) => (
              <article className="note-section" key={section.heading}>
                <h3>{section.heading}</h3>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
                {section.table && (
                  <div className="note-table" role="region" aria-label={section.table.caption} tabIndex={0}>
                    <table>
                      <caption>{section.table.caption}</caption>
                      <thead><tr>{section.table.head.map((cell, index) => <th key={index} scope="col">{cell}</th>)}</tr></thead>
                      <tbody>{section.table.rows.map((row, index) => <tr key={index}>{row.map((cell, column) => <td key={column} className={/^[(−]?₦?[\d,.]+\)?%?$/.test(cell) ? "num" : undefined}>{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                )}
                {section.diagram && <div className="diagram-description"><strong>Diagram to draw</strong><p>{section.diagram}</p></div>}
              </article>
            ))}
          </section>

          </>)}

          <section id="hidden-facts" className="lesson-section">
            <span className="kicker">03 / EXAM SMARTS</span><h2>Exam traps &amp; tips</h2>
            <ol className="tips-list">{lesson.hiddenFacts.map((tip) => <li key={tip}>{tip}</li>)}</ol>
          </section>

          {!showQuick && (
            <section id="summary" className="lesson-section summary-box">
              <span className="kicker">04 / KEEP THIS IN MIND</span><h2>One-minute recap</h2><p>{lesson.summary}</p>
            </section>
          )}

          <section id="practice" className="lesson-section">
            {!practiceAvailable ? <><h2>Unlock exam-style practice</h2><p>Ask your parent to choose Silver or Gold for practice questions and model answers.</p><Link href="/billing" className="pill-button small">View plans</Link></> : <>
            <span className="kicker">05 / TEST YOURSELF</span><h2>{lesson.questions.length} exam-style questions</h2>
            <p className="practice-intro">Tap an option to check your answer straight away. For the theory questions, write your own answer first, then reveal the model answer.</p>
            <div className="quiz-score" role="status" aria-live="polite">
              <strong>{score} / {objective.length}</strong><span>objective score · {answered} of {objective.length} answered</span>
              {answered > 0 && <button type="button" className="text-button" onClick={() => setPicks({})}>Reset quiz</button>}
              <span className="quiz-meter" aria-hidden="true"><span style={{ transform: `scaleX(${objective.length ? answered / objective.length : 0})` }} /></span>
            </div>
            <div className="questions">
              {lesson.questions.map((q) => {
                const picked = picks[q.number];
                const isTheory = q.kind === "Theory";
                const revealed = isTheory ? shownTheory.has(q.number) : !!picked;
                return [
                  <article className="question-card" key={q.number}>
                    <div className="question-meta"><span>{String(q.number).padStart(2, "0")}</span><span>{q.kind}</span></div>
                    <h3>{q.prompt}</h3>
                    {q.options && (
                      <div className="option-list" role="group" aria-label={`Options for question ${q.number}`}>
                        {q.options.map((option, index) => {
                          const letter = LETTERS[index];
                          const state = !picked ? "" : letter === q.answer ? "is-correct" : letter === picked ? "is-wrong" : "";
                          return (
                            <button type="button" key={option} className={`option-btn ${state}`} disabled={!!picked} onClick={() => setPicks((current) => ({ ...current, [q.number]: letter }))}>
                              <b>{letter}</b><span>{option}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                    {isTheory && <button type="button" className="text-button" aria-expanded={revealed} onClick={() => toggleTheory(q.number)}>{revealed ? "Hide model answer" : "Show model answer"}</button>}
                    {revealed && (
                      <div className="answer">
                        <strong>{isTheory ? "Model answer" : picked === q.answer ? `Correct — ${q.answer}` : `Not quite — the answer is ${q.answer}`}</strong>
                        {isTheory ? <p>{q.answer}</p> : q.explanation && <p>{q.explanation}</p>}
                      </div>
                    )}
                  </article>,
                  q.number === lastObjective && finished && (
                    <div className="quiz-result" key="result" role="status">
                      <div className="result-art"><Mascot pose={result.great ? "cheer" : "think"} className="result-mascot" /><div className="grade-badge" data-grade={result.grade[0]}><strong>{result.grade}</strong><span>{percent}%</span></div></div>
                      <div>
                        <span className="kicker">OBJECTIVE RESULT</span>
                        <h3>You scored {score} out of {objective.length}.</h3>
                        <p>{result.advice}</p>
                        <div className="quiz-result-actions">
                          {score < objective.length && <button type="button" className="pill-button small" onClick={() => setPicks((current) => Object.fromEntries(objective.filter((q) => current[q.number] === q.answer).map((q) => [q.number, q.answer])))}>Retry the {objective.length - score} I missed</button>}
                          <button type="button" className="pill-outline small" onClick={() => setPicks({})}>Start again</button>
                        </div>
                      </div>
                    </div>
                  ),
                ];
              })}
            </div>
            {theory.length > 0 && (
              <button type="button" className="answer-toggle" onClick={() => setShownTheory(allTheoryShown ? new Set() : new Set(theory.map((q) => q.number)))}>
                {allTheoryShown ? "Hide all theory answers" : "Show all theory answers"}
              </button>
            )}
            </>}
          </section>

          <section id="my-notes" className="lesson-section">
            <span className="kicker">06 / YOUR SPACE</span><h2>My notes</h2>
            <p>Write down a question, example, or idea you want to remember. Notes save automatically to your private account, so they are on your other devices too.</p>
            {/* Saving sends the note and the tick together, so while the saved ones are unknown nothing may be saved:
                an empty box would overwrite the learner's real note. */}
            <textarea aria-label="My lesson notes" name="notes" autoComplete="off" maxLength={10000} value={note} onChange={onNoteChange} disabled={loadFailed} placeholder="e.g. A question for my teacher, or a trick to remember…" />
            <div className="note-actions">
              <button type="button" className="answer-toggle" disabled={loadFailed} onClick={() => persist(completeRef.current, noteRef.current)}>Save now</button>
              <button type="button" className={`complete-button ${complete ? "completed" : ""}`} disabled={loadFailed} onClick={() => persist(!complete, noteRef.current)}>{complete ? <><Check size={15} /> Lesson completed</> : "Mark lesson complete"}</button>
            </div>
            <p role="status" className="save-status">{saveStatus}</p>
          </section>

          {next && <Link href={next.href} className="continue-card next-lesson"><span>UP NEXT</span><strong>{next.label}</strong><b aria-hidden="true"><ArrowRight size={20} /></b></Link>}
          <p className="source-note">{lesson.source}</p>
        </div>
      </div>
    </div>
  );
}
