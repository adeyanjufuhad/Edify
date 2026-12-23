---
version: alpha
name: Edify
description: A flat, playful study space for senior secondary school students in Nigeria (SS1 to SS3). Solid colour blocks in navy, steel blue, cream and red; no shadows, gradients or decoration. Fredoka (rounded) for headings, Nunito for text, and Edi the owl mascot plus hand-drawn doodles for a playful, kid-friendly feel. The study app has a navy sidebar; the marketing site alternates cream, white, navy and red sections.

colors:
  navy: "#003049"
  slate: "#669bbc"
  mist: "#fdf0d5"
  red: "#c1121f"
  red-deep: "#780000"
  white: "#ffffff"
  ink-2: "rgba(0,48,73,.76)"
  ink-3: "rgba(0,48,73,.67)"
  line: "rgba(102,155,188,.38)"
  tint-red: "rgba(193,18,31,.09)"
  tint-slate: "rgba(102,155,188,.16)"

typography:
  display: "Fredoka (next/font/google, --font-display), weight 600-700"
  text: "Nunito (next/font/google, --font-body), 500-700"
  h1-marketing: { size: "clamp(40px, 5.2vw, 64px)", weight: 800, tracking: "-0.03em", leading: 1.04 }
  h1-app: { size: "clamp(30px, 3.6vw, 40px)", weight: 700 }
  h2: { size: "clamp(30px, 3.6vw, 44px)", weight: 700 }
  body: { size: "16-19px", leading: 1.6 }
  kicker: { size: "13px", weight: 700, tracking: "0.08em", transform: uppercase, color: red }

radius: { small: 12px, default: 18px, large: 24px, xl: 32px, buttons: 999px }
shadow: "only a solid 4px bottom edge on buttons (no blur)"
---

## Overview

Flat design: depth comes from solid colour blocks and 1px lines, never from shadows, gradients, blur, grain or tilted cards. Warm cream page background (`#fdf0d5`), white panels, navy for weight, red for action. All tokens are CSS variables on `:root` in `src/app/globals.css`.

## Files
- `src/app/globals.css`: tokens, base, buttons, status pills, forms, skeletons, 404.
- `src/app/home.css`: landing page (imported by `src/app/page.tsx`).
- `src/app/motion.css`: motion tokens (easing), shared keyframes, the scroll-reveal system, button hover lift and the account-page entrances (imported by the root layout).
- `src/app/home-motion.css`: everything that moves on the landing page (imported by `src/app/page.tsx`).
- `src/app/study/motion.css`: dashboard, learning path, quiz and CBT motion (imported by `src/app/study/layout.tsx`).
- `src/app/study/app.css`: study app shell, dashboard, subjects, notes, lesson pages (imported by `src/app/study/layout.tsx`).
- `src/app/study/cbt/cbt.css`: CBT setup, the exam screen, results and the recent-attempts list (imported by the CBT pages and the dashboard).
- `src/app/(account)/account.css`: sign-up, log-in, verify, reset and learner profiles, the agreement checkbox and the "Delete your account" panel.
- `src/app/(legal)/legal.css`: the privacy policy and terms of use (`LegalDoc` in `src/app/(legal)/legal-doc.tsx`). Cream hero with a dashed red "Draft for review" note, a sticky contents list, a white article panel with numbered section headings, `mist` data panels, and `mark.legal-todo` (red tint with a dashed red underline) for every gap the owner or a lawyer still has to fill. Tailwind's reset removes list bullets, so lists restore them in this file.

## Colors
- **Navy `#003049`**: text, the app sidebar, the footer, stat bands and "weight" tiles; also means *correct* and *completed* (checks, correct options, done nodes).
- **Red `#c1121f`**: primary buttons, the active sidebar link, the next lesson, kickers and highlighted words. Hover/pressed is `#780000`. Also means *wrong* on quiz options (with a red tint).
- **Steel blue `#669bbc`**: secondary marks on navy, dashed "coming soon" nodes, one bento tile. Never body text on mist (too little contrast).
- **Cream `#fdf0d5`**: page background and inner wells. **White** for panels and cards.
- Secondary text uses navy at 76% (`--ink-2`), tertiary at 67% (`--ink-3`, the lightest navy that still reads at 4.5:1 or more on white and cream; do not go lighter for text).

