/* ============================================================
   main.js — الراوتر وتحميل الصفحات
   ============================================================ */

import { coach } from './config.js';
import * as landing from './pages/landing.js';
import * as subscribe from './pages/subscribe.js';
import * as trainee from './pages/trainee.js';
import * as dashboard from './pages/dashboard.js';
import { revealOnScroll } from './ui.js';

/* ألوان الكوتش من ملف الإعدادات → متغيرات CSS */
function applyBrand() {
  const r = document.documentElement.style;
  r.setProperty('--ink', coach.colors.ink);
  r.setProperty('--paper', coach.colors.paper);
  r.setProperty('--flame', coach.colors.accent);
  r.setProperty('--steel', coach.colors.steel);
}

const app = document.getElementById('app');
let current = null;

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, qs] = raw.split('?');
  const params = Object.fromEntries(new URLSearchParams(qs || ''));
  const parts = path.split('/').filter(Boolean);
  return { parts, params };
}

function route() {
  const { parts, params } = parseHash();
  let mod = landing;
  let props = {};

  if (parts[0] === 'subscribe') mod = subscribe;
  else if (parts[0] === 'trainee') mod = trainee;
  else if (parts[0] === 'coach') {
    mod = dashboard;
    if (parts[1] === 'sub' && parts[2]) props = { id: parts[2] };
    else if (parts[1]) props = { page: parts[1] };
  }

  if (current?._cleanup) current._cleanup();
  document.body.classList.remove('no-scroll');

  app.innerHTML = mod.render({ ...params, ...props });
  current = app.firstElementChild || app;
  mod.mount?.(app);
  revealOnScroll(app);

  const titles = {
    '': coach.name + ' · تدريب أونلاين',
    subscribe: 'اشترك · ' + coach.name,
    trainee: 'صفحة المتدرب · ' + coach.name,
    coach: 'لوحة الكوتش · ' + coach.name,
  };
  document.title = titles[parts[0] || ''] || coach.name;

  window.scrollTo({ top: 0 });
}

applyBrand();
window.addEventListener('hashchange', route);
if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', route);
else route();
