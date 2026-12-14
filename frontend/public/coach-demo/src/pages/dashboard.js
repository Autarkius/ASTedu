/* ============================================================
   pages/dashboard.js — لوحة الكوتش
   #/coach · #/coach/sub/:id · #/coach/renewals · #/coach/packages
   ============================================================ */

import { coach } from '../config.js';
import {
  workoutTemplates, mealTemplates, daysBetween, today, statusOf, statusLabel,
} from '../data.js';
import {
  subscribers, subscriber, packages, setPackagePrice, markReminded, wasReminded,
  setPlan, resetAll,
} from '../store.js';
import {
  money, num, icon, fmtDate, fmtShort, daysLeftLabel, daysSince, lineChart, sparkline,
  openModal, toast, signed,
} from '../ui.js';

let view = { page: 'overview', id: null };
let query = '';
let filter = 'all';

/* ---------- الحسابات ---------- */

function metrics(list) {
  const active = list.filter((s) => statusOf(s) !== 'expired');
  const expiring = list.filter((s) => s.daysLeft >= 0 && s.daysLeft <= 7);
  const silent = list.filter((s) => daysBetween(new Date(s.lastCheckinDate), today()) >= 10 && statusOf(s) !== 'expired');
  const revenue = active.reduce((sum, s) => {
    const p = packages().find((x) => x.id === s.packageId);
    return sum + (p ? p.price : 0);
  }, 0);
  return { active: active.length, expiring: expiring.length, silent: silent.length, revenue };
}

/* ---------- الهيكل ---------- */

function shell(inner) {
  const m = metrics(subscribers());
  return `<div class="app">
    <aside class="side">
      <div class="side-brand">
        <span class="mark"><img src="${coach.photos.avatar}" alt="${coach.name}"></span>
        <div><b>${coach.name}</b><span>لوحة الكوتش · ديمو</span></div>
      </div>
      <nav class="snav">
        <a href="#/coach" class="${view.page === 'overview' ? 'on' : ''}">${icon.grid} نظرة عامة</a>
        <a href="#/coach/renewals" class="${view.page === 'renewals' ? 'on' : ''}">${icon.bell} التذكيرات <b class="badge">${m.expiring}</b></a>
        <a href="#/coach/packages" class="${view.page === 'packages' ? 'on' : ''}">${icon.card} الباقات والأسعار</a>
        <a href="#/">${icon.users} موقع الكوتش</a>
      </nav>
      <div class="side-foot">
        <a href="#/trainee">جرّب كمتدرب</a>
        <button id="reset-demo" class="link-btn">إعادة ضبط الديمو</button>
      </div>
    </aside>
    <main class="app-main">${inner}</main>
  </div>`;
}

function topbar(title, sub) {
  return `<div class="app-top">
    <div>
      <h1>${title}</h1>
      <p class="muted">${sub}</p>
    </div>
    <div class="app-top-right">
      <div class="search-box">${icon.search}<input id="q" placeholder="دور على متدرب بالاسم أو الجوال" value="${query}" /></div>
      <div class="today">${fmtDate(new Date())}<span class="muted small">آخر تحديث الآن</span></div>
    </div>
  </div>`;
}

/* ---------- نظرة عامة ---------- */

