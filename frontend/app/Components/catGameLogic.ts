/**
 * Board logic for «العب مع فوزي», kept apart from the panel so the three
 * difficulty levels can be tested on their own.
 */

export type Mark = "X" | "O";
export type Cell = Mark | null;
export type Level = "easy" | "hard" | "impossible";

export const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function winningLine(
  board: Cell[],
): [number, number, number] | null {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return [a, b, c];
    }
  }
  return null;
}

export function winnerOf(board: Cell[]): Mark | null {
  const line = winningLine(board);
  return line ? (board[line[0]] as Mark) : null;
}

export function emptyCells(board: Cell[]) {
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

// Every move that is as good as the best one. Ties are all kept so فوزي can
// pick between them and still never lose.
export function bestMoves(board: Cell[]): number[] {
  const options = emptyCells(board);
  if (options.length === 0) return [];

  let bestScore = -Infinity;
  let best: number[] = [];
  for (const index of options) {
    board[index] = "O";
    const value = score(board, "X", 0);
    board[index] = null;
    if (value > bestScore) {
      bestScore = value;
      best = [index];
    } else if (value === bestScore) {
      best.push(index);
    }
  }
  return best;
}

function randomOf(options: number[]) {
  return options[Math.floor(Math.random() * options.length)];
}

// A square where `mark` wins on the spot, if there is one.
export function winningSquare(board: Cell[], mark: Mark): number | null {
  for (const index of emptyCells(board)) {
    board[index] = mark;
    const won = winnerOf(board);
    board[index] = null;
    if (won === mark) return index;
  }
  return null;
}

/**
 * فوزي's next square for the chosen level.
 *
 * easy        mostly random, with the odd obvious block or open win
 * hard        strong but he slips sometimes, so a good player can beat him
 * impossible  perfect play; the best the player can get is a draw
 */
export function catMove(board: Cell[], level: Level = "hard"): number {
  const options = emptyCells(board);
  if (options.length === 0) return -1;

  if (level === "impossible") {
    const best = bestMoves(board);
    return best.length ? randomOf(best) : randomOf(options);
  }

  if (level === "easy") {
    const roll = Math.random();
    // He only spots the board now and then.
    if (roll < 0.3) {
      const block = winningSquare(board, "X");
      if (block !== null) return block;
    }
    if (roll < 0.45) {
      const win = winningSquare(board, "O");
      if (win !== null) return win;
    }
    return randomOf(options);
  }

  if (Math.random() < 0.18) {
    return randomOf(options);
  }
  const best = bestMoves(board);
  return best.length ? randomOf(best) : randomOf(options);
}

/**
 * The cell فوزي wipes clean on the مستحيل level: one of the player's marks he
 * can turn into his own without leaving the player a win anywhere.
 *
 * Only cells whose theft leaves the player with no winning square qualify,
 * which is what keeps him from ever losing. A theft that wins him the game on
 * the spot is preferred, since that is the funniest one.
 */
export function cheatCandidates(board: Cell[]): number[] {
  if (emptyCells(board).length === 0) return [];

  const safe: number[] = [];
  const winning: number[] = [];
  for (let index = 0; index < board.length; index += 1) {
    if (board[index] !== "X") continue;
    board[index] = "O";
    const theftWins = winnerOf(board) === "O";
    const playerStillWins = winningSquare(board, "X") !== null;
    board[index] = "X";
    if (playerStillWins) continue;
    safe.push(index);
    if (theftWins) winning.push(index);
  }

  return winning.length ? winning : safe;
}

export function cheatCell(board: Cell[]): number | null {
  const options = cheatCandidates(board);
  return options.length ? randomOf(options) : null;
}

export type CatAction =
  | { type: "play"; index: number }
  | { type: "cheat"; cell: number };

/**
 * What فوزي does on his turn. Only مستحيل cheats, and only when the player is
 * one move away from winning.
 */
export function catAction(board: Cell[], level: Level = "hard"): CatAction {
  if (level === "impossible" && winningSquare(board, "X") !== null) {
    const cell = cheatCell(board);
    if (cell !== null) return { type: "cheat", cell };
  }
  return { type: "play", index: catMove(board, level) };
}
