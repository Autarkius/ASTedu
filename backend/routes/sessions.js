// جلسات المذاكرة: المكان اللي صفحة /sessions بتقرأ منه، والواجهة اللي
// لوحة /admin بتكتب من خلالها.
//
// التخزين في نفس قاعدة Postgres بتاعة الموقع، في جدول مستندات صغير
// ("AppDoc"): مفتاح واحد، وقيمته JSONB فيها كل الجلسات. الجدول بيتعمل
// لوحده أول أول استخدام، فمفيش migration محتاجة تتشغّل من برّه.
//
// القراءة مفتوحة لأي زائر، والكتابة بباسورد اللوحة بس.

const express = require("express");
const crypto = require("crypto");
const prisma = require("../libs/prisma");

const router = express.Router();

const DOC_KEY = "study_sessions";
const MAX_SESSIONS = 200;
const MAX_COVERED = 60;
const MAX_TOPIC = 200;
const MAX_ITEM = 300;
const MAX_NOTE = 600;

// هاش باسورد اللوحة (scrypt). تغيير الباسورد = تغيير السطر ده بهاش جديد.
const ADMIN_HASH = "scrypt$16384$bcc0f90b61a3354663722fd526a3295a$68e2a5d940991f04b22da06ff162574d93a630e2cff26d9ddc65a2ee776097c2";

// ---------------------------------------------------------------------------
// الباسورد
// ---------------------------------------------------------------------------
function verifyPassword(password) {
  if (typeof password !== "string" || password.length < 8 || password.length > 200) {
    return false;
  }

  const parts = ADMIN_HASH.split("$");
  if (parts.length !== 4 || parts[0] !== "scrypt") return false;

  const n = Number(parts[1]);
  const salt = Buffer.from(parts[2], "hex");
  const expected = Buffer.from(parts[3], "hex");
  if (!Number.isInteger(n) || n < 1024 || !salt.length || !expected.length) return false;

  try {
    const actual = crypto.scryptSync(password, salt, expected.length, {
      N: n,
      r: 8,
      p: 1,
    });
    return crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

function readBearer(req) {
  const header = req.get("authorization") || "";
  return header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
}

// تأخير صغير على كل محاولة غلط، عشان التخمين يبقى بطيء.
const FAIL_DELAY_MS = 350;

async function requireAdmin(req, res, next) {
  if (verifyPassword(readBearer(req))) return next();
  await new Promise((resolve) => setTimeout(resolve, FAIL_DELAY_MS));
  return res.status(401).json({ error: "الباسورد غلط." });
}

// ---------------------------------------------------------------------------
// التخزين
// ---------------------------------------------------------------------------
let tableReady = false;

async function ensureTable() {
  if (tableReady) return;
  await prisma.$executeRawUnsafe(
    `CREATE TABLE IF NOT EXISTS "AppDoc" (
       key text PRIMARY KEY,
       value jsonb NOT NULL,
       backup jsonb,
       updated_at timestamptz NOT NULL DEFAULT now()
     )`,
  );
  tableReady = true;
}

async function readDoc() {
  await ensureTable();
  const rows = await prisma.$queryRawUnsafe(
    `SELECT value, updated_at FROM "AppDoc" WHERE key = $1`,
    DOC_KEY,
  );
  if (!rows.length) return { sessions: null, updatedAt: null };
  const value = rows[0].value || {};
  return {
    sessions: Array.isArray(value.sessions) ? value.sessions : [],
    updatedAt: rows[0].updated_at || null,
  };
}

async function writeDoc(sessions) {
  await ensureTable();
  const json = JSON.stringify({ sessions });
  await prisma.$executeRawUnsafe(
    `INSERT INTO "AppDoc" (key, value, updated_at)
     VALUES ($1, $2::jsonb, now())
     ON CONFLICT (key) DO UPDATE
       SET backup = "AppDoc".value,
           value = EXCLUDED.value,
           updated_at = now()`,
    DOC_KEY,
    json,
  );
}

// ---------------------------------------------------------------------------
// التحقق: أي حاجة مش سليمة بترجع خطأ واضح بدل ما تتخزن.
// ---------------------------------------------------------------------------
function invalid(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

function text(value, max, label) {
  if (typeof value !== "string") throw invalid(`${label}: لازم يكون نص.`);
  const clean = value.trim();
  if (!clean) throw invalid(`${label}: مطلوب.`);
  if (clean.length > max) throw invalid(`${label}: أطول من ${max} حرف.`);
  return clean;
}

function optionalHour(value, label) {
  if (value === undefined || value === null || value === "") return null;
  const hour = Number(value);
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
    throw invalid(`${label}: لازم ساعة من ٠ لـ ٢٣.`);
  }
  return hour;
}

function optionalCount(value, label) {
  if (value === undefined || value === null || value === "") return null;
  const count = Number(value);
  if (!Number.isInteger(count) || count < 0 || count > 10000) {
    throw invalid(`${label}: لازم رقم صحيح من ٠ لـ ١٠٠٠٠.`);
  }
  return count;
}

function normalizeCovered(raw) {
  if (!Array.isArray(raw)) return [];
  if (raw.length > MAX_COVERED) throw invalid(`البنود: أقصى ${MAX_COVERED} بند في الجلسة.`);

  return raw
    .map((item) => {
      if (typeof item === "string") {
        const value = item.trim();
        return value ? { text: value.slice(0, MAX_ITEM), done: false } : null;
      }
      if (item && typeof item === "object") {
        const value = typeof item.text === "string" ? item.text.trim() : "";
        if (!value) return null;
        return { text: value.slice(0, MAX_ITEM), done: Boolean(item.done) };
      }
      return null;
    })
    .filter(Boolean);
}

function normalizeSession(raw, index) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    throw invalid(`الجلسة رقم ${index + 1}: مش سليمة.`);
  }

  const date = typeof raw.date === "string" ? raw.date.trim() : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw invalid(`الجلسة رقم ${index + 1}: التاريخ لازم يكون YYYY-MM-DD.`);
  }
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    throw invalid(`الجلسة رقم ${index + 1}: تاريخ مش موجود في التقويم (${date}).`);
  }

  const status = raw.status === "done" || raw.status === "upcoming" ? raw.status : null;
  if (!status) throw invalid(`الجلسة رقم ${index + 1}: الحالة لازم تكون done أو upcoming.`);

  const startHour = optionalHour(raw.startHour, `الجلسة رقم ${index + 1}: البداية`);
  if (startHour === null) throw invalid(`الجلسة رقم ${index + 1}: ساعة البداية مطلوبة.`);

  const note =
    typeof raw.note === "string" && raw.note.trim()
      ? raw.note.trim().slice(0, MAX_NOTE)
      : null;

  return {
    id: typeof raw.id === "string" && raw.id.trim() ? raw.id.trim().slice(0, 64) : "",
    date,
    status,
    startHour,
    endHour: optionalHour(raw.endHour, `الجلسة رقم ${index + 1}: النهاية`),
    members: optionalCount(raw.members, `الجلسة رقم ${index + 1}: الأعضاء`),
    topic: text(raw.topic, MAX_TOPIC, `الجلسة رقم ${index + 1}: المادة`),
    covered: normalizeCovered(raw.covered),
    note,
  };
}

