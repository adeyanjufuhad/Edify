import assert from "node:assert/strict";
import { test } from "node:test";
import { curriculum, isFreeWeek } from "../src/data/curriculum.ts";

const weeks = curriculum.flatMap((term) => term.subjects.flatMap((subject) => subject.weeks.map((week) => ({ level: term.classLevel, term: term.slug, subject: subject.slug, week: week.slug }))));
const free = weeks.filter((row) => isFreeWeek(row.level, row.term, row.subject, row.week));

test("every subject has exactly one free week in each class, across all its terms", () => {
  const subjects = new Set(weeks.map((row) => `${row.level}/${row.subject}`));
  assert.equal(free.length, subjects.size);
  assert.deepEqual(new Set(free.map((row) => `${row.level}/${row.subject}`)), subjects);
});

test("the free week is the first week of the first term the subject is taught in", () => {
  for (const row of free) {
    const term = curriculum.find((item) => item.classLevel === row.level && item.subjects.some((subject) => subject.slug === row.subject));
    assert.equal(row.term, term.slug, row.subject);
    assert.equal(row.week, term.subjects.find((subject) => subject.slug === row.subject).weeks[0].slug, row.subject);
  }
});

test("later weeks, later terms and unknown lessons are not free", () => {
  assert.equal(isFreeWeek("SS1", "first-term", "chemistry", "week-1"), true);
  assert.equal(isFreeWeek("SS1", "first-term", "chemistry", "week-2"), false);
  assert.equal(isFreeWeek("SS1", "second-term", "english", "week-1"), false);
  assert.equal(isFreeWeek("SS1", "first-term", "history", "week-1"), false);
  assert.equal(isFreeWeek("", "", "", ""), false);
});
