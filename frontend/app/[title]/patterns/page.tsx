import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { arabicNumber, normalizeArabic } from "../../lib/format";
import { declensionQuestionsSubject } from "../../lib/questions/latinDeclensions";

export const metadata: Metadata = {
  title: "باترنز التصريف الأول والتاني",
  description:
    "الباترنز اللي بتوصل بيها لحالة الاسم في التصريف الأول والتاني من غير ما تحفظ الجدول، وتحتها الشواذ اللي بتكسر كل باترن.",
};

type Pattern = {
  title: string;
  rule: string;
  examples: Array<{ form: string; note: string }>;
};

const patterns: Pattern[] = [
  {
    title: "أي كلمة آخرها -rum تبقى genitive جمع",
    rule: "شفت -rum في آخر الكلمة، خلاص: genitive plural، في التصريفين، ومفيش استثناء واحد.",
    examples: [
      { form: "puellārum", note: "أول · genitive جمع" },
      { form: "agricolārum", note: "أول · genitive جمع" },
      { form: "servōrum", note: "تاني · genitive جمع" },
      { form: "templōrum", note: "تاني · genitive جمع" },
    ],
  },
  {
    title: "الـ genitive المفرد شبه الـ nominative الجمع",
    rule: "نفس الشكل بالحرف: mensae = mensae، وservī = servī. وشكل الـ genitive هو اللي بيقولك التصريف: -ae أول، -ī تاني. يعني أول حاجة تدور عليها في أي اسم هي الـ genitive.",
    examples: [
      { form: "puellae", note: "genitive مفرد = nominative جمع" },
      { form: "servī", note: "genitive مفرد = nominative جمع" },
      { form: "poetae", note: "genitive مفرد = nominative جمع" },
      { form: "agrī", note: "genitive مفرد = nominative جمع" },
    ],
  },
  {
    title: "الـ ablative شبه الـ dative، إلا في مفرد التصريف الأول",
    rule: "في الجمع: الـ dative والـ ablative نفس الشكل -īs في التصريفين. وفي مفرد التصريف التاني: -ō في الاتنين. إنما مفرد التصريف الأول مختلف: الـ dative بـ -ae والـ ablative بـ -ā، ودي الحالة الوحيدة اللي الباترن ده بيتكسر فيها.",
    examples: [
      { form: "dominō", note: "dative = ablative مفرد · تاني" },
      { form: "puellīs", note: "dative = ablative جمع · أول" },
      { form: "servīs", note: "dative = ablative جمع · تاني" },
      { form: "mensae / mensā", note: "dative / ablative مفرد · أول، مختلفين" },
    ],
  },
  {
    title: "جمع الـ accusative: نفس الـ s، والحرف اللي قبله بيتقلب",
    rule: "الـ dative والـ ablative الجمع آخرهم -īs، والـ accusative الجمع آخرهم -ās في الأول و-ōs في التاني: نفس الـ s، بس الحرف اللي قبلها اتغيّر من i لـ a أو o. الـ s دي هي اللي بتقولك إن دي حالة من حالات الجمع.",
    examples: [
      { form: "puellās", note: "accusative جمع · أول" },
      { form: "servōs", note: "accusative جمع · تاني" },
      { form: "puellīs", note: "dative/ablative جمع · أول" },
      { form: "servīs", note: "dative/ablative جمع · تاني" },
    ],
  },
  {
    title: "مفرد الـ accusative آخره -m",
    rule: "أي مفرد في الحالتين دول آخره -m يبقى accusative: -am في الأول، و-um في التاني. وهو كمان اللي بيبقى المفعول بيه في الجملة.",
    examples: [
      { form: "puellam", note: "accusative مفرد · أول" },
      { form: "agricolam", note: "accusative مفرد · أول" },
      { form: "servum", note: "accusative مفرد · تاني" },
      { form: "templum", note: "accusative مفرد · تاني" },
    ],
  },
  {
    title: "الـ -īs معناها dative أو ablative جمع، ومش genitive أبدًا",
    rule: "لو الكلمة آخرها -īs يبقى هي جمع، وحالتها dative أو ablative، والاتنين نفس الشكل. الـ genitive الجمع عمره ما بييجي بـ -īs، دايمًا -rum.",
    examples: [
      { form: "nautīs", note: "dative/ablative جمع" },
      { form: "puerīs", note: "dative/ablative جمع" },
      { form: "templīs", note: "dative/ablative جمع" },
      { form: "verbīs", note: "dative/ablative جمع" },
    ],
  },
  {
    title: "شكل الـ nominative الجمع بيقولك التصريف",
    rule: "-ae أول، -ī تاني مذكر، و-a تاني محايد. و-a دي بالذات إشارة المحايد: مش تصريف أول، لأن الأول مفردها -a كمان، بس الجمع بتاعها -ae.",
    examples: [
      { form: "mensae", note: "nominative جمع · أول" },
      { form: "servī", note: "nominative جمع · تاني مذكر" },
      { form: "regna", note: "nominative جمع · تاني محايد" },
      { form: "bella", note: "nominative جمع · تاني محايد" },
    ],
  },
  {
    title: "الـ vocative هو الـ nominative، إلا -us تبقى -e",
    rule: "لو بتنادي حد، نفس الكلمة زي ما هي، إلا أسماء التصريف التاني اللي آخرها -us: الـ -us بتتحول -e.",
    examples: [
      { form: "puella", note: "vocative = nominative" },
      { form: "serve", note: "servus ← vocative" },
      { form: "domine", note: "dominus ← vocative" },
      { form: "templum", note: "vocative = nominative" },
    ],
  },
  {
    title: "الـ stem بيتاخد من الـ genitive",
    rule: "اشيل -ae أو -ī من الـ genitive تطلع الـ stem، وعليه تحط أي نهاية: puell-, serv-, templ-. وأي اسم فيه -er، شوف الـ genitive بتاعه الأول: puerī فيها الـ e، وagrī شايلها.",
    examples: [
      { form: "puellae ← puell-", note: "أول" },
      { form: "servī ← serv-", note: "تاني" },
      { form: "puerī ← puer-", note: "الـ e بتفضل" },
      { form: "agrī ← agr-", note: "الـ e بتتشال" },
    ],
  },
  {
    title: "التصريف الأول مؤنث، إلا أسماء الشغل",
    rule: "كل أسماء التصريف الأول مؤنث، ما عدا اللي بتشير لراجل: nauta وpoeta وagricola وauriga وincola. دي بتاخد نهايات التصريف الأول زي ما هي، بس الصفة بتاعتها مذكرة.",
    examples: [
      { form: "nauta bonus", note: "مذكر · صفة مذكرة" },
      { form: "poeta doctus", note: "مذكر · صفة مذكرة" },
      { form: "puella bona", note: "مؤنث · صفة مؤنثة" },
      { form: "agricola bonus", note: "مذكر · صفة مذكرة" },
    ],
  },
];

