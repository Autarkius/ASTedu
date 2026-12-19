import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { arabicNumber } from "../lib/format";
import {
  hourLabel,
  sessionDate,
  sessionHours,
  sessionTotals,
  sessionWindow,
  tickedCount,
  type StudySession,
} from "../lib/sessions";
import { loadSessions } from "../lib/sessions-store";

export const metadata: Metadata = {
  title: "جلسات المذاكرة",
  description:
    "سجل جلسات سيرفر المذاكرة على ديسكورد: كل جلسة بتاريخها ومدتها وعدد اللي حضروا، والبنود اللي اتذاكرت، والإجمالي.",
};

const DISCORD_INVITE = "https://discord.gg/ptZVnTKPs";

// لون علامة الصح: أخضر واضح على ورق الموقع.
const TICK_GREEN = "#0f9d63";

// الحاجة اللي لسه مش معروفة بتتعرض «—» مش رقم متخمّن.
const UNKNOWN = "—";

const chip =
  "rounded-full border-[2.5px] border-ink px-2.5 py-0.5 text-[11px] font-semibold";

/** الإجماليات + الجلسات. دي الحتة اللي بتقرأ من الـ API وقت الطلب. */
async function SessionsBoard() {
  const { sessions } = await loadSessions();
  const totals = sessionTotals(sessions);

  const stats = [
    { label: "جلسة خلصت", value: arabicNumber(totals.sessions), tone: "bg-sun" },
    {
      label: "ساعة مذاكرة",
      value: totals.timedSessions ? arabicNumber(totals.hours) : UNKNOWN,
      tone: "bg-mint",
    },
    {
      label: "بند اتذاكر",
      value: arabicNumber(totals.coveredItems),
      tone: "bg-sky",
    },
    {
      label: "متوسط الحضور",
      value:
        totals.averageMembers === null
          ? UNKNOWN
          : arabicNumber(totals.averageMembers),
      tone: "bg-lilac",
    },
  ];

  return (
    <>
      <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="st-card-sm flex flex-col items-center gap-1 p-4 text-center"
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] border-ink text-[15px] font-bold ${stat.tone}`}
            >
              {stat.value}
            </span>
            <span className="text-[11px] leading-5 text-ink-soft">
              {stat.label}
            </span>
          </div>
        ))}
      </section>

      <section className="mt-8">
        <h2 className="flex items-center gap-3 font-display text-xl">
          <span
            className="inline-block h-3 w-3 shrink-0 rounded-full border-[2.5px] border-ink bg-coral"
            aria-hidden="true"
          />
          الجلسات
        </h2>

        {sessions.length === 0 ? (
          <p className="st-card mt-4 p-6 text-[13px] leading-8 text-ink-soft">
            مفيش جلسات متسجلة دلوقتي.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {sessions.map((session) => (
              <SessionCard key={session.id} session={session} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function SessionCard({ session }: { session: StudySession }) {
  const duration = sessionHours(session);
  const upcoming = session.status === "upcoming";
  const ticked = tickedCount(session);

  return (
    <details className="group st-card overflow-hidden p-0">
      <summary
        className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 px-4 py-3 marker:content-none sm:px-5 [&::-webkit-details-marker]:hidden"
        aria-label={`تفاصيل جلسة ${session.topic}`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full border-[2.5px] border-ink px-2.5 py-0.5 text-[10px] font-semibold ${
                upcoming ? "bg-sun" : "bg-mint"
              }`}
            >
              {upcoming ? "جاية" : "خلصت"}
            </span>
            <span className="text-[11px] text-ink-soft">
              {sessionDate(session.date)}
            </span>
          </div>
          <p dir="auto" className="mt-1 font-display text-[17px] leading-7">
            {session.topic}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className={`${chip} bg-parchment text-ink-soft`}>
              {sessionWindow(session)}
            </span>
            <span className={`${chip} bg-parchment text-ink-soft`}>
              {duration === null
                ? `المدة ${UNKNOWN}`
                : `${arabicNumber(duration)} ساعات`}
            </span>
            <span className={`${chip} bg-parchment text-ink-soft`}>
              {typeof session.members === "number"
                ? `${arabicNumber(session.members)} أعضاء`
                : `الأعضاء ${UNKNOWN}`}
            </span>
            <span className={`${chip} bg-parchment text-ink-soft`}>
              {arabicNumber(ticked)} / {arabicNumber(session.covered.length)} بنود
            </span>
          </div>
        </div>

        <span className="flex shrink-0 items-center gap-2 text-[11px] text-ink-soft">
          <span className="group-open:hidden">اعرض التفاصيل</span>
          <span className="hidden group-open:inline">اقفل</span>
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-full border-[2.5px] border-ink bg-paper text-[12px] transition-transform duration-200 group-open:rotate-180"
          >
            ▾
          </span>
        </span>
      </summary>

      <div className="border-t-[3px] border-ink px-4 py-4 sm:px-5">
        <p className="text-[11px] text-ink-soft">
          {upcoming
            ? "البنود اللي هنذاكرها، وبتتعلم عليها صح بعد الجلسة"
            : "اللي خلصناه"}
        </p>

        <ul className="mt-3 space-y-2">
          {session.covered.map((item, index) => (
            <li
              key={`${item.text}-${index}`}
              className="flex items-center gap-3 rounded-xl border-[2.5px] border-ink bg-parchment px-4 py-2.5"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-[2.5px] border-ink bg-paper"
              >
                {item.done && (
                  <span
                    className="text-[18px] font-extrabold leading-none"
                    style={{ color: TICK_GREEN }}
                  >
                    ✓
                  </span>
                )}
              </span>
              <span dir="auto" className="text-[14px] leading-7">
                {item.text}
              </span>
              <span className="sr-only">{item.done ? "اتذاكر" : "لسه"}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { term: "بدأت", value: hourLabel(session.startHour) },
            {
              term: "خلصت",
              value:
                typeof session.endHour === "number"
                  ? hourLabel(session.endHour)
                  : UNKNOWN,
            },
            {
              term: "المدة",
              value:
                duration === null
                  ? UNKNOWN
                  : `${arabicNumber(duration)} ساعات`,
            },
          ].map((item) => (
            <div
              key={item.term}
              className="rounded-xl border-[2.5px] border-ink bg-paper px-4 py-3"
            >
              <dt className="text-[11px] text-ink-soft">{item.term}</dt>
              <dd className="mt-1 font-display text-[15px]">{item.value}</dd>
            </div>
          ))}
        </dl>

        {session.note && (
          <p className="mt-4 text-[13px] leading-8 text-ink-soft">
            {session.note}
          </p>
        )}
      </div>
    </details>
  );
}

