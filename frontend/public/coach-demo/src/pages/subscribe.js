/* ============================================================
   pages/subscribe.js — اختيار الباقة ← الاستمارة ← الدفع ← التأكيد
   ============================================================ */

import { coach } from '../config.js';
import { addSubscriber, packages, setCurrentTrainee } from '../store.js';
import { money, icon, demoBar, siteHeader, siteFooter, fmtDate } from '../ui.js';

let step = 1;
let chosen = coach.packages.find((p) => p.featured)?.id || coach.packages[0].id;
let form = {};
let photoData = null;
let created = null;

export function render(params = {}) {
  step = 1;
  form = {};
  photoData = null;
  created = null;
  if (params.plan && coach.packages.some((p) => p.id === params.plan)) chosen = params.plan;

  return `${demoBar()}
  ${siteHeader()}
  <main class="sub-main">
    <div class="wrap narrow">
      <div class="steps" id="steps"></div>
      <div id="step-body"></div>
    </div>
  </main>
  ${siteFooter()}`;
}

export function mount(root) {
  const body = root.querySelector('#step-body');
  const steps = root.querySelector('#steps');
  const draw = () => {
    steps.innerHTML = [1, 2, 3, 4]
      .map(
        (n) =>
          `<span class="step ${step === n ? 'on' : ''} ${step > n ? 'done' : ''}">
            <b>${step > n ? '✓' : n}</b>
            ${['الباقة', 'بياناتك', 'الدفع', 'التأكيد'][n - 1]}
          </span>`
      )
      .join('');
    body.innerHTML = [stepOne, stepTwo, stepThree, stepFour][step - 1]();
    body.querySelectorAll('[data-plan]').forEach((el) =>
      el.addEventListener('click', () => {
        chosen = el.dataset.plan;
        draw();
      })
    );
    const next = body.querySelector('[data-next]');
    if (next) next.addEventListener('click', onNext);
    const back = body.querySelector('[data-back]');
    if (back) back.addEventListener('click', () => {
      step = Math.max(1, step - 1);
      draw();
    });
    if (step === 2) wireForm();
    if (step === 3) wirePay();
  };

  const onNext = () => {
    if (step === 2) {
      collect();
      const err = validate();
      if (err) {
        body.querySelector('.form-err').textContent = err;
        return;
      }
    }
    if (step === 3) {
      const err = payValidate();
      if (err) {
        body.querySelector('.form-err').textContent = err;
        return;
      }
      created = addSubscriber({ ...form, packageId: chosen, photo: photoData });
      setCurrentTrainee(created.id);
      step = 4;
      draw();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    step = Math.min(4, step + 1);
    draw();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  function validate() {
    if (!form.name || form.name.trim().length < 3) return 'اكتب اسمك الكامل';
    if (!/^05\d{8}$/.test((form.phone || '').replace(/\s/g, ''))) return 'اكتب جوال سعودي يبدأ بـ 05 ويتكون من 10 أرقام';
    if (!form.height || Number(form.height) < 120) return 'اكتب طولك بالسنتيمتر';
    if (!form.weight || Number(form.weight) < 35) return 'اكتب وزنك بالكيلو';
    if (!form.goal) return 'اختر هدفك';
    return '';
  }

  function collect() {
    form.name = body.querySelector('[name=name]').value;
    form.phone = body.querySelector('[name=phone]').value.replace(/\s/g, '');
    form.age = body.querySelector('[name=age]').value;
    form.height = body.querySelector('[name=height]').value;
    form.weight = body.querySelector('[name=weight]').value;
    form.goal = body.querySelector('[name=goal]').value;
    form.injuries = body.querySelector('[name=injuries]').value;
    form.city = body.querySelector('[name=city]').value;
    form.targetWeight = body.querySelector('[name=target]').value;
  }

  function wireForm() {
    const file = body.querySelector('[name=photo]');
    const prev = body.querySelector('.photo-prev');
    file?.addEventListener('change', () => {
      const f = file.files[0];
      if (!f) return;
      if (f.size > 3.5 * 1024 * 1024) {
        body.querySelector('.form-err').textContent = 'الصورة كبيرة، اختر صورة أقل من ٣ ميجا';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        photoData = reader.result;
        prev.innerHTML = `<img src="${photoData}" alt="صورتك" /><span>تم اختيار الصورة</span>`;
      };
      reader.readAsDataURL(f);
    });
    // إعادة تعبئة القيم عند الرجوع
    Object.entries(form).forEach(([k, v]) => {
      const el = body.querySelector(`[name=${k}]`);
      if (el && v) el.value = v;
    });
  }

  function payValidate() {
    const method = body.querySelector('.pay-tabs .on')?.dataset.method || 'mada';
    if (method === 'applepay') return '';
    const num = body.querySelector('[name=cardnum]')?.value.replace(/\s/g, '') || '';
    if (num.length < 16) return 'رقم البطاقة ناقص (ديمو، أي 16 رقم تمشي)';
    const exp = body.querySelector('[name=exp]')?.value || '';
    if (!/^\d{2}\/\d{2}$/.test(exp)) return 'تاريخ الانتهاء بالشكل MM/YY';
    const cvv = body.querySelector('[name=cvv]')?.value || '';
    if (cvv.length < 3) return 'CVV ناقص';
    return '';
  }

  function wirePay() {
    const tabs = body.querySelectorAll('.pay-tabs button');
    tabs.forEach((b) =>
      b.addEventListener('click', () => {
        tabs.forEach((x) => x.classList.remove('on'));
        b.classList.add('on');
        body.querySelector('.pay-fields').hidden = b.dataset.method === 'applepay';
        body.querySelector('.pay-apple').hidden = b.dataset.method !== 'applepay';
      })
    );
  }

  draw();
}

/* ---------- الخطوات ---------- */

function stepOne() {
  const list = packages();
  return `<h1 class="page-title">اختر باقتك</h1>
  <p class="page-sub">كل الباقات تشمل خطة تمرين وأكل ومتابعة. الفرق في قرب المتابعة.</p>
  <div class="pick">
    ${list
      .map(
        (p) => `<button class="pick-card ${chosen === p.id ? 'on' : ''}" data-plan="${p.id}">
          <span class="pick-top"><b>${p.name}</b><span class="badge">${p.badge}</span></span>
          <span class="pick-price">${money(p.price)}<small> / ${p.period}</small></span>
          <span class="pick-desc">${p.desc}</span>
          <span class="pick-feats">${p.features.slice(0, 3).map((f) => `<span>· ${f}</span>`).join('')}</span>
          <span class="pick-check">${chosen === p.id ? icon.check : ''}</span>
        </button>`
      )
      .join('')}
  </div>
  <div class="step-actions">
    <button class="btn p" data-next>كمّل ${icon.arrow}</button>
  </div>`;
}

function stepTwo() {
  return `<h1 class="page-title">بياناتك</h1>
  <p class="page-sub">هذي البيانات تبني عليها خطتك. خذ وقتك، تقدر تعدّلها بعدين.</p>
  <form class="form" onsubmit="return false">
    <div class="grid2">
      <label>الاسم الكامل<input name="name" placeholder="مثال: نورة القحطاني" autocomplete="name" /></label>
      <label>رقم الجوال<input name="phone" inputmode="numeric" placeholder="05XXXXXXXX" /></label>
      <label>العمر<input name="age" inputmode="numeric" placeholder="28" /></label>
      <label>المدينة (اختياري)<input name="city" placeholder="الرياض" /></label>
      <label>الطول (سم)<input name="height" inputmode="numeric" placeholder="165" /></label>
      <label>الوزن الحالي (كجم)<input name="weight" inputmode="decimal" placeholder="72.5" /></label>
      <label>الوزن المستهدف (كجم)<input name="target" inputmode="decimal" placeholder="65" /></label>
      <label>هدفك
        <select name="goal">
          <option value="">اختر هدفك</option>
          <option>إنقاص وزن</option>
          <option>بناء عضل</option>
          <option>شد وتنشيف</option>
          <option>تحسين اللياقة</option>
        </select>
      </label>
    </div>
    <label>إصابات أو ملاحظات صحية<textarea name="injuries" rows="3" placeholder="مثال: شد في أسفل الظهر، أو ما فيه إصابات"></textarea></label>
    <label class="upload">صورتك (اختياري)
      <input type="file" name="photo" accept="image/*" />
      <span class="upload-box">${icon.upload} اضغط لاختيار صورة</span>
    </label>
    <div class="photo-prev"></div>
    <p class="form-err" role="alert"></p>
    <div class="step-actions">
      <button class="btn g" data-back>رجوع</button>
      <button class="btn p" data-next>التالي ${icon.arrow}</button>
    </div>
  </form>`;
}

function stepThree() {
  const p = packages().find((x) => x.id === chosen);
  return `<h1 class="page-title">الدفع</h1>
  <p class="page-sub">هذي صفحة دفع شكلية للديمو، ما فيه أي مبلغ حقيقي ولن تُخصم أي بطاقة.</p>
  <div class="pay">
    <div class="pay-tabs">
      <button data-method="mada" class="on">مدى</button>
      <button data-method="card">بطاقة</button>
      <button data-method="applepay">Apple&nbsp;Pay</button>
    </div>
    <div class="pay-fields">
      <label>رقم البطاقة<input name="cardnum" inputmode="numeric" placeholder="4242 4242 4242 4242" maxlength="19" /></label>
      <div class="grid2">
        <label>تاريخ الانتهاء<input name="exp" placeholder="MM/YY" maxlength="5" /></label>
        <label>CVV<input name="cvv" inputmode="numeric" placeholder="123" maxlength="4" /></label>
      </div>
      <p class="tiny-note">أي أرقام تمشي في الديمو.</p>
    </div>
    <div class="pay-apple" hidden>
      <div class="apple-box">${icon.card}<span>Apple Pay</span><small>اضغط الزر تحت لتأكيد شكلية</small></div>
    </div>
    <div class="pay-sum">
      <span>${p.name} · ${p.period}</span>
      <b>${money(p.price)}</b>
    </div>
    <p class="form-err" role="alert"></p>
    <div class="step-actions">
      <button class="btn g" data-back>رجوع</button>
      <button class="btn p" data-next>ادفع ${money(p.price)}</button>
    </div>
  </div>`;
}

function stepFour() {
  const p = packages().find((x) => x.id === chosen);
  return `<div class="done">
    <span class="done-mark">${icon.check}</span>
    <h1 class="page-title">تم اشتراكك</h1>
    <p class="page-sub">وصلت بياناتك للكوتش، وبتوصلك خطتك على الواتساب خلال ٢٤ ساعة.</p>
    <div class="receipt">
      <div><span>الاسم</span><b>${created?.name || form.name}</b></div>
      <div><span>الباقة</span><b>${p.name} · ${money(p.price)}</b></div>
      <div><span>يبدأ</span><b>${fmtDate(new Date())}</b></div>
      <div><span>ينتهي</span><b>${fmtDate(created ? created.endDate : new Date())}</b></div>
    </div>
    <div class="step-actions center">
      <a class="btn p" href="#/trainee">افتح صفحة المتدرب ${icon.arrow}</a>
      <a class="btn g" href="#/coach">شوف اللوحة ككوتش</a>
    </div>
    <p class="tiny-note center">اشتراكك ظهر في لوحة الكوتش، ومحفوظ في متصفحك.</p>
  </div>`;
}
