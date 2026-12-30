import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { arabicNumber, normalizeArabic } from "../../lib/format";
import { latinPapers, papersSubject } from "../../lib/questions/latinPapers";
import PapersRunner from "./PapersRunner";

export const metadata: Metadata = {
  title: "الاختبارات التلاتة",
  description:
    "الاختبارات التلاتة اللي جت من الدكتور، بنفس ترتيبها وترقيمها: اختيار من متعدد وصح أو خطأ، وكل سؤال بيتصحح لوحده وبيقول السبب، والأقسام المفتوحة بإجاباتها.",
};

export default async function PapersPage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title: rawTitle } = await params;
  const title = decodeURIComponent(rawTitle);

  if (normalizeArabic(title) !== normalizeArabic(papersSubject)) {
    notFound();
  }

  const total = latinPapers.reduce((sum, paper) => sum + paper.mcq.length + paper.tf.length, 0);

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
          href={`/${encodeURIComponent(papersSubject)}`}
          className="transition-colors duration-200 hover:text-brand"
        >
          {papersSubject}
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <span className="text-ink">الاختبارات التلاتة</span>
      </nav>

      <header className="st-panel relative mt-6 overflow-hidden px-7 py-9 sm:px-10 sm:py-11">
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
            <p className="text-[11px] text-brass-soft">
              {arabicNumber(total)} سؤال · الاختبارات زي ما جت
            </p>
          </div>
          <h1 className="st-h2 mt-3 text-balance text-3xl text-paper sm:text-5xl">
            الاختبارات التلاتة
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/70">
            التلات ورقات اللي جت من الدكتور، بنفس ترتيبها وترقيمها: اختيار من متعدد
            وصح أو خطأ. كل سؤال بيتصحح أول ما تجاوب عليه وبيقول السبب، ولو الفورم
            بتصلح لأكتر من حالة بيقولك إيه الحالات التانية. والأقسام المفتوحة
            (المفرد والجمع والتصريف) بتعرض إجابتها لك تشوفها بنفسك.
          </p>
        </div>
      </header>

      <PapersRunner papers={latinPapers} />

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <Link
          href={`/${encodeURIComponent(papersSubject)}/revision`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          المراجعة النهائية
        </Link>
        <Link
          href={`/${encodeURIComponent(papersSubject)}`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          رجوع لملخصات المادة
        </Link>
      </div>
    </main>
  );
}
