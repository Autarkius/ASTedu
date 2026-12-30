import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { arabicNumber, normalizeArabic } from "../../lib/format";
import {
  revisionMcq,
  revisionQuestionsSubject,
  revisionTf,
  revisionTopics,
} from "../../lib/questions/latinRevision";
import QuestionDrill from "../questions/QuestionDrill";

export const metadata: Metadata = {
  title: "المراجعة النهائية",
  description:
    "مراجعة نهائية على منهج اللاتيني كله: التصريفات التلاتة للأسماء، والتصريفات التلاتة للأفعال في الأزمنة الخمسة، وصفات المجموعة الأولى، اختيار من متعدد وصح أو خطأ.",
};

export default async function RevisionPage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title: rawTitle } = await params;
  const title = decodeURIComponent(rawTitle);

  if (normalizeArabic(title) !== normalizeArabic(revisionQuestionsSubject)) {
    notFound();
  }

  const total = revisionMcq.length + revisionTf.length;

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-10 lg:px-8">
      <nav
        aria-label="مسار التصفح"
        className="flex flex-wrap items-center gap-2 text-xs text-ink-soft"
      >
        <Link href="/" className="transition-colors duration-200 hover:text-brand">
          الرئيسية
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <Link
          href={`/${encodeURIComponent(revisionQuestionsSubject)}`}
          className="transition-colors duration-200 hover:text-brand"
        >
          {revisionQuestionsSubject}
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <span className="text-ink">المراجعة النهائية</span>
      </nav>

      <header className="st-panel relative mt-6 overflow-hidden px-7 py-9 sm:px-10 sm:py-11">
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
            <p className="text-[11px] text-brass-soft">
              {arabicNumber(total)} سؤال · اختيار من متعدد وصح أو خطأ
            </p>
          </div>
          <h1 className="st-h2 mt-3 text-balance text-3xl text-paper sm:text-5xl">
            المراجعة النهائية
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/70">
            المنهج كله في ورقة واحدة، بنفس شكل أسئلة الامتحان: التصريفات التلاتة
            للأسماء، والتصريفات التلاتة للأفعال في الأزمنة الخمسة، وصفات المجموعة
            الأولى. سبع تصنيفات، كل واحد لوحده وتحته أسئلته، وكل سؤال بيتصحح أول
            ما تجاوب عليه وبيبانلك السبب.
          </p>
        </div>
      </header>

      <QuestionDrill
        topics={revisionTopics}
        mcq={revisionMcq}
        tf={revisionTf}
      />

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <Link
          href={`/${encodeURIComponent(revisionQuestionsSubject)}/patterns`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          باترنز الأسماء
        </Link>
        <Link
          href={`/${encodeURIComponent(revisionQuestionsSubject)}/verb-patterns`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          باترنز الأفعال
        </Link>
        <Link
          href={`/${encodeURIComponent(revisionQuestionsSubject)}`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          رجوع لملخصات المادة
        </Link>
      </div>
    </main>
  );
}