function overview() {
  const list = subscribers();
  const m = metrics(list);
  const rows = list.map(rowFor).join('');

  return shell(`
    ${topbar('صباح الخير يا ' + coach.name.replace('كوتش ', ''), `${m.silent} متدربين ما أرسلوا متابعتهم، و${m.expiring} اشتراكات تنتهي هالأسبوع`)}
    <div class="kpis">
      <div class="kpi"><span class="lab"><i></i> متدربين نشطين</span><span class="val">${m.active}</span><span class="d"><b>+${list.filter((s) => s.isNew).length}</b> جدد هذا الشهر</span></div>
      <div class="kpi"><span class="lab"><i></i> ينتهي هالأسبوع</span><span class="val">${m.expiring}</span><span class="d">يحتاجون تذكير</span></div>
      <div class="kpi"><span class="lab"><i></i> ما أرسلوا المتابعة</span><span class="val">${m.silent}</span><span class="d">أكثر من ١٠ أيام</span></div>
      <div class="kpi"><span class="lab"><i></i> دخل الشهر</span><span class="val">${num(m.revenue)}<small>ر.س</small></span><span class="d">من الاشتراكات النشطة</span></div>
    </div>

    <div class="cols">
      <div class="panel">
        <div class="panel-head">
          <h2>المتدربين</h2>
          <div class="filters">
            <button data-filter="all" class="${filter === 'all' ? 'on' : ''}">الكل</button>
            <button data-filter="expiring" class="${filter === 'expiring' ? 'on' : ''}">ينتهي قريب</button>
            <button data-filter="silent" class="${filter === 'silent' ? 'on' : ''}">ما أرسل</button>
            <button data-filter="expired" class="${filter === 'expired' ? 'on' : ''}">منتهي</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="clients">
            <thead><tr><th>المتدرب</th><th>الباقة</th><th>الاشتراك</th><th>آخر متابعة</th><th>الالتزام</th><th>الحالة</th></tr></thead>
            <tbody id="rows">${rows}</tbody>
          </table>
        </div>
        <p class="empty" id="empty" hidden>ما فيه أحد بهذي الحالة.</p>
      </div>

      <div class="rail">
        <div class="panel">
          <div class="panel-head"><h2>تذكير التجديد</h2><span class="muted small">${m.expiring} على وشك</span></div>
          ${renewalRail(list)}
          <a class="rail-link" href="#/coach/renewals">كل التذكيرات ${icon.arrow}</a>
        </div>
      </div>
    </div>
  `);
}

function rowFor(s) {
  const p = packages().find((x) => x.id === s.packageId) || coach.packages[0];
  const st = statusOf(s);
  const cls = st === 'active' ? 'ok' : st === 'expiring' ? 'soon' : st === 'silent' ? 'quiet' : 'dead';
  return `<tr data-id="${s.id}" data-status="${st}" data-name="${s.name}" data-phone="${s.phone}" class="row">
    <td><div class="who"><span class="av">${s.name.charAt(0)}</span><div><b>${s.name}</b><span>${s.phone}</span></div></div></td>
    <td>${p.name}</td>
    <td>${s.daysLeft < 0 ? `انتهى ${Math.abs(s.daysLeft)} يوم` : daysLeftLabel(s.daysLeft)}</td>
    <td>${daysSince(s.lastCheckinDate)}</td>
    <td><div class="bar"><i style="width:${s.compliance}%"></i></div></td>
    <td><span class="pill ${cls}">${statusLabel(st)}</span></td>
  </tr>`;
}

function renewalRail(list) {
  const soon = list
    .filter((s) => s.daysLeft >= 0 && s.daysLeft <= 7)
    .sort((a, b) => a.daysLeft - b.daysLeft)
    .slice(0, 3);
  if (!soon.length) return `<p class="empty">ما فيه اشتراكات تنتهي هذا الأسبوع.</p>`;
  return soon
    .map((s) => {
      const p = packages().find((x) => x.id === s.packageId);
      return `<div class="rem">
        <div class="r1"><b>${s.name}</b><span class="days">${daysLeftLabel(s.daysLeft)}</span></div>
        <div class="r2">${p.name} · ${money(p.price)}</div>
        <div class="rem-actions">
          <button class="btn tiny" data-preview="${s.id}">معاينة الرسالة</button>
          <button class="btn tiny ghost" data-remind="${s.id}">${wasReminded(s.id) ? 'أُرسل ✓' : 'أرسل التذكير'}</button>
        </div>
      </div>`;
    })
    .join('');
}

/* ---------- ملف المتدرب ---------- */

