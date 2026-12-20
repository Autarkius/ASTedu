"use client";

import { useMemo, useState } from "react";
import { arabicNumber } from "../../lib/format";
import { latinMcq, latinTf } from "../../lib/questions/latin";

function OptionState({ state }: { state: "idle" | "correct" | "wrong" | "dimmed" }) {
  const base =
    "flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border-[2.5px] border-ink px-4 py-3 text-start text-[15px] leading-6 shadow-[3px_3px_0_var(--ink)] transition-transform duration-150 disabled:cursor-default";
  if (state === "correct") return `${base} bg-mint text-ink`;
  if (state === "wrong") return `${base} bg-danger-bg text-danger`;
  if (state === "dimmed") return `${base} bg-parchment text-ink-soft/70 shadow-none`;
  return `${base} bg-parchment text-ink hover:-translate-y-0.5`;
}

function Feedback({
  right,
  answer,
  reason,
}: {
  right: boolean;
  answer: string;
  reason: string;
}) {
  return (
    <div
      className={`mt-4 border-s-[3px] ps-4 ${right ? "border-brand" : "border-danger"}`}
    >
      <p className={`text-sm font-semibold ${right ? "text-brand" : "text-danger"}`}>
        {right ? "صح." : `مش صح. الإجابة الصح: ${answer}`}
      </p>
      <p dir="ltr" className="mt-1 text-start text-sm leading-7 text-ink-soft">
        {reason}
      </p>
    </div>
  );
}

export default function LatinQuestions() {
  const [mcqPicks, setMcqPicks] = useState<Record<number, number>>({});
  const [tfPicks, setTfPicks] = useState<Record<number, boolean>>({});

  const total = latinMcq.length + latinTf.length;
  const answered = Object.keys(mcqPicks).length + Object.keys(tfPicks).length;

  const correct = useMemo(() => {
    let count = 0;
    latinMcq.forEach((question, index) => {
      if (mcqPicks[index] === question.answer) count += 1;
    });
    latinTf.forEach((question, index) => {
      if (tfPicks[index] !== undefined && tfPicks[index] === question.answer) count += 1;
    });
    return count;
  }, [mcqPicks, tfPicks]);

  const percent = total === 0 ? 0 : Math.round((answered / total) * 100);

  function reset() {
    setMcqPicks({});
    setTfPicks({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div>
      <div className="sticky top-[76px] z-30 mt-8 rounded-xl border-[3px] border-ink bg-parchment px-4 py-3 shadow-[4px_4px_0_var(--ink)] sm:px-5 sm:py-4 lg:top-20">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <p className="font-display text-2xl leading-none text-brand">
              {arabicNumber(correct)}
            </p>
            <p className="text-[11.5px] text-ink-soft sm:text-xs">
              من {arabicNumber(total)} صح
            </p>
          </div>
          <div className="flex items-center gap-3">
            <p className="hidden text-xs text-ink-soft sm:block">
              جاوبت {arabicNumber(answered)} من {arabicNumber(total)}
            </p>
            <button
              type="button"
              onClick={reset}
              className="st-btn-ghost-soft h-9 shrink-0 px-3 text-xs sm:px-4"
            >
              ابدأ من الأول
            </button>
          </div>
        </div>
        <div className="mt-3 h-2 w-full rounded-full border-[2px] border-ink bg-parchment" aria-hidden="true">
          <div
            className="h-full rounded-full bg-coral transition-[width] duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-2 text-[11px] text-ink-soft sm:hidden">
          جاوبت {arabicNumber(answered)} من {arabicNumber(total)}
        </p>
      </div>

      <section aria-labelledby="latin-mcq">
        <div className="mt-12 flex items-end justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
              الجزء الأول
            </p>
            <h2 id="latin-mcq" className="st-h2 mt-1 text-2xl sm:text-[28px]">
              اختيار من متعدد
            </h2>
          </div>
          <p className="text-xs text-ink-soft">{arabicNumber(latinMcq.length)} سؤال</p>
        </div>

        <ol className="mt-6 space-y-5">
          {latinMcq.map((question, index) => {
            const picked = mcqPicks[index];
            const answeredThis = picked !== undefined;
            const isRight = picked === question.answer;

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

                    <div className="mt-4 flex flex-col gap-2.5">
                      {question.options.map((option, optionIndex) => {
                        const state = !answeredThis
                          ? "idle"
                          : optionIndex === question.answer
                            ? "correct"
                            : optionIndex === picked
                              ? "wrong"
                              : "dimmed";

                        return (
                          <button
                            key={optionIndex}
                            type="button"
                            disabled={answeredThis}
                            onClick={() =>
                              setMcqPicks((current) => ({ ...current, [index]: optionIndex }))
                            }
                            className={OptionState({ state })}
                          >
                            <span dir="ltr" className="text-start">
                              {option}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {answeredThis && (
                      <Feedback
                        right={isRight}
                        answer={question.options[question.answer]}
                        reason={question.reason}
                      />
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="latin-tf">
        <div className="mt-14 flex items-end justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
              الجزء التاني
            </p>
            <h2 id="latin-tf" className="st-h2 mt-1 text-2xl sm:text-[28px]">
              صح أو خطأ
            </h2>
          </div>
          <p className="text-xs text-ink-soft">{arabicNumber(latinTf.length)} سؤال</p>
        </div>

        <ol className="mt-6 space-y-5">
          {latinTf.map((question, index) => {
            const picked = tfPicks[index];
            const answeredThis = picked !== undefined;
            const isRight = picked === question.answer;

            return (
              <li key={index} className="st-card p-5 sm:p-7">
                <div className="flex items-start gap-3 sm:gap-4">
                  <span className="st-chip st-chip-mint mt-0.5 shrink-0 justify-center px-2 font-display text-[13px] leading-none">
                    {arabicNumber(index + 1)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p dir="ltr" className="text-start text-[15px] leading-7 text-ink">
                      {question.prompt}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3">
                      {[true, false].map((value) => {
                        const state = !answeredThis
                          ? "idle"
                          : value === question.answer
                            ? "correct"
                            : value === picked
                              ? "wrong"
                              : "dimmed";

                        return (
                          <button
                            key={String(value)}
                            type="button"
                            disabled={answeredThis}
                            onClick={() =>
                              setTfPicks((current) => ({ ...current, [index]: value }))
                            }
                            className={`${OptionState({ state })} w-28 justify-center`}
                          >
                            {value ? "صح" : "غلط"}
                          </button>
                        );
                      })}
                    </div>

                    {answeredThis && (
                      <Feedback
                        right={isRight}
                        answer={question.answer ? "صح" : "غلط"}
                        reason={question.reason}
                      />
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
