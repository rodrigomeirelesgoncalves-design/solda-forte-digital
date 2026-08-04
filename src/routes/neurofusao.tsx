import { createFileRoute } from "@tanstack/react-router";
import { RotateCcw } from "lucide-react";
import { useGameEngine } from "@/hooks/useGameEngine";
import { GameBoard } from "@/components/game/GameBoard";
import { NextPreview } from "@/components/game/NextPreview";
import { GameOverOverlay } from "@/components/game/GameOverOverlay";

export const Route = createFileRoute("/neurofusao")({
  head: () => ({
    meta: [
      { title: "NeuroFusão — Jogo de Fusão de Números e Treino Cognitivo" },
      {
        name: "description",
        content:
          "Solte, funda e organize blocos numéricos para treinar memória de trabalho, planejamento e velocidade de decisão.",
      },
    ],
  }),
  component: NeuroFusaoPage,
});

function NeuroFusaoPage() {
  const { board, current, next, score, best, maxChain, maxValue, gameOver, drop, reset } =
    useGameEngine();

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Treino Cognitivo</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">NeuroFusão</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Toque em uma coluna para soltar o bloco. Blocos iguais que se tocam se fundem em um
            valor maior.
          </p>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex gap-6">
            <div>
              <div className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                Pontuação
              </div>
              <div className="font-display text-2xl text-foreground">{score}</div>
            </div>
            <div>
              <div className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                Recorde
              </div>
              <div className="font-display text-2xl text-foreground">{best}</div>
            </div>
          </div>

          <NextPreview current={current} next={next} />
        </div>

        <div className="relative mt-4">
          <GameBoard board={board} onColumnClick={drop} disabled={gameOver} />

          {gameOver && (
            <GameOverOverlay
              score={score}
              best={best}
              maxValue={maxValue}
              maxChain={maxChain}
              onRestart={reset}
            />
          )}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-background/40 px-5 py-2.5 text-sm font-semibold text-foreground transition-smooth hover:bg-secondary"
          >
            <RotateCcw className="h-4 w-4" />
            Reiniciar
          </button>
        </div>
      </div>
    </section>
  );
}
