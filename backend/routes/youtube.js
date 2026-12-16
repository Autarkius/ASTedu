const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const router = express.Router();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// نفس الموديل اللي بيستخدمه «اسألني عن المادة».
const MODEL = "gemini-3.5-flash-lite";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// حد أقصى للترانسكريبت اللي بنبعته للموديل، عشان الوقت والتكلفة.
const MAX_TRANSCRIPT_CHARS = 120000;
const CHUNK_CHARS = 22000;
const MAX_CHUNKS = 6;

// ---------------------------------------------------------------------------
// استخراج رقم الفيديو من اللينك
// ---------------------------------------------------------------------------

const YOUTUBE_HOSTS =
  /^(?:www\.|m\.|music\.)?(?:youtube\.com|youtu\.be|youtube-nocookie\.com)$/i;

const ID_IN_PATH =
  /(?:^|\/)(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)([A-Za-z0-9_-]{11})/;

/**
 * بيرجع رقم الفيديو، أو null لو اللينك مش لينك يوتيوب.
 * بيقبل كذلك رقم الفيديو لوحده.
 */
function parseVideoId(input) {
  const raw = String(input ?? "").trim();
  if (!raw) return null;

  if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;

  let url;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }

  if (!YOUTUBE_HOSTS.test(url.hostname)) return null;

  if (url.hostname.toLowerCase().endsWith("youtu.be")) {
    const id = url.pathname.split("/").filter(Boolean)[0];
    return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? id : null;
  }

  const v = url.searchParams.get("v");
  if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;

  const match = `${url.pathname}${url.search}`.match(ID_IN_PATH);
  return match ? match[1] : null;
}

// ---------------------------------------------------------------------------
// أدوات قراءة ردود يوتيوب
// ---------------------------------------------------------------------------

function withTimeout(ms) {
  return AbortSignal.timeout(ms);
}

/** بيقص أول كائن JSON متوازن بعد marker من نص HTML. */
function sliceJsonObject(html, marker) {
  const at = html.indexOf(marker);
  if (at < 0) return null;

  const start = html.indexOf("{", at);
  if (start < 0) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = start; i < html.length; i += 1) {
    const char = html[i];

    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }

    if (char === '"') inString = true;
    else if (char === "{") depth += 1;
    else if (char === "}") {
      depth -= 1;
      if (depth === 0) {
        try {
          return JSON.parse(html.slice(start, i + 1));
        } catch {
          return null;
        }
      }
    }
  }

  return null;
}

function readMeta(playerResponse) {
  const details = playerResponse?.videoDetails || {};
  const micro = playerResponse?.microformat?.playerMicroformatRenderer || {};
  const seconds = Number(details.lengthSeconds || 0);

  return {
    title: String(details.title || micro.title?.simpleText || "").slice(0, 200),
    channel: String(
      details.author || micro.ownerChannelName || micro.author || "",
    ).slice(0, 120),
    durationSeconds: Number.isFinite(seconds) ? seconds : 0,
  };
}

/** بيرتب المسارات: يدوي قبل تلقائي، وعربي/إنجليزي قبل غيرهما. */
function pickTrack(tracks) {
  const score = (track) => {
    const language = String(track.languageCode || "").toLowerCase();
    const manual = track.kind === "asr" ? 1 : 0;
    const languageRank = language.startsWith("ar")
      ? 0
      : language.startsWith("en")
        ? 1
        : 2;
    return manual * 10 + languageRank;
  };

  return [...tracks].sort((a, b) => score(a) - score(b))[0] || null;
}

function decodeEntities(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function cleanText(text) {
  return String(text || "")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\([^)]{0,30}\)/g, (match) =>
      /music|applause|laughter|موسيقى|تصفيق/i.test(match) ? " " : match,
    )
    .replace(/\s+/g, " ")
    .trim();
}

