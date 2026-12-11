import { normalizeArabic } from "../format";
import { nahwQuiz } from "./nahw";
import { stylisticsQuiz } from "./stylistics";
import type { Quiz } from "./types";

export type { Quiz } from "./types";

export const quizzes: Quiz[] = [nahwQuiz, stylisticsQuiz];

export function getQuizForSubject(subjectTitle: string): Quiz | undefined {
  const target = normalizeArabic(subjectTitle);
  return quizzes.find((quiz) => normalizeArabic(quiz.subject) === target);
}
