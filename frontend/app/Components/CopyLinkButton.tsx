"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

// Copies the summary's own address, built from wherever the site is being
// served, so a link shared from the phone is the same link a friend opens.
export default function CopyLinkButton({
  path,
  label,
  copiedLabel = "اتنسخ",
  ariaLabel,
  className = "st-btn-ghost-soft h-10 px-4 text-sm",
  iconClassName = "h-4 w-4",
}: {
  path: string;
  label?: string;
  copiedLabel?: string;
  ariaLabel?: string;
  className?: string;
  iconClassName?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copyLink() {
    const url = `${window.location.origin}${path}`;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const field = document.createElement("textarea");
        field.value = url;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.top = "-1000px";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        document.body.removeChild(field);
      }
    } catch {
      // Nothing copied: leave the button as it was so he can tap it again.
      return;
    }

    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1900);
  }

  return (
    <>
      <button
        type="button"
        onClick={copyLink}
        aria-label={ariaLabel ?? "انسخ رابط الملخّص"}
        title={copied ? copiedLabel : (ariaLabel ?? "انسخ رابط الملخّص")}
        className={`inline-flex items-center justify-center gap-2 ${className}`}
      >
        {copied ? (
          <CheckIcon className={iconClassName} />
        ) : (
          <CopyIcon className={iconClassName} />
        )}
        {label && <span>{copied ? copiedLabel : label}</span>}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "تم نسخ الرابط" : ""}
      </span>
    </>
  );
}
