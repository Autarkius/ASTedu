// أدوات صغيرة للوحة الجلسات: نسخة من الجلسة، وجلسة فاضية جديدة.

import type { StudySession } from "../lib/sessions";

export const SESSIONS_API = "https://as-tedu.vercel.app/api/sessions";
export const PASSWORD_KEY = "fawzy-sessions-admin";

export const HOURS = Array.from({ length: 24 }, (_, hour) => hour);

/** تاريخ النهاردة بصيغة YYYY-MM-DD بتوقيت المتصفح. */
export function todayISO() {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function emptySession(): StudySession {
  return {
    id: crypto.randomUUID(),
    date: todayISO(),
    status: "upcoming",
    startHour: 18,
    endHour: null,
    members: null,
    topic: "",
    covered: [],
    note: null,
  };
}

/** نسخة مستقلة، عشان التعديل ما يلمسش القائمة الأصلية قبل الحفظ. */
export function cloneSession(session: StudySession): StudySession {
  return {
    ...session,
    covered: session.covered.map((item) => ({ ...item })),
  };
}
