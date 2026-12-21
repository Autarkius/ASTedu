import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { normalizeArabic } from "../../lib/format";
import { latinQuestionsSubject } from "../../lib/questions/latin";
import LatinQuestions from "./LatinQuestions";

export const metadata: Metadata = {
  title: "أسئلة لاتيني",
  description:
    "أسئلة اختيار من متعدد وصح أو خطأ على تصريفات الأسماء والأفعال وصفات المجموعة الأولى.",
};

export default async function LatinQuestionsPage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title: rawTitle } = await params;
  const title = decodeURIComponent(rawTitle);

  if (normalizeArabic(title) !== normalizeArabic(latinQuestionsSubject)) {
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
          href={`/${encodeURIComponent(latinQuestionsSubject)}`}
          className="transition-colors duration-200 hover:text-brand"
        >
          {latinQuestionsSubject}
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <span className="text-ink">أسئلة</span>
      </nav>

      <header className="st-panel relative mt-6 overflow-hidden px-7 py-9 sm:px-10 sm:py-11">
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
            <p className="text-[11px] text-brass-soft">اختيار من متعدد وصح أو خطأ</p>
          </div>
          <h1 className="st-h2 mt-3 text-balance text-3xl text-paper sm:text-5xl">
            أسئلة لاتيني
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/70">
            على المنهج: تصريفات الأسماء الأول والتاني والتالت، والأفعال الثلاثة الأولى
            بأزمنتها التامة، وصفات المجموعة الأولى. الأسئلة متقسمة على التصنيفات دي،
            تقدر تذاكر تصنيف وتحل كل اللي عليه لوحده. كل سؤال بيتصحح أول ما تجاوب
            عليه، وبيبانلك السبب.
          </p>
        </div>
      </header>

      <LatinQuestions />

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <Link
          href={`/${encodeURIComponent(latinQuestionsSubject)}`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          رجوع لملخصات المادة
        </Link>
      </div>
    </main>
  );
}
