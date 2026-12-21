import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { normalizeArabic } from "../../lib/format";
import { nahwFinalMeta, nahwFinalSubject } from "../../lib/exam/final";
import FinalPaper from "./FinalPaper";

export const metadata: Metadata = {
  title: "امتحان النحو والصرف — السنة اللي فاتت",
  description:
    "ورقة امتحان السنة اللي فاتت في علم الصرف والنحو، بنفس الترتيب والترقيم: ٣٥ جملة صح أو غلط و٣ أسئلة مقالية، بإجاباتها وأسبابها.",
};

export default async function NahwFinalPage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title: rawTitle } = await params;
  const title = decodeURIComponent(rawTitle);

  if (normalizeArabic(title) !== normalizeArabic(nahwFinalSubject)) {
    notFound();
  }

  const meta = [
    `الفرقة ${nahwFinalMeta.level}`,
    nahwFinalMeta.date,
    nahwFinalMeta.duration,
    `${nahwFinalMeta.marks} درجة`,
  ];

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
          href={`/${encodeURIComponent(nahwFinalSubject)}`}
          className="transition-colors duration-200 hover:text-brand"
        >
          {nahwFinalSubject}
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <span className="text-ink">امتحان السنة اللي فاتت</span>
      </nav>

      <header className="st-panel relative mt-6 overflow-hidden px-7 py-9 sm:px-10 sm:py-11">
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
            <p className="text-[11px] text-brass-soft">الورقة الأصلية</p>
          </div>
          <h1 className="st-h2 mt-3 text-balance text-3xl text-paper sm:text-5xl">
            امتحان السنة اللي فاتت
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/70">
            ورقة علم الصرف والنحو زي ما جت بالحرف: ٣٥ جملة صح أو غلط، وبعدهم
            تلات أسئلة مقالية، بنفس الترتيب والترقيم. جاوب، وبعدين شوف الإجابة
            والسبب.
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-brass-soft">
            {meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </p>
        </div>
      </header>

      <FinalPaper />

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <Link
          href={`/${encodeURIComponent(nahwFinalSubject)}`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          رجوع لملخصات المادة
        </Link>
        <Link
          href={`/${encodeURIComponent(nahwFinalSubject)}/exam`}
          className="text-sm text-ink-soft transition-colors duration-200 hover:text-brand"
        >
          الامتحان التجريبي
        </Link>
      </div>
    </main>
  );
}
