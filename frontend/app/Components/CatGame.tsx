"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  catAction,
  emptyCells,
  winnerOf,
  winningLine,
  type Cell,
  type Level,
  type Mark,
} from "./catGameLogic";

/**
 * «العب مع فوزي»: tic-tac-toe against the cat.
 *
 * فوزي's face peeks over the top edge of the panel. It rises while he is
 * thinking about his move and drops back behind the panel as soon as the
 * turn is yours again.
 */

// فوزي himself, cut out of his photo on transparency. Swap this one path to
// change how he looks in the game.
const CAT_ART = "/fawzy-cat.webp";
const MEOW = "/meow.mp3";
const LEVEL_KEY = "fawzy-xo-level";

// The site counts in Arabic-Indic digits; the score does the same.
const num = (value: number) => value.toLocaleString("ar-EG");

const LEVELS: Array<{ id: Level; label: string; chip: string }> = [
  { id: "easy", label: "سهل", chip: "st-chip-mint" },
  { id: "hard", label: "صعب", chip: "st-chip-sun" },
  { id: "impossible", label: "مستحيل", chip: "st-chip-coral" },
];

const isLevel = (value: string | null): value is Level =>
  value === "easy" || value === "hard" || value === "impossible";

// Centre of a square in the 0-100 space the winning line is drawn in.
function linePoint(index: number): [number, number] {
  // The board is laid out right to left, so the first column sits on the right.
  const column = 2 - (index % 3);
  const row = Math.floor(index / 3);
  return [((column * 2 + 1) / 6) * 100, ((row * 2 + 1) / 6) * 100];
}

function Mark({ mark }: { mark: Mark }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="h-[60%] w-[60%]"
    >
      {mark === "X" ? (
        <path
          d="M27 27 73 73 M73 27 27 73"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          strokeLinecap="round"
        />
      ) : (
        <circle
          cx="50"
          cy="50"
          r="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
        />
      )}
    </svg>
  );
}