## Typography
- Fredoka for headings and big numbers; Nunito for everything else, including question text.
- Highlighted words (`.hl`) are red with a wavy red underline.
- Sentence case. Kickers are the only uppercase text besides small metadata labels.
- `text-wrap: balance` on headings, `pretty` on paragraphs, `tabular-nums` on numbers.

## Layout
- Marketing: `.shell` = `min(1160px, 100% - 64px)`; sections 88px tall padding on desktop, 56px on phones. Bento feature grid on 6 columns (4+2, 2+2+2, 3+3).
- App: 256px navy sidebar + content (max 1120px). Below 860px the sidebar becomes a navy top bar and a bottom tab bar (64px plus the safe area) with four links (Home, Subjects, CBT, and Chats when chat is on, otherwise Notes) around a raised round white menu button with a navy hamburger. The button opens a white square panel above the bar (navy-tint scrim behind it) with the learner's name and class, a Sign out button, and the other pages as large icon tiles (Notes, Challenges, Leaderboard, Learners, Classmate settings, Switch learner); the current page's tile is navy, and a red dot on the button shows when the current page lives in the menu. The CBT exam screen hides the sidebar and tab bar (`.app:has(.cbt-exam)`) so the test fills the screen.
- Breakpoints: 1100/1024px (stack two-column areas), 860px (app shell), 680/600px (phone).

