"use client";

import { useMemo, useState } from "react";
import type { EssayQuestion, Quiz } from "../../lib/quizzes/types";

const LETTERS = ["A", "B", "C", "D"];

// Typed Latin answers are compared without macrons, case or stray spaces.
function normalizeForm(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
}
const API_URL = "https://as-tedu.vercel.app";

type Grade = { verdict: boolean; why: string; feedback: string };

type OptionState = "idle" | "correct" | "wrong" | "dimmed";

function optionClass(state: OptionState) {
  const base =
    "flex min-h-12 items-center gap-2.5 border px-4 py-3 text-start text-sm leading-6 transition-colors duration-200 disabled:cursor-default";

  switch (state) {
    case "correct":
      return `${base} border-brand bg-brand text-paper`;
    case "wrong":
      return `${base} border-danger bg-danger-bg text-danger`;
    case "dimmed":
      return `${base} border-line bg-parchment text-ink-soft/70`;
    default:
      return `${base} border-line bg-paper text-ink hover:border-brand hover:text-brand`;
  }
}

function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {

  return (
    <div className="mt-14 flex items-end justify-between gap-6 border-b border-line pb-4">
      <div>
        <p className="text-[11px] uppercase tracking-[0.12em] text-brass">
          {eyebrow}
        </p>
        <h2 className="mt-1 font-display text-2xl text-brand sm:text-[28px]">
          {title}
        </h2>
      </div>
    </div>
  );
}

