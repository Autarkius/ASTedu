// تلخيص ملف بيرفعه الطالب: PDF، Word (docx)، PowerPoint (pptx)، أو نص.
// نفس شرح «لخّص فيديو» بالظبط (نفس البرومبت ونفس المخطط)، بس المدخل ملف بدل لينك.

const crypto = require("node:crypto");
const express = require("express");
const {
  MAX_BYTES,
  detectFormat,
  looksLike,
  extractText,
} = require("../libs/extract");
const {
  NOTES_PROMPT,
  QUIZ_BRIEF,
  MAX_TEXT_CHARS,
  CHUNK_CHARS,
  MAX_CHUNKS,
  generateJson,
  generateText,
  normalizeStudy,
} = require("../libs/study");

const router = express.Router();

// نفس نظام الحد بتاع الفيديوهات: كاش في ذاكرة النسخة + حد لكل IP.
const CACHE_TTL_MS = 60 * 60 * 1000;
const CACHE_MAX = 40;
const cache = new Map();

const QUOTA_WINDOW_MS = 60 * 60 * 1000;
const QUOTA_PER_HOUR = 12;
const QUOTA_PER_DAY = 250;
const quotaByIp = new Map();
let dailyQuota = { day: "", count: 0 };

function readCache(key) {
  const hit = cache.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > CACHE_TTL_MS) {
    cache.delete(key);
    return null;
  }
  return hit.value;
}

function writeCache(key, value) {
  if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value);
  cache.set(key, { at: Date.now(), value });
}

function takeQuota(req) {
  const today = new Date().toISOString().slice(0, 10);
  if (dailyQuota.day !== today) dailyQuota = { day: today, count: 0 };

  if (dailyQuota.count >= QUOTA_PER_DAY) {
    return "الموقع وصل لحد الملفات النهاردة، جرب تاني بكره.";
  }

  const ip =
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.ip ||
    "unknown";
  const now = Date.now();
  const record = quotaByIp.get(ip);

  if (!record || now - record.start > QUOTA_WINDOW_MS) {
    quotaByIp.set(ip, { start: now, count: 1 });
  } else if (record.count >= QUOTA_PER_HOUR) {
    return "وصلت لحد الطلبات في الساعة. جرب تاني بعد شوية.";
  } else {
    record.count += 1;
  }

  dailyQuota.count += 1;
  return "";
}

function describeFile(fileName, label, extra) {
  const bits = [`الملف: ${fileName}`, `النوع: ${label}`];
  if (extra) bits.push(extra);
  return bits.join(" · ");
}

function finalPrompt(header, { label, content }) {
  return `${header}

${label}:

"""
${content}
"""

اكتب منه شرح دراسي شامل بالعربي الطالب يقدر يذاكر منه لوحده، حسب المخطط:
- title: عنوان قصير من ٣ لـ ٨ كلمات بيقول موضوع المحتوى، مش اسم الملف.
- overview: من ٨ لـ ١٢ جمل: الملف بيعالج إيه، وبيوصل لإيه، وإزاي بيتطور من أوله لآخره، وقول بصراحة لو فيه جزء اتسطّح.
- keyPoints: من ١٤ لـ ٢٠ نقطة بالترتيب اللي جت في الملف، وكل نقطة ٢-٤ جمل فيها الفكرة وسببها أو دليلها. لازم تغطي الملف كله، مش أوله بس.
- definitions: كل مصطلح أو مفهوم بيستخدمه الملف، ومعناه ٢-٤ جمل: تعريفه ووظيفته في الملف.
- examples: اجمع كل مثال أو حالة أو تطبيق عددي من كل أجزاء الملف، ومتسيبش ولا واحد، واكتب الأرقام زي ما اتقالت بالظبط (لو رقم مش واضح في المحتوى اكتب «مش واضح في الملف» بدل ما تخمّنه). فاضية بس لو مفيش أمثلة خالص.
${QUIZ_BRIEF}
- ممنوع حشو أو كلام عام أو معلومة مش في المحتوى.
- أي مصطلح ذكره الملف لازم ييجي في التعريفات، حتى لو اتقال مرة واحدة.
- قبل ما ترد، راجع إن كل جزء من المحتوى ظاهر في الشرح، وإن مفيش نقطة مكررة.`;
}

function buildChunks(text) {
  const chunks = [];
  let current = "";

  for (const paragraph of text.split(/\n{2,}/)) {
    if (current.length + paragraph.length > CHUNK_CHARS && current) {
      chunks.push(current);
      current = "";
    }
    current += (current ? "\n\n" : "") + paragraph;
  }
  if (current) chunks.push(current);

  return chunks.slice(0, MAX_CHUNKS);
}

/** الشرح من نص مستخرج (docx/pptx/txt)، مع تقسيم الملفات الطويلة. */
async function studyFromText(header, text, engine) {
  let content = text.slice(0, MAX_TEXT_CHARS);
  let chunked = false;

  // التقسيم بيضاعف الوقت، فبنقسّم الملفات الطويلة جدًا بس.
  if (content.length > 90000) {
    chunked = true;
    const chunks = buildChunks(content);
    const notes = await Promise.all(
      chunks.map(async (chunk, index) => {
        const summary = await generateText(
          `${NOTES_PROMPT}\n\n(الجزء ${index + 1} من ${chunks.length})\n\n"""${chunk}"""`,
        );
        return `الجزء ${index + 1}:\n${summary}`;
      }),
    );
    content = notes.join("\n\n");
  }

  const study = await generateJson(
    [
      {
        text: finalPrompt(header, {
          label: chunked
            ? "دي ملاحظات مفصلة مستخرجة من الملف، مرتبة على أجزائه من الأول للآخر"
            : "ده محتوى الملف كامل من أوله لآخره",
          content,
        }),
      },
    ],
    { engine },
  );

  return normalizeStudy(study);
}

