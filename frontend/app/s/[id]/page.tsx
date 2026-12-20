import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CopyLinkButton from "../../Components/CopyLinkButton";
import {
  downloadUrl,
  fileTypeLabel,
  socialImageUrl,
  thumbnailUrl,
} from "../../lib/format";

const API_URL = "https://as-tedu.vercel.app";

type SharedSummary = {
  id: number;
  title: string;
  author: string | null;
  fileUrl: string;
  fileType: string;
  subjectTitle: string;
};

async function fetchSummary(id: string): Promise<SharedSummary | null> {
  if (!/^\d+$/.test(id)) return null;

  const res = await fetch(`${API_URL}/summaries/${id}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load summary");

  return (await res.json()) as SharedSummary;
}

function summaryDescription(summary: SharedSummary) {
  const author = summary.author ? `، رفعه ${summary.author}` : "";
  return `ملخّص «${summary.title}» لمادة ${summary.subjectTitle}${author}. من أرشيف عم فوزي القط.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const summary = await fetchSummary(id);

  if (!summary) {
    return { title: "الملخّص غير موجود" };
  }

  const description = summaryDescription(summary);
  const image = socialImageUrl(summary.fileUrl, summary.fileType);

  return {
    title: summary.title,
    description,
    alternates: { canonical: `/s/${summary.id}` },
    openGraph: {
      title: summary.title,
      description,
      url: `/s/${summary.id}`,
      siteName: "عم فوزي القط",
      locale: "ar_EG",
      type: "article",
      images: [{ url: image, alt: summary.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: summary.title,
      description,
      images: [image],
    },
  };
}

function SummarySkeleton() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-10 lg:px-8">
      <div className="st-panel h-56 animate-pulse opacity-60" />
      <div className="st-card mt-10 h-[60vh] animate-pulse opacity-60" />
    </main>
  );
}

async function SummaryContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const summary = await fetchSummary(id);
  if (!summary) notFound();

  const subjectHref = `/${encodeURIComponent(summary.subjectTitle)}`;
  const linkPath = `/s/${summary.id}`;

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-10 lg:px-8">
      <nav
        aria-label="مسار التصفح"
        className="flex flex-wrap items-center gap-2 text-xs text-ink-soft"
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
        <Link
          href={subjectHref}
          className="transition-colors duration-200 hover:text-brand"
        >
          {summary.subjectTitle}
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <span className="text-ink">ملخّص</span>
      </nav>

      <header className="st-panel relative mt-6 overflow-hidden px-7 py-9 sm:px-10 sm:py-11">
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
            <p className="text-[11px] text-brass-soft">ملخّص من الأرشيف</p>
          </div>

          <h1 className="st-h2 mt-3 text-balance text-3xl leading-[1.5] text-paper sm:text-4xl">
            {summary.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] text-paper/70">
            <span>المادة: {summary.subjectTitle}</span>
            {summary.author && (
              <>
                <span className="text-brass-soft" aria-hidden="true">
                  ·
                </span>
                <span>رفعه: {summary.author}</span>
              </>
            )}
            <span className="text-brass-soft" aria-hidden="true">
              ·
            </span>
            <span className="rounded-md border-[2px] border-paper/40 px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] text-paper">
              {fileTypeLabel(summary.fileType)}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={downloadUrl(summary.fileUrl)}
              download
              className="st-btn h-11 px-6 text-sm"
            >
              تحميل الملخّص
            </a>
            <CopyLinkButton
              path={linkPath}
              label="نسخ الرابط"
              ariaLabel="انسخ رابط الملخّص"
              className="st-btn st-btn-ghost h-11 px-6 text-sm"
              iconClassName="h-4 w-4"
            />
            <Link
              href={subjectHref}
              className="text-[12px] text-brass-soft underline-offset-4 transition-colors hover:text-paper hover:underline"
            >
              شوف كل ملخّصات المادة
            </Link>
          </div>
        </div>
      </header>

      <section className="mt-8" aria-label="الملف">
        <div className="st-card overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-6">
            <p className="text-[11px] text-brass">الملف</p>
            <a
              href={summary.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11.5px] text-brass underline-offset-4 transition-colors hover:text-brand hover:underline"
            >
              افتح الملف في تبويب جديد
            </a>
          </div>

          <div className="bg-[#f3efe4]">
            {summary.fileType === "pdf" ? (
              <iframe
                src={`${summary.fileUrl}#toolbar=0&navpanes=0&view=FitH`}
                title={summary.title}
                className="h-[78vh] min-h-[420px] w-full"
              />
            ) : (
              <div className="flex items-center justify-center p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumbnailUrl(summary.fileUrl, summary.fileType)}
                  alt={summary.title}
                  className="max-h-[78vh] w-auto max-w-full object-contain"
                />
              </div>
            )}
          </div>
        </div>

        <p className="mt-4 text-[11.5px] leading-6 text-ink-soft">
          الرابط ده بيفتح الملخّص لوحده، وينفع تبعته لأي حد.
        </p>
      </section>
    </main>
  );
}

export default function SharedSummaryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<SummarySkeleton />}>
      <SummaryContent params={params} />
    </Suspense>
  );
}
