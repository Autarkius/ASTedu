"use client";

import { useState } from "react";
import { arabicNumber } from "../../lib/format";
import { nahwAbsoluteSections } from "../../lib/exam/absolute";

const TOTAL = nahwAbsoluteSections.reduce(
  (sum, section) => sum + section.questions.length,
  0,
);

export default function EssayBank() {
  const [openAnswers, setOpenAnswers] = useState<Record<number, boolean>>({});
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const revealed = Object.values(openAnswers).filter(Boolean).length;
  const written = Object.values(answers).filter(
    (value) => value.trim().length > 0,
  ).length;

  const reset = () => {
    setOpenAnswers({});
    setAnswers({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <div className="sticky top-[76px] z-30 mt-8 rounded-xl border-[3px] border-ink bg-parchment px-4 py-3 shadow-[4px_4px_0_var(--ink)] sm:px-5 sm:py-4 lg:top-20">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <div className="flex items-baseline gap-2">
              <p className="font-display text-2xl leading-none text-brand">
                {arabicNumber(revealed)}
              </p>
              <p className="text-[11.5px] text-ink-soft sm:text-xs">
                من {arabicNumber(TOTAL)} شفت إجابتهم
              </p>
            </div>
            {written > 0 && (
              <p className="text-[11.5px] text-ink-soft sm:text-xs">
                كتبت في{" "}
                <span className="font-display text-base text-brand">
                  {arabicNumber(written)}
                </span>
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={reset}
            className="st-btn-ghost-soft h-9 shrink-0 px-3 text-xs sm:px-4"
          >
            ابدأ من الأول
          </button>
        </div>
      </div>

      <nav aria-label="أقسام الاختبار" className="mt-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
          الأقسام
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {nahwAbsoluteSections.map((section, index) => (
            <li key={section.title}>
              <a
                href={`#section-${index + 1}`}
                dir="ltr"
                className="inline-flex max-w-full items-center rounded-lg border-[2px] border-ink bg-parchment px-2.5 py-1 text-[11.5px] leading-5 text-ink transition-colors duration-150 hover:bg-[#fff6d6]"
              >
                {section.title.replace(/^Section /, "")}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {nahwAbsoluteSections.map((section, sectionIndex) => (
        <section
          key={section.title}
          id={`section-${sectionIndex + 1}`}
          aria-labelledby={`section-heading-${sectionIndex + 1}`}
          className="scroll-mt-[220px]"
        >
          <div className="mt-12 border-b border-line pb-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
              القسم {arabicNumber(sectionIndex + 1)} ·{" "}
              {arabicNumber(section.questions.length)} أسئلة
            </p>
            <h2
              id={`section-heading-${sectionIndex + 1}`}
              dir="ltr"
              className="st-h2 mt-1 text-start text-xl text-ink sm:text-2xl"
            >
              {section.title}
            </h2>
          </div>

          <ol className="mt-6 space-y-4">
            {section.questions.map((question) => {
              const isOpen = Boolean(openAnswers[question.n]);
              const writtenHere = (answers[question.n] ?? "").trim();

              return (
                <li key={question.n} className="st-card p-4 sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="st-chip st-chip-sun mt-0.5 shrink-0 justify-center px-2 text-[12px] font-semibold leading-none">
                      {question.n}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        dir="ltr"
                        className="text-start text-[14.5px] leading-7 text-ink"
                      >
                        {question.prompt}
                      </p>

                      <label className="mt-3 block">
                        <span className="text-[11px] text-ink-soft">إجابتك</span>
                        <textarea
                          dir="ltr"
                          value={answers[question.n] ?? ""}
                          onChange={(event) =>
                            setAnswers((current) => ({
                              ...current,
                              [question.n]: event.target.value,
                            }))
                          }
                          rows={3}
                          placeholder="Write your answer here, then check it against the model answer."
                          className="st-input mt-1 w-full px-3 py-2 text-start text-[14px] leading-7"
                        />
                      </label>

                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenAnswers((current) => ({
                              ...current,
                              [question.n]: !current[question.n],
                            }))
                          }
                          className="st-btn-ghost-soft h-10 px-4 text-sm"
                        >
                          {isOpen
                            ? "اخفي الإجابة النموذجية"
                            : "شوف الإجابة النموذجية"}
                        </button>
                        {writtenHere.length > 0 && (
                          <span className="text-[11px] text-ink-soft">
                            كتبت{" "}
                            {arabicNumber(writtenHere.split(/\s+/).length)} كلمة
                          </span>
                        )}
                      </div>

                      {isOpen && (
                        <div className="mt-4 rounded-xl border-[2.5px] border-ink bg-[#fff6d6] p-4">
                          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brass">
                            الإجابة النموذجية
                          </p>
                          <p
                            dir="ltr"
                            className="mt-2 whitespace-pre-line text-start text-[14px] leading-7 text-ink"
                          >
                            {question.model}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      <section
        className="st-card mt-12 p-6 sm:p-8"
        aria-labelledby="essay-bank-done"
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
          آخر السؤال
        </p>
        <h2 id="essay-bank-done" className="st-h2 mt-1 text-2xl text-ink">
          {arabicNumber(revealed)} من {arabicNumber(TOTAL)}
        </h2>
        <p className="mt-2 text-sm leading-7 text-ink-soft">
          {revealed === TOTAL
            ? "شفت السبعين إجابة كلهم. يبقى اتعرضت على كل حاجة في الملف."
            : "الإجابات اللي لسه ما فتحتهاش هي اللي محتاج ترجع لها."}
        </p>
      </section>
    </div>
  );
}
