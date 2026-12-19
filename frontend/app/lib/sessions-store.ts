// قراءة الجلسات من الـ API وقت الطلب، والرجوع للنسخة الاحتياطية لو حصلت مشكلة.
import { seedSessions, type StudySession } from "./sessions";

export const SESSIONS_API = "https://as-tedu.vercel.app/api/sessions";

export type SessionsFeed = {
  sessions: StudySession[];
  /** true لو البيانات جاية من قاعدة البيانات. */
  live: boolean;
};

export async function loadSessions(): Promise<SessionsFeed> {
  try {
    const res = await fetch(SESSIONS_API, { cache: "no-store" });
    if (!res.ok) throw new Error(`sessions ${res.status}`);

    const data = (await res.json()) as { sessions?: StudySession[] | null };

    // sessions = null معناها محدش حفظ من اللوحة لسه، فبنعرض النسخة الاحتياطية.
    // أما [] فمعناها إنه مسح كل الجلسات، وده لازم يظهر فاضي زي ما هو.
    if (Array.isArray(data.sessions)) {
      return { sessions: data.sessions, live: true };
    }
    return { sessions: seedSessions, live: false };
  } catch {
    return { sessions: seedSessions, live: false };
  }
}
