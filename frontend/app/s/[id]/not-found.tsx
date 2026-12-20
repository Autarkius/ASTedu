import Link from "next/link";

// A shared summary link whose file is gone. Plain words, not an error page.
export default function SharedSummaryNotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="st-card w-full max-w-lg px-8 py-16 text-center">
        <p className="text-[11px] text-brass">رابط ملخّص</p>
        <h1 className="st-h2 mt-3 text-3xl leading-[1.5] sm:text-4xl">
          <span className="st-hl">الملخّص ده مش موجود</span>
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-ink-soft">
          يمكن صاحب الملف شاله، أو الرابط اتكتب ناقص. جرّب تدور عليه في مادة
          من المواد.
        </p>
        <Link href="/" className="st-btn mt-8 h-11 px-7 text-sm">
          العودة إلى المواد
        </Link>
      </div>
    </main>
  );
}
