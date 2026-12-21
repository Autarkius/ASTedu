import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { normalizeArabic } from "../../lib/format";
import { nahwExamSubject } from "../../lib/exam/nahw";
import ExamPaper from "./ExamPaper";

export const metadata: Metadata = {
  title: "امتحان النحو والصرف المقالي",
  description:
    "امتحان تجريبي على شكل الامتحان الحقيقي: سبعة أسئلة مقالية، وآخر سؤال رسم شجرة لثمان جمل، مع إجابة نموذجية لكل سؤال.",
};

export default async function NahwExamPage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title: rawTitle } = await params;
  const title = decodeURIComponent(rawTitle);

  if (normalizeArabic(title) !== normalizeArabic(nahwExamSubject)) {
    notFound();
  }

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
          href={`/${encodeURIComponent(nahwExamSubject)}`}
          className="transition-colors duration-200 hover:text-brand"
        >
          {nahwExamSubject}
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <span className="text-ink">امتحان مقالي</span>
      </nav>

      <header className="st-panel relative mt-6 overflow-hidden px-7 py-9 sm:px-10 sm:py-11">
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
            <p className="text-[11px] text-brass-soft">سبعة أسئلة مقالية</p>
          </div>
          <h1 className="st-h2 mt-3 text-balance text-3xl text-paper sm:text-5xl">
            امتحان النحو والصرف
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/70">
            على شكل الامتحان اللي وصفته الدكتورة: ست أسئلة كلام على المحاضرات الخمس،
            والسابع رسم شجرة لثمان جمل من الجمل اللي خدناها. اكتب إجابتك الأول، وبعدين
            افتح الإجابة النموذجية وصحّح عليها.
          </p>
        </div>
      </header>

      <ExamPaper />

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <Link
          href={`/${encodeURIComponent(nahwExamSubject)}`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          رجوع لملخصات المادة
        </Link>
      </div>
    </main>
  );
}
