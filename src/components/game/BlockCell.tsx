import { getBlockColor } from "@/lib/game/colors";

export function BlockCell({ value }: { value: number }) {
  const fontSizeClass =
    value >= 10000
      ? "text-xs sm:text-sm"
      : value >= 1000
        ? "text-sm sm:text-lg"
        : "text-base sm:text-xl";

  return (
    <div
      className={`absolute inset-0.5 flex items-center justify-center rounded-md font-display font-bold text-white [text-shadow:0_1px_3px_rgb(0_0_0_/_0.5)] ${fontSizeClass}`}
      style={{ backgroundColor: getBlockColor(value) }}
    >
      {value}
    </div>
  );
}
