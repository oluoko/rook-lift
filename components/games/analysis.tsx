"use client";

import { useEffect, useState } from "react";
import { Chess } from "chess.js";
import ChessBoard from "@/components/board/chess-board";
import { analyse, type Evaluation } from "@/lib/engine/analyse";
import { getOpeningName } from "@/lib/openings";

const getPositions = (pgn: string) => {
  const chess = new Chess();
  chess.loadPgn(pgn);
  const history = chess.history({ verbose: true });

  return {
    fens: [new Chess().fen(), ...history.map((move) => move.after)],
    moves: history.map((move) => move.lan),
    sans: history.map((move) => move.san),
  };
};

const toSan = (fen: string, uci: string) =>
  new Chess(fen).move({
    from: uci.slice(0, 2),
    to: uci.slice(2, 4),
    promotion: uci[4],
  }).san;

const describe = ({ cp, mate }: Evaluation) => {
  if (mate !== undefined) {
    return `${mate > 0 ? "White" : "Black"} mates in ${Math.abs(mate)}`;
  }
  const pawns = (cp ?? 0) / 100;
  return `${pawns > 0 ? "+" : ""}${pawns.toFixed(1)}`;
};

const whiteShare = ({ cp, mate }: Evaluation) => {
  if (mate !== undefined) return mate > 0 ? 100 : 0;
  return 100 / (1 + Math.exp(-0.004 * (cp ?? 0)));
};

export default function Analysis({ pgn }: { pgn: string }) {
  const [{ fens, moves, sans }] = useState(() => getPositions(pgn));
  const [ply, setPly] = useState(0);
  const [result, setResult] = useState<Evaluation | null>(null);
  const fen = fens[ply];
  const chess = new Chess(fen);
  const isOver = chess.isGameOver();
  const evaluation = result?.fen === fen ? result : null;

  useEffect(() => {
    if (new Chess(fen).isGameOver()) return;
    return analyse(fen, setResult);
  }, [fen]);

  const status = () => {
    if (isOver) return chess.isCheckmate() ? "Checkmate" : "Draw";
    if (!evaluation) return "Thinking…";
    return `${describe(evaluation)} · depth ${evaluation.depth}`;
  };

  return (
    <div className="-mx-4 flex flex-col gap-2 md:mx-auto md:w-full md:max-w-[65dvh] md:p-4">
      <p className="px-2 text-sm font-semibold">
        {getOpeningName(sans.slice(0, ply))}
      </p>

      <div className="h-3 bg-neutral-800" aria-hidden="true">
        <div
          className="h-full bg-neutral-100 transition-[width]"
          style={{ width: `${evaluation ? whiteShare(evaluation) : 50}%` }}
        />
      </div>

      <ChessBoard
        moves={moves}
        ply={ply}
        onPlyChange={setPly}
        suggestion={evaluation?.best}
      />

      <div className="flex justify-between px-2 text-sm">
        <p>
          {ply === 0
            ? "Start"
            : `${Math.ceil(ply / 2)}${ply % 2 ? "." : "..."} ${sans[ply - 1]}`}
        </p>
        <p>{status()}</p>
      </div>
      <p className="min-h-5 px-2 text-sm text-muted-foreground">
        {evaluation && `Best move: ${toSan(fen, evaluation.best)}`}
      </p>
    </div>
  );
}
