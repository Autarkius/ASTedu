"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { arabicNumber } from "../lib/format";

const API_URL = "https://as-tedu.vercel.app";

type Definition = { term: string; meaning: string };
type Question = { q: string; a: string };

type Study = {
  overview: string;
  keyPoints: string[];
  definitions: Definition[];
  examples: string[];
  questions: Question[];
};

type Summary = {
  videoId: string;
  title: string;
  channel: string;
  study: Study;
};

const YOUTUBE_LINK =
  /^(?:https?:\/\/)?(?:www\.|m\.|music\.)?(?:youtube\.com|youtu\.be|youtube-nocookie\.com)\//i;

const STEPS = [
  "بنجيب الفيديو…",
  "بنقرا المحتوى…",
  "بنرتّب الشرح…",
  "لسه شغالين، الفيديو طويل شوية…",
];

function sectionTitle(text: string, tone: string) {
  return (
    <h2 className="flex items-center gap-3 font-display text-xl">
      <span
        className={`inline-block h-3 w-3 shrink-0 rounded-full border-[2.5px] border-ink ${tone}`}
        aria-hidden="true"
      />
      {text}
    </h2>
  );
}

export default function YoutubeSummary() {
  const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Summary | null>(null);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loading) return;
    setStep(0);
    const timer = window.setInterval(() => {
      setStep((current) => Math.min(current + 1, STEPS.length - 1));
    }, 6000);
    return () => window.clearInterval(timer);
  }, [loading]);

  useEffect(() => {
    if (!result) return;
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [result]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    const value = link.trim();
    setCopied(false);

    if (!value) {
      setError("حط لينك الفيديو الأول.");
      inputRef.current?.focus();
      return;
    }

    if (!YOUTUBE_LINK.test(value)) {
      setError("ده مش لينك يوتيوب. حط لينك فيديو من يوتيوب.");
      inputRef.current?.focus();
      return;
    }

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/youtube`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: value }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || "حصلت مشكلة وإحنا بنلخص الفيديو، جرب تاني.",
        );
      }

      setResult(data as Summary);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "مفيش اتصال بالسيرفر، جرب تاني."
          : (err as Error).message,
      );
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setResult(null);
    setError("");
    setLink("");
    setCopied(false);
    inputRef.current?.focus();
  }

  async function copyAll() {
    if (!result) return;
    const { study, title } = result;
    const lines = [
      title ? `# ${title}` : "",
      study.overview ? `\n${study.overview}` : "",
      study.keyPoints.length ? "\n## النقط الأساسية" : "",
      ...study.keyPoints.map((point, index) => `${index + 1}. ${point}`),
      study.definitions.length ? "\n## تعريفات" : "",
      ...study.definitions.map((item) => `- ${item.term}: ${item.meaning}`),
      study.examples.length ? "\n## أمثلة" : "",
      ...study.examples.map((example) => `- ${example}`),
      study.questions.length ? "\n## أسئلة مراجعة" : "",
      ...study.questions.map((item) => `- ${item.q}\n  ${item.a}`),
    ];

    try {
      await navigator.clipboard.writeText(lines.filter(Boolean).join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="flex-1 pb-24">
      <div className="mx-auto w-full max-w-3xl px-6 pt-10 lg:px-8">
        <nav
          aria-label="مسار التصفح"
          className="flex items-center gap-2 text-xs text-ink-soft"
        >
          <Link
            href="/"
            className="transition-colors duration-200 hover:text-brand"
          >
            الرئيسية
          </Link>
          <span className="text-brass" aria-hidden="true">
            ·
          </span>
          <span className="text-ink">لخّص فيديو</span>
        </nav>

        <div className="mt-8">
          <p className="text-[11px] text-brass">ميزة جديدة</p>
          <h1 className="st-h2 mt-4 text-4xl sm:text-5xl">
            <span className="st-hl st-hl-mint">لخّص فيديو</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-8 text-ink-soft">
            حط لينك فيديو من يوتيوب، ونرجّعلك منه شرح دراسي بالعربي: نقط
            أساسية، تعريفات، أمثلة، وأسئلة مراجعة في الآخر.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="st-card mt-8 p-6 sm:p-8">
          <label htmlFor="yt-link" className="mb-2 block text-xs font-medium text-ink-soft">
            لينك الفيديو
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="yt-link"
              ref={inputRef}
              type="url"
              dir="ltr"
              inputMode="url"
              autoComplete="off"
              spellCheck={false}
              value={link}
              onChange={(event) => {
                setLink(event.target.value);
                if (error) setError("");
              }}
              placeholder="https://www.youtube.com/watch?v=..."
              className="st-input h-12 w-full flex-1 px-4 text-left text-[14px]"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading}
              className="st-btn st-btn-mint h-12 shrink-0 px-6 text-[15px] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "بيتلخّص…" : "لخّص الفيديو"}
            </button>
          </div>
          <p className="mt-3 text-[11px] leading-6 text-ink-soft">
            بنقرا محتوى الفيديو نفسه، فلو مقدرناش نوصله بنقولك على طول بدل ما
            نألف كلام.
          </p>
        </form>

        {!result && !loading && (
          <ol className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              "حط لينك الفيديو",
              "بنقرا محتواه ونرتّبه",
              "تاخد الشرح وأسئلة المراجعة",
            ].map((text, index) => (
              <li
                key={text}
                className="st-card-sm flex items-center gap-3 p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[2.5px] border-ink bg-sun text-[12px] font-bold">
                  {arabicNumber(index + 1)}
                </span>
                <span className="text-[12px] leading-6 text-ink-soft">
                  {text}
                </span>
              </li>
            ))}
          </ol>
        )}

        <div aria-live="polite">
          {loading && (
            <div className="st-card-sm mt-6 flex items-center gap-4 p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[2.5px] border-ink bg-sun">
                <span className="block h-2.5 w-2.5 animate-ping rounded-full bg-ink" />
              </span>
              <div>
                <p className="font-display text-base">{STEPS[step]}</p>
                <p className="mt-1 text-[11px] text-ink-soft">
                  الفيديو الواحد بياخد من ١٠ لـ ٤٠ ثانية على حسب طوله.
                </p>
              </div>
            </div>
          )}

          {error && !loading && (
            <div
              role="alert"
              className="mt-6 rounded-2xl border-[3px] border-ink bg-danger-bg p-5 text-sm leading-7 text-danger shadow-[5px_5px_0_var(--ink)]"
            >
              {error}
            </div>
          )}
        </div>

        {result && (
          <div ref={resultRef} className="mt-10 scroll-mt-24">
            <div className="st-card p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] text-brass">الشرح الدراسي</p>
                  <h2 className="st-h2 mt-2 text-2xl leading-9">
                    {result.title || "فيديو يوتيوب"}
                  </h2>
                  <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft">
                    {result.channel && <span>{result.channel}</span>}
                    {result.videoId && (
                      <a
                        href={`https://www.youtube.com/watch?v=${result.videoId}`}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="underline decoration-dotted underline-offset-4 transition-colors duration-200 hover:text-brand"
                      >
                        افتح الفيديو
                      </a>
                    )}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={copyAll}
                    className="st-btn st-btn-ghost h-9 px-4 text-[13px]"
                  >
                    {copied ? "اتنسخ" : "انسخ الشرح"}
                  </button>
                  <button
                    type="button"
                    onClick={reset}
                    className="st-btn h-9 px-4 text-[13px]"
                  >
                    فيديو تاني
                  </button>
                </div>
              </div>

              {result.study.overview && (
                <p className="mt-6 text-[15px] leading-9">
                  {result.study.overview}
                </p>
              )}
            </div>

            {result.study.keyPoints.length > 0 && (
              <section className="st-card mt-6 p-6 sm:p-8">
                {sectionTitle("النقط الأساسية", "bg-sun")}
                <ol className="mt-5 space-y-3">
                  {result.study.keyPoints.map((point, index) => (
                    <li key={point} className="flex gap-3 text-[14px] leading-8">
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[2.5px] border-ink bg-parchment text-[11px] font-bold">
                        {arabicNumber(index + 1)}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {result.study.definitions.length > 0 && (
              <section className="st-card mt-6 p-6 sm:p-8">
                {sectionTitle("تعريفات ومصطلحات", "bg-lilac")}
                <dl className="mt-5 space-y-4">
                  {result.study.definitions.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-xl border-[2.5px] border-ink bg-paper p-4"
                    >
                      <dt className="font-display text-[15px]">{item.term}</dt>
                      <dd className="mt-2 text-[14px] leading-8 text-ink-soft">
                        {item.meaning}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {result.study.examples.length > 0 && (
              <section className="st-card mt-6 p-6 sm:p-8">
                {sectionTitle("أمثلة", "bg-sky")}
                <ul className="mt-5 space-y-3">
                  {result.study.examples.map((example) => (
                    <li
                      key={example}
                      className="flex gap-3 text-[14px] leading-8"
                    >
                      <span
                        className="mt-3 h-2 w-2 shrink-0 rounded-full bg-ink"
                        aria-hidden="true"
                      />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {result.study.questions.length > 0 && (
              <section className="st-card mt-6 p-6 sm:p-8">
                {sectionTitle("أسئلة مراجعة", "bg-mint")}
                <div className="mt-5 space-y-3">
                  {result.study.questions.map((item, index) => (
                    <details
                      key={item.q}
                      className="group rounded-xl border-[2.5px] border-ink bg-paper px-4 py-3"
                    >
                      <summary className="flex cursor-pointer items-start gap-3 text-[14px] font-semibold leading-8 marker:content-none [&::-webkit-details-marker]:hidden">
                        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[2.5px] border-ink bg-sun text-[11px] font-bold">
                          {arabicNumber(index + 1)}
                        </span>
                        <span className="flex-1">{item.q}</span>
                        <span className="mt-1 shrink-0 text-[11px] text-ink-soft group-open:hidden">
                          اعرض الإجابة
                        </span>
                      </summary>
                      <p className="mt-3 border-t-2 border-dashed border-line/30 pt-3 text-[14px] leading-8 text-ink-soft">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
