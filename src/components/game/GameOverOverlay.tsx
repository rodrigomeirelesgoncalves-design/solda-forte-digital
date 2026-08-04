import type { ReactNode } from "react";

interface Props {
  score: number;
  best: number;
  maxValue: number;
  maxChain: number;
  onRestart: () => void;
}

export function GameOverOverlay({ score, best, maxValue, maxChain, onRestart }: Props) {
  const isNewBest = score > 0 && score >= best;

  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-background/90 backdrop-blur-sm">
      <div className="px-6 text-center">
        <h2 className="text-3xl sm:text-4xl">Fim de jogo</h2>
        {isNewBest && (
          <p className="mt-2 text-sm font-semibold text-primary">Novo recorde pessoal!</p>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Stat label="Pontuação" value={score} />
          <Stat label="Recorde" value={best} />
          <Stat label="Maior bloco" value={maxValue} />
          <Stat label="Maior combo" value={`x${maxChain}`} />
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="mt-8 inline-flex items-center justify-center rounded-md bg-gradient-spark px-6 py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-spark transition-smooth hover:scale-105"
        >
          Jogar novamente
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-md border border-border bg-card px-4 py-3 text-left">
      <div className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="font-display text-2xl text-foreground">{value}</div>
    </div>
  );
}
