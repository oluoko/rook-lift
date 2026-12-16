import { LEVELS, type Level } from "@/lib/engine/levels";

import type { GameState, GameStatus, Turn } from "@/lib/types";
import { replay } from "@/lib/engine/game";

const RESULTS: Partial<Record<GameStatus, string>> = {
  "white-wins": "1-0",
  "black-resigns": "1-0",
  "black-wins": "0-1",
  "white-resigns": "0-1",
  stalemate: "1/2-1/2",
  insufficient: "1/2-1/2",
  repetition: "1/2-1/2",
  "fifty-moves": "1/2-1/2",
};

interface Opponent {
  enabled: boolean;
  playerColor: Turn;
  level: Level;
}

export function buildPgn(
  { position, status }: GameState,
  { enabled, playerColor, level }: Opponent,
) {
  const chess = replay(position);

  const engine = `Stockfish (${LEVELS[level].label})`;
  const nameFor = (color: Turn) => {
    if (!enabled) return color === "w" ? "White" : "Black";
    return color === playerColor ? "You" : engine;
  };

  chess.setHeader("Event", "Rook Lift game");
  chess.setHeader(
    "Date",
    new Date().toISOString().slice(0, 10).replaceAll("-", "."),
  );
  chess.setHeader("White", nameFor("w"));
  chess.setHeader("Black", nameFor("b"));
  chess.setHeader("Result", RESULTS[status] ?? "*");

  return chess.pgn();
}

export function downloadPgn(state: GameState, opponent: Opponent) {
  const blob = new Blob([buildPgn(state, opponent)], {
    type: "application/x-chess-pgn",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "rook-lift-game.pgn";
  link.click();
  URL.revokeObjectURL(url);
}
