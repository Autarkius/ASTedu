/* ============================================================
   data.js
   بيانات الديمو: 25 مشترك، قوالب خطط، ومساعدات للتواريخ.
   كل التواريخ تُحسب من تاريخ اليوم، فالديمو يبقى منطقي في أي وقت.
   ============================================================ */

import { coach } from './config.js';

export const DAY = 86400000;

export const today = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const addDays = (date, days) => new Date(date.getTime() + days * DAY);

export const daysBetween = (a, b) => Math.round((b - a) / DAY);

/* مولّد أرقام ثابت، عشان الأرقام ما تتغيّر بين التحميلات */
function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/* ---------- قوالب الخطط ---------- */

export const workoutTemplates = [
  {
    id: 'w-ppl',
    name: 'دفع / سحب / أرجل — ٣ أيام',
    level: 'متوسط',
    days: [
      {
        day: 'السبت',
        title: 'دفع',
        exercises: [
          { name: 'بنش برس بالبار', sets: '4', reps: '8-10' },
          { name: 'كتف أمامي بالدمبل', sets: '3', reps: '10-12' },
          { name: 'ترايسبس كابل', sets: '3', reps: '12-15' },
          { name: 'رفرفة جانبية', sets: '3', reps: '15' },
        ],
      },
      {
        day: 'الاثنين',
        title: 'سحب',
        exercises: [
          { name: 'سحب أرضي', sets: '4', reps: '8-10' },
          { name: 'سحب علوي واسع', sets: '3', reps: '10-12' },
          { name: 'بايسبس بار', sets: '3', reps: '12' },
          { name: 'ظهر سفلي (Hyper)', sets: '3', reps: '15' },
        ],
      },
      {
        day: 'الأربعاء',
        title: 'أرجل',
        exercises: [
          { name: 'سكوات', sets: '4', reps: '8' },
          { name: 'رفعة روماني', sets: '3', reps: '10' },
          { name: 'دفع أرجل', sets: '3', reps: '12' },
          { name: 'سمانة واقف', sets: '4', reps: '15' },
        ],
      },
    ],
  },
  {
    id: 'w-upper-lower',
    name: 'علوي / سفلي — ٤ أيام',
    level: 'متقدم',
    days: [
      {
        day: 'الأحد',
        title: 'علوي (قوة)',
        exercises: [
          { name: 'بنش برس', sets: '5', reps: '5' },
          { name: 'سحب علوي', sets: '5', reps: '5' },
          { name: 'كتف بالبار', sets: '3', reps: '8' },
          { name: 'بايسبس + ترايسبس', sets: '3', reps: '12' },
        ],
      },
      {
        day: 'الثلاثاء',
        title: 'سفلي (قوة)',
        exercises: [
          { name: 'سكوات', sets: '5', reps: '5' },
          { name: 'رفعة روماني', sets: '4', reps: '6' },
          { name: 'لانجز', sets: '3', reps: '10' },
          { name: 'بطن كابل', sets: '3', reps: '15' },
        ],
      },
      {
        day: 'الخميس',
        title: 'علوي (حجم)',
        exercises: [
          { name: 'بنش مائل بالدمبل', sets: '4', reps: '10' },
          { name: 'تجديف بالدمبل', sets: '4', reps: '10' },
          { name: 'رفرفة جانبية', sets: '4', reps: '15' },
          { name: 'سوبرست ترايسبس', sets: '3', reps: '12' },
        ],
      },
      {
        day: 'الجمعة',
        title: 'سفلي (حجم)',
        exercises: [
          { name: 'دفع أرجل', sets: '4', reps: '12' },
          { name: 'مرجحة روماني', sets: '3', reps: '12' },
          { name: 'سمانة جالس', sets: '4', reps: '20' },
          { name: 'بطن بلانك', sets: '3', reps: '45 ث' },
        ],
      },
    ],
  },
  {
    id: 'w-home',
    name: 'البيت — دمبل ومقاومة — ٣ أيام',
    level: 'مبتدئ',
    days: [
      {
        day: 'السبت',
        title: 'جسم كامل',
        exercises: [
          { name: 'سكوات بالدمبل', sets: '3', reps: '12' },
          { name: 'بنش دمبل على الأرض', sets: '3', reps: '12' },
          { name: 'تجديف دمبل', sets: '3', reps: '12' },
          { name: 'بلانك', sets: '3', reps: '30 ث' },
        ],
      },
      {
        day: 'الثلاثاء',
        title: 'نصف علوي',
        exercises: [
          { name: 'ضغط عادي', sets: '4', reps: '10' },
          { name: 'رفرفة جانبية', sets: '3', reps: '15' },
          { name: 'بايسبس دمبل', sets: '3', reps: '12' },
          { name: 'ترايسبس خلف الراس', sets: '3', reps: '12' },
        ],
      },
      {
        day: 'الخميس',
        title: 'نصف سفلي',
        exercises: [
          { name: 'لانجز بالدمبل', sets: '3', reps: '12' },
          { name: 'رفعة روماني بالدمبل', sets: '3', reps: '12' },
          { name: 'سمانة', sets: '4', reps: '20' },
          { name: 'جسر المؤخرة', sets: '3', reps: '15' },
        ],
      },
    ],
  },
];

