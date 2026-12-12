import { normalizeArabic } from "../format";

// Which subjects have an interactive quiz. Kept as a small list of titles so
// the home page can mark a card without loading any question data into the
// browser. Add a subject here when its quiz is added.
export const quizSubjects = [
  "علم النحو والصرف",
  "تحليل الأسلوب",
  "لغة لاتينية",
  "الكتابة الإبداعية",
  "الأدب العالمي",
  "الأدب الأمريكي المبكر",
];

export function hasQuiz(subjectTitle: string): boolean {
  const target = normalizeArabic(subjectTitle);
  return quizSubjects.some((title) => normalizeArabic(title) === target);
}
