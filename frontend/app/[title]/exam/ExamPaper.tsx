"use client";

import { useState } from "react";
import { arabicNumber } from "../../lib/format";
import { nahwExamEssays, nahwExamTrees, nahwTreeRules } from "../../lib/exam/nahw";

export default function ExamPaper() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [openEssays, setOpenEssays] = useState<Record<number, boolean>>({});
  const [openTrees, setOpenTrees] = useState<Record<number, boolean>>({});

  const revealed =
    Object.values(openEssays).filter(Boolean).length +
    Object.values(openTrees).filter(Boolean).length;
  const total = nahwExamEssays.length + nahwExamTrees.length;

  return (
    <div>
      <div className="sticky top-[76px] z-30 mt-8 rounded-xl border-[3px] border-ink bg-parchment px-4 py-3 shadow-[4px_4px_0_var(--ink)] sm:px-5 sm:py-4 lg:top-20">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <p className="font-display text-2xl leading-none text-brand">
              {arabicNumber(revealed)}
            </p>
            <p className="text-[11.5px] text-ink-soft sm:text-xs">
              من {arabicNumber(total)} شفت إجابتهم
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setOpenEssays({});
              setOpenTrees({});
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="st-btn-ghost-soft h-9 shrink-0 px-3 text-xs sm:px-4"
          >
            ابدأ من الأول
          </button>
        </div>
      </div>

      <section aria-labelledby="essay-questions">
        <div className="mt-12 flex items-end justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
              الجزء الأول
            </p>
            <h2 id="essay-questions" className="st-h2 mt-1 text-2xl sm:text-[28px]">
              الأسئلة المقالية
            </h2>
          </div>
          <p className="text-xs text-ink-soft">
            {arabicNumber(nahwExamEssays.length)} أسئلة
          </p>
        </div>

        <ol className="mt-6 space-y-5">
          {nahwExamEssays.map((question, index) => {
            const isOpen = Boolean(openEssays[index]);

            return (
              <li key={index} className="st-card p-5 sm:p-7">
                <div className="flex items-start gap-3 sm:gap-4">
                  <span className="st-chip st-chip-sun mt-0.5 shrink-0 justify-center px-2 font-display text-[13px] leading-none">
                    {arabicNumber(index + 1)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p dir="ltr" className="text-start text-[15px] leading-7 text-ink">
                      {question.prompt}
                    </p>

                    <label className="mt-4 block">
                      <span className="text-[11px] text-ink-soft">إجابتك</span>
                      <textarea
                        dir="ltr"
                        value={answers[index] ?? ""}
                        onChange={(event) =>
                          setAnswers((current) => ({ ...current, [index]: event.target.value }))
                        }
                        rows={4}
                        placeholder="Write your answer here, then check it against the model answer."
                        className="st-input mt-1 w-full px-3 py-2 text-start text-[14px] leading-7"
                      />
                    </label>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenEssays((current) => ({ ...current, [index]: !current[index] }))
                        }
                        className="st-btn-ghost-soft h-10 px-4 text-sm"
                      >
                        {isOpen ? "اخفي الإجابة النموذجية" : "شوف الإجابة النموذجية"}
                      </button>
                      {(answers[index] ?? "").trim().length > 0 && (
                        <span className="text-[11px] text-ink-soft">
                          كتبت {arabicNumber((answers[index] ?? "").trim().split(/\s+/).length)} كلمة
                        </span>
                      )}
                    </div>

                    {isOpen && (
                      <div className="mt-4 rounded-xl border-[2.5px] border-ink bg-[#fff6d6] p-4">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brass">
                          الإجابة النموذجية
                        </p>
                        <p dir="ltr" className="mt-2 whitespace-pre-line text-start text-[14px] leading-7 text-ink">
                          {question.model}
                        </p>
                        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-brass">
                          النقاط اللي لازم تكون في إجابتك
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {question.keyPoints.map((point, pointIndex) => (
                            <li key={pointIndex} dir="ltr" className="flex gap-2 text-start text-[13px] leading-6 text-ink-soft">
                              <span aria-hidden="true" className="text-brand">•</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="tree-question" className="scroll-mt-[240px]">
        <div className="mt-14 flex items-end justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
              الجزء التاني · سؤال واحد
            </p>
            <h2 id="tree-question" className="st-h2 mt-1 text-2xl sm:text-[28px]">
              سؤال الشجرة
            </h2>
          </div>
          <p className="text-xs text-ink-soft">
            {arabicNumber(nahwExamTrees.length)} جمل
          </p>
        </div>

        <div className="st-card mt-6 p-5 sm:p-7">
          <div className="flex items-start gap-3 sm:gap-4">
            <span className="st-chip st-chip-sun mt-0.5 shrink-0 justify-center px-2 font-display text-[13px] leading-none">
              {arabicNumber(nahwExamEssays.length + 1)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7 text-ink">
                ارسم شجرة كل جملة من الجمل دي، بنفس القواعد اللي خدناها. جرب ترسمها بنفسك الأول، وبعدين افتح الشجرة صحّح عليها.
              </p>
              <p dir="ltr" className="mt-3 rounded-lg border-[2px] border-ink bg-parchment px-3 py-2 text-start text-[12.5px] leading-6 text-ink-soft">
                {nahwTreeRules}
              </p>
            </div>
          </div>
        </div>

        <ol className="mt-5 space-y-4">
          {nahwExamTrees.map((item, index) => {
            const isOpen = Boolean(openTrees[index]);

            return (
              <li key={index} className="st-card p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="st-chip st-chip-mint mt-0.5 shrink-0 justify-center px-2 font-display text-[13px] leading-none">
                    {arabicNumber(index + 1)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p dir="ltr" className="text-start text-[15px] font-medium leading-7 text-ink">
                      {item.sentence}
                    </p>
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenTrees((current) => ({ ...current, [index]: !current[index] }))
                        }
                        className="st-btn-ghost-soft h-9 px-4 text-[13px]"
                      >
                        {isOpen ? "اخفي الشجرة" : "شوف الشجرة"}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="mt-3 rounded-xl border-[2.5px] border-ink bg-[#fff6d6] p-3">
                        <p dir="ltr" className="text-start text-[11.5px] text-brass">
                          {item.rules}
                        </p>
                        <pre
                          dir="ltr"
                          style={{ fontFamily: '"DejaVu Sans Mono", ui-monospace, SFMono-Regular, Menlo, monospace' }}
                          className="mt-2 overflow-x-auto text-start text-[12px] leading-5 text-ink"
                        >
{item.tree}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
