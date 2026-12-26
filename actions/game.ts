import { initialGameState } from "@/lib/constants";
import type {
  CandidateMoves,
  GameAction,
  MovePayload,
  SquareCoords,
  Turn,
} from "@/lib/types";

export const startGame = (): GameAction => ({ type: "START_GAME" });

export const dismissResult = (): GameAction => ({ type: "DISMISS_RESULT" });

export const commitMove = (payload: MovePayload): GameAction => ({
  type: "MOVE",
  payload,
});

export const generateCandidateMoves = (
  payload: CandidateMoves,
): GameAction => ({ type: "GENERATE_CANDIDATE_MOVES", payload });

export const clearCandidates = (): GameAction => ({
  type: "CLEAR_CANDIDATE_MOVES",
});

export const openPromotion = (payload: {
  from: SquareCoords;
  to: SquareCoords;
}): GameAction => ({ type: "PROMOTION_OPEN", payload });

export const resign = (payload: Turn): GameAction => ({
  type: "RESIGN",
  payload,
});

export const takeBack = (): GameAction => ({ type: "TAKE_BACK" });

export const newGame = (): GameAction => ({
  type: "NEW_GAME",
  payload: initialGameState,
});
