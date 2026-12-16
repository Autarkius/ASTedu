"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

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

// The site counts in Arabic-Indic digits; the score does the same.
const num = (value: number) => value.toLocaleString("ar-EG");

type Mark = "X" | "O";
type Cell = Mark | null;

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function winnerOf(board: Cell[]): Mark | null {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function emptyCells(board: Cell[]) {
  return board.reduce<number[]>((list, cell, index) => {
    if (!cell) list.push(index);
    return list;
  }, []);
}

// Score from فوزي's side: +10 win, 0 draw, -10 loss, sooner is better.
function score(board: Cell[], turn: Mark, depth: number): number {
  const won = winnerOf(board);
  if (won === "O") return 10 - depth;
  if (won === "X") return depth - 10;
  if (emptyCells(board).length === 0) return 0;

  const options = emptyCells(board).map((index) => {
    board[index] = turn;
    const value = score(board, turn === "O" ? "X" : "O", depth + 1);
    board[index] = null;
    return value;
  });

  return turn === "O" ? Math.max(...options) : Math.min(...options);
}

// He plays well but not perfectly, so a good player can still beat him.
function catMove(board: Cell[]): number {
  const options = emptyCells(board);
  if (options.length === 0) return -1;
  if (Math.random() < 0.18) {
    return options[Math.floor(Math.random() * options.length)];
  }

  let best = options[0];
  let bestScore = -Infinity;
  for (const index of options) {
    board[index] = "O";
    const value = score(board, "X", 0);
    board[index] = null;
    if (value > bestScore) {
      bestScore = value;
      best = index;
    }
  }
  return best;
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

  const audio = useRef<HTMLAudioElement | null>(null);
  const dialog = useRef<HTMLDivElement | null>(null);
  const counted = useRef<number>(-1);

  useEffect(() => setMounted(true), []);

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

  // فوزي's move.
  useEffect(() => {
    if (!open || turn !== "cat" || result) return;
    const timer = window.setTimeout(() => {
      const next = [...board];
      const index = catMove(next);
      if (index >= 0) next[index] = "O";
      setBoard(next);
      setTurn("player");
      meow();
    }, 760);
    return () => window.clearTimeout(timer);
  }, [open, turn, board, result]);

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

  function newRound() {
    setBoard(Array(9).fill(null));
    setTurn("player");
    setRounds((value) => value + 1);
    meow();
  }

  // He rises for his own turn and stays up when he wins; when the round is
  // yours he drops back behind the panel.
  const catUp =
    open && (greeting || (result ? result === "cat" : turn === "cat"));
  const status = result
    ? result === "you"
      ? "كسبت فوزي! 🎉"
      : result === "cat"
        ? "فوزي كسب… جرّب تاني"
        : "تعادل"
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

                  <div className="mt-3 grid grid-cols-3 gap-2">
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
                        className={`flex aspect-square items-center justify-center rounded-xl border-[3px] border-ink leading-none transition-transform duration-150 ${
                          cell
                            ? cell === "X"
                              ? "bg-sun text-ink"
                              : "bg-mint text-ink"
                            : "bg-paper text-ink shadow-[3px_3px_0_var(--ink)] hover:-translate-y-0.5"
                        } ${!cell && turn === "player" && !result ? "cursor-pointer" : ""}`}
                      >
                        {cell ? <Mark mark={cell} /> : null}
                      </button>
                    ))}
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
            </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
