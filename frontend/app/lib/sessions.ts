// جلسات مذاكرة سيرفر الديسكورد.
//
// إضافة جلسة جديدة = عنصر واحد هنا في أول المصفوفة. الصفحة بتحسب الإجماليات
// من المصفوفة نفسها، فمفيش حاجة تانية تتعدّل.
//
// لو لسه مش عارف وقت النهاية أو عدد الأعضاء، سيب الحقل مش موجود (أو حطه
// undefined) والصفحة بتعرض «—» بدل ما تخمّن. املاها بعدين وهو شغال.

import { arabicNumber } from "./format";

export type StudySession = {
  /** اليوم بصيغة YYYY-MM-DD. */
  date: string;
  /**
   * "done" جلسة خلصت، فبنودها بتتعلم عليها صح. "upcoming" جلسة لسه،
   * فبنودها خطة والمربعات فاضية لحد ما تخلص.
   */
  status: "done" | "upcoming";
  /** الساعة اللي بدأت فيها (٢٤ ساعة). */
  startHour: number;
  /** الساعة اللي خلصت فيها. سيبه فاضي لو لسه مش معروف. */
  endHour?: number;
  /** عدد اللي حضروا. سيبه فاضي لو لسه مش معروف. */
  members?: number;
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
    date: "2026-12-19",
    status: "upcoming",
    startHour: 18,
    // TODO: وقت النهاية وعدد الأعضاء لسه مش معروفين — املا الدول لما تعرفهم.
    endHour: undefined,
    members: undefined,
    topic: "علم النحو والصرف",
    covered: [
      "Lecture 1, Dr. Noha",
      "Lecture 2, Dr. Noha",
      "Lecture 3, Dr. Noha",
      "Lecture 4, Dr. Noha",
      "Lecture 5 notes",
      "Syntax & Hierarchical structure - Bonus Material",
    ],
  },
  {
    date: "2026-12-18",
    status: "done",
    startHour: 18,
    // TODO: وقت النهاية وعدد الأعضاء لسه مش معروفين — املا الدول لما تعرفهم.
    endHour: undefined,
    members: undefined,
    topic: "تحليل الأسلوب",
    covered: [
      "الفصل الأول",
      "الفصل الثاني",
      "الفصل الثالث",
      "الفصل الرابع",
    ],
  },
  {
    date: "2026-12-17",
    status: "done",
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

/** مدة الجلسة بالساعات، محسوبة من البداية والنهاية. null لو النهاية مش معروفة. */
export function sessionHours(session: StudySession): number | null {
  if (typeof session.endHour !== "number") return null;

  const span = session.endHour - session.startHour;
  return span > 0 ? span : span + 24;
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
  /** عدد البنود اللي اتذاكرت في كل الجلسات. */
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

    coveredItems += session.covered.length;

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
