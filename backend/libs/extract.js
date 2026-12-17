// قراءة الملفات اللي الطالب بيرفعها: PDF، Word (docx)، PowerPoint (pptx)، ونص.
// الـ PDF مابنقراهوش هنا: بنبعته للموديل زي ما هو (بيقدر يقرا صفحاته وصوره)،
// والـ docx/pptx بنفكّهم إحنا من غير أي مكتبة زيادة: الاتنين ملفات ZIP جوّاها XML،
// وعندنا zlib في Node.

const zlib = require("node:zlib");

// حد الرفع. Vercel بيرفض أي request جسمه أكبر من ٤.٥ ميجا، فخليناه ٤ ميجا
// عشان يفضل عندنا مساحة للهيدرز، والطالب يشوف رسالة واضحة من عندنا بدل 413.
const MAX_BYTES = 4 * 1024 * 1024;

const LEGACY = new Set(["doc", "ppt", "rtf", "odt", "odp", "pages", "key"]);

const KIND_LABEL = {
  pdf: "PDF",
  docx: "Word",
  pptx: "PowerPoint",
  text: "ملف نصي",
};

const MIME_KIND = {
  "application/pdf": "pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "docx",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation":
    "pptx",
  "application/msword": "legacy",
  "application/vnd.ms-powerpoint": "legacy",
  "text/plain": "text",
  "text/markdown": "text",
};

function extensionOf(name) {
  const clean = String(name || "").trim().toLowerCase();
  const dot = clean.lastIndexOf(".");
  if (dot < 0 || dot === clean.length - 1) return "";
  return clean.slice(dot + 1);
}

/** بيرجع { kind, label } أو null لو الصيغة مش مدعومة، أو { legacy: true }. */
function detectFormat(name, contentType) {
  const ext = extensionOf(name);
  const mime = String(contentType || "")
    .split(";")[0]
    .trim()
    .toLowerCase();

  if (ext === "pdf") return { kind: "pdf", label: KIND_LABEL.pdf };
  if (ext === "docx") return { kind: "docx", label: KIND_LABEL.docx };
  if (ext === "pptx") return { kind: "pptx", label: KIND_LABEL.pptx };
  if (["txt", "md", "markdown", "text"].includes(ext)) {
    return { kind: "text", label: KIND_LABEL.text };
  }
  if (LEGACY.has(ext)) return { legacy: true, label: ext.toUpperCase() };

  const byMime = MIME_KIND[mime];
  if (byMime === "legacy") return { legacy: true, label: "Word/PowerPoint" };
  if (byMime) return { kind: byMime, label: KIND_LABEL[byMime] };

  return null;
}

/** بيتأكد إن الملف فعلاً بالصيغة اللي اسمه بيقولها، مش ملف متغيّر اسمه. */
function looksLike(kind, buffer) {
  if (!buffer || buffer.length < 8) return false;

  if (kind === "pdf") {
    return buffer.subarray(0, 5).toString("latin1") === "%PDF-";
  }

  if (kind === "docx" || kind === "pptx") {
    return (
      buffer[0] === 0x50 &&
      buffer[1] === 0x4b &&
      (buffer[2] === 0x03 || buffer[2] === 0x05 || buffer[2] === 0x07)
    );
  }

  return true;
}

// ---------------------------------------------------------------------------
// فكّ ملفات ZIP (docx/pptx) بـ zlib بس.
// ---------------------------------------------------------------------------

const EOCD = 0x06054b50;
const CENTRAL = 0x02014b50;
const LOCAL = 0x04034b50;

