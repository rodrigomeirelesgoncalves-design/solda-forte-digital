export const COLS = 7;
export const ROWS = 10;

/** Merging a block up to this value or higher rewards the player by clearing low-value clutter. */
export const CLEANUP_THRESHOLD = 2048;
export const CLEANUP_COUNT = 3;

/** Weighted pool for the next falling block value. */
export const SPAWN_VALUES = [2, 2, 2, 4];

/** Deterministic value used for the very first blocks so server and client render identically. */
export const FIRST_VALUE = 2;