/** بيحوّل رد الترجمة (json3 أو XML) لسطور نص. */
function readCaptionBody(body, contentType) {
  const segments = [];

  if (/json/i.test(contentType) || body.trimStart().startsWith("{")) {
    let data;
    try {
      data = JSON.parse(body);
    } catch {
      data = null;
    }

    for (const event of data?.events || []) {
      const text = cleanText(
        (event.segs || []).map((seg) => seg.utf8 || "").join(""),
      );
      if (text) segments.push({ start: (event.tStartMs || 0) / 1000, text });
    }
  }

  if (segments.length === 0) {
    const pattern = /<text[^>]*start="([\d.]+)"[^>]*>([\s\S]*?)<\/text>/g;
    let match;
    while ((match = pattern.exec(body)) !== null) {
      const text = cleanText(decodeEntities(match[2].replace(/<[^>]*>/g, "")));
      if (text) segments.push({ start: Number(match[1]) || 0, text });
    }
  }

  return segments;
}

// ---------------------------------------------------------------------------
// مصادر الترانسكريبت
// ---------------------------------------------------------------------------

/** ١) صفحة المشاهدة: فيها ytInitialPlayerResponse بالترجمات. */
async function viaWatchPage(videoId) {
  const response = await fetch(
    `https://www.youtube.com/watch?v=${videoId}&hl=en&gl=US`,
    {
      headers: {
        "User-Agent": UA,
        "Accept-Language": "en-US,en;q=0.9",
        Accept: "text/html,application/xhtml+xml",
        Cookie: "CONSENT=YES+cb; SOCS=CAI",
      },
      signal: withTimeout(12000),
      redirect: "follow",
    },
  );

  const html = await response.text();

  if (!response.ok || html.length < 20000) {
    throw new Error(`watch page unusable (${response.status}, ${html.length}b)`);
  }

  const playerResponse = sliceJsonObject(html, "ytInitialPlayerResponse");

  if (!playerResponse) {
    throw new Error("player response not found in watch page");
  }

  const status = playerResponse?.playabilityStatus?.status;
  if (status && status !== "OK") {
    const reason = playerResponse?.playabilityStatus?.reason || status;
    throw new Error(`player status ${status}: ${reason}`);
  }

  return {
    meta: readMeta(playerResponse),
    tracks:
      playerResponse?.captions?.playerCaptionsTracklistRenderer
        ?.captionTracks || [],
  };
}

/** ٢) نفس البيانات من واجهة المشغل الداخلية. */
async function viaInnertube(videoId) {
  const response = await fetch(
    "https://www.youtube.com/youtubei/v1/player?prettyPrint=false",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": UA,
        Origin: "https://www.youtube.com",
        "X-Youtube-Client-Name": "1",
        "X-Youtube-Client-Version": "2.20240726.00.00",
      },
      body: JSON.stringify({
        context: {
          client: {
            clientName: "WEB",
            clientVersion: "2.20240726.00.00",
            hl: "en",
            gl: "US",
          },
        },
        videoId,
        contentCheckOk: true,
        racyCheckOk: true,
      }),
      signal: withTimeout(12000),
    },
  );

  if (!response.ok) {
    throw new Error(`innertube ${response.status}`);
  }

  const data = await response.json();
  const status = data?.playabilityStatus?.status;

  if (status && status !== "OK") {
    throw new Error(
      `player status ${status}: ${data?.playabilityStatus?.reason || ""}`,
    );
  }

  return {
    meta: readMeta(data),
    tracks:
      data?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [],
  };
}

/** عنوان القناة من oEmbed، بيفضل شغال لما المشغل نفسه محجوب. */
async function viaOembed(videoId) {
  const response = await fetch(
    `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`,
    { headers: { "User-Agent": UA }, signal: withTimeout(8000) },
  );

  if (!response.ok) throw new Error(`oembed ${response.status}`);

  const data = await response.json();
  return {
    title: String(data.title || "").slice(0, 200),
    channel: String(data.author_name || "").slice(0, 120),
    durationSeconds: 0,
  };
}

