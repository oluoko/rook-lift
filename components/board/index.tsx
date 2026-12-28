"use client";

import { useMemo } from "react";
import { Flag, Undo } from "lucide-react";
import { toast } from "sonner";
import { resign, takeBack } from "@/actions/game";
import ChessBoard from "@/components/board/chess-board";
import Popup from "@/components/popup";
import { Button } from "@/components/ui/button";
import { useBoardContext } from "@/context/board-context";
import { useEngine } from "@/hooks/use-engine";
import { useEngineStore } from "@/hooks/use-engine-store";
import { useMakeMove } from "@/hooks/use-make-move";
import { useViewedPosition, useViewStore } from "@/hooks/ use-view";
import { getUciMoves, parseUciMove } from "@/lib/engine/uci";
import { playSound } from "@/lib/sounds";
import type { GameAction, GameState } from "@/lib/types";

export default function Board() {
  const { boardState, dispatch } = useBoardContext() as {
    boardState: GameState;
    dispatch: (action: GameAction) => void;
  };
  const { turn, status, started, position } = boardState;
  const { enabled, playerColor } = useEngineStore();
  const { isEngineTurn } = useEngine();
  const { ply, latest, isLive } = useViewedPosition();
  const goTo = useViewStore((state) => state.goTo);
  const makeMove = useMakeMove();
  const moves = useMemo(() => getUciMoves(position), [position]);

  const onMove = (uci: string) => {
    const { from, to, promotion } = parseUciMove(uci);
    makeMove(from, to, promotion);
  };

  const undo = () => {
    const isPromoting = status === "promoting";
    dispatch(takeBack());
    if (!isPromoting && enabled && turn === playerColor) dispatch(takeBack());
  };

  return (
    <ChessBoard
      className="w-[var(--board-size,95vmin)] shrink-0"
      moves={moves}
      ply={ply}
      onPlyChange={(target) => goTo(target, latest)}
      onMove={onMove}
      onBlocked={
        started ? undefined : () => toast.info("Press Start Game to begin")
      }
      movable={isLive && started && status === "ongoing" && !isEngineTurn}
      flipped={enabled && playerColor === "b"}
      overlay={<Popup />}
      actions={
        <>
          <Button
            variant="destructive"
            aria-label="Resign"
            disabled={!started || status !== "ongoing"}
            onClick={() => {
              playSound("game-end");
              dispatch(resign(enabled ? playerColor : turn));
            }}
          >
            <Flag />
          </Button>
          <Button
            aria-label="Take back"
            disabled={!started || !isLive}
            onClick={undo}
          >
            <Undo />
          </Button>
        </>
      }
    />
  );
}
