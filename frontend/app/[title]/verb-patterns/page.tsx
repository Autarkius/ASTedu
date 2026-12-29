import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { arabicNumber, normalizeArabic } from "../../lib/format";
import { verbQuestionsSubject } from "../../lib/questions/latinVerbs";

export const metadata: Metadata = {
  title: "باترنز تصريفات الأفعال التلاتة",
  description:
    "الباترنز اللي بتتكرر في تصريفات الأفعال التلاتة: الفورم = استيم + علامة زمن + نهاية شخصية، وعلامة كل زمن، والنهايات الشخصية، والشواذ.",
};

type Pattern = {
  title: string;
  rule: string;
  examples: Array<{ form: string; note: string }>;
};

const patterns: Pattern[] = [
  {
    title: "كل فورم = استيم + علامة زمن + نهاية شخصية",
    rule: "مفيش فورم بتتحفظ لوحدها. خد الاستيم، حط عليه علامة الزمن، وبعدها النهاية الشخصية، وتبقى عندك الكلمة. اللي بيتغير من تصريف لتصريف هو الاستيم وحرف العلة، واللي بيفضل هو الترتيب ده.",
    examples: [
      { form: "amā + bā + s", note: "ناقص · تاني مفرد" },
      { form: "monu + erā + mus", note: "تام أسبق · أول جمع" },
      { form: "rēx + is + tī", note: "تام · تاني مفرد" },
      { form: "reg + ē + tis", note: "مستقبل · تاني جمع" },
    ],
  },
  {
    title: "النهايات الشخصية واحدة في المضارع والناقص والمستقبل",
    rule: "ستة نهايات بس: -ō أو -m، و-s، و-t، و-mus، و-tis، و-nt. أول مفرد في المضارع والمستقبل بياخد -ō، وفي الناقص بياخد -m. لو عرفت علامة الزمن، الستة كلهم بيتطلعوا بنفس النهايات دي في التصريفات التلاتة.",
    examples: [
      { form: "amō · amās · amat", note: "أول · مضارع" },
      { form: "amābam · amābās · amābat", note: "أول · ناقص (‑m في أول مفرد)" },
      { form: "regō · regis · regit", note: "تالت · مضارع" },
      { form: "regēbam · regēbās · regēbat", note: "تالت · ناقص" },
    ],
  },
  {
    title: "علامة الناقص -bā- في التصريفات التلاتة",
    rule: "الناقص دايمًا -bā- بين الاستيم والنهاية: amā-bā-m، monē-bā-m، regē-bā-m. التالت بس بياخد -ē- قبل العلامة، فتبقى regēbam مش regbam. والناقص مالوش علاقة بالتام.",
    examples: [
      { form: "amābāmus", note: "أول · ناقص" },
      { form: "monēbātis", note: "تاني · ناقص" },
      { form: "regēbant", note: "تالت · ناقص" },
      { form: "regēbātis", note: "تالت · ناقص تاني جمع" },
    ],
  },
  {
    title: "المستقبل: -b- في الأول والتاني، ومن غير -b- في التالت",
    rule: "الأول والتاني بيبنوا المستقبل بـ -b-: -bō، -bis، -bit، -bimus، -bitis، -bunt. التالت بيبنيه بحرف علة طويل من غير -b-: -am، -ēs، -et، -ēmus، -ētis، -ent. فلو شفت -b- في المستقبل يبقى أول أو تاني، ولو مفيش -b- يبقى تالت.",
    examples: [
      { form: "amābō · amābis · amābunt", note: "أول · مستقبل" },
      { form: "monēbō · monēbis · monēbunt", note: "تاني · مستقبل" },
      { form: "regam · regēs · regent", note: "تالت · مستقبل" },
      { form: "regētis", note: "تالت · مستقبل تاني جمع" },
    ],
  },
  {
    title: "التام والتام الأسبق على الاستيم التام",
    rule: "الاستيم التام هو الجزء التالت من الفعل (amō, amāre, amāvī) بعد ما تشيل -ī. عليه بتحط نهايات التام: -ī، -istī، -it، -imus، -istis، -ērunt. والنهايات دي واحدة في التصريفات التلاتة، اللي بيتغير هو الاستيم بس.",
    examples: [
      { form: "amāvī · amāvistī · amāvērunt", note: "أول · تام" },
      { form: "monuī · monuistī · monuērunt", note: "تاني · تام" },
      { form: "rēxī · rēxistī · rēxērunt", note: "تالت · تام" },
      { form: "vīdī · dūxī · mīsī", note: "استيمات تامة لازم تتحفظ" },
    ],
  },
  {
    title: "التام الأسبق = الاستيم التام + -era-",
    rule: "نفس الاستيم التام، وعليه -era-، وبعدها -m، -s، -t، -mus، -tis، -nt: amāveram، monueram، rēxeram. القاعدة واحدة في التلاتة، ومن غير أي استثناء في النهايات.",
    examples: [
      { form: "amāveram · amāverās", note: "أول · تام أسبق" },
      { form: "monuerat · monuerant", note: "تاني · تام أسبق" },
      { form: "rēxerāmus · rēxerātis", note: "تالت · تام أسبق" },
      { form: "dūxeram · scrīpseram", note: "تالت · استيمات مختلفة" },
    ],
  },
  {
    title: "حرف العلة بيقولك التصريف",
    rule: "في المضارع والناقص: الأول حرفه -ā-، التاني -ē-، والتالت -e- أو -i- قصيرة. شفت -ā- قبل النهاية يبقى أول، -ē- يبقى تاني، -i- قصيرة أو -u- في الجمع يبقى تالت.",
    examples: [
      { form: "amātis · monētis", note: "‑ā‑ أول · ‑ē‑ تاني" },
      { form: "regitis · regunt", note: "‑i‑ قصيرة و‑u‑ تالت" },
      { form: "amābās · monēbās · regēbās", note: "ناقص · الفرق في حرف العلة" },
      { form: "portāmus · docēmus · mittimus", note: "أول · تاني · تالت" },
    ],
  },
  {
    title: "الـ infinitive بيقولك التصريف على طول",
    rule: "أسرع طريقة تعرف بيها تصريف الفعل: بص على الـ infinitive. -āre أول، -ēre تاني (بالـ ē الطويلة)، -ere تالت (بالـ e القصيرة). ولو الـ infinitive مش معاك، هاته من القاموس أو من الفعل نفسه.",
    examples: [
      { form: "amāre · laudāre · portāre", note: "أول" },
      { form: "monēre · docēre · vidēre", note: "تاني" },
      { form: "regere · dūcere · scrībere", note: "تالت" },
      { form: "mittere · vincere", note: "تالت" },
    ],
  },
  {
    title: "التالت: -is، -it، -imus، -itis، و-unt",
    rule: "المضارع في التالت بياخد -i- قصيرة في الوسط و-unt في الجمع الغائب: regō، regis، regit، regimus، regitis، regunt. مش -ant ولا -at. والفرق بينه وبين الأول والتاني بيبان من حرف العلة.",
    examples: [
      { form: "regō · regis · regit", note: "تالت · مضارع" },
      { form: "regimus · regitis · regunt", note: "تالت · جمع" },
      { form: "dūcō · dūcis · dūcit", note: "تالت · مضارع" },
      { form: "scrībunt · mittunt", note: "‑unt مش ‑ant" },
    ],
  },
  {
    title: "علامة كل زمن في سطر واحد",
    rule: "المضارع: حرف العلة + النهايات الشخصية. الناقص: -bā-. المستقبل: -b- في الأول والتاني، و-a-/-ē- في التالت. التام: الاستيم التام + -ī... التام الأسبق: الاستيم التام + -era-. دي الخريطة كلها.",
    examples: [
      { form: "amō · amābam · amābō", note: "أول · مضارع · ناقص · مستقبل" },
      { form: "moneō · monēbam · monēbō", note: "تاني · مضارع · ناقص · مستقبل" },
      { form: "regō · regēbam · regam", note: "تالت · مضارع · ناقص · مستقبل" },
      { form: "amāvī · amāveram", note: "تام · تام أسبق" },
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
    noun: "amō",
    breaks: "بيكسر شكل الاستيم + النهاية",
    detail:
      "أول مفرد في مضارع الأول بيتكتب amō مش amāō: الـ ā والـ ō بيدوبوا في ō واحدة. نفس الحكاية في moneō (monē + ō) وdoceō. الناقص والمستقبل ما فيهمش المشكلة دي: amābam، amābō.",
  },
  {
    noun: "regēbam",
    breaks: "الاستيم قبل -bā-",
    detail:
      "التالت بياخد -ē- قبل -bā- في الناقص (regēbam، regēbās، regēbat) وقبل -s/-t/-mus/-tis في المستقبل (regēs، regētis). يعني الاستيم بيتغير شكله، ومش regbam ولا regtis.",
  },
  {
    noun: "regam",
    breaks: "مستقبل التالت شبه مضارع الأول",
    detail:
      "مستقبل التالت أول مفرد -am (regam، dūcam) وده شكله قريب من مضارع الأول (amō). اللي يفرق بينهم إن الأول مضارعه -ō ومستقبله -bō، والتالت مضارعه -ō ومستقبله -am. غلطة شائعة في الامتحان.",
  },
  {
    noun: "regis · regēs",
    breaks: "الفرق بين المضارع والمستقبل في التالت",
    detail:
      "regis (بـ i قصيرة) مضارع تاني مفرد، وregēs (بـ ē طويلة) مستقبل تاني مفرد. نفس الحكاية في dūcis/dūcēs وdīcis/dīcēs. الفرق حرف علة واحد، وهو اللي بيحدد الزمن.",
  },
  {
    noun: "regunt",
    breaks: "جمع التالت في المضارع",
    detail:
      "جمع الغائب في مضارع التالت -unt (regunt، dūcunt، scrībunt) مش -ant. الـ -ant بتبقى في الناقص (regēbant) وفي المضارع المنصوب، مش في المضارع العادي.",
  },
  {
    noun: "rēxī · dūxī · scrīpsī · vīcī · mīsī",
    breaks: "الاستيم التام مش قاعدة",
    detail:
      "نهايات التام قاعدة ثابتة (-ī، -istī، -it...)، لكن الاستيم التام نفسه بيتغير من فعل لفعل: rēxī من regō، dūxī من dūcō، scrīpsī من scrībō، mīsī من mittō، vīcī من vincō. هو الجزء التالت من الفعل، وده اللي لازم يتحفظ.",
  },
  {
    noun: "amāvērunt · amāvēre",
    breaks: "جمع الغائب في التام",
    detail:
      "جمع الغائب في التام -ērunt، وبيقى أحيانًا -ēre في الكتب (amāvēre). الاتنين صح، بس اللي بيتسأل في الامتحان عادة -ērunt.",
  },
  {
    noun: "amābunt · monēbunt",
    breaks: "جمع الغائب في المستقبل",
    detail:
      "جمع الغائب في مستقبل الأول والتاني -bunt (amābunt، monēbunt، regent في التالت). مش -bint ولا -bant: الـ -bant دي بتاعة الناقص (amābant).",
  },
];

export default async function VerbPatternsPage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title: rawTitle } = await params;
  const title = decodeURIComponent(rawTitle);

  if (normalizeArabic(title) !== normalizeArabic(verbQuestionsSubject)) {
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
          href={`/${encodeURIComponent(verbQuestionsSubject)}`}
          className="transition-colors duration-200 hover:text-brand"
        >
          {verbQuestionsSubject}
        </Link>
        <span className="text-brass" aria-hidden="true">
          ·
        </span>
        <span className="text-ink">باترنز الأفعال</span>
      </nav>

      <header className="st-panel relative mt-6 overflow-hidden px-7 py-9 sm:px-10 sm:py-11">
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass-soft/60" aria-hidden="true" />
            <p className="text-[11px] text-brass-soft">ملخص سريع في صفحة واحدة</p>
          </div>
          <h1 className="st-h2 mt-3 text-balance text-3xl text-paper sm:text-5xl">
            باترنز تصريفات الأفعال
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/70">
            الباترنز اللي بتتكرر في التصريفات التلاتة: الفورم بتتبني إزاي، وعلامة
            كل زمن، والنهايات الشخصية، وإزاي تعرف التصريف من الفعل نفسه، وتحتها
            الشواذ اللي بتكسر الباترنز دي.
          </p>
        </div>
      </header>

      <section className="mt-10" aria-labelledby="verb-patterns-title">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-brass/50" aria-hidden="true" />
          <p className="text-[11px] text-brass">الباترنز</p>
        </div>
        <h2
          id="verb-patterns-title"
          className="st-h2 mt-2 text-2xl text-ink sm:text-[28px]"
        >
          عشرة باترنز في الأفعال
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
                    {pattern.examples
                      .filter((example) => example.note)
                      .map((example) => (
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

      <section className="mt-12" aria-labelledby="verb-exceptions-title">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-brass/50" aria-hidden="true" />
          <p className="text-[11px] text-brass">الشواذ</p>
        </div>
        <h2
          id="verb-exceptions-title"
          className="st-h2 mt-2 text-2xl text-ink sm:text-[28px]"
        >
          اللي بيكسر الباترنز
        </h2>
        <p className="mt-3 max-w-2xl text-[14px] leading-8 text-ink-soft">
          تمانية مواضع، وكل واحد مكتوب جنبه الباترن اللي بيتأثر.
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
          href={`/${encodeURIComponent(verbQuestionsSubject)}/verbs`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          جرّب الباترنز على الأسئلة
        </Link>
        <Link
          href={`/${encodeURIComponent(verbQuestionsSubject)}/patterns`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          باترنز الأسماء
        </Link>
        <Link
          href={`/${encodeURIComponent(verbQuestionsSubject)}`}
          className="text-sm text-brass transition-colors duration-200 hover:text-brand"
        >
          رجوع لملخصات المادة
        </Link>
      </div>
    </main>
  );
}
