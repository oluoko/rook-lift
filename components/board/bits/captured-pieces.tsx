import type { Piece, Turn } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function CapturedPieces({
  color,
  types,
  lead,
}: {
  color: Turn;
  types: string[];
  lead: number;
}) {
  return (
    <div className="flex h-6 items-center px-1">
      {types.map((type, i) => (
        <span
          key={i}
          className={cn(
            "piece size-5 bg-contain bg-center bg-no-repeat",
            i > 0 && (types[i - 1] === type ? "-ml-2.5" : "ml-0.5"),
            `${color}${type}` as Piece,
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
