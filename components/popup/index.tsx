"use client";

import { takeBack } from "@/actions/game";
import GameEnds from "@/components/popup/game-ends";
import PromotionBox from "@/components/popup/promotion-box";
import { useBoardContext } from "@/context/board-context";
import { useViewedPosition } from "@/hooks/ use-view";
import { useMakeMove } from "@/hooks/use-make-move";
import type { GameAction, GameState } from "@/lib/types";

export default function Popup() {
  const { boardState, dispatch } = useBoardContext() as {
    boardState: GameState;
    dispatch: (action: GameAction) => void;
  };
  const makeMove = useMakeMove();
  const { isLive } = useViewedPosition();
  const { status, promotion, turn, resultDismissed } = boardState;

  if (!isLive || status === "ongoing") return null;

  if (status === "promoting") {
    if (!promotion) return null;

    const cancel = () => dispatch(takeBack());

    return (
      <div
        className="absolute inset-0 z-50 flex items-center justify-center bg-black/40"
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) cancel();
        }}
      >
        <PromotionBox
          color={turn}
          onSelect={(option) => makeMove(promotion.from, promotion.to, option)}
          onCancel={cancel}
        />
      </div>
    );
  }

  return resultDismissed ? null : <GameEnds status={status} />;
}
