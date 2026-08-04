import { COLS, ROWS, CLEANUP_THRESHOLD, CLEANUP_COUNT } from "./constants";
import type { Board, ResolveResult } from "./types";

export function createEmptyBoard(): Board {
  return Array.from({ length: ROWS }, () => Array<number | null>(COLS).fill(null));
}

export function isColumnFull(board: Board, col: number): boolean {
  return board[ROWS - 1][col] !== null;
}

export function isBoardFull(board: Board): boolean {
  for (let c = 0; c < COLS; c++) {
    if (!isColumnFull(board, c)) return false;
  }
  return true;
}

/** Drops `value` into `col`, returning a new board and the landing row, or null if the column is full. */
export function dropValue(
  board: Board,
  col: number,
  value: number,
): { board: Board; row: number } | null {
  if (isColumnFull(board, col)) return null;
  const next = board.map((r) => r.slice());
  let row = 0;
  while (row < ROWS && next[row][col] !== null) row++;
  next[row][col] = value;
  return { board: next, row };
}

function applyGravity(board: Board): Board {
  const next = createEmptyBoard();
  for (let c = 0; c < COLS; c++) {
    let writeRow = 0;
    for (let r = 0; r < ROWS; r++) {
      const v = board[r][c];
      if (v !== null) {
        next[writeRow][c] = v;
        writeRow++;
      }
    }
  }
  return next;
}

interface Group {
  cells: Array<[number, number]>;
  value: number;
}

/** Finds orthogonally-connected groups of equal-value cells (size >= 2), so they can be merged. */
function findGroups(board: Board): Group[] {
  const visited = Array.from({ length: ROWS }, () => Array<boolean>(COLS).fill(false));
  const groups: Group[] = [];

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const value = board[r][c];
      if (value === null || visited[r][c]) continue;

      const cells: Array<[number, number]> = [];
      const stack: Array<[number, number]> = [[r, c]];
      visited[r][c] = true;

      while (stack.length > 0) {
        const [cr, cc] = stack.pop()!;
        cells.push([cr, cc]);
        const neighbors: Array<[number, number]> = [
          [cr + 1, cc],
          [cr - 1, cc],
          [cr, cc + 1],
          [cr, cc - 1],
        ];
        for (const [nr, nc] of neighbors) {
          if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || visited[nr][nc]) continue;
          if (board[nr][nc] === value) {
            visited[nr][nc] = true;
            stack.push([nr, nc]);
          }
        }
      }

      if (cells.length >= 2) groups.push({ cells, value });
    }
  }

  return groups;
}

/** Removes the lowest-value blocks on the board (a reward for reaching a high-tier merge). */
function cleanupLowValues(board: Board, count: number): number {
  const positions: Array<{ r: number; c: number; v: number }> = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const v = board[r][c];
      if (v !== null) positions.push({ r, c, v });
    }
  }
  positions.sort((a, b) => a.v - b.v);
  const toRemove = positions.slice(0, count);
  for (const p of toRemove) board[p.r][p.c] = null;
  return toRemove.length;
}

/**
 * Resolves a board after a drop: repeatedly merges connected same-value groups and lets
 * gravity collapse the columns, so a single drop can trigger a cascade of chained merges.
 */
export function resolveBoard(board: Board): ResolveResult {
  let current = board.map((r) => r.slice());
  let scoreGained = 0;
  let chainCount = 0;
  let maxValueReached = 0;
  let cellsCleared = 0;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const v = current[r][c];
      if (v !== null && v > maxValueReached) maxValueReached = v;
    }
  }

  while (true) {
    const groups = findGroups(current);
    if (groups.length === 0) break;
    chainCount++;

    for (const group of groups) {
      const newValue = group.value * 2;

      let anchor = group.cells[0];
      for (const cell of group.cells) {
        if (cell[0] < anchor[0] || (cell[0] === anchor[0] && cell[1] < anchor[1])) anchor = cell;
      }

      for (const [r, c] of group.cells) current[r][c] = null;
      current[anchor[0]][anchor[1]] = newValue;

      scoreGained += newValue * chainCount;
      if (newValue > maxValueReached) maxValueReached = newValue;

      if (newValue >= CLEANUP_THRESHOLD) {
        cellsCleared += cleanupLowValues(current, CLEANUP_COUNT);
      }
    }

    current = applyGravity(current);
  }

  return { board: current, scoreGained, chainCount, maxValueReached, cellsCleared };
}
