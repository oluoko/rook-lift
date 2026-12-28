"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, RotateCcw } from "lucide-react";
import { recordReview } from "@/actions/repertoire";
import ChessBoard from "@/components/board/chess-board";
import CoachCard from "@/components/coach/coach-card";
import { useMistakeCoach, useMoveNotes } from "@/components/coach/use-coach";
import { formatMoves, uciToSan } from "@/components/openings/groups";
import { INTERVALS } from "@/components/openings/status";
import { Button, buttonVariants } from "@/components/ui/button";
import { playSound } from "@/lib/sounds";

const REPLY_DELAY = 600;

export default function Drill({
  id,
  color,
  moves,
  box,
  isDue,
}: {
  id: string;
  color: "w" | "b";
  moves: string[];
  box: number;
  isDue: boolean;
}) {
  const [initial] = useState({ box, isDue });
  const [learning, setLearning] = useState(box === 0);
  const [step, setStep] = useState(0);
  const [viewPly, setViewPly] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [sans] = useState(() => uciToSan(moves.join(" ")));
  const coach = useMoveNotes(undefined, moves, true);
  const { mistake, explain } = useMistakeCoach();

  const done = step === moves.length;
  const myTurn = !done && step % 2 === (color === "w" ? 0 : 1);
  const ply = viewPly ?? step;
  const isLive = ply === step;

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
    void explain({
      moves: moves.slice(0, step),
      attempted: uci,
      expected: moves[step],
    });
  };

  const feedback = () => {
    if (done && learning)
      return ["Line complete", "Now play it again from memory."];
    if (done && failed)
      return [
        "Finished, with slips",
        "This line stays in your queue. Try once more.",
      ];
    if (done) {
      const days = INTERVALS[Math.min(initial.box + 1, INTERVALS.length - 1)];
      return [
        "Clean run!",
        initial.isDue
          ? `See it again in ${days} ${days === 1 ? "day" : "days"}.`
          : "Extra practice. Your review date stays the same.",
      ];
    }
    if (wrong)
      return [
        "Not this line",
        `The move here is ${sans[step]}. Play it to continue.`,
      ];
    if (!myTurn) return ["Watch the reply", "Think about what it threatens."];
    if (learning)
      return [
        `Play ${sans[step]}`,
        "Follow the arrow and notice what the move does.",
      ];
    return ["Your move", "What does your repertoire play here?"];
  };

  const [title, detail] = feedback();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>{learning ? "Learning" : "Testing"}</span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-emerald-500 transition-[width]"
            style={{ width: `${(step / moves.length) * 100}%` }}
          />
        </div>
        <span className="tabular-nums">
          {step}/{moves.length}
        </span>
      </div>

      <div className="-mx-4 md:mx-0">
        <ChessBoard
          moves={moves.slice(0, step)}
          ply={ply}
          onPlyChange={(target) => setViewPly(target === step ? null : target)}
          onMove={onMove}
          movable={myTurn && isLive}
          flipped={color === "b"}
          suggestion={
            myTurn && isLive && (learning || wrong) ? moves[step] : undefined
          }
        />
      </div>

      <div aria-live="polite" className="rounded-xl border bg-card p-3">
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-muted-foreground">{detail}</p>
        {step > 0 && (
          <p className="pt-2 text-sm">{formatMoves(sans.slice(0, step))}</p>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {done ? (
          <>
            <Button onClick={() => restart(false)}>
              <EyeOff />
              {learning ? "Test me now" : "Test again"}
            </Button>
            <Button variant="outline" onClick={() => restart(true)}>
              <Eye />
              Walk through it
            </Button>
          </>
        ) : (
          <>
            <Button variant="outline" onClick={() => restart(!learning)}>
              {learning ? <EyeOff /> : <Eye />}
              {learning ? "Hide the arrows" : "Show me the line"}
            </Button>
            <Button
              variant="outline"
              disabled={step === 0}
              onClick={() => restart(learning)}
            >
              <RotateCcw />
              Start over
            </Button>
          </>
        )}
        <Link
          href={`/openings/practice?skip=${id}`}
          prefetch={false}
          className={buttonVariants({
            variant: done && !learning ? "default" : "outline",
          })}
        >
          Next line
          <ArrowRight />
        </Link>
      </div>

      {wrong && mistake?.at === step && (
        <CoachCard title="Why not that move?" text={mistake.text} />
      )}

      {(learning || done) && coach.notes?.[ply - 1] && (
        <CoachCard
          title={`About ${sans[ply - 1]}`}
          text={coach.notes[ply - 1]}
        />
      )}

      {learning && myTurn && isLive && coach.notes?.[step] && (
        <CoachCard
          title={`Your reply: ${sans[step]}`}
          text={coach.notes[step]}
        />
      )}

      {!coach.notes && coach.status && (
        <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
          <p>{coach.status}</p>
          <Button variant="outline" size="sm" onClick={coach.retry}>
            Retry
          </Button>
        </div>
      )}
    </div>
  );
}
