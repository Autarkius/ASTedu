import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="st-card w-full max-w-lg px-8 py-16 text-center">
        <p className="text-[11px] text-brass">صفحة غير موجودة</p>
        <h1 className="st-h2 mt-3 text-4xl">
          <span className="st-hl">لم نجد هذه الصفحة</span>
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-ink-soft">
          ربما تغيّر الرابط، أو أن المادة التي تبحث عنها لم تُضف بعد.
        </p>
        <Link
          href="/"
          className="st-btn mt-8 h-11 px-7 text-sm"
        >
          العودة إلى المواد
        </Link>
      </div>
    </main>
  );
}
