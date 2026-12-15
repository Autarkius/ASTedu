/* ============================================================
   pages/landing.js — الصفحة الرئيسية
   ============================================================ */

import { coach } from '../config.js';
import { money, icon, demoBar, siteHeader, siteFooter, revealOnScroll } from '../ui.js';

export function render() {
  const c = coach;

  const scoreboard = c.stats
    .map(
      (s) => `<div class="row"><span class="k">${s.label}</span><span class="v">${s.value}<small>${s.suffix}</small></span></div>`
    )
    .join('');

  const ticker = [...c.ticker, ...c.ticker]
    .map((t) => `<span>${t}</span>`)
    .join('');

  const plans = c.packages
    .map(
      (p) => `<div class="plan ${p.featured ? 'feat' : ''}">
        <div class="t"><h3>${p.name}</h3><span>${p.badge}</span></div>
        <div class="price">${p.price}<small>ر.س / ${p.period}</small></div>
        <ul>${p.features.map((f) => `<li><i></i>${f}</li>`).join('')}</ul>
        <a class="btn ${p.featured ? 'p' : 'on-paper'}" href="#/subscribe?plan=${p.id}">اشترك</a>
      </div>`
    )
    .join('');

  const quotes = c.testimonials.items
    .map(
      (t) => `<div class="q">
        <p>«${t.quote}»</p>
        <div class="who"><b>${t.name}</b> · <span class="res">${t.result}</span> · ${t.duration}</div>
      </div>`
    )
    .join('');

  const faq = c.faq
    .map(
      (f, i) => `<details ${i === 0 ? 'open' : ''}>
        <summary>${f.q}<span class="plus">${i === 0 ? '−' : '+'}</span></summary>
        <p>${f.a}</p>
      </details>`
    )
    .join('');

  const gallery = c.photos.gallery
    .map(
      (g) => `<figure><img src="${g.src}" alt="${g.alt}" width="640" height="853" loading="lazy"><figcaption>${g.cap}</figcaption></figure>`
    )
    .join('');

  return `${demoBar()}
  ${siteHeader()}
  <main>
    <section class="hero" id="top">
      <div class="wrap">
        <div>
          <span class="eyebrow"><i></i> ${c.hero.kicker}</span>
          <h1>${c.hero.headline}</h1>
          <p class="lede">${c.hero.lede}</p>
          <div class="ctas">
            <a class="btn p" href="#/subscribe">${c.hero.ctaPrimary}</a>
            <a class="btn g" href="#plans" data-scroll="plans">${c.hero.ctaSecondary}</a>
          </div>
          <p class="micro">${c.hero.micro}</p>
        </div>
        <div class="hero-side">
          <figure class="hero-photo">
            <img src="${c.photos.hero.src}" alt="${c.photos.hero.alt}" width="640" height="800" fetchpriority="high">
            <figcaption>${c.photos.hero.cap}</figcaption>
          </figure>
          <p class="board-note">${c.statsNote}</p>
          <div class="board">${scoreboard}</div>
        </div>
      </div>
      <div class="ticker"><div class="track">${ticker}</div></div>
    </section>

    <section class="paper" id="results"><div class="wrap sec">
      <div class="sec-head">
        <h2>${c.results.title}</h2>
        <p>${c.results.note}</p>
      </div>
      <div class="gal">${gallery}</div>
      <p class="gal-note">الصور من حساب ${c.name} على إنستجرام.</p>
    </div></section>

    <section class="paper" id="plans" style="padding-top:0"><div class="wrap sec" style="padding-top:0">
      <div class="sec-head">
        <h2>اختر باقتك</h2>
        <p>الأسعار شاملة المتابعة والتعديل. تدفع بمدى أو بطاقة أو Apple&nbsp;Pay.</p>
      </div>
      <div class="plans">${plans}</div>
    </div></section>

    <section class="sec" id="bio"><div class="wrap">
      <div class="sec-head"><h2>${c.bio.title}</h2><p>${c.bio.tags.join(' · ')}</p></div>
      <div class="bio-grid">
        <div class="bio-copy">${c.bio.body.map((p) => `<p>${p}</p>`).join('')}</div>
        <div class="bio-plate">
          <img src="${c.photos.bio.src}" alt="${c.photos.bio.alt}" width="640" height="800" loading="lazy">
          <span class="cap">${c.photos.bio.cap}</span>
        </div>
      </div>
    </div></section>

    <section class="sec" id="quotes"><div class="wrap">
      <div class="sec-head" style="margin-bottom:28px"><h2>${c.testimonials.title}</h2><p style="color:var(--steel)">${c.testimonials.note}</p></div>
      <div class="quotes">${quotes}</div>
    </div></section>

    <section class="paper" id="faq"><div class="wrap sec">
      <div class="sec-head"><h2>أسئلة تتكرر</h2><p>إذا سؤالك مو هنا، ارسله على الواتساب.</p></div>
      <div class="faq">${faq}</div>
    </div></section>

    <section class="band"><div class="wrap">
      <div>
        <h2>${c.finalCta.title}</h2>
        <p>${c.finalCta.sub}</p>
      </div>
      <a class="btn" href="#/subscribe">${c.finalCta.button} ${icon.arrow}</a>
    </div></section>
  </main>
  ${siteFooter()}`;
}

export function mount(root) {
  revealOnScroll(root);

  // روابط التنقل داخل الصفحة
  root.querySelectorAll('[data-scroll]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const el = document.getElementById(a.dataset.scroll);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // فتح/غلق الأسئلة مع تبديل الإشارة
  root.querySelectorAll('.faq details').forEach((d) => {
    d.addEventListener('toggle', () => {
      const plus = d.querySelector('.plus');
      if (plus) plus.textContent = d.open ? '−' : '+';
    });
  });
}
