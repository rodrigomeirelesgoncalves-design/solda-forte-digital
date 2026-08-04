const PALETTE: Record<number, string> = {
  2: "oklch(0.78 0.13 250)",
  4: "oklch(0.76 0.15 225)",
  8: "oklch(0.76 0.17 200)",
  16: "oklch(0.77 0.18 175)",
  32: "oklch(0.78 0.19 145)",
  64: "oklch(0.80 0.19 110)",
  128: "oklch(0.80 0.20 85)",
  256: "oklch(0.78 0.20 60)",
  512: "oklch(0.73 0.21 40)",
  1024: "oklch(0.68 0.22 25)",
  2048: "oklch(0.64 0.23 10)",
  4096: "oklch(0.60 0.24 350)",
  8192: "oklch(0.58 0.25 320)",
  16384: "oklch(0.56 0.25 290)",
};

/** Falls back to a generated hue for values beyond the curated palette (32768+). */
export function getBlockColor(value: number): string {
  const known = PALETTE[value];
  if (known) return known;
  const tier = Math.log2(value);
  const hue = (((250 - tier * 20) % 360) + 360) % 360;
  return `oklch(0.55 0.25 ${hue})`;
}
