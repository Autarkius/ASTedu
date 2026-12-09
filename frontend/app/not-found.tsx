import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="w-full max-w-lg border border-line bg-parchment px-8 py-16 text-center">
        <p className="text-[11px] text-brass">صفحة غير موجودة</p>
        <h1 className="mt-3 font-display text-4xl text-brand">
          لم نجد هذه الصفحة
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-ink-soft">
          ربما تغيّر الرابط، أو أن المادة التي تبحث عنها لم تُضف بعد.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center border border-brand bg-brand px-7 text-sm text-paper transition-colors duration-200 hover:bg-brand-deep"
        >
          العودة إلى المواد
        </Link>
      </div>
    </main>
  );
}