export default function CatGame() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [board, setBoard] = useState<Cell[]>(() => Array(9).fill(null));
  const [turn, setTurn] = useState<"player" | "cat">("player");
  const [scoreBoard, setScoreBoard] = useState({ you: 0, cat: 0 });
  const [rounds, setRounds] = useState(0);
  const [greeting, setGreeting] = useState(false);
  const [level, setLevel] = useState<Level>("hard");
  // The مستحيل cheat, staged: he swoops in, wipes a mark, claims the square.
  const [cheat, setCheat] = useState<{
    cell: number;
    x: number;
    y: number;
    size: number;
    stage: "in" | "erase" | "out";
  } | null>(null);
  const [wipedCell, setWipedCell] = useState<number | null>(null);
  const [cheatLine, setCheatLine] = useState<[number, number, number] | null>(
    null,
  );
  const [lineDrawn, setLineDrawn] = useState(false);
  const [cheated, setCheated] = useState(false);
  const [cheatNote, setCheatNote] = useState(false);

  const audio = useRef<HTMLAudioElement | null>(null);
  const dialog = useRef<HTMLDivElement | null>(null);
  const counted = useRef<number>(-1);
  const grid = useRef<HTMLDivElement | null>(null);
  const busy = useRef(false);
  const cheatToken = useRef(0);
  const cheatRuns = useRef(0);

  useEffect(() => {
    setMounted(true);
    // The chosen level is remembered for next time.
    try {
      const stored = window.localStorage.getItem(LEVEL_KEY);
      if (isLevel(stored)) setLevel(stored);
    } catch {
      /* Storage blocked; صعب stays the default. */
    }
  }, []);

  const result = useMemo(() => {
    const won = winnerOf(board);
    if (won === "X") return "you" as const;
    if (won === "O") return "cat" as const;
    if (emptyCells(board).length === 0) return "draw" as const;
    return null;
  }, [board]);

  function meow() {
    const sound = audio.current;
    if (!sound) return;
    try {
      sound.currentTime = 0;
      const played = sound.play();
      if (played && typeof played.catch === "function") played.catch(() => {});
    } catch {
      /* The browser refused the sound; the game still plays. */
    }
  }

  // The sound is created on the first press, inside the user gesture, which
  // is what unlocks audio on mobile Safari.
  function openGame() {
    if (!audio.current) {
      const sound = new Audio(MEOW);
      sound.volume = 0.5;
      audio.current = sound;
    }
    setBoard(Array(9).fill(null));
    setTurn("player");
    setCheated(false);
    setCheatLine(null);
    cheatRuns.current = 0;
    setOpen(true);
    setGreeting(true);
    // No meow here: the site already meows for the press on this button.
  }

  function closeGame() {
    setOpen(false);
    if (audio.current) audio.current.pause();
  }

  // He shows himself when the game opens, then drops behind the panel.
  useEffect(() => {
    if (!open || !greeting) return;
    const timer = window.setTimeout(() => setGreeting(false), 1200);
    return () => window.clearTimeout(timer);
  }, [open, greeting]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [open]);

  // فوزي's move. On مستحيل he may cheat instead of playing.
  useEffect(() => {
    if (!open || turn !== "cat" || result || busy.current) return;
    const timer = window.setTimeout(() => {
      const action = catAction(board, level);
      if (action.type === "play") {
        const next = [...board];
        if (action.index >= 0) next[action.index] = "O";
        setBoard(next);
        setTurn("player");
        meow();
        return;
      }
      void runCheat(action.cell);
    }, 760);
    return () => window.clearTimeout(timer);
  }, [open, turn, board, result, level]);

  // He only cheats when the player is about to win: swoop, wipe, claim.
  async function runCheat(cell: number) {
    const token = ++cheatToken.current;
    busy.current = true;
    cheatRuns.current += 1;
    // Repeated cheats play faster so the gag never becomes a wait.
    const motion =
      typeof window.matchMedia === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = motion ? (cheatRuns.current > 1 ? 0.45 : 1) : 0;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => window.setTimeout(resolve, ms));

    // He is smaller on a phone so he does not cover the whole panel.
    const size = window.innerWidth < 420 ? 78 : 100;
    let x = 0;
    let y = 0;
    const cellEl = grid.current?.children[cell] as HTMLElement | undefined;
    const box = dialog.current;
    if (cellEl && box) {
      const c = cellEl.getBoundingClientRect();
      const d = box.getBoundingClientRect();
      // He leans in from above the square, not on top of it, so the mark he
      // wipes stays in view.
      x = c.left - d.left + c.width / 2 - size / 2 + 22;
      y = c.top - d.top - size * 0.74;
    }

    setCheat({ cell, x, y, size, stage: "in" });
    meow();
    await wait(260 * speed);
    if (token !== cheatToken.current) return;

    setCheat((value) => (value ? { ...value, stage: "erase" } : value));
    setWipedCell(cell);
    await wait(360 * speed);
    if (token !== cheatToken.current) return;

    const next = [...board];
    next[cell] = "O";
    setBoard(next);
    setWipedCell(null);
    if (winnerOf(next) === "O") setCheatLine(winningLine(next));
    await wait(200 * speed);
    if (token !== cheatToken.current) return;

    setCheat((value) => (value ? { ...value, stage: "out" } : value));
    setCheated(true);
    meow();
    await wait(400 * speed);
    if (token !== cheatToken.current) return;

    setCheat(null);
    setCheatNote(true);
    setTurn("player");
    busy.current = false;
  }

  useEffect(() => {
    if (!cheatNote) return;
    const timer = window.setTimeout(() => setCheatNote(false), 2200);
    return () => window.clearTimeout(timer);
  }, [cheatNote]);

  // The winning line draws itself once it is on the board.
  useEffect(() => {
    if (!cheatLine) {
      setLineDrawn(false);
      return;
    }
    const motion =
      typeof window.matchMedia === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!motion) {
      setLineDrawn(true);
      return;
    }
    const frame = window.requestAnimationFrame(() => setLineDrawn(true));
    return () => window.cancelAnimationFrame(frame);
  }, [cheatLine]);

  // Tapping while he cheats jumps straight to the end.
  function skipCheat() {
    if (!cheat) return;
    cheatToken.current += 1;
    const next = [...board];
    next[cheat.cell] = "O";
    setBoard(next);
    setWipedCell(null);
    setCheat(null);
    setCheatLine(null);
    setCheated(true);
    setCheatNote(true);
    setTurn("player");
    busy.current = false;
  }

  // Count each finished round once, and let فوزي react to it.
  useEffect(() => {
    if (!result) {
      counted.current = -1;
      return;
    }
    if (counted.current === rounds) return;
    counted.current = rounds;

    if (result === "you") setScoreBoard((s) => ({ ...s, you: s.you + 1 }));
    if (result === "cat") setScoreBoard((s) => ({ ...s, cat: s.cat + 1 }));
    meow();
  }, [result, rounds]);

  function play(index: number) {
    if (turn !== "player" || board[index] || result) return;
    const next = [...board];
    next[index] = "X";
    setBoard(next);
    setTurn("cat");
    meow();
  }

  // Switching the level starts a clean round, so the board always belongs to
  // the level on screen. The score is kept.
  function chooseLevel(next: Level) {
    if (next === level) return;
    setLevel(next);
    try {
      window.localStorage.setItem(LEVEL_KEY, next);
    } catch {
      /* Storage blocked; the choice still holds for this visit. */
    }
    setBoard(Array(9).fill(null));
    setTurn("player");
    setGreeting(false);
    setCheated(false);
    setCheatLine(null);
    cheatRuns.current = 0;
    meow();
  }

  function newRound() {
    setBoard(Array(9).fill(null));
    setTurn("player");
    setCheated(false);
    setCheatLine(null);
    setRounds((value) => value + 1);
    meow();
  }

  // He rises for his own turn and stays up when he wins; when the round is
  // yours he drops back behind the panel.
  const catUp =
    open &&
    !cheat &&
    (greeting || (result ? result === "cat" : turn === "cat"));
  const status = cheat
    ? cheat.stage === "erase"
      ? "فوزي بيمسح علامتك… 😾"
      : "فوزي جاي يغش…"
    : result === "you"
      ? "كسبت فوزي! 🎉"
      : result === "cat"
        ? cheated
          ? "فوزي غشّ وكسب 😼"
          : "فوزي كسب… جرّب تاني"
        : result === "draw"
          ? "تعادل"
          : cheatNote
            ? "فوزي غشّ 😼"
            : turn === "cat"
              ? "فوزي بيفكّر…"
              : "دورك";

  return (
    <>
      <button
        type="button"
        onClick={openGame}
        className="st-btn st-btn-mint h-9 whitespace-nowrap px-2 text-[11px] sm:px-5 sm:text-[14px]"
      >
        العب مع فوزي
      </button>

      {open &&
        mounted &&
        createPortal(
          <div
            data-cat-pop-off
            className="fixed inset-0 z-[1300] overflow-y-auto bg-ink/65"
            role="presentation"
          >
            <div
              className="flex min-h-full items-center justify-center p-4"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) closeGame();
              }}
            >
            <div
              ref={dialog}
              role="dialog"
              aria-modal="true"
              aria-label="العب مع فوزي"
              tabIndex={-1}
              dir="rtl"
              className="relative w-full max-w-[380px]"
              style={{ outline: "none" }}
            >
              {/* فوزي stands behind the panel: he slides up for his turn and
                  drops out of sight, body and all, when it is yours. */}
              <div className="pointer-events-none flex h-[clamp(170px,26vh,270px)] items-end justify-center overflow-hidden">
                <img
                  src={CAT_ART}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className={`h-[clamp(170px,26vh,270px)] w-auto select-none transition-transform duration-500 ease-out motion-reduce:transition-none ${
                    catUp ? "translate-y-0" : "translate-y-full"
                  }`}
                />
              </div>

              <div className="st-card overflow-hidden">
                <div className="flex items-center justify-between gap-3 border-b-[3px] border-ink px-4 py-3">
                  <p className="font-display text-lg leading-none">
                    العب مع فوزي
                  </p>
                  <button
                    type="button"
                    onClick={closeGame}
                    aria-label="إغلاق اللعبة"
                    className="st-icon-btn h-8 w-8 text-sm"
                  >
                    ✕
                  </button>
                </div>

                <div className="px-4 pb-4 pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-[15px] leading-none text-ink">
                      {status}
                    </p>
                    <p className="st-chip st-chip-paper px-2.5 py-1 text-[11px]">
                      إنت {num(scoreBoard.you)} · فوزي {num(scoreBoard.cat)}
                    </p>
                  </div>

                  <div
                    className="mt-3 flex items-center gap-1.5"
                    role="group"
                    aria-label="مستوى فوزي"
                  >
                    {LEVELS.map((option) => {
                      const on = option.id === level;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => chooseLevel(option.id)}
                          aria-pressed={on}
                          className={`st-chip flex-1 justify-center px-1 py-1.5 text-[12px] leading-none transition-transform duration-150 ${
                            on
                              ? `${option.chip} shadow-[3px_3px_0_var(--ink)]`
                              : "st-chip-paper text-ink-soft opacity-70 hover:-translate-y-0.5"
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    ref={grid}
                    className="relative mt-3 grid grid-cols-3 gap-2"
                  >
                    {board.map((cell, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => play(index)}
                        disabled={!!cell || turn !== "player" || !!result}
                        aria-label={
                          cell
                            ? `مربع ${index + 1}: ${cell === "X" ? "إنت" : "فوزي"}`
                            : `مربع ${index + 1}`
                        }
                        className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border-[3px] border-ink leading-none transition-transform duration-150 ${
                          cell
                            ? cell === "X"
                              ? "bg-sun text-ink"
                              : "bg-mint text-ink"
                            : "bg-paper text-ink shadow-[3px_3px_0_var(--ink)] hover:-translate-y-0.5"
                        } ${!cell && turn === "player" && !result ? "cursor-pointer" : ""}`}
                      >
                        {cell ? (
                          <span
                            className="flex h-full w-full items-center justify-center transition-all duration-300 ease-in"
                            style={
                              wipedCell === index
                                ? {
                                    transform: "scale(0.2) rotate(22deg)",
                                    opacity: 0.1,
                                  }
                                : undefined
                            }
                          >
                            <Mark mark={cell} />
                          </span>
                        ) : null}
                        {wipedCell === index ? (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,92,77,0.85),rgba(255,92,77,0)_70%)] transition-opacity duration-300"
                          />
                        ) : null}
                      </button>
                    ))}
                    {cheatLine ? (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                      >
                        <line
                          x1={linePoint(cheatLine[0])[0]}
                          y1={linePoint(cheatLine[0])[1]}
                          x2={linePoint(cheatLine[2])[0]}
                          y2={linePoint(cheatLine[2])[1]}
                          stroke="var(--coral)"
                          strokeWidth={6}
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                          style={{
                            strokeDasharray: 260,
                            strokeDashoffset: lineDrawn ? 0 : 260,
                            transition: "stroke-dashoffset 420ms ease-out",
                          }}
                        />
                      </svg>
                    ) : null}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={newRound}
                      className="st-btn h-9 px-4 text-[13px]"
                    >
                      لعبة جديدة
                    </button>
                    <p className="text-[11px] text-ink-soft">إنت × وفوزي ○</p>
                  </div>
                </div>
              </div>

              {/* He comes out from behind the panel, lands on the square he
                  wants, and slides back. */}
              {cheat ? (
                <>
                  <style>{`
                    @keyframes xoCatIn {
                      from { transform: translateY(-170px) scale(0.7) rotate(-12deg); }
                      to { transform: translateY(0) scale(1) rotate(0deg); }
                    }
                    @keyframes xoCatOut {
                      from { transform: translateY(0) scale(1) rotate(0deg); }
                      to { transform: translateY(-170px) scale(0.7) rotate(10deg); }
                    }
                  `}</style>
                  <button
                    type="button"
                    aria-label="تخطي"
                    onClick={skipCheat}
                    className="absolute inset-0 z-10 cursor-default bg-transparent"
                    style={{ outline: "none" }}
                  />
                  <img
                    src={CAT_ART}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="pointer-events-none absolute z-20 w-auto select-none"
                    style={{
                      left: cheat.x,
                      top: cheat.y,
                      height: cheat.size,
                      animation:
                        cheat.stage === "in"
                          ? "xoCatIn 260ms ease-out both"
                          : cheat.stage === "out"
                            ? "xoCatOut 400ms ease-in both"
                            : "none",
                      transform: cheat.stage === "out" ? undefined : "none",
                    }}
                  />
                </>
              ) : null}
            </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