/** الهيكل اللي بيظهر ولسه البيانات بتحمّل. */
function BoardSkeleton() {
  return (
    <>
      <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {["جلسة خلصت", "ساعة مذاكرة", "بند اتذاكر", "متوسط الحضور"].map(
          (label) => (
            <div
              key={label}
              className="st-card-sm flex flex-col items-center gap-1 p-4 text-center"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] border-ink bg-paper text-[15px] font-bold text-ink-soft">
                …
              </span>
              <span className="text-[11px] leading-5 text-ink-soft">
                {label}
              </span>
            </div>
          ),
        )}
      </section>

      <section className="mt-8">
        <h2 className="flex items-center gap-3 font-display text-xl">
          <span
            className="inline-block h-3 w-3 shrink-0 rounded-full border-[2.5px] border-ink bg-coral"
            aria-hidden="true"
          />
          الجلسات
        </h2>
        <div className="mt-4 space-y-3" aria-hidden="true">
          {[0, 1, 2].map((row) => (
            <div key={row} className="st-card h-[92px] p-4">
              <span className="block h-3 w-24 rounded-full bg-parchment" />
              <span className="mt-3 block h-4 w-40 rounded-full bg-parchment" />
              <span className="mt-3 block h-3 w-56 rounded-full bg-parchment" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default function SessionsPage() {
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
          <span className="text-ink">جلسات المذاكرة</span>
        </nav>

        <div className="mt-8">
          <p className="text-[11px] text-brass">سيرفر المذاكرة على ديسكورد</p>
          <h1 className="st-h2 mt-4 text-4xl sm:text-5xl">
            <span className="st-hl st-hl-mint">جلسات المذاكرة</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-8 text-ink-soft">
            كل جلسة بنذاكرها في السيرفر بتتسجل هنا: اليوم، والساعات، واللي
            حضروا، والبنود اللي خلصناها. دوس على أي جلسة تفتح تفاصيلها.
          </p>
        </div>

        <Suspense fallback={<BoardSkeleton />}>
          <SessionsBoard />
        </Suspense>

        <section className="st-card mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl">تعالى ذاكر معانا</h2>
          <p className="mt-3 text-[13px] leading-8 text-ink-soft">
            الجلسة كل يوم ٦ مساءً على سيرفر الديسكورد: بنفتح الكول، وعلى أساس
            البومودورو، وواحد بيقرأ وبنذاكر سوا وبنسأل ونجاوب.
          </p>
          <a
            href={DISCORD_INVITE}
            target="_blank"
            rel="noreferrer noopener"
            className="st-btn st-btn-coral mt-4 inline-flex h-10 items-center px-5 text-[14px]"
          >
            ادخل السيرفر
          </a>
        </section>
      </div>
    </main>
  );
}
