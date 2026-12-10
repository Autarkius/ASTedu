import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { summaryCount } from "../lib/format";
import { getQuizForSubject } from "../lib/quizzes";
import SummaryLibrary, { type Summary } from "./SummaryLibrary";
import SubjectSkeleton from "./SubjectSkeleton";

const API_URL = "https://as-tedu.vercel.app";

type Subject = { title: string; prof: string };

async function SubjectContent({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title: rawTitle } = await params;
  const title = decodeURIComponent(rawTitle);
  const encoded = encodeURIComponent(title);

  const [subjectRes, summariesRes] = await Promise.all([
    fetch(`${API_URL}/subjects/${encoded}`, { cache: "no-store" }),
    fetch(`${API_URL}/subjects/${encoded}/summaries`, { cache: "no-store" }),
  ]);

  if (subjectRes.status === 404) notFound();
  if (!subjectRes.ok || !summariesRes.ok) {
    throw new Error("Failed to load subject");
  }

  const subject: Subject = await subjectRes.json();
  const summaries: Summary[] = await summariesRes.json();
  const quiz = getQuizForSubject(subject.title);

  return (
    <>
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
        <span className="text-ink">{subject.title}</span>
      </nav>

      <header className="relative mt-6 overflow-hidden border border-brass/35 bg-brand px-7 py-10 text-paper sm:px-12 sm:py-12">
        <span
          className="pointer-events-none absolute inset-2 border border-brass-soft/20"
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
              <p className="text-[11px] text-brass-soft">مادة دراسية</p>
            </div>
            <h1 className="mt-3 text-balance font-display text-4xl leading-[1.35] sm:text-5xl">
              {subject.title}
            </h1>
          </div>

          <div className="shrink-0 border-t border-paper/15 pt-6 sm:border-t-0 sm:border-s sm:border-paper/15 sm:ps-10 sm:pt-0">
            <p className="whitespace-nowrap font-display text-[28px] leading-[1.6] text-brass-soft sm:text-3xl">
              {summaryCount(summaries.length)}
            </p>
            <p className="mt-0.5 text-[11px] text-paper/60">في أرشيف المادة</p>
          </div>
        </div>
      </header>

      {quiz && (
        <section className="mt-10">
          <Link
            href={`/${encoded}/quiz`}
            className="group relative flex flex-col gap-5 overflow-hidden border border-brass/35 bg-brand px-7 py-7 text-paper transition-colors duration-200 hover:bg-brand-deep sm:flex-row sm:items-center sm:justify-between sm:px-10"
          >
            <span
              className="pointer-events-none absolute inset-2 border border-brass-soft/20"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="flex items-center gap-3">
                <span
                  className="h-px w-8 bg-brass-soft/60"
                  aria-hidden="true"
                />
                <p className="text-[11px] text-brass-soft">اختبار تفاعلي</p>
              </div>
              <h2 className="mt-2 font-display text-2xl leading-[1.5] text-paper sm:text-[28px]">
                {quiz.cardTitle ?? quiz.title}
              </h2>
            </div>

            <span className="relative flex h-11 shrink-0 items-center border border-brass-soft/70 px-6 text-sm transition-colors duration-200 group-hover:bg-brass-soft group-hover:text-brand-deep">
              ابدأ الاختبار
            </span>
          </Link>
        </section>
      )}

      <section className="mt-12">
        <SummaryLibrary summaries={summaries} subjectTitle={subject.title} />
      </section>
    </>
  );
}

export default function SubjectPage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-10 lg:px-8">
      <Suspense fallback={<SubjectSkeleton />}>
        <SubjectContent params={params} />
      </Suspense>
    </main>
  );
}
