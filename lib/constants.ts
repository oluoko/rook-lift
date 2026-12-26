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
  orange: "rgba(255, 170, 0, 0.82)",
  green: "rgba(21, 120, 27, 0.82)",
  red: "rgba(220, 40, 40, 0.82)",
  blue: "rgba(0, 120, 215, 0.82)",
};
