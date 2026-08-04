export const COLS = 5;
export const ROWS = 8;

/** Merging a block up to this value or higher rewards the player by clearing low-value clutter. */
export const CLEANUP_THRESHOLD = 2048;
export const CLEANUP_COUNT = 3;

/** Weighted pool for the next falling block value — skewed low, but varied enough that the board doesn't stay stuck at 2/4/8. */
export const SPAWN_VALUES = [2, 2, 4, 4, 8, 16];

/** Deterministic value used for the very first blocks so server and client render identically. */
export const FIRST_VALUE = 2;
