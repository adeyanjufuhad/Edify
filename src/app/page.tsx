import { Fragment } from "react";
import Link from "next/link";
import Brand from "@/components/brand";
import { ArrowRight, Bolt, Check, Clock, Flag, Layers, Message, Monitor, Note, Pencil, Shield, Target, Trophy, Users } from "@/components/icons";
import { chatEnabled, challengesEnabled, presenceEnabled, voiceEnabled } from "@/lib/social/flags";
import { catalog, departmentNotes, listWords, notForLabel, plural, readySubjects, totals } from "@/data/catalog";
import { naira, plansForDisplay, type Plan } from "@/data/plans";
import { LESSON_CLASSES, type Subject } from "@/data/curriculum";
import Mascot from "@/components/mascot";
import HomeMenu from "@/components/home-menu";
import ScrollMotion from "@/components/scroll-motion";
import SiteFooter from "@/components/site-footer";
import { Arrow, Atom, Pencil as PencilDoodle, Sparkle, SpeechBubble, Star, Wave } from "@/components/doodles";
import "./home.css";
import "./home-motion.css";

const NAV = [
  { href: "#features", label: "Features" },
  { href: "#classmates", label: "Classmates", social: true },
  { href: "#how", label: "How it works" },
  { href: "#subjects", label: "Subjects" },
  { href: "#parents", label: "For parents" },
  { href: "#plans", label: "Plans" },
  { href: "#faq", label: "FAQ" },
];

// The landing page shows each subject as a short summary (what it covers and a few numbers),
// not its whole scheme of work. A subject without a line here gets a general one, so new subjects still show up.
const SUBJECT_PITCH: Record<string, string> = {
  chemistry: "From lab apparatus to electronic configuration, with the calculations and reactions examiners love to ask.",
  biology: "Living things, how life is organised, energy and nutrition, with the diagrams you’ll need to draw.",
  physics: "Quantities and units, measurement, motion and density, with every calculation worked step by step.",
  mathematics: "Number bases, indices, logarithms, sets and algebra, with every method shown line by line.",
  "further-mathematics": "Sets, surds, binary operations, functions and progressions, taken to the depth Further Maths exams expect.",
  economics: "Economic systems, firms, population and labour, then costs, revenue and markets, with schedules and graphs explained.",
  commerce: "Home and foreign trade, credit, insurance and consumer protection, with examples from Nigerian shops and markets.",
  "financial-accounting": "Cash books, ledgers, final accounts and partnerships, with every entry shown and every account balanced.",
  government: "Systems of government, constitutions and Nigeria’s political history, set out clearly with comparisons.",
  "literature-in-english": "Drama, poetry and prose: the story, the characters, the themes and the techniques to write about.",
  english: "Sounds, vocabulary, grammar, comprehension and essay writing, one clear lesson for each week of the scheme.",
};

const LESSON_PARTS = [
  { title: "Quick exam notes", text: "The must-know points for the week on one screen, with memory aids and “Watch out” boxes for common traps.", icon: Bolt },
  { title: "Full notes", text: "The whole topic explained in plain English, with worked examples and diagrams to draw.", icon: Layers },
  { title: "Exam traps & tips", text: "The slips that cost students marks, spotted and explained, plus quick exam tips.", icon: Flag },
  { title: "Exam-style practice", text: "Objective questions that mark themselves when you tap, and theory questions with model answers.", icon: Target },
  { title: "My notes", text: "A box at the end of every lesson for your own notes. They save to your account automatically.", icon: Note },
];

const STEPS = [
  { title: "A parent signs up", text: "Create a free family account with just an email address and a password." },
  { title: "Add each child", text: "Give every learner a first name, their class (SS1 to SS3) and their own 4-digit PIN. Up to six per family." },
  { title: "Study one week at a time", text: "Read the quick notes, practise the questions and tick the lesson off. Progress saves automatically." },
];