## Components
- **Logo** (`src/components/brand.tsx`, favicon `src/app/icon.svg`): a cream "e." in a red badge tilted −6°, wearing a navy graduation cap with a steel-blue tassel; the cap has a cream edge so it shows on navy. The "edify" wordmark is Fredoka 700 with a red star in place of the dot on the i. Draw the "e" as a path, never as font text, so the badge and favicon match.
- **Buttons**: `.pill-button` (solid red), `.pill-outline` (2px navy outline, fills navy on hover), `.btn-navy`, `.btn-light`/`.btn-line` on red. 8px radius, 48px tall, 40px small. Pressed: 1px down.
- **Panels**: white, 1px line, 16px radius, no shadow.
- **Stat tile**: label, big Outfit number, optional meter; the first tile is navy.
- **Meter**: 8px track in slate tint, red fill (`transform: scaleX`).
- **Learning path**: vertical line with nodes: navy filled with tick (done), red with a ring (up next, row tinted red), red outline (ready), slate outline with a padlock (locked: the learner has no plan and this is not the free week; the row links to the plans page), dashed slate (coming soon).
- **Subjects page and scheme of work**: `/study/subjects` is a grid of subject cards (`.subject-cards`, auto-fill columns of at least 320px, so any number of subjects fits). Each card shows the subject symbol, progress and meter, an "Up next" well in mist, and "Open scheme of work"; the whole card is one link (a stretched `::after` on the heading link, red focus ring). A navy "More on the way" banner spans the last row. The scheme of work lives at `/study/ss1/[term]/[subject]`: back link, kicker, subject name, a "Continue" button for the next unfinished week, and the Learning path in a full-width panel. A lesson's back link returns to its scheme of work. Never put a subject's path in a narrow side column; it collides with the lesson links.
- **Unlock panel** (`src/components/unlock-panel.tsx`): one white panel for learners without a plan on the dashboard, subjects and scheme pages: the first week of every subject is free, plus an outline "See plans" button. One per page, never a pop-up. Which week is free is set by `isFreeWeek` in `src/data/curriculum.ts`.
- **Sidebar link**: icon + label; active is solid red.
- **Quiz**: options are 2px-bordered; correct turns solid navy, wrong turns red-tinted with a red border. Result card shows an A1–F9 grade badge (navy for A/B, red for C, slate for D–F); the bands live in `src/lib/grades.ts`.
- **CBT exam**: sticky navy bar with the countdown (turns red in the last minute) and Submit; one question at a time with big A–D option buttons (picked = solid navy with a red letter); a numbered grid (answered = navy, flagged = red border and dot, current = red ring). On phones the grid folds behind "Show all numbers" and Previous / Flag / Next stick to the bottom.
- **Plans** (landing page): a staircase of wide rows, Bronze → Silver → Gold, each with a flat medal (red-deep, steel blue, red) and its features as chips; Gold is the navy row, Silver carries a tilted "Most popular" sticker, and a dashed red "Pay securely with Paystack" stamp (Edi cheering) sits beside them. **Plan badge**: a small pill on profile cards and in the sidebar ("Gold · sponsored").
- **Agreement box** (`src/components/consent-field.tsx`): a cream well with a 2px line and a red-accent checkbox, unticked by default, used on sign-up and on the agreement screen at `/profiles`. **Delete your account** (`profiles/delete-account.tsx`): a white `account-card` with a red border at the bottom of `/profiles`, a typed DELETE confirmation and a red pill button.
- **Landing header menu** (`src/components/home-menu.tsx`): at 1024px and below the link row is replaced by a square 44px menu button (2px navy outline, solid navy when open) after Log in and Sign up. It opens a white panel under the header with the section links as cream tiles in two columns, and closes on a link tap, Escape or a tap outside. Below 360px the wordmark hides so all three controls fit.
- **Landing hero on phones and tablets**: headline and buttons first, then the picture as one centred group (max 460px); on phones the speech bubble sits above the tablet, not over it.
- **Landing subject cards**: a short summary per subject with ready lessons, not the scheme of work. Each card has the symbol, class and term (plus "Not for Arts" where it applies), the name, a one-line pitch (`SUBJECT_PITCH` in `src/app/page.tsx`, with a general fallback for new subjects), three numbers as a tidy list with thin slate rules (weekly lessons in red, practice questions, likely exam questions; every label on one line) and a red "Start {subject}" link to sign-up at the bottom. Cards in a row are the same height. Four columns on a laptop and two below 1100px; the navy "More on the way" card spans exactly the columns left after the last subject (or a whole row), set from the subject count in `src/app/page.tsx`. A subject offered to one department only shows "<Department> only" (e.g. Further Mathematics: "Technology only"); on phones (600px and below) one swipeable, snap-scrolling row with the next card peeking in.
- **Landing FAQ**: an accordion of white `<details>` cards that share a name, so one is open at a time (the first starts open). The open card has a navy border and a solid red minus mark; closed cards show a red-tint plus. The intro column is sticky on desktop.
- **Closing banner confetti**: pieces stay in the outer fifths on desktop and move up beside Edi on phones, so none sits behind the heading, text or buttons.
- **Sign-in flow pages** (log in, sign up, verify, password reset; anything wrapped in `.account-grid`): one screen, no page scroll. The form column is exactly `100dvh` tall and only it scrolls on a screen too short to fit. Log in and sign up have no card heading (the page `h1` says it). Sign up asks only for an email, a password and the agreement: do not add fields or steps to it. Short screens (≤780px tall on desktop) drop the speech bubble; ≤700px tall drops the kicker and intro line. Links in the agreement box stay inline (no 44px touch height).
- **Tours**: the parent tour never opens by itself, so nothing stands between a new parent and adding a child. The learner walkthrough opens once per browser for a learner with no study progress. Everyone can open them from a "Take the tour" pill (2px line, red sparkle). Bump the version in each component to show a changed tour again.
  - **Parent tour** (`src/components/welcome-guide.tsx` + `.css`, on `/profiles` next to Sign out): a modal `<dialog>` of five steps. White card, 2px navy border, 32px corners over a navy tint; Edi on a cream disc with a tilted red icon badge, a red "Step n of n" kicker, centred text, step dots (the current one a red pill), Back (outline) and Next (red).
  - **Learner walkthrough** (`src/components/nav-tour.tsx` + `.css`, on the dashboard under the greeting): a spotlight tour of the study navigation. A navy-tint scrim with a hole around one button (a solid, unblurred spread; cream ring), found by the `data-tour` attributes in `src/components/app-sidebar.tsx`, and a white card with a 2px navy border and a small pointer: to the right of sidebar buttons, above phone tab-bar buttons, centred with Edi for the intro and outro. Buttons that are switched off are skipped; on phones the ones inside the Menu become one Menu step listing them.
- Icons are inline SVGs from `src/components/icons.tsx` (2px stroke, `aria-hidden`). No emoji.

