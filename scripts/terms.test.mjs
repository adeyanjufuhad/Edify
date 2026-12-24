import assert from "node:assert/strict";
import { test } from "node:test";
import { calendarTermSlug, pickTerm, termsOf } from "../src/data/curriculum.ts";

const at = (iso) => new Date(iso);
const [first, second, third] = termsOf("SS1");

test("the calendar term follows the Nigerian session in Lagos time", () => {
  assert.equal(calendarTermSlug(at("2026-09-01T12:00:00Z")), "first-term");
  assert.equal(calendarTermSlug(at("2026-12-31T23:30:00Z")), "second-term"); // already 1 January in Lagos
  assert.equal(calendarTermSlug(at("2027-04-30T12:00:00Z")), "second-term");
  assert.equal(calendarTermSlug(at("2027-05-01T12:00:00Z")), "third-term");
  assert.equal(calendarTermSlug(at("2027-08-31T12:00:00Z")), "third-term");
});

test("a term asked for is shown when it has lessons", () => {
  assert.equal(pickTerm([first, second], "first-term", at("2027-02-01T12:00:00Z")), first);
  assert.equal(pickTerm([first], "second-term", at("2027-02-01T12:00:00Z")), first, "a term without lessons falls back");
});

test("otherwise the calendar term, or the latest earlier term with lessons", () => {
  assert.equal(pickTerm([first, second], undefined, at("2027-02-01T12:00:00Z")), second);
  assert.equal(pickTerm([first], undefined, at("2027-02-01T12:00:00Z")), first);
  assert.equal(pickTerm([first, second], undefined, at("2027-06-01T12:00:00Z")), second, "third term not written yet");
  assert.equal(pickTerm([first, second], undefined, at("2026-11-20T12:00:00Z")), first);
  assert.equal(pickTerm([second, third], undefined, at("2026-10-01T12:00:00Z")), second, "nothing earlier: the first term with lessons");
});
