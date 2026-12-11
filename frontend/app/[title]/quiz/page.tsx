import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuizForSubject } from "../../lib/quizzes";
import QuizRunner from "./QuizRunner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title: rawTitle } = await params;
  const quiz = getQuizForSubject(decodeURIComponent(rawTitle));
  return { title: quiz ? quiz.title : "Quiz" };
}

export default async function QuizPage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title: rawTitle } = await params;
  const title = decodeURIComponent(rawTitle);
  const quiz = getQuizForSubject(title);

  if (!quiz) notFound();

  return (
    <main
      dir="ltr"
      className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-10 lg:px-8"
    >
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-ink-soft"
      >
        <Link
          href="/"
          className="transition-colors duration-200 hover:text-brand"
        >
          Home
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <Link
          href={`/${encodeURIComponent(title)}`}
          className="transition-colors duration-200 hover:text-brand"
        >
          <span dir="auto">{title}</span>
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <span className="text-ink">Quiz</span>
      </nav>

      <header className="relative mt-6 overflow-hidden border border-brass/35 bg-brand px-7 py-10 text-paper sm:px-12 sm:py-12">
        <span
          className="pointer-events-none absolute inset-2 border border-brass-soft/20"
          aria-hidden="true"
        />

        <div className="relative">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
              <p className="text-[11px] uppercase tracking-[0.14em] text-brass-soft">
                Interactive quiz
              </p>
            </div>
            <h1 className="mt-3 text-balance font-display text-4xl leading-[1.35] sm:text-5xl">
              {quiz.title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/70">
              {quiz.note}
            </p>
          </div>
        </div>
      </header>

      <QuizRunner quiz={quiz} />

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <Link
          href={`/${encodeURIComponent(title)}`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          Back to the subject summaries
        </Link>
        <p className="text-xs text-ink-soft">
          {quiz.drills?.length
            ? "Every answer is checked as you give it"
            : quiz.trees?.length
              ? "Essays and trees reveal their model answers after you try"
              : quiz.trueFalse.length || quiz.choices.length
                ? "Essays reveal their model answers after you try"
                : "Each answer is checked against a model answer after you write"}
        </p>
      </div>
    </main>
  );
}
