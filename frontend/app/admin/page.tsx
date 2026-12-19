"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { arabicNumber } from "../lib/format";
import {
  sessionDate,
  sessionWindow,
  seedSessions,
  type StudySession,
} from "../lib/sessions";
import SessionForm from "./SessionForm";
import {
  PASSWORD_KEY,
  SESSIONS_API,
  cloneSession,
  emptySession,
} from "./session-draft";

type Notice = { kind: "ok" | "err"; text: string } | null;

export default function AdminPage() {
  const [password, setPassword] = useState<string | null>(null);
  const [typedPassword, setTypedPassword] = useState("");
  const [booting, setBooting] = useState(true);
  const [sessions, setSessions] = useState<StudySession[] | null>(null);
  const [fromSeed, setFromSeed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<StudySession | null>(null);
  const [formError, setFormError] = useState("");
  // مين مستني تأكيد: معرّف جلسة، أو "restore" للاسترجاع.
  const [confirming, setConfirming] = useState<string | null>(null);

  function signOut() {
    window.localStorage.removeItem(PASSWORD_KEY);
    setPassword(null);
    setSessions(null);
    setEditing(null);
    setDraft(null);
    setNotice(null);
    setTypedPassword("");
  }

  // ---- قراءة الجلسات -------------------------------------------------------
  const load = useCallback(async () => {
    const res = await fetch(SESSIONS_API, { cache: "no-store" });
    if (!res.ok) throw new Error(`read ${res.status}`);
    const data = (await res.json()) as { sessions?: StudySession[] | null };

    if (Array.isArray(data.sessions)) {
      setSessions(data.sessions.map(cloneSession));
      setFromSeed(false);
    } else {
      // محدش حفظ من اللوحة لسه: بنبدأ من الجلسات اللي في الكود.
      setSessions(seedSessions.map(cloneSession));
      setFromSeed(true);
    }
  }, []);

  // ---- الدخول --------------------------------------------------------------
  const signIn = useCallback(
    async (candidate: string, quiet = false) => {
      setBusy(true);
      if (!quiet) setNotice(null);
      try {
        const res = await fetch(`${SESSIONS_API}/login`, {
          method: "POST",
          headers: { Authorization: `Bearer ${candidate}` },
        });
        if (res.status === 401) {
          window.localStorage.removeItem(PASSWORD_KEY);
          setPassword(null);
          if (!quiet) setNotice({ kind: "err", text: "الباسورد غلط." });
          return;
        }
        if (!res.ok) throw new Error(`login ${res.status}`);

        window.localStorage.setItem(PASSWORD_KEY, candidate);
        setPassword(candidate);
        await load();
        setNotice({ kind: "ok", text: "أهلاً بيك." });
      } catch {
        setNotice({ kind: "err", text: "مش قادر أوصل للسيرفر. جرب تاني." });
      } finally {
        setBusy(false);
        setBooting(false);
      }
    },
    [load],
  );

  useEffect(() => {
    const saved = window.localStorage.getItem(PASSWORD_KEY);
    if (!saved) {
      setBooting(false);
      return;
    }
    void signIn(saved, true);
  }, [signIn]);

  // ---- الحفظ ---------------------------------------------------------------
  const save = useCallback(
    async (next: StudySession[], message: string) => {
      if (!password) return false;
      setBusy(true);
      setNotice(null);
      try {
        const res = await fetch(SESSIONS_API, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${password}`,
          },
          body: JSON.stringify({ sessions: next }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          error?: string;
          sessions?: StudySession[];
        };

        if (res.status === 401) {
          signOut();
          setNotice({ kind: "err", text: "الجلسة انتهت. ادخل تاني." });
          return false;
        }
        if (!res.ok) {
          setNotice({ kind: "err", text: data.error || "مش قادر أحفظ." });
          return false;
        }

        setSessions((data.sessions ?? next).map(cloneSession));
        setFromSeed(false);
        setNotice({ kind: "ok", text: message });
        return true;
      } catch {
        setNotice({
          kind: "err",
          text: "مش قادر أوصل للسيرفر. التعديل لسه مش محفوظ.",
        });
        return false;
      } finally {
        setBusy(false);
      }
    },
    [password],
  );

  // ---- الأفعال -------------------------------------------------------------
  function startNew() {
    setDraft(emptySession());
    setEditing("new");
    setFormError("");
    setNotice(null);
  }

  function startEdit(session: StudySession) {
    setDraft(cloneSession(session));
    setEditing(session.id);
    setFormError("");
    setNotice(null);
  }

  function cancelEdit() {
    setEditing(null);
    setDraft(null);
    setFormError("");
  }

  async function submitDraft() {
    if (!draft || !sessions) return;

    const topic = draft.topic.trim();
    if (!topic) {
      setFormError("اكتب اسم المادة الأول.");
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.date)) {
      setFormError("اختار التاريخ.");
      return;
    }

    const clean: StudySession = {
      ...draft,
      topic,
      covered: draft.covered
        .map((item) => ({ text: item.text.trim(), done: item.done }))
        .filter((item) => item.text.length > 0),
      note: draft.note?.trim() ? draft.note.trim() : null,
    };

    const next =
      editing === "new"
        ? [clean, ...sessions]
        : sessions.map((session) =>
            session.id === clean.id ? clean : session,
          );

    const ok = await save(
      next,
      editing === "new" ? "الجلسة اتضافت." : "التعديل اتحفظ.",
    );
    if (ok) cancelEdit();
  }

  async function remove(session: StudySession) {
    if (!sessions) return;
    setConfirming(null);

    const next = sessions.filter((item) => item.id !== session.id);
    await save(next, "الجلسة اتحذفت.");
    if (editing === session.id) cancelEdit();
  }

  async function move(index: number, direction: -1 | 1) {
    if (!sessions) return;
    const target = index + direction;
    if (target < 0 || target >= sessions.length) return;

    const next = [...sessions];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    await save(next, "الترتيب اتغير.");
  }

  async function restore() {
    if (!password) return;
    setConfirming(null);
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch(`${SESSIONS_API}/restore`, {
        method: "POST",
        headers: { Authorization: `Bearer ${password}` },
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        sessions?: StudySession[];
      };
      if (res.status === 401) {
        signOut();
        setNotice({ kind: "err", text: "الجلسة انتهت. ادخل تاني." });
        return;
      }
      if (!res.ok) {
        setNotice({ kind: "err", text: data.error || "مفيش نسخة قديمة." });
        return;
      }
      setSessions((data.sessions ?? []).map(cloneSession));
      setFromSeed(false);
      setEditing(null);
      setDraft(null);
      setNotice({ kind: "ok", text: "رجعت للنسخة اللي قبل آخر حفظ." });
    } catch {
      setNotice({ kind: "err", text: "مش قادر أوصل للسيرفر." });
    } finally {
      setBusy(false);
    }
  }

  // ---- الشاشات -------------------------------------------------------------
  if (booting) {
    return (
      <main className="flex-1 pb-24">
        <div className="mx-auto w-full max-w-3xl px-6 pt-16 lg:px-8">
          <p className="text-[13px] text-ink-soft">لحظة…</p>
        </div>
      </main>
    );
  }

  if (!password) {
    return (
      <main className="flex-1 pb-24">
        <div className="mx-auto w-full max-w-md px-6 pt-14 lg:px-8">
          <nav
            aria-label="مسار التصفح"
            className="flex items-center gap-2 text-xs text-ink-soft"
          >
            <Link
              href="/"
              className="transition-colors duration-200 hover:text-brand"
            >
              الرئيسية
            </Link>
            <span className="text-brass" aria-hidden="true">
              ·
            </span>
            <span className="text-ink">لوحة الجلسات</span>
          </nav>

          <div className="st-card mt-6 p-6">
            <h1 className="st-h2 text-2xl">
              <span className="st-hl">لوحة الجلسات</span>
            </h1>
            <p className="mt-4 text-[13px] leading-8 text-ink-soft">
              اكتب باسورد اللوحة عشان تضيف جلسة أو تعدّل واحدة أو تحذف.
              الباسورد بيتخزن في المتصفح ده بس، وبيتطلب تاني لو مسحته.
            </p>

            <form
              className="mt-5 space-y-3"
              onSubmit={(event) => {
                event.preventDefault();
                if (!typedPassword.trim() || busy) return;
                void signIn(typedPassword.trim());
              }}
            >
              <label className="block">
                <span className="mb-1 block text-[11px] text-ink-soft">
                  الباسورد
                </span>
                <input
                  type="password"
                  dir="ltr"
                  autoComplete="current-password"
                  value={typedPassword}
                  onChange={(event) => setTypedPassword(event.target.value)}
                  className="st-input w-full px-3 py-2 text-left text-[14px] text-ink outline-none"
                />
              </label>
              <button
                type="submit"
                disabled={busy || !typedPassword.trim()}
                className="st-btn st-btn-coral h-11 w-full text-[14px] disabled:opacity-60"
              >
                {busy ? "بيدخل…" : "دخول"}
              </button>
            </form>

            {notice && notice.kind === "err" && (
              <p className="mt-4 rounded-xl border-[2.5px] border-ink bg-danger-bg px-4 py-2.5 text-[12px] text-ink">
                {notice.text}
              </p>
            )}
          </div>
        </div>
      </main>
    );
  }

  const list = sessions ?? [];

  return (
    <main className="flex-1 pb-24">
      <div className="mx-auto w-full max-w-3xl px-6 pt-10 lg:px-8">
        <nav
          aria-label="مسار التصفح"
          className="flex flex-wrap items-center gap-2 text-xs text-ink-soft"
        >
          <Link
            href="/"
            className="transition-colors duration-200 hover:text-brand"
          >
            الرئيسية
          </Link>
          <span className="text-brass" aria-hidden="true">
            ·
          </span>
          <Link
            href="/sessions"
            className="transition-colors duration-200 hover:text-brand"
          >
            جلسات المذاكرة
          </Link>
          <span className="text-brass" aria-hidden="true">
            ·
          </span>
          <span className="text-ink">لوحة الجلسات</span>
        </nav>

        <div className="mt-6">
          <p className="text-[11px] text-brass">إدارة يدوية</p>
          <h1 className="st-h2 mt-3 text-3xl sm:text-4xl">
            <span className="st-hl st-hl-mint">لوحة الجلسات</span>
          </h1>
          <p className="mt-4 max-w-xl text-[13px] leading-8 text-ink-soft">
            أي حاجة تعملها هنا بتتحفظ على الموقع على طول، وبتظهر لكل زائر في
            صفحة الجلسات. الترتيب من فوق لتحت هو ترتيب العرض.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={startNew}
            disabled={busy || editing === "new"}
            className="st-btn st-btn-coral h-10 px-4 text-[13px] disabled:opacity-60"
          >
            + جلسة جديدة
          </button>
          {confirming === "restore" ? (
            <span className="flex items-center gap-2 rounded-xl border-[2.5px] border-ink bg-danger-bg px-2 py-1">
              <span className="text-[11px]">ترجع للنسخة اللي قبل آخر حفظ؟</span>
              <button
                type="button"
                onClick={() => void restore()}
                disabled={busy}
                className="st-btn h-8 bg-danger px-3 text-[11px] text-paper disabled:opacity-60"
              >
                أيوه، استرجع
              </button>
              <button
                type="button"
                onClick={() => setConfirming(null)}
                className="st-btn st-btn-ghost-soft h-8 px-3 text-[11px]"
              >
                إلغاء
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming("restore")}
              disabled={busy}
              className="st-btn st-btn-ghost-soft h-10 px-4 text-[12px] disabled:opacity-60"
            >
              استرجاع آخر نسخة
            </button>
          )}
          <Link
            href="/sessions"
            className="st-btn st-btn-ghost-soft h-10 px-4 text-[12px]"
          >
            شوف الصفحة
          </Link>
          <button
            type="button"
            onClick={signOut}
            className="st-btn st-btn-ghost-soft h-10 px-4 text-[12px]"
          >
            خروج
          </button>
        </div>

        {notice && (
          <p
            role="status"
            className={`mt-4 rounded-xl border-[2.5px] border-ink px-4 py-2.5 text-[12px] ${
              notice.kind === "ok" ? "bg-mint" : "bg-danger-bg"
            }`}
          >
            {notice.text}
          </p>
        )}

        {fromSeed && (
          <p className="mt-4 rounded-xl border-[2.5px] border-ink bg-sun px-4 py-2.5 text-[12px] leading-6">
            دي الجلسات اللي في الكود دلوقتي. أول ما تحفظ أي تعديل، النسخة دي
            بتبقى هي المحفوظة على الموقع.
          </p>
        )}

        {editing === "new" && draft && (
          <div className="mt-5">
            <SessionForm
              value={draft}
              onChange={setDraft}
              onSave={() => void submitDraft()}
              onCancel={cancelEdit}
              busy={busy}
              isNew
              error={formError}
            />
          </div>
        )}

        <section className="mt-6">
          <h2 className="flex items-center gap-3 font-display text-xl">
            <span
              className="inline-block h-3 w-3 shrink-0 rounded-full border-[2.5px] border-ink bg-coral"
              aria-hidden="true"
            />
            الجلسات ({arabicNumber(list.length)})
          </h2>

          {list.length === 0 ? (
            <p className="st-card mt-4 p-6 text-[13px] leading-8 text-ink-soft">
              مفيش جلسات. اضغط «جلسة جديدة» وزوّد أول واحدة.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {list.map((session, index) => (
                <div key={session.id} className="st-card p-4 sm:p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border-[2.5px] border-ink px-2.5 py-0.5 text-[10px] font-semibold ${
                        session.status === "upcoming" ? "bg-sun" : "bg-mint"
                      }`}
                    >
                      {session.status === "upcoming" ? "جاية" : "خلصت"}
                    </span>
                    <span className="text-[11px] text-ink-soft">
                      {sessionDate(session.date)}
                    </span>
                    <span className="rounded-full border-[2.5px] border-ink bg-parchment px-2.5 py-0.5 text-[10px] font-semibold text-ink-soft">
                      {sessionWindow(session)}
                    </span>
                  </div>

                  <p
                    dir="auto"
                    className="mt-2 font-display text-[17px] leading-7"
                  >
                    {session.topic}
                  </p>
                  <p className="mt-1 text-[11px] text-ink-soft">
                    {arabicNumber(
                      session.covered.filter((item) => item.done).length,
                    )}{" "}
                    من {arabicNumber(session.covered.length)} بنود متعلّمة
                    {typeof session.members === "number"
                      ? ` · ${arabicNumber(session.members)} أعضاء`
                      : " · الأعضاء —"}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        editing === session.id
                          ? cancelEdit()
                          : startEdit(session)
                      }
                      disabled={busy}
                      className="st-btn st-btn-ghost-soft h-9 px-3 text-[12px] disabled:opacity-60"
                    >
                      {editing === session.id ? "إلغاء" : "تعديل"}
                    </button>
                    <button
                      type="button"
                      onClick={() => void move(index, -1)}
                      disabled={busy || index === 0}
                      aria-label="طلّع الجلسة لفوق"
                      className="st-icon-btn h-9 w-9 text-[14px] disabled:opacity-40"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      onClick={() => void move(index, 1)}
                      disabled={busy || index === list.length - 1}
                      aria-label="نزّل الجلسة لتحت"
                      className="st-icon-btn h-9 w-9 text-[14px] disabled:opacity-40"
                    >
                      ↓
                    </button>
                    {confirming === session.id ? (
                      <span className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void remove(session)}
                          disabled={busy}
                          className="st-btn h-9 bg-danger px-3 text-[12px] text-paper disabled:opacity-60"
                        >
                          أيوه، احذف
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirming(null)}
                          className="st-btn st-btn-ghost-soft h-9 px-3 text-[12px]"
                        >
                          إلغاء
                        </button>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirming(session.id)}
                        disabled={busy}
                        className="st-btn h-9 bg-danger-bg px-3 text-[12px] text-ink disabled:opacity-60"
                      >
                        حذف
                      </button>
                    )}
                  </div>

                  {editing === session.id && draft && (
                    <div className="mt-4 border-t-[3px] border-ink pt-4">
                      <SessionForm
                        value={draft}
                        onChange={setDraft}
                        onSave={() => void submitDraft()}
                        onCancel={cancelEdit}
                        busy={busy}
                        error={formError}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
