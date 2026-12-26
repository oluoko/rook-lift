"use client";

import { useState, type PointerEvent, type ReactNode } from "react";
import { useViewedPosition } from "@/hooks/ use-view";
import { buildArrowPoints, isSameSquare } from "@/lib/arrows";
import { COLORS } from "@/lib/constants";
import type { Arrow, ArrowColor, Position, SquareCoords } from "@/lib/types";

const pickColor = (e: PointerEvent): ArrowColor => {
  if (e.shiftKey) return "green";
  if (e.ctrlKey) return "red";
  if (e.altKey) return "blue";
  return "orange";
};

export default function ArrowLayer({
  flipped,
  children,
}: {
  flipped: boolean;
  children: ReactNode;
}) {
  const { position } = useViewedPosition();
  const [drawn, setDrawn] = useState<{ position: Position; arrows: Arrow[] }>({
    position,
    arrows: [],
  });
  const [draft, setDraft] = useState<Arrow | null>(null);
  const arrows = drawn.position === position ? drawn.arrows : [];

  const squareAt = (e: PointerEvent<HTMLDivElement>): SquareCoords | null => {
    const { width, left, top } = e.currentTarget.getBoundingClientRect();
    const col = Math.floor(((e.clientX - left) / width) * 8);
    const row = Math.floor(((e.clientY - top) / width) * 8);
    if (col < 0 || col > 7 || row < 0 || row > 7) return null;

    return { rank: flipped ? row : 7 - row, file: flipped ? 7 - col : col };
  };

  const toggle = (arrow: Arrow) => {
    const matches = (other: Arrow) =>
      isSameSquare(other.from, arrow.from) && isSameSquare(other.to, arrow.to);
    const existing = arrows.find(matches);
    const others = arrows.filter((other) => !matches(other));

    setDrawn({
      position,
      arrows: existing?.color === arrow.color ? others : [...others, arrow],
    });
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button === 0) setDrawn({ position, arrows: [] });
    if (e.button !== 2) return;

    const square = squareAt(e);
    if (!square) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    setDraft({ from: square, to: square, color: pickColor(e) });
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draft) return;

    const square = squareAt(e);
    if (square && !isSameSquare(square, draft.to)) {
      setDraft({ ...draft, to: square });
    }
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 2 || !draft) return;
    setDraft(null);

    const to = squareAt(e);
    if (to && !isSameSquare(draft.from, to)) toggle({ ...draft, to });
  };

  return (
    <div
      className="relative size-full"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => setDraft(null)}
      onContextMenu={(e) => e.preventDefault()}
    >
      {children}
      <svg
        viewBox="0 0 800 800"
        className="pointer-events-none absolute inset-0 z-40 size-full"
        aria-hidden="true"
      >
        {[...arrows, ...(draft ? [draft] : [])].map((arrow, i) => (
          <polygon
            key={i}
            points={buildArrowPoints(arrow, flipped)}
            fill={COLORS[arrow.color ?? "orange"]}
          />
        ))}
      </svg>
    </div>
  );
}
