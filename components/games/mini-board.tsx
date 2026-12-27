import type { Chess } from "chess.js";
import { DARK, LIGHT } from "@/components/board/bits/square";
import { cn } from "@/lib/utils";

export default function MiniBoard({
  board,
  className,
}: {
  board: ReturnType<Chess["board"]>;
  className?: string;
}) {
  return (
    <div
      className={cn("grid aspect-square grid-cols-8 grid-rows-8", className)}
    >
      {board.flat().map((cell, i) => (
        <div
          key={i}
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
