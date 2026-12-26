import { useEffect, useEffectEvent } from "react";
import { toast } from "sonner";
import { useBoardContext } from "@/context/board-context";
import { useEngineStore } from "@/hooks/use-engine-store";
import { useMakeMove } from "@/hooks/use-make-move";
import { stockfish } from "@/lib/engine/stockfish";
import { getUciMoves, parseUciMove } from "@/lib/engine/uci";
import type { GameState } from "@/lib/types";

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

    stockfish
      .getBestMove(getUciMoves(position), level, controller.signal)
      .then(play)
      .catch((error: Error) => toast.error(error.message));

    return () => controller.abort();
  }, [isEngineTurn, position, level]);

  return { isEngineTurn };
}
