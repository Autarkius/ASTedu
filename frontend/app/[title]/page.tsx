import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { summaryCount } from "../lib/format";
import { getQuizForSubject } from "../lib/quizzes";
import { getScopeForSubject } from "../lib/scope";
import { normalizeArabic } from "../lib/format";
import { latinQuestionsSubject } from "../lib/questions/latin";
import { declensionQuestionsSubject } from "../lib/questions/latinDeclensions";
import { verbQuestionsSubject } from "../lib/questions/latinVerbs";
import { nahwExamSubject } from "../lib/exam/nahw";
import SummaryLibrary, { type Summary } from "./SummaryLibrary";
import SubjectSkeleton from "./SubjectSkeleton";

const API_URL = "https://as-tedu.vercel.app";

type Subject = { title: string; prof: string };

// English titles inside the scope text keep their own direction and stay on
// one line, so «Choosing a Name» is not split across two lines on a phone.
function ScopeValue({ value }: { value: string }) {
  return (
    <>
      {value.split(/(«[^»]*»)/g).map((part, index) =>
        part.startsWith("«") ? (
          <span key={index} dir="ltr" className="inline-block">
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}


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
  const scope = getScopeForSubject(subject.title);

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

      <header className="st-panel relative mt-6 overflow-hidden px-7 py-10 sm:px-12 sm:py-12">

        <div className="relative flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
              <p className="text-[11px] text-brass-soft">مادة دراسية</p>
            </div>
            <h1 className="st-h2 mt-3 text-balance text-4xl text-paper sm:text-5xl">
              {subject.title}
            </h1>
          </div>

          <div className="shrink-0 border-t border-paper/15 pt-6 sm:border-t-0 sm:border-s sm:border-paper/15 sm:ps-10 sm:pt-0">
            <p className="whitespace-nowrap font-display text-[28px] leading-[1.6] text-brass-soft sm:text-3xl">
              {summaryCount(summaries.length)}
            </p>
            <p className="mt-0.5 text-[11px] text-paper/60">في أرشيف المادة</p>
            <Link
              href={`/add?subject=${encoded}`}
              className="st-btn mt-5 h-11 px-5 text-sm"
            >
              أضف ملخّصاً لهذه المادة
            </Link>
          </div>
        </div>
      </header>

      {quiz && (
        <section className="mt-10">
          <Link
            href={`/${encoded}/quiz`}
            className="st-panel st-panel-hover group relative flex flex-col gap-5 overflow-hidden px-7 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10"
          >

            <div className="relative">
              <div className="flex items-center gap-3">
                <span
                  className="h-px w-8 bg-brass-soft/60"
                  aria-hidden="true"
                />
                <p className="text-[11px] text-brass-soft">اختبار تفاعلي</p>
              </div>
              <h2 className="st-h2 mt-2 text-2xl sm:text-[28px]">
                {quiz.cardTitle ?? quiz.title}
              </h2>
            </div>

            <span className="st-btn st-btn-sun relative h-11 shrink-0 px-6 text-sm">
              ابدأ الاختبار
            </span>
          </Link>
        </section>
      )}

      {normalizeArabic(subject.title) === normalizeArabic(latinQuestionsSubject) && (
        <section className="mt-6">
          <Link
            href={`/${encoded}/questions`}
            className="st-panel st-panel-hover group relative flex flex-col gap-5 overflow-hidden px-7 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10"
          >
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
                <p className="text-[11px] text-brass-soft">أسئلة لاتيني</p>
              </div>
              <h2 className="st-h2 mt-2 text-2xl sm:text-[28px]">
                اختيار من متعدد وصح أو خطأ
              </h2>
            </div>
            <span className="st-btn st-btn-sun relative h-11 shrink-0 px-6 text-sm">
              افتح الأسئلة
            </span>
          </Link>
        </section>
      )}

      {normalizeArabic(subject.title) === normalizeArabic(declensionQuestionsSubject) && (
        <section className="mt-4">
          <Link
            href={`/${encoded}/declensions`}
            className="st-panel st-panel-hover group relative flex flex-col gap-5 overflow-hidden px-7 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10"
          >
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
                <p className="text-[11px] text-brass-soft">تصريفات الأسماء</p>
              </div>
              <h2 className="st-h2 mt-2 text-2xl sm:text-[28px]">
                التصريف الأول والتاني
              </h2>
            </div>
            <span className="st-btn st-btn-sun relative h-11 shrink-0 px-6 text-sm">
              افتح الأسئلة
            </span>
          </Link>
        </section>
      )}

      {normalizeArabic(subject.title) === normalizeArabic(declensionQuestionsSubject) && (
        <section className="mt-4">
          <Link
            href={`/${encoded}/patterns`}
            className="st-panel st-panel-hover group relative flex flex-col gap-5 overflow-hidden px-7 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10"
          >
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
                <p className="text-[11px] text-brass-soft">ملخص سريع</p>
              </div>
              <h2 className="st-h2 mt-2 text-2xl sm:text-[28px]">
                باترنز التصريف الأول والتاني
              </h2>
            </div>
            <span className="st-btn st-btn-sun relative h-11 shrink-0 px-6 text-sm">
              افتح الخريطة
            </span>
          </Link>
        </section>
      )}

      {normalizeArabic(subject.title) === normalizeArabic(verbQuestionsSubject) && (
        <section className="mt-4">
          <Link
            href={`/${encoded}/papers`}
            className="st-panel st-panel-hover group relative flex flex-col gap-5 overflow-hidden px-7 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10"
          >
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
                <p className="text-[11px] text-brass-soft">ورق الدكتور</p>
              </div>
              <h2 className="st-h2 mt-2 text-2xl sm:text-[28px]">
                الاختبارات التلاتة
              </h2>
            </div>
            <span className="st-btn relative h-11 shrink-0 px-6 text-sm">
              ابدأ الاختبارات
            </span>
          </Link>
        </section>
      )}

      {normalizeArabic(subject.title) === normalizeArabic(verbQuestionsSubject) && (
        <section className="mt-4">
          <Link
            href={`/${encoded}/revision`}
            className="st-panel st-panel-hover group relative flex flex-col gap-5 overflow-hidden px-7 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10"
          >
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
                <p className="text-[11px] text-brass-soft">قبل الامتحان</p>
              </div>
              <h2 className="st-h2 mt-2 text-2xl sm:text-[28px]">
                مراجعة نهائية على المنهج كله
              </h2>
            </div>
            <span className="st-btn st-btn-coral relative h-11 shrink-0 px-6 text-sm">
              ابدأ المراجعة
            </span>
          </Link>
        </section>
      )}

      {normalizeArabic(subject.title) === normalizeArabic(verbQuestionsSubject) && (
        <section className="mt-4">
          <Link
            href={`/${encoded}/verbs`}
            className="st-panel st-panel-hover group relative flex flex-col gap-5 overflow-hidden px-7 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10"
          >
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
                <p className="text-[11px] text-brass-soft">تصريفات الأفعال</p>
              </div>
              <h2 className="st-h2 mt-2 text-2xl sm:text-[28px]">
                التصريف الأول والتاني والتالت
              </h2>
            </div>
            <span className="st-btn st-btn-sun relative h-11 shrink-0 px-6 text-sm">
              افتح الأسئلة
            </span>
          </Link>
        </section>
      )}

      {normalizeArabic(subject.title) === normalizeArabic(verbQuestionsSubject) && (
        <section className="mt-4">
          <Link
            href={`/${encoded}/verb-patterns`}
            className="st-panel st-panel-hover group relative flex flex-col gap-5 overflow-hidden px-7 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10"
          >
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
                <p className="text-[11px] text-brass-soft">ملخص سريع</p>
              </div>
              <h2 className="st-h2 mt-2 text-2xl sm:text-[28px]">
                باترنز تصريفات الأفعال
              </h2>
            </div>
            <span className="st-btn st-btn-sun relative h-11 shrink-0 px-6 text-sm">
              افتح الخريطة
            </span>
          </Link>
        </section>
      )}

      {normalizeArabic(subject.title) === normalizeArabic(nahwExamSubject) && (
        <>
          <section className="mt-6">
            <Link
              href={`/${encoded}/final-exam`}
              className="st-panel st-panel-hover group relative flex flex-col gap-5 overflow-hidden px-7 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10"
            >
              <div className="relative">
                <h2 className="st-h2 text-2xl sm:text-[28px]">
                  تمرين
                </h2>
              </div>
              <span className="st-btn st-btn-sun relative h-11 shrink-0 px-6 text-sm">
                افتح التمرين
              </span>
            </Link>
          </section>

          <section className="mt-4">
            <Link
              href={`/${encoded}/exam`}
              className="st-panel st-panel-hover group relative flex flex-col gap-5 overflow-hidden px-7 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10"
            >
              <div className="relative">
                <h2 className="st-h2 text-2xl sm:text-[28px]">
                  تمرين
                </h2>
              </div>
              <span className="st-btn st-btn-sun relative h-11 shrink-0 px-6 text-sm">
                ابدأ التمرين
              </span>
            </Link>
          </section>
        </>
      )}

      {scope && (
        <section className="mt-10" aria-labelledby="subject-scope">
          <div className="st-card px-7 py-8 sm:px-10 sm:py-9">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-brass/50" aria-hidden="true" />
              <p className="text-[11px] text-brass">تحديد المادة</p>
            </div>
            <h2
              id="subject-scope"
              className="st-h2 mt-2 text-2xl leading-[1.5] text-ink sm:text-[28px]"
            >
              المقرر والامتحان
            </h2>

            <dl className="mt-6">
              {scope.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 border-t border-line py-4 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <dt className="shrink-0 text-[11px] text-brass sm:w-36">
                    {row.label}
                  </dt>
                  <dd className="text-[15px] leading-8 text-ink">
                    <ScopeValue value={row.value} />
                  </dd>
                </div>
              ))}
            </dl>

            <p className="border-t border-line pt-4 text-[11px] text-ink-soft">
              التحديد بحسب ما جُمع من الطلاب.
            </p>
          </div>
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
