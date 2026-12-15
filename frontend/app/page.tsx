"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CloseIcon, SearchIcon } from "./Components/Icons";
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
        <div className="pb-14 pt-14 text-center sm:pt-20">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-line-strong sm:w-20" aria-hidden />
            <p className="text-[11px] leading-5 text-brass">Astedu Archive</p>
            <span className="h-px w-12 bg-line-strong sm:w-20" aria-hidden />
          </div>

          <div className="group relative mx-auto mt-10 w-full max-w-xl">
            {/* One wink: the cat peeks over the top edge of the search field.
                Absolutely placed, so it never moves the page around. */}
            <img
              src="/cat-head.png"
              alt=""
              aria-hidden="true"
              width={261}
              height={240}
              draggable={false}
              className="pointer-events-none absolute -top-[32px] end-5 z-0 h-[52px] w-auto -rotate-6 select-none transition-transform duration-300 ease-out group-hover:-translate-y-1 group-focus-within:-translate-y-1"
            />

            <form
              role="search"
              onSubmit={(event) => event.preventDefault()}
              className="relative z-10 w-full"
            >
            <label className="relative block">
              <span className="sr-only">ابحث عن مادة</span>
              <SearchIcon className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brass" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ابحث باسم المادة"
                className="h-14 w-full border border-line bg-parchment ps-12 pe-12 text-base text-ink outline-none transition-colors duration-200 placeholder:text-ink-soft/60 hover:border-line-strong focus:border-brass"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="مسح البحث"
                  className="absolute end-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-ink-soft transition-colors hover:text-brand"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              )}
              </label>
            </form>
          </div>

          {!loading && !error && subjects.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11.5px] text-ink-soft">
              <span>{subjectCount(subjects.length)}</span>
              {totalSummaries > 0 && (
                <>
                  <span className="text-brass" aria-hidden>
                    ·
                  </span>
                  <span>{summaryCount(totalSummaries)}</span>
                </>
              )}
              <span className="text-brass" aria-hidden>
                ·
              </span>
              <span>PDF وصور</span>
            </div>
          )}
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-6xl px-6 lg:px-8"
        aria-labelledby="subjects-heading"
      >
        <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
          <div>
            <p className="text-[11px] text-brass">الأرشيف</p>
            <h2
              id="subjects-heading"
              className="mt-1.5 font-display text-3xl text-brand sm:text-[34px]"
            >
              المواد المتاحة
            </h2>
          </div>
          <p className="pb-1 text-xs text-ink-soft">
            {loading
              ? "جارٍ التحميل"
              : query
                ? subjectCount(filtered.length)
                : subjectCount(subjects.length)}
          </p>
        </div>

        {loading ? (
          <ul
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-hidden="true"
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <li
                key={index}
                className="min-h-[252px] animate-pulse border border-line bg-parchment/75 p-7"
              >
                <div className="h-3 w-9 bg-line/80" />
                <div className="mt-14 h-6 w-3/4 bg-line/85" />
                <div className="mt-3 h-3 w-1/3 bg-line/65" />
                <div className="mt-14 h-px w-full bg-line" />
              </li>
            ))}
          </ul>
        ) : error ? (
          <div className="mt-8 flex flex-col items-center border border-line bg-parchment px-6 py-16 text-center">
            <p className="font-display text-2xl text-brand">
              تعذّر تحميل المواد
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              تحقّق من اتصالك ثم حاول مرة أخرى.
            </p>
            <button
              type="button"
              onClick={() => {
                setError(false);
                setLoading(true);
                setAttempt((value) => value + 1);
              }}
              className="mt-7 h-10 border border-brand px-6 text-sm text-brand transition-colors duration-200 hover:bg-brand hover:text-paper"
            >
              أعد المحاولة
            </button>
          </div>
        ) : subjects.length === 0 ? (
          <div className="mt-8 flex flex-col items-center border border-line bg-parchment px-6 py-16 text-center">
            <p className="font-display text-2xl text-brand">
              لا توجد مواد في الأرشيف بعد
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              ابدأ بإضافة أول ملخّص، وسيظهر هنا.
            </p>
            <Link
              href="/add"
              className="mt-7 flex h-10 items-center border border-brand bg-brand px-6 text-sm text-paper transition-colors duration-200 hover:bg-brand-deep"
            >
              أضف ملخّصاً
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-8 flex flex-col items-center border border-line bg-parchment px-6 py-16 text-center">
            <p className="font-display text-2xl text-brand">
              لا توجد مادة بهذا الاسم
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              جرّب كلمة أخرى، أو تصفّح المواد كلها.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-7 h-10 border border-brand px-6 text-sm text-brand transition-colors duration-200 hover:bg-brand hover:text-paper"
            >
              عرض كل المواد
            </button>
          </div>
        ) : (
          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(({ subject, index }) => {
              const count = counts[subject.title];
              return (
                <li key={subject.title}>
                  <Link
                    href={`/${encodeURIComponent(subject.title)}`}
                    className="group relative flex min-h-[252px] flex-col overflow-hidden border border-line bg-parchment p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-brass-soft hover:shadow-[0_24px_50px_-32px_rgba(11,43,32,0.45)]"
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[2px] origin-right scale-x-0 bg-brass transition-transform duration-300 group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                    <span
                      className="pointer-events-none absolute -bottom-4 -end-2 select-none font-display text-[116px] leading-[0.78] tracking-[-0.03em] text-brass/[0.07]"
                      aria-hidden="true"
                    >
                      Aa
                    </span>

                    <div className="relative flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="font-display text-lg leading-none text-brass/80">
                          {ordinal(index + 1)}
                        </span>
                        {hasQuiz(subject.title) && (
                          <span className="border border-brass/35 px-2 py-[3px] text-[10px] leading-none text-brass">
                            Q
                          </span>
                        )}
                      </div>
                      <span
                        className="h-px w-10 bg-line-strong"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="relative mt-10">
                      <h3 className="font-display text-[26px] leading-[1.45] text-brand">
                        {subject.title}
                      </h3>{" "}
                    </div>

                    <div className="relative mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-[12.5px]">
                      <span className="text-ink-soft">
                        {count !== undefined
                          ? summaryCount(count)
                          : "تصفّح الملخّصات"}
                      </span>
                      <span className="font-medium text-brass transition-colors duration-200 group-hover:text-brand">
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

      <section className="mx-auto mt-20 w-full max-w-6xl px-6 lg:px-8">
        <div className="relative overflow-hidden border border-brass/40 bg-brand px-7 py-12 text-center sm:px-12 sm:py-14">
          <span
            className="pointer-events-none absolute inset-2 border border-brass-soft/20"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <p className="text-[11px] text-brass-soft">مساهمة في الأرشيف</p>
            <h2 className="mt-3 text-balance font-display text-3xl leading-[1.45] text-paper sm:text-4xl">
              لديك ملخّص تريد مشاركته؟
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-paper/65">
              ارفع ملفات PDF أو الصور، وستظهر مباشرة في أرشيف المادة التي
              تختارها.
            </p>
            <Link
              href="/add"
              className="mt-8 inline-flex h-11 items-center border border-brass-soft/70 px-8 text-sm text-paper transition-colors duration-200 hover:bg-brass-soft hover:text-brand-deep"
            >
              أضف ملخّصاً
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