export const mealTemplates = [
  {
    id: 'm-1800',
    name: 'خطة ١٨٠٠ سعرة',
    target: 1800,
    macro: 'بروتين ١٤٠ جم · كارب ١٦٠ جم · دهون ٥٥ جم',
    meals: [
      { name: 'الفطور', items: 'بيضتين + جبن حلوم ٣٠ جم + خبز أسمر شريحتين + طماطم وخيار', kcal: 420 },
      { name: 'الغداء', items: 'صدر دجاج ١٥٠ جم + رز بسمتي نصف كوب + سلطة كبيرة + زيت زيتون ملعقة', kcal: 560 },
      { name: 'سناك', items: 'لبن يوناني ١٧٠ جم + تمرتين + قهوة سادة', kcal: 260 },
      { name: 'العشاء', items: 'سمك مشوي ١٥٠ جم + بطاطس مشوية ١٥٠ جم + خضار سوتيه', kcal: 560 },
    ],
  },
  {
    id: 'm-2200',
    name: 'خطة ٢٢٠٠ سعرة',
    target: 2200,
    macro: 'بروتين ١٦٠ جم · كارب ٢٠٠ جم · دهون ٧٠ جم',
    meals: [
      { name: 'الفطور', items: 'شكشوكة بثلاث بيضات + خبز أسمر + كوب لبن', kcal: 520 },
      { name: 'الغداء', items: 'مندي دجاج ٢٠٠ جم + رز كوب + سلطة + لبنة', kcal: 720 },
      { name: 'سناك', items: 'موز + زبدة فستق ملعقة + قهوة', kcal: 300 },
      { name: 'العشاء', items: 'ستيك لحم ١٨٠ جم + كينوا نصف كوب + خضار مشوية', kcal: 660 },
    ],
  },
  {
    id: 'm-2600',
    name: 'خطة ٢٦٠٠ سعرة',
    target: 2600,
    macro: 'بروتين ١٨٠ جم · كارب ٢٨٠ جم · دهون ٨٠ جم',
    meals: [
      { name: 'الفطور', items: 'شوفان ٨٠ جم بالحليب + عسل ملعقة + مكسرات ٢٠ جم + ٣ بيضات', kcal: 760 },
      { name: 'الغداء', items: 'كبسة لحم ٢٠٠ جم + رز كوب ونص + سلطة', kcal: 900 },
      { name: 'سناك', items: 'ساندويتش تونة + عصير برتقال طازج', kcal: 400 },
      { name: 'العشاء', items: 'دجاج مشوي ٢٠٠ جم + معكرونة نصف كوب + خضار', kcal: 540 },
    ],
  },
];

/* ---------- المشتركين ---------- */

const PACKAGE_IDS = ['basic', 'plus', 'vip'];

const RAW = [
  // name, package, endOffset (أيام من اليوم، سالب = منتهي), lastCheckin (أيام), compliance, weightStart, weightNow, height, goal, city
  ['عبدالعزيز الحربي', 'plus', 3, 2, 86, 96.4, 88.1, 178, 'إنقاص وزن', 'الرياض'],
  ['نورة القحطاني', 'vip', 22, 5, 94, 71.2, 66.8, 163, 'شد وتنشيف', 'الرياض'],
  ['محمد الشهري', 'basic', 11, 16, 38, 92.1, 92.4, 181, 'إنقاص وزن', 'الدمام'],
  ['سارة العتيبي', 'plus', 2, 3, 71, 78.5, 72.9, 166, 'إنقاص وزن', 'جدة'],
  ['خالد الدوسري', 'basic', -6, 9, 22, 88.0, 86.2, 175, 'بناء عضل', 'الرياض'],
  ['ريم الغامدي', 'plus', 17, 1, 88, 69.4, 64.1, 161, 'شد وتنشيف', 'مكة'],
  ['ياسر العمري', 'vip', 28, 4, 79, 102.3, 97.5, 184, 'إنقاص وزن', 'جدة'],
  ['فهد المطيري', 'basic', 6, 12, 45, 84.7, 83.9, 176, 'بناء عضل', 'بريدة'],
  ['لمى الزهراني', 'plus', 9, 2, 83, 64.8, 61.2, 158, 'شد وتنشيف', 'الرياض'],
  ['تركي السبيعي', 'basic', -2, 21, 17, 95.6, 95.0, 179, 'إنقاص وزن', 'حائل'],
  ['هند العنزي', 'plus', 14, 6, 76, 81.3, 76.4, 165, 'إنقاص وزن', 'الرياض'],
  ['سلطان البلوي', 'basic', 21, 8, 58, 77.2, 74.6, 172, 'بناء عضل', 'تبوك'],
  ['أمل الشمري', 'vip', 3, 1, 96, 86.9, 79.3, 168, 'إنقاص وزن', 'الرياض'],
  ['ماجد الرشيد', 'plus', 26, 3, 81, 90.4, 86.1, 177, 'إنقاص وزن', 'الخبر'],
  ['دلال السالم', 'basic', 5, 15, 41, 73.6, 72.8, 160, 'شد وتنشيف', 'الرياض'],
  ['بندر الحمد', 'basic', 13, 7, 64, 88.8, 86.4, 180, 'بناء عضل', 'الرياض'],
  ['غادة المالكي', 'plus', 1, 4, 74, 75.1, 71.6, 164, 'إنقاص وزن', 'جدة'],
  ['ناصر القرني', 'basic', -12, 18, 29, 93.2, 92.0, 178, 'إنقاص وزن', 'أبها'],
  ['جواهر العتيبي', 'plus', 19, 2, 90, 67.9, 63.4, 159, 'شد وتنشيف', 'الرياض'],
  ['عمر الفهد', 'vip', 24, 5, 85, 105.1, 99.8, 186, 'إنقاص وزن', 'الرياض'],
  ['شهد الحارثي', 'basic', 8, 11, 52, 70.3, 68.1, 162, 'شد وتنشيف', 'الطائف'],
  ['فيصل الزهراني', 'basic', 3, 10, 47, 86.2, 85.0, 175, 'بناء عضل', 'جدة'],
  ['منال السهلي', 'plus', 15, 0, 92, 79.7, 74.2, 167, 'إنقاص وزن', 'الرياض'],
  ['عبدالله الغانم', 'basic', -1, 14, 33, 91.5, 90.2, 179, 'إنقاص وزن', 'الرياض'],
  ['رنا الجهني', 'plus', 20, 6, 69, 66.4, 63.8, 160, 'شد وتنشيف', 'المدينة'],
];