function profile(id) {
  const s = subscriber(id);
  if (!s) return shell(`<p class="empty">ما فيه متدرب بهذا الرقم.</p>`);
  const p = packages().find((x) => x.id === s.packageId) || coach.packages[0];
  const st = statusOf(s);
  const workout = workoutTemplates.find((w) => w.id === s.workoutTemplate) || workoutTemplates[0];
  const meal = mealTemplates.find((m) => m.id === s.mealTemplate) || mealTemplates[1];
  const delta = Math.round((s.weightNow - s.weightStart) * 10) / 10;

  return shell(`
    <div class="app-top">
      <div>
        <a class="back" href="#/coach">${icon.arrow} كل المتدربين</a>
        <h1>${s.name}</h1>
        <p class="muted">${p.name} · ${money(p.price)} / ${p.period} · ${s.city || 'المدينة غير محددة'}</p>
      </div>
      <div class="app-top-right">
        <span class="pill ${st === 'active' ? 'ok' : st === 'expiring' ? 'soon' : st === 'silent' ? 'quiet' : 'dead'}">${statusLabel(st)}</span>
        <a class="btn p small" href="https://wa.me/966${s.phone.slice(1)}" target="_blank" rel="noopener">${icon.whatsapp} واتساب</a>
      </div>
    </div>

    <div class="profile-grid">
      <div class="panel">
        <div class="panel-head"><h2>بياناته</h2></div>
        <div class="facts">
          <div><span>الجوال</span><b>${s.phone}</b></div>
          <div><span>الهدف</span><b>${s.goal}</b></div>
          <div><span>الإصابات</span><b>${s.injuries}</b></div>
          <div><span>الطول</span><b>${s.height} سم</b></div>
          <div><span>بداية الاشتراك</span><b>${fmtDate(s.joinDate)}</b></div>
          <div><span>نهاية الاشتراك</span><b>${fmtDate(s.endDate)}</b></div>
          <div><span>الوزن</span><b><span dir="ltr">${s.weightStart}</span> إلى <span dir="ltr">${s.weightNow}</span> كجم <span dir="ltr">(${signed(delta)})</span></b></div>
          <div><span>الالتزام</span><b>${s.compliance}%</b></div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head"><h2>خطته</h2><span class="muted small">تغيير القالب يطبّق فورًا</span></div>
        <div class="plan-edit">
          <label>قالب التمرين
            <select id="w-template">
              ${workoutTemplates.map((w) => `<option value="${w.id}" ${w.id === workout.id ? 'selected' : ''}>${w.name}</option>`).join('')}
            </select>
          </label>
          <label>قالب الأكل
            <select id="m-template">
              ${mealTemplates.map((m) => `<option value="${m.id}" ${m.id === meal.id ? 'selected' : ''}>${m.name}</option>`).join('')}
            </select>
          </label>
          <label class="upload">رفع خطة جاهزة (PDF أو صورة)
            <input type="file" id="plan-file" />
            <span class="upload-box small">${icon.upload} ارفع ملف الخطة</span>
          </label>
          <p class="muted small" id="plan-note">${s.planFile ? `الملف الحالي: ${s.planFile}` : 'ما فيه ملف مرفوع'}</p>
        </div>
      </div>

      <div class="panel wide">
        <div class="panel-head"><h2>تقدمه</h2><span class="muted small">${s.weekly.length} أسبوع</span></div>
        ${lineChart(s.weekly, { width: 760, height: 210 })}
        <div class="checkins">
          ${(s.checkins.length ? s.checkins : []).slice().reverse().map((c) => `<div class="hist-row"><span>${fmtDate(c.date)}</span><b>${c.weight} كجم</b><span class="muted small">${c.notes || 'بدون ملاحظات'}</span></div>`).join('') || '<p class="muted small">ما فيه متابعات جديدة من المتدرب.</p>'}
        </div>
      </div>
    </div>
  `);
}

