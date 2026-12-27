import { replay } from "@/lib/engine/game";
import type { Piece, Position, Turn } from "@/lib/types";
import { cn } from "@/lib/utils";

const VALUES: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

const getLead = (position: Position, color: Turn) =>
  position
    .flat()
    .reduce(
      (total, cell) =>
        cell === " "
          ? total
          : total + (cell[0] === color ? VALUES[cell[1]] : -VALUES[cell[1]]),
      0,
    );

export default function CapturedPieces({
  history,
  by,
}: {
  history: Position[];
  by: Turn;
}) {
  const victim = by === "w" ? "b" : "w";
  const captured = replay(history)
    .history({ verbose: true })
    .flatMap((move) =>
      move.color === by && move.captured ? [move.captured] : [],
    )
    .sort((a, b) => VALUES[a] - VALUES[b]);
  const lead = getLead(history[history.length - 1], by);

  return (
    <div className="flex h-6 items-center px-1">
      {captured.map((type, i) => (
        <span
          key={i}
          className={cn(
            "piece size-5 bg-contain bg-center bg-no-repeat",
            i > 0 && (captured[i - 1] === type ? "-ml-2.5" : "ml-0.5"),
            `${victim}${type}` as Piece,
          )}
        />
      ))}
      {lead > 0 && (
        <span className="ml-2 text-sm font-semibold text-muted-foreground">
          +{lead}
        </span>
      )}
    </div>
  );
}
