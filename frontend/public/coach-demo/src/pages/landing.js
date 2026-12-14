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

  const quotes = c.testimonials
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

  const r = c.results.items[0];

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
        <div class="board">${scoreboard}</div>
      </div>
      <div class="ticker"><div class="track">${ticker}</div></div>
    </section>

    <section class="paper" id="results"><div class="wrap sec">
      <div class="sec-head">
        <h2>${c.results.title}</h2>
        <p>${c.results.note}</p>
      </div>
      <div class="ba" id="ba" role="slider" tabindex="0" aria-label="مقارنة قبل وبعد — اسحب أو استخدم أسهم الكيبورد" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
        <div class="plate before"><b class="ghost" aria-hidden="true">${r.beforeValue}</b><span class="lab">${r.beforeLabel} · ${r.beforeValue} ${r.unit}</span></div>
        <div class="plate after" id="ba-after"><b class="ghost" aria-hidden="true">${r.afterValue}</b><span class="lab">${r.afterLabel} · ${r.afterValue} ${r.unit}</span></div>
        <div class="split" id="ba-split">
          <span class="knob">${icon.barbell}</span>
        </div>
      </div>
      <div class="ba-cap">
        <span>${r.caption}</span>
        <span class="hint">اسحب الفاصل للمقارنة</span>
      </div>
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
          <span class="mark-lg">${c.name.replace('كوتش ', '').charAt(0)}</span>
          <span class="cap">صورة الكوتش · تُستبدل من ملف الإعدادات</span>
        </div>
      </div>
    </div></section>

    <section class="sec" id="quotes"><div class="wrap">
      <div class="sec-head" style="margin-bottom:28px"><h2>وش يقولون</h2><p>كلامهم، مو كلامي.</p></div>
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

  // سلايدر قبل / بعد
  const ba = root.querySelector('#ba');
  const split = root.querySelector('#ba-split');
  const after = root.querySelector('#ba-after');
  if (ba && split && after) {
    let pct = 50;
    let dragging = false;
    let pointerId = null;

    const clamp = (v, rect) => {
      const knobHalf = 23;
      const minPct = rect.width ? (knobHalf / rect.width) * 100 : 6;
      return Math.min(100 - minPct, Math.max(minPct, v));
    };
    const render = () => {
      ba.style.setProperty('--ba-x', pct + '%');
      split.style.left = pct + '%';
      after.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      ba.setAttribute('aria-valuenow', String(Math.round(pct)));
    };
    const setFromClientX = (clientX) => {
      const rect = ba.getBoundingClientRect();
      if (!rect.width) return;
      pct = clamp(((clientX - rect.left) / rect.width) * 100, rect);
      render();
    };

    render();

    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true;
      pointerId = e.pointerId;
      ba.classList.add('dragging');
      try { ba.setPointerCapture(e.pointerId); } catch (_) {}
      setFromClientX(e.clientX);
      e.preventDefault();
    };
    const onMove = (e) => {
      if (!dragging || e.pointerId !== pointerId) return;
      setFromClientX(e.clientX);
      e.preventDefault();
    };
    const onUp = (e) => {
      if (!dragging || (pointerId !== null && e.pointerId !== pointerId)) return;
      dragging = false;
      ba.classList.remove('dragging');
      try { if (pointerId !== null) ba.releasePointerCapture(pointerId); } catch (_) {}
      pointerId = null;
    };
    const onKey = (e) => {
      const step = e.shiftKey ? 10 : 2;
      const rect = ba.getBoundingClientRect();
      let next = null;
      if (e.key === 'ArrowLeft') next = pct - step;
      else if (e.key === 'ArrowRight') next = pct + step;
      else if (e.key === 'ArrowUp') next = pct + step;
      else if (e.key === 'ArrowDown') next = pct - step;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = 100;
      if (next === null) return;
      e.preventDefault();
      pct = clamp(next, rect);
      render();
    };

    ba.addEventListener('pointerdown', onDown);
    ba.addEventListener('pointermove', onMove);
    ba.addEventListener('pointerup', onUp);
    ba.addEventListener('pointercancel', onUp);
    ba.addEventListener('lostpointercapture', onUp);
    ba.addEventListener('keydown', onKey);

    // تنظيف عند مغادرة الصفحة
    root._cleanup = () => {
      ba.removeEventListener('pointerdown', onDown);
      ba.removeEventListener('pointermove', onMove);
      ba.removeEventListener('pointerup', onUp);
      ba.removeEventListener('pointercancel', onUp);
      ba.removeEventListener('lostpointercapture', onUp);
      ba.removeEventListener('keydown', onKey);
    };
  }

  // فتح/غلق الأسئلة مع تبديل الإشارة
  root.querySelectorAll('.faq details').forEach((d) => {
    d.addEventListener('toggle', () => {
      const plus = d.querySelector('.plus');
      if (plus) plus.textContent = d.open ? '−' : '+';
    });
  });
}