const PARENT_POINTS = [
  { title: "One account, every child", text: "Brothers and sisters each get their own profile, progress and notes on the same phone.", icon: Users },
  { title: "A PIN for each learner", text: "Each child opens their own space with a 4-digit PIN, so nobody ticks off someone else’s lessons.", icon: Shield },
  { title: "Progress you can see", text: "Every finished lesson is ticked off in each child’s own space, so you can see how far through the term they are.", icon: Check },
  { title: "Only what’s needed", text: "We store your email and each child’s first name, class, study progress and, if you give it, school. PINs are stored scrambled.", icon: Note },
];

const PLAYBOOK = [
  { title: "Read the question twice", text: "Underline what is actually asked. Many marks are lost answering a different question." },
  { title: "Never leave an objective blank", text: "Unless your paper takes marks away for wrong answers, a reasoned guess can only help." },
  { title: "Show every step", text: "In theory answers, method marks count. Write the formula, the substitution and the unit." },
  { title: "Watch the traps", text: "Each Edify lesson flags the common slips and tricky wording so they don’t catch you out." },
];

const SOCIAL_FAQ = { q: "Can my child talk to strangers on Edify?", a: "No. Children only ever see classmates in their own school and class, and only after a parent has switched it on. Parents choose whether their child can be seen by the class, show when they are online, chat or send voice notes, can read and delete every message, and can remove or block any classmate. Children can block or report anyone, and other families only ever see a first name and class." };

const readyClasses = listWords([...LESSON_CLASSES]);

const FAQS = [
  { q: "How much does Edify cost?", a: "Creating a family account is free, and so is the first week of every subject, practice questions included. Full access costs ₦1,000 for Bronze, ₦3,000 for Silver or ₦5,000 for Gold per learner for 105 days (3½ months). Pay through Paystack, with no automatic renewal. Valid partner-school referral codes still unlock sponsored Gold." },
  { q: "Which classes is Edify for?", a: `Edify currently focuses on senior secondary students in Nigeria: SS1, SS2 and SS3. ${readyClasses} lessons are available now, and more are added as they are written and checked.` },
  { q: "Which subjects are covered?", a: `Edify is built for every school subject. ${listWords(readySubjects)} ${readySubjects.length === 1 ? "is" : "are"} ready first, and more subjects are added one by one.${departmentNotes.length ? ` ${departmentNotes.join(" ")}` : ""}` },
  { q: "Does it follow the school syllabus?", a: "Yes. Topics follow the Nigerian scheme of work for each class, term by term and week by week, so what you read matches what was taught in class." },
  { q: "Who creates the account?", a: "A parent or guardian. They add each child as a learner, so one family account covers brothers and sisters." },
  { q: "Does it work on a phone?", a: "Yes. Edify is a website that works in any phone or computer browser. There’s nothing to install." },
  { q: "What if a PIN is forgotten?", a: "A parent can choose a new PIN on the Learners page with Change PIN on that child’s card. Their progress and notes stay." },
];

// Confetti around Edi in the closing banner: [left %, top %, width px, height px, colour, rotation deg, delay s].
const CONFETTI: [number, number, number, number, string, number, number][] = [
  // Every piece sits in the outer fifths, so none lands behind the centred heading, text or buttons. On phones the
  // whole layer moves up beside Edi instead (see .confetti in home.css).
  [14, 30, 14, 14, "#fdf0d5", 0, 0.1], [20, 62, 10, 22, "#ffffff", 28, 0.25], [4, 16, 12, 12, "#003049", 0, 0.4],
  [17, 88, 18, 8, "#fdf0d5", -24, 0.15], [96, 50, 10, 20, "#ffffff", -30, 0.3], [80, 84, 14, 14, "#003049", 0, 0.5],
  [81, 34, 18, 8, "#fdf0d5", 20, 0.2], [87, 64, 12, 12, "#ffffff", 0, 0.35], [8, 70, 16, 8, "#669bbc", 35, 0.45],
  [92, 22, 10, 10, "#fdf0d5", 0, 0.55], [19, 8, 12, 12, "#669bbc", 0, 0.6], [80, 8, 16, 8, "#ffffff", -18, 0.05],
];

