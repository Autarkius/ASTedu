"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { arabicNumber } from "../lib/format";
import {
  HOLES,
  ROUND_SECONDS,
  clockLabel,
  paceFor,
  pickHoles,
  popCount,
} from "./whackLogic";
import { createSfx, type Sfx } from "./whackSound";

/**
 * «ادي فوزي على دماغه»: فوزي بيطلّع راسه من حفرة في الأرض، وتدوس عليه قبل ما ينزل.
 * كل نقطة بتخلّيه يطلع أسرع ويقعد وقت أقل، والجولة ٤٥ ثانية وبعدها نتيجة.
 *
 * كل الأصوات بتتقفل بزرار واحد، والنتيجة الأحسن بتتحفظ في المتصفح.
 */

const CAT_ART = "/cat-head.png";
const BEST_KEY = "fawzy-whack-best";
const MUTE_KEY = "fawzy-whack-muted";

const WORDS = ["مياو!", "بونك!", "أوووه!", "آخ!", "يا خسارة!", "معلش!"];

type Phase = "idle" | "playing" | "over";

type Head = {
  hole: number;
  key: number;
  hit?: boolean;
};

type Flash = {
  key: number;
  hole: number;
  word: string;
};

export default function WhackFawzy() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [newBest, setNewBest] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(ROUND_SECONDS);
  const [heads, setHeads] = useState<Head[]>([]);
  const [flashes, setFlashes] = useState<Flash[]>([]);
  const [muted, setMuted] = useState(false);

  const sfx = useRef<Sfx | null>(null);
  const headsRef = useRef<Map<number, Head>>(new Map());
  const scoreRef = useRef(0);
  const lastHole = useRef<number | null>(null);
  const keyRef = useRef(0);
  const runRef = useRef(0);
  const popTimer = useRef<number | undefined>(undefined);
  const tickTimer = useRef<number | undefined>(undefined);
  const hideTimers = useRef<number[]>([]);
  const flashTimers = useRef<number[]>([]);
  const endAt = useRef(0);

  useEffect(() => {
    sfx.current = createSfx();
    try {
      const savedBest = Number(window.localStorage.getItem(BEST_KEY));
      if (Number.isFinite(savedBest) && savedBest > 0) setBest(savedBest);
      setMuted(window.localStorage.getItem(MUTE_KEY) === "1");
    } catch {
      /* Storage blocked: the score just is not remembered. */
    }
    return () => {
      sfx.current?.dispose();
      sfx.current = null;
    };
  }, []);

  useEffect(() => {
    sfx.current?.setMuted(muted);
  }, [muted]);

  const syncHeads = useCallback(() => {
    setHeads([...headsRef.current.values()]);
  }, []);

  const clearTimers = useCallback(() => {
    window.clearTimeout(popTimer.current);
    window.clearInterval(tickTimer.current);
    for (const timer of hideTimers.current) window.clearTimeout(timer);
    for (const timer of flashTimers.current) window.clearTimeout(timer);
    hideTimers.current = [];
    flashTimers.current = [];
  }, []);

  const finish = useCallback(() => {
    runRef.current += 1;
    clearTimers();
    headsRef.current.clear();
    setHeads([]);
    setSecondsLeft(0);
    setPhase("over");
    sfx.current?.end();
    const final = scoreRef.current;
    setBest((current) => {
      if (final <= current) return current;
      try {
        window.localStorage.setItem(BEST_KEY, String(final));
      } catch {
        /* Storage blocked: the best score lasts for this visit only. */
      }
      return final;
    });
    setNewBest(final > 0 && final >= scoreRef.current);
  }, [clearTimers]);

  const spawn = useCallback(() => {
    const run = runRef.current;
    const pace = paceFor(scoreRef.current);
    const occupied = [...headsRef.current.keys()];
    const holes = pickHoles(
      popCount(pace, Math.random()),
      occupied,
      lastHole.current,
      Math.random,
    );
    if (holes.length === 0) return;

    for (const hole of holes) {
      const head: Head = { hole, key: ++keyRef.current };
      headsRef.current.set(hole, head);
      lastHole.current = hole;
      const timer = window.setTimeout(() => {
        if (run !== runRef.current) return;
        if (headsRef.current.get(hole)?.key !== head.key) return;
        headsRef.current.delete(hole);
        syncHeads();
      }, pace.upMs);
      hideTimers.current.push(timer);
    }
    syncHeads();
    sfx.current?.pop();
  }, [syncHeads]);

  const scheduleNext = useCallback(() => {
    const run = runRef.current;
    const gap = paceFor(scoreRef.current).gapMs;
    popTimer.current = window.setTimeout(() => {
      if (run !== runRef.current) return;
      spawn();
      scheduleNext();
    }, gap);
  }, [spawn]);

  const start = useCallback(() => {
    runRef.current += 1;
    clearTimers();
    headsRef.current.clear();
    setHeads([]);
    setFlashes([]);
    setNewBest(false);
    scoreRef.current = 0;
    setScore(0);
    lastHole.current = null;
    setPhase("playing");
    setSecondsLeft(ROUND_SECONDS);
    endAt.current = Date.now() + ROUND_SECONDS * 1000;
    sfx.current?.unlock();

    const run = runRef.current;
    scheduleNext();
    tickTimer.current = window.setInterval(() => {
      if (run !== runRef.current) return;
      const left = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left <= 0) finish();
    }, 200);
  }, [clearTimers, finish, scheduleNext]);

  const whack = useCallback(
    (hole: number) => {
      if (phase !== "playing") return;
      const head = headsRef.current.get(hole);
      if (!head || head.hit) {
        sfx.current?.tap();
        return;
      }

      headsRef.current.set(hole, { ...head, hit: true });
      syncHeads();

      scoreRef.current += 1;
      setScore(scoreRef.current);

      const flash: Flash = {
        key: ++keyRef.current,
        hole,
        word: WORDS[(scoreRef.current - 1) % WORDS.length],
      };
      setFlashes((list) => [...list, flash]);

      const run = runRef.current;
      flashTimers.current.push(
        window.setTimeout(() => {
          if (run !== runRef.current) return;
          setFlashes((list) => list.filter((item) => item.key !== flash.key));
        }, 700),
      );
      hideTimers.current.push(
        window.setTimeout(() => {
          if (run !== runRef.current) return;
          if (headsRef.current.get(hole)?.key !== head.key) return;
          headsRef.current.delete(hole);
          syncHeads();
        }, 260),
      );

      sfx.current?.bonk();
    },
    [phase, syncHeads],
  );

  const toggleMute = useCallback(() => {
    setMuted((current) => {
      const next = !current;
      try {
        window.localStorage.setItem(MUTE_KEY, next ? "1" : "0");
      } catch {
        /* Storage blocked: the choice holds for this visit. */
      }
      return next;
    });
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const holes = Array.from({ length: HOLES }, (_, index) => index);

  return (
    <main className="flex-1 pb-20">
      <section className="mx-auto w-full max-w-xl px-4 pt-4 sm:px-6">
        <div>
          <p className="st-tag">لعبة جديدة</p>
          <h1 className="st-h2 mt-2.5 text-[28px] leading-tight sm:text-[36px]">
            <span className="st-hl st-hl-mint">ادي فوزي على دماغه</span>
          </h1>
        </div>

        <p className="mt-3 text-[13px] leading-6 text-ink-soft">
          دوس على فوزي كل ما يطلّع راسه من حفرة، قبل ما ينزل. كل نقطة بتخلّيه
          أسرع. الجولة {arabicNumber(ROUND_SECONDS)} ثانية.
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="st-chip st-chip-sun px-3 py-1 text-[13px]">
            النقاط {arabicNumber(score)}
          </span>
          <span className="st-chip st-chip-paper px-3 py-1 text-[13px]">
            أحسن نتيجة {arabicNumber(best)}
          </span>
          <span className="st-chip st-chip-mint px-3 py-1 text-[13px]">
            الوقت {clockLabel(secondsLeft)}
          </span>
          <button
            type="button"
            onClick={toggleMute}
            aria-pressed={muted}
            aria-label={muted ? "تشغيل الصوت" : "كتم الصوت"}
            className="st-icon-btn ms-auto h-8 w-8 text-[13px]"
          >
            {muted ? "🔇" : "🔊"}
          </button>
        </div>

        <div
          className="mt-3 h-2.5 w-full overflow-hidden rounded-full border-[2.5px] border-ink bg-parchment"
          role="presentation"
        >
          <div
            className="h-full bg-mint transition-[width] duration-200 ease-linear"
            style={{ width: `${(secondsLeft / ROUND_SECONDS) * 100}%` }}
          />
        </div>

        <div
          data-cat-pop-off
          className="st-card relative mt-4 overflow-hidden p-3 sm:p-4"
          style={{ background: "#f6e6c6" }}
        >
          <div className="mx-auto grid h-[min(52vh,420px)] w-full max-w-[420px] grid-cols-3 grid-rows-3 gap-1 sm:gap-2">
            {holes.map((hole) => {
              const head = heads.find((item) => item.hole === hole);
              const up = !!head && !head.hit;
              const flash = flashes.find((item) => item.hole === hole);
              return (
                <button
                  key={hole}
                  type="button"
                  onClick={() => whack(hole)}
                  disabled={phase !== "playing"}
                  aria-label={
                    up
                      ? `فوزي طالع من الحفرة ${arabicNumber(hole + 1)}، دوس عليه`
                      : `حفرة ${arabicNumber(hole + 1)}`
                  }
                  className="relative block h-full w-full min-w-0 select-none overflow-hidden rounded-xl disabled:cursor-default"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-[2%] bottom-[4%] h-[42%] rounded-[50%] bg-[#ecd6ae]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-[7%] bottom-[13%] h-[31%] rounded-[50%] bg-[#2e241b] shadow-[inset_0_6px_0_rgba(0,0,0,0.55)]"
                  />
                  <img
                    src={CAT_ART}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className={`pointer-events-none absolute bottom-[28%] left-1/2 h-[60%] w-auto max-w-none -translate-x-1/2 select-none transition-transform duration-150 ease-out ${
                      head?.hit
                        ? "whack-squash"
                        : up
                          ? "translate-y-0"
                          : "translate-y-[150%]"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-[7%] bottom-[13%] h-[31%] rounded-[50%] bg-[#2e241b] shadow-[inset_0_2px_0_#5b4a39] transition-opacity duration-100 ${
                      up ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {flash ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                    >
                      <span className="whack-word absolute left-1/2 top-[14%] font-display text-[12px] leading-none text-ink">
                        {flash.word}
                      </span>
                      <span className="whack-star absolute left-[26%] top-[34%] text-[15px] leading-none">
                        ✦
                      </span>
                      <span
                        className="whack-star absolute left-[74%] top-[38%] text-[12px] leading-none"
                        style={{ animationDelay: "60ms" }}
                      >
                        ✧
                      </span>
                      <span
                        className="whack-star absolute left-1/2 top-[26%] text-[17px] leading-none"
                        style={{ animationDelay: "120ms" }}
                      >
                        ★
                      </span>
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {phase !== "playing" ? (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2.5 px-5 text-center">
              <div className="absolute inset-0 bg-paper/90" />
              <div className="relative flex flex-col items-center gap-2.5">
                {phase === "idle" ? (
                  <>
                    <img
                      src={CAT_ART}
                      alt=""
                      aria-hidden="true"
                      className="h-16 w-16 -rotate-6 select-none"
                    />
                    <p className="font-display text-[19px] leading-none">
                      فوزي مستخبي في الحفر
                    </p>
                    <p className="text-[12.5px] leading-6 text-ink-soft">
                      دوس عليه كل ما يطلّع راسه. معاك{" "}
                      {arabicNumber(ROUND_SECONDS)} ثانية.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-[20px] leading-none">
                      {newBest ? "أحسن نتيجة ليك! 🎉" : "خلص الوقت!"}
                    </p>
                    <p className="text-[13px] leading-6 text-ink-soft">
                      جبت {arabicNumber(score)} نقطة من{" "}
                      {arabicNumber(ROUND_SECONDS)} ثانية.
                    </p>
                  </>
                )}
                <button
                  type="button"
                  onClick={start}
                  className="st-btn st-btn-mint h-11 px-7 text-[15px]"
                >
                  {phase === "idle" ? "ابدأ" : "العب تاني"}
                </button>
              </div>
            </div>
          ) : null}
        </div>

        <p className="mt-3 text-center text-[12px] leading-6 text-ink-soft">
          الدوس على الأرض الغلط مش بيخسّرك حاجة.
        </p>
      </section>
    </main>
  );
}
