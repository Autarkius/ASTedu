"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CloseIcon, SearchIcon } from "./Components/Icons";
import ExamCountdown from "./Components/ExamCountdown";
import { hasQuiz } from "./lib/quizzes/catalog";
import {
  normalizeArabic,
  ordinal,
  subjectCount,
  summaryCount,
} from "./lib/format";

const API_URL = "https://as-tedu.vercel.app";

type Subject = {
  title: string;
  prof: string;
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadSubjects() {
      try {
        const res = await fetch(`${API_URL}/subjects`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Request failed");
        const list: Subject[] = await res.json();
        if (controller.signal.aborted) return;
        setSubjects(list);

        const results = await Promise.allSettled(
          list.map(async (subject) => {
            const response = await fetch(
              `${API_URL}/subjects/${encodeURIComponent(subject.title)}/summaries`,
              { signal: controller.signal },
            );
            if (!response.ok) throw new Error("Request failed");
            const summaries = (await response.json()) as unknown[];
            return [subject.title, summaries.length] as const;
          }),
        );
        if (controller.signal.aborted) return;

        const nextCounts: Record<string, number> = {};
        for (const result of results) {
          if (result.status === "fulfilled") {
            const [title, count] = result.value;
            nextCounts[title] = count;
          }
        }
        setCounts(nextCounts);
        setLoading(false);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError(true);
        setLoading(false);
      }
    }

    loadSubjects();
    return () => controller.abort();
  }, [attempt]);

  const filtered = useMemo(() => {
    const words = normalizeArabic(query).split(/\s+/).filter(Boolean);
    return subjects
      .map((subject, index) => ({ subject, index }))
      .filter(({ subject }) => {
        if (words.length === 0) return true;
        const name = normalizeArabic(subject.title);
        return words.every((word) => name.includes(word));
      });
  }, [query, subjects]);

  const totalSummaries = useMemo(
    () => Object.values(counts).reduce((total, count) => total + count, 0),
    [counts],
  );

  return (
    <main className="flex-1 pb-24">
      <section className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="pb-12 pt-10 text-center sm:pt-14">
          <p className="st-chip st-chip-lilac px-4 py-1.5 text-[12px]">
            أرشيف عم فوزي القط
          </p>

          <div className="group relative mx-auto mt-9 w-full max-w-xl">
            {/* One wink: the cat peeks over the top edge of the search field.
                Absolutely placed, so it never moves the page around. */}
            <img
              src="/cat-head.png"
              alt=""
              aria-hidden="true"
              width={261}
              height={240}
              draggable={false}
              className="pointer-events-none absolute -top-[34px] end-6 z-20 h-[52px] w-auto -rotate-6 select-none transition-transform duration-300 ease-out group-hover:-translate-y-1 group-focus-within:-translate-y-1"
            />

            <form
              role="search"
              onSubmit={(event) => event.preventDefault()}
              className="relative z-10 w-full"
            >
              <label className="relative block">
                <span className="sr-only">ابحث عن مادة</span>
                <SearchIcon className="pointer-events-none absolute start-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-ink" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="ابحث باسم المادة"
                  className="st-input h-14 w-full ps-12 pe-12 text-base font-medium"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="مسح البحث"
                    className="absolute end-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-ink transition-colors hover:text-coral"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                )}
              </label>
            </form>
          </div>

          <div className="mx-auto mt-2 w-full max-w-2xl">
            <ExamCountdown />
          </div>

          <Link
            href="/holes"
            className="mx-auto mt-5 flex w-full max-w-2xl items-center gap-3 rounded-2xl border-[3px] border-ink bg-parchment px-4 py-3 text-right shadow-[5px_5px_0_var(--ink)] transition-transform duration-150 hover:-translate-y-0.5"
          >
            <img
              src="/cat-head.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="h-12 w-12 shrink-0 -rotate-6 select-none"
            />
            <span className="min-w-0 flex-1">
              <span className="block font-display text-[15px] leading-tight text-ink">
                لعبة جديدة: ادي فوزي على دماغه
              </span>
              <span className="mt-1 block text-[11.5px] leading-5 text-ink-soft">
                دوس على فوزي كل ما يطلّع من حفرة، قبل ما ينزل.
              </span>
            </span>
            <span className="st-chip st-chip-sun shrink-0 px-3 py-1 text-[12px]">
              العب
            </span>
          </Link>

          {!loading && !error && subjects.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-[12px]">
              <span className="st-chip st-chip-sun">
                {subjectCount(subjects.length)}
              </span>
              {totalSummaries > 0 && (
                <span className="st-chip st-chip-mint">
                  {summaryCount(totalSummaries)}
                </span>
              )}
              <span className="st-chip st-chip-paper">PDF وصور</span>
            </div>
          )}
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-6xl px-6 lg:px-8"
        aria-labelledby="subjects-heading"
      >
        <div className="flex flex-col items-start gap-3 pb-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="st-tag">الأرشيف</p>
            <p className="st-chip">
              {loading
                ? "جارٍ التحميل"
                : query
                  ? subjectCount(filtered.length)
                  : subjectCount(subjects.length)}
            </p>
          </div>
          <h2
            id="subjects-heading"
            className="st-h2 text-[32px] sm:text-[42px]"
          >
            <span className="st-hl">المواد المتاحة</span>
          </h2>
        </div>

        {loading ? (
          <ul
            className="st-grid mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            aria-hidden="true"
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <li
                key={index}
                className="st-card min-h-[252px] animate-pulse p-7"
              >
                <div className="h-7 w-9 rounded-md bg-ink/15" />
                <div className="mt-12 h-6 w-3/4 rounded bg-ink/15" />
                <div className="mt-3 h-3 w-1/3 rounded bg-ink/10" />
                <div className="mt-12 h-[3px] w-full bg-ink/10" />
              </li>
            ))}
          </ul>
        ) : error ? (
          <div className="st-card mt-4 flex flex-col items-center px-6 py-16 text-center">
            <p className="st-h2 text-2xl">تعذّر تحميل المواد</p>
            <p className="mt-3 text-sm text-ink-soft">
              تحقّق من اتصالك ثم حاول مرة أخرى.
            </p>
            <button
              type="button"
              onClick={() => {
                setError(false);
                setLoading(true);
                setAttempt((value) => value + 1);
              }}
              className="st-btn mt-7 h-11 px-6 text-sm"
            >
              أعد المحاولة
            </button>
          </div>
        ) : subjects.length === 0 ? (
          <div className="st-card mt-4 flex flex-col items-center px-6 py-16 text-center">
            <p className="st-h2 text-2xl">لا توجد مواد في الأرشيف بعد</p>
            <p className="mt-3 text-sm text-ink-soft">
              ابدأ بإضافة أول ملخّص، وسيظهر هنا.
            </p>
            <Link href="/add" className="st-btn mt-7 h-11 px-6 text-sm">
              أضف ملخّصاً
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="st-card mt-4 flex flex-col items-center px-6 py-16 text-center">
            <p className="st-h2 text-2xl">لا توجد مادة بهذا الاسم</p>
            <p className="mt-3 text-sm text-ink-soft">
              جرّب كلمة أخرى، أو تصفّح المواد كلها.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="st-btn st-btn-ghost mt-7 h-11 px-6 text-sm"
            >
              عرض كل المواد
            </button>
          </div>
        ) : (
          <ul className="st-grid mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(({ subject, index }) => {
              const count = counts[subject.title];
              return (
                <li key={subject.title}>
                  <Link
                    href={`/${encodeURIComponent(subject.title)}`}
                    className="st-card st-lift group relative flex min-h-[252px] flex-col overflow-hidden p-7"
                  >
                    <div className="relative flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="st-chip st-chip-mint h-8 min-w-9 justify-center px-2 font-display text-[13px]">
                          {ordinal(index + 1)}
                        </span>
                        {hasQuiz(subject.title) && (
                          <span className="st-chip st-chip-sun px-2 py-[3px] text-[10px]">
                            Q
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="relative mt-8">
                      <h3 className="font-display text-[26px] leading-[1.45] text-ink">
                        {subject.title}
                      </h3>
                    </div>

                    <div className="relative mt-auto flex items-center justify-between gap-3 border-t-[2.5px] border-ink pt-4 text-[12.5px]">
                      <span className="font-semibold text-ink-soft">
                        {count !== undefined
                          ? summaryCount(count)
                          : "تصفّح الملخّصات"}
                      </span>
                      <span className="font-display font-bold text-coral underline decoration-[2.5px] underline-offset-4">
                        استعراض المادة
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mx-auto mt-16 w-full max-w-6xl px-6 lg:px-8">
        <div className="st-panel relative overflow-hidden px-7 py-12 text-center sm:px-12 sm:py-14">
          <div className="relative mx-auto max-w-2xl">
            <p className="st-tag">مساهمة في الأرشيف</p>
            <h2 className="st-h2 mt-5 text-balance text-[28px] text-paper sm:text-4xl">
              لديك ملخّص تريد مشاركته؟
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-paper/75">
              ارفع ملفات PDF أو الصور، وستظهر مباشرة في أرشيف المادة التي
              تختارها.
            </p>
            <Link href="/add" className="st-btn mt-8 h-12 px-8 text-sm">
              أضف ملخّصاً
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
