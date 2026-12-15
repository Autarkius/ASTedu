/* ============================================================
   ui.js — مساعدات العرض: تنسيق، أيقونات، رسوم، هيدر وفوتر
   ============================================================ */

import { coach } from './config.js';

/* ---------- تنسيق ---------- */

export const money = (n) => `${Number(n).toLocaleString('en-US')} ر.س`;
export const num = (n) => Number(n).toLocaleString('en-US');

const dateFmt = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
const shortFmt = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', {
  day: 'numeric',
  month: 'long',
});

export const fmtDate = (d) => dateFmt.format(new Date(d));
export const fmtShort = (d) => shortFmt.format(new Date(d));

export function daysLeftLabel(days) {
  if (days < 0) return `انتهى ${Math.abs(days)} يوم`;
  if (days === 0) return 'ينتهي اليوم';
  if (days === 1) return 'باقي يوم';
  if (days === 2) return 'باقي يومين';
  if (days <= 10) return `باقي ${days} أيام`;
  return `باقي ${days} يوم`;
}

export function daysSince(date) {
  const d = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(date).setHours(0, 0, 0, 0)) / 86400000);
  if (d <= 0) return 'اليوم';
  if (d === 1) return 'أمس';
  if (d === 2) return 'قبل يومين';
  return `قبل ${d} أيام`;
}

/* ---------- أيقونات ---------- */

export const icon = {
  barbell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 9v6M8 7v10M16 7v10M20 9v6M8 12h8"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 0 16 8 8 0 0 1-4.1-1.1l-.4-.2-2.6.7.7-2.5-.3-.5A8 8 0 0 1 12 4zm-3.3 4c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.7 2.8 4.2 3.8 2 .8 2.4.7 2.9.6.4 0 1.3-.5 1.5-1.1.2-.6.2-1 .1-1.1l-1.6-.8c-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7 7 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.4l.5-.6c.1-.2.1-.3 0-.5l-.7-1.6c-.2-.4-.4-.4-.6-.4z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 15V10a6 6 0 1 0-12 0v5l-1.5 3h15L18 15z"/><path d="M10 21h4"/></svg>`,
  upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.2a3.4 3.4 0 0 1 0 6.6M17.5 20a6.6 6.6 0 0 0-1.6-4.3"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`,
  card: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/></svg>`,
  file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 19V5M4 19h16"/><path d="M7 15l4-5 3 3 5-7"/></svg>`,
};

/* ---------- رسم بياني (SVG) ---------- */

export function lineChart(points, { width = 640, height = 190, accent = coach.colors.accent, rtl = true } = {}) {
  if (!points.length) return '';
  const pad = { top: 18, right: 52, bottom: 28, left: 44 };
  const w = width - pad.left - pad.right;
  const h = height - pad.top - pad.bottom;
  const values = points.map((p) => p.weight);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(0.6, max - min);
  const lo = min - span * 0.25;
  const hi = max + span * 0.25;

  const xAt = (i) => {
    const t = points.length === 1 ? 0.5 : i / (points.length - 1);
    const x = pad.left + t * w;
    return rtl ? width - x : x;
  };
  const yAt = (v) => pad.top + h - ((v - lo) / (hi - lo)) * h;

  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(p.weight).toFixed(1)}`).join(' ');
  const area = `${path} L${xAt(points.length - 1).toFixed(1)} ${pad.top + h} L${xAt(0).toFixed(1)} ${pad.top + h} Z`;

  const grid = [0, 0.5, 1]
    .map((t) => {
      const y = pad.top + t * h;
      return `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="rgba(239,233,220,.10)" stroke-width="1"/>`;
    })
    .join('');

  const dots = points
    .map((p, i) =>
      i === 0 || i === points.length - 1
        ? `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.weight).toFixed(1)}" r="3.5" fill="${accent}"/>`
        : ''
    )
    .join('');

  const first = points[0];
  const last = points[points.length - 1];
  const labY = width - 10;

  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="تطور الوزن">
    ${grid}
    <path d="${area}" fill="${accent}" opacity="0.10"/>
    <path d="${path}" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}
    <text x="${rtl ? width - 12 : 12}" y="${height - 8}" text-anchor="${rtl ? 'end' : 'start'}" class="chart-lab">الأسبوع ${first.week}</text>
    <text x="${rtl ? 12 : width - 12}" y="${height - 8}" text-anchor="${rtl ? 'start' : 'end'}" class="chart-lab">الأسبوع ${last.week}</text>
    <text x="${labY}" y="${yAt(hi) + 14}" text-anchor="end" class="chart-lab">${hi.toFixed(0)}</text>
    <text x="${labY}" y="${yAt(lo) - 2}" text-anchor="end" class="chart-lab">${lo.toFixed(0)}</text>
  </svg>`;
}

/* رقم بإشارة، معزول عن اتجاه النص */
export function signed(n) {
  const v = Math.round(n * 10) / 10;
  return `<span dir="ltr" class="num-inline">${v > 0 ? '+' : ''}${v}</span>`;
}

export function sparkline(points, { width = 160, height = 34, accent = coach.colors.accent } = {}) {
  if (!points.length) return '';
  const values = points.map((p) => p.weight);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(0.4, max - min);
  const xAt = (i) => (points.length === 1 ? width / 2 : (i / (points.length - 1)) * width);
  const yAt = (v) => height - 4 - ((v - min) / span) * (height - 8);
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(p.weight).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${width} ${height}" class="spark" preserveAspectRatio="none" aria-hidden="true">
    <path d="${d}" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round"/></svg>`;
}

