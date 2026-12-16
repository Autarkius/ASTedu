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


// A4 عند 96 بكسل/بوصة. بنرسم الصفحة بالمقاس ده وبعدها نقصّها لصفحات PDF.
const A4_W = 794;
const A4_H = Math.round((A4_W * 297) / 210);
const printCard = {
  marginTop: 18,
  padding: 18,
  backgroundColor: "#fffdf6",
  border: "3px solid #14110f",
  borderRadius: 16,
  boxShadow: "4px 4px 0 #14110f",
} as const;

const printHeading = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  margin: 0,
  fontSize: 19,
  fontWeight: 700,
  fontFamily: "var(--font-marhey)",
} as const;

const printDot = {
  display: "inline-block",
  width: 10,
  height: 10,
  borderRadius: 999,
  border: "2.5px solid #14110f",
} as const;

/** نقط الورق اللي في خلفية الموقع، مرسومة على كانفس عشان تطلع في الـ PDF. */
function paperTexture() {
  if (typeof document === "undefined") return "none";
  const tile = document.createElement("canvas");
  tile.width = 22;
  tile.height = 22;
  const ctx = tile.getContext("2d");
  if (!ctx) return "none";
  ctx.fillStyle = "#fff8e7";
  ctx.fillRect(0, 0, 22, 22);
  ctx.fillStyle = "rgba(20, 17, 15, 0.14)";
  ctx.beginPath();
  ctx.arc(1, 1, 1, 0, Math.PI * 2);
  ctx.fill();
  return `url(${tile.toDataURL()})`;
}

