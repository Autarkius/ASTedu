import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { normalizeArabic } from "../../lib/format";
import { nahwAbsoluteSubject } from "../../lib/exam/absolute";
import EssayBank from "./EssayBank";

export const metadata: Metadata = {
  title: "اختبار مقالي مطلق — النحو والصرف",
  description:
    "سبعون سؤالاً مقالياً على منهج النحو والصرف، بترتيب الملف وأقسامه، وكل سؤال معاه إجابته النموذجية تفتحها بعد ما تحل.",
};

export default async function NahwEssayBankPage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title: rawTitle } = await params;
  const title = decodeURIComponent(rawTitle);

  if (normalizeArabic(title) !== normalizeArabic(nahwAbsoluteSubject)) {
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
          href={`/${encodeURIComponent(nahwAbsoluteSubject)}`}
          className="transition-colors duration-200 hover:text-brand"
        >
          {nahwAbsoluteSubject}
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <span className="text-ink">اختبار مقالي مطلق</span>
      </nav>

      <header className="st-panel relative mt-6 overflow-hidden px-7 py-9 sm:px-10 sm:py-11">
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
            <p className="text-[11px] text-brass-soft">سبعون سؤالاً مقالياً</p>
          </div>
          <h1 className="st-h2 mt-3 text-balance text-3xl text-paper sm:text-5xl">
            اختبار مقالي مطلق
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/70">
            أسئلة مقالية على المنهج كله، بترتيب الملف وأقسامه. اكتب إجابتك في
            المساحة، وبعدين افتح الإجابة النموذجية اللي في الملف نفسه وقارن.
          </p>
        </div>
      </header>

      <EssayBank />

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <Link
          href={`/${encodeURIComponent(nahwAbsoluteSubject)}`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          رجوع لملخصات المادة
        </Link>
        <Link
          href={`/${encodeURIComponent(nahwAbsoluteSubject)}/final-exam`}
          className="text-sm text-ink-soft transition-colors duration-200 hover:text-brand"
        >
          امتحان السنة اللي فاتت
        </Link>
      </div>
    </main>
  );
}
