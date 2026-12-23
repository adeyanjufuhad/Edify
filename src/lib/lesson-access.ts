import "server-only";
import { isFreeLesson } from "@/data/catalog";
import { hasPlan } from "@/lib/access";
import type { LearnerProfile } from "@/lib/profiles";

// The free week of each subject is open to every learner, with its practice questions. Everything else needs a plan:
// Bronze to read a lesson, Silver for its practice questions. (Kept apart from access.ts, which every page loads, so
// the lessons are only loaded where they are needed.)
export const canOpenLesson = (learner: LearnerProfile, lessonId: string) => hasPlan(learner, "bronze") || isFreeLesson(lessonId);
export const canPractise = (learner: LearnerProfile, lessonId: string) => hasPlan(learner, "silver") || isFreeLesson(lessonId);
