"use client";

import { useEffect, useRef } from "react";

/**
 * One wink for the whole site: the cat head pops near whatever button, link
 * or subject card was just pressed, and a short meow plays with it.
 *
 * The head is a single fixed-position image that is re-started on each press,
 * so fast clicking can never stack copies, it never takes pointer events, it
 * paints below the sticky header and the search field, and it does not animate
 * for visitors who ask for reduced motion. The meow is one audio element: a
 * press while it is still playing is ignored rather than layered, and playing
 * inside the pointerdown handler is what unlocks audio on iOS Safari.
 */

const TRIGGER = 'a, button, [role="button"], summary, [data-cat-pop]';

export default function CatPop() {
  const ref = useRef<HTMLImageElement | null>(null);
  const sound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // على لوحة الجلسات مفيش مواء مع كل ضغطة زرار.
    if (window.location.pathname.startsWith("/admin")) return;

    const img = ref.current;
    const audio = sound.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (audio) audio.volume = 0.45;

    let timer: number | undefined;

    const pop = (event: PointerEvent) => {
      if (event.button !== 0) return;

      const target = event.target as Element | null;
      const trigger = target?.closest?.(TRIGGER) as HTMLElement | null;
      if (!trigger) return;

      // The game has its own sounds and its own cat; it opts out of this one.
      if (trigger.closest("[data-cat-pop-off]")) return;

      if (audio && (audio.paused || audio.ended)) {
        audio.currentTime = 0;
        const played = audio.play();
        if (played && typeof played.catch === "function") played.catch(() => {});
      }

      if (still || !img) return;

      const size = 34;
      const x = Math.min(
        Math.max(event.clientX, size / 2 + 6),
        window.innerWidth - size / 2 - 6,
      );

      // Nothing may cover the sticky header, so a press inside it pops just
      // under the header instead of over it.
      const header = document.querySelector("header");
      const inHeader = header ? header.contains(trigger) : false;
      const baseY = inHeader
        ? header!.getBoundingClientRect().bottom + size * 0.8
        : event.clientY - size * 0.7;

      const y = Math.min(
        Math.max(baseY, size / 2 + 6),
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
    <>
      <audio
        ref={sound}
        src="/meow.mp3"
        preload="auto"
        // eslint-disable-next-line react/no-unknown-property
        playsInline
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none absolute h-px w-px opacity-0"
      />
      <img
        ref={ref}
        src="/cat-head-round.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="cat-pop pointer-events-none fixed left-0 top-0 z-[5] h-[34px] w-[34px] select-none"
      />
    </>
  );
}