async function fetchTranscript(baseUrl) {
  const url = new URL(baseUrl);
  url.searchParams.set("fmt", "json3");

  const response = await fetch(url.toString(), {
    headers: { "User-Agent": UA, "Accept-Language": "en-US,en;q=0.9" },
    signal: withTimeout(15000),
  });

  if (!response.ok) throw new Error(`captions ${response.status}`);

  const body = await response.text();
  const segments = readCaptionBody(body, response.headers.get("content-type") || "");

  if (segments.length === 0) {
    // بعض المسارات بترفض json3 وبترجع XML، فبنجرب من غير fmt.
    const plain = new URL(baseUrl);
    const retry = await fetch(plain.toString(), {
      headers: { "User-Agent": UA },
      signal: withTimeout(15000),
    });
    if (retry.ok) {
      return readCaptionBody(await retry.text(), "xml");
    }
  }

  return segments;
}

/**
 * بيجيب بيانات الفيديو والترانسكريبت بتاعه.
 * بيرجع { meta, segments, via } — segments فاضية لو مفيش ترجمة.
 */
async function loadTranscript(videoId) {
  const errors = [];

  for (const [name, loader] of [
    ["watch", viaWatchPage],
    ["innertube", viaInnertube],
  ]) {
    try {
      const { meta, tracks } = await loader(videoId);
      const track = pickTrack(tracks);

      if (!track?.baseUrl) {
        return { meta, segments: [], via: name, reason: "no-captions" };
      }

      const segments = await fetchTranscript(track.baseUrl);

      return {
        meta,
        segments,
        via: `${name}/${track.languageCode || "?"}${
          track.kind === "asr" ? "/auto" : ""
        }`,
        reason: segments.length === 0 ? "no-captions" : "",
      };
    } catch (error) {
      errors.push(`${name}: ${error.message}`);
    }
  }

  let meta = { title: "", channel: "", durationSeconds: 0 };
  try {
    meta = await viaOembed(videoId);
  } catch (error) {
    errors.push(`oembed: ${error.message}`);
  }

  console.warn("youtube transcript unavailable:", errors.join(" | "));
  return { meta, segments: [], via: "none", reason: "unavailable", errors };
}

// ---------------------------------------------------------------------------
// التلخيص
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `أنت مساعد دراسي في موقع «عم فوزي القط»، بتحوّل محتوى فيديو تعليمي لشرح دراسي بالعربي الطالب يقدر يعتمد عليه في المذاكرة لوحده.

قواعد صارمة:
- اعتمد على محتوى الفيديو بس. ممنوع تأليف معلومة أو مثال أو رقم مش موجود فيه.
- لو حاجة مش واضحة أو الفيديو سطّحها، قولها بصراحة في مكانها، ومتكملهاش من عندك.
- غطّي الفيديو من أوله لآخره، مش أوله بس: كل جزء منه لازم يظهر في الشرح.
- العمق قبل الطول: كل نقطة تشرح الفكرة وسببها أو دليلها، مش جملة عنوان.
- الشرح لطالب مش متخصص: عرّف المصطلح أول ما ييجي، وبعده استخدمه.
- عربي فصيح مبسّط وواضح، من غير حشو ولا مقدمات ولا خاتمة.
- المصطلح الأجنبي سايبه زي ما هو بين قوسين لو محتاجه.
- بيرد بـ JSON بس، على حسب المخطط المطلوب.`;

const OUTPUT_SCHEMA = {
  type: "OBJECT",
  properties: {
    overview: {
      type: "STRING",
      description:
        "مقدمة دراسية من ٦ إلى ١٠ جمل: الفيديو بيعالج إيه، وبيوصل لإيه، وإزاي بيتطور من أوله لآخره، ومع تنبيه صريح لو فيه جزء سطّحه.",
    },
    keyPoints: {
      type: "ARRAY",
      items: { type: "STRING" },
      description:
        "من ١٠ إلى ١٦ نقطة بالترتيب اللي جت في الفيديو، تغطي الفيديو كله. كل نقطة من ٢ إلى ٤ جمل: الفكرة، وسببها أو دليلها من الفيديو، وربطها باللي قبلها.",
    },
    definitions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          term: { type: "STRING" },
          meaning: { type: "STRING" },
        },
        required: ["term", "meaning"],
      },
      description:
        "كل مصطلح أو مفهوم بيستخدمه الفيديو، ومعناه في ٢ إلى ٣ جمل: تعريفه ووظيفته في الفيديو.",
    },
    examples: {
      type: "ARRAY",
      items: { type: "STRING" },
      description:
        "كل مثال أو حالة أو تطبيق عددي بيذكره الفيديو، من غير ما تسيب ولا واحد، وبأرقامه وتفاصيله زي ما اتقالت بالظبط. فاضية لو مفيش أمثلة صريحة.",
    },
    questions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          q: { type: "STRING" },
          a: { type: "STRING" },
        },
        required: ["q", "a"],
      },
      description:
        "من ٦ إلى ١٠ أسئلة مراجعة تغطي الفيديو من أوله لآخره، وكل إجابة من ٢ إلى ٤ جمل كاملة مش سطر واحد.",
    },
  },
  required: ["overview", "keyPoints", "definitions", "examples", "questions"],
};

