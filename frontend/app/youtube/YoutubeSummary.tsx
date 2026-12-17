"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { arabicNumber } from "../lib/format";

const API_URL = "https://as-tedu.vercel.app";

type Definition = { term: string; meaning: string };

// سؤال من أسئلة الاختبار اللي تحت الشرح. الأنواع بنفس أشكال الامتحانات
// اللي الموقع بينشرها: اختيار من متعدد، صح أو خطأ، ومقالي قصير.
type QuizItem = {
  type: "mcq" | "tf" | "short";
  q: string;
  options: string[];
  answer: string;
};

type Study = {
  title?: string;
  overview: string;
  keyPoints: string[];
  definitions: Definition[];
  examples: string[];
  quiz?: QuizItem[];
};

type Summary = {
  videoId?: string;
  fileName?: string;
  label?: string;
  title: string;
  channel?: string;
  study: Study;
};

const YOUTUBE_LINK =
  /^(?:https?:\/\/)?(?:www\.|m\.|music\.)?(?:youtube\.com|youtu\.be|youtube-nocookie\.com)\//i;

// الملفات: نفس الحد اللي السيرفر بيقبله، عشان الطالب يعرف قبل ما يرفع.
const MAX_FILE_MB = 4;
const MAX_FILE_BYTES = MAX_FILE_MB * 1024 * 1024;
const FILE_ACCEPT = ".pdf,.docx,.pptx,.txt,.md";
const FILE_KINDS = ["pdf", "docx", "pptx", "txt", "md"];

const STEPS = [
  "بنجيب الفيديو…",
  "بنقرا المحتوى…",
  "بنرتّب الشرح…",
  "لسه شغالين، الفيديو طويل شوية…",
];


