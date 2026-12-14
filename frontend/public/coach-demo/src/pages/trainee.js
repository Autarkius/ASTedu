/* ============================================================
   pages/trainee.js — صفحة المتدرب
   ============================================================ */

import { coach } from '../config.js';
import { workoutTemplates, mealTemplates, daysBetween, today, statusOf } from '../data.js';
import { currentTrainee, subscribers, setCurrentTrainee, addCheckin, packages } from '../store.js';
import {
  money, icon, demoBar, fmtDate, daysLeftLabel, lineChart, num, toast, signed,
} from '../ui.js';

let tab = 'plan';
let subId = null;

export function render() {
  const all = subscribers();
  const sub = currentTrainee();
  subId = sub?.id || null;
  if (!sub) {
    return `${demoBar('trainee')}<main class="wrap narrow"><p class="page-sub">ما فيه متدرب بعد. ابدأ باشتراك.</p><a class="btn p" href="#/subscribe">اشترك</a></main>`;
  }
  const pkg = packages().find((p) => p.id === sub.packageId) || coach.packages[0];
  const daysLeft = daysBetween(today(), new Date(sub.endDate));
  const pct = Math.max(0, Math.min(100, Math.round(((30 - Math.max(0, daysLeft)) / 30) * 100)));
  const workout = workoutTemplates.find((w) => w.id === sub.workoutTemplate) || workoutTemplates[0];
  const meal = mealTemplates.find((m) => m.id === sub.mealTemplate) || mealTemplates[1];
  const delta = Math.round((sub.weightNow - sub.weightStart) * 10) / 10;

  return `${demoBar('trainee')}
  <header class="trainee-head">
    <div class="wrap">
      <a class="brand" href="#/"><span class="mark"><img src="${coach.photos.avatar}" alt="${coach.name}"></span><span class="name">${coach.name}</span></a>
      <div class="who">
        <label class="switch">جرّب كمتدرب آخر
          <select id="switch-trainee">
            ${all.map((s) => `<option value="${s.id}" ${s.id === sub.id ? 'selected' : ''}>${s.name}</option>`).join('')}
          </select>
        </label>
        <span class="avatar">${sub.name.charAt(0)}</span>
      </div>
    </div>
  </header>

  <main class="wrap trainee-main">
    <section class="t-card">
      <div class="t-card-top">
        <div>
          <span class="kicker">اشتراكك</span>
          <h1>${sub.name}</h1>
          <p class="muted">${pkg.name} · ${money(pkg.price)} / ${pkg.period}</p>
        </div>
        <div class="t-status">
          <span class="pill ${statusOf(sub) === 'expired' ? 'dead' : statusOf(sub) === 'expiring' ? 'soon' : 'ok'}">
            ${statusOf(sub) === 'expired' ? 'منتهي' : daysLeftLabel(daysLeft)}
          </span>
          <span class="muted small">ينتهي ${fmtDate(sub.endDate)}</span>
        </div>
      </div>
      <div class="progress"><i style="width:${pct}%"></i></div>
      <div class="t-card-foot">
        <span class="muted small">${daysLeft > 0 ? `${daysLeftLabel(daysLeft)} من اشتراكك` : 'اشتراكك انتهى، جدد عشان تكمل'}</span>
        <a class="btn p small" href="#/subscribe">جدد اشتراكك ${icon.arrow}</a>
      </div>
    </section>

    <section class="t-stats">
      <div><span>بداية</span><b>${sub.weightStart}<small>كجم</small></b></div>
      <div><span>الآن</span><b>${sub.weightNow}<small>كجم</small></b></div>
      <div><span>الفرق</span><b class="${delta < 0 ? 'good' : ''}">${signed(delta)}<small>كجم</small></b></div>
      <div><span>الالتزام</span><b>${sub.compliance}<small>%</small></b></div>
    </section>

    <section class="t-tabs">
      <div class="tabs">
        <button data-tab="plan" class="${tab === 'plan' ? 'on' : ''}">خطتي</button>
        <button data-tab="progress" class="${tab === 'progress' ? 'on' : ''}">متابعتي</button>
      </div>
      <div id="t-body">${tab === 'plan' ? planView(workout, meal) : progressView(sub)}</div>
    </section>
  </main>`;
}

