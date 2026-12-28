"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { recordReview } from "@/actions/repertoire";
import ChessBoard from "@/components/board/chess-board";
import Explain from "@/components/ai/explain";
import { Button, buttonVariants } from "@/components/ui/button";
import { playSound } from "@/lib/sounds";

const REPLY_DELAY = 600;

export default function Drill({
  id,
  color,
  moves,
  isNew,
}: {
  id: string;
  color: "w" | "b";
  moves: string[];
  isNew: boolean;
}) {
  const [learning, setLearning] = useState(isNew);
  const [step, setStep] = useState(0);
  const [viewPly, setViewPly] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const [wrong, setWrong] = useState(false);

  const done = step === moves.length;
  const myTurn = !done && step % 2 === (color === "w" ? 0 : 1);
  const ply = viewPly ?? step;
  const isLive = ply === step;
  const showAnswer = myTurn && isLive && (learning || wrong);

  const advance = () => {
    const next = step + 1;
    playSound(next === moves.length ? "solved" : "move");
    setStep(next);
    setWrong(false);
    if (next === moves.length && !learning) void recordReview(id, !failed);
  };

  const restart = (learn: boolean) => {
    setLearning(learn);
    setStep(0);
    setViewPly(null);
    setFailed(false);
    setWrong(false);
  };

  useEffect(() => {
    if (done || myTurn) return;

    const timer = setTimeout(advance, REPLY_DELAY);
    return () => clearTimeout(timer);
  });

  const onMove = (uci: string) => {
    if (uci === moves[step]) return advance();

    playSound("wrong");
    setWrong(true);
    setFailed(true);
  };

  const message = () => {
    if (done) {
      if (learning) return "Line complete. Now try it from memory.";
      return failed ? "Finished. It'll come up again today." : "Perfect!";
    }
    if (wrong) return "Not your repertoire move. Follow the arrow.";
    return learning ? "Play the move shown" : "Play your move";
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="-mx-4 md:mx-0">
        <ChessBoard
          moves={moves.slice(0, step)}
          ply={ply}
          onPlyChange={(target) => setViewPly(target === step ? null : target)}
          onMove={onMove}
          movable={myTurn && isLive}
          flipped={color === "b"}
          suggestion={showAnswer ? moves[step] : undefined}
        />
      </div>

      <p aria-live="polite" className="font-semibold">
        {message()}
      </p>

      <Explain request={{ moves: moves.slice(0, ply) }} />

      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => restart(true)}>
          Learn
        </Button>
        <Button variant="outline" onClick={() => restart(false)}>
          Test me
        </Button>
        <Link
          href={`/openings/practice?skip=${id}`}
          prefetch={false}
          className={buttonVariants()}
        >
          Next due line
        </Link>
      </div>
    </div>
  );
}