/* ---------- هيدر وفوتر الموقع ---------- */

export function demoBar(active = '') {
  return `<div class="demo">
    <div class="wrap">
      <span class="tag"><i class="dot"></i> <b>ديمو</b> · بيانات تجريبية</span>
      <span class="acts">
        <a href="#/coach" class="${active === 'coach' ? 'on' : ''}">جرّب ككوتش</a>
        <a href="#/trainee" class="${active === 'trainee' ? 'on' : ''}">جرّب كمتدرب</a>
      </span>
    </div>
  </div>`;
}

export function siteHeader() {
  return `<header class="site-head">
    <div class="wrap">
      <a class="brand" href="#/">
        <span class="mark">${icon.barbell}</span>
        <span class="name">${coach.name}</span>
      </a>
      <nav>
        <a href="#/bio">من أنا</a>
        <a href="#/plans">الباقات</a>
        <a href="#/results">النتائج</a>
        <a href="#/faq">أسئلة</a>
      </nav>
      <a class="btn p" href="#/subscribe">${coach.hero.ctaPrimary}</a>
    </div>
  </header>`;
}

export function siteFooter() {
  const wa = `https://wa.me/${coach.whatsapp}`;
  return `<footer class="site-foot">
    <div class="wrap">
      <div class="word">${coach.name}</div>
      <div class="meta">
        <a href="https://instagram.com/${coach.instagram}" target="_blank" rel="noopener"><span dir="ltr">@${coach.instagram}</span></a>
        <a href="${wa}" target="_blank" rel="noopener">واتساب <span dir="ltr">${coach.whatsapp}</span></a>
        <span>${coach.footer.note}</span>
        <span class="demo-mark">نسخة تجريبية · بيانات نموذجية</span>
      </div>
    </div>
  </footer>`;
}

/* ---------- نافذة وتنبيه ---------- */

export function openModal(html, { onMount } = {}) {
  const back = document.createElement('div');
  back.className = 'modal-back';
  back.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(back);
  document.body.classList.add('no-scroll');
  const close = () => {
    back.remove();
    document.body.classList.remove('no-scroll');
  };
  back.addEventListener('click', (e) => {
    if (e.target === back || e.target.closest('[data-close]')) close();
  });
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape') close();
    },
    { once: true }
  );
  if (onMount) onMount(back.querySelector('.modal'), close);
  return close;
}

export function toast(message) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = message;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('in'));
  setTimeout(() => {
    t.classList.remove('in');
    setTimeout(() => t.remove(), 400);
  }, 2600);
}

/* ---------- كشف عند التمرير ---------- */

export function revealOnScroll(root = document) {
  const items = root.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    items.forEach((i) => i.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((i) => io.observe(i));
}
