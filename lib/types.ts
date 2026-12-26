import { promotionOptions } from "@/components/popup/promotion-box";

export type Piece =
  | "wp"
  | "bp"
  | "wr"
  | "br"
  | "wn"
  | "bn"
  | "wb"
  | "bb"
  | "wq"
  | "bq"
  | "wk"
  | "bk";

export type Square = Piece | " ";
export type Position = Square[][];
export type CandidateMoves = string[];
export type CastlingDirections = "both" | "king-side" | "queen-side" | "none";
export type AllCastlingDirections = {
  w: CastlingDirections;
  b: CastlingDirections;
};
export type SquareCoords = { rank: number; file: number };

export type ArrowColor = "orange" | "green" | "red" | "blue";
export interface Arrow {
  from: SquareCoords;
  to: SquareCoords;
  color?: ArrowColor;
}

export type Turn = "w" | "b";

export type GameStatus =
  | "ongoing"
  | "promoting"
  | "stalemate"
  | "insufficient"
  | "repetition"
  | "fifty-moves"
  | "white-wins"
  | "black-wins"
  | "white-resigns"
  | "black-resigns";

export type GameState = {
  position: Position[];
  turn: Turn;
  movesList: string[];
  candidateMoves: CandidateMoves;
  status: GameStatus;
  promotion: { from: SquareCoords; to: SquareCoords } | null;
  castlingDirections: AllCastlingDirections;
  castlingHistory: AllCastlingDirections[];
  started: boolean;
  resultDismissed: boolean;
};

export type MovePayload = {
  newPosition: Position;
  notation: string;
  castlingDirections: AllCastlingDirections;
  status: GameStatus;
};

type Action<T extends string, P = undefined> = P extends undefined
  ? { type: T }
  : { type: T; payload: P };

export type GameAction =
  | Action<"START_GAME">
  | Action<"DISMISS_RESULT">
  | Action<"MOVE", MovePayload>
  | Action<"GENERATE_CANDIDATE_MOVES", CandidateMoves>
  | Action<"CLEAR_CANDIDATE_MOVES">
  | Action<"PROMOTION_OPEN", { from: SquareCoords; to: SquareCoords }>
  | Action<"RESIGN", Turn>
  | Action<"NEW_GAME", GameState>
  | Action<"TAKE_BACK">;

export type PromotionOptions = (typeof promotionOptions)[number];

export interface MovesProps {
  position: Position;
  previousPosition?: Position;
  castlingDirections?: CastlingDirections;
  piece?: Piece;
  rank: number;
  file: number;
  square?: SquareCoords;
  promotsTo?: PromotionOptions;
}

export const UserRole = {
  USER: "USER",
  ADMIN: "ADMIN",
  SUPERADMIN: "SUPERADMIN",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];
