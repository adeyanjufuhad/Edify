# SS1 Second Term: topic sources and status

This note records where the week-by-week topics for SS1 Second Term came from, how far each subject's scheme could be confirmed, and what is still open. It is the basis for the lessons in `src/data/lessons/<subject>/second-term/`.

The existing lessons follow the Lagos State unified scheme of work for SSS1. The official Lagos State Ministry of Education document was not found online during this work. Every topic list below comes from third-party copies that claim to reproduce the Lagos scheme, so treat them as unofficial until the school's own list or the ministry's PDF is checked.

## Status by subject

| Subject | Status | Basis |
| --- | --- | --- |
| English Language | Already written (before this work) | Lagos scheme, see the existing lessons |
| Further Mathematics | Already written (before this work) | Lagos scheme, see the existing lessons |
| Mathematics | Written: weeks 1–10 and revision & examination | syllabus.ng full list; schoolings.org unified SS1–3 page agrees on the core topics |
| Physics | Written: weeks 1–10 and revision & examination | syllabus.ng full list; schoolings.org unified SS1–3 page agrees on work, energy and power, and on heat. Electric charges appears on syllabus.ng only (see uncertain items) |
| Chemistry | Written on branch `claude/ss1-second-term-chem-bio`: weeks 1–3, weeks 4–6 combined, weeks 7–10 and revision & examination | syllabus.ng list, as the owner chose ("Use the online list"). Weeks 4–6 are one combined lesson that recaps First Term weeks 6–7 and adds new work |
| Biology | Written on branch `claude/ss1-second-term-chem-bio`: weeks 1–10 and revision & examination | syllabus.ng list, as the owner chose ("Use the online list"). Nutrition in mammals goes beyond First Term week 10 |

## Sources

Each link was read on 24 December 2026. "Full list" means it gives a week-by-week or numbered Second Term list for the subject.

1. **syllabus.ng, SS1 scheme of work pages** (full Second Term list for each subject; the About text says "Lagos state unified scheme of work for SSS1")
   - Mathematics: https://syllabus.ng/ss1-scheme-of-work/mathematics
   - Physics: https://syllabus.ng/ss1-scheme-of-work/physics/
   - Chemistry: https://syllabus.ng/ss1-scheme-of-work/chemistry/
   - Biology: https://syllabus.ng/ss1-scheme-of-work/biology/
2. **schoolings.org, Unified Scheme of Work for SS1–3, 2026/2027** (numbered topics without week numbers; says the schemes are "approved by Lagos state government and other state government"): https://schoolings.org/?p=24198
3. **schoolings.org, SS1 Second Term lesson notes** (each has a scheme table; they claim "approved by the Ministry of Education" but name no scheme document):
   - Mathematics: https://schoolings.org/mathematics-lesson-note-for-ss1-second-term/
   - Chemistry: https://schoolings.org/chemistry-lesson-note-for-ss1-second-term/
   - Biology: https://schoolings.org/biology-lesson-note-for-ss1-second-term/
   - Physics: https://schoolings.org/physics-lesson-note-for-ss1/ (no topic list on the page; the PDF it links to was not reachable)

## Mathematics: week by week

Sources 1 and 2 agree on every topic below except where noted. Source 3 (the schoolings.org maths note) also lists Modular Arithmetic and Quadratic Equations in the second term. Modular Arithmetic is already First Term week 3 in this app, so that block was not followed. Quadratic Equations appears on source 3 only and is not included.

| Week | Topic (as the scheme gives it) | Sub-topics used |
| --- | --- | --- |
| 1 | Constructions 1 | Triangles from given sides; bisecting angles; angles of 30°, 45°, 60° and 90° |
| 2 | Constructions 2 | An angle equal to a given angle; four-sided figures under given conditions; loci (equidistant from two lines or two points) |
| 3 | Proofs of some basic theorems | Angles of a triangle sum to 180°; exterior angle equals the sum of the two interior opposite angles |
| 4 | Riders (deductive proofs) | Parallel-line angles; polygon angles; congruent triangles; parallelogram properties; intercept theorem |
| 5 | Trigonometric ratios | Sine, cosine and tangent in a right-angled triangle |
| 6 | Trigonometric ratios of 30°, 45° and 60° | Exact values, derived from drawn angles |
| 7 | Application of trigonometric ratios | Problems using the ratios; angles of elevation and depression (source 2 only; see uncertain items) |
| 8 | Trigonometric ratios and the unit circle | Sine and cosine from the unit circle for angles from 0° to 360° |
| 9 | Graph of sine | Plotting sin θ for θ from 0° to 360° |
| 10 | Graphs of cosine and tangent | Plotting cos θ and tan θ |
| 11–12 | Revision & examination | Revision, then the examination |

## Physics: week by week

Sources 1 and 2 agree on work, energy and power, and on heat (temperature, expansion and transmission). Electric charges, weeks 7 to 9, is on source 1 only. Source 2 lists no electricity at all, so it was included but is marked uncertain.

