// جلسات مذاكرة سيرفر الديسكورد.
//
// إضافة جلسة جديدة = سطر واحد هنا في أول المصفوفة. الصفحة بتحسب الإجماليات
// من المصفوفة نفسها، فمفيش حاجة تانية تتعدّل.

import { arabicNumber } from "./format";

export type StudySession = {
  /** اليوم بصيغة YYYY-MM-DD. */
  date: string;
  /** الساعة اللي بدأت فيها (٢٤ ساعة). */
  startHour: number;
  /** الساعة اللي خلصت فيها. */
  endHour: number;
  /** عدد الساعات الفعلية. */
  hours: number;
  /** عدد اللي حضروا. */
  members: number;
  /** اسم المادة أو الكتاب. */
  topic: string;
  /** الفصول اللي اتذاكرت، لو فيه. */
  chapters?: { from: number; to: number };
  /** سطر اختياري عن الجلسة. */
  note?: string;
};

// الأحدث فوق. الترتيب على الشاشة بيطلع من هنا زي ما هو.
export const studySessions: StudySession[] = [
  {
    date: "2026-12-17",
    startHour: 18,
    endHour: 21,
    hours: 3,
    members: 3,
    topic: "Grammar in Context",
    chapters: { from: 1, to: 5 },
  },
];

export type SessionTotals = {
  sessions: number;
  hours: number;
  /** مجموع ساعات الحضور: كل عضو في كل ساعة. */
  memberHours: number;
  /** متوسط عدد الحضور في الجلسة. */
  averageMembers: number;
  /** أكبر عدد حضروا في جلسة واحدة. */
  bestAttendance: number;
  chapters: number;
};

export function sessionTotals(sessions: StudySession[]): SessionTotals {
  const totals = sessions.reduce(
    (accumulator, session) => {
      const chapters = session.chapters
        ? session.chapters.to - session.chapters.from + 1
        : 0;

      return {
        hours: accumulator.hours + session.hours,
        memberHours: accumulator.memberHours + session.hours * session.members,
        members: accumulator.members + session.members,
        bestAttendance: Math.max(accumulator.bestAttendance, session.members),
        chapters: accumulator.chapters + chapters,
      };
    },
    { hours: 0, memberHours: 0, members: 0, bestAttendance: 0, chapters: 0 },
  );

  return {
    sessions: sessions.length,
    hours: totals.hours,
    memberHours: totals.memberHours,
    averageMembers: sessions.length
      ? Math.round((totals.members / sessions.length) * 10) / 10
      : 0,
    bestAttendance: totals.bestAttendance,
    chapters: totals.chapters,
  };
}

const WEEKDAYS = [
  "الأحد",
  "الاثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
  "السبت",
];

const MONTHS = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

/** «الخميس ١٧ ديسمبر ٢٠٢٦» — ثابت مهما كان توقيت السيرفر. */
export function sessionDate(date: string) {
  const parsed = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;

  return `${WEEKDAYS[parsed.getUTCDay()]} ${arabicNumber(
    parsed.getUTCDate(),
  )} ${MONTHS[parsed.getUTCMonth()]} ${arabicNumber(parsed.getUTCFullYear())}`;
}

/** «٦ لـ ٩ مساءً» من ساعات الجلسة. */
export function sessionWindow(session: StudySession) {
  const label = (hour: number) => {
    const suffix = hour < 12 ? "صباحًا" : "مساءً";
    const twelve = hour % 12 === 0 ? 12 : hour % 12;
    return { twelve, suffix };
  };

  const start = label(session.startHour);
  const end = label(session.endHour);

  const twelve = (hour: number) => arabicNumber(hour);

  return start.suffix === end.suffix
    ? `${twelve(start.twelve)} لـ ${twelve(end.twelve)} ${end.suffix}`
    : `${twelve(start.twelve)} ${start.suffix} لـ ${twelve(
        end.twelve,
      )} ${end.suffix}`;
}
