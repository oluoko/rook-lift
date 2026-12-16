import { Chess } from "chess.js";
import { getUciMoves } from "@/lib/engine/uci";
import type { GameStatus, Position } from "@/lib/types";

export function replay(history: Position[]) {
  const chess = new Chess();

  getUciMoves(history).forEach((move) =>
    chess.move({
      from: move.slice(0, 2),
      to: move.slice(2, 4),
      promotion: move[4],
    }),
  );

  return chess;
}

export function getStatus(chess: Chess): GameStatus {
  if (chess.isCheckmate()) {
    return chess.turn() === "w" ? "black-wins" : "white-wins";
  }
  if (chess.isStalemate()) return "stalemate";
  if (chess.isInsufficientMaterial()) return "insufficient";
  if (chess.isThreefoldRepetition()) return "repetition";
  if (chess.isDrawByFiftyMoves()) return "fifty-moves";
  return "ongoing";
}
