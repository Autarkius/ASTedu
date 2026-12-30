"use client";

import { useMemo, useState } from "react";
import { arabicNumber } from "../../lib/format";
import type { LatinPaper, PaperMcq, PaperTf } from "../../lib/questions/paperTypes";

// The doctor's three papers as they were handed out: the questions in order,
// each one checking itself as soon as it is answered, and the open sections
// showing their answers on demand because they cannot be marked.

type Pick = number | boolean;

function Feedback({ right, answer, reason, note }: { right: boolean; answer: string; reason: string; note?: string }) {
  return (
    <div className={`mt-3 border-s-[3px] ps-4 ${right ? "border-brand" : "border-danger"}`}>
      <p className={`text-sm font-semibold ${right ? "text-brand" : "text-danger"}`}>
        {right ? "صح." : `مش صح. الإجابة الصح: ${answer}`}
      </p>
      <p dir="ltr" className="mt-1 text-start text-[13px] leading-6 text-ink-soft">
        {reason}
      </p>
      {note && (
        <p className="mt-1 text-[12.5px] leading-6 text-brass">{note}</p>
      )}
    </div>
  );
}

function optionClass(state: "idle" | "correct" | "wrong" | "dimmed") {
  const base =
    "flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border-[2.5px] border-ink px-4 py-2.5 text-start text-[14.5px] leading-6 shadow-[3px_3px_0_var(--ink)] transition-transform duration-150 disabled:cursor-default";
  if (state === "correct") return `${base} bg-mint text-ink`;
  if (state === "wrong") return `${base} bg-danger-bg text-danger`;
  if (state === "dimmed") return `${base} bg-parchment text-ink-soft/70 shadow-none`;
  return `${base} bg-parchment text-ink hover:-translate-y-0.5`;
}

function McqItem({ item, pick, onPick }: { item: PaperMcq; pick: Pick | undefined; onPick: (v: number) => void }) {
  const answered = typeof pick === "number";
  const right = pick === item.answer;
  return (
    <li className="st-card px-4 py-4 sm:px-5">
      <div className="flex gap-3">
        <span className="font-display text-lg leading-none text-brand">{arabicNumber(item.n)}</span>
        <p dir="ltr" className="flex-1 text-start text-[14.5px] leading-7">
          {item.prompt}
        </p>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {item.options.map((option, index) => {
          let state: "idle" | "correct" | "wrong" | "dimmed" = "idle";
          if (answered) {
            if (index === item.answer) state = "correct";
            else if (index === pick) state = "wrong";
            else state = "dimmed";
          }
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => onPick(index)}
              className={optionClass(state)}
            >
              <span dir="ltr" className="text-start">{option}</span>
              <span className="shrink-0 text-[11px] text-ink-soft">{String.fromCharCode(97 + index)}</span>
            </button>
          );
        })}
      </div>
      {answered && (
        <Feedback
          right={right}
          answer={item.options[item.answer]}
          reason={item.reason}
          note={item.note}
        />
      )}
    </li>
  );
}

function TfItem({ item, pick, onPick }: { item: PaperTf; pick: Pick | undefined; onPick: (v: boolean) => void }) {
  const answered = typeof pick === "boolean";
  const right = pick === item.answer;
  return (
    <li className="st-card px-4 py-4 sm:px-5">
      <div className="flex gap-3">
        <span className="font-display text-lg leading-none text-brand">{arabicNumber(item.n)}</span>
        <p dir="ltr" className="flex-1 text-start text-[14.5px] leading-7">
          {item.prompt}
        </p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[true, false].map((value) => {
          let state: "idle" | "correct" | "wrong" | "dimmed" = "idle";
          if (answered) {
            if (value === item.answer) state = "correct";
            else if (value === pick) state = "wrong";
            else state = "dimmed";
          }
          return (
            <button
              key={String(value)}
              type="button"
              disabled={answered}
              onClick={() => onPick(value)}
              className={optionClass(state)}
            >
              <span>{value ? "صح" : "غلط"}</span>
            </button>
          );
        })}
      </div>
      {answered && (
        <Feedback
          right={right}
          answer={item.answer ? "صح" : "غلط"}
          reason={item.reason}
          note={item.note}
        />
      )}
    </li>
  );
}

