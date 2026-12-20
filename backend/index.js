// Load .env for local development. On Vercel the platform injects env vars
// directly and there is no .env file, so this is a no-op there. dotenv never
// overwrites variables that are already set.
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const subjects = require("./routes/subjects");
const chat = require("./routes/chat");
const grade = require("./routes/grade");
const youtube = require("./routes/youtube");
const fileSummary = require("./routes/file-summary");
const sessions = require("./routes/sessions");
const summaries = require("./routes/summaries");
const prisma = require("./libs/prisma");

const app = express();

// Required when running behind Vercel's proxy so Express sees the real
// client IP and the original protocol (needed for Secure cookies).
app.set("trust proxy", 1);

app.use(express.json({ limit: "1mb" }));

// ---------------------------------------------------------------------------
// CORS: hardcoded frontend origin + localhost for dev + anything extra from
// ALLOWED_ORIGINS (comma separated). Never "*" with credentials.
// Requests without an Origin header (curl, server-to-server) are not given
// CORS headers, which is correct: only browsers care.
// ---------------------------------------------------------------------------
// Trim whitespace and strip trailing slashes so "https://x.app/" matches "https://x.app".
const normalize = (s) => s.trim().replace(/\/+$/, "");

const allowedOrigins = [
  "https://as-tedu-jsxl.vercel.app",
  "https://unc-fawzy.vercel.app",
  "http://localhost:3000",
  ...(process.env.ALLOWED_ORIGINS || "").split(","),
]
  .map(normalize)
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // No Origin header (curl, server-to-server): no CORS headers needed.
      if (!origin) return callback(null, false);

      if (allowedOrigins.includes(normalize(origin))) {
        return callback(null, origin);
      }

      // Deny (never reflect), but log so it's visible in Vercel logs.
      console.warn(
        "CORS blocked origin:",
        origin,
        "| allowed:",
        allowedOrigins.join(", "),
      );
      return callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204,
  }),
);

// ---------------------------------------------------------------------------
// Health. Vercel rewrites all traffic to /api, and it is ambiguous whether the
// function then sees the original path or the destination path, so both are
// registered. Canonical path is /api/health.
// ---------------------------------------------------------------------------
function healthHandler(req, res) {
  res.status(200).json({
    status: "ok",
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
}

async function healthDbHandler(req, res) {
  const started = Date.now();
  try {
    await prisma.$queryRaw`SELECT 1`;
    res
      .status(200)
      .json({ status: "ok", db: "up", latencyMs: Date.now() - started });
  } catch (error) {
    console.error("health/db failed:", error.code || "", error.message);
    res.status(503).json({ status: "error", db: "down" });
  }
}

app.get(["/api/health", "/health"], healthHandler);

// أي مزوّد ذكاء اصطناعي متظبط على السيرفر: بوليانات بس، من غير أي مفاتيح.
app.get(["/api/health/ai", "/health/ai"], (req, res) => {
  res.status(200).json({
    gemini: Boolean(process.env.GEMINI_API_KEY),
    openrouter: Boolean(process.env.OPENROUTER_API_KEY),
    openrouterModel: process.env.OPENROUTER_MODEL || "z-ai/glm-5.3:free",
  });
});
app.get(["/api/health/db", "/health/db"], healthDbHandler);

// ---------------------------------------------------------------------------
// API: same reasoning as above: mounted at /subjects (original path) and
// /api/subjects (destination path).
// ---------------------------------------------------------------------------
app.use("/subjects", subjects);
app.use("/api/subjects", subjects);
app.use("/api/chat", chat);
app.use(["/api/grade", "/grade"], grade);
app.use("/api/youtube", youtube);
app.use("/api/file-summary", fileSummary);
app.use(["/api/sessions", "/sessions"], sessions);
app.use(["/api/summaries", "/summaries"], summaries);
// 404 (JSON, not HTML) for unknown routes.
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Central error handler: otherwise a rejected handler promise can leave a
// serverless function in an undefined state.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  if (res.headersSent) return;

  // ملف أكبر من الحد: بنرد برسالة عربية واضحة بدل 413 الإنجليزي.
  if (err?.type === "entity.too.large" || err?.status === 413) {
    return res.status(413).json({
      error: "الملف أكبر من ٤ ميجا. صغّره وجرب تاني.",
    });
  }

  res.status(500).json({ error: "Internal server error" });
});

// Local dev only: Vercel invokes the exported app directly and must never
// reach this branch.
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Express server with Prisma running on port ${PORT}`);
  });
}

module.exports = app;
