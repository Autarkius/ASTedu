// الحتة المشتركة بين «لخّص فيديو» و«لخّص ملف»: نفس أسلوب الشرح، ونفس
// مخطط الرد، ونفس تنظيف الخرج، عشان الميزتين يفضلوا متطابقين.

const { GoogleGenAI } = require("@google/genai");
const openrouter = require("./openrouter");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// نفس الموديل اللي بيستخدمه «اسألني عن المادة».
const MODEL = "gemini-3.5-flash-lite";

const MAX_TEXT_CHARS = 120000;
const CHUNK_CHARS = 22000;
const MAX_CHUNKS = 6;

const SYSTEM_PROMPT = `أنت مساعد دراسي في موقع «عم فوزي القط»، بتحوّل محتوى تعليمي لشرح دراسي شامل بالعربي الطالب يقدر يعتمد عليه في المذاكرة لوحده من غير ما يرجع للمصدر.

قواعد صارمة:
- اعتمد على المحتوى اللي قدامك بس. ممنوع تأليف معلومة أو مثال أو رقم مش موجود فيه.
- لو حاجة ناقصة أو المصدر سطّحها، قولها بصراحة في مكانها، ومتكملهاش من عندك.
- غطّي المحتوى من أوله لآخره: كل جزء أو محاضرة أو شريحة لازم تظهر في الشرح. الشرح الشامل أهم من الاختصار.
- العمق قبل الطول: كل نقطة تشرح الفكرة وسببها أو دليلها، مش جملة عنوان.
- الشرح لطالب مش متخصص: عرّف المصطلح أول ما ييجي، وبعده استخدمه.
- عربي فصيح مبسّط وواضح، من غير حشو ولا مقدمات ولا خاتمة.
- المصطلح الأجنبي سايبه زي ما هو بين قوسين لو محتاجه.
- بيرد بـ JSON بس، على حسب المخطط المطلوب.`;

const OUTPUT_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: {
      type: "STRING",
      description:
        "عنوان قصير للمحتوى من ٣ لـ ٨ كلمات، بيقول الموضوع بصراحة (مثال: «العرض والطلب وتوازن السوق»)، مش اسم الملف ولا اسم الفيديو.",
    },
    overview: {
      type: "STRING",
      description:
        "مقدمة دراسية شاملة من ٨ إلى ١٢ جمل: المحتوى بيعالج إيه، وبيوصل لإيه، وإزاي بيتطور من أوله لآخره، وإيه اللي اتسطّح فيه بصراحة.",
    },
    keyPoints: {
      type: "ARRAY",
      items: { type: "STRING" },
      description:
        "من ١٤ إلى ٢٠ نقطة بالترتيب اللي جت في المحتوى، تغطي المحتوى كله من أوله لآخره. كل نقطة من ٢ إلى ٤ جمل: الفكرة، وسببها أو دليلها، وربطها باللي قبلها.",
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
        "كل مصطلح أو مفهوم بيستخدمه المحتوى، ومعناه في ٢ إلى ٤ جمل: تعريفه ووظيفته في المحتوى.",
    },
    examples: {
      type: "ARRAY",
      items: { type: "STRING" },
      description:
        "كل مثال أو حالة أو تطبيق عددي بيذكره المحتوى، من غير ما تسيب ولا واحد، وبأرقامه وتفاصيله زي ما اتقالت بالظبط. فاضية لو مفيش أمثلة صريحة.",
    },
    quiz: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          type: {
            type: "STRING",
            enum: ["mcq", "tf", "short"],
            description:
              "mcq اختيار من متعدد، tf صح أو خطأ، short سؤال مقالي قصير.",
          },
          q: { type: "STRING", description: "نص السؤال." },
          options: {
            type: "ARRAY",
            items: { type: "STRING" },
            description:
              "أربع اختيارات لو النوع mcq، و«صح» و«خطأ» لو النوع tf، وفاضية لو short.",
          },
          answer: {
            type: "STRING",
            description:
              "لو mcq: نص الاختيار الصحيح زي ما هو في options بالظبط. لو tf: «صح» أو «خطأ». لو short: إجابة نموذجية من ٢ إلى ٤ جمل.",
          },
        },
        required: ["type", "q", "answer"],
      },
      description:
        "١٠ أسئلة اختبار على المحتوى تحت الشرح مباشرة، بنفس أشكال الامتحانات اللي الطلبة بيقابلوها: ٤ أسئلة اختيار من متعدد (٤ اختيارات لكل سؤال، واختيار واحد صح)، ٣ أسئلة صح أو خطأ، و٣ أسئلة مقالية قصيرة بإجابة نموذجية. الأسئلة تغطي المحتوى كله مش أوله بس، وكل سؤال لازم يتحل من المحتوى نفسه.",
    },
  },
  required: ["title", "overview", "keyPoints", "definitions", "examples", "quiz"],
};

