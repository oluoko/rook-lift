"use client";

import { useEffect, useRef } from "react";
import IconMove from "@/components/control/icon-move";
import { useBoardContext } from "@/context/board-context";
import type { GameState } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useViewedPosition, useViewStore } from "@/hooks/ use-view";

const getOffset = (start: number, end: number, min: number, max: number) => {
  if (start < min) return start - min;
  if (end > max) return end - max;
  return 0;
};

export default function MovesList() {
  const { boardState } = useBoardContext() as { boardState: GameState };
  const { movesList } = boardState;
  const { ply } = useViewedPosition();
  const goTo = useViewStore((state) => state.goTo);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const move = list?.querySelector('[aria-current="step"]');
    if (!list || !move) return;

    const outer = list.getBoundingClientRect();
    const inner = move.getBoundingClientRect();

    list.scrollBy({
      left: getOffset(inner.left, inner.right, outer.left, outer.right),
      top: getOffset(inner.top, inner.bottom, outer.top, outer.bottom),
      behavior: "smooth",
    });
  }, [ply]);

  const turns = Array.from(
    { length: Math.ceil(movesList.length / 2) },
    (_, turn) => movesList.slice(turn * 2, turn * 2 + 2),
  );

  if (turns.length === 0) {
    return (
      <p className="py-4 text-sm text-muted-foreground md:flex-1">
        No moves yet. White to start.
      </p>
    );
  }

  return (
    <ol
      ref={listRef}
      className="thin-scrollbar flex shrink-0 gap-2 overflow-x-auto py-2 text-[1.05em] md:min-h-0 md:flex-1 md:shrink md:flex-col md:gap-0 md:overflow-y-auto md:overflow-x-hidden"
    >
      {turns.map((turn, turnIndex) => (
        <li
          key={turnIndex}
          className="grid shrink-0 grid-cols-[2rem_minmax(5rem,1fr)_minmax(5rem,1fr)] items-center gap-1 rounded-md px-1 py-0.5 md:even:bg-primary/5"
        >
          <span className="text-right text-sm tabular-nums text-muted-foreground">
            {turnIndex + 1}.
          </span>

          {turn.map((move, side) => {
            const movePly = turnIndex * 2 + side + 1;
            const isViewed = movePly === ply;

            return (
              <button
                key={side}
                type="button"
                aria-current={isViewed ? "step" : undefined}
                className={cn(
                  "flex items-center gap-1 rounded-md px-2 py-1 text-left transition-colors hover:bg-primary/15",
                  isViewed &&
                    "bg-primary/25 font-semibold ring-1 ring-primary/60",
                )}
                onClick={() => goTo(movePly, movesList.length)}
              >
                <IconMove move={move} />
              </button>
            );
          })}
        </li>
      ))}
    </ol>
  );
}