/* ---------- التذكيرات ---------- */

function renewals() {
  const list = subscribers()
    .filter((s) => s.daysLeft >= 0 && s.daysLeft <= 7)
    .sort((a, b) => a.daysLeft - b.daysLeft);
  return shell(`
    ${topbar('تذكير التجديد', `${list.length} متدرب ينتهي اشتراكه خلال ٧ أيام`)}
    <div class="panel">
      ${list
        .map((s) => {
          const p = packages().find((x) => x.id === s.packageId);
          return `<div class="renew-row">
            <div class="rr-main">
              <div class="who"><span class="av">${s.name.charAt(0)}</span><div><b>${s.name}</b><span>${p.name} · ${money(p.price)} · ينتهي ${fmtShort(s.endDate)}</span></div></div>
              <span class="days">${daysLeftLabel(s.daysLeft)}</span>
            </div>
            <div class="rr-msg">«${reminderText(s)}»</div>
            <div class="rr-actions">
              <button class="btn tiny" data-preview="${s.id}">معاينة كما تظهر للمتدرب</button>
              <button class="btn tiny ghost" data-remind="${s.id}">${wasReminded(s.id) ? 'أُرسل ✓' : 'أرسل على الواتساب'}</button>
            </div>
          </div>`;
        })
        .join('') || '<p class="empty">ما فيه اشتراكات على وشك الانتهاء.</p>'}
    </div>
  `);
}

function reminderText(s) {
  const p = packages().find((x) => x.id === s.packageId);
  return `هلا ${s.name.split(' ')[0]}، اشتراكك (${p.name}) ينتهي ${fmtShort(s.endDate)}. تقدر تجدد نفس الباقة من هنا وتكمل بدون انقطاع.`;
}

/* ---------- الباقات ---------- */

function packagesPage() {
  const list = packages();
  return shell(`
    ${topbar('الباقات والأسعار', 'أي تعديل هنا يظهر في الموقع وصفحة الاشتراك فورًا')}
    <div class="panel">
      <div class="panel-head"><h2>الباقات</h2><span class="muted small">الأسعار بالريال السعودي</span></div>
      <div class="pkg-list">
        ${list
          .map(
            (p) => `<div class="pkg-row">
              <div class="pkg-name"><b>${p.name}</b><span class="muted small">${p.badge}</span></div>
              <label class="pkg-price">السعر<input type="number" value="${p.price}" data-price="${p.id}" min="0" step="10" /><span>ر.س / ${p.period}</span></label>
              <div class="pkg-feats muted small">${p.features.length} مزايا · حتى ${p.maxClients} متدرب</div>
              <button class="btn tiny" data-save="${p.id}">حفظ</button>
            </div>`
          )
          .join('')}
      </div>
    </div>
  `);
}

/* ---------- العرض ---------- */

export function render(params = {}) {
  if (params.id) {
    view = { page: 'profile', id: params.id };
    return profile(params.id);
  }
  if (params.page === 'renewals') {
    view = { page: 'renewals', id: null };
    return renewals();
  }
  if (params.page === 'packages') {
    view = { page: 'packages', id: null };
    return packagesPage();
  }
  view = { page: 'overview', id: null };
  return overview();
}