const NOTES_PROMPT = `دي جزء من محتوى تعليمي. استخرج منه ملاحظات مفصلة بالعربي، مرتبة زي ما جت في الجزء ده:
- كل فكرة أو مفهوم بيتقال، وشرحه وسببه
- التعريفات والمصطلحات زي ما عرّفها المحتوى
- كل مثال أو حالة أو تطبيق عددي بيذكره، بالتفاصيل والأرقام زي ما اتقالت بالظبط
- كل رقم أو نسبة أو قانون بيذكره، ومعناه، من غير تقريب ولا تحويل
- أي مقارنة أو خطأ شائع أو تنبيه
- أي حاجة المحتوى عدّاها بسرعة أو سطّحها
اكتب ملاحظات كاملة تفهم منها الجزء من غير ما ترجع للمصدر، من غير مقدمة ولا خاتمة ولا تلخيص مخل.`;

const QUIZ_BRIEF = `- quiz: ١٠ أسئلة اختبار على المحتوى كله، بنفس أشكال الامتحانات اللي الطلبة بيقابلوها:
  · ٤ أسئلة اختيار من متعدد، كل سؤال ٤ اختيارات وواحد بس صح، والاختيار الصح يتحط في answer بنصه زي ما هو في options.
  · ٣ أسئلة صح أو خطأ، والإجابة «صح» أو «خطأ».
  · ٣ أسئلة مقالية قصيرة، وإجابة كل واحد نموذجية من ٢ إلى ٤ جمل.
  · الأسئلة تغطي المحتوى كله من أوله لآخره، ومتكررش نفس الفكرة في سؤالين.`;

