"use client";

import { useMemo, useState } from "react";
import { arabicNumber } from "../../lib/format";
import type { LatinMcq, LatinTf } from "../../lib/questions/types";

// One drill screen, shared by every Latin practice page: the questions are
// grouped by topic, each question checks itself as soon as it is answered, and
// the counters at the top and on each topic follow along. The pages differ
// only in the questions they hand it.
export type DrillTopic = { id: string; ar: string; en: string };

type Props = {
  topics: readonly DrillTopic[];
  mcq: LatinMcq[];
  tf: LatinTf[];
};

function optionClass(state: "idle" | "correct" | "wrong" | "dimmed") {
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

export default function QuestionDrill({ topics, mcq, tf }: Props) {
  const [picks, setPicks] = useState<Record<string, number | boolean>>({});

  const groups = useMemo(
    () =>
      topics.map((topic) => ({
        ...topic,
        mcq: mcq
          .map((question, index) => ({ question, index }))
          .filter((entry) => entry.question.topic === topic.id),
        tf: tf
          .map((question, index) => ({ question, index }))
          .filter((entry) => entry.question.topic === topic.id),
      })),
    [topics, mcq, tf],
  );

  const total = mcq.length + tf.length;
  const answered = Object.keys(picks).length;

  const correct = useMemo(() => {
    let count = 0;
    groups.forEach((group) => {
      group.mcq.forEach(({ question, index }) => {
        if (picks[`${group.id}:m:${index}`] === question.answer) count += 1;
      });
      group.tf.forEach(({ question, index }) => {
        if (picks[`${group.id}:t:${index}`] === question.answer) count += 1;
      });
    });
    return count;
  }, [groups, picks]);

  function correctIn(group: (typeof groups)[number]) {
    let count = 0;
    group.mcq.forEach(({ question, index }) => {
      if (picks[`${group.id}:m:${index}`] === question.answer) count += 1;
    });
    group.tf.forEach(({ question, index }) => {
      if (picks[`${group.id}:t:${index}`] === question.answer) count += 1;
    });
    return count;
  }

  const percent = total === 0 ? 0 : Math.round((answered / total) * 100);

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
              onClick={() => {
                setPicks({});
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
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

      <nav aria-label="تصنيفات الأسئلة" className="mt-8">
        <p className="text-[11px] text-brass">التصنيفات</p>
        <ul className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1">
          {groups.map((group) => {
            const count = group.mcq.length + group.tf.length;
            return (
              <li key={group.id} className="shrink-0">
                <a
                  href={`#topic-${group.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    const target = document.getElementById(`topic-${group.id}`);
                    if (!target) return;
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                    window.history.replaceState(null, "", `#topic-${group.id}`);
                  }}
                  className="st-chip st-chip-paper flex items-center gap-2 px-3 py-2 text-[12px]"
                >
                  <span>{group.ar}</span>
                  <span className="text-ink-soft">{arabicNumber(count)}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {groups.map((group, groupIndex) => {
        const count = group.mcq.length + group.tf.length;
        let running = 0;

        return (
          <section
            key={group.id}
            id={`topic-${group.id}`}
            aria-labelledby={`topic-${group.id}-title`}
            className="scroll-mt-[240px]"
          >
            <div className="mt-14 rounded-xl border-[3px] border-ink bg-parchment px-5 py-5 shadow-[4px_4px_0_var(--ink)] sm:px-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
                    تصنيف {arabicNumber(groupIndex + 1)}
                  </p>
                  <h2
                    id={`topic-${group.id}-title`}
                    className="st-h2 mt-1 text-2xl sm:text-[28px]"
                  >
                    {group.ar}
                  </h2>
                  <p dir="ltr" className="mt-1 text-start text-[11.5px] text-ink-soft">
                    {group.en}
                  </p>
                </div>
                <div className="text-end">
                  <p className="font-display text-xl leading-none text-brand">
                    {arabicNumber(correctIn(group))}
                    <span className="text-sm text-ink-soft"> من {arabicNumber(count)}</span>
                  </p>
                  <p className="mt-1 text-[11px] text-ink-soft">صح في التصنيف ده</p>
                </div>
              </div>
            </div>

            {group.mcq.length > 0 && (
              <>
                <p className="mt-8 border-b border-line pb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-brass">
                  اختيار من متعدد · {arabicNumber(group.mcq.length)}
                </p>
                <ol className="mt-5 space-y-5">
                  {group.mcq.map(({ question, index }) => {
                    running += 1;
                    const key = `${group.id}:m:${index}`;
                    const picked = picks[key] as number | undefined;
                    const answeredThis = picked !== undefined;

                    return (
                      <li key={key} className="st-card p-5 sm:p-7">
                        <div className="flex items-start gap-3 sm:gap-4">
                          <span className="st-chip st-chip-sun mt-0.5 shrink-0 justify-center px-2 font-display text-[13px] leading-none">
                            {arabicNumber(running)}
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
                                      setPicks((current) => ({ ...current, [key]: optionIndex }))
                                    }
                                    className={optionClass(state)}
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
                                right={picked === question.answer}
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
              </>
            )}

            {group.tf.length > 0 && (
              <>
                <p className="mt-8 border-b border-line pb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-brass">
                  صح أو خطأ · {arabicNumber(group.tf.length)}
                </p>
                <ol className="mt-5 space-y-5">
                  {group.tf.map(({ question, index }) => {
                    running += 1;
                    const key = `${group.id}:t:${index}`;
                    const picked = picks[key] as boolean | undefined;
                    const answeredThis = picked !== undefined;

                    return (
                      <li key={key} className="st-card p-5 sm:p-7">
                        <div className="flex items-start gap-3 sm:gap-4">
                          <span className="st-chip st-chip-mint mt-0.5 shrink-0 justify-center px-2 font-display text-[13px] leading-none">
                            {arabicNumber(running)}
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
                                      setPicks((current) => ({ ...current, [key]: value }))
                                    }
                                    className={`${optionClass(state)} w-28 justify-center`}
                                  >
                                    {value ? "صح" : "غلط"}
                                  </button>
                                );
                              })}
                            </div>
                            {answeredThis && (
                              <Feedback
                                right={picked === question.answer}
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
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