const vars = (values: Record<string, string | number>) => values as React.CSSProperties;
// One landing card per subject, adding up every class and term that has lessons (“SS1 and SS2 · First and Second Term”).
type SubjectSummary = { subject: Subject; classes: string[]; terms: string[]; ready: number; questions: number; likely: number };
const subjectSummaries = Object.values(catalog.filter((entry) => entry.ready > 0).reduce<Record<string, SubjectSummary>>((all, { term, subject, weeks, ready }) => {
  const lessons = weeks.flatMap(({ lesson }) => (lesson ? [lesson] : []));
  const row = (all[subject.slug] ??= { subject, classes: [], terms: [], ready: 0, questions: 0, likely: 0 });
  if (!row.classes.includes(term.classLevel)) row.classes.push(term.classLevel);
  const termName = term.name.replace(" Term", "");
  if (!row.terms.includes(termName)) row.terms.push(termName);
  row.ready += ready;
  row.questions += lessons.reduce((sum, lesson) => sum + lesson.questions.length, 0);
  row.likely += lessons.reduce((sum, lesson) => sum + (lesson.quick?.likely.length ?? 0), 0);
  return all;
}, {}));
const readySubjectCount = subjectSummaries.length;

// Splits a heading into words that rise in one after another (the animation is in home-motion.css).
function Words({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.split(" ");
  return <>{words.map((word, index) => <Fragment key={`${word}-${index}`}><span className="hw" style={vars({ "--w": start + index })}>{word}</span>{index < words.length - 1 ? " " : null}</Fragment>)}</>;
}

// A flat medal for each plan: one, two or three stars on a palette-coloured disc.
function Medal({ plan, tier }: { plan: Plan; tier: number }) {
  const stars = [[50], [38, 62], [30, 50, 70]][tier];
  return (
    <svg className={`plan-medal medal-${plan.id}`} viewBox="0 0 100 112" aria-hidden="true">
      <path d="M30 4h18l8 30H38zM52 4h18l-8 30H44z" className="medal-ribbon" />
      <circle cx="50" cy="70" r="38" className="medal-disc" />
      <circle cx="50" cy="70" r="29" className="medal-ring" fill="none" strokeWidth="3" />
      {stars.map((x, index) => <g key={x} transform={`translate(${x - 9} 61)`}><path style={vars({ "--s": index })} d="M9 0l2.6 5.6 6.1.7-4.5 4.2 1.2 6L9 13.6 3.6 16.5l1.2-6L.3 6.3l6.1-.7z" className="medal-star" /></g>)}
    </svg>
  );
}

// The tablet illustration is split into groups so its pieces can drop in and drift (see .ha-* in home-motion.css).
function HeroArt() {
  return (
    <svg className="hero-svg" viewBox="0 0 520 460" role="img" aria-label="Illustration of an Edify lesson on a tablet, beside a stack of textbooks and a pencil">
      <circle className="ha-blob" cx="300" cy="230" r="190" fill="#669bbc" opacity=".22" />
      <g className="ha-badge">
        <rect x="360" y="40" width="96" height="96" rx="16" fill="#c1121f" />
        <path d="M392 88l14 14 26-30" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <g className="ha-tablet">
        <rect x="110" y="70" width="300" height="340" rx="26" fill="#003049" />
        <rect x="128" y="92" width="264" height="296" rx="12" fill="#fdf0d5" />
        <rect x="128" y="92" width="264" height="58" rx="12" fill="#fff" />
        <rect x="146" y="108" width="34" height="26" rx="6" fill="#c1121f" />
        <rect className="ha-line l1" x="192" y="110" width="120" height="9" rx="4.5" fill="#003049" />
        <rect className="ha-line l2" x="192" y="126" width="78" height="7" rx="3.5" fill="#669bbc" />
        <rect x="146" y="166" width="228" height="64" rx="10" fill="#fff" />
        <rect className="ha-line l3" x="160" y="180" width="128" height="8" rx="4" fill="#003049" />
        <rect className="ha-line l4" x="160" y="196" width="196" height="6" rx="3" fill="#669bbc" />
        <rect className="ha-line l5" x="160" y="208" width="160" height="6" rx="3" fill="#669bbc" />
        <rect x="146" y="242" width="108" height="40" rx="8" fill="#003049" />
        <rect x="160" y="257" width="18" height="10" rx="3" fill="#fff" />
        <rect x="184" y="258" width="56" height="8" rx="4" fill="#fff" opacity=".7" />
        <rect x="266" y="242" width="108" height="40" rx="8" fill="#fff" stroke="#669bbc" strokeOpacity=".5" />
        <rect x="146" y="292" width="108" height="40" rx="8" fill="#fff" stroke="#669bbc" strokeOpacity=".5" />
        <rect className="ha-pick" x="266" y="292" width="108" height="40" rx="8" fill="#fff" stroke="#c1121f" strokeWidth="2" />
        <rect x="146" y="346" width="228" height="10" rx="5" fill="#669bbc" opacity=".35" />
        <rect className="ha-bar" x="146" y="346" width="150" height="10" rx="5" fill="#c1121f" />
      </g>
      <rect className="ha-book b1" x="30" y="330" width="150" height="26" rx="5" fill="#780000" />
      <rect className="ha-book b2" x="44" y="304" width="132" height="26" rx="5" fill="#669bbc" />
      <g className="ha-book b3">
        <rect x="22" y="356" width="168" height="28" rx="5" fill="#003049" />
        <rect x="40" y="364" width="80" height="6" rx="3" fill="#fdf0d5" opacity=".6" />
      </g>
      <g className="ha-pencil">
        <g transform="rotate(-38 440 360)">
          <rect x="380" y="350" width="130" height="18" rx="3" fill="#c1121f" />
          <rect x="380" y="350" width="22" height="18" rx="3" fill="#669bbc" />
          <path d="M510 350l22 9-22 9z" fill="#003049" />
        </g>
      </g>
    </svg>
  );
}

export default function Home() {
  // The classmate features only appear on this page while the owner has them switched on (docs/challenges.md).
  const social = { on: challengesEnabled(), online: presenceEnabled(), chat: chatEnabled(), voice: voiceEnabled() };
  const nav = NAV.filter((item) => !("social" in item) || social.on);
  const faqs = social.on ? [...FAQS.slice(0, 3), SOCIAL_FAQ, ...FAQS.slice(3)] : FAQS;
  return <>
    <div className="top-sentinel" data-sentinel aria-hidden="true" />
    <ScrollMotion />
    <header className="home-header" data-header>
      <div className="shell home-header-inner">
        <Brand />
        <nav className="home-nav" aria-label="Main navigation" data-spy>{nav.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="home-header-actions"><Link href="/login" className="pill-outline small home-login">Log in</Link><Link href="/signup" className="pill-button small">Sign up</Link><HomeMenu items={nav.map(({ href, label }) => ({ href, label }))} /></div>
      </div>
    </header>

    <main id="main" className="home">
      <section className="hero">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <h1><Words text="Study smarter," />{" "}<span className="hl"><Words text="one week" start={2} /></span>{" "}<Words text="at a time." start={4} /></h1>
            <p className="hero-intro">Clear weekly notes, quick exam summaries and self-marking practice for senior secondary students. {readyClasses} lessons are ready today; SS3 lessons are coming later.</p>
            <div className="hero-actions">
              <Link href="/signup" className="pill-button">Create an account <ArrowRight /></Link>
              <a href="#how" className="pill-outline">See how it works</a>
            </div>
            <ul className="hero-facts">
              <li><Check size={16} /> Free lesson in every subject</li>
              <li><Check size={16} /> SS1 to SS3</li>
              <li><Check size={16} /> Works on any phone</li>
            </ul>
          </div>
          <div className="hero-art">
            <HeroArt />
            <Mascot pose="wave" className="hero-mascot" />
            <SpeechBubble className="hero-speech">Hi, I’m Edi! Let’s ace this term together.</SpeechBubble>
            <Star className="hero-star wiggle" />
            <Sparkle className="hero-sparkle" />
            <Atom className="hero-atom" />
          </div>
        </div>
      </section>

      <Wave fill="#003049" className="wave-into" />
      <section className="stat-band" aria-label="Edify in numbers">
        <div className="shell stat-band-inner" data-stagger>
          <div><strong><b className="num" data-count={totals.questions}>{totals.questions}</b>+</strong><span>practice questions with answers</span></div>
          <div><strong><b className="num" data-count={totals.readyTopics}>{totals.readyTopics}</b></strong><span>lessons ready to study</span></div>
          <div><strong><b className="num" data-count={totals.likelyQuestions}>{totals.likelyQuestions}</b></strong><span>likely exam questions, answered</span></div>
          <div><strong>SS1–SS3</strong><span>one account for every class</span></div>
        </div>
      </section>

      <section className="shell compare" aria-labelledby="compare-title">
        <div className="compare-copy" data-reveal="left">
          <span className="kicker">Why Edify</span>
          <h2 id="compare-title">Textbooks are long. <span className="hl">The exam is short.</span></h2>
          <p>Every class builds on the one before, from SS1 to SS3, and the topics you learn each week come back in your tests and exams. Edify turns each week of the scheme of work into something you can revise in one sitting.</p>
        </div>
        <div className="compare-table" data-reveal="right">
          <div className="compare-col is-before">
            <h3>Studying from the textbook alone</h3>
            <ul data-stagger="fast"><li>Dozens of pages for one topic</li><li>No way to check your answers</li><li>Errors in the book go unnoticed</li><li>Notes lost in exercise books</li></ul>
          </div>
          <div className="compare-col is-after">
            <h3>Studying with Edify</h3>
            <ul data-stagger="fast"><li>One-screen quick notes per week</li><li>Questions that mark themselves</li><li>Book mistakes flagged and fixed</li><li>Notes saved to your account</li></ul>
          </div>
        </div>
      </section>

      <section className="shell features" id="features" aria-labelledby="features-title">
        <div className="section-head doodled" data-reveal><Star className="head-doodle left" color="#669bbc" /><Sparkle className="head-doodle right" color="#c1121f" /><span className="kicker">Features</span><h2 id="features-title">Everything you need for the term, <span className="hl">in one place.</span></h2></div>
        <div className="bento" data-stagger>
          <article className="tile tile-wide">
            <div className="tile-icon"><Bolt size={20} /></div>
            <h3>Quick exam notes</h3>
            <p>Every lesson opens with the must-know points for the week, so you can revise a whole topic in about ten minutes.</p>
            <div className="tile-demo notes-demo">
              <strong>The three rules for filling orbitals</strong>
              <ul><li><b>Aufbau</b> lowest energy orbital first</li><li><b>Pauli</b> two electrons per orbital, opposite spins</li><li><b>Hund</b> fill singly, then pair</li></ul>
            </div>
          </article>
          <article className="tile tile-red">
            <div className="tile-icon"><Target size={20} /></div>
            <h3>Practice that marks itself</h3>
            <p>Tap an option and see straight away if you’re right, with the answer explained.</p>
            <div className="tile-demo quiz-demo"><span className="ok">B · Hund’s rule</span><span>Correct</span></div>
          </article>
          <article className="tile tile-navy">
            <div className="tile-icon"><Flag size={20} /></div>
            <h3>Exam traps</h3>
            <p>The mistakes that cost marks, spotted and explained, plus quick exam tips.</p>
          </article>
          <article className="tile">
            <div className="tile-icon"><Pencil size={20} /></div>
            <h3>A real exam grade</h3>
            <p>Finish a quiz and get graded A1–F9, then retry only the ones you missed.</p>
            <div className="tile-demo grade-demo"><strong>B2</strong><span>29 of 40 · 72%</span></div>
          </article>
          <article className="tile tile-slate">
            <div className="tile-icon"><Note size={20} /></div>
            <h3>Your own notes</h3>
            <p>Write notes in any lesson and find them all on one revision page.</p>
          </article>
          <article className="tile">
            <div className="tile-icon"><Users size={20} /></div>
            <h3>Family accounts</h3>
            <p>One parent account for every child, each with their own PIN, progress and notes.</p>
          </article>
          <article className="tile tile-navy">
            <div className="tile-icon"><Clock size={20} /></div>
            <h3>Pick up where you stopped</h3>
            <p>Your dashboard shows the next lesson, what’s coming up and how far through the term you are.</p>
            <div className="tile-demo progress-demo"><span /></div>
          </article>
          <article className="tile">
            <div className="tile-icon"><Monitor size={20} /></div>
            <h3>Timed CBT tests</h3>
            <p>Practise on screen like the real exam: one question at a time, a countdown, then every answer explained.</p>
            <div className="tile-demo timer-demo" aria-hidden="true"><Clock size={16} /><strong>18:42</strong><span>Question 7 of 40</span></div>
          </article>
        </div>
      </section>

      {social.on && <Classmates online={social.online} chat={social.chat} voice={social.voice} />}

      <section className="lesson-anatomy" aria-labelledby="anatomy-title">
        <div className="shell anatomy-inner">
          <div>
            <div className="section-head left" data-reveal><span className="kicker">Inside every lesson</span><h2 id="anatomy-title">Five parts, <span className="hl">one week’s topic.</span></h2></div>
            <ol className="anatomy-list" data-stagger>
              {LESSON_PARTS.map(({ title, text, icon: Icon }, index) => (
                <li key={title}><span className="anatomy-num">{index + 1}</span><div><h3><Icon size={17} /> {title}</h3><p>{text}</p></div></li>
              ))}
            </ol>
          </div>
          <div className="anatomy-demo" aria-hidden="true">
            <Mascot pose="read" className="anatomy-mascot" />
            <div className="demo-stack" data-stagger>
              <div className="demo-head"><span>Chemistry · Week 12</span><strong>Electronic configuration</strong><div className="demo-toggle"><b>Quick notes</b><i>Full notes</i></div></div>
              <div className="demo-block"><strong>1. Sub-shells and orbitals</strong><span /><span /><span className="short" /></div>
              <div className="demo-block watch"><strong>Watch out</strong><span /><span className="short" /></div>
              <div className="demo-question"><strong>Q09 · Objective</strong><div><i className="ok">A · 1s² 2s² 2p³</i><i>B · 1s² 2s² 2p⁵</i></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="shell how" id="how" aria-labelledby="how-title">
        <div className="section-head doodled" data-reveal><PencilDoodle className="head-doodle pencil" /><span className="kicker">How it works</span><h2 id="how-title">Set up in <span className="hl">two minutes.</span></h2></div>
        <ol className="how-steps" data-stagger>
          {STEPS.map((step, index) => <li key={step.title}><span className="how-num">{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p>{index < STEPS.length - 1 && <Arrow className="how-arrow" />}</li>)}
        </ol>
        <div className="center-cta" data-reveal><Link href="/signup" className="pill-button">Create an account <ArrowRight /></Link></div>
      </section>

      <section className="shell subjects" id="subjects" aria-labelledby="subjects-title">
        <div className="section-head" data-reveal><span className="kicker">Subjects</span><h2 id="subjects-title">Follow the term, <span className="hl">week by week.</span></h2><p>Arranged the way you learn it at school: class, term, subject, then week.</p></div>
        <div className="subject-cards" data-stagger>
          {subjectSummaries.map(({ subject, classes, terms, ready, questions, likely }) => {
            const note = notForLabel(subject);
            return (
              <article className="subject-card" key={subject.slug}>
                <header><span className="subject-symbol" aria-hidden="true">{subject.name[0]}</span><div><small>{listWords(classes)} · {listWords(terms)} Term{note ? ` · ${note}` : ""}</small><h3>{subject.name}</h3></div></header>
                <p className="subject-pitch">{SUBJECT_PITCH[subject.slug] ?? `${plural(ready, "weekly lesson")} with quick notes, full notes and practice that marks itself.`}</p>
                <dl className="subject-stats">
                  <div><dt>weekly lessons</dt><dd>{ready}</dd></div>
                  <div><dt>practice questions</dt><dd>{questions}</dd></div>
                  {likely > 0 && <div><dt>likely exam questions</dt><dd>{likely}</dd></div>}
                </dl>
                <Link href="/signup" className="subject-start">Start {subject.name} <ArrowRight size={16} /></Link>
              </article>
            );
          })}
          {/* Spans the columns left empty after the last subject (4 across on laptops, 2 on tablets), or a whole row. */}
          <article className="subject-card more" style={vars({ "--rest4": 4 - (readySubjectCount % 4 || 4) || 4, "--rest2": 2 - (readySubjectCount % 2 || 2) || 2 })}>
            <span className="more-mark" aria-hidden="true">+</span>
            <h3>More classes and subjects are on the way</h3>
            <p>Each subject appears here as soon as its first lessons are written and checked. SS3 lessons are coming later.</p>
            <Link href="/signup" className="pill-outline small">Create an account</Link>
          </article>
        </div>
      </section>

      <Wave fill="#003049" className="wave-into" />
      <section className="parents" id="parents" aria-labelledby="parents-title">
        <div className="shell parents-inner">
          <div className="parents-copy" data-reveal="left">
            <span className="kicker">For parents &amp; guardians</span>
            <h2 id="parents-title">Built for the whole family.</h2>
            <p>You create the account and add your children. They study; you can see how far each one has got.</p>
            <Link href="/signup" className="pill-button">Create a family account <ArrowRight /></Link>
          </div>
          <ul className="parents-grid" data-stagger>
            {PARENT_POINTS.map(({ title, text, icon: Icon }) => <li key={title}><span className="parent-icon"><Icon size={20} /></span><h3>{title}</h3><p>{text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="shell playbook" aria-labelledby="playbook-title">
        <div className="section-head left" data-reveal><span className="kicker">Exam-hall playbook</span><h2 id="playbook-title">Know the topic. <span className="hl">Then know the exam.</span></h2></div>
        <ol className="playbook-list" data-stagger>{PLAYBOOK.map((tip, index) => <li key={tip.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{tip.title}</h3><p>{tip.text}</p></li>)}</ol>
      </section>

      <section className="plans" id="plans" aria-labelledby="plans-title">
        <div className="shell plans-inner">
          <div className="plans-intro" data-reveal="left">
            <span className="kicker">Plans</span>
            <h2 id="plans-title">One plan per child, <span className="hl">for 105 days.</span></h2>
            <p>The first week of every subject is free, so your child can try it before you pay. Brothers and sisters can be on different plans.</p>
            <div className="beta-stamp">
              <Mascot pose="cheer" className="beta-mascot" />
              <div><strong>Pay securely with Paystack</strong><p>One payment covers 105 days (3½ months). No automatic renewal. Choose a plan for each learner.</p></div>
            </div>
            <Link href="/billing" className="pill-button">Choose a plan <ArrowRight /></Link>
          </div>
          <ol className="plan-steps" data-stagger="stairs">
            {plansForDisplay(social.on).map((plan, index) => (
              <li key={plan.id} className={`plan plan-${plan.id}`}>
                {plan.popular && <span className="plan-sticker">Most popular</span>}
                <Medal plan={plan} tier={index} />
                <div className="plan-body">
                  <h3>{plan.name}</h3>
                  <p>{plan.tagline}</p>
                  <ul>{plan.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
                </div>
                <p className="plan-price"><strong data-count={plan.price} data-prefix="₦">{naira(plan.price)}</strong><small>per child, for 105 days</small></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell faq" id="faq" aria-labelledby="faq-title">
        <div className="faq-intro" data-reveal="left"><span className="kicker">Questions</span><h2 id="faq-title">Things parents often ask.</h2><p>Create a family account, add your learners, then choose the right plan for each one.</p></div>
        <div className="faq-list" data-stagger="fast">{faqs.map((item, index) => <details key={item.q} name="faq" open={index === 0}><summary>{item.q}<span className="faq-mark" aria-hidden="true" /></summary><p>{item.a}</p></details>)}</div>
      </section>

      <Wave fill="#c1121f" className="wave-into" />
      <section className="final-cta">
        <div className="shell final-inner" data-reveal="none">
          <div className="confetti" aria-hidden="true">
            {CONFETTI.map(([left, top, width, height, color, rotate, delay], index) => <i key={index} style={vars({ left: `${left}%`, top: `${top}%`, width, height, background: color, "--rot": `${rotate}deg`, "--delay": `${delay}s` })} />)}
          </div>
          <Mascot pose="cheer" className="final-mascot mascot-badge float" />
          <h2>Your A1 starts this week.</h2>
          <p>Create a family account and try the first week of any subject free.</p>
          <div className="final-actions"><Link href="/signup" className="btn-light">Create an account <ArrowRight /></Link><Link href="/profiles" className="btn-line">Log in</Link></div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </>;
}

// "Learn with your classmates": challenges, the leaderboard and, when switched on, online status and chats. Only shown
// while the owner has the classmate features on. The pictures are drawn in HTML and hidden from screen readers.
function Classmates({ online, chat, voice }: { online: boolean; chat: boolean; voice: boolean }) {
  const extras = [
    online && (
      <article className="tile" key="online">
        <div className="tile-icon"><Users size={20} /></div>
        <h3>See who’s online in your class</h3>
        <p>Classmates in your school and class show up with an “Online now” mark, so you can challenge them straight away.</p>
        <div className="tile-demo online-demo" aria-hidden="true"><span><b>T</b><i /></span><span><b>C</b><i /></span><span><b>D</b></span><em>2 online now</em></div>
      </article>
    ),
    chat && (
      <article className="tile tile-slate" key="chat">
        <div className="tile-icon"><Message size={20} /></div>
        <h3>Chat with classmates</h3>
        <p>Message the classmates you study with{voice ? " and send short voice notes" : ""}. Parents can read every chat.</p>
        <div className="tile-demo chat-demo" aria-hidden="true"><span>Did you finish Week 3?</span><span className="mine">Yes! Challenge me now</span></div>
      </article>
    ),
    (
      <article className="tile tile-navy" key="safe">
        <div className="tile-icon"><Shield size={20} /></div>
        <h3>Parents stay in control</h3>
        <p>Every classmate feature is off until a parent switches it on. No strangers: only children in the same school and class, and they can block or report anyone.</p>
      </article>
    ),
  ].filter(Boolean);
  return (
    <section className="shell features together" id="classmates" aria-labelledby="classmates-title">
      <div className="section-head doodled" data-reveal><Star className="head-doodle left" color="#c1121f" /><Sparkle className="head-doodle right" color="#669bbc" /><span className="kicker">Learn with your classmates</span><h2 id="classmates-title">Revise together. <span className="hl">Win together.</span></h2><p>Challenge a classmate on any subject and term, or just the weeks you have both studied.</p></div>
      <div className={`bento extras-${extras.length}`} data-stagger>
        <article className="tile tile-wide tile-red">
          <div className="tile-icon"><Target size={20} /></div>
          <h3>Classmate challenges</h3>
          <p>You and a classmate answer the same exam-style questions, each in your own time. The higher score wins, and a tie goes to the faster finish.</p>
          <div className="tile-demo versus-demo" aria-hidden="true"><span><b>You</b><strong>7</strong></span><i>vs</i><span><b>Taiwo</b><strong>5</strong></span><em>You won</em></div>
        </article>
        <article className="tile">
          <div className="tile-icon"><Trophy size={20} /></div>
          <h3>Class leaderboard</h3>
          <p>See who has won the most challenges among the classmates you are linked with.</p>
          <ol className="tile-demo board-demo" aria-hidden="true"><li><b>1</b>Kehinde<span>5 wins</span></li><li><b>2</b>Taiwo<span>4 wins</span></li><li><b>3</b>Chiamaka<span>2 wins</span></li></ol>
        </article>
        {extras}
      </div>
    </section>
  );
}
