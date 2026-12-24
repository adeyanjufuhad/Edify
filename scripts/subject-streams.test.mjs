import assert from "node:assert/strict";
import { test } from "node:test";
import { LESSON_CLASSES, classFromPath, classOpenTo, contentClassFor, curriculum, lessonPath, subjectOpenTo, termsOf } from "../src/data/curriculum.ts";

const subjects = curriculum.flatMap((term) => term.subjects);
const bySlug = (slug) => subjects.find((subject) => subject.slug === slug);

test("Mathematics is offered to every department except Arts", () => {
  const maths = bySlug("mathematics");
  assert.ok(maths, "the Mathematics subject exists");
  assert.equal(subjectOpenTo(maths, "arts"), false);
  for (const stream of ["medical", "technology", "business"]) assert.equal(subjectOpenTo(maths, stream), true, stream);
});

test("a learner with no department (JSS, or a senior who has not chosen one) sees Mathematics", () => {
  const maths = bySlug("mathematics");
  assert.equal(subjectOpenTo(maths, null), true);
  assert.equal(subjectOpenTo(maths, undefined), true);
});

test("subjects without an exclusion stay open to every department, Arts included", () => {
  for (const slug of ["chemistry", "biology", "physics"]) {
    const subject = bySlug(slug);
    assert.ok(subject, slug);
    for (const stream of ["medical", "technology", "arts", "business", null]) assert.equal(subjectOpenTo(subject, stream), true, `${slug} / ${stream}`);
  }
});

test("only known departments are ever excluded", () => {
  const known = ["medical", "technology", "arts", "business"];
  for (const subject of subjects) for (const stream of subject.excludedStreams ?? []) assert.ok(known.includes(stream), `${subject.slug}: ${stream}`);
});

test("Further Mathematics is for the Technology department only", () => {
  const further = bySlug("further-mathematics");
  assert.ok(further, "the Further Mathematics subject exists");
  assert.equal(subjectOpenTo(further, "technology"), true);
  for (const stream of ["medical", "arts", "business"]) assert.equal(subjectOpenTo(further, stream), false, stream);
  assert.equal(subjectOpenTo(further, null), true);
});

test("a subject is offered to the same departments in every class and term", () => {
  for (const slug of new Set(subjects.map((subject) => subject.slug))) {
    const lists = subjects.filter((subject) => subject.slug === slug).map((subject) => [...(subject.excludedStreams ?? [])].sort().join());
    assert.equal(new Set(lists).size, 1, slug);
  }
});

test("a learner studies their own class when it has lessons, otherwise the nearest class below", () => {
  for (const level of LESSON_CLASSES) assert.equal(contentClassFor(level), level);
  assert.equal(contentClassFor("JSS2"), "SS1");
  assert.equal(contentClassFor("SS3"), LESSON_CLASSES.at(-1));
  assert.equal(contentClassFor("unknown"), "SS1");
});

test("earlier classes stay open for revision and later classes do not open", () => {
  for (const mine of LESSON_CLASSES) for (const other of LESSON_CLASSES) assert.equal(classOpenTo(other, mine), LESSON_CLASSES.indexOf(other) <= LESSON_CLASSES.indexOf(mine), `${mine} opening ${other}`);
});

test("SS1 lesson addresses have not changed, and each class has its own", () => {
  const [first] = termsOf("SS1");
  const chemistry = first.subjects.find((subject) => subject.slug === "chemistry");
  assert.equal(lessonPath(first, chemistry, chemistry.weeks[0]), "/study/ss1/first-term/chemistry/week-1");
  assert.equal(classFromPath("ss1"), "SS1");
  assert.equal(classFromPath("nothing"), null);
  const paths = curriculum.flatMap((term) => term.subjects.flatMap((subject) => subject.weeks.map((week) => lessonPath(term, subject, week))));
  assert.equal(new Set(paths).size, paths.length);
});
