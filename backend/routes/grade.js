const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const router = express.Router();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Same model the chat assistant uses.
const MODEL = "gemini-3.5-flash-lite";

const MAX_ANSWER = 4000;
const MAX_MODEL = 4000;
const MAX_PROMPT = 1000;
const MAX_POINTS = 12;
const MAX_POINT = 300;

// Per instance limiter. Serverless instances are short lived, so this caps
// abuse per warm instance rather than globally; it is enough to stop a loop
// from burning the Gemini quota.
const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();

  const entry = hits.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) {
    hits.set(ip, { start: now, count: 1 });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

const SYSTEM = `You grade one university linguistics essay answer for a study site.

You are given the question, the model answer, the key points a good answer must hit, and the student's answer.

Rules:
- Grade only against the model answer and the key points. Do not invent requirements.
- Accept correct wording that differs from the model answer, and accept a shorter answer if it still hits the core points.
- Mark the answer false when it misses a core point, contradicts the model answer, or states something wrong.
- Write in English, plainly, with no praise padding.
- "why" is one sentence on the main reason for the verdict.
- "feedback" is two to four sentences: what the answer got right or missed, and what to fix.
- Reply with JSON only: {"verdict": true or false, "why": "...", "feedback": "..."}`;

function cleanText(value, limit) {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function buildContents({ prompt, model, keyPoints, answer }) {
  const points = keyPoints.length
    ? keyPoints.map((point) => `- ${point}`).join("\n")
    : "- (none given, grade against the model answer)";

  return [
    {
      role: "user",
      parts: [
        {
          text: [
            `QUESTION:\n${prompt}`,
            `MODEL ANSWER:\n${model}`,
            `KEY POINTS:\n${points}`,
            `STUDENT ANSWER:\n${answer}`,
            "Grade the student answer now.",
          ].join("\n\n"),
        },
      ],
    },
  ];
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("grading attempt timed out")), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

function parseGrade(text) {
  const raw = String(text || "").trim();
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end <= start) return null;

  let parsed;
  try {
    parsed = JSON.parse(raw.slice(start, end + 1));
  } catch {
    return null;
  }

  if (typeof parsed.verdict !== "boolean") return null;

  const why = cleanText(parsed.why, 500);
  const feedback = cleanText(parsed.feedback, 1500);
  if (!why || !feedback) return null;

  return { verdict: parsed.verdict, why, feedback };
}

router.post("/essay", async (req, res) => {
  if (isRateLimited(req.ip || "unknown")) {
    return res.status(429).json({ error: "Too many checks in a minute." });
  }

  const prompt = cleanText(req.body?.prompt, MAX_PROMPT);
  const model = cleanText(req.body?.model, MAX_MODEL);
  const answer = cleanText(req.body?.answer, MAX_ANSWER);
  const keyPoints = Array.isArray(req.body?.keyPoints)
    ? req.body.keyPoints
        .slice(0, MAX_POINTS)
        .map((point) => cleanText(point, MAX_POINT))
        .filter(Boolean)
    : [];

  if (!prompt || !model) {
    return res.status(400).json({ error: "prompt and model are required" });
  }

  if (answer.length < 10) {
    return res.status(400).json({ error: "answer is too short to grade" });
  }

  const contents = buildContents({ prompt, model, keyPoints, answer });

  // The model occasionally drops a call or returns something that is not JSON.
  // One silent retry hides that from the student; a second failure is reported
  // plainly instead of surfacing a raw error.
  // Vercel ends the function at 30 seconds, so each attempt gets a hard cap:
  // a slow or stuck call is abandoned and retried instead of turning into a
  // platform timeout page.
  const attemptTimeoutMs = [14000, 12000];

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: MODEL,
          contents,
          config: {
            systemInstruction: SYSTEM,
            responseMimeType: "application/json",
          },
        }),
        attemptTimeoutMs[attempt - 1],
      );

      const grade = parseGrade(response.text);

      if (grade) {
        return res.json(grade);
      }

      console.error(
        `Unparseable grading reply (attempt ${attempt}):`,
        String(response.text).slice(0, 500),
      );
    } catch (e) {
      console.error(`Grading call failed (attempt ${attempt}):`, e);
    }

    if (attempt === 1) {
      await new Promise((resolve) => setTimeout(resolve, 400));
    }
  }

  res.status(503).json({ error: "The check did not go through. Try again in a moment." });
});

module.exports = router;