function OpenSection({ title, hint, rows }: { title: string; hint?: string; rows: { given: string; answer: string; note?: string }[] }) {
  const [shown, setShown] = useState<Record<number, boolean>>({});
  return (
    <div className="mt-8">
      <h3 className="st-h2 text-xl sm:text-2xl">{title}</h3>
      {hint && <p className="mt-2 text-[13px] leading-7 text-ink-soft">{hint}</p>}
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {rows.map((row, index) => (
          <li key={row.given} className="rounded-xl border-[2.5px] border-ink bg-parchment px-4 py-3 shadow-[3px_3px_0_var(--ink)]">
            <div className="flex items-center justify-between gap-3">
              <span dir="ltr" className="font-display text-[15px]">{row.given}</span>
              {shown[index] ? (
                <span dir="ltr" className="rounded-lg border-[2px] border-ink bg-mint px-3 py-1 text-[14px]">{row.answer}</span>
              ) : (
                <button
                  type="button"
                  onClick={() => setShown((prev) => ({ ...prev, [index]: true }))}
                  className="st-btn-ghost-soft h-8 px-3 text-[12px]"
                >
                  الإجابة
                </button>
              )}
            </div>
            {shown[index] && row.note && (
              <p className="mt-2 text-[12.5px] leading-6 text-ink-soft">{row.note}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PapersRunner({ papers }: { papers: LatinPaper[] }) {
  const [picks, setPicks] = useState<Record<string, Pick>>({});

  const total = useMemo(
    () => papers.reduce((sum, paper) => sum + paper.mcq.length + paper.tf.length, 0),
    [papers],
  );

  const answered = Object.keys(picks).length;

  const correct = useMemo(() => {
    let count = 0;
    papers.forEach((paper) => {
      paper.mcq.forEach((item) => {
        if (picks[`${paper.id}:m:${item.n}`] === item.answer) count += 1;
      });
      paper.tf.forEach((item) => {
        if (picks[`${paper.id}:t:${item.n}`] === item.answer) count += 1;
      });
    });
    return count;
  }, [papers, picks]);

  return (
    <div>
      <div className="sticky top-[76px] z-30 mt-8 rounded-xl border-[3px] border-ink bg-parchment px-4 py-3 shadow-[4px_4px_0_var(--ink)] sm:px-5 sm:py-4 lg:top-20">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <p className="font-display text-2xl leading-none text-brand">{arabicNumber(correct)}</p>
            <p className="text-[11.5px] text-ink-soft sm:text-xs">من {arabicNumber(total)} صح</p>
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
        <p className="mt-2 text-[11px] text-ink-soft sm:hidden">
          جاوبت {arabicNumber(answered)} من {arabicNumber(total)}
        </p>
      </div>

      {papers.map((paper, paperIndex) => (
        <section key={paper.id} id={`paper-${paper.id}`} className="scroll-mt-[240px]">
          <div className="mt-12 rounded-xl border-[3px] border-ink bg-parchment px-5 py-5 shadow-[4px_4px_0_var(--ink)] sm:px-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
              ورقة {arabicNumber(paperIndex + 1)}
            </p>
            <h2 className="st-h2 mt-1 text-2xl sm:text-[28px]">{paper.title}</h2>
            <p className="mt-1 text-[12px] text-ink-soft">{paper.subtitle}</p>
          </div>

          <h3 className="mt-8 text-[13px] font-bold text-brass">I · Choose the correct answer</h3>
          <ul className="mt-3 grid gap-3">
            {paper.mcq.map((item) => (
              <McqItem
                key={item.n}
                item={item}
                pick={picks[`${paper.id}:m:${item.n}`]}
                onPick={(value) =>
                  setPicks((prev) => ({ ...prev, [`${paper.id}:m:${item.n}`]: value }))
                }
              />
            ))}
          </ul>

          <h3 className="mt-8 text-[13px] font-bold text-brass">II · True or False</h3>
          <ul className="mt-3 grid gap-3">
            {paper.tf.map((item) => (
              <TfItem
                key={item.n}
                item={item}
                pick={picks[`${paper.id}:t:${item.n}`]}
                onPick={(value) =>
                  setPicks((prev) => ({ ...prev, [`${paper.id}:t:${item.n}`]: value }))
                }
              />
            ))}
          </ul>

          {paper.open.map((section) => (
            <OpenSection key={section.title} {...section} />
          ))}
        </section>
      ))}
    </div>
  );
}
