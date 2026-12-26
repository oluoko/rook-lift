import { createPosition } from "@/hooks/use-position";
import { GameState } from "@/lib/types";

export const initialGameState: GameState = {
  position: [createPosition()],
  turn: "w",
  movesList: [],
  candidateMoves: [],
  status: "ongoing",
  promotion: null,
  castlingDirections: { w: "both", b: "both" },
  castlingHistory: [],
  started: false,
  resultDismissed: false,
};

export const COLORS: Record<string, string> = {
  orange: "rgb(255, 170, 0)",
  green: "rgb(21, 120, 27)",
  red: "rgb(220, 40, 40)",
  blue: "rgb(0, 120, 215)",
};
