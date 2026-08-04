const BEST_SCORE_KEY = "neurofusao:bestScore";

export function loadBestScore(): number {
  if (typeof window === "undefined") return 0;
  const raw = window.localStorage.getItem(BEST_SCORE_KEY);
  const parsed = raw ? Number(raw) : 0;
  return Number.isFinite(parsed) ? parsed : 0;
}

export function saveBestScore(value: number): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(BEST_SCORE_KEY, String(value));
}