| Week | Topic (as the scheme gives it) | Sub-topics used |
| --- | --- | --- |
| 1 | Work, energy and power I | Concepts of work, energy and power; work and energy are interchangeable; calculating them |
| 2 | Work, energy and power II | Work done in a force field; kinetic and potential energy; conservation of mechanical energy |
| 3 | Work, energy and power III | Power and worked problems. The scheme gives no sub-topics for this week |
| 4 | Heat energy I | Concepts of heat and temperature; measuring temperature; effects of heat on expansion and on change of state |
| 5 | Heat energy II | Vaporisation; expansivity of solids |
| 6 | Heat energy III | Transmission of heat by conduction, convection and radiation |
| 7 | Electric charges I | Production of charges; types of charge (source 1 only) |
| 8 | Electric charges II | Distribution and storage of charges (source 1 only) |
| 9 | Electric charges III | Charged points on materials (source 1 only) |
| 10 | Overview of the term's work | Review of weeks 1 to 9 |
| 11–12 | Revision & examination | Revision, then the examination |

## Chemistry: week by week (not written)

Sources 1, 2 and 3 agree on the gas laws, acids and bases, and the separation topics. Acids, bases and salts appear on sources 1 and 2, and water appears on source 1 only.

| Week | Topic (as the scheme gives it) | Notes |
| --- | --- | --- |
| 1–3 | Gas laws: Boyle, Charles, Gay-Lussac, Avogadro, ideal gas equation, Graham's law, molar volume | Agreed by all three sources |
| 4–6 | Standard separation techniques for mixtures I–III: filtration, evaporation, decantation, flotation, crystallisation, distillation, magnetism, chromatography, sublimation | **Repeats First Term weeks 6–7 (Separation Techniques).** Not written; the school's sequence is needed to decide what is new |
| 7 | Acids | Sources 1 and 2 |
| 8–9 | Bases and salts: bases, pH scale, deliquescent and efflorescent salts, hygroscopic substances, solubility of salts | Sources 1 and 2 |
| 10 | Water: sources, soft and hard water, pollutants, uses, laboratory preparation | Source 1 only |
| 11–12 | Revision & examination | Sources 1 and 3 |

Source 3 also lists Dalton's law of partial pressure and kinetic theory. Source 2 lists the separation topics in garbled form.

## Biology: week by week (written on branch `claude/ss1-second-term-chem-bio`)

Sources 1 and 3 disagree on the topics for this term, and source 2 has no SS1 Biology.

- Source 1 (syllabus.ng): Tissues and Supporting Systems; Nutrition in Mammals; Feeding Mechanisms and Enzymes; Basic Ecological Concepts (three weeks); Functions in the Ecosystem; Energy Transformation in Nature; Relevance of Biology to Agriculture (two weeks); Revision; Examination.
- Source 3 (schoolings.org lesson note): Tissues and Supporting Systems II; Basic Ecological Concepts (two parts); Functional Ecosystem; Energy Transformation in Nature; Relevance of Biology to Agriculture (two parts); Micro-organisms Around Us; Micro-organisms in Action; Towards Better Health; an SS1 Second Term examination (mock). It has no week numbers and no revision week.
- Source 2 (schoolings.org unified page): no SS1 Biology entries.

Sources 1 and 3 share the tissue, ecology, energy and agriculture topics. They differ on nutrition in mammals and enzymes (source 1 only), and on micro-organisms and health (source 3 only). Source 1's nutrition weeks also repeat First Term week 10 (Animal Nutrition: heterotrophic nutrition), so the two lists cannot both be the Second Term scheme. The owner then chose the syllabus.ng list (see the owner decision below), and Biology has been written on that list.

## Uncertain items

- **Physics, electric charges (weeks 7–9):** only on syllabus.ng. Source 2 does not mention it.
- **Mathematics, elevation and depression (week 7):** only on schoolings.org's unified page.
- **Mathematics, quadratic equations and modular arithmetic:** only on the schoolings.org maths note. Modular arithmetic is First Term already. Quadratics were not included.
- **Physics, week 3:** the scheme gives a title and no sub-topics. The lesson covers power and worked problems on work, energy and power.
- **syllabus.ng's text for some topics is garbled or cut off** (for example "Frostation" in the chemistry scheme). Where a topic was unclear, it was left out.
- **Lagos State Ministry of Education PDF:** not found. Checking the school's own list, or the ministry's document, would settle the uncertain items above.

## Owner decision

The owner was asked which topic lists to follow for Chemistry and Biology and answered: "Use the online list". So both subjects follow the syllabus.ng week order given above, not the schoolings.org Biology note. Chemistry weeks 4–6 are written as one combined lesson: a short recap of First Term weeks 6–7, then new work on choosing and combining methods for a given mixture. Biology nutrition in mammals builds on First Term week 10 (animal nutrition) and does not repeat it.

The Chemistry and Biology lessons were written on the branch `claude/ss1-second-term-chem-bio`, which builds on the Maths and Physics branch (PR #1). The uncertain items above still apply: the official Lagos PDF has not been checked.

## Questions for the owner

1. Chemistry (answered): weeks 4–6 are one combined lesson, a short recap of First Term plus new work on combining methods, as set out in the owner decision above.
2. Biology (answered): the owner chose the syllabus.ng list. The school's own list would still settle the topic order if it differs.
3. Physics: does the school teach electric charges in the Second Term? If not, weeks 7–9 should be dropped.
