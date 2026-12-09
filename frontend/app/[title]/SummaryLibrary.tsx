"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CloseIcon,
  FileIcon,
  ImageIcon,
  SearchIcon,
} from "../Components/Icons";
import {
  arabicNumber,
  downloadUrl,
  fileTypeLabel,
  normalizeArabic,
  summaryCount,
  thumbnailUrl,
} from "../lib/format";

export type Summary = {
  id: number;
  title: string;
  author: string | null;
  fileUrl: string;
  fileType: "pdf" | "image" | string;
};

function FileThumbnail({ summary }: { summary: Summary }) {
  const [failed, setFailed] = useState(false);
  const src = thumbnailUrl(summary.fileUrl, summary.fileType);

  if (failed) {
    return (
      <span className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#ece4d3] text-brass">
        {summary.fileType === "pdf" ? (
          <FileIcon className="h-10 w-10" strokeWidth={1} />
        ) : (
          <ImageIcon className="h-10 w-10" strokeWidth={1} />
        )}
        <span className="text-[11px] text-ink-soft">
          {fileTypeLabel(summary.fileType)}
        </span>
      </span>
    );
  }

  return (
    // Cloudinary previews are already transformed and sized at the edge.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={`معاينة صفحة من ${summary.title}`}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
    />
  );
}

