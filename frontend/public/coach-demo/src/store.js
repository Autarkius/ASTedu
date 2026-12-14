/* ============================================================
   store.js
   كل اللي يضيفه الزائر ينحفظ في المتصفح (localStorage).
   البيانات الأساسية (25 مشترك) تُبنى من جديد كل تحميل، فتواريخها
   تفضل قريبة من اليوم.
   ============================================================ */

import { buildSubscribers, today, DAY, packageOf } from './data.js';
import { coach } from './config.js';

const KEY = 'coachdemo.v1';

const emptyState = () => ({
  added: [],
  checkins: {},
  plans: {},
  packages: {},
  reminders: {},
  created: new Date().toISOString(),
});

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    return { ...emptyState(), ...parsed };
  } catch (e) {
    return emptyState();
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('تعذّر الحفظ في المتصفح', e);
  }
}

export function resetAll() {
  state = emptyState();
  save();
}

export function getState() {
  return state;
}

/* ---------- الباقات (تقبل تعديل السعر من اللوحة) ---------- */

export function packages() {
  return coach.packages.map((p) => ({
    ...p,
    price: state.packages[p.id]?.price ?? p.price,
  }));
}

export function setPackagePrice(id, price) {
  state.packages[id] = { price: Number(price) };
  save();
}

/* ---------- المشتركين ---------- */

function hydrateAdded(a) {
  const endDate = new Date(a.endDate);
  const daysLeft = Math.round((endDate - today()) / DAY);
  return {
    ...a,
    endDate,
    joinDate: new Date(a.joinDate),
    lastCheckinDate: new Date(a.lastCheckinDate),
    daysLeft,
    status: daysLeft < 0 ? 'expired' : daysLeft <= 7 ? 'expiring' : 'active',
    weekly: a.weekly || [],
    checkins: [],
  };
}

export function subscribers() {
  const base = buildSubscribers().map((s) => {
    const c = state.checkins[s.id] || [];
    const plan = state.plans[s.id] || {};
    const lastCheckinDate = c.length ? new Date(c[c.length - 1].date) : s.lastCheckinDate;
    const weightNow = c.length ? c[c.length - 1].weight : s.weightNow;
    const weekly = s.weekly.map((w) => ({ ...w }));
    if (c.length) {
      weekly.push({ week: weekly.length + 1, weight: weightNow, compliance: s.compliance });
    }
    return {
      ...s,
      ...plan,
      checkins: c,
      lastCheckinDate,
      weightNow,
      weekly,
    };
  });
  const added = state.added.map(hydrateAdded);
  return [...added, ...base];
}

export function subscriber(id) {
  return subscribers().find((s) => s.id === id);
}

/* ---------- إضافة مشترك جديد (من صفحة الاشتراك) ---------- */

export function addSubscriber(payload) {
  const start = today();
  const pkg = packageOf(payload.packageId);
  const durationDays = 30;
  const id = 'N-' + String(state.added.length + 1).padStart(2, '0');
  const rec = {
    id,
    name: payload.name,
    phone: payload.phone,
    packageId: pkg.id,
    goal: payload.goal,
    injuries: payload.injuries || 'ما فيه إصابات',
    city: payload.city || '',
    height: Number(payload.height) || 0,
    weightStart: Number(payload.weight) || 0,
    weightNow: Number(payload.weight) || 0,
    targetWeight: Number(payload.targetWeight) || 0,
    compliance: 0,
    joinDate: start.toISOString(),
    endDate: new Date(start.getTime() + durationDays * DAY).toISOString(),
    lastCheckinDate: start.toISOString(),
    workoutTemplate: null,
    mealTemplate: null,
    photo: payload.photo || null,
    isNew: true,
    weekly: [{ week: 1, weight: Number(payload.weight) || 0, compliance: 0 }],
  };
  state.added.unshift(rec);
  save();
  return rec;
}

/* ---------- المتابعات ---------- */

export function addCheckin(id, { weight, notes, photos }) {
  if (!state.checkins[id]) state.checkins[id] = [];
  state.checkins[id].push({
    date: new Date().toISOString(),
    weight: Number(weight),
    notes: notes || '',
    photos: photos || [],
  });
  save();
}

/* ---------- الخطط ---------- */

export function setPlan(id, plan) {
  state.plans[id] = { ...(state.plans[id] || {}), ...plan };
  save();
}

/* ---------- التذكيرات ---------- */

export function markReminded(id) {
  state.reminders[id] = new Date().toISOString();
  save();
}

export function wasReminded(id) {
  return Boolean(state.reminders[id]);
}

/* ---------- المتدرب الحالي (لصفحة المتدرب) ---------- */

const TRAINEE_KEY = 'coachdemo.trainee';

export function currentTraineeId() {
  return localStorage.getItem(TRAINEE_KEY) || null;
}

export function setCurrentTrainee(id) {
  localStorage.setItem(TRAINEE_KEY, id);
}

export function currentTrainee() {
  const id = currentTraineeId();
  const all = subscribers();
  return all.find((s) => s.id === id) || all.find((s) => !s.isNew) || all[0];
}
