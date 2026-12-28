import { useEffect, useEffectEvent } from "react";
import { toast } from "sonner";
import { useBoardContext } from "@/context/board-context";
import { useEngineStore } from "@/hooks/use-engine-store";
import { useMakeMove } from "@/hooks/use-make-move";
import { stockfish } from "@/lib/engine/stockfish";
import { getUciMoves, parseUciMove } from "@/lib/engine/uci";
import type { GameState } from "@/lib/types";

const REPLY_DELAY = 700;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function useEngine() {
  const { boardState } = useBoardContext() as { boardState: GameState };
  const { enabled, playerColor, level } = useEngineStore();
  const makeMove = useMakeMove();
  const { position, turn, status, started } = boardState;

  const isEngineTurn =
    started && enabled && status === "ongoing" && turn !== playerColor;

  const play = useEffectEvent((uci: string) => {
    const { from, to, promotion } = parseUciMove(uci);
    makeMove(from, to, promotion);
  });

  useEffect(() => {
    if (!isEngineTurn) return;

    const controller = new AbortController();

    const delay = position.length > 1 ? REPLY_DELAY : 0;

    Promise.all([
      stockfish.getBestMove(getUciMoves(position), level, controller.signal),
      wait(delay),
    ])
      .then(([move]) => {
        if (!controller.signal.aborted) play(move);
      })
      .catch((error: Error) => toast.error(error.message));

    return () => controller.abort();
  }, [isEngineTurn, position, level]);

  return { isEngineTurn };
}