const NOTES_PROMPT = `دي جزء من ترانسكريبت فيديو تعليمي. استخرج منه ملاحظات مفصلة بالعربي، مرتبة زي ما جت في الجزء ده:
- كل فكرة أو مفهوم بيتقال، وشرحه وسببه
- التعريفات والمصطلحات زي ما عرّفها الفيديو
- كل مثال أو حالة أو تطبيق عددي بيذكره، بالتفاصيل والأرقام زي ما اتقالت بالظبط
- كل رقم أو نسبة أو قانون بيذكره، ومعناه، من غير تقريب ولا تحويل
- أي مقارنة أو خطأ شائع أو تنبيه
- أي حاجة الفيديو عدّاها بسرعة أو سطّحها
اكتب ملاحظات كاملة تفهم منها الجزء من غير ما ترجع للترانسكريبت، من غير مقدمة ولا خاتمة ولا تلخيص مخل.`;

function describeVideo(meta) {
  const bits = [];
  if (meta.title) bits.push(`العنوان: ${meta.title}`);
  if (meta.channel) bits.push(`القناة: ${meta.channel}`);
  if (meta.durationSeconds) {
    const minutes = Math.round(meta.durationSeconds / 60);
    bits.push(`المدة: ${minutes} دقيقة`);
  }
  return bits.join(" · ");
}

function finalPrompt(meta, content, { chunked }) {
  const header = describeVideo(meta);

  return `${header}

${chunked ? "دي ملاحظات مفصلة مستخرجة من الفيديو، مرتبة على أجزائه من الأول للآخر" : "ده ترانسكريبت الفيديو كامل من أوله لآخره"}:

"""
${content}
"""

اكتب منها شرح دراسي بالعربي الطالب يقدر يذاكر منه لوحده، حسب المخطط:
- overview: من ٦ لـ ١٠ جمل: الفيديو بيعالج إيه، وبيوصل لإيه، وإزاي بيتطور من أوله لآخره، وقول بصراحة لو فيه جزء اتسطّح.
- keyPoints: من ١٠ لـ ١٦ نقطة بالترتيب اللي جت في الفيديو، وكل نقطة ٢-٤ جمل فيها الفكرة وسببها أو دليلها. لازم تغطي الفيديو كله، مش أوله بس.
- definitions: كل مصطلح أو مفهوم بيستخدمه الفيديو، ومعناه ٢-٣ جمل: تعريفه ووظيفته في الفيديو.
- examples: اجمع كل مثال أو حالة أو تطبيق عددي من كل أجزاء الفيديو، ومتسيبش ولا واحد، واكتب الأرقام زي ما اتقالت بالظبط (لو رقم مش واضح في المحتوى اكتب «مش واضح في الفيديو» بدل ما تخمّنه). فاضية بس لو مفيش أمثلة خالص.
- questions: من ٦ لـ ١٠ أسئلة مراجعة تغطي الفيديو كله، وكل إجابة ٢-٤ جمل كاملة مش سطر واحد.
- ممنوع حشو أو كلام عام أو معلومة مش في المحتوى.
- أي مصطلح ذكره الفيديو لازم ييجي في التعريفات، حتى لو اتقال مرة واحدة.
- قبل ما ترد، راجع إن كل جزء من المحتوى ظاهر في الشرح، وإن مفيش نقطة مكررة.`;
}

