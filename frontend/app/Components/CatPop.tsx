"use client";

import { useEffect, useRef } from "react";

/**
 * One wink for the whole site: the cat head pops near whatever button, link
 * or subject card was just pressed, then fades out in about half a second.
 *
 * It is a single fixed-position image that is re-started on each press, so
 * fast clicking can never stack copies, it never takes pointer events, it
 * paints below the sticky header and the search field, and it does nothing at
 * all for visitors who ask for reduced motion.
 */

const TRIGGER = 'a, button, [role="button"], summary, [data-cat-pop]';

export default function CatPop() {
  const ref = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = ref.current;
    if (!img) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let timer: number | undefined;

    const pop = (event: PointerEvent) => {
      if (event.button !== 0) return;

      const target = event.target as Element | null;
      const trigger = target?.closest?.(TRIGGER) as HTMLElement | null;
      if (!trigger) return;

      // Keep the header itself quiet.
      const header = document.querySelector("header");
      if (header && header.contains(trigger)) return;

      const size = 34;
      const x = Math.min(
        Math.max(event.clientX, size / 2 + 6),
        window.innerWidth - size / 2 - 6,
      );
      const y = Math.min(
        Math.max(event.clientY - size * 0.7, size / 2 + 6),
        window.innerHeight - size / 2 - 6,
      );

      img.style.left = `${x}px`;
      img.style.top = `${y}px`;

      // Restart the animation so a fast second click replaces the first pop
      // instead of queueing another one.
      img.classList.remove("cat-pop-run");
      void img.offsetWidth;
      img.classList.add("cat-pop-run");

      window.clearTimeout(timer);
      timer = window.setTimeout(() => img.classList.remove("cat-pop-run"), 620);
    };

    document.addEventListener("pointerdown", pop, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", pop);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <img
      ref={ref}
      src="/cat-head-round.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className="cat-pop pointer-events-none fixed left-0 top-0 z-[5] h-[34px] w-[34px] select-none"
    />
  );
}
