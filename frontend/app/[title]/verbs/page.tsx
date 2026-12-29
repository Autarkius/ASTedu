import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { arabicNumber, normalizeArabic } from "../../lib/format";
import {
  verbMcq,
  verbQuestionsSubject,
  verbTf,
  verbTopics,
} from "../../lib/questions/latinVerbs";
import QuestionDrill from "../questions/QuestionDrill";

export const metadata: Metadata = {
  title: "تصريفات الأفعال التلاتة",
  description:
    "أسئلة اختيار من متعدد وصح أو خطأ على الأفعال في التصريف الأول والتاني والتالت، في الأزمنة الخمسة: المضارع والناقص والمستقبل والتام والتام الأسبق.",
};

export default async function VerbQuestionsPage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title: rawTitle } = await params;
  const title = decodeURIComponent(rawTitle);

  if (normalizeArabic(title) !== normalizeArabic(verbQuestionsSubject)) {
    notFound();
  }

  const total = verbMcq.length + verbTf.length;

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
          href={`/${encodeURIComponent(verbQuestionsSubject)}`}
          className="transition-colors duration-200 hover:text-brand"
        >
          {verbQuestionsSubject}
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <span className="text-ink">تصريفات الأفعال</span>
      </nav>

      <header className="st-panel relative mt-6 overflow-hidden px-7 py-9 sm:px-10 sm:py-11">
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
            <p className="text-[11px] text-brass-soft">اختيار من متعدد وصح أو خطأ</p>
          </div>
          <h1 className="st-h2 mt-3 text-balance text-3xl text-paper sm:text-5xl">
            تصريفات الأفعال التلاتة
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/70">
            الأفعال في التصريف الأول (amāre) والتاني (monēre) والتالت (regere)، كل
            تصريف لوحده ومترقّم بالترتيب، وفي كل واحد الأزمنة الخمسة: المضارع،
            والناقص، والمستقبل، والتام، والتام الأسبق. {arabicNumber(total)} سؤال، وكل سؤال
            بيتصحح أول ما تجاوب عليه وبيبانلك السبب.
          </p>
        </div>
      </header>

      <QuestionDrill topics={verbTopics} mcq={verbMcq} tf={verbTf} />

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <Link
          href={`/${encodeURIComponent(verbQuestionsSubject)}/patterns`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          باترنز الأسماء
        </Link>
        <Link
          href={`/${encodeURIComponent(verbQuestionsSubject)}/questions`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          أسئلة التحديد كله
        </Link>
        <Link
          href={`/${encodeURIComponent(verbQuestionsSubject)}`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          رجوع لملخصات المادة
        </Link>
      </div>
    </main>
  );
}
