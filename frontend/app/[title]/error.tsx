"use client";

export default function SubjectError({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-10 lg:px-8">
      <div className="flex flex-col items-center border border-line bg-parchment px-6 py-16 text-center">
        <p className="font-display text-2xl text-brand">
          تعذّر تحميل المادة
        </p>
        <p className="mt-2 text-sm leading-7 text-ink-soft">
          حدث خطأ أثناء جلب البيانات. حاول مرة أخرى.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-7 h-10 border border-brand px-6 text-sm text-brand transition-colors duration-200 hover:bg-brand hover:text-paper"
        >
          أعد المحاولة
        </button>
      </div>
    </main>
  );
}
