import { normalizeArabic } from "../format";
import { quizSubjects } from "./catalog";
import { creativeWritingQuiz } from "./creativeWriting";
import { earlyAmericanLiteratureQuiz } from "./earlyAmericanLiterature";
import { latinQuiz } from "./latin";
import { nahwQuiz } from "./nahw";
import { stylisticsQuiz } from "./stylistics";
import { worldLiteratureQuiz } from "./worldLiterature";
import type { Quiz } from "./types";

export type { Quiz } from "./types";

export const quizzes: Quiz[] = [
  nahwQuiz,
  stylisticsQuiz,
  latinQuiz,
  creativeWritingQuiz,
  worldLiteratureQuiz,
  earlyAmericanLiteratureQuiz,
];

// Keeps the home-page marker and the quiz list from drifting apart.
if (process.env.NODE_ENV !== "production") {
  for (const quiz of quizzes) {
    if (!quizSubjects.includes(quiz.subject)) {
      console.warn(`Quiz subject missing from the home-page catalog: ${quiz.subject}`);
    }
  }
}

export function getQuizForSubject(subjectTitle: string): Quiz | undefined {
  const target = normalizeArabic(subjectTitle);
  return quizzes.find((quiz) => normalizeArabic(quiz.subject) === target);
}