## Fun layer
- **Edi** (`src/components/mascot.tsx`, artwork `src/assets/edi.png`, supplied by the owner): a rounder owl in a red graduation cap, drawn as a sticker with a white outline (720×1047 transparent PNG, aspect ≈ 0.69; the owner's JPG had a checkerboard baked in, so the cut-out and outline were rebuilt from it). Keep the same file name and a similar aspect ratio when swapping the artwork, because every size in the CSS assumes it. The `pose` prop (`wave`, `read`, `cheer`, `think`) only changes extras; `cheer` adds stars. On navy or red backgrounds wrap him in `.mascot-badge` (cream circle) so his navy body and red cap stay visible.
- **Doodles** (`src/components/doodles.tsx`): Star, Sparkle, Squiggle, Arrow, Atom, Pencil, a speech bubble and a `Wave` edge used where a section changes colour.
- Buttons are pills with a solid darker 4px bottom edge that presses down on click. Cards use 2px borders and 24–32px corners; a few accents tilt slightly (logo badge, step numbers, grade badge).
- Gentle `float` and `wiggle` animations only run when the user hasn't asked for reduced motion.

## Motion
Movement is part of the playful feel, but it stays flat: only `transform` and `opacity` animate (plus tiny one-off colour swaps). No blur, glow or gradient, and nothing animates `width`, `height`, `top` or `left`.

- **Tokens** (`src/app/motion.css`): `--ease-out` (settles softly, for entrances), `--ease-spring` (small overshoot, for pops and presses), `--ease-soft` (shakes).
- **Individual transform properties.** Keyframes use `translate`, `rotate` and `scale`, never `transform`, so they compose with the static `transform: rotate(...)` many pieces already have (step numbers, grade badge, plan cards). The exception is SVG groups that carry a `transform` attribute: scale a child path or a wrapping `<g>`, never the element with the attribute.
- **Scroll reveal.** Mark one element `data-reveal` (variants `left`, `right`, `fade`, `stamp`, `none`) or a group `data-stagger` (`fast`, `stairs`); its direct children rise in one after another. `src/components/scroll-motion.tsx` (mounted once on the landing page) adds `.is-pending` only to groups that start below the fold, then swaps to `.is-in` when they scroll into view, using `IntersectionObserver` only (no scroll listeners). Anything already on screen is never hidden, and without JavaScript nothing is hidden at all. Chain extra effects off `.is-in` in CSS (for example `.bento.is-in .progress-demo span`).
- **Count-ups** use `data-count` (optional `data-prefix`, `data-suffix`); the real number is always in the HTML and is restored when the count ends. They only run for numbers that start below the fold, so nothing flashes.
- **Ambient loops** (float, bob, sway, twinkle, spin, drifting waves) are slow and limited to decorations. Keep them out of reading areas such as lesson text.
- **Landing page:** staggered hero entrance, tablet illustration that assembles and drifts, drifting wave dividers, count-up numbers and an active-section nav link in the header.
- **Study app:** CSS only. Each page's blocks enter in a short cascade; meters fill from empty; the next lesson's path node pulses; correct answers pop and wrong ones shake; CBT questions slide in and the timer pulses in the last minute.
- **Reduced motion.** Every animation lives inside `@media (prefers-reduced-motion: no-preference)` and `ScrollMotion` does nothing for people who prefer reduced motion, so they get the finished, static page. The global reduce rule also forces one iteration so no loop can strobe.
- Hover lifts sit behind `(hover: hover)` so touch screens don't get stuck hover states.

## Do's and Don'ts
### Do
- Keep copy subject-neutral; Chemistry is only the first subject with content.
- Compute counts from `src/data/catalog.ts`; never hard-code them.
- Give every interactive element a visible focus ring (red, white on dark/red backgrounds).
- Honour `prefers-reduced-motion`: new animation goes inside `@media (prefers-reduced-motion: no-preference)`.

### Don't
- Add blurred shadows, gradients, glows, glass effects or grain.
- Use third-party clip art; new cartoon elements should match Edi's flat style and the palette.
- Introduce colours outside the palette (other than tints made from it).
- Use steel blue for body text, or use serif fonts.