function zipEntries(buffer) {
  // بنلاقي آخر End Of Central Directory (من الآخر لفوق، عشان ممكن يكون
  // فيه تعليق في آخر الملف).
  let eocd = -1;
  for (let i = buffer.length - 22; i >= 0 && i > buffer.length - 66000; i -= 1) {
    if (buffer.readUInt32LE(i) === EOCD) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("not a zip");

  const count = buffer.readUInt16LE(eocd + 10);
  let pointer = buffer.readUInt32LE(eocd + 16);
  const entries = [];

  for (let index = 0; index < count; index += 1) {
    if (pointer + 46 > buffer.length) break;
    if (buffer.readUInt32LE(pointer) !== CENTRAL) break;

    const method = buffer.readUInt16LE(pointer + 10);
    const compressed = buffer.readUInt32LE(pointer + 20);
    const nameLength = buffer.readUInt16LE(pointer + 28);
    const extraLength = buffer.readUInt16LE(pointer + 30);
    const commentLength = buffer.readUInt16LE(pointer + 32);
    const offset = buffer.readUInt32LE(pointer + 42);
    const name = buffer
      .subarray(pointer + 46, pointer + 46 + nameLength)
      .toString("utf8");

    entries.push({ name, method, compressed, offset });
    pointer += 46 + nameLength + extraLength + commentLength;
  }

  return entries;
}

function zipRead(buffer, entry) {
  const pointer = entry.offset;
  if (pointer + 30 > buffer.length) throw new Error("bad zip entry");
  if (buffer.readUInt32LE(pointer) !== LOCAL) throw new Error("bad zip entry");

  const nameLength = buffer.readUInt16LE(pointer + 26);
  const extraLength = buffer.readUInt16LE(pointer + 28);
  const start = pointer + 30 + nameLength + extraLength;
  const end = start + entry.compressed;
  if (end > buffer.length) throw new Error("bad zip entry");

  const raw = buffer.subarray(start, end);
  if (entry.method === 0) return raw;
  if (entry.method === 8) return zlib.inflateRawSync(raw);
  throw new Error(`unsupported zip method ${entry.method}`);
}

// ---------------------------------------------------------------------------
// XML ← نص
// ---------------------------------------------------------------------------

function decodeXml(text) {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&amp;/g, "&");
}

function tidy(text) {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** نص مستند Word: كل <w:p> سطر، والتبويب مسافة. */
function docxText(xml) {
  const paragraphs = xml
    .replace(/<w:tab[^>]*\/>/g, " ")
    .replace(/<w:br[^>]*\/>/g, "\n")
    .replace(/<\/w:p>/g, "\n")
    .replace(/<w:delText[\s\S]*?<\/w:delText>/g, "")
    .replace(/<[^>]+>/g, "");

  return tidy(decodeXml(paragraphs));
}

/** نص شريحة PowerPoint: كل <a:t> جوه الشريحة. */
function slideText(xml) {
  const parts = [];
  const pattern = /<a:t[^>]*>([\s\S]*?)<\/a:t>/g;
  let match;
  while ((match = pattern.exec(xml)) !== null) {
    const text = decodeXml(match[1]).trim();
    if (text) parts.push(text);
  }
  return tidy(parts.join(" · "));
}

function slideNumber(name) {
  const match = /slide(\d+)\.xml$/i.exec(name);
  return match ? Number(match[1]) : 0;
}

// ---------------------------------------------------------------------------
// الاستخراج
// ---------------------------------------------------------------------------

/**
 * بيرجع { text, slides } — text فاضي للـ PDF لأننا بنبعته للموديل زي ما هو.
 * بيرمي error برسالة عربية واضحة لو الملف مفيهوش نص.
 */
function extractText(kind, buffer) {
  if (kind === "text") {
    return { text: tidy(buffer.toString("utf8").replace(/^\uFEFF/, "")) };
  }

  let entries;
  try {
    entries = zipEntries(buffer);
  } catch {
    throw new Error("الملف مش مقروء. اتأكد إنه ملف سليم وجرب تاني.");
  }

  if (kind === "docx") {
    const entry = entries.find((item) => item.name === "word/document.xml");
    if (!entry) {
      throw new Error(
        "الملف مش ملف Word عادي. لو معمول في برنامج تاني، احفظه docx أو PDF وجرب تاني.",
      );
    }
    return { text: docxText(zipRead(buffer, entry).toString("utf8")) };
  }

  if (kind === "pptx") {
    const slides = entries
      .filter((item) => /^ppt\/slides\/slide\d+\.xml$/i.test(item.name))
      .sort((a, b) => slideNumber(a.name) - slideNumber(b.name));

    if (slides.length === 0) {
      throw new Error(
        "الملف مش عرض PowerPoint عادي. احفظه pptx أو PDF وجرب تاني.",
      );
    }

    const text = slides
      .map((entry, index) => {
        const content = slideText(zipRead(buffer, entry).toString("utf8"));
        return content ? `شريحة ${index + 1}: ${content}` : "";
      })
      .filter(Boolean)
      .join("\n\n");

    return { text, slides: slides.length };
  }

  return { text: "" };
}

module.exports = {
  MAX_BYTES,
  detectFormat,
  looksLike,
  extractText,
  KIND_LABEL,
  // معروضة للاختبار المحلي.
  zipEntries,
  zipRead,
  docxText,
  slideText,
};