function pdfFileName(title: string) {
  const base = String(title || "شرح فيديو")
    .replace(/[\\/:*?"<>|]+/g, " ")
    .replace(/\s+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `ملخص-${base || "فيديو"}.pdf`;
}

/** بيدور على سطر فاضي قبل نهاية الصفحة، عشان ما نقصّش سطر نص. */
function safeBreak(
  context: CanvasRenderingContext2D,
  width: number,
  from: number,
  to: number,
) {
  const limit = Math.max(from + 40, to - 240);

  for (let y = to - 1; y > limit; y -= 1) {
    const row = context.getImageData(0, y, width, 1).data;
    let blank = true;

    for (let x = 0; x < width; x += 4) {
      const i = x * 4;
      const r = row[i];
      const g = row[i + 1];
      const b = row[i + 2];

      // ورق أو كارت فاتح من غير أي حبر: سطر فاضي ينفع نقطع عنده.
      if (r < 235 || g < 232 || b < 222 || Math.max(r, g, b) - Math.min(r, g, b) > 26) {
        blank = false;
        break;
      }
    }

    if (blank) return y;
  }

  return to;
}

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
  const [pdfBusy, setPdfBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const printRef = useRef<HTMLDivElement>(null);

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


  async function downloadPdf() {
    if (!result || pdfBusy) return;

    setPdfBusy(true);
    setError("");

    try {
      await document.fonts.ready;

      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);

      const node = printRef.current;
      if (!node) throw new Error("no print node");

      const canvas = await html2canvas(node, {
        scale: 2,
        backgroundColor: "#fff8e7",
        logging: false,
        useCORS: true,
        windowWidth: A4_W,
        width: A4_W,
      });

      const context = canvas.getContext("2d");
      if (!context) throw new Error("no canvas context");

      // بنقسّم على حدود الكروت: كل صفحة بتاخد كروت كاملة، والفاصل بين
      // الكروت هو مكان القطع، فمافيش سطر بيتقصّ نصّين.
      const SCALE = 2; // نفس الـ scale اللي html2canvas بيرسم بيه
      const FOOTER = 46; // مساحة تحت محجوزة لرقم الصفحة
      const PAD_TOP = 28;

      const nodeTop = node.getBoundingClientRect().top;
      const boxes = (Array.from(node.children) as HTMLElement[]).map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          top: (rect.top - nodeTop) * SCALE,
          bottom: (rect.bottom - nodeTop) * SCALE,
        };
      });

      const pages: Array<[number, number]> = [];
      let index = 0;
      while (index < boxes.length) {
        const start = Math.max(0, boxes[index].top - PAD_TOP);
        const limit = start + A4_H - FOOTER - 12;

        const pageRoom = A4_H - FOOTER - PAD_TOP - 12;

        if (boxes[index].bottom - boxes[index].top > pageRoom) {
          // كارت أطول من صفحة: بنقطعه على أول سطر فاضي.
          let cursor = start;
          while (cursor < boxes[index].bottom - 4) {
            let end = Math.min(cursor + A4_H - FOOTER, canvas.height);
            if (end < boxes[index].bottom) {
              end = safeBreak(context, canvas.width, cursor, end);
            }
            pages.push([cursor, end]);
            cursor = end;
          }
          index += 1;
          continue;
        }

        let last = index;
        while (last + 1 < boxes.length && boxes[last + 1].bottom <= limit) last += 1;
        pages.push([start, Math.min(boxes[last].bottom + 16, canvas.height)]);
        index = last + 1;
      }

      const pdf = new jsPDF({ unit: "pt", format: "a4", compress: true });
      const family =
        getComputedStyle(node).fontFamily || "sans-serif";

      pages.forEach(([start, end], index) => {
        const pageCanvas = document.createElement("canvas");
        pageCanvas.width = canvas.width;
        pageCanvas.height = A4_H;

        const pageContext = pageCanvas.getContext("2d");
        if (!pageContext) return;

        pageContext.fillStyle = "#fff8e7";
        pageContext.fillRect(0, 0, pageCanvas.width, A4_H);
        pageContext.drawImage(
          canvas,
          0,
          start,
          canvas.width,
          end - start,
          0,
          0,
          canvas.width,
          end - start,
        );

        pageContext.font = `700 20px ${family}`;
        pageContext.fillStyle = "rgba(94, 86, 75, 0.9)";
        pageContext.textAlign = "center";
        pageContext.fillText(
          `${arabicNumber(index + 1)} / ${arabicNumber(pages.length)}`,
          pageCanvas.width / 2,
          A4_H - 26,
        );

        if (index > 0) pdf.addPage();
        pdf.addImage(
          pageCanvas.toDataURL("image/jpeg", 0.92),
          "JPEG",
          0,
          0,
          595,
          842,
          undefined,
          "FAST",
        );
      });

      pdf.save(pdfFileName(result.title));
    } catch (err) {
      console.error(err);
      setError("معرفناش نعمل ملف الـ PDF، جرب تاني.");
    } finally {
      setPdfBusy(false);
    }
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
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={copyAll}
                    className="st-btn st-btn-ghost h-9 px-4 text-[13px]"
                  >
                    {copied ? "اتنسخ" : "انسخ الشرح"}
                  </button>
                  <button
                    type="button"
                    onClick={downloadPdf}
                    disabled={pdfBusy}
                    className="st-btn st-btn-ghost h-9 px-4 text-[13px] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {pdfBusy ? "بيتحمّل…" : "حمّله PDF"}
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
            {/* نسخة للطباعة: بتتحوّل لملف PDF بنفس شكل الموقع. مخفية برّه الشاشة. */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed left-[-10000px] top-0"
            >
              <div
                ref={printRef}
                dir="rtl"
                style={{
                  width: A4_W,
                  padding: "44px 40px 60px",
                  backgroundColor: "#fff8e7",
                  backgroundImage: paperTexture(),
                  color: "#14110f",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                  }}
                >
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 11,
                        fontWeight: 700,
                        color: "#ff5c4d",
                      }}
                    >
                      شرح دراسي
                    </p>
                    <p
                      style={{
                        margin: "4px 0 0",
                        fontSize: 22,
                        fontWeight: 700,
                        fontFamily: "var(--font-marhey)",
                      }}
                    >
                      عم فوزي القط
                    </p>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/cat-head-round.png"
                    alt=""
                    width={56}
                    height={56}
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: "50%",
                      border: "2.5px solid #14110f",
                    }}
                  />
                </div>

                <h1
                  style={{
                    display: "inline-block",
                    margin: "22px 0 0",
                    padding: "6px 16px 10px",
                    fontSize: 26,
                    lineHeight: 1.5,
                    fontWeight: 700,
                    fontFamily: "var(--font-marhey)",
                    backgroundColor: "#ffc93c",
                    border: "3px solid #14110f",
                    borderRadius: 16,
                    boxShadow: "6px 6px 0 #14110f",
                  }}
                >
                  {result.title || "فيديو يوتيوب"}
                </h1>

                {result.channel && (
                  <p
                    style={{
                      margin: "14px 0 0",
                      fontSize: 12,
                      color: "#5e564b",
                    }}
                  >
                    {result.channel}
                  </p>
                )}
                {result.videoId && (
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: 12,
                      color: "#5e564b",
                      direction: "ltr",
                      textAlign: "right",
                    }}
                  >
                    {`https://www.youtube.com/watch?v=${result.videoId}`}
                  </p>
                )}

                {result.study.overview && (
                  <div
                    style={{
                      marginTop: 20,
                      padding: 18,
                      fontSize: 15,
                      lineHeight: 2,
                      backgroundColor: "#fffdf6",
                      border: "3px solid #14110f",
                      borderRadius: 16,
                      boxShadow: "4px 4px 0 #14110f",
                    }}
                  >
                    {result.study.overview}
                  </div>
                )}

                {result.study.keyPoints.length > 0 && (
                  <div style={printCard}>
                    <p style={printHeading}>
                      <span
                        style={{ ...printDot, backgroundColor: "#ffc93c" }}
                      />
                      النقط الأساسية
                    </p>
                    <ol style={{ margin: "12px 0 0", padding: "0 20px 0 0" }}>
                      {result.study.keyPoints.map((point) => (
                        <li
                          key={point}
                          style={{
                            fontSize: 15,
                            lineHeight: 2,
                            marginBottom: 6,
                          }}
                        >
                          {point}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {result.study.definitions.length > 0 && (
                  <div style={printCard}>
                    <p style={printHeading}>
                      <span
                        style={{ ...printDot, backgroundColor: "#c9a7ff" }}
                      />
                      تعريفات ومصطلحات
                    </p>
                    {result.study.definitions.map((item) => (
                      <div
                        key={item.term}
                        style={{
                          marginTop: 10,
                          padding: 14,
                          backgroundColor: "#fff8e7",
                          border: "2.5px solid #14110f",
                          borderRadius: 12,
                        }}
                      >
                        <p
                          style={{
                            margin: 0,
                            fontSize: 15,
                            fontWeight: 700,
                          }}
                        >
                          {item.term}
                        </p>
                        <p
                          style={{
                            margin: "6px 0 0",
                            fontSize: 14,
                            lineHeight: 1.95,
                            color: "#5e564b",
                          }}
                        >
                          {item.meaning}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {result.study.examples.length > 0 && (
                  <div style={printCard}>
                    <p style={printHeading}>
                      <span
                        style={{ ...printDot, backgroundColor: "#7cc6fe" }}
                      />
                      أمثلة
                    </p>
                    <ul style={{ margin: "12px 0 0", padding: "0 20px 0 0" }}>
                      {result.study.examples.map((example) => (
                        <li
                          key={example}
                          style={{
                            fontSize: 15,
                            lineHeight: 2,
                            marginBottom: 6,
                          }}
                        >
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.study.questions.length > 0 && (
                  <div style={printCard}>
                    <p style={printHeading}>
                      <span
                        style={{ ...printDot, backgroundColor: "#45d6a8" }}
                      />
                      أسئلة مراجعة
                    </p>
                    {result.study.questions.map((item, index) => (
                      <div
                        key={item.q}
                        style={{
                          marginTop: 10,
                          padding: 14,
                          backgroundColor: "#fff8e7",
                          border: "2.5px solid #14110f",
                          borderRadius: 12,
                        }}
                      >
                        <p
                          style={{
                            margin: 0,
                            fontSize: 15,
                            fontWeight: 700,
                            lineHeight: 1.9,
                          }}
                        >
                          {`${arabicNumber(index + 1)}. ${item.q}`}
                        </p>
                        <p
                          style={{
                            margin: "6px 0 0",
                            fontSize: 14,
                            lineHeight: 1.95,
                            color: "#5e564b",
                          }}
                        >
                          {`الإجابة: ${item.a}`}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <p
                  style={{
                    margin: "22px 0 0",
                    fontSize: 11,
                    color: "#5e564b",
                    textAlign: "center",
                  }}
                >
                  اتعمل بموقع عم فوزي القط
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