export function mount(root) {
  // إعادة ضبط
  root.querySelector('#reset-demo')?.addEventListener('click', () => {
    openModal(`<h3>إعادة ضبط الديمو</h3>
      <p class="muted">بيرجع كل شي زي أول مرة: المشتركين الوهميين، والمتابعات، والخطط. أي شي أضفته بينحذف.</p>
      <div class="modal-actions">
        <button class="btn g" data-close>إلغاء</button>
        <button class="btn p" id="confirm-reset">أعد الضبط</button>
      </div>`, {
      onMount: (m, close) => {
        m.querySelector('#confirm-reset').addEventListener('click', () => {
          resetAll();
          close();
          toast('تم إعادة ضبط الديمو');
          window.dispatchEvent(new HashChangeEvent('hashchange'));
        });
      },
    });
  });

  // البحث والفلترة
  const q = root.querySelector('#q');
  const applyFilter = () => {
    const term = query.trim();
    let shown = 0;
    root.querySelectorAll('#rows tr').forEach((tr) => {
      const okText = !term || tr.dataset.name.includes(term) || tr.dataset.phone.includes(term);
      const okFilter = filter === 'all' || tr.dataset.status === filter;
      const show = okText && okFilter;
      tr.hidden = !show;
      if (show) shown++;
    });
    const empty = root.querySelector('#empty');
    if (empty) empty.hidden = shown > 0;
  };
  q?.addEventListener('input', () => {
    query = q.value;
    applyFilter();
  });
  root.querySelectorAll('.filters button').forEach((b) =>
    b.addEventListener('click', () => {
      filter = b.dataset.filter;
      root.querySelectorAll('.filters button').forEach((x) => x.classList.toggle('on', x === b));
      applyFilter();
    })
  );
  applyFilter();

  // فتح ملف متدرب
  root.querySelectorAll('#rows tr').forEach((tr) =>
    tr.addEventListener('click', () => {
      location.hash = `#/coach/sub/${tr.dataset.id}`;
    })
  );

  // معاينة الرسالة
  root.querySelectorAll('[data-preview]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const s = subscriber(b.dataset.preview);
      openModal(`<div class="msg-preview">
        <div class="mp-head"><span class="mp-av">${s.name.charAt(0)}</span><div><b>${s.name}</b><span class="muted small">واتساب · ${s.phone}</span></div></div>
        <div class="mp-bubble">
          <p>${reminderText(s)}</p>
          <a class="mp-btn" href="#/subscribe">جدد اشتراكك</a>
          <span class="mp-time">${fmtShort(new Date())} · ${coach.name}</span>
        </div>
        <div class="modal-actions">
          <button class="btn g" data-close>إغلاق</button>
          <button class="btn p" data-send="${s.id}">أرسل على الواتساب</button>
        </div>
      </div>`, {
        onMount: (m, close) => {
          m.querySelector('[data-send]').addEventListener('click', () => {
            markReminded(s.id);
            close();
            toast('تم تجهيز الرسالة، تنفتح على واتساب');
            window.open(`https://wa.me/966${s.phone.slice(1)}?text=${encodeURIComponent(reminderText(s))}`, '_blank');
            window.dispatchEvent(new HashChangeEvent('hashchange'));
          });
        },
      });
    })
  );

  // إرسال مباشر
  root.querySelectorAll('[data-remind]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const s = subscriber(b.dataset.remind);
      markReminded(s.id);
      toast('تم تجهيز التذكير');
      window.open(`https://wa.me/966${s.phone.slice(1)}?text=${encodeURIComponent(reminderText(s))}`, '_blank');
      b.textContent = 'أُرسل ✓';
    })
  );

  // تعديل الباقات
  root.querySelectorAll('[data-save]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.save;
      const input = root.querySelector(`[data-price="${id}"]`);
      setPackagePrice(id, input.value);
      toast('تم حفظ السعر');
    })
  );

  // خطط المتدرب
  root.querySelector('#w-template')?.addEventListener('change', (e) => {
    setPlan(view.id, { workoutTemplate: e.target.value });
    toast('تم تطبيق قالب التمرين');
  });
  root.querySelector('#m-template')?.addEventListener('change', (e) => {
    setPlan(view.id, { mealTemplate: e.target.value });
    toast('تم تطبيق قالب الأكل');
  });
  root.querySelector('#plan-file')?.addEventListener('change', (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setPlan(view.id, { planFile: f.name });
    const note = root.querySelector('#plan-note');
    if (note) note.textContent = `الملف الحالي: ${f.name}`;
    toast('تم رفع الخطة');
  });
}