function normalizeSessions(raw) {
  if (!Array.isArray(raw)) throw invalid("الجلسات لازم تكون قائمة.");
  if (raw.length > MAX_SESSIONS) throw invalid(`أقصى ${MAX_SESSIONS} جلسة.`);

  const seen = new Set();
  return raw.map((item, index) => {
    const session = normalizeSession(item, index);
    if (!session.id || seen.has(session.id)) session.id = crypto.randomUUID();
    seen.add(session.id);
    return session;
  });
}

// ---------------------------------------------------------------------------
// المسارات
// ---------------------------------------------------------------------------
router.get("/", async (req, res) => {
  try {
    const doc = await readDoc();
    res.set("Cache-Control", "no-store");
    res.json(doc);
  } catch (error) {
    console.error("sessions read failed:", error.message);
    res.status(503).json({ error: "مش قادر أقرأ الجلسات دلوقتي." });
  }
});

router.post("/login", requireAdmin, (req, res) => {
  res.json({ ok: true });
});

router.put("/", requireAdmin, async (req, res) => {
  try {
    const sessions = normalizeSessions(req.body?.sessions);
    await writeDoc(sessions);
    res.json({ ok: true, sessions });
  } catch (error) {
    if (error.status === 400) return res.status(400).json({ error: error.message });
    console.error("sessions write failed:", error.message);
    res.status(503).json({ error: "مش قادر أحفظ دلوقتي." });
  }
});

// استرجاع آخر نسخة قبل آخر حفظ.
router.post("/restore", requireAdmin, async (req, res) => {
  try {
    await ensureTable();
    const rows = await prisma.$queryRawUnsafe(
      `UPDATE "AppDoc"
         SET value = backup,
             backup = value,
             updated_at = now()
       WHERE key = $1 AND backup IS NOT NULL
       RETURNING value`,
      DOC_KEY,
    );
    if (!rows.length) {
      return res.status(404).json({ error: "مفيش نسخة قديمة تسترجعها." });
    }
    const value = rows[0].value || {};
    res.json({ ok: true, sessions: Array.isArray(value.sessions) ? value.sessions : [] });
  } catch (error) {
    console.error("sessions restore failed:", error.message);
    res.status(503).json({ error: "مش قادر أسترجع النسخة القديمة." });
  }
});

module.exports = router;
