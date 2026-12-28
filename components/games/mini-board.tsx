import type { Chess } from "chess.js";
import { DARK, LIGHT } from "@/components/board/bits/square";
import { cn } from "@/lib/utils";

const getSquare = (index: number) =>
  `${"abcdefgh"[index % 8]}${8 - Math.floor(index / 8)}`;

export default function MiniBoard({
  board,
  className,
  flipped = false,
  marked = [],
}: {
  board: ReturnType<Chess["board"]>;
  className?: string;
  flipped?: boolean;
  marked?: string[];
}) {
  const cells = flipped ? board.flat().reverse() : board.flat();

  return (
    <div
      className={cn("grid aspect-square grid-cols-8 grid-rows-8", className)}
    >
      {cells.map((cell, i) => (
        <div
          key={i}
          className={cn(
            marked.includes(getSquare(flipped ? 63 - i : i)) &&
              "square last-move",
          )}
          style={{
            backgroundColor: (Math.floor(i / 8) + i) % 2 ? DARK : LIGHT,
          }}
        >
          {cell && (
            <div
              className={cn(
                "piece size-full bg-contain bg-center bg-no-repeat",
                `${cell.color}${cell.type}`,
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