function parseJson(text) {
  const cleaned = String(text || "")
    .trim()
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

/** بيرجع نص الطلب لو كل أجزائه نص، وإلا null (ملف أو فيديو مش هينفع للبديل). */
function partsToText(parts) {
  if (!Array.isArray(parts) || parts.length === 0) return null;

  const chunks = [];
  for (const part of parts) {
    if (part && typeof part.text === "string") chunks.push(part.text);
    else return null;
  }

  const text = chunks.join("\n\n").trim();
  return text || null;
}

// البديل المجاني أبطأ من الأساسي، والسيرفر عنده حد زمن للطلب، فبنطلب منه
// شرح مختصر شامل بدل الطويل جدًا. الأساسي بيفضل على الشرح الكامل.
const FALLBACK_NOTE = `ملاحظة: انت البديل السريع، فخليك مختصر وشامل في نفس الوقت وبحدود الأطوال دي بالظبط:
title قصير، overview من ٤ لـ ٦ جمل، keyPoints ٨ نقط، definitions ٥، examples ٣،
وquiz ٦ أسئلة: ٣ اختيار من متعدد و٢ صح أو خطأ و١ مقالي قصير.`;

const SCHEMA_HINT = `الشكل المطلوب بالظبط:
{"title":"","overview":"","keyPoints":[""],"definitions":[{"term":"","meaning":""}],"examples":[""],"quiz":[{"type":"mcq","q":"","options":["","","",""],"answer":""}]}`;

async function geminiJson(parts) {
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

  return parseJson(response.text);
}

/**
 * الترتيب بقى: GLM (OpenRouter) الأول للنصوص، وجيميناي بعده.
 * جيميناي بيفضل الأساسي للفيديو وصفحات الـ PDF، لأن GLM مش بيشوفهم.
 * engine="gemini" بيقلب الترتيب، وengine="openrouter" بيجبر GLM لوحده للاختبار.
 */
async function generateJson(parts, { engine } = {}) {
  const text = partsToText(parts);
  const forcedGlm = engine === "openrouter";
  const glmFirst = text && openrouter.configured() && engine !== "gemini";

  const viaGlm = async () => {
    const raw = await openrouter.complete({
      system: SYSTEM_PROMPT,
      prompt: `${text}\n\n${FALLBACK_NOTE}\n\n${SCHEMA_HINT}`,
      json: true,
      maxTokens: 7000,
      // لازم يخلص قبل ما السيرفر يقطع الطلب (٦٠ ثانية)، ونسيب وقت
      // لمحاولة جيميناي بعدها.
      timeoutMs: 30000,
    });

    return parseJson(raw);
  };

  if (glmFirst) {
    try {
      return await viaGlm();
    } catch (glmError) {
      if (forcedGlm) throw glmError;
      console.warn("glm failed, trying gemini:", glmError?.message);
    }
  }

  try {
    return await geminiJson(parts);
  } catch (error) {
    if (text && openrouter.configured() && !glmFirst && openrouter.isBusy(error)) {
      console.warn("gemini busy, falling back to glm:", error?.message);
      try {
        return await viaGlm();
      } catch (glmError) {
        console.warn("glm fallback failed:", glmError?.message);
      }
    }

    throw error;
  }
}

async function generateText(prompt) {
  const viaGlm = () =>
    openrouter.complete({
      system: SYSTEM_PROMPT,
      prompt: `${prompt}\n\n${FALLBACK_NOTE}`,
      maxTokens: 7000,
      timeoutMs: 30000,
    });

  if (openrouter.configured()) {
    try {
      return await viaGlm();
    } catch (glmError) {
      console.warn("glm failed (text), trying gemini:", glmError?.message);
    }
  }

  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: { systemInstruction: SYSTEM_PROMPT, temperature: 0.3 },
    });

    return String(response.text || "").trim();
  } catch (error) {
    if (openrouter.configured() && openrouter.isBusy(error)) {
      console.warn("gemini busy, falling back to glm (text):", error?.message);
      try {
        return await viaGlm();
      } catch (glmError) {
        console.warn("glm fallback failed (text):", glmError?.message);
      }
    }

    throw error;
  }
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

  const quiz = (Array.isArray(study?.quiz) ? study.quiz : [])
    .map((item) => {
      const type = ["mcq", "tf", "short"].includes(item?.type)
        ? item.type
        : "short";
      const q = String(item?.q || "").trim();
      const answer = String(item?.answer || "").trim();
      const options =
        type === "tf"
          ? ["صح", "خطأ"]
          : type === "mcq"
            ? list(item?.options).slice(0, 6)
            : [];

      return { type, q, options, answer };
    })
    .filter(
      (item) =>
        item.q &&
        item.answer &&
        (item.type !== "mcq" || item.options.length >= 2),
    )
    .slice(0, 12);

  return {
    title: String(study?.title || "").trim().slice(0, 120),
    overview: String(study?.overview || "").trim(),
    keyPoints: list(study?.keyPoints).slice(0, 22),
    definitions: pairs(study?.definitions, "term", "meaning").slice(0, 20),
    examples: list(study?.examples).slice(0, 14),
    quiz,
  };
}

module.exports = {
  MODEL,
  partsToText,
  parseJson,
  SYSTEM_PROMPT,
  OUTPUT_SCHEMA,
  NOTES_PROMPT,
  QUIZ_BRIEF,
  MAX_TEXT_CHARS,
  CHUNK_CHARS,
  MAX_CHUNKS,
  generateJson,
  generateText,
  normalizeStudy,
};