// A4 عند 96 بكسل/بوصة. بنرسم الصفحة بالمقاس ده وبعدها نقصّها لصفحات PDF.
// الورقة بالعرض (A4 landscape): 842x595pt. الرقم ده بالبكسل بتاع الـ CSS
// اللي بنرسم بيه، و PAGE_H هو ارتفاع الصفحة بالبكسل بتاع الكانفس (scale 2).
const SHEET_W = 1123;
const PAGE_H = 1586;
const printCard = {
  marginTop: 12,
  padding: 20,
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
  fontSize: 20,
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
  const [mode, setMode] = useState<"link" | "file">("link");
  const [link, setLink] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Summary | null>(null);
  const [copied, setCopied] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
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
    setAnswers({});
    setRevealed(false);
    if (!result) return;
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [result]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    if (mode === "file") {
      await submitFile();
      return;
    }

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

  async function submitFile() {
    if (loading) return;

    setCopied(false);

    const picked = file;

    if (!picked) {
      setError("اختار ملف الأول.");
      return;
    }

    const extension = (picked.name.split(".").pop() || "").toLowerCase();

    if (["doc", "ppt"].includes(extension)) {
      setError(
        `صيغة ${extension.toUpperCase()} القديمة مش مدعومة. افتح الملف واحفظه PDF أو ${extension}x وجرب تاني.`,
      );
      return;
    }

    if (!FILE_KINDS.includes(extension)) {
      setError(
        "الصيغة دي مش مدعومة. المدعوم: PDF، Word (docx)، PowerPoint (pptx)، وملفات نصية (txt, md).",
      );
      return;
    }

    if (picked.size > MAX_FILE_BYTES) {
      setError(
        `الملف أكبر من ${arabicNumber(MAX_FILE_MB)} ميجا. صغّره وجرب تاني.`,
      );
      return;
    }

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/file-summary?name=${encodeURIComponent(picked.name)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/octet-stream" },
          body: picked,
        },
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || "حصلت مشكلة وإحنا بنلخص الملف، جرب تاني.",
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
    setFile(null);
    setCopied(false);
    setAnswers({});
    setRevealed(false);
    if (fileRef.current) fileRef.current.value = "";
    if (mode === "file") fileRef.current?.focus();
    else inputRef.current?.focus();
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

      // بنقسّم المحتوى على صفحات بنفسنا: البلوكات (الهيدر، الملخص، الكروت) بتتاخد
      // بالترتيب، ولو كارت مش داخل في الباقي من الصفحة بنقسّمه من عند آخر صف
      // كامل، وباقي البنود بتكمّل في الصفحة الجديدة بعنوان «(تابع)». كده الصفحات
      // بتتملي، ومفيش كارت بيتقطع في نصّ بند، ومفيش كارت فاضي.
      const SCALE = 2;
      const PAGE_CSS = PAGE_H / SCALE;
      const FOOTER_CSS = 28;
      const CAP = PAGE_CSS - FOOTER_CSS - 12;
      const PAGE_PAD = "12px 72px 0px";

      type Item = { el: HTMLElement; h: number };
      type Block = {
        el: HTMLElement;
        h: number;
        gap: number;
        headH: number;
        items: Item[] | null;
      };
      type Placed = { block: Block; from: number; to: number; cont: boolean };

      const nodeTop = node.getBoundingClientRect().top;
      void nodeTop;

      const blocks: Block[] = (Array.from(node.children) as HTMLElement[])
        .filter((el) => el.getAttribute("data-pdf") !== "footer")
        .filter((el) => {
          const rect = el.getBoundingClientRect();
          return rect.height >= 8 && (el.textContent || "").trim().length > 0;
        })
        .map((el) => {
          const rect = el.getBoundingClientRect();
          const gap = parseFloat(getComputedStyle(el).marginTop) || 0;
          const itemHolder =
            el.children.length > 1 ? (el.children[1] as HTMLElement) : null;
          const itemEls =
            itemHolder && itemHolder.children.length > 1
              ? (Array.from(itemHolder.children) as HTMLElement[])
              : null;
          return {
            el,
            h: rect.height,
            gap,
            headH: itemEls
              ? itemEls[0].getBoundingClientRect().top - rect.top
              : 0,
            items: itemEls
              ? itemEls.map((it) => ({
                  el: it,
                  h: it.getBoundingClientRect().height,
                }))
              : null,
          };
        });

      // صفوف الكارت: بنقطع بين صفوف بس، مش بين بندين في نفس الصف.
      const rowsOf = (items: Item[], from: number) => {
        const groups: Array<{ from: number; to: number; h: number }> = [];
        let top = items[from].el.getBoundingClientRect().top;
        let bottom = items[from].el.getBoundingClientRect().bottom;
        let begin = from;
        for (let i = from + 1; i < items.length; i += 1) {
          const rect = items[i].el.getBoundingClientRect();
          if (rect.top >= bottom - 1) {
            groups.push({ from: begin, to: i, h: bottom - top });
            top = rect.top;
            bottom = rect.bottom;
            begin = i;
          } else {
            bottom = Math.max(bottom, rect.bottom);
          }
        }
        groups.push({ from: begin, to: items.length, h: bottom - top });
        return groups;
      };

      const pages: Placed[][] = [];
      let current: Placed[] = [];
      let used = 0;
      const flush = () => {
        if (current.length) pages.push(current);
        current = [];
        used = 0;
      };

      blocks.forEach((block) => {
        const gap = current.length ? block.gap : 0;
        if (used + gap + block.h <= CAP) {
          current.push({
            block,
            from: 0,
            to: block.items ? block.items.length : 0,
            cont: false,
          });
          used += gap + block.h;
          return;
        }
        if (block.items && block.items.length > 1) {
          const groups = rowsOf(block.items, 0);
          const rowsH = groups.reduce((sum, group) => sum + group.h, 0);
          const tail = Math.max(0, block.h - block.headH - rowsH);

          const pick = (room: number) => {
            let acc = 0;
            let take = 0;
            let takenRows = 0;
            for (const group of groups) {
              if (acc + group.h > room) break;
              acc += group.h;
              take = group.to;
              takenRows += 1;
            }
            return { take, takenRows };
          };

          // لو مفيش ولا صف داخل في الباقي من الصفحة، بنبدأ صفحة جديدة
          // الأول وبعدها نشوف الكارت هيتقسّم إزاي عليها.
          if (current.length > 0) {
            const first = pick(CAP - used - gap - block.headH - tail);
            if (first.take === 0) flush();
          }

          const room = CAP - used - block.headH - tail;
          let { take, takenRows } = pick(room);
          // لو هيفضل صف واحد لوحده في صفحة جديدة، بنسيب صف كمان معاه
          // عشان مايبقاش في صفحة شبه فاضية في الآخر.
          if (takenRows >= 2 && groups.length - takenRows === 1) {
            takenRows -= 1;
            take = groups[takenRows - 1].to;
          }
          // بنقسّم لو فيه صف واحد على الأقل داخل في الباقي، وباقي صفّين
          // على الأقل للصفحة اللي بعدها (أو لو الصفحة جديدة وفاضية كلها).
          const fresh = current.length === 0;
          if (
            take > 0 &&
            take < block.items.length &&
            takenRows >= 1 &&
            (fresh || groups.length - takenRows >= 2)
          ) {
            current.push({ block, from: 0, to: take, cont: false });
            flush();
            let from = take;
            while (from < block.items.length) {
              const restGroups = rowsOf(block.items, from);
              const roomRest = CAP - block.headH - tail;
              let accRest = 0;
              let to = from;
              for (const group of restGroups) {
                if (accRest + group.h > roomRest) break;
                accRest += group.h;
                to = group.to;
              }
              if (to === from) to = block.items.length;
              current.push({ block, from, to, cont: true });
              used = block.headH + accRest + tail;
              from = to;
              if (from < block.items.length) flush();
            }
            return;
          }
        }
        flush();
        current.push({
          block,
          from: 0,
          to: block.items ? block.items.length : 0,
          cont: false,
        });
        used = block.h;
      });
      flush();

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "pt",
        format: "a4",
        compress: true,
      });
      const family = getComputedStyle(node).fontFamily || "sans-serif";
      const texture = paperTexture();

      for (let index = 0; index < pages.length; index += 1) {
        const sheet = document.createElement("div");
        sheet.setAttribute("dir", "rtl");
        sheet.style.cssText = [
          "position:fixed",
          "left:-10000px",
          "top:0",
          `width:${SHEET_W}px`,
          "box-sizing:border-box",
          `padding:${PAGE_PAD}`,
          "background-color:#fff8e7",
          "color:#14110f",
        ].join(";");
        sheet.style.backgroundImage = texture;

        pages[index].forEach((placed) => {
          const clone = placed.block.el.cloneNode(true) as HTMLElement;
          if (placed.block.items) {
            const itemHolder = clone.children[1] as HTMLElement;
            Array.from(itemHolder.children).forEach((child, itemIndex) => {
              if (itemIndex < placed.from || itemIndex >= placed.to) {
                child.remove();
              }
            });
            if (placed.cont) {
              const heading = clone.children[0] as HTMLElement;
              const tail = document.createElement("span");
              tail.textContent = " (تابع)";
              heading.appendChild(tail);
            }
          }
          sheet.appendChild(clone);
        });

        document.body.appendChild(sheet);
        const canvas = await html2canvas(sheet, {
          scale: SCALE,
          backgroundColor: "#fff8e7",
          logging: false,
          useCORS: true,
          windowWidth: SHEET_W,
          width: SHEET_W,
        });
        sheet.remove();

        const pageCanvas = document.createElement("canvas");
        pageCanvas.width = canvas.width;
        pageCanvas.height = PAGE_H;
        const pageContext = pageCanvas.getContext("2d");
        if (!pageContext) continue;

        pageContext.fillStyle = "#fff8e7";
        pageContext.fillRect(0, 0, pageCanvas.width, PAGE_H);
        pageContext.drawImage(canvas, 0, 0);

        if (index === pages.length - 1) {
          pageContext.font = `400 22px ${family}`;
          pageContext.fillStyle = "rgba(94, 86, 75, 0.85)";
          pageContext.textAlign = "center";
          pageContext.fillText(
            "اتعمل بموقع عم فوزي القط",
            pageCanvas.width / 2,
            PAGE_H - 52,
          );
        }

        pageContext.font = `700 26px ${family}`;
        pageContext.fillStyle = "rgba(94, 86, 75, 0.9)";
        pageContext.textAlign = "center";
        pageContext.fillText(
          `${arabicNumber(index + 1)} / ${arabicNumber(pages.length)}`,
          pageCanvas.width / 2,
          PAGE_H - 26,
        );

        if (index > 0) pdf.addPage();
        pdf.addImage(
          pageCanvas.toDataURL("image/jpeg", 0.92),
          "JPEG",
          0,
          0,
          pdf.internal.pageSize.getWidth(),
          pdf.internal.pageSize.getHeight(),
          undefined,
          "FAST",
        );
      }

      pdf.save(pdfFileName(result.study.title || result.title || result.fileName || "شرح دراسي"));
    } catch (err) {
      console.error(err);
      setError("معرفناش نعمل ملف الـ PDF، جرب تاني.");
    } finally {
      setPdfBusy(false);
    }
  }

  async function copyAll() {
    if (!result) return;
    const { study } = result;
    const title = study.title || result.title || result.fileName || "";
    const lines = [
      title ? `# ${title}` : "",
      study.overview ? `\n${study.overview}` : "",
      study.keyPoints.length ? "\n## النقط الأساسية" : "",
      ...study.keyPoints.map((point, index) => `${index + 1}. ${point}`),
      study.definitions.length ? "\n## تعريفات" : "",
      ...study.definitions.map((item) => `- ${item.term}: ${item.meaning}`),
      study.examples.length ? "\n## أمثلة" : "",
      ...study.examples.map((example) => `- ${example}`),
      (study.quiz || []).length ? "\n## اختبر نفسك" : "",
      ...(study.quiz || []).map(
        (item) => `- ${item.q}\n  الإجابة: ${item.answer}`,
      ),
    ];

    try {
      await navigator.clipboard.writeText(lines.filter(Boolean).join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const quiz = result?.study.quiz || [];
  const quizGraded = quiz.filter((item) => item.type !== "short").length;
  const quizScore = quiz.reduce(
    (score, item, index) =>
      item.type !== "short" && answers[index] === item.answer ? score + 1 : score,
    0,
  );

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
          <span className="text-ink">لخّص لي</span>
        </nav>

        <div className="mt-8">
          <p className="text-[11px] text-brass">ميزة جديدة</p>
          <h1 className="st-h2 mt-4 text-4xl sm:text-5xl">
            <span className="st-hl st-hl-mint">لخّص لي</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-8 text-ink-soft">
            حط لينك فيديو من يوتيوب، أو ارفع ملف محاضرة، ونرجّعلك منه شرح
            دراسي شامل بالعربي: نقط أساسية، تعريفات، أمثلة، وتحتهم أسئلة
            تختبر بيها نفسك.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="st-card mt-8 p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMode("link");
                setError("");
              }}
              aria-pressed={mode === "link"}
              className={`st-btn h-9 px-4 text-[13px] ${
                mode === "link" ? "st-btn-mint" : "st-btn-ghost"
              }`}
            >
              لينك فيديو
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("file");
                setError("");
              }}
              aria-pressed={mode === "file"}
              className={`st-btn h-9 px-4 text-[13px] ${
                mode === "file" ? "st-btn-mint" : "st-btn-ghost"
              }`}
            >
              ملف من جهازك
            </button>
          </div>

          {mode === "link" ? (
            <>
              <label
                htmlFor="yt-link"
                className="mb-2 block text-xs font-medium text-ink-soft"
              >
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
                بنقرا محتوى الفيديو نفسه، فلو مقدرناش نوصله بنقولك على طول بدل
                ما نألف كلام.
              </p>
            </>
          ) : (
            <>
              <label
                htmlFor="lecture-file"
                className="mb-2 block text-xs font-medium text-ink-soft"
              >
                ملف المحاضرة
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="lecture-file"
                  ref={fileRef}
                  type="file"
                  accept={FILE_ACCEPT}
                  onChange={(event) => {
                    setFile(event.target.files?.[0] || null);
                    if (error) setError("");
                  }}
                  disabled={loading}
                  className="st-input h-12 w-full flex-1 cursor-pointer px-3 py-2 text-[12px] file:me-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-parchment file:px-3 file:py-1.5 file:text-[12px] file:font-semibold"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="st-btn st-btn-mint h-12 shrink-0 px-6 text-[15px] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "بيتلخّص…" : "لخّص الملف"}
                </button>
              </div>
              <p className="mt-3 text-[11px] leading-6 text-ink-soft">
                PDF، أو Word (docx)، أو PowerPoint (pptx)، أو ملف نصي. أقصى
                حجم {arabicNumber(MAX_FILE_MB)} ميجا. صيغ Word و PowerPoint
                القديمة (doc و ppt) مش مدعومة، احفظها PDF الأول.
              </p>
              {file && (
                <p className="mt-2 text-[11px] text-ink-soft">
                  {file.name} ·{" "}
                  {arabicNumber(Math.max(1, Math.round(file.size / 1024)))} كيلوبايت
                </p>
              )}
            </>
          )}
        </form>

        {!result && !loading && (
          <ol className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              "حط لينك فيديو أو ارفع ملف",
              "بنقرا المحتوى ونرتّبه",
              "تاخد الشرح وأسئلة الاختبار",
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
                  {mode === "file"
                    ? "الملف الواحد بياخد من ١٠ لـ ٤٠ ثانية على حسب حجمه."
                    : "الفيديو الواحد بياخد من ١٠ لـ ٤٠ ثانية على حسب طوله."}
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
                    {result.study.title || result.title || result.fileName || "شرح دراسي"}
                  </h2>
                  <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft">
                    {result.channel && <span>{result.channel}</span>}
                    {!result.channel && result.fileName && (
                      <span>
                        {result.fileName}
                        {result.label ? ` · ${result.label}` : ""}
                      </span>
                    )}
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
                    {mode === "file" ? "ملف تاني" : "فيديو تاني"}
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

            {result.study.quiz && result.study.quiz.length > 0 && (
              <section className="st-card mt-6 p-6 sm:p-8">
                {sectionTitle("اختبر نفسك", "bg-mint")}
                <p className="mt-3 text-[12px] leading-7 text-ink-soft">
                  جاوب الأول من غير ما تشوف الإجابات، وبعد ما تخلص اضغط «صحّح
                  لي» تشوف نتيجتك والإجابات الصح.
                </p>
                <ol className="mt-5 space-y-3">
                  {result.study.quiz.map((item, index) => {
                    const chosen = answers[index] || "";
                    const isRight = revealed && chosen === item.answer;
                    const isWrong = revealed && !!chosen && chosen !== item.answer;

                    return (
                      <li
                        key={`${item.q}-${index}`}
                        className="rounded-xl border-[2.5px] border-ink bg-paper p-4"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[2.5px] border-ink bg-sun text-[11px] font-bold">
                            {arabicNumber(index + 1)}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-[14px] font-semibold leading-8">
                              {item.q}
                            </p>

                            {item.type === "short" ? (
                              <textarea
                                value={chosen}
                                onChange={(event) =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    [index]: event.target.value,
                                  }))
                                }
                                disabled={revealed}
                                rows={3}
                                placeholder="اكتب إجابتك هنا…"
                                className="st-input mt-3 w-full px-3 py-2 text-[13px] leading-7 disabled:opacity-70"
                              />
                            ) : (
                              <div className="mt-3 flex flex-col gap-2">
                                {item.options.map((option) => {
                                  const picked = chosen === option;
                                  const right = revealed && option === item.answer;
                                  const wrong =
                                    revealed && picked && option !== item.answer;

                                  return (
                                    <button
                                      key={option}
                                      type="button"
                                      disabled={revealed}
                                      onClick={() =>
                                        setAnswers((prev) => ({
                                          ...prev,
                                          [index]: option,
                                        }))
                                      }
                                      className={`flex items-center gap-3 rounded-xl border-[2.5px] border-ink px-3 py-2 text-right text-[13px] leading-7 transition-colors duration-150 disabled:cursor-default ${
                                        right
                                          ? "bg-mint"
                                          : wrong
                                            ? "bg-danger-bg"
                                            : picked
                                              ? "bg-sun"
                                              : "bg-parchment"
                                      }`}
                                    >
                                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-[2px] border-ink text-[10px]">
                                        {picked ? "●" : ""}
                                      </span>
                                      <span className="flex-1">{option}</span>
                                      {right && <span aria-hidden="true">✓</span>}
                                      {wrong && <span aria-hidden="true">✕</span>}
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            {revealed && item.type === "short" && (
                              <p className="mt-3 border-t-2 border-dashed border-line/30 pt-3 text-[13px] leading-8 text-ink-soft">
                                <span className="font-display text-ink">
                                  الإجابة النموذجية:{" "}
                                </span>
                                {item.answer}
                              </p>
                            )}

                            {revealed && item.type !== "short" && !isRight && (
                              <p className="mt-2 text-[12px] leading-7 text-ink-soft">
                                الإجابة الصح:{" "}
                                <span className="font-semibold text-ink">
                                  {item.answer}
                                </span>
                              </p>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {revealed ? (
                    <>
                      <p className="text-[13px] font-semibold">
                        نتيجتك: {arabicNumber(quizScore)} من{" "}
                        {arabicNumber(quizGraded)}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setAnswers({});
                          setRevealed(false);
                        }}
                        className="st-btn st-btn-ghost h-9 px-4 text-[13px]"
                      >
                        جرّب تاني
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealed(true)}
                      className="st-btn st-btn-mint h-10 px-5 text-[14px]"
                    >
                      صحّح لي
                    </button>
                  )}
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
                  width: SHEET_W,
                  padding: "44px 72px 40px",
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
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#ff5c4d",
                      }}
                    >
                      شرح دراسي
                    </p>
                    <p
                      style={{
                        margin: "4px 0 0",
                        fontSize: 24,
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
                    margin: "12px 0 0",
                    padding: "4px 16px 8px",
                    fontSize: 28,
                    lineHeight: 1.5,
                    fontWeight: 700,
                    fontFamily: "var(--font-marhey)",
                    backgroundColor: "#ffc93c",
                    border: "3px solid #14110f",
                    borderRadius: 16,
                    boxShadow: "6px 6px 0 #14110f",
                  }}
                >
                  {result.study.title || result.title || result.fileName || "شرح دراسي"}
                </h1>

                {(result.channel || result.fileName || result.videoId) && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      gap: 16,
                      marginTop: 10,
                      fontSize: 13,
                      color: "#5e564b",
                    }}
                  >
                    <span>{result.channel || result.fileName || ""}</span>
                    {result.videoId && (
                      <span style={{ direction: "ltr" }}>
                        {`https://www.youtube.com/watch?v=${result.videoId}`}
                      </span>
                    )}
                  </div>
                )}

                {result.study.overview && (
                  <div
                    style={{
                      marginTop: 14,
                      padding: 16,
                      fontSize: 16,
                      lineHeight: 1.9,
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
                    <ol
                      style={{
                        margin: "12px 0 0",
                        padding: "0 22px 0 0",
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        columnGap: 28,
                        rowGap: 8,
                      }}
                    >
                      {result.study.keyPoints.map((point) => (
                        <li
                          key={point}
                          style={{
                            fontSize: 16,
                            lineHeight: 1.85,
                            marginBottom: 4,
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
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 8,
                        marginTop: 8,
                      }}
                    >
                    {result.study.definitions.map((item) => (
                      <div
                        key={item.term}
                        style={{
                          marginTop: 0,
                          padding: 11,
                          backgroundColor: "#fff8e7",
                          border: "2.5px solid #14110f",
                          borderRadius: 12,
                        }}
                      >
                        <p
                          style={{
                            margin: 0,
                            fontSize: 16,
                            fontWeight: 700,
                          }}
                        >
                          {item.term}
                        </p>
                        <p
                          style={{
                            margin: "4px 0 0",
                            fontSize: 15,
                            lineHeight: 1.8,
                            color: "#5e564b",
                          }}
                        >
                          {item.meaning}
                        </p>
                      </div>
                    ))}
                    </div>
                  </div>
                )}

                {result.study.examples.length > 0 && (
                  <div style={{ ...printCard, padding: 16 }}>
                    <p style={printHeading}>
                      <span
                        style={{ ...printDot, backgroundColor: "#7cc6fe" }}
                      />
                      أمثلة
                    </p>
                    <ul style={{ margin: "8px 0 0", padding: "0 20px 0 0" }}>
                      {result.study.examples.map((example) => (
                        <li
                          key={example}
                          style={{
                            fontSize: 16,
                            lineHeight: 1.85,
                            marginBottom: 2,
                          }}
                        >
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.study.quiz && result.study.quiz.length > 0 && (
                  <div style={printCard}>
                    <p style={printHeading}>
                      <span
                        style={{ ...printDot, backgroundColor: "#45d6a8" }}
                      />
                      اختبر نفسك
                    </p>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 10,
                        marginTop: 10,
                      }}
                    >
                      {result.study.quiz.map((item, index) => (
                        <div
                          key={`${item.q}-${index}`}
                          style={{
                            marginTop: 0,
                            padding: 11,
                            backgroundColor: "#fff8e7",
                            border: "2.5px solid #14110f",
                            borderRadius: 12,
                          }}
                        >
                          <p
                            style={{
                              margin: 0,
                              fontSize: 16,
                              fontWeight: 700,
                              lineHeight: 1.8,
                            }}
                          >
                            {`${arabicNumber(index + 1)}. ${item.q}`}
                          </p>
                          {item.type !== "short" && item.options.length > 0 && (
                            <p
                              style={{
                                margin: "4px 0 0",
                                fontSize: 14,
                                lineHeight: 1.8,
                                color: "#5e564b",
                              }}
                            >
                              {item.options.join(" · ")}
                            </p>
                          )}
                          <p
                            style={{
                              margin: "4px 0 0",
                              fontSize: 14,
                              lineHeight: 1.8,
                              color: "#5e564b",
                            }}
                          >
                            {`الإجابة: ${item.answer}`}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <p
                  data-pdf="footer"
                  style={{
                    margin: "22px 0 0",
                    fontSize: 12,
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
