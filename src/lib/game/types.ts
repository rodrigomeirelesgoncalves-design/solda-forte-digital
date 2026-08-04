export type Cell = number | null;

/** rows x cols grid; row 0 is the bottom of the board. */
export type Board = Cell[][];

export interface ResolveResult {
  board: Board;
  scoreGained: number;
  chainCount: number;
  maxValueReached: number;
  cellsCleared: number;
}