function buildChunks(segments) {
  const chunks = [];
  let current = [];
  let size = 0;

  for (const segment of segments) {
    if (size + segment.text.length > CHUNK_CHARS && current.length > 0) {
      chunks.push(current.join(" "));
      current = [];
      size = 0;
    }
    current.push(segment.text);
    size += segment.text.length + 1;
  }

  if (current.length > 0) chunks.push(current.join(" "));

  return chunks.slice(0, MAX_CHUNKS);
}

async function generateJson(parts) {
  const response = await ai.models.generateContent({
    model: MODEL,
    contents: [{ role: "user", parts }],
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: OUTPUT_SCHEMA,
      maxOutputTokens: 16384,
      temperature: 0.25,
    },
  });

  const text = String(response.text || "").trim();
  const cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```\s*$/, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("model did not return JSON");
  }
}

async function generateText(prompt) {
  const response = await ai.models.generateContent({
    model: MODEL,
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: { systemInstruction: SYSTEM_PROMPT, temperature: 0.3 },
  });

  return String(response.text || "").trim();
}

function normalizeStudy(study) {
  const list = (value) =>
    Array.isArray(value)
      ? value.map((item) => String(item || "").trim()).filter(Boolean)
      : [];

  const pairs = (value, first, second) =>
    (Array.isArray(value) ? value : [])
      .map((item) => ({
        [first]: String(item?.[first] || "").trim(),
        [second]: String(item?.[second] || "").trim(),
      }))
      .filter((item) => item[first] && item[second]);

  return {
    overview: String(study?.overview || "").trim(),
    keyPoints: list(study?.keyPoints).slice(0, 18),
    definitions: pairs(study?.definitions, "term", "meaning").slice(0, 16),
    examples: list(study?.examples).slice(0, 12),
    questions: pairs(study?.questions, "q", "a").slice(0, 12),
  };
}

/** شرح من الترانسكريبت، مع تقسيم الفيديوهات الطويلة. */
async function studyFromTranscript(meta, segments) {
  let text = segments.map((segment) => segment.text).join(" ");
  let chunked = false;

  if (text.length > MAX_TRANSCRIPT_CHARS) {
    text = text.slice(0, MAX_TRANSCRIPT_CHARS);
  }

  if (text.length > CHUNK_CHARS * 1.6) {
    chunked = true;
    const chunks = buildChunks(segments);
    const notes = await Promise.all(
      chunks.map(async (chunk, index) => {
        const summary = await generateText(
          `${NOTES_PROMPT}\n\n(الجزء ${index + 1} من ${chunks.length})\n\n"""${chunk}"""`,
        );
        return `الجزء ${index + 1}:\n${summary}`;
      }),
    );
    text = notes.join("\n\n");
  }

  const study = await generateJson([
    { text: finalPrompt(meta, text, { chunked }) },
  ]);

  return normalizeStudy(study);
}

/** الشرح من الفيديو نفسه، لما الترانسكريبت ميتحصلش عليه. */
async function studyFromVideo(videoId, meta) {
  const prompt = `${describeVideo(meta)}

اتفرج على الفيديو ده كله من أوله لآخره واكتب منه شرح دراسي بالعربي الطالب يقدر يذاكر منه لوحده، حسب المخطط:
- overview: من ٦ لـ ١٠ جمل: الفيديو بيعالج إيه، وبيوصل لإيه، وإزاي بيتطور من أوله لآخره.
- keyPoints: من ١٠ لـ ١٦ نقطة بالترتيب، وكل نقطة ٢-٤ جمل فيها الفكرة وسببها أو دليلها، وتغطي الفيديو كله.
- definitions: كل مصطلح أو مفهوم بيستخدمه الفيديو، ومعناه ٢-٣ جمل.
- examples: كل مثال أو تطبيق عددي بيذكره الفيديو، بأرقامه زي ما اتقالت.
- questions: من ٦ لـ ١٠ أسئلة مراجعة، وكل إجابة ٢-٤ جمل كاملة.
- أي مصطلح ذكره الفيديو لازم ييجي في التعريفات، حتى لو اتقال مرة واحدة.

