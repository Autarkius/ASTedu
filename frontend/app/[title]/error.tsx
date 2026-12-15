"use client";

export default function SubjectError({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-10 lg:px-8">
      <div className="st-card flex flex-col items-center px-6 py-16 text-center">
        <p className="st-h2 text-2xl">
          تعذّر تحميل المادة
        </p>
        <p className="mt-2 text-sm leading-7 text-ink-soft">
          حدث خطأ أثناء جلب البيانات. حاول مرة أخرى.
        </p>
        <button
          type="button"
          onClick={reset}
          className="st-btn st-btn-ghost mt-7 h-11 px-6 text-sm"
        >
          أعد المحاولة
        </button>
      </div>
    </main>
  );
}
