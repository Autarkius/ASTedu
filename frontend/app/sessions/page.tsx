import type { Metadata } from "next";
import Link from "next/link";
import { arabicNumber } from "../lib/format";
import {
  hourLabel,
  sessionDate,
  sessionHours,
  sessionTotals,
  sessionWindow,
  studySessions,
} from "../lib/sessions";

export const metadata: Metadata = {
  title: "جلسات المذاكرة",
  description:
    "سجل جلسات سيرفر المذاكرة على ديسكورد: كل جلسة بتاريخها ومدتها وعدد اللي حضروا، والفصول اللي اتذاكرت، والإجمالي.",
};

const DISCORD_INVITE = "https://discord.gg/ptZVnTKPs";

// لون علامة الصح: أخضر واضح على ورق الموقع.
const TICK_GREEN = "#0f9d63";

// الحاجة اللي لسه مش معروفة بتتعرض «—» مش رقم متخمّن.
const UNKNOWN = "—";

const chip = "rounded-full border-[2.5px] border-ink px-3 py-1 text-[12px] font-semibold";
const chipMuted = `${chip} bg-parchment text-ink-soft`;

export default function SessionsPage() {
  const [latest, ...rest] = studySessions;
  // اللي فات = الجلسات اللي خلصت بس. الجلسة الجاية بتتعرض فوق لوحدها.
  const earlier = rest.filter((session) => session.status === "done");
  const totals = sessionTotals(studySessions);
  const latestHours = latest ? sessionHours(latest) : null;
  const latestUpcoming = latest?.status === "upcoming";

  const stats = [
    { label: "جلسة", value: arabicNumber(totals.sessions), tone: "bg-sun" },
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
            حضروا، والفصول اللي خلصناها. الجلسات بتبدأ كل يوم ٦ مساءً.
          </p>
        </div>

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

        {latest && (
          <section className="st-card mt-8 overflow-hidden p-0">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-ink bg-lilac px-5 py-3">
              <p className="font-display text-[15px]">
                {latestUpcoming ? "جلسة النهاردة" : "آخر جلسة"} ·{" "}
                {sessionDate(latest.date)}
              </p>
              <span className="flex items-center gap-2">
                {latestUpcoming && (
                  <span className="rounded-full border-[2.5px] border-ink bg-sun px-3 py-1 text-[11px] font-semibold">
                    لسه ما بدأتش
                  </span>
                )}
                <span className="rounded-full border-[2.5px] border-ink bg-paper px-3 py-1 text-[11px] font-semibold">
                  {sessionWindow(latest)}
                </span>
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <h2 className="font-display text-2xl leading-9">
                {latest.topic}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {latestHours === null ? (
                  <span className={chipMuted}>المدة {UNKNOWN}</span>
                ) : (
                  <span className={`${chip} bg-sun`}>
                    {arabicNumber(latestHours)} ساعات
                  </span>
                )}
                {typeof latest.members === "number" ? (
                  <span className={`${chip} bg-mint`}>
                    {arabicNumber(latest.members)} أعضاء
                  </span>
                ) : (
                  <span className={chipMuted}>الأعضاء {UNKNOWN}</span>
                )}
                <span className={`${chip} bg-sky`}>
                  {arabicNumber(latest.covered.length)} بنود
                </span>
              </div>

              {latest.note && (
                <p className="mt-4 text-[14px] leading-8 text-ink-soft">
                  {latest.note}
                </p>
              )}

              <div className="mt-6">
                <p className="text-[11px] text-ink-soft">
                  {latestUpcoming
                    ? "البنود اللي هنذاكرها، وبتتعلم عليها صح بعد الجلسة"
                    : "اللي خلصناه"}
                </p>
                <ul className="mt-3 space-y-2">
                  {latest.covered.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-xl border-[2.5px] border-ink bg-parchment px-4 py-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-[2.5px] border-ink bg-paper"
                      >
                        {latest.status === "done" && (
                          <span
                            className="text-[18px] font-extrabold leading-none"
                            style={{ color: TICK_GREEN }}
                          >
                            ✓
                          </span>
                        )}
                      </span>
                      <span className="text-[14px] leading-7">{item}</span>
                      <span className="sr-only">
                        {latest.status === "done" ? "اتذاكر" : "لسه"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  { term: "بدأت", value: hourLabel(latest.startHour) },
                  {
                    term: "خلصت",
                    value:
                      typeof latest.endHour === "number"
                        ? hourLabel(latest.endHour)
                        : UNKNOWN,
                  },
                  {
                    term: "المدة",
                    value:
                      latestHours === null
                        ? UNKNOWN
                        : `${arabicNumber(latestHours)} ساعات`,
                  },
                ].map((item) => (
                  <div
                    key={item.term}
                    className="rounded-xl border-[2.5px] border-ink bg-paper px-4 py-3"
                  >
                    <dt className="text-[11px] text-ink-soft">{item.term}</dt>
                    <dd className="mt-1 font-display text-[15px]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        <section className="mt-8">
          <h2 className="flex items-center gap-3 font-display text-xl">
            <span
              className="inline-block h-3 w-3 shrink-0 rounded-full border-[2.5px] border-ink bg-coral"
              aria-hidden="true"
            />
            الجلسات اللي فاتت
          </h2>

          {earlier.length === 0 ? (
            <p className="st-card-sm mt-4 p-5 text-[13px] leading-7 text-ink-soft">
              دي أول جلسة تتسجل. اللي جاي هيتضاف هنا تحت.
            </p>
          ) : (
            <ol className="mt-4 space-y-3">
              {earlier.map((session) => {
                const duration = sessionHours(session);

                return (
                <li
                  key={session.date}
                  className="st-card-sm flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <p className="font-display text-[15px]">{session.topic}</p>
                    <p className="mt-1 text-[11px] text-ink-soft">
                      {sessionDate(session.date)} · {sessionWindow(session)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border-[2.5px] border-ink bg-sun px-2.5 py-0.5 text-[11px] font-semibold">
                      {duration === null
                        ? `المدة ${UNKNOWN}`
                        : `${arabicNumber(duration)} ساعات`}
                    </span>
                    <span className="rounded-full border-[2.5px] border-ink bg-mint px-2.5 py-0.5 text-[11px] font-semibold">
                      {typeof session.members === "number"
                        ? `${arabicNumber(session.members)} أعضاء`
                        : `الأعضاء ${UNKNOWN}`}
                    </span>
                    <span className="rounded-full border-[2.5px] border-ink bg-sky px-2.5 py-0.5 text-[11px] font-semibold">
                      {arabicNumber(session.covered.length)} بنود
                    </span>
                  </div>
                </li>
                );
              })}
            </ol>
          )}
        </section>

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
