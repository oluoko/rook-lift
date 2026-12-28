import { Chess, type Color, type Square } from "chess.js";

export type Engine = { cp?: number; mate?: number; pv: string[] };

const NAMES: Record<string, string> = {
  p: "pawn",
  n: "knight",
  b: "bishop",
  r: "rook",
  q: "queen",
  k: "king",
};

export const toMove = (uci: string) => ({
  from: uci.slice(0, 2),
  to: uci.slice(2, 4),
  promotion: uci[4],
});

const value = ({ cp, mate }: Engine) =>
  mate !== undefined ? Math.sign(mate) * 10000 : (cp ?? 0);

export function classify(before: Engine, after: Engine, mover: Color) {
  const loss = (value(before) - value(after)) * (mover === "w" ? 1 : -1);

  if (loss > 250) return "Blunder";
  if (loss > 120) return "Mistake";
  if (loss > 60) return "Inaccuracy";
  return "Good move";
}

const toSanLine = (fen: string, pv: string[]) => {
  const chess = new Chess(fen);
  const line: string[] = [];

  for (const uci of pv.slice(0, 4)) {
    try {
      line.push(chess.move(toMove(uci)).san);
    } catch {
      break;
    }
  }

  return line.join(" ");
};

const describeScore = ({ cp, mate }: Engine) =>
  mate !== undefined
    ? `forced mate for ${mate > 0 ? "White" : "Black"}`
    : `${((cp ?? 0) / 100).toFixed(1)} (positive favours White)`;

const label = (chess: Chess, square: Square) =>
  `${NAMES[chess.get(square)!.type]} on ${square}`;

const piecesOf = (chess: Chess, color: Color) =>
  chess
    .board()
    .flat()
    .flatMap((cell) => (cell?.color === color ? [cell.square] : []));

const loosePieces = (chess: Chess, color: Color) =>
  piecesOf(chess, color)
    .filter(
      (square) =>
        chess.get(square)!.type !== "k" &&
        chess.attackers(square, color === "w" ? "b" : "w").length > 0 &&
        chess.attackers(square, color).length === 0,
    )
    .map((square) => label(chess, square));

export function describeMove(
  fen: string,
  uci: string,
  before?: Engine,
  after?: Engine,
  revealBest = true,
) {
  const chess = new Chess(fen);
  const move = chess.move(toMove(uci));
  const enemy = move.color === "w" ? "b" : "w";
  const attacked = piecesOf(chess, enemy)
    .filter((square) => chess.attackers(square, move.color).includes(move.to))
    .map((square) => label(chess, square));
  const list = (items: string[]) => items.join(", ") || "none";

  return [
    `${move.color === "w" ? "White" : "Black"} plays ${move.san}: ${NAMES[move.piece]} ${move.from} to ${move.to}`,
    move.captured && `It captures a ${NAMES[move.captured]}`,
    chess.isCheckmate()
      ? "It is checkmate"
      : chess.inCheck() && "It gives check",
    `The moved piece now attacks: ${list(attacked)}`,
    `Attacked and undefended afterwards, mover: ${list(loosePieces(chess, move.color))}`,
    `Attacked and undefended afterwards, opponent: ${list(loosePieces(chess, enemy))}`,
    before &&
      after &&
      `Stockfish verdict: ${classify(before, after, move.color)}`,
    before && `Score before: ${describeScore(before)}`,
    after && `Score after: ${describeScore(after)}`,
    before?.pv[0] === uci && "This was Stockfish's first choice",
    revealBest &&
      before &&
      before.pv[0] !== uci &&
      `Stockfish's choice instead: ${toSanLine(fen, before.pv)}`,
    after &&
      `Stockfish's best continuation now: ${toSanLine(chess.fen(), after.pv) || "game over"}`,
  ]
    .filter(Boolean)
    .join("\n");
}
