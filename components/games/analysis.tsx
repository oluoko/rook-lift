"use client";

import { useEffect, useState } from "react";
import { Chess } from "chess.js";
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import MiniBoard from "@/components/games/mini-board";
import { Button } from "@/components/ui/button";
import { buildArrowPoints } from "@/lib/arrows";
import { COLORS } from "@/lib/constants";
import { analyse, type Evaluation } from "@/lib/engine/analyse";
import { parseUciMove } from "@/lib/engine/uci";
import { getOpeningName } from "@/lib/openings";

const getPositions = (pgn: string) => {
  const chess = new Chess();
  chess.loadPgn(pgn);
  const moves = chess.history({ verbose: true });

  return {
    fens: [new Chess().fen(), ...moves.map((move) => move.after)],
    sans: moves.map((move) => move.san),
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
  const [{ fens, sans }] = useState(() => getPositions(pgn));
  const [ply, setPly] = useState(0);
  const [result, setResult] = useState<Evaluation | null>(null);
  const last = fens.length - 1;
  const fen = fens[ply];
  const chess = new Chess(fen);
  const isOver = chess.isGameOver();
  const evaluation = result?.fen === fen ? result : null;
  const best = evaluation ? parseUciMove(evaluation.best) : null;

  useEffect(() => {
    if (new Chess(fen).isGameOver()) return;
    return analyse(fen, setResult);
  }, [fen]);

  const steps = [
    { label: "First position", Icon: ChevronFirst, target: 0 },
    { label: "Previous move", Icon: ChevronLeft, target: Math.max(ply - 1, 0) },
    { label: "Next move", Icon: ChevronRight, target: Math.min(ply + 1, last) },
    { label: "Latest position", Icon: ChevronLast, target: last },
  ];

  const status = () => {
    if (isOver) return chess.isCheckmate() ? "Checkmate" : "Draw";
    if (!evaluation) return "Thinking…";
    return `${describe(evaluation)} · depth ${evaluation.depth}`;
  };

  return (
    <div className="-mx-4 flex flex-col items-center gap-3 md:mx-0 md:p-4">
      <div className="flex w-full flex-col gap-2 md:w-[min(90vw,70dvh)]">
        <p className="px-2 text-sm font-semibold">
          {getOpeningName(sans.slice(0, ply))}
        </p>

        <div className="h-3 bg-neutral-800" aria-hidden="true">
          <div
            className="h-full bg-neutral-100 transition-[width]"
            style={{ width: `${evaluation ? whiteShare(evaluation) : 50}%` }}
          />
        </div>

        <div className="relative">
          <MiniBoard board={chess.board()} />
          {best && (
            <svg
              viewBox="0 0 800 800"
              className="pointer-events-none absolute inset-0 size-full opacity-80"
              aria-hidden="true"
            >
              <polygon
                points={buildArrowPoints(best, false)}
                fill={COLORS.blue}
              />
            </svg>
          )}
        </div>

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

      <div className="flex gap-2">
        {steps.map(({ label, Icon, target }) => (
          <Button
            key={label}
            variant="outline"
            aria-label={label}
            onClick={() => setPly(target)}
          >
            <Icon />
          </Button>
        ))}
      </div>
    </div>
  );
}
