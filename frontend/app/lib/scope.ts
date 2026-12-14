import { normalizeArabic } from "./format";

// What each subject covers so far, and how its exam is set, as reported by the
// students. Kept as plain text so the subject page can show it without loading
// anything else. Only add a subject when its scope is known; leave a line out
// rather than guess, and say plainly when the exam format is not known yet.
export type ScopeRow = {
  label: string;
  value: string;
};

export type SubjectScope = {
  subject: string;
  rows: ScopeRow[];
};

const UNKNOWN_EXAM = "شكل الامتحان غير معروف حتى الآن.";

export const subjectScopes: SubjectScope[] = [
  {
    subject: "لغة لاتينية",
    rows: [
      { label: "المقرر حتى الآن", value: "عشرة فصول." },
      { label: "الامتحان", value: "أسئلة اختيار من متعدد، وأسئلة صح وخطأ." },
    ],
  },
  {
    subject: "علم النحو والصرف",
    rows: [
      { label: "المقرر حتى الآن", value: "جميع الملفات المنشورة في مجموعة المادة." },
      { label: "الامتحان", value: "أسئلة مقالية." },
    ],
  },
  {
    subject: "الكتابة الإبداعية",
    rows: [
      {
        label: "المقرر حتى الآن",
        value:
          "من بداية المادة إلى «Elements of Creative Writing»، والوقوف عند «Choosing a Name» في الصفحة ٤٠.",
      },
      {
        label: "الامتحان",
        value:
          "أسئلة مقالية فقط: عشرة أسئلة يجيب الطالب منها سبعة، وحجم كل إجابة على قدر السؤال، ولا يوجد سؤال على القصة القصيرة.",
      },
    ],
  },
  {
    subject: "الأدب العالمي",
    rows: [
      { label: "المقرر حتى الآن", value: "التحديد الذي أرسله الدكتور." },
      { label: "الامتحان", value: "أسئلة مقالية." },
    ],
  },
  {
    subject: "تحليل الأسلوب",
    rows: [
      { label: "المقرر حتى الآن", value: "حتى الفصل الرابع." },
      { label: "الشرح", value: "شروح مصوّرة منشورة على المنصة." },
      { label: "الامتحان", value: UNKNOWN_EXAM },
    ],
  },
];

export function getScopeForSubject(subjectTitle: string): SubjectScope | undefined {
  const target = normalizeArabic(subjectTitle);
  return subjectScopes.find(
    (scope) => normalizeArabic(scope.subject) === target,
  );
}
