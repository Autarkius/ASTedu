"use client";

import { useEffect, useState } from "react";

/**
 * إعلان سيرفر المذاكرة على ديسكورد.
 *
 * بيظهر كل مرة حد يفتح الموقع. القفل بيقفله في الصفحة دي بس، وأول ما
 * الصفحة تتحمل من جديد بيرجع. الكارت نفسه بس اللي بيغطي حتة صغيرة من
 * تحت، والصفحة وراه شغالة عادي.
 */
const ANNOUNCEMENT = {
  invite: "https://discord.gg/ptZVnTKPs",
  key: "fawzy-discord-announcement",
};

const ROOMS = [
  "غرفة لمذاكرة الكلية بتاعتنا (آداب).",
  "غرفة للمبرمجين.",
  "غرفة عامة لأي حد بيذاكر باختلاف تخصصه.",
];

const RULES = [
  "ممنوع الكلام في مواضيع جانبية غير المذاكرة.",
  "ممنوع إنك تدخل لأي أحد برايفت.",
];

export default function DiscordAnnouncement() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      /* Older versions remembered a dismissal here. Drop it so nobody who
         closed the announcement before keeps missing it. */
      window.localStorage.removeItem(ANNOUNCEMENT.key);
    } catch {
      /* Storage blocked: nothing to clear, and the announcement shows anyway. */
    }

    const timer = window.setTimeout(() => setOpen(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function dismiss() {
    /* Closes it for this page view only. It comes back on the next load. */
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[1250] flex justify-center p-3 sm:p-4">
      <div
        role="dialog"
        aria-label="إعلان سيرفر المذاكرة على ديسكورد"
        dir="rtl"
        className="pointer-events-auto flex w-full max-w-[520px] flex-col overflow-hidden rounded-2xl border-[3px] border-ink bg-paper shadow-[6px_6px_0_var(--ink)] motion-safe:animate-[annIn_360ms_ease-out]"
        style={{ maxHeight: "calc(100dvh - 24px)" }}
      >
        <style>{`
          @keyframes annIn {
            from { opacity: 0; transform: translateY(24px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>

        <div className="flex shrink-0 items-center justify-between gap-3 border-b-[3px] border-ink bg-lilac px-4 py-2.5">
          <p className="font-display text-[15px] leading-none">
            سيرفر مذاكرة على ديسكورد 📚
          </p>
          <button
            type="button"
            onClick={dismiss}
            aria-label="إغلاق الإعلان"
            className="st-icon-btn h-8 w-8 shrink-0 text-sm"
          >
            ✕
          </button>
        </div>

        {/* تنبيه لازم يتشاف قبل زرار الدخول. */}
        <p className="shrink-0 border-b-[3px] border-ink bg-danger px-4 py-2 text-center text-[13px] font-bold leading-snug text-paper">
          ⚠️ السيرفر للرجال فقط
        </p>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3.5">
          <p className="text-[13px] leading-relaxed text-ink">
            سيرفر بنخش نذاكر فيه باختلاف التخصصات: سواء بتذاكر للكلية، بتذاكر
            برمجة، أو بتذاكر أي حاجة. الهدف منه التعاون والتشجيع وإنك تقابل ناس
            من مختلف التخصصات. فيه ٣ غرف صوتية:
          </p>

          <ol className="mt-2.5 space-y-1.5">
            {ROOMS.map((room, index) => (
              <li key={room} className="flex items-start gap-2 text-[13px]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-sun text-[11px] font-bold leading-none">
                  {["١", "٢", "٣"][index]}
                </span>
                <span className="leading-relaxed">{room}</span>
              </li>
            ))}
          </ol>

          <p className="mt-3 rounded-xl border-[2.5px] border-ink bg-parchment px-3 py-2 text-[12.5px] leading-relaxed">
            المذاكرة بتكون كل يوم الساعة ٦ مساءً: بنفتح الكول، ومحدش بيشرح حاجة،
            لكن كل شخص بيذاكر لوحده على أساس البومودورو ٤٥ دقيقة مذاكرة و١٠
            راحة، وواحد بيقرأ وبنذاكر سوا وبنسأل ونجاوب. وفكرة السيرفر كلها{" "}
            <span dir="ltr" className="whitespace-nowrap">
              study with me
            </span>
            ، كتشجيع بس.
          </p>

          <p className="mt-2.5 text-[12.5px] leading-relaxed text-ink-soft">
            التخصصات اللي أكتر من شخص مشترك فيها بنحط لها tasks وبنذاكرها كل يوم،
            والتاسكات دي بتنزل في text channels بتاعت المذاكرة للكلية.
          </p>

          <div className="mt-3">
            <p className="st-tag text-[11px]">القواعد</p>
            <ul className="mt-2 space-y-1">
              {RULES.map((rule) => (
                <li key={rule} className="flex items-start gap-2 text-[12.5px]">
                  <span aria-hidden="true" className="mt-[2px] text-coral">
                    ●
                  </span>
                  <span className="leading-relaxed">{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 border-t-[3px] border-ink px-4 py-3">
          <a
            href={ANNOUNCEMENT.invite}
            target="_blank"
            rel="noopener noreferrer"
            className="st-btn st-btn-coral h-10 flex-1 text-[13px]"
          >
            ادخل السيرفر
          </a>
          <button
            type="button"
            onClick={dismiss}
            className="st-btn st-btn-ghost h-10 px-4 text-[13px]"
          >
            مش دلوقتي
          </button>
        </div>
      </div>
    </div>
  );
}
