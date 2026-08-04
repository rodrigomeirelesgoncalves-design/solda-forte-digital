import { useCallback, useEffect, useState } from "react";
import { createEmptyBoard, dropValue, isBoardFull, resolveBoard } from "@/lib/game/engine";
import { pickNextValue } from "@/lib/game/random";
import { loadBestScore, saveBestScore } from "@/lib/game/storage";
import { FIRST_VALUE } from "@/lib/game/constants";
import type { Board } from "@/lib/game/types";

export function useGameEngine() {
  const [board, setBoard] = useState<Board>(() => createEmptyBoard());
  // Deterministic starting values keep the server-rendered and hydrated markup identical;
  // real randomness only kicks in once the player drops a block on the client.
  const [current, setCurrent] = useState<number>(FIRST_VALUE);
  const [next, setNext] = useState<number>(FIRST_VALUE);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [maxChain, setMaxChain] = useState(0);
  const [maxValue, setMaxValue] = useState(0);
  const [moves, setMoves] = useState(0);
  const [lastChain, setLastChain] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    setBest(loadBestScore());
  }, []);

  useEffect(() => {
    if (score > best) {
      setBest(score);
      saveBestScore(score);
    }
  }, [score, best]);

  const drop = useCallback(
    (col: number) => {
      if (gameOver) return;
      const result = dropValue(board, col, current);
      if (!result) return;

      const resolved = resolveBoard(result.board);
      setBoard(resolved.board);
      setScore((s) => s + resolved.scoreGained);
      setMaxChain((m) => Math.max(m, resolved.chainCount));
      setMaxValue((m) => Math.max(m, resolved.maxValueReached));
      setLastChain(resolved.chainCount);
      setMoves((m) => m + 1);
      setCurrent(next);
      setNext(pickNextValue());

      if (isBoardFull(resolved.board)) setGameOver(true);
    },
    [board, current, next, gameOver],
  );

  const reset = useCallback(() => {
    setBoard(createEmptyBoard());
    setCurrent(pickNextValue());
    setNext(pickNextValue());
    setScore(0);
    setMaxChain(0);
    setMaxValue(0);
    setMoves(0);
    setLastChain(0);
    setGameOver(false);
  }, []);

  return {
    board,
    current,
    next,
    score,
    best,
    maxChain,
    maxValue,
    moves,
    lastChain,
    gameOver,
    drop,
    reset,
  };
}
