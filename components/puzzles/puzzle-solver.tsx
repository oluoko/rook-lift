"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Chess, type Square } from "chess.js";
import { recordAttempt } from "@/actions/puzzles";
import MiniBoard from "@/components/games/mini-board";
import PromotionBox from "@/components/popup/promotion-box";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const REPLY_DELAY = 600;

const toMove = (uci: string) => ({
  from: uci.slice(0, 2),
  to: uci.slice(2, 4),
  promotion: uci[4],
});

export default function PuzzleSolver({
  id,
  fen,
  moves,
  nextHref,
}: {
  id: string;
  fen: string;
  moves: string[];
  nextHref: string;
}) {
  const [step, setStep] = useState(0);
  const [mate, setMate] = useState<string | null>(null);
  const [selected, setSelected] = useState<Square | null>(null);
  const [promoting, setPromoting] = useState<[Square, Square] | null>(null);
  const [wrong, setWrong] = useState(false);
  const [failed, setFailed] = useState(false);

  const color = new Chess(fen).turn() === "w" ? "b" : "w";
  const played = mate ? [...moves.slice(0, step), mate] : moves.slice(0, step);
  const chess = new Chess(fen);
  played.forEach((move) => chess.move(toMove(move)));

  const solved = mate !== null || step === moves.length;
  const opponentToMove = !solved && step % 2 === 0;
  const targets: string[] = selected
    ? chess.moves({ square: selected, verbose: true }).map((move) => move.to)
    : [];
  const last = played.length > 0 ? toMove(played[played.length - 1]) : null;
  const flipped = color === "b";

  useEffect(() => {
    if (!opponentToMove) return;

    const timer = setTimeout(() => setStep(step + 1), REPLY_DELAY);
    return () => clearTimeout(timer);
  }, [opponentToMove, step]);

  const fail = () => {
    if (!failed) void recordAttempt(id, false);
    setFailed(true);
  };

  const succeed = () => {
    if (!failed) void recordAttempt(id, true);
  };

  const tryMove = (from: Square, to: Square, promotion = "") => {
    const uci = `${from}${to}${promotion}`;
    const next = new Chess(chess.fen());
    next.move(toMove(uci));

    const expected = uci === moves[step];
    setSelected(null);
    setPromoting(null);
    setWrong(!expected && !next.isCheckmate());

    if (expected) {
      setStep(step + 1);
      if (step + 1 === moves.length) succeed();
    } else if (next.isCheckmate()) {
      setMate(uci);
      succeed();
    } else {
      fail();
    }
  };

  const select = (square: Square) => {
    if (solved || opponentToMove || promoting) return;

    if (selected && targets.includes(square)) {
      const isPawn = chess.get(selected)?.type === "p";
      if (isPawn && /[18]$/.test(square)) setPromoting([selected, square]);
      else tryMove(selected, square);
      return;
    }

    setSelected(chess.get(square)?.color === color ? square : null);
  };

  const hint = () => {
    setSelected(moves[step].slice(0, 2) as Square);
    fail();
  };

  const message = () => {
    if (solved) return failed ? "Solved, with help" : "Solved!";
    if (wrong) return "Not quite. Try again.";
    return `${color === "w" ? "White" : "Black"} to move`;
  };

  const squares = Array.from({ length: 64 }, (_, i) => {
    const index = flipped ? 63 - i : i;
    return `${"abcdefgh"[index % 8]}${8 - Math.floor(index / 8)}` as Square;
  });

  return (
    <div className="flex flex-col gap-3">
      <div className="relative -mx-4 md:mx-0">
        <MiniBoard board={chess.board()} flipped={flipped} />

        <div className="absolute inset-0 grid grid-cols-8 grid-rows-8">
          {squares.map((square) => (
            <button
              key={square}
              type="button"
              aria-label={square}
              onClick={() => select(square)}
              className={cn(
                "square touch-manipulation",
                (last?.from === square || last?.to === square) && "last-move",
                selected === square && "ring-4 ring-inset ring-yellow-400",
                targets.includes(square) &&
                  (chess.get(square) ? "attacking" : "highlight"),
              )}
            />
          ))}
        </div>

        {promoting && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40">
            <PromotionBox
              color={color}
              onSelect={(option) => tryMove(...promoting, option)}
              onCancel={() => setPromoting(null)}
            />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2">
        <p aria-live="polite" className="font-semibold">
          {message()}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            disabled={solved || opponentToMove}
            onClick={hint}
          >
            Hint
          </Button>
          <Link
            href={nextHref}
            prefetch={false}
            className={buttonVariants({
              variant: solved ? "default" : "outline",
            })}
          >
            {solved ? "Next puzzle" : "Skip"}
          </Link>
        </div>
      </div>
    </div>
  );
}