/** الشرح من ملف PDF: بنبعته للموديل زي ما هو، بيقرا صفحاته بنفسه. */
async function studyFromPdf(header, buffer) {
  const study = await generateJson([
    {
      inlineData: {
        mimeType: "application/pdf",
        data: buffer.toString("base64"),
      },
    },
    {
      text: finalPrompt(header, {
        label: "الملف مرفق فوق كصفحات، اقراه كله من أوله لآخره",
        content: "(صفحات الـ PDF مرفقة مع الرسالة)",
      }),
    },
  ]);

  return normalizeStudy(study);
}

// ---------------------------------------------------------------------------
// المسار
// ---------------------------------------------------------------------------

// الملف بيوصل زي ما هو (بايتات خام)، مش JSON ولا multipart، عشان مفيش مكتبة
// زيادة ومفيش تضخيم للبيانات. اسم الملف في query.
const rawBody = express.raw({ type: () => true, limit: MAX_BYTES });

router.post("/", rawBody, async (req, res) => {
  const started = Date.now();

  const fileName =
    String(req.query.name || "")
      .replace(/[\\/]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 120) || "ملف";

  const buffer = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);

  if (buffer.length === 0) {
    return res.status(400).json({ error: "مفيش ملف وصل. اختار ملف وجرب تاني." });
  }

  if (buffer.length > MAX_BYTES) {
    return res.status(413).json({
      error: "الملف أكبر من ٤ ميجا. صغّره وجرب تاني.",
    });
  }

  const format = detectFormat(fileName, req.headers["content-type"]);

  if (!format) {
    return res.status(415).json({
      error:
        "الصيغة دي مش مدعومة. المدعوم: PDF، Word (docx)، PowerPoint (pptx)، وملفات نصية (txt, md).",
    });
  }

  if (format.legacy) {
    return res.status(415).json({
      error: `صيغة ${format.label} القديمة مش مدعومة. افتح الملف واحفظه PDF أو docx/pptx وجرب تاني.`,
    });
  }

  if (!looksLike(format.kind, buffer)) {
    return res.status(415).json({
      error:
        "الملف مش باين إنه بالصيغة اللي اسمه بيقولها. اتأكد من الملف وجرب تاني.",
    });
  }

  const digest = crypto.createHash("sha256").update(buffer).digest("hex");
  const cacheKey = `${format.kind}:${digest}`;
  const cached = readCache(cacheKey);
  if (cached) return res.json({ ...cached, cached: true });

  const limit = takeQuota(req);
  if (limit) return res.status(429).json({ error: limit });

  try {
    let study;
    let slides = 0;
    let chars = 0;

    if (format.kind === "pdf") {
      study = await studyFromPdf(describeFile(fileName, format.label, ""), buffer);
    } else {
      const extracted = extractText(format.kind, buffer);
      const text = String(extracted.text || "").trim();
      slides = extracted.slides || 0;
      chars = text.length;

      if (text.length < 120) {
        return res.status(422).json({
          error:
            format.kind === "text"
              ? "الملف فاضي أو مش فيه كلام كفاية نلخصه."
              : "الملف ده صور أو رسومات بس، مفيهوش نص نقراه. حوّله PDF وجرب تاني.",
          reason: "empty",
        });
      }

      study = await studyFromText(
        describeFile(fileName, format.label, slides ? `${slides} شريحة` : ""),
        text,
        req.query.engine === "openrouter" ? "openrouter" : "",
      );
    }

    if (!study.overview && study.keyPoints.length === 0) {
      return res.status(422).json({
        error: "مطلعناش من الملف محتوى كفاية نلخصه. جرب ملف تاني.",
        reason: "empty",
      });
    }

    const payload = {
      fileName,
      kind: format.kind,
      label: format.label,
      slides,
      chars,
      source: "file",
      study,
    };

    writeCache(cacheKey, payload);

    console.log(
      `file summary ok kind=${format.kind} bytes=${buffer.length} chars=${chars} ms=${
        Date.now() - started
      }`,
    );

    res.json(payload);
  } catch (error) {
    console.error("file summary failed:", error?.message);
    const code = error?.status ?? error?.code ?? error?.error?.code;
    const busy =
      code === 429 ||
      code === 503 ||
      /429|503|RESOURCE_EXHAUSTED|UNAVAILABLE|overloaded/i.test(
        String(error?.message || ""),
      );
    const message = String(error?.message || "");

    if (/مقروء|Word|PowerPoint/.test(message)) {
      return res.status(422).json({ error: message, reason: "unreadable" });
    }

    res.status(busy ? 429 : 500).json({
      error: busy
        ? "الخدمة مشغولة دلوقتي، جرب تاني بعد شوية."
        : "حصلت مشكلة وإحنا بنلخص الملف، جرب تاني.",
    });
  }
});

module.exports = router;
