"use client";

import GameEnds from "@/components/popup/game-ends";
import PromotionBox from "@/components/popup/promotion-box";
import { useBoardContext } from "@/context/board-context";
import { useMakeMove } from "@/hooks/use-make-move";
import type { GameState } from "@/lib/types";

export default function Popup() {
  const { boardState } = useBoardContext() as { boardState: GameState };
  const makeMove = useMakeMove();
  const { status, promotion, turn } = boardState;

  if (status === "ongoing") return null;

  if (status === "promoting") {
    if (!promotion) return null;

    return (
      <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40">
        <PromotionBox
          color={turn}
          onSelect={(option) => makeMove(promotion.from, promotion.to, option)}
        />
      </div>
    );
  }

  return <GameEnds status={status} />;
}