export default function SummaryLibrary({
  summaries,
  subjectTitle,
}: {
  summaries: Summary[];
  subjectTitle: string;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Summary | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const filtered = useMemo(() => {
    const words = normalizeArabic(query).split(/\s+/).filter(Boolean);
    if (words.length === 0) return summaries;

    return summaries.filter((summary) => {
      const haystack = normalizeArabic(
        `${summary.title} ${summary.author ?? ""}`,
      );
      return words.every((word) => haystack.includes(word));
    });
  }, [query, summaries]);

  useEffect(() => {
    if (!active) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [active]);

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] text-brass">أرشيف المادة</p>
          <h2 className="mt-1.5 font-display text-3xl text-brand sm:text-[34px]">
            الملخّصات
          </h2>
        </div>

        {summaries.length > 0 && (
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-5">
            <label className="relative block w-full sm:w-72">
              <span className="sr-only">بحث في الملخّصات</span>
              <SearchIcon className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brass" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ابحث في الملخّصات"
                className="h-11 w-full border border-line bg-parchment ps-10 pe-10 text-sm text-ink outline-none transition-colors duration-200 placeholder:text-ink-soft/60 hover:border-line-strong focus:border-brass"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="مسح البحث"
                  className="absolute end-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-ink-soft transition-colors hover:text-brand"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              )}
            </label>
            <p className="shrink-0 text-xs text-ink-soft">
              {query
                ? `${arabicNumber(filtered.length)} من ${arabicNumber(summaries.length)}`
                : summaryCount(summaries.length)}
            </p>
          </div>
        )}
      </div>

      {summaries.length === 0 ? (
        <div className="mt-8 flex flex-col items-center border border-line bg-parchment px-6 py-16 text-center">
          <p className="font-display text-2xl text-brand">
            لا توجد ملخّصات بعد
          </p>
          <p className="mt-2 text-sm leading-7 text-ink-soft">
            كن أول من يضيف ملخّصاً لهذه المادة.
          </p>
          <Link
            href="/add"
            className="mt-7 flex h-10 items-center border border-brand bg-brand px-6 text-sm text-paper transition-colors duration-200 hover:bg-brand-deep"
          >
            أضف ملخّصاً
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-8 flex flex-col items-center border border-line bg-parchment px-6 py-16 text-center">
          <p className="font-display text-2xl text-brand">
            لا توجد نتائج مطابقة
          </p>
          <p className="mt-2 text-sm leading-7 text-ink-soft">
            جرّب كلمة أخرى من عنوان الملخّص أو اسم الرافع.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-7 h-10 border border-brand px-6 text-sm text-brand transition-colors duration-200 hover:bg-brand hover:text-paper"
          >
            عرض كل الملخّصات
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((summary) => (
            <li
              key={summary.id}
              className="group flex flex-col overflow-hidden border border-line bg-parchment transition-all duration-300 hover:border-brass-soft hover:shadow-[0_22px_48px_-32px_rgba(11,43,32,0.5)]"
            >
              <button
                type="button"
                onClick={() => setActive(summary)}
                aria-label={`معاينة ${summary.title}`}
                className="relative block aspect-[3/4] w-full overflow-hidden bg-[#ece4d3] text-start"
              >
                <FileThumbnail summary={summary} />
                <span className="absolute end-3 top-3 border border-brass/35 bg-paper/95 px-2 py-1 text-[10px] font-semibold tracking-[0.08em] text-brand">
                  {fileTypeLabel(summary.fileType)}
                </span>
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-center bg-brand/90 py-2 text-[11px] text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  معاينة الملف
                </span>
              </button>

              <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                <h3 className="line-clamp-2 min-h-14 font-display text-[21px] leading-7 text-brand">
                  {summary.title}
                </h3>
                <p className="mt-1.5 line-clamp-1 text-xs text-ink-soft">
                  {summary.author
                    ? `رفعه ${summary.author}`
                    : "رافع غير معروف"}
                </p>

                <div className="mt-auto flex gap-2 pt-5">
                  <button
                    type="button"
                    onClick={() => setActive(summary)}
                    className="h-10 flex-1 border border-line text-sm text-ink transition-colors duration-200 hover:border-brand hover:text-brand"
                  >
                    معاينة
                  </button>
                  <a
                    href={downloadUrl(summary.fileUrl)}
                    download
                    className="flex h-10 flex-1 items-center justify-center border border-brand bg-brand text-sm text-paper transition-colors duration-200 hover:border-brand-deep hover:bg-brand-deep"
                  >
                    تحميل
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {active && (
        <div
          className="fixed inset-0 z-[1200] flex items-end justify-center bg-brand-deep/70 p-3 sm:items-center sm:p-6"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActive(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="summary-preview-title"
            className={`flex w-full max-w-5xl flex-col border border-brass/40 bg-paper shadow-[0_32px_80px_-32px_rgba(0,0,0,0.55)] ${
              active.fileType === "pdf"
                ? "h-[92vh] sm:h-[88vh]"
                : "max-h-[92vh]"
            }`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <p className="text-[10px] text-brass">معاينة الملخّص</p>
                <h2
                  id="summary-preview-title"
                  className="mt-1 line-clamp-2 font-display text-xl leading-8 text-brand sm:text-2xl"
                >
                  {active.title}
                </h2>
                <p className="mt-1 text-xs text-ink-soft">
                  {[
                    active.author ? `رفعه ${active.author}` : null,
                    fileTypeLabel(active.fileType),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={downloadUrl(active.fileUrl)}
                  download
                  className="flex h-10 items-center border border-brand bg-brand px-5 text-sm text-paper transition-colors duration-200 hover:border-brand-deep hover:bg-brand-deep"
                >
                  تحميل
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="إغلاق المعاينة"
                  className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors duration-200 hover:border-brand hover:text-brand"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              className={`relative overflow-hidden bg-[#eae1cf] ${
                active.fileType === "pdf"
                  ? "flex-1"
                  : "flex items-center justify-center p-4"
              }`}
            >
              {active.fileType === "pdf" ? (
                <iframe
                  src={`${active.fileUrl}#toolbar=0&navpanes=0&view=FitH`}
                  title={active.title}
                  className="h-full w-full"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={active.fileUrl}
                  alt={active.title}
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-3 text-[11.5px] text-ink-soft sm:px-7">
              <span>المادة: {subjectTitle}</span>
              <a
                href={active.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brass underline-offset-4 transition-colors hover:text-brand hover:underline"
              >
                فتح الملف في تبويب جديد
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
