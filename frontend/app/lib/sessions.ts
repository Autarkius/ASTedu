// جلسات مذاكرة سيرفر الديسكورد.
//
// المصدر الحقيقي بقى قاعدة البيانات، وصفحة /sessions بتقرأ منها وقت الطلب.
// المصفوفة اللي تحت (seedSessions) بقت النسخة الاحتياطية: الصفحة بتعرضها
// لو الـ API وقع أو لسه محدش حفظ حاجة من لوحة الإدارة.
//
// الإضافة والتعديل والحذف من /admin، مش من الكود.

import { arabicNumber } from "./format";

/** بند واحد في الجلسة، وله علامة صح لوحده. */
export type CoveredItem = {
  text: string;
  done: boolean;
};

export type StudySession = {
  /** معرّف ثابت، بيتولّد في لوحة الإدارة. */
  id: string;
  /** اليوم بصيغة YYYY-MM-DD. */
  date: string;
  /**
   * "done" جلسة خلصت، "upcoming" جلسة لسه. الحالة بتتحكم في الشارة
   * وفي حساب الإجماليات، لكن علامة الصح لكل بند بقت لوحدها (done).
   */
  status: "done" | "upcoming";
  /** الساعة اللي بدأت فيها (٢٤ ساعة). */
  startHour: number;
  /** الساعة اللي خلصت فيها. null لو لسه مش معروفة. */
  endHour?: number | null;
  /** عدد اللي حضروا. null لو لسه مش معروف. */
  members?: number | null;
  /** اسم المادة أو الكتاب. */
  topic: string;
  /** اللي اتذاكر في الجلسة، كل بند في سطر بيتحوّل لعلامة صح. */
  covered: CoveredItem[];
  /** سطر اختياري عن الجلسة. */
  note?: string | null;
};

/** الأحدث فوق. ده الترتيب اللي الصفحة بتعرضه. */
export const seedSessions: StudySession[] = [
  {
    id: "seed-2026-12-19",
    date: "2026-12-19",
    status: "upcoming",
    startHour: 18,
    endHour: null,
    members: null,
    topic: "علم النحو والصرف",
    covered: [
      { text: "Lecture 1, Dr. Noha", done: false },
      { text: "Lecture 2, Dr. Noha", done: false },
      { text: "Lecture 3, Dr. Noha", done: false },
      { text: "Lecture 4, Dr. Noha", done: false },
      { text: "Lecture 5 notes", done: false },
      { text: "Syntax & Hierarchical structure - Bonus Material", done: false },
    ],
  },
  {
    id: "seed-2026-12-18",
    date: "2026-12-18",
    status: "done",
    startHour: 18,
    endHour: null,
    members: null,
    topic: "تحليل الأسلوب",
    covered: [
      { text: "الفصل الأول", done: true },
      { text: "الفصل الثاني", done: true },
      { text: "الفصل الثالث", done: true },
      { text: "الفصل الرابع", done: true },
    ],
  },
  {
    id: "seed-2026-12-17",
    date: "2026-12-17",
    status: "done",
    startHour: 18,
    endHour: 21,
    members: 3,
    topic: "Grammar in Context",
    covered: [
      { text: "The first chapter", done: true },
      { text: "The second chapter", done: true },
      { text: "The third chapter", done: true },
      { text: "The fourth chapter", done: true },
      { text: "The fifth chapter", done: true },
    ],
  },
];

/** مدة الجلسة بالساعات، محسوبة من البداية والنهاية. null لو النهاية مش معروفة. */
export function sessionHours(session: StudySession): number | null {
  if (typeof session.endHour !== "number") return null;

  const span = session.endHour - session.startHour;
  return span > 0 ? span : span + 24;
}

/** عدد البنود اللي اتعلم عليها صح في الجلسة. */
export function tickedCount(session: StudySession): number {
  return session.covered.filter((item) => item.done).length;
}

export type SessionTotals = {
  /** عدد الجلسات اللي خلصت. */
  sessions: number;
  /** عدد الجلسات الجاية. */
  upcoming: number;
  /** مجموع ساعات الجلسات اللي نهايتها معروفة. */
  hours: number;
  /** عدد الجلسات اللي نهايتها معروفة. */
  timedSessions: number;
  /** عدد البنود اللي اتعلم عليها صح. */
  coveredItems: number;
  /** متوسط الحضور في الجلسات اللي عددها معروف. */
  averageMembers: number | null;
  /** أكبر عدد حضروا في جلسة واحدة. */
  bestAttendance: number | null;
};

export function sessionTotals(sessions: StudySession[]): SessionTotals {
  let hours = 0;
  let timedSessions = 0;
  let coveredItems = 0;
  let members = 0;
  let countedMembers = 0;
  let bestAttendance: number | null = null;
  let done = 0;
  let upcoming = 0;

  for (const session of sessions) {
    coveredItems += tickedCount(session);

    if (session.status === "upcoming") {
      upcoming += 1;
      continue;
    }

    done += 1;

    const duration = sessionHours(session);
    if (duration !== null) {
      hours += duration;
      timedSessions += 1;
    }

    if (typeof session.members === "number") {
      members += session.members;
      countedMembers += 1;
      bestAttendance =
        bestAttendance === null
          ? session.members
          : Math.max(bestAttendance, session.members);
    }
  }

  return {
    sessions: done,
    upcoming,
    hours,
    timedSessions,
    coveredItems,
    averageMembers: countedMembers
      ? Math.round((members / countedMembers) * 10) / 10
      : null,
    bestAttendance,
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

/** الساعة بالعربي مع صباحًا/مساءً. */
export function hourLabel(hour: number) {
  const suffix = hour < 12 ? "صباحًا" : "مساءً";
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  return `${arabicNumber(twelve)} ${suffix}`;
}

/** «٦ لـ ٩ مساءً»، أو «من ٦ مساءً» لو النهاية لسه مش معروفة. */
export function sessionWindow(session: StudySession) {
  if (typeof session.endHour !== "number") {
    return `من ${hourLabel(session.startHour)}`;
  }

  const start = hourLabel(session.startHour);
  const end = hourLabel(session.endHour);
  const startSuffix = session.startHour < 12 ? "صباحًا" : "مساءً";
  const endSuffix = session.endHour < 12 ? "صباحًا" : "مساءً";

  return startSuffix === endSuffix
    ? `${arabicNumber(session.startHour % 12 || 12)} لـ ${end}`
    : `${start} لـ ${end}`;
}
