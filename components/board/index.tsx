"use client";

import { useState } from "react";
import { ArrowDownUp, Flag, Undo } from "lucide-react";
import { resign, takeBack } from "@/actions/game";
import { getKingPosition } from "@/actions/get-moves";
import ArrowLayer from "@/components/board/bits/arrow-layer";
import CapturedPieces from "@/components/board/bits/captured-pieces";
import Pieces from "@/components/board/bits/pieces";
import Square from "@/components/board/bits/square";
import Popup from "@/components/popup";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { useBoardContext } from "@/context/board-context";
import { useEngineStore } from "@/hooks/use-engine-store";
import arbiter from "@/lib/arbiter";
import { getUciMoves, parseUciMove } from "@/lib/engine/uci";
import type { GameAction, GameState, Turn } from "@/lib/types";
import { cn, getCharacter } from "@/lib/utils";
import { useViewedPosition } from "@/hooks/ use-view";

const ASCENDING = [1, 2, 3, 4, 5, 6, 7, 8];
const DESCENDING = [...ASCENDING].reverse();

export default function Board() {
  const [manualFlip, setManualFlip] = useState(false);
  const { enabled, playerColor } = useEngineStore();
  const flipped = manualFlip !== (enabled && playerColor === "b");
  const ranks = flipped ? ASCENDING : DESCENDING;
  const files = flipped ? DESCENDING : ASCENDING;

  const { boardState, dispatch } = useBoardContext() as {
    boardState: GameState;
    dispatch: (action: GameAction) => void;
  };
  const { turn, status, candidateMoves, started } = boardState;
  const { position, ply, isLive } = useViewedPosition();
  const viewedTurn: Turn = ply % 2 === 0 ? "w" : "b";

  const history = boardState.position.slice(0, ply + 1);
  const lastUci = getUciMoves(history).at(-1);
  const lastMove = lastUci ? parseUciMove(lastUci) : null;
  const lastSquares = lastMove ? [lastMove.from, lastMove.to] : [];

  const checked = arbiter.isPlayerInCheck({
    positionAfterMove: position,
    player: viewedTurn,
  })
    ? getKingPosition({ position, player: viewedTurn })
    : undefined;

  const getClassName = (i: number, j: number) =>
    cn(
      "square",
      lastSquares.some(({ rank, file }) => rank === i && file === j) &&
        "last-move",
      isLive &&
        candidateMoves.includes(`${i},${j}`) &&
        (position[i][j] !== " " ? "attacking" : "highlight"),
      checked && checked[0] === i && checked[1] === j && "checked",
    );

  const undo = () => {
    const isPromoting = status === "promoting";
    dispatch(takeBack());
    if (!isPromoting && enabled && turn === playerColor) dispatch(takeBack());
  };

  return (
    <div className="flex flex-col xl:flex-row gap-4">
      <div className="flex shrink-0 flex-col">
        <CapturedPieces history={history} by={flipped ? "w" : "b"} />
        <div className="relative size-[var(--board-size,95vmin)] shrink-0 bg-red-950/70 md:p-1">
          <AspectRatio ratio={1}>
            <ArrowLayer
              flipped={flipped}
              board={
                <div className="grid grid-cols-8 grid-rows-8 size-full">
                  {ranks.map((rank) =>
                    files.map((file) => (
                      <Square
                        key={`${file}-${rank}`}
                        isDark={(rank + file) % 2 === 0}
                        rankLabel={file === files[0] ? rank : undefined}
                        className={getClassName(rank - 1, file - 1)}
                        fileLabel={
                          rank === ranks[7] ? getCharacter(file) : undefined
                        }
                      />
                    )),
                  )}
                </div>
              }
            >
              <div className={cn("contents", !isLive && "pointer-events-none")}>
                <Pieces flipped={flipped} />
              </div>
            </ArrowLayer>
            <Popup />
          </AspectRatio>
        </div>
        <CapturedPieces history={history} by={flipped ? "b" : "w"} />
      </div>

      <div className="flex flex-row xl:flex-col gap-2 items-center justify-center xl:justify-end">
        <Button
          variant="outline"
          aria-label="Flip board"
          onClick={() => setManualFlip((f) => !f)}
        >
          <ArrowDownUp />
        </Button>
        <Button
          variant="destructive"
          aria-label="Resign"
          disabled={!started || status !== "ongoing"}
          onClick={() => dispatch(resign(enabled ? playerColor : turn))}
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
      </div>
    </div>
  );
}
