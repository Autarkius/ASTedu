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
  /** عدد اللي حضروا. */
  members: number;
  /** اسم المادة أو الكتاب. */
  topic: string;
  /** اللي اتذاكر في الجلسة، كل بند في سطر بيتحوّل لعلامة صح. */
  covered: string[];
  /** سطر اختياري عن الجلسة. */
  note?: string;
};

// الأحدث فوق. الترتيب على الشاشة بيطلع من هنا زي ما هو.
export const studySessions: StudySession[] = [
  {
    date: "2026-12-17",
    startHour: 18,
    endHour: 21,
    members: 3,
    topic: "Grammar in Context",
    covered: [
      "The first chapter",
      "The second chapter",
      "The third chapter",
      "The fourth chapter",
      "The fifth chapter",
    ],
  },
];

/** مدة الجلسة بالساعات، محسوبة من البداية والنهاية مش مخزّنة. */
export function sessionHours(session: StudySession) {
  const span = session.endHour - session.startHour;
  return span > 0 ? span : span + 24;
}

export type SessionTotals = {
  sessions: number;
  hours: number;
  /** عدد البنود اللي اتذاكرت في كل الجلسات. */
  coveredItems: number;
  /** متوسط عدد الحضور في الجلسة. */
  averageMembers: number;
  /** أكبر عدد حضروا في جلسة واحدة. */
  bestAttendance: number;
};

export function sessionTotals(sessions: StudySession[]): SessionTotals {
  const totals = sessions.reduce(
    (accumulator, session) => {
      return {
        hours: accumulator.hours + sessionHours(session),
        coveredItems: accumulator.coveredItems + session.covered.length,
        members: accumulator.members + session.members,
        bestAttendance: Math.max(accumulator.bestAttendance, session.members),
      };
    },
    { hours: 0, coveredItems: 0, members: 0, bestAttendance: 0 },
  );

  return {
    sessions: sessions.length,
    hours: totals.hours,
    coveredItems: totals.coveredItems,
    averageMembers: sessions.length
      ? Math.round((totals.members / sessions.length) * 10) / 10
      : 0,
    bestAttendance: totals.bestAttendance,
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
