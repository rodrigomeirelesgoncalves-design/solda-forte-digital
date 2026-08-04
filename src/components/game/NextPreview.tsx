import { getBlockColor } from "@/lib/game/colors";

interface Props {
  current: number;
  next: number;
}

export function NextPreview({ current, next }: Props) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex flex-col items-center gap-1">
        <span className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">Atual</span>
        <div
          className="flex h-12 w-12 items-center justify-center rounded-md font-display font-bold text-white shadow-sm"
          style={{ backgroundColor: getBlockColor(current) }}
        >
          {current}
        </div>
      </div>
      <div className="flex flex-col items-center gap-1 opacity-70">
        <span className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
          Próximo
        </span>
        <div
          className="flex h-9 w-9 items-center justify-center rounded-md text-sm font-display font-bold text-white shadow-sm"
          style={{ backgroundColor: getBlockColor(next) }}
        >
          {next}
        </div>
      </div>
    </div>
  );
}