function planView(workout, meal) {
  return `<div class="plan-wrap">
    <div class="plan-block">
      <div class="block-head"><h2>خطة التمارين</h2><span class="muted small">${workout.name}</span></div>
      <div class="days">
        ${workout.days
          .map(
            (d) => `<div class="day">
              <div class="day-h"><b>${d.day}</b><span>${d.title}</span></div>
              <ul>${d.exercises
                .map((e) => `<li><span>${e.name}</span><span class="sets">${e.sets} × ${e.reps}</span></li>`)
                .join('')}</ul>
            </div>`
          )
          .join('')}
      </div>
    </div>
    <div class="plan-block">
      <div class="block-head"><h2>خطة الأكل</h2><span class="muted small">${meal.name} · ${meal.macro}</span></div>
      <div class="meals">
        ${meal.meals
          .map(
            (m) => `<div class="meal">
              <div class="meal-h"><b>${m.name}</b><span>${m.kcal} سعرة</span></div>
              <p>${m.items}</p>
            </div>`
          )
          .join('')}
      </div>
    </div>
  </div>`;
}

function progressView(sub) {
  const pts = sub.weekly;
  const checkins = sub.checkins.slice().reverse();
  return `<div class="prog-wrap">
    <div class="chart-card">
      <div class="block-head"><h2>تطور الوزن</h2><span class="muted small">${pts.length} أسبوع</span></div>
      ${lineChart(pts)}
    </div>
    <div class="checkin-card">
      <div class="block-head"><h2>متابعة هذا الأسبوع</h2><span class="muted small">خذ ٣٠ ثانية</span></div>
      <form class="form" id="checkin-form" onsubmit="return false">
        <label>وزنك اليوم (كجم)<input name="weight" inputmode="decimal" placeholder="${sub.weightNow}" required /></label>
        <label>صورك (اختياري)
          <input type="file" name="photos" accept="image/*" multiple />
          <span class="upload-box small">${icon.upload} ارفع صور التقدم</span>
        </label>
        <label>ملاحظاتك<textarea name="notes" rows="2" placeholder="كيف كان أسبوعك؟"></textarea></label>
        <p class="form-err" role="alert"></p>
        <button class="btn p" id="send-checkin">أرسل متابعتي ${icon.arrow}</button>
      </form>
    </div>
    ${
      checkins.length
        ? `<div class="history">
            <div class="block-head"><h2>متابعاتك السابقة</h2></div>
            ${checkins
              .map(
                (c) => `<div class="hist-row">
                  <span>${fmtDate(c.date)}</span>
                  <b>${c.weight} كجم</b>
                  <span class="muted small">${c.notes || 'بدون ملاحظات'}</span>
                </div>`
              )
              .join('')}
          </div>`
        : ''
    }
  </div>`;
}

export function mount(root) {
  const body = root.querySelector('#t-body');
  if (!body) return;

  root.querySelectorAll('.tabs button').forEach((b) =>
    b.addEventListener('click', () => {
      tab = b.dataset.tab;
      root.querySelectorAll('.tabs button').forEach((x) => x.classList.toggle('on', x === b));
      const sub = currentTrainee();
      const workout = workoutTemplates.find((w) => w.id === sub.workoutTemplate) || workoutTemplates[0];
      const meal = mealTemplates.find((m) => m.id === sub.mealTemplate) || mealTemplates[1];
      body.innerHTML = tab === 'plan' ? planView(workout, meal) : progressView(sub);
      if (tab === 'progress') wireCheckin(root, body);
    })
  );

  root.querySelector('#switch-trainee')?.addEventListener('change', (e) => {
    setCurrentTrainee(e.target.value);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

  if (tab === 'progress') wireCheckin(root, body);
}

function wireCheckin(root, body) {
  const form = body.querySelector('#checkin-form');
  if (!form) return;
  form.querySelector('button').addEventListener('click', (e) => {
    e.preventDefault();
    const w = form.querySelector('[name=weight]').value;
    const notes = form.querySelector('[name=notes]').value;
    const files = form.querySelector('[name=photos]').files;
    if (!w || Number(w) < 30) {
      form.querySelector('.form-err').textContent = 'اكتب وزنك بالكيلو';
      return;
    }
    const done = () => {
      addCheckin(subId, { weight: w, notes, photos: [] });
      toast('وصلت متابعتك للكوتش');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    };
    if (files && files.length) {
      const reader = new FileReader();
      reader.onload = done;
      reader.readAsDataURL(files[0]);
    } else {
      done();
    }
  });
}
