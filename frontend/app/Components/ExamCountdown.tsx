"use client";

import { useEffect, useState } from "react";

/**
 * عدّاد أول امتحان.
 *
 * كل حاجة تتغيّر من هنا: المادة، والوقت، والسطر اللي تحت. الوقت مكتوب
 * بتوقيت القاهرة (+02:00) في نفس السطر، فالعدّاد بيطلع صح لأي زائر
 * في أي توقيت في العالم.
 */
const EXAM = {
  label: "الامتحان الجاي",
  subject: "اللغة اللاتينية",
  // ٣١ ديسمبر ٢٠٢٦، الساعة ١ بعد الظهر بتوقيت القاهرة.
  startsAt: "2026-12-31T13:00:00+02:00",
  when: "الخميس ٣١ ديسمبر ٢٠٢٦ · ١:٠٠ بعد الظهر",
  done: "الامتحان بدأ — بالتوفيق 🤍",
};

const ARABIC = "٠١٢٣٤٥٦٧٨٩";

function arabic(value: number, pad = 2) {
  return String(value)
    .padStart(pad, "0")
    .replace(/\d/g, (digit) => ARABIC[Number(digit)]);
}

type Left = { days: number; hours: number; minutes: number; seconds: number };

function timeLeft(target: number): Left {
  const total = Math.max(0, target - Date.now());
  const seconds = Math.floor(total / 1000);
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}

const UNITS: Array<{ key: keyof Left; label: string }> = [
  { key: "days", label: "يوم" },
  { key: "hours", label: "ساعة" },
  { key: "minutes", label: "دقيقة" },
  { key: "seconds", label: "ثانية" },
];

export default function ExamCountdown() {
  const target = new Date(EXAM.startsAt).getTime();
  // null before the first tick, so the server and the browser agree on the
  // first paint and the numbers only appear once we know the real time.
  const [left, setLeft] = useState<Left | null>(null);

  useEffect(() => {
    const tick = () => setLeft(timeLeft(target));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  const started = left !== null && left.days + left.hours + left.minutes + left.seconds === 0;

  return (
    <div className="st-card mt-8 px-4 py-5 text-start sm:px-6 sm:py-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div>
          <p className="st-chip st-chip-coral px-3 py-1 text-[11px]">
            {EXAM.label}
          </p>
          <p className="mt-2.5 font-display text-[26px] leading-tight sm:text-[30px]">
            {EXAM.subject}
          </p>
          <p className="mt-1 text-[12px] text-ink-soft">{EXAM.when}</p>
        </div>

        {started ? (
          <p className="font-display text-[22px] leading-tight sm:text-[26px]">
            {EXAM.done}
          </p>
        ) : (
          <div
            className="grid grid-cols-4 gap-2 sm:gap-2.5"
            role="timer"
            aria-live="off"
            aria-label={`باقي على امتحان ${EXAM.subject}`}
          >
            {UNITS.map((unit) => (
              <div
                key={unit.key}
                className="flex min-w-0 flex-col items-center rounded-xl border-[3px] border-ink bg-parchment px-1.5 py-2 shadow-[3px_3px_0_var(--ink)] sm:px-2.5"
              >
                <span className="font-display text-[22px] leading-none tabular-nums sm:text-[26px]">
                  {left ? arabic(left[unit.key], unit.key === "days" ? 1 : 2) : "––"}
                </span>
                <span className="mt-1 text-[10px] leading-none text-ink-soft">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
