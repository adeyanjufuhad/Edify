import type { Lesson } from "./types";
import { week1 } from "./week-1";
import { week2 } from "./week-2";
import { week3 } from "./week-3";
import { weeks45 } from "./weeks-4-5";
import { weeks67 } from "./weeks-6-7";
import { week8 } from "./week-8";
import { week9 } from "./week-9";
import { week10 } from "./week-10";
import { week11 } from "./week-11";
import { week12 } from "./week-12";
import { week13 } from "./week-13";
import { bioWeek1 } from "./biology/week-1";
import { bioWeek2 } from "./biology/week-2";
import { bioWeeks34 } from "./biology/weeks-3-4";
import { bioWeek5 } from "./biology/week-5";
import { bioWeek6 } from "./biology/week-6";
import { bioWeeks78 } from "./biology/weeks-7-8";
import { bioWeek9 } from "./biology/week-9";
import { bioWeek10 } from "./biology/week-10";
import { bioWeek11 } from "./biology/week-11";
import { phyWeek1 } from "./physics/week-1";
import { phyWeek2 } from "./physics/week-2";
import { phyWeek3 } from "./physics/week-3";
import { phyWeek4 } from "./physics/week-4";
import { phyWeek5 } from "./physics/week-5";
import { phyWeek6 } from "./physics/week-6";
import { phyWeek7 } from "./physics/week-7";
import { phyWeek8 } from "./physics/week-8";
import { phyWeek9 } from "./physics/week-9";
import { phyWeek10 } from "./physics/week-10";
import { phyWeek11 } from "./physics/week-11";
import { phyWeeks1213 } from "./physics/weeks-12-13";
import { matWeek1 } from "./mathematics/week-1";
import { matWeek2 } from "./mathematics/week-2";
import { matWeek3 } from "./mathematics/week-3";
import { matWeek4 } from "./mathematics/week-4";
import { matWeek5 } from "./mathematics/week-5";
import { matWeek6 } from "./mathematics/week-6";
import { matWeek7 } from "./mathematics/week-7";
import { matWeek8 } from "./mathematics/week-8";
import { matWeek9 } from "./mathematics/week-9";
import { matWeek10 } from "./mathematics/week-10";
import { matWeek11 } from "./mathematics/week-11";
import { matWeeks1213 } from "./mathematics/weeks-12-13";
import { fmWeeks12 } from "./further-mathematics/weeks-1-2";
import { fmWeek3 } from "./further-mathematics/week-3";
import { fmWeek4 } from "./further-mathematics/week-4";
import { fmWeek5 } from "./further-mathematics/week-5";
import { fmWeek6 } from "./further-mathematics/week-6";
import { fmWeek7 } from "./further-mathematics/week-7";
import { fmWeek8 } from "./further-mathematics/week-8";
import { fmWeek9 } from "./further-mathematics/week-9";
import { fmWeek10 } from "./further-mathematics/week-10";
import { fmWeeks1112 } from "./further-mathematics/weeks-11-12";
import { engWeek1 } from "./english/week-1";
import { engWeek2 } from "./english/week-2";
import { engWeek3 } from "./english/week-3";
import { engWeek4 } from "./english/week-4";
import { engWeek5 } from "./english/week-5";
import { engWeek6 } from "./english/week-6";
import { engWeek7 } from "./english/week-7";
import { engWeek8 } from "./english/week-8";
import { engWeek9 } from "./english/week-9";
import { engWeek10 } from "./english/week-10";
import { engWeeks1112 } from "./english/weeks-11-12";
import { fm2Weeks12 } from "./further-mathematics/second-term/weeks-1-2";
import { fm2Week3 } from "./further-mathematics/second-term/week-3";
import { fm2Week4 } from "./further-mathematics/second-term/week-4";
import { fm2Week5 } from "./further-mathematics/second-term/week-5";
import { fm2Week6 } from "./further-mathematics/second-term/week-6";
import { fm2Week7 } from "./further-mathematics/second-term/week-7";
import { fm2Week8 } from "./further-mathematics/second-term/week-8";
import { fm2Weeks912 } from "./further-mathematics/second-term/weeks-9-12";
import { eng2Week1 } from "./english/second-term/week-1";
import { eng2Week2 } from "./english/second-term/week-2";
import { eng2Week3 } from "./english/second-term/week-3";
import { eng2Week4 } from "./english/second-term/week-4";
import { eng2Week5 } from "./english/second-term/week-5";
import { eng2Week6 } from "./english/second-term/week-6";
import { eng2Week7 } from "./english/second-term/week-7";
import { eng2Week8 } from "./english/second-term/week-8";
import { eng2Week9 } from "./english/second-term/week-9";
import { eng2Week10 } from "./english/second-term/week-10";
import { eng2Weeks1112 } from "./english/second-term/weeks-11-12";
import { mat2Week1 } from "./mathematics/second-term/week-1";
import { mat2Week2 } from "./mathematics/second-term/week-2";
import { mat2Week3 } from "./mathematics/second-term/week-3";
import { mat2Week4 } from "./mathematics/second-term/week-4";
import { mat2Week5 } from "./mathematics/second-term/week-5";
import { mat2Week6 } from "./mathematics/second-term/week-6";
import { mat2Week7 } from "./mathematics/second-term/week-7";
import { mat2Week8 } from "./mathematics/second-term/week-8";
import { mat2Week9 } from "./mathematics/second-term/week-9";
import { mat2Week10 } from "./mathematics/second-term/week-10";
import { mat2Weeks1112 } from "./mathematics/second-term/weeks-11-12";
import { phy2Week1 } from "./physics/second-term/week-1";
import { phy2Week2 } from "./physics/second-term/week-2";
import { phy2Week3 } from "./physics/second-term/week-3";
import { phy2Week4 } from "./physics/second-term/week-4";
import { phy2Week5 } from "./physics/second-term/week-5";
import { phy2Week6 } from "./physics/second-term/week-6";
import { phy2Week7 } from "./physics/second-term/week-7";
import { phy2Week8 } from "./physics/second-term/week-8";
import { phy2Week9 } from "./physics/second-term/week-9";
import { phy2Week10 } from "./physics/second-term/week-10";
import { phy2Weeks1112 } from "./physics/second-term/weeks-11-12";
import { chem2Week1 } from "./chemistry/second-term/week-1";
import { chem2Week2 } from "./chemistry/second-term/week-2";
import { chem2Week3 } from "./chemistry/second-term/week-3";
import { chem2Weeks456 } from "./chemistry/second-term/weeks-4-6";
import { chem2Week7 } from "./chemistry/second-term/week-7";
import { chem2Week8 } from "./chemistry/second-term/week-8";
import { chem2Week9 } from "./chemistry/second-term/week-9";
import { chem2Week10 } from "./chemistry/second-term/week-10";
import { chem2Weeks1112 } from "./chemistry/second-term/weeks-11-12";
import { bio2Week1 } from "./biology/second-term/week-1";
import { bio2Week2 } from "./biology/second-term/week-2";
import { bio2Week3 } from "./biology/second-term/week-3";
import { bio2Week4 } from "./biology/second-term/week-4";
import { bio2Week5 } from "./biology/second-term/week-5";
import { bio2Week6 } from "./biology/second-term/week-6";
import { bio2Week7 } from "./biology/second-term/week-7";
import { bio2Week8 } from "./biology/second-term/week-8";
import { bio2Week9 } from "./biology/second-term/week-9";
import { bio2Week10 } from "./biology/second-term/week-10";
import { bio2Weeks1112 } from "./biology/second-term/weeks-11-12";

