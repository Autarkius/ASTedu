"use client";

import { useState } from "react";
import { arabicNumber } from "../../lib/format";
import {
  nahwFinalEssays,
  nahwFinalTrueFalse,
} from "../../lib/exam/final";

const TOTAL = nahwFinalTrueFalse.length;

export default function FinalPaper() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [openEssays, setOpenEssays] = useState<Record<number, boolean>>({});
  const [essayText, setEssayText] = useState<Record<number, string>>({});

  const answered = Object.keys(answers).length;
  const correct = nahwFinalTrueFalse.filter(
    (item) => answers[item.n] === item.answer,
  ).length;
  const wrong = nahwFinalTrueFalse.filter(
    (item) => item.n in answers && answers[item.n] !== item.answer,
  );

  const reset = () => {
    setAnswers({});
    setOpenEssays({});
    setEssayText({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <div className="sticky top-[76px] z-30 mt-8 rounded-xl border-[3px] border-ink bg-parchment px-4 py-3 shadow-[4px_4px_0_var(--ink)] sm:px-5 sm:py-4 lg:top-20">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <div className="flex items-baseline gap-2">
              <p className="font-display text-2xl leading-none text-brand">
                {arabicNumber(answered)}
              </p>
              <p className="text-[11.5px] text-ink-soft sm:text-xs">
                من {arabicNumber(TOTAL)} جاوبتهم
              </p>
            </div>
            {answered > 0 && (
              <p className="text-[11.5px] text-ink-soft sm:text-xs">
                صح{" "}
                <span className="font-display text-base text-brand">
                  {arabicNumber(correct)}
                </span>
                {" · "}غلط{" "}
                <span className="font-display text-base text-danger">
                  {arabicNumber(answered - correct)}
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

      <section aria-labelledby="tf-questions">
        <div className="mt-12 border-b border-line pb-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
            الجزء الأول · {arabicNumber(TOTAL)} عبارة
          </p>
          <h2 id="tf-questions" className="st-h2 mt-1 text-2xl sm:text-[28px]">
            صح أو غلط
          </h2>
          <p
            dir="ltr"
            className="mt-2 text-start text-[13px] text-ink-soft"
          >
            Question One: State whether the following statements are true or
            false (35 Marks)
          </p>
        </div>

        <ol className="mt-6 space-y-4">
          {nahwFinalTrueFalse.map((item) => {
            const given = answers[item.n];
            const isAnswered = item.n in answers;
            const isRight = given === item.answer;

            const base =
              "h-10 min-w-[74px] rounded-lg border-[2.5px] border-ink px-4 text-[13px] transition-colors duration-150";

            const buttonClass = (value: boolean) => {
              if (!isAnswered) {
                return `${base} bg-parchment text-ink hover:bg-[#fff6d6]`;
              }
              if (given === value) {
                return isRight
                  ? `${base} bg-mint text-ink`
                  : `${base} bg-danger-bg text-danger`;
              }
              if (value === item.answer) {
                return `${base} bg-parchment text-ink ring-2 ring-mint ring-offset-2 ring-offset-parchment`;
              }
              return `${base} bg-parchment text-ink-soft/60`;
            };

            return (
              <li key={item.n} className="st-card p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="st-chip st-chip-sun mt-0.5 shrink-0 justify-center px-2 text-[12px] font-semibold leading-none">
                    {item.n}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      dir="ltr"
                      className="text-start text-[14.5px] leading-7 text-ink"
                    >
                      {item.statement}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setAnswers((current) => ({
                            ...current,
                            [item.n]: true,
                          }))
                        }
                        aria-pressed={given === true}
                        className={buttonClass(true)}
                      >
                        صح
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setAnswers((current) => ({
                            ...current,
                            [item.n]: false,
                          }))
                        }
                        aria-pressed={given === false}
                        className={buttonClass(false)}
                      >
                        غلط
                      </button>

                      {isAnswered && (
                        <span
                          className={`text-[12px] ${
                            isRight ? "text-ink-soft" : "text-danger"
                          }`}
                        >
                          {isRight
                            ? "إجابة صح"
                            : `الإجابة الصح: ${item.answer ? "صح" : "غلط"}`}
                        </span>
                      )}
                    </div>

                    {isAnswered && (
                      <div className="mt-3 rounded-lg border-[2px] border-ink bg-[#fff6d6] px-3 py-2">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-brass">
                          ليه؟
                        </p>
                        <p
                          dir="ltr"
                          className="mt-1 text-start text-[13px] leading-6 text-ink"
                        >
                          {item.why}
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

      <section aria-labelledby="essay-questions">
        <div className="mt-14 border-b border-line pb-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
            الجزء التاني · {arabicNumber(nahwFinalEssays.length)} أسئلة
          </p>
          <h2 id="essay-questions" className="st-h2 mt-1 text-2xl sm:text-[28px]">
            الأسئلة المقالية
          </h2>
          <p dir="ltr" className="mt-2 text-start text-[13px] text-ink-soft">
            Question (2) Answer the following questions:- (35 Marks)
          </p>
        </div>

        <ol className="mt-6 space-y-5">
          {nahwFinalEssays.map((question) => {
            const isOpen = Boolean(openEssays[question.n]);

            return (
              <li key={question.n} className="st-card p-5 sm:p-7">
                <div className="flex items-start gap-3 sm:gap-4">
                  <span className="st-chip st-chip-sun mt-0.5 shrink-0 justify-center px-2 text-[12px] font-semibold leading-none">
                    {question.n}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      dir="ltr"
                      className="text-start text-[15px] leading-7 text-ink"
                    >
                      {question.lead}
                    </p>

                    {question.quote && (
                      <p
                        dir="ltr"
                        className="mt-3 rounded-lg border-[2.5px] border-ink bg-parchment px-3 py-2 text-start text-[14px] italic leading-7 text-ink"
                      >
                        {question.quote}
                      </p>
                    )}

                    {question.items && (
                      <ul dir="ltr" className="mt-3 space-y-1.5 text-start">
                        {question.items.map((item) => (
                          <li
                            key={item}
                            className="text-[14px] leading-7 text-ink"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {question.words && (
                      <p
                        dir="ltr"
                        className="mt-3 flex flex-wrap gap-2 text-start"
                      >
                        {question.words.map((word) => (
                          <span
                            key={word}
                            className="rounded-md border-[2px] border-ink bg-parchment px-2 py-0.5 text-[13.5px] text-ink"
                          >
                            {word}
                          </span>
                        ))}
                      </p>
                    )}

                    <label className="mt-4 block">
                      <span className="text-[11px] text-ink-soft">إجابتك</span>
                      <textarea
                        dir="ltr"
                        value={essayText[question.n] ?? ""}
                        onChange={(event) =>
                          setEssayText((current) => ({
                            ...current,
                            [question.n]: event.target.value,
                          }))
                        }
                        rows={5}
                        placeholder="Write your answer here, then check it against the model answer."
                        className="st-input mt-1 w-full px-3 py-2 text-start text-[14px] leading-7"
                      />
                    </label>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenEssays((current) => ({
                            ...current,
                            [question.n]: !current[question.n],
                          }))
                        }
                        className="st-btn-ghost-soft h-10 px-4 text-sm"
                      >
                        {isOpen ? "اخفي الإجابة النموذجية" : "شوف الإجابة النموذجية"}
                      </button>
                      {(essayText[question.n] ?? "").trim().length > 0 && (
                        <span className="text-[11px] text-ink-soft">
                          كتبت{" "}
                          {arabicNumber(
                            (essayText[question.n] ?? "").trim().split(/\s+/)
                              .length,
                          )}{" "}
                          كلمة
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
                        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-brass">
                          النقاط اللي لازم تكون في إجابتك
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {question.keyPoints.map((point) => (
                            <li
                              key={point}
                              dir="ltr"
                              className="flex gap-2 text-start text-[13px] leading-6 text-ink-soft"
                            >
                              <span aria-hidden="true" className="text-brand">
                                •
                              </span>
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

      {answered === TOTAL && (
        <section className="st-card mt-10 p-6 sm:p-8" aria-labelledby="final-score">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
            خلصت الجزء الأول
          </p>
          <h2 id="final-score" className="st-h2 mt-1 text-2xl text-ink">
            {arabicNumber(correct)} صح من {arabicNumber(TOTAL)}
          </h2>
          {wrong.length > 0 ? (
            <>
              <p className="mt-2 text-sm leading-7 text-ink-soft">
                راجع العبارات دي تاني:{" "}
                {wrong.map((item) => item.n).join("، ")}
              </p>
              <p className="mt-1 text-sm leading-7 text-ink-soft">
                السبب مكتوب تحت كل واحدة فيهم فوق.
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm leading-7 text-ink-soft">
              كلهم صح. يبقى الجزء ده تمام، روق على الأسئلة المقالية.
            </p>
          )}
        </section>
      )}
    </div>
  );
}