type Exception = {
  noun: string;
  breaks: string;
  detail: string;
};

const exceptions: Exception[] = [
  {
    noun: "templum, regnum, bellum, verbum",
    breaks: "بيكسر باترن ٢ و٤ و٧",
    detail:
      "أسماء التصريف التاني المحايدة: الـ nominative هو نفسه الـ accusative في المفرد والجمع، والجمع بتاعها -a مش -ōs، والـ genitive المفرد (templī) مش شبه الـ nominative الجمع (templa).",
  },
  {
    noun: "nauta, poeta, agricola, auriga, incola",
    breaks: "بيكسر باترن ١٠",
    detail:
      "مذكر في التصريف الأول: النهايات زي puella بالحرف، لكن الصفة بتاعتها مذكرة (nauta bonus)، والـ genitive بتاعها -ae زي أي اسم أول، مش -ī.",
  },
  {
    noun: "dea, filia",
    breaks: "بيكسر باترن ٣ في الجمع",
    detail:
      "الـ dative والـ ablative الجمع بتاعهم -ābus (deābus, filiābus) مش -īs، عشان ما يتلخبطوش مع deus وfilius.",
  },
  {
    noun: "filius, Vergilius",
    breaks: "بيكسر باترن ٨",
    detail:
      "الأسماء اللي آخرها -ius: الـ vocative بتاعها -ī (fīlī) مش -e، وبيبقى نفس شكل الـ genitive المفرد، والـ dative والـ ablative الجمع -iīs (filiīs).",
  },
  {
    noun: "puer, ager, magister, liber",
    breaks: "بيكسر باترن ٨ و٩",
    detail:
      "الـ vocative بتاعهم هو نفسه الـ nominative (puer, ager, magister)، مش -e. وفي الـ stem: puerī بتفضل الـ e، وagrī وmagistrī وlibrī بيشيلوها.",
  },
  {
    noun: "vir",
    breaks: "بيكسر باترن ٨",
    detail:
      "اسم تاني مذكر، لكن الـ vocative بتاعه vir زي الـ nominative، والـ genitive virī.",
  },
  {
    noun: "deus",
    breaks: "شاذ في التاني",
    detail:
      "الجمع بتاعه dī أو deī، والـ dative والـ ablative الجمع dīs أو deīs، والـ vocative deus. مش بيتصرف زي servus بالظبط.",
  },
];

