"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import CopyLinkButton from "../Components/CopyLinkButton";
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
      <span className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#ddf7ee] text-brass">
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
          <h2 className="st-h2 mt-1.5 text-[28px] sm:text-[36px]">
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
                className="st-input h-11 w-full ps-10 pe-10 text-sm"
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
        <div className="st-card mt-8 flex flex-col items-center px-6 py-16 text-center">
          <p className="st-h2 text-2xl">
            لا توجد ملخّصات بعد
          </p>
          <p className="mt-2 text-sm leading-7 text-ink-soft">
            كن أول من يضيف ملخّصاً لهذه المادة.
          </p>
          <Link
            href={`/add?subject=${encodeURIComponent(subjectTitle)}`}
            className="st-btn mt-7 h-11 px-6 text-sm"
          >
            أضف ملخّصاً
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="st-card mt-8 flex flex-col items-center px-6 py-16 text-center">
          <p className="st-h2 text-2xl">
            لا توجد نتائج مطابقة
          </p>
          <p className="mt-2 text-sm leading-7 text-ink-soft">
            جرّب كلمة أخرى من عنوان الملخّص أو اسم الرافع.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="st-btn st-btn-ghost mt-7 h-11 px-6 text-sm"
          >
            عرض كل الملخّصات
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((summary) => (
            <li
              key={summary.id}
              className="st-card st-lift group relative flex flex-col overflow-hidden"
            >
              <CopyLinkButton
                path={`/s/${summary.id}`}
                ariaLabel={`انسخ رابط ملخّص ${summary.title}`}
                copiedLabel="اتنسخ"
                className="st-icon-btn absolute start-3 top-3 z-10 h-9 w-9"
                iconClassName="h-4 w-4"
              />
              <button
                type="button"
                onClick={() => setActive(summary)}
                aria-label={`معاينة ${summary.title}`}
                className="relative block aspect-[3/4] w-full overflow-hidden bg-[#ddf7ee] text-start"
              >
                <FileThumbnail summary={summary} />
                <span className="absolute end-3 top-3 rounded-md border-[2px] border-ink bg-sun px-2 py-1 text-[10px] font-bold tracking-[0.08em] text-ink">
                  {fileTypeLabel(summary.fileType)}
                </span>
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-center bg-ink/90 py-2 text-[11px] font-semibold text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  معاينة الملف
                </span>
              </button>

              <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                <h3 className="line-clamp-2 min-h-14 font-display text-[21px] leading-7 text-ink">
                  {summary.title}
                </h3>

                <div className="mt-auto flex gap-2 pt-5">
                  <button
                    type="button"
                    onClick={() => setActive(summary)}
                    className="st-btn-ghost-soft h-10 flex-1 text-sm"
                  >
                    معاينة
                  </button>
                  <a
                    href={downloadUrl(summary.fileUrl)}
                    download
                    className="st-btn h-10 flex-1 text-sm"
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
            className={`st-card flex w-full max-w-5xl flex-col ${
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
                  className="st-h2 mt-1 line-clamp-2 text-xl sm:text-2xl"
                >
                  {active.title}
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={downloadUrl(active.fileUrl)}
                  download
                  className="st-btn h-10 px-5 text-sm"
                >
                  تحميل
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="إغلاق المعاينة"
                  className="st-icon-btn h-10 w-10"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              className={`relative overflow-hidden bg-[#f3efe4] ${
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
              <div className="flex items-center gap-4">
                <CopyLinkButton
                  path={`/s/${active.id}`}
                  label="نسخ الرابط"
                  ariaLabel={`انسخ رابط ملخّص ${active.title}`}
                  className="text-[11.5px] text-brass underline-offset-4 transition-colors hover:text-brand hover:underline"
                  iconClassName="h-3.5 w-3.5"
                />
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
        </div>
      )}
    </div>
  );
}
