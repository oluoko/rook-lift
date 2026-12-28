import { commitMove, openPromotion } from "@/actions/game";
import { useBoardContext } from "@/context/board-context";
import arbiter from "@/lib/arbiter";
import { getStatus, replay } from "@/lib/engine/game";
import { getMoveSound, playSound } from "@/lib/sounds";

import type {
  GameAction,
  GameState,
  Piece,
  PromotionOptions,
  SquareCoords,
} from "@/lib/types";

export function useMakeMove() {
  const { boardState, dispatch } = useBoardContext() as {
    boardState: GameState;
    dispatch: (action: GameAction) => void;
  };

  return (
    from: SquareCoords,
    square: SquareCoords,
    promotion?: PromotionOptions,
  ) => {
    const { turn, castlingDirections } = boardState;
    const position = boardState.position[boardState.position.length - 1];
    const moving = position[from.rank][from.file] as Piece;
    const lastRank = turn === "w" ? 7 : 0;

    if (moving.endsWith("p") && square.rank === lastRank && !promotion) {
      dispatch(openPromotion({ from, to: square }));
      return;
    }

    const piece = promotion ? (`${turn}${promotion}` as Piece) : moving;
    const newPosition = arbiter.performMove({
      position,
      piece,
      rank: from.rank,
      file: from.file,
      square,
    });

    const rights =
      moving.endsWith("r") || moving.endsWith("k")
        ? {
            ...castlingDirections,
            [turn]: arbiter.getCastleDirections({
              castlingDirection: castlingDirections,
              piece: moving,
              ...from,
            }),
          }
        : castlingDirections;

    const chess = replay([...boardState.position, newPosition]);
    const history = chess.history();
    const notation = history[history.length - 1];
    const status = getStatus(chess);

    playSound(status === "ongoing" ? getMoveSound(notation) : "game-end");

    dispatch(
      commitMove({
        newPosition,
        notation,
        castlingDirections: rights,
        status,
      }),
    );
  };
}
