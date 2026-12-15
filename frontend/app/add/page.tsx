"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckIcon, FileIcon } from "../Components/Icons";
import { arabicNumber } from "../lib/format";

const API_URL = "https://as-tedu.vercel.app";
const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

type Subject = { title: string; prof: string };
type Status = { tone: "success" | "error"; message: string } | null;

async function uploadToCloudinary(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  body.append("upload_preset", UPLOAD_PRESET!);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
    { method: "POST", body },
  );
  if (!res.ok) throw new Error("Upload failed");

  const data = await res.json();
  return data.secure_url;
}

function formatSize(bytes: number) {
  const megabytes = bytes / (1024 * 1024);
  const value =
    megabytes >= 1
      ? `${megabytes.toFixed(1)} MB`
      : `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return arabicNumber(value).replace(".", "٫");
}

const labelClass = "mb-2 block text-xs font-medium text-ink-soft";
const inputClass =
  "h-12 w-full border border-line bg-paper px-4 text-[15px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-soft/55 focus:border-brass";

export default function Add() {
  return (
    <Suspense fallback={null}>
      <AddForm />
    </Suspense>
  );
}

function AddForm() {
  const searchParams = useSearchParams();
  const presetSubject = searchParams.get("subject") ?? "";

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [subject, setSubject] = useState(presetSubject);
  const [newSubject, setNewSubject] = useState("");
  const [creatingSubject, setCreatingSubject] = useState(false);
  const [createdSubject, setCreatedSubject] = useState<string | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  useEffect(() => {
    if (presetSubject) setSubject(presetSubject);
  }, [presetSubject]);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_URL}/subjects`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then(setSubjects)
      .catch(() => {
        /* The select falls back to its loading label. */
      });

    return () => controller.abort();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    const newSubjectTitle = creatingSubject ? newSubject.trim() : "";
    const subjectTitle = creatingSubject ? newSubjectTitle : subject;
    const title = (data.get("title") as string).trim();
    const author = (data.get("author") as string).trim();
    const files = data.getAll("files") as File[];

    if (!subjectTitle) {
      setStatus({
        tone: "error",
        message: creatingSubject
          ? "اكتب اسم المادة الجديدة."
          : "اختر المادة أولاً.",
      });
      return;
    }

    if (creatingSubject && subjectTitle.length < 2) {
      setStatus({ tone: "error", message: "اسم المادة قصير جداً." });
      return;
    }

    if (!title || !author) {
      setStatus({ tone: "error", message: "أكمل بيانات الملخّص أولاً." });
      return;
    }

    if (files.length === 0) {
      setStatus({ tone: "error", message: "اختر ملفاً واحداً على الأقل." });
      return;
    }

    if (files.length > 5) {
      setStatus({
        tone: "error",
        message: "يمكن رفع خمسة ملفات كحد أقصى في المرة الواحدة.",
      });
      return;
    }

    if (files.some((file) => file.size > 10 * 1024 * 1024)) {
      setStatus({
        tone: "error",
        message: "يجب ألا يتجاوز حجم كل ملف ١٠ ميغابايت.",
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      if (creatingSubject) {
        const subjectRes = await fetch(`${API_URL}/subjects`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: subjectTitle, prof: "" }),
        });

        // 409 means the subject is already there, which is what we want anyway.
        if (!subjectRes.ok && subjectRes.status !== 409) {
          throw new Error("Subject creation failed");
        }

        setCreatedSubject(subjectTitle);
        setSubjects((current) =>
          current.some((item) => item.title === subjectTitle)
            ? current
            : [...current, { title: subjectTitle, prof: "" }],
        );
      }

      const urls = await Promise.all(files.map(uploadToCloudinary));

      for (let i = 0; i < files.length; i++) {
        const res = await fetch(
          `${API_URL}/subjects/${encodeURIComponent(subjectTitle)}/summaries`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: files.length > 1 ? `${title} (${i + 1})` : title,
              author,
              fileUrl: urls[i],
              fileType: files[i].type === "application/pdf" ? "pdf" : "image",
            }),
          },
        );
        if (!res.ok) throw new Error("Save failed");
      }

      form.reset();
      setSelectedFiles([]);
      if (creatingSubject) {
        setSubject(subjectTitle);
        setNewSubject("");
        setCreatingSubject(false);
      }
      setStatus({
        tone: "success",
        message: "تم نشر الملخّص. شكراً لمساهمتك في الأرشيف.",
      });
    } catch (err) {
      console.error(err);
      setStatus({
        tone: "error",
        message: "تعذّر نشر الملخّص، حاول مرة أخرى.",
      });
    } finally {
      setSubmitting(false);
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
          <span className="text-ink">أضف ملخّصاً</span>
        </nav>

        <div className="mt-8">
          <p className="text-[11px] text-brass">مساهمة في الأرشيف</p>
          <h1 className="mt-4 font-display text-4xl leading-[1.4] text-brand sm:text-5xl">
            أضف ملخّصاً
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-8 text-ink-soft">
            ارفع ملفات PDF أو صوراً، وستظهر مباشرة في أرشيف المادة التي
            تختارها.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 border border-line bg-parchment">
          <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
            <div>
              <p className="font-display text-xl text-brand">بيانات الملخّص</p>
              <p className="mt-1 text-[11px] text-ink-soft">
                المعلومات التي ستظهر للزملاء مع الملفات.
              </p>
            </div>
          </div>

          <div className="grid gap-6 p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label htmlFor="subject" className={labelClass}>
                  المادة
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setCreatingSubject((current) => !current);
                    setStatus(null);
                  }}
                  className="mb-2 text-xs text-brass underline-offset-4 transition-colors duration-200 hover:text-brand hover:underline"
                >
                  {creatingSubject ? "اختر مادة موجودة" : "مادة جديدة؟ أنشئها هنا"}
                </button>
              </div>

              {creatingSubject ? (
                <input
                  id="newSubject"
                  name="newSubject"
                  dir="auto"
                  maxLength={80}
                  required
                  value={newSubject}
                  onChange={(event) => setNewSubject(event.target.value)}
                  placeholder="اسم المادة الجديدة، مثال: مدخل إلى علم النفس"
                  className={inputClass}
                />
              ) : (
                <div className="relative">
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    className={`${inputClass} appearance-none pe-10`}
                  >
                    <option value="" disabled>
                      {subjects.length > 0
                        ? "اختر المادة"
                        : "جارٍ تحميل المواد…"}
                    </option>
                    {subject &&
                      !subjects.some((item) => item.title === subject) && (
                        <option value={subject}>{subject}</option>
                      )}
                    {subjects.map((item) => (
                      <option key={item.title} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                  <span
                    className="pointer-events-none absolute end-4 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border border-brass"
                    aria-hidden="true"
                  />
                </div>
              )}

              <p className="mt-2 text-[11px] leading-5 text-ink-soft">
                {creatingSubject
                  ? "المادة الجديدة تُضاف إلى قائمة المواد وتظهر للجميع في الأرشيف."
                  : "المادة غير موجودة؟ اضغط «مادة جديدة» لإنشائها."}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="title" className={labelClass}>
                  عنوان الملخّص
                </label>
                <input
                  id="title"
                  name="title"
                  dir="auto"
                  maxLength={120}
                  required
                  placeholder="مثال: ملخّص الفصل الأول"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="author" className={labelClass}>
                  اسم الرافع
                </label>
                <input
                  id="author"
                  name="author"
                  dir="auto"
                  maxLength={40}
                  required
                  placeholder="الاسم الذي سيظهر مع الملف"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <span className={labelClass}>ملفات الملخّص</span>
              <label
                htmlFor="files"
                className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-line-strong bg-paper px-6 py-9 text-center transition-colors duration-200 hover:border-brass focus-within:border-brass"
              >
                <span className="flex h-11 w-11 items-center justify-center border border-brass/40 text-brass">
                  <FileIcon className="h-5 w-5" />
                </span>
                <span className="mt-4 text-sm text-ink">
                  اختر ملفات PDF أو صوراً
                </span>
                <span className="mt-1.5 text-[11px] leading-5 text-ink-soft">
                  حتى ٥ ملفات، وبحد أقصى ١٠ ميغابايت للملف الواحد.
                </span>
                <input
                  id="files"
                  name="files"
                  type="file"
                  multiple
                  accept="image/*,application/pdf"
                  onChange={(event) => {
                    setSelectedFiles(Array.from(event.target.files ?? []));
                    setStatus(null);
                  }}
                  className="sr-only"
                />
              </label>

              {selectedFiles.length > 0 && (
                <ul className="mt-3 divide-y divide-line border border-line bg-paper">
                  {selectedFiles.map((file, index) => (
                    <li
                      key={`${file.name}-${index}`}
                      className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs"
                    >
                      <span className="truncate text-ink">{file.name}</span>
                      <span className="shrink-0 text-ink-soft">
                        {formatSize(file.size)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="border-t border-line bg-paper px-6 py-5 sm:px-8">
            {status && (
              <div
                role={status.tone === "error" ? "alert" : "status"}
                className={`mb-5 flex items-start gap-3 border px-4 py-3 text-sm ${
                  status.tone === "success"
                    ? "border-brass/40 bg-[#f3ecdc] text-brand"
                    : "border-[#d3a495] bg-danger-bg text-danger"
                }`}
              >
                {status.tone === "success" ? (
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <span
                    className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-current"
                    aria-hidden="true"
                  />
                )}
                <div className="leading-6">
                  <p>{status.message}</p>
                  {status.tone === "success" && createdSubject && (
                    <Link
                      href={`/${encodeURIComponent(createdSubject)}`}
                      className="mt-1 inline-block text-brass underline-offset-4 hover:underline"
                    >
                      افتح مادة «{createdSubject}»
                    </Link>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] leading-5 text-ink-soft">
                بالمتابعة أنت تؤكد أن الملفات مناسبة للمشاركة.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="h-12 bg-brand px-10 text-sm text-paper transition-colors duration-200 hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "جارٍ النشر…" : "نشر الملخّص"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
