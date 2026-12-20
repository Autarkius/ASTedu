const ARABIC_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

export function arabicNumber(value: number | string) {
  return String(value).replace(/[0-9]/g, (digit) => ARABIC_DIGITS[Number(digit)]);
}

export function ordinal(value: number) {
  return arabicNumber(value).padStart(2, ARABIC_DIGITS[0]);
}

export function normalizeArabic(text: string) {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim();
}

export function summaryCount(count: number) {
  if (count <= 0) return "لا ملخّصات بعد";
  if (count === 1) return "ملخّص واحد";
  if (count === 2) return "ملخّصان";
  if (count <= 10) return `${arabicNumber(count)} ملخّصات`;
  return `${arabicNumber(count)} ملخّصًا`;
}

export function subjectCount(count: number) {
  if (count <= 0) return "لا مواد";
  if (count === 1) return "مادة واحدة";
  if (count === 2) return "مادتان";
  if (count <= 10) return `${arabicNumber(count)} مواد`;
  return `${arabicNumber(count)} مادة`;
}

export function fileTypeLabel(fileType: string) {
  return fileType === "pdf" ? "PDF" : "صورة";
}

const CLOUDINARY_IMAGE_PATH = "/image/upload/";

export function thumbnailUrl(fileUrl: string, fileType: string) {
  if (
    !fileUrl.includes("res.cloudinary.com") ||
    !fileUrl.includes(CLOUDINARY_IMAGE_PATH)
  ) {
    return fileUrl;
  }

  const [base, rest] = fileUrl.split(CLOUDINARY_IMAGE_PATH);
  if (!rest) return fileUrl;

  if (fileType === "pdf") {
    const preview = rest.replace(/\.pdf(\?.*)?$/i, ".jpg$1");
    return `${base}${CLOUDINARY_IMAGE_PATH}pg_1,w_600,q_auto,f_auto/${preview}`;
  }

  return `${base}${CLOUDINARY_IMAGE_PATH}w_800,q_auto,f_auto/${rest}`;
}

export function downloadUrl(fileUrl: string) {
  if (
    !fileUrl.includes("res.cloudinary.com") ||
    !fileUrl.includes(CLOUDINARY_IMAGE_PATH)
  ) {
    return fileUrl;
  }

  return fileUrl.replace(
    CLOUDINARY_IMAGE_PATH,
    `${CLOUDINARY_IMAGE_PATH}fl_attachment/`,
  );
}

// The preview link chat apps fetch when someone pastes a summary link.
// Bigger than the card thumbnail so WhatsApp and Telegram show it sharp.
export function socialImageUrl(fileUrl: string, fileType: string) {
  if (
    !fileUrl.includes("res.cloudinary.com") ||
    !fileUrl.includes(CLOUDINARY_IMAGE_PATH)
  ) {
    return fileUrl;
  }

  const [base, rest] = fileUrl.split(CLOUDINARY_IMAGE_PATH);
  if (!rest) return fileUrl;

  if (fileType === "pdf") {
    const preview = rest.replace(/\.pdf(\?.*)?$/i, ".jpg$1");
    return `${base}${CLOUDINARY_IMAGE_PATH}pg_1,w_1200,q_auto,f_jpg/${preview}`;
  }

  return `${base}${CLOUDINARY_IMAGE_PATH}w_1200,q_auto,f_jpg/${rest}`;
}
