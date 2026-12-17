// بديل جاهز لما موديل جوجل يبقى مشغول: OpenRouter بموديل GLM المجاني.
// بيشتغل على النصوص بس (مفيش فيديو ولا PDF مصوّر)، فبيدخل في الصورة
// لما جيميناي يرفض الطلب بسبب الحد أو الزحمة، والملفات النصية (docx/pptx/txt).

const ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";

// الموديل المجاني اللي اتفقنا عليه. يمكن تغييره من غير نشر كود
// بمتغير OPENROUTER_MODEL.
const MODEL = process.env.OPENROUTER_MODEL || "z-ai/glm-5.3:free";

const TIMEOUT_MS = 240000;

function configured() {
  return Boolean(process.env.OPENROUTER_API_KEY);
}

function isBusy(error) {
  const code = error?.status ?? error?.code ?? error?.error?.code;
  if (code === 429 || code === 503 || code === 500) return true;
  return /429|503|RESOURCE_EXHAUSTED|UNAVAILABLE|overloaded|rate/i.test(
    String(error?.message || ""),
  );
}

/** بيحوّل رد الموديل لخطأ مفهوم لو الطلب فشل. */
function fail(status, body) {
  const message = String(body?.error?.message || body?.error || "").trim();
  const error = new Error(
    `openrouter ${status}${message ? `: ${message.slice(0, 160)}` : ""}`,
  );
  error.status = status;
  return error;
}

/**
 * طلب واحد للموديل. بيرجع النص.
 * json=true معناها إننا عايزين JSON بس.
 */
async function complete({ system, prompt, json = false, maxTokens = 12000, timeoutMs = TIMEOUT_MS }) {
  const key = process.env.OPENROUTER_API_KEY;

  if (!key) {
    const error = new Error("openrouter not configured");
    error.status = 503;
    throw error;
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://unc-fawzy.vercel.app",
      "X-Title": "Am Fawzy Cat",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt },
      ],
      temperature: json ? 0.25 : 0.3,
      // الموديل المجاني بيفكر الأول (reasoning) وده بيتحسب من نفس الحد،
      // فسايبين مساحة كفاية للتفكير وللرد مع بعض.
      max_tokens: maxTokens,
      ...(json ? { response_format: { type: "json_object" } } : {}),
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });

  const raw = await response.text();

  let body = null;
  try {
    body = JSON.parse(raw);
  } catch {
    body = null;
  }

  if (!response.ok) throw fail(response.status, body || { error: raw });

  const text = String(
    body?.choices?.[0]?.message?.content ?? body?.choices?.[0]?.text ?? "",
  ).trim();

  if (!text) {
    const error = new Error("openrouter returned nothing");
    error.status = 502;
    throw error;
  }

  return text;
}

module.exports = { configured, isBusy, complete, MODEL };