لو الفيديو مش متاح أو مقدرتش تشوفه، متألفش أي محتوى.`;

  const study = await generateJson([
    {
      fileData: {
        fileUri: `https://www.youtube.com/watch?v=${videoId}`,
        mimeType: "video/*",
      },
    },
    { text: prompt },
  ]);

  return normalizeStudy(study);
}

// ---------------------------------------------------------------------------
// كاش بسيط في الذاكرة، عشان نفس الفيديو ما يتلخصش مرتين ورا بعض.
// ---------------------------------------------------------------------------

const cache = new Map();
const CACHE_TTL_MS = 60 * 60 * 1000;
const CACHE_MAX = 40;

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
  if (cache.size >= CACHE_MAX) {
    cache.delete(cache.keys().next().value);
  }
  cache.set(key, { at: Date.now(), value });
}

// ---------------------------------------------------------------------------
// حد بسيط للطلبات، عشان مفتاح الموديل ما يتستهلكش من طلبات متكررة.
// الكاش في ذاكرة كل نسخة من السيرفر، فده حاجز مش عدّاد دقيق.
// ---------------------------------------------------------------------------

const QUOTA_WINDOW_MS = 60 * 60 * 1000;
const QUOTA_PER_HOUR = 12;
const QUOTA_PER_DAY = 250;

const quotaByIp = new Map();
let dailyQuota = { day: "", count: 0 };

function takeQuota(req) {
  const today = new Date().toISOString().slice(0, 10);

  if (dailyQuota.day !== today) {
    dailyQuota = { day: today, count: 0 };
  }

  if (dailyQuota.count >= QUOTA_PER_DAY) {
    return "الموقع وصل لحد الفيديوهات النهاردة، جرب تاني بكره.";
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

// ---------------------------------------------------------------------------
// المسار
// ---------------------------------------------------------------------------

router.post("/", async (req, res) => {
  const started = Date.now();
  const videoId = parseVideoId(req.body?.url);

  if (!videoId) {
    return res.status(400).json({
      error: "اللينك لازم يكون لينك فيديو من يوتيوب.",
    });
  }

  const cached = readCache(videoId);
  if (cached) {
    return res.json({ ...cached, cached: true });
  }

  // الحد بيتحسب على الفيديوهات الجديدة بس، عشان إعادة فتح نفس الفيديو مجانية.
  const limit = takeQuota(req);
  if (limit) {
    return res.status(429).json({ error: limit });
  }

  const { meta, segments, via, reason, errors } =
    await loadTranscript(videoId);

  try {
    let study;
    let source;

    if (segments.length > 0) {
      study = await studyFromTranscript(meta, segments);
      source = "captions";
    } else {
      try {
        study = await studyFromVideo(videoId, meta);
        source = "video";
      } catch (error) {
        console.warn("youtube video fallback failed:", error?.message);
        return res.status(422).json({
          error:
            "مقدرناش نقرا محتوى الفيديو ده، فمش هينفع نلخصه من غير ما نألف كلام. جرب فيديو تاني، أو تأكد إنه عام ومتاح.",
          reason: reason || "unavailable",
        });
      }
    }

    if (!study.overview && study.keyPoints.length === 0) {
      return res.status(422).json({
        error: "مطلعناش من الفيديو محتوى كفاية نلخصه. جرب فيديو تاني.",
        reason: "empty",
      });
    }

    const payload = {
      videoId,
      title: meta.title,
      channel: meta.channel,
      durationSeconds: meta.durationSeconds,
      source,
      study,
    };

    writeCache(videoId, payload);

    console.log(
      `youtube summary ok video=${videoId} via=${via} source=${source} chars=${
        segments.reduce((total, segment) => total + segment.text.length, 0)
      } ms=${Date.now() - started}`,
    );

    res.json(payload);
  } catch (error) {
    console.error("youtube summary failed:", error?.message, errors || "");
    const busy = error?.status === 429;
    res.status(busy ? 429 : 500).json({
      error: busy
        ? "الخدمة مشغولة دلوقتي، جرب تاني بعد شوية."
        : "حصلت مشكلة وإحنا بنلخص الفيديو، جرب تاني.",
    });
  }
});

module.exports = router;
module.exports.parseVideoId = parseVideoId;