const GOAL_INJURY = {
  'إنقاص وزن': 'ما فيه إصابات',
  'بناء عضل': 'شد بسيط في أسفل الظهر',
  'شد وتنشيف': 'ما فيه إصابات',
};

export function buildSubscribers(base = today()) {
  return RAW.map((row, i) => {
    const [name, packageId, endOffset, lastCheckin, compliance, weightStart, weightNow, height, goal, city] = row;
    const rnd = seeded(i * 7919 + 13);
    const joinedDaysAgo = Math.max(30, 30 + Math.round(Math.abs(weightStart - weightNow) * 6) + i * 3);
    const weeks = Math.max(4, Math.min(14, Math.round(joinedDaysAgo / 7)));
    const weekly = [];
    for (let w = 1; w <= weeks; w++) {
      const t = w / weeks;
      const base_w = weightStart + (weightNow - weightStart) * t;
      const noise = (rnd() - 0.5) * (Math.abs(weightNow - weightStart) > 6 ? 0.9 : 0.4);
      weekly.push({
        week: w,
        weight: Math.round((base_w + noise) * 10) / 10,
        compliance: Math.max(15, Math.min(100, Math.round(compliance + (rnd() - 0.5) * 22))),
      });
    }
    weekly[weekly.length - 1].weight = weightNow;

    const endDate = addDays(base, endOffset);
    const joinDate = addDays(base, -joinedDaysAgo);
    const lastCheckinDate = addDays(base, -lastCheckin);
    const status = endOffset < 0 ? 'expired' : endOffset <= 7 ? 'expiring' : 'active';

    return {
      id: 'S-' + String(i + 1).padStart(2, '0'),
      name,
      phone: '05' + String(10000000 + Math.round(rnd() * 8999999)).slice(0, 8),
      packageId,
      goal,
      injuries: GOAL_INJURY[goal] || 'ما فيه إصابات',
      city,
      height,
      weightStart,
      weightNow,
      targetWeight: Math.round((weightNow + (weightStart > weightNow ? -6 : 4)) * 10) / 10,
      compliance,
      joinDate,
      endDate,
      lastCheckinDate,
      status,
      endOffset,
      daysLeft: endOffset,
      weeks,
      weekly,
      workoutTemplate: ['w-ppl', 'w-upper-lower', 'w-home'][i % 3],
      mealTemplate: ['m-1800', 'm-2200', 'm-2600'][i % 3],
      checkins: [],
      planFile: null,
      notes: '',
      seeded: true,
    };
  });
}

/* ---------- مساعدات ---------- */

export function packageOf(id) {
  return coach.packages.find((p) => p.id === id) || coach.packages[0];
}

export function statusLabel(status) {
  return { active: 'نشط', expiring: 'ينتهي قريب', expired: 'منتهي', silent: 'ما أرسل' }[status] || status;
}

export function statusOf(sub) {
  if (sub.status === 'expired') return 'expired';
  if (sub.status === 'expiring') return 'expiring';
  const daysSince = daysBetween(new Date(sub.lastCheckinDate), today());
  if (daysSince >= 10) return 'silent';
  return 'active';
}
