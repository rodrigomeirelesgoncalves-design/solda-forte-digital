import { COLS, ROWS } from "@/lib/game/constants";
import type { Board } from "@/lib/game/types";
import { BlockCell } from "./BlockCell";

interface Props {
  board: Board;
  onColumnClick: (col: number) => void;
  disabled?: boolean;
}

export function GameBoard({ board, onColumnClick, disabled }: Props) {
  // Row ROWS-1 is the top of the stack, so it must render first (visually on top).
  const visualRows = Array.from({ length: ROWS }, (_, i) => ROWS - 1 - i);

  return (
    <div
      className="grid gap-1 sm:gap-1.5 rounded-xl border border-border bg-card/60 p-2 sm:p-3"
      style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
    >
      {visualRows.map((row) =>
        Array.from({ length: COLS }, (_, col) => (
          <button
            key={`${row}-${col}`}
            type="button"
            onClick={() => onColumnClick(col)}
            disabled={disabled}
            aria-label={`Soltar na coluna ${col + 1}`}
            className="relative aspect-square overflow-hidden rounded-md bg-secondary/50 transition-smooth hover:bg-secondary disabled:cursor-not-allowed"
          >
            {board[row][col] !== null && <BlockCell value={board[row][col]!} />}
          </button>
        )),
      )}
    </div>
  );
}