// To publish a lesson: create its data file, then register it here under
// "<term>/<subject>/<week slug>" (the slugs used in src/data/curriculum.ts).
export const lessons: Record<string, Lesson> = {
  "first-term/biology/week-1": bioWeek1,
  "first-term/biology/week-2": bioWeek2,
  "first-term/biology/weeks-3-4": bioWeeks34,
  "first-term/biology/week-5": bioWeek5,
  "first-term/biology/week-6": bioWeek6,
  "first-term/biology/weeks-7-8": bioWeeks78,
  "first-term/biology/week-9": bioWeek9,
  "first-term/biology/week-10": bioWeek10,
  "first-term/biology/week-11": bioWeek11,
  "first-term/chemistry/week-1": week1,
  "first-term/chemistry/week-2": week2,
  "first-term/chemistry/week-3": week3,
  "first-term/chemistry/weeks-4-5": weeks45,
  "first-term/chemistry/weeks-6-7": weeks67,
  "first-term/chemistry/week-8": week8,
  "first-term/chemistry/week-9": week9,
  "first-term/chemistry/week-10": week10,
  "first-term/chemistry/week-11": week11,
  "first-term/chemistry/week-12": week12,
  "first-term/chemistry/week-13": week13,
  "first-term/physics/week-1": phyWeek1,
  "first-term/physics/week-2": phyWeek2,
  "first-term/physics/week-3": phyWeek3,
  "first-term/physics/week-4": phyWeek4,
  "first-term/physics/week-5": phyWeek5,
  "first-term/physics/week-6": phyWeek6,
  "first-term/physics/week-7": phyWeek7,
  "first-term/physics/week-8": phyWeek8,
  "first-term/physics/week-9": phyWeek9,
  "first-term/physics/week-10": phyWeek10,
  "first-term/physics/week-11": phyWeek11,
  "first-term/physics/weeks-12-13": phyWeeks1213,
  "first-term/mathematics/week-1": matWeek1,
  "first-term/mathematics/week-2": matWeek2,
  "first-term/mathematics/week-3": matWeek3,
  "first-term/mathematics/week-4": matWeek4,
  "first-term/mathematics/week-5": matWeek5,
  "first-term/mathematics/week-6": matWeek6,
  "first-term/mathematics/week-7": matWeek7,
  "first-term/mathematics/week-8": matWeek8,
  "first-term/mathematics/week-9": matWeek9,
  "first-term/mathematics/week-10": matWeek10,
  "first-term/mathematics/week-11": matWeek11,
  "first-term/mathematics/weeks-12-13": matWeeks1213,
  "first-term/further-mathematics/weeks-1-2": fmWeeks12,
  "first-term/further-mathematics/week-3": fmWeek3,
  "first-term/further-mathematics/week-4": fmWeek4,
  "first-term/further-mathematics/week-5": fmWeek5,
  "first-term/further-mathematics/week-6": fmWeek6,
  "first-term/further-mathematics/week-7": fmWeek7,
  "first-term/further-mathematics/week-8": fmWeek8,
  "first-term/further-mathematics/week-9": fmWeek9,
  "first-term/further-mathematics/week-10": fmWeek10,
  "first-term/further-mathematics/weeks-11-12": fmWeeks1112,
  "first-term/english/week-1": engWeek1,
  "first-term/english/week-2": engWeek2,
  "first-term/english/week-3": engWeek3,
  "first-term/english/week-4": engWeek4,
  "first-term/english/week-5": engWeek5,
  "first-term/english/week-6": engWeek6,
  "first-term/english/week-7": engWeek7,
  "first-term/english/week-8": engWeek8,
  "first-term/english/week-9": engWeek9,
  "first-term/english/week-10": engWeek10,
  "first-term/english/weeks-11-12": engWeeks1112,
  "second-term/mathematics/week-1": mat2Week1,
  "second-term/mathematics/week-2": mat2Week2,
  "second-term/mathematics/week-3": mat2Week3,
  "second-term/mathematics/week-4": mat2Week4,
  "second-term/mathematics/week-5": mat2Week5,
  "second-term/mathematics/week-6": mat2Week6,
  "second-term/mathematics/week-7": mat2Week7,
  "second-term/mathematics/week-8": mat2Week8,
  "second-term/mathematics/week-9": mat2Week9,
  "second-term/mathematics/week-10": mat2Week10,
  "second-term/mathematics/weeks-11-12": mat2Weeks1112,
  "second-term/physics/week-1": phy2Week1,
  "second-term/physics/week-2": phy2Week2,
  "second-term/physics/week-3": phy2Week3,
  "second-term/physics/week-4": phy2Week4,
  "second-term/physics/week-5": phy2Week5,
  "second-term/physics/week-6": phy2Week6,
  "second-term/physics/week-7": phy2Week7,
  "second-term/physics/week-8": phy2Week8,
  "second-term/physics/week-9": phy2Week9,
  "second-term/physics/week-10": phy2Week10,
  "second-term/physics/weeks-11-12": phy2Weeks1112,
  "second-term/chemistry/week-1": chem2Week1,
  "second-term/chemistry/week-2": chem2Week2,
  "second-term/chemistry/week-3": chem2Week3,
  "second-term/chemistry/weeks-4-6": chem2Weeks456,
  "second-term/chemistry/week-7": chem2Week7,
  "second-term/chemistry/week-8": chem2Week8,
  "second-term/chemistry/week-9": chem2Week9,
  "second-term/chemistry/week-10": chem2Week10,
  "second-term/chemistry/weeks-11-12": chem2Weeks1112,
  "second-term/biology/week-1": bio2Week1,
  "second-term/biology/week-2": bio2Week2,
  "second-term/biology/week-3": bio2Week3,
  "second-term/biology/week-4": bio2Week4,
  "second-term/biology/week-5": bio2Week5,
  "second-term/biology/week-6": bio2Week6,
  "second-term/biology/week-7": bio2Week7,
  "second-term/biology/week-8": bio2Week8,
  "second-term/biology/week-9": bio2Week9,
  "second-term/biology/week-10": bio2Week10,
  "second-term/biology/weeks-11-12": bio2Weeks1112,
  "second-term/further-mathematics/weeks-1-2": fm2Weeks12,
  "second-term/further-mathematics/week-3": fm2Week3,
  "second-term/further-mathematics/week-4": fm2Week4,
  "second-term/further-mathematics/week-5": fm2Week5,
  "second-term/further-mathematics/week-6": fm2Week6,
  "second-term/further-mathematics/week-7": fm2Week7,
  "second-term/further-mathematics/week-8": fm2Week8,
  "second-term/further-mathematics/weeks-9-12": fm2Weeks912,
  "second-term/english/week-1": eng2Week1,
  "second-term/english/week-2": eng2Week2,
  "second-term/english/week-3": eng2Week3,
  "second-term/english/week-4": eng2Week4,
  "second-term/english/week-5": eng2Week5,
  "second-term/english/week-6": eng2Week6,
  "second-term/english/week-7": eng2Week7,
  "second-term/english/week-8": eng2Week8,
  "second-term/english/week-9": eng2Week9,
  "second-term/english/week-10": eng2Week10,
  "second-term/english/weeks-11-12": eng2Weeks1112,
};

export const lessonIds: ReadonlySet<string> = new Set(Object.values(lessons).map((lesson) => lesson.id));

export function lessonKey(term: string, subject: string, week: string) {
  return `${term}/${subject}/${week}`;
}

export function getLesson(term: string, subject: string, week: string): Lesson | undefined {
  return lessons[lessonKey(term, subject, week)];
}
