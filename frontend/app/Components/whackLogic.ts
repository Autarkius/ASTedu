/**
 * Timing and hole picking for «ادي فوزي على دماغه», kept out of the panel so the
 * difficulty curve can be read on its own and checked without a browser.
 */

import { arabicNumber } from "../lib/format";

export const HOLES = 9;
export const ROUND_SECONDS = 45;

export type Pace = {
  /** How long فوزي stays out of a hole, in ms. */
  upMs: number;
  /** How long until the next pop, in ms. */
  gapMs: number;
  /** Chance that a pop brings two heads at once. */
  pairChance: number;
};

const clamp = (value: number, low: number, high: number) =>
  Math.min(Math.max(value, low), high);

/**
 * The pace tightens with the score: he stays out for less time and comes back
 * sooner. The gap always leaves the head alone for a moment, so it never turns
 * into a wall of cats.
 */
export function paceFor(score: number): Pace {
  const safe = Math.max(0, Math.round(score));
  const upMs = Math.round(clamp(840 - safe * 20, 360, 840));
  const gap = Math.round(clamp(1020 - safe * 24, 320, 1020));
  return {
    upMs,
    gapMs: Math.max(gap, upMs + 110),
    pairChance: safe < 10 ? 0 : clamp(0.1 + (safe - 10) * 0.03, 0, 0.4),
  };
}

/** One head, and from ten points sometimes two at once. */
export function popCount(pace: Pace, random: number): number {
  return random < pace.pairChance ? 2 : 1;
}

/** Holes that are free right now, never the one used last time. */
export function freeHoles(occupied: number[], last: number | null): number[] {
  const free: number[] = [];
  for (let hole = 0; hole < HOLES; hole += 1) {
    if (occupied.includes(hole)) continue;
    if (hole === last) continue;
    free.push(hole);
  }
  // Every hole taken, or the only free one is the one he just left.
  if (free.length === 0) {
    for (let hole = 0; hole < HOLES; hole += 1) {
      if (!occupied.includes(hole)) free.push(hole);
    }
  }
  return free;
}

/** Picks the holes for one pop; each pick is a different hole. */
export function pickHoles(
  count: number,
  occupied: number[],
  last: number | null,
  random: () => number,
): number[] {
  const taken = [...occupied];
  const picked: number[] = [];
  for (let index = 0; index < count; index += 1) {
    const pool = freeHoles(taken, last);
    if (pool.length === 0) break;
    const at = Math.min(pool.length - 1, Math.floor(random() * pool.length));
    const hole = pool[at];
    picked.push(hole);
    taken.push(hole);
  }
  return picked;
}

/** The clock on the panel, in Arabic-Indic digits: ٠:٤٥. */
export function clockLabel(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  return `${arabicNumber(minutes)}:${arabicNumber(rest).padStart(2, "٠")}`;
}
