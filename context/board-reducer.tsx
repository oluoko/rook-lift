import type { GameAction, GameState, Turn } from "@/lib/types";

const flip = (turn: Turn): Turn => (turn === "w" ? "b" : "w");

export const boardReducer = (
  state: GameState,
  action: GameAction,
): GameState => {
  switch (action.type) {
    case "MOVE": {
      const { newPosition, notation, castlingDirections, status } =
        action.payload;

      return {
        ...state,
        turn: flip(state.turn),
        position: [...state.position, newPosition],
        movesList: [...state.movesList, notation],
        castlingHistory: [...state.castlingHistory, state.castlingDirections],
        castlingDirections,
        status,
        promotion: null,
        candidateMoves: [],
      };
    }

    case "GENERATE_CANDIDATE_MOVES":
      return { ...state, candidateMoves: action.payload };

    case "CLEAR_CANDIDATE_MOVES":
      return { ...state, candidateMoves: [] };

    case "PROMOTION_OPEN":
      return {
        ...state,
        status: "promoting",
        promotion: action.payload,
        candidateMoves: [],
      };

    case "RESIGN":
      return {
        ...state,
        status: action.payload === "w" ? "white-resigns" : "black-resigns",
      };

    case "TAKE_BACK": {
      if (state.status === "promoting") {
        return { ...state, status: "ongoing", promotion: null };
      }
      if (state.position.length === 1) return state;

      return {
        ...state,
        turn: flip(state.turn),
        position: state.position.slice(0, -1),
        movesList: state.movesList.slice(0, -1),
        castlingDirections:
          state.castlingHistory[state.castlingHistory.length - 1],
        castlingHistory: state.castlingHistory.slice(0, -1),
        status: "ongoing",
        promotion: null,
        candidateMoves: [],
      };
    }

    case "NEW_GAME":
      return action.payload;

    default:
      return state;
  }
};