export default async function LatinPatternsPage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title: rawTitle } = await params;
  const title = decodeURIComponent(rawTitle);

  if (normalizeArabic(title) !== normalizeArabic(declensionQuestionsSubject)) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-10 lg:px-8">
      <nav
        aria-label="مسار التصفح"
        className="flex flex-wrap items-center gap-2 text-xs text-ink-soft"
      >
        <Link href="/" className="transition-colors duration-200 hover:text-brand">
          الرئيسية
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <Link
          href={`/${encodeURIComponent(declensionQuestionsSubject)}`}
          className="transition-colors duration-200 hover:text-brand"
        >
          {declensionQuestionsSubject}
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <span className="text-ink">باترنز التصريف الأول والتاني</span>
      </nav>

      <header className="st-panel relative mt-6 overflow-hidden px-7 py-9 sm:px-10 sm:py-11">
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
            <p className="text-[11px] text-brass-soft">ملخص سريع في صفحة واحدة</p>
          </div>
          <h1 className="st-h2 mt-3 text-balance text-3xl text-paper sm:text-5xl">
            باترنز التصريف الأول والتاني
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/70">
            الباترنز اللي بتوصل بيها لحالة الاسم من غير ما تحفظ الجدول كله، وبعدها
            الشواذ اللي بتكسر الباترنز دي. كل حاجة على التصريف الأول والتاني للأسماء
            بس.
          </p>
        </div>
      </header>

      <section className="mt-10" aria-labelledby="patterns-title">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-brass/50" aria-hidden="true" />
          <p className="text-[11px] text-brass">الباترنز</p>
        </div>
        <h2
          id="patterns-title"
          className="st-h2 mt-2 text-2xl text-ink sm:text-[28px]"
        >
          عشرة باترنز بيحلوا الأسئلة
        </h2>

        <ol className="mt-6 space-y-4">
          {patterns.map((pattern, index) => (
            <li key={pattern.title} className="st-card p-5 sm:p-7">
              <div className="flex items-start gap-3 sm:gap-4">
                <span className="st-chip st-chip-sun mt-0.5 shrink-0 justify-center px-2 font-display text-[13px] leading-none">
                  {arabicNumber(index + 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[17px] font-bold leading-7 text-ink">
                    {pattern.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-8 text-ink-soft">
                    {pattern.rule}
                  </p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {pattern.examples.map((example) => (
                      <li
                        key={example.form}
                        className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg border border-line bg-parchment px-3 py-2"
                      >
                        <span dir="ltr" className="text-[14px] font-semibold text-ink">
                          {example.form}
                        </span>
                        <span className="text-[11.5px] text-ink-soft">
                          {example.note}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12" aria-labelledby="exceptions-title">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-brass/50" aria-hidden="true" />
          <p className="text-[11px] text-brass">الشواذ</p>
        </div>
        <h2
          id="exceptions-title"
          className="st-h2 mt-2 text-2xl text-ink sm:text-[28px]"
        >
          اللي بيكسر الباترنز
        </h2>
        <p className="mt-3 max-w-2xl text-[14px] leading-8 text-ink-soft">
          سبع حالات، وكل واحدة مكتوب جنبها الباترن اللي بتكسره.
        </p>

        <ol className="mt-6 space-y-4">
          {exceptions.map((item) => (
            <li key={item.noun} className="st-card p-5 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <span dir="ltr" className="text-[15px] font-bold text-ink">
                  {item.noun}
                </span>
                <span className="st-chip st-chip-mint px-3 py-1 text-[11px]">
                  {item.breaks}
                </span>
              </div>
              <p className="mt-3 text-[14px] leading-8 text-ink-soft">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <Link
          href={`/${encodeURIComponent(declensionQuestionsSubject)}/declensions`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          جرّب الباترنز على الأسئلة
        </Link>
        <Link
          href={`/${encodeURIComponent(declensionQuestionsSubject)}`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          رجوع لملخصات المادة
        </Link>
      </div>
    </main>
  );
}