export default function QuizRunner({ quiz }: { quiz: Quiz }) {
  const [trueFalse, setTrueFalse] = useState<Record<number, boolean>>({});
  const [choices, setChoices] = useState<Record<number, number>>({});
  const [openEssays, setOpenEssays] = useState<Record<string, boolean>>({});
  const [openTrees, setOpenTrees] = useState<Record<number, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [grades, setGrades] = useState<Record<string, Grade>>({});
  const [checking, setChecking] = useState<Record<string, boolean>>({});
  const [gradeErrors, setGradeErrors] = useState<Record<string, string>>({});
  const [drillInputs, setDrillInputs] = useState<Record<string, string>>({});
  const [drillResults, setDrillResults] = useState<Record<string, boolean>>({});

  const paperItems = quiz.paper ?? [];
  const practiceItems: EssayQuestion[] = quiz.essayPool ?? quiz.essays ?? [];
  const sectionBlocks = quiz.sections ?? [];
  const sectionItems = sectionBlocks.flatMap((section) => section.items);
  const essayItems: EssayQuestion[] = [
    ...paperItems,
    ...practiceItems,
    ...sectionItems,
  ];
  const drillSections = quiz.drills ?? [];
  const drillTotal = drillSections.reduce(
    (sum, section) => sum + section.items.length,
    0,
  );
  const drillCorrect = Object.values(drillResults).filter(Boolean).length;
  const trees = quiz.trees ?? [];

  const gradedTotal =
    quiz.trueFalse.length + quiz.choices.length + drillTotal;
  const answered =
    Object.keys(trueFalse).length +
    Object.keys(choices).length +
    Object.keys(drillResults).length;

  const autoCorrect = useMemo(() => {
    let total = 0;

    quiz.trueFalse.forEach((question, index) => {
      if (trueFalse[index] === question.answer) total += 1;
    });

    quiz.choices.forEach((question, index) => {
      if (choices[index] === question.answer) total += 1;
    });

    return total;
  }, [quiz, trueFalse, choices]);

  const correct = autoCorrect + drillCorrect;

  // A quiz made only of essays has nothing to mark as it goes, so the bar
  // follows the essays that have been checked instead.
  const essayChecked = Object.keys(grades).length;
  const essayCorrect = Object.values(grades).filter(
    (grade) => grade.verdict,
  ).length;
  const essayOnly = gradedTotal === 0 && essayItems.length > 0;
  const barTotal = essayOnly ? essayItems.length : gradedTotal;
  const barCorrect = essayOnly ? essayCorrect : correct;
  const barAnswered = essayOnly ? essayChecked : answered;

  const percent =
    barTotal === 0 ? 0 : Math.round((barAnswered / barTotal) * 100);

  function reset() {
    setTrueFalse({});
    setChoices({});
    setOpenEssays({});
    setOpenTrees({});
    setAnswers({});
    setGrades({});
    setGradeErrors({});
    setDrillInputs({});
    setDrillResults({});
  }

  async function gradeEssay(question: EssayQuestion, key: string) {
    const answer = (answers[key] ?? "").trim();

    if (answer.length < 10) {
      setGradeErrors((current) => ({
        ...current,
        [key]: "Write a little more before checking.",
      }));
      return;
    }

    setGradeErrors((current) => ({ ...current, [key]: "" }));
    setChecking((current) => ({ ...current, [key]: true }));

    try {
      const res = await fetch(`${API_URL}/api/grade/essay`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: question.prompt,
          model: question.model,
          keyPoints: question.keyPoints ?? [],
          answer,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          res.status === 429
            ? "Too many checks in a minute. Wait a moment and try again."
            : typeof data?.error === "string" && data.error
              ? data.error
              : "Could not check that answer. Try again.",
        );
      }

      setGrades((current) => ({ ...current, [key]: data as Grade }));
    } catch (error) {
      setGradeErrors((current) => ({
        ...current,
        [key]: (error as Error).message,
      }));
    } finally {
      setChecking((current) => ({ ...current, [key]: false }));
    }
  }

  // One essay card, shared by the paper and the practice list, so both behave
  // the same way and keep their answers apart.
  function renderEssay(
    question: EssayQuestion,
    key: string,
    number: number,
    chapter?: string,
  ) {
    return (
          <li key={key} className="border border-line bg-parchment p-6 sm:p-7">
            {chapter && (
              <p className="mb-4 border-b border-line pb-3 text-[11px] uppercase tracking-[0.12em] text-brass">
                {chapter}
              </p>
            )}

            <div className="flex items-start gap-4">
              <span className="mt-1 shrink-0 font-display text-lg leading-none text-brass/80">
                {number}
              </span>

              <div className="min-w-0 flex-1">
                <p
                  dir="auto"
                  className="whitespace-pre-line text-[15px] leading-7 text-ink"
                >
                  {question.prompt}
                </p>

                <textarea
                  dir="auto"
                  rows={4}
                  value={answers[key] ?? ""}
                  onChange={(event) =>
                    setAnswers((current) => ({
                      ...current,
                      [key]: event.target.value,
                    }))
                  }
                  placeholder="Write your answer here"
                  className="mt-4 w-full border border-line bg-paper px-4 py-3 text-sm leading-7 text-ink outline-none transition-colors duration-200 placeholder:text-ink-soft/60 hover:border-line-strong focus:border-brass"
                />

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={checking[key]}
                    onClick={() => gradeEssay(question, key)}
                    className="h-10 border border-brass bg-brass px-5 text-sm text-paper transition-colors duration-200 hover:border-brand hover:bg-brand disabled:cursor-default disabled:opacity-60"
                  >
                    {checking[key] ? "Checking..." : "Check my answer"}
                  </button>

                  <button
                    type="button"
                    aria-expanded={Boolean(openEssays[key])}
                    onClick={() =>
                      setOpenEssays((current) => ({
                        ...current,
                        [key]: !current[key],
                      }))
                    }
                    className="h-10 border border-brand px-5 text-sm text-brand transition-colors duration-200 hover:bg-brand hover:text-paper"
                  >
                    {openEssays[key] ? "Hide model answer" : "Show model answer"}
                  </button>
                </div>

                {gradeErrors[key] && (
                  <p className="mt-3 text-sm text-danger">{gradeErrors[key]}</p>
                )}

                {grades[key] && (
                  <div
                    className={`mt-4 border p-5 ${
                      grades[key].verdict
                        ? "border-brand/40 bg-brand/[0.04]"
                        : "border-danger/40 bg-danger-bg"
                    }`}
                  >
                    <p className="text-[10px] uppercase tracking-[0.12em] text-brass">
                      Checked by Gemini
                    </p>
                    <p
                      className={`mt-2 text-sm font-medium ${
                        grades[key].verdict ? "text-brand" : "text-danger"
                      }`}
                    >
                      {grades[key].verdict ? "Correct" : "Needs work"}
                    </p>
                    <p dir="auto" className="mt-1 text-sm leading-7 text-ink">
                      {grades[key].why}
                    </p>
                    <p
                      dir="auto"
                      className="mt-2 whitespace-pre-line text-sm leading-7 text-ink-soft"
                    >
                      {grades[key].feedback}
                    </p>
                  </div>
                )}

                {openEssays[key] && (
                  <div className="mt-4 border border-brass/40 bg-paper p-5">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-brass">
                      Model answer
                    </p>
                    <p
                      dir="auto"
                      className="mt-2 whitespace-pre-line text-sm leading-7 text-ink"
                    >
                      {question.model}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </li>
    );
  }

  return (
    <div>
      <div className="sticky top-[76px] z-30 mt-8 border border-line bg-paper/95 px-4 py-3 backdrop-blur-sm sm:px-5 sm:py-4 lg:top-20">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <p className="font-display text-2xl leading-none text-brand">
              {barCorrect}
            </p>
            <p className="text-[11.5px] text-ink-soft sm:text-xs">
              of {barTotal} correct
            </p>
          </div>

          <div className="flex items-center gap-3">
            <p className="hidden text-xs text-ink-soft sm:block">
              answered {barAnswered} of {barTotal}
            </p>
            <button
              type="button"
              onClick={reset}
              className="h-9 shrink-0 border border-line px-3 text-xs text-ink transition-colors duration-200 hover:border-brand hover:text-brand sm:px-4"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="mt-3 h-1 w-full bg-line" aria-hidden="true">
          <div
            className="h-full bg-brass transition-[width] duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {quiz.trueFalse.length > 0 && (
      <>
      <SectionHeading
        eyebrow={quiz.essayPool ? "Part one" : "Auto-graded"}
        title="True or false"
      />

      <ol className="mt-6 space-y-5">
        {quiz.trueFalse.map((question, index) => {
          const picked = trueFalse[index];
          const answeredThis = picked !== undefined;
          const isRight = picked === question.answer;

          return (
            <li key={index} className="border border-line bg-parchment p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="mt-1 shrink-0 font-display text-lg leading-none text-brass/80">
                  {index + 1}
                </span>

                <div className="min-w-0 flex-1">
                  <p dir="auto" className="text-[15px] leading-7 text-ink">
                    {question.prompt}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {[true, false].map((value) => {
                      const state: OptionState = !answeredThis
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
                            setTrueFalse((current) => ({
                              ...current,
                              [index]: value,
                            }))
                          }
                          className={`${optionClass(state)} w-28 justify-center`}
                        >
                          {value ? "True" : "False"}
                        </button>
                      );
                    })}
                  </div>

                  {answeredThis && (
                    <div
                      className={`mt-5 border-s-2 ps-4 ${
                        isRight ? "border-brand" : "border-danger"
                      }`}
                    >
                      <p
                        className={`text-sm ${
                          isRight ? "text-brand" : "text-danger"
                        }`}
                      >
                        {isRight
                          ? "Correct."
                          : `Not quite. The answer is ${
                              question.answer ? "true" : "false"
                            }.`}
                      </p>
                      <p dir="auto" className="mt-1 text-sm leading-7 text-ink-soft">
                        {question.reason}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      </>
      )}

      {quiz.choices.length > 0 && (
      <>
      <SectionHeading
        eyebrow={quiz.essayPool ? "Part one" : "Auto-graded"}
        title="Multiple choice"
      />

      <ol className="mt-6 space-y-5">
        {quiz.choices.map((question, index) => {
          const picked = choices[index];
          const answeredThis = picked !== undefined;
          const isRight = picked === question.answer;

          return (
            <li key={index} className="border border-line bg-parchment p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="mt-1 shrink-0 font-display text-lg leading-none text-brass/80">
                  {index + 1}
                </span>

                <div className="min-w-0 flex-1">
                  <p dir="auto" className="text-[15px] leading-7 text-ink">
                    {question.prompt}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {question.options.map((option, optionIndex) => {
                      const state: OptionState = !answeredThis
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
                            setChoices((current) => ({
                              ...current,
                              [index]: optionIndex,
                            }))
                          }
                          className={optionClass(state)}
                        >
                          <span className="font-display text-base leading-none">
                            {LETTERS[optionIndex] ?? optionIndex + 1}
                          </span>
                          <span dir="auto" className="min-w-0">
                            {option}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {answeredThis && (
                    <div
                      className={`mt-5 border-s-2 ps-4 ${
                        isRight ? "border-brand" : "border-danger"
                      }`}
                    >
                      <p
                        className={`text-sm ${
                          isRight ? "text-brand" : "text-danger"
                        }`}
                      >
                        {isRight
                          ? "Correct."
                          : `Not quite. The correct option is ${
                              LETTERS[question.answer] ?? question.answer + 1
                            }.`}
                      </p>
                      <p dir="auto" className="mt-1 text-sm leading-7 text-ink-soft">
                        {question.reason}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      </>
      )}

      {drillSections.map((section, sectionIndex) => (
        <div key={section.title}>
          <SectionHeading
            eyebrow={quiz.essayPool ? "Part two" : "Auto-graded"}
            title={section.title}
          />

          {section.note && (
            <p className="mt-4 text-sm leading-7 text-ink-soft">
              {section.note}
            </p>
          )}

          <ol className="mt-6 space-y-4">
            {section.items.map((item, itemIndex) => {
              const key = `${sectionIndex}-${itemIndex}`;
              const checked = drillResults[key];
              const isRight = checked === true;
              const accepted = [item.answer, ...(item.accept ?? [])].map(
                normalizeForm,
              );

              return (
                <li
                  key={key}
                  className="border border-line bg-parchment p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 shrink-0 font-display text-lg leading-none text-brass/80">
                      {itemIndex + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p dir="auto" className="text-[15px] leading-7 text-ink">
                        {item.prompt}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <input
                          dir="ltr"
                          value={drillInputs[key] ?? ""}
                          disabled={checked !== undefined}
                          onChange={(event) =>
                            setDrillInputs((current) => ({
                              ...current,
                              [key]: event.target.value,
                            }))
                          }
                          onKeyDown={(event) => {
                            if (event.key !== "Enter") return;
                            const value = drillInputs[key] ?? "";
                            if (!normalizeForm(value)) return;
                            setDrillResults((current) => ({
                              ...current,
                              [key]: accepted.includes(normalizeForm(value)),
                            }));
                          }}
                          placeholder="Your answer"
                          className="h-11 w-full max-w-xs border border-line bg-paper px-4 text-sm text-ink outline-none transition-colors duration-200 placeholder:text-ink-soft/60 hover:border-line-strong focus:border-brass disabled:bg-parchment disabled:text-ink"
                        />

                        <button
                          type="button"
                          disabled={
                            checked !== undefined ||
                            !normalizeForm(drillInputs[key] ?? "")
                          }
                          onClick={() => {
                            const value = normalizeForm(drillInputs[key] ?? "");
                            setDrillResults((current) => ({
                              ...current,
                              [key]: accepted.includes(value),
                            }));
                          }}
                          className="h-11 border border-brass bg-brass px-5 text-sm text-paper transition-colors duration-200 hover:border-brand hover:bg-brand disabled:cursor-default disabled:opacity-50"
                        >
                          Check
                        </button>
                      </div>

                      {checked !== undefined && (
                        <div
                          className={`mt-3 border-s-2 ps-4 ${
                            isRight ? "border-brand" : "border-danger"
                          }`}
                        >
                          <p
                            className={`text-sm ${
                              isRight ? "text-brand" : "text-danger"
                            }`}
                          >
                            {isRight
                              ? "Correct."
                              : `Not quite. The answer is ${item.answer}.`}
                          </p>
                          {item.reason && (
                            <p
                              dir="auto"
                              className="mt-1 text-sm leading-7 text-ink-soft"
                            >
                              {item.reason}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      ))}

      {paperItems.length > 0 && (
        <>
          <SectionHeading eyebrow="Exam paper" title="Essay questions" />

          <p className="mt-4 text-sm leading-7 text-ink-soft">
            {quiz.paperIntro ??
              "Answer any two of these questions. Write your answer, then check it against the model answer and compare."}
          </p>

          <ol className="mt-6 space-y-5">
            {paperItems.map((question, index) =>
              renderEssay(question, `paper-${index}`, index + 1),
            )}
          </ol>
        </>
      )}

      {practiceItems.length > 0 && (
        <>
          <SectionHeading
            eyebrow={
              quiz.paper
                ? "Further practice"
                : quiz.essayPool
                  ? essayOnly
                    ? "Exam paper"
                    : "Part two"
                  : "Self-graded"
            }
            title={quiz.paper ? "Topics from the course" : "Essay questions"}
          />

          <p className="mt-4 text-sm leading-7 text-ink-soft">
            {quiz.essayIntro ??
              "Write your answer first, then reveal the model answer and compare. Nothing you type here is saved."}
          </p>

          <ol className="mt-6 space-y-5">
            {practiceItems.map((question, index) => {
              const previous = quiz.essayPool?.[index - 1];
              const chapter = quiz.essayPool?.[index]?.chapter;

              return renderEssay(
                question,
                `practice-${index}`,
                index + 1,
                chapter && previous?.chapter !== chapter ? chapter : undefined,
              );
            })}
          </ol>
        </>
      )}

      {sectionBlocks.map((section, sectionIndex) => (
        <div key={section.title}>
          <SectionHeading eyebrow={section.eyebrow} title={section.title} />

          {section.intro && (
            <p className="mt-4 text-sm leading-7 text-ink-soft">
              {section.intro}
            </p>
          )}

          <ol className="mt-6 space-y-5">
            {section.items.map((question, index) =>
              renderEssay(
                question,
                `section-${sectionIndex}-${index}`,
                index + 1,
              ),
            )}
          </ol>
        </div>
      ))}

      {trees.length > 0 && (
        <>
          <SectionHeading eyebrow="Self-graded" title="Tree diagrams" />

          <p className="mt-4 text-sm leading-7 text-ink-soft">
            Draw the tree for each sentence on paper first, then reveal the
            model answer and compare the categories you used.
          </p>

          <ol className="mt-6 space-y-5">
            {trees.map((question, index) => (
          <li key={index} className="border border-line bg-parchment p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="mt-1 shrink-0 font-display text-lg leading-none text-brass/80">
                {index + 1}
              </span>

              <div className="min-w-0 flex-1">
                <p dir="auto" className="font-display text-xl leading-8 text-brand">
                  {question.sentence}
                </p>

                <button
                  type="button"
                  aria-expanded={Boolean(openTrees[index])}
                  onClick={() =>
                    setOpenTrees((current) => ({
                      ...current,
                      [index]: !current[index],
                    }))
                  }
                  className="mt-4 h-10 border border-brand px-5 text-sm text-brand transition-colors duration-200 hover:bg-brand hover:text-paper"
                >
                  {openTrees[index] ? "Hide model answer" : "Show model answer"}
                </button>

                {openTrees[index] && (
                  <div className="mt-4 border border-brass/40 bg-paper p-5">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-brass">
                      Model answer
                    </p>
                    <p
                      dir="auto"
                      className="mt-2 whitespace-pre-line text-sm leading-7 text-ink"
                    >
                      {question.model}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
        </>
      )}
    </div>
  );
}

