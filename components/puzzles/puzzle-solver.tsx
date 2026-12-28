"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Chess } from "chess.js";
import { recordAttempt } from "@/actions/puzzles";
import ChessBoard from "@/components/board/chess-board";
import CoachCard from "@/components/coach/coach-card";
import { useMistakeCoach, useMoveNotes } from "@/components/coach/use-coach";
import { Button, buttonVariants } from "@/components/ui/button";
import { getMoveSound, playSound } from "@/lib/sounds";

const REPLY_DELAY = 600;

const toMove = (uci: string) => ({
  from: uci.slice(0, 2),
  to: uci.slice(2, 4),
  promotion: uci[4],
});

const after = (fen: string, moves: string[]) => {
  const chess = new Chess(fen);
  moves.forEach((move) => chess.move(toMove(move)));
  return chess;
};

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
  const [viewPly, setViewPly] = useState<number | null>(null);
  const [hint, setHint] = useState<{ step: number; square: string } | null>(
    null,
  );
  const [wrong, setWrong] = useState(false);
  const [failed, setFailed] = useState(false);

  const color = new Chess(fen).turn() === "w" ? "b" : "w";
  const { mistake, explain } = useMistakeCoach();
  const played = useMemo(
    () => (mate ? [...moves.slice(0, step), mate] : moves.slice(0, step)),
    [moves, step, mate],
  );
  const ply = viewPly ?? played.length;
  const isLive = ply === played.length;
  const solved = mate !== null || step === moves.length;
  const opponentToMove = !solved && step % 2 === 0;
  const coach = useMoveNotes(fen, moves, solved);

  useEffect(() => {
    if (!opponentToMove) return;

    const timer = setTimeout(() => {
      const chess = after(fen, moves.slice(0, step));
      playSound(getMoveSound(chess.move(toMove(moves[step])).san));
      setStep(step + 1);
    }, REPLY_DELAY);

    return () => clearTimeout(timer);
  }, [opponentToMove, step, fen, moves]);

  const fail = () => {
    if (!failed) void recordAttempt(id, false);
    setFailed(true);
  };

  const succeed = () => {
    playSound("solved");
    if (!failed) void recordAttempt(id, true);
  };

  const tryMove = (uci: string) => {
    const chess = after(fen, played);
    const { san } = chess.move(toMove(uci));
    const expected = uci === moves[step];
    setWrong(!expected && !chess.isCheckmate());

    if (expected) {
      setStep(step + 1);
      if (step + 1 === moves.length) succeed();
      else playSound(getMoveSound(san));
    } else if (chess.isCheckmate()) {
      setMate(uci);
      succeed();
    } else {
      playSound("wrong");
      fail();
      void explain({ startFen: fen, moves: played, attempted: uci });
    }
  };

  const showHint = () => {
    setViewPly(null);
    setHint({ step, square: moves[step].slice(0, 2) });
    fail();
  };

  const message = () => {
    if (solved) return failed ? "Solved, with help" : "Solved!";
    if (wrong) return "Not quite. Try again.";
    return `${color === "w" ? "White" : "Black"} to move`;
  };

  return (
    <div className="-mx-4 flex flex-col gap-2 md:mx-0">
      <ChessBoard
        startFen={fen}
        moves={played}
        ply={ply}
        onPlyChange={(target) =>
          setViewPly(target === played.length ? null : target)
        }
        onMove={tryMove}
        movable={isLive && !solved && !opponentToMove}
        flipped={color === "b"}
        hint={isLive && hint?.step === step ? hint.square : undefined}
      />

      <div className="flex items-center justify-between gap-2 px-4 md:px-0">
        <p aria-live="polite" className="font-semibold">
          {message()}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            disabled={solved || opponentToMove}
            onClick={showHint}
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

      <div className="flex flex-col gap-2 px-4 md:px-0">
        {wrong && !solved && mistake?.at === played.length && (
          <CoachCard title="Why that doesn't work" text={mistake.text} />
        )}
        {solved && coach.notes?.[ply - 1] && (
          <CoachCard title="About this move" text={coach.notes[ply - 1]} />
        )}
        {solved && (
          <p className="text-sm text-muted-foreground">
            {coach.notes
              ? "Step back through the moves to read why each one works."
              : coach.status}
          </p>
        )}
      </div>
    </div>
  );
}
