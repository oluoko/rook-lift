"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { useViewedPosition } from "@/hooks/ use-view";
import { buildArrowPoints, isSameSquare, squareCenter } from "@/lib/arrows";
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
  board,
  children,
}: {
  flipped: boolean;
  board: ReactNode;
  children: ReactNode;
}) {
  const { position } = useViewedPosition();
  const [drawn, setDrawn] = useState<{
    position: Position;
    arrows: Arrow[];
    marks: SquareCoords[];
  }>({ position, arrows: [], marks: [] });
  const pending = useRef<Omit<Arrow, "to"> | null>(null);
  const isCurrent = drawn.position === position;
  const arrows = isCurrent ? drawn.arrows : [];
  const marks = isCurrent ? drawn.marks : [];

  const squareAt = (e: PointerEvent<HTMLDivElement>): SquareCoords | null => {
    const { width, left, top } = e.currentTarget.getBoundingClientRect();
    const col = Math.floor(((e.clientX - left) / width) * 8);
    const row = Math.floor(((e.clientY - top) / width) * 8);
    if (col < 0 || col > 7 || row < 0 || row > 7) return null;

    return { rank: flipped ? row : 7 - row, file: flipped ? 7 - col : col };
  };

  const toggleMark = (square: SquareCoords) => {
    const others = marks.filter((mark) => !isSameSquare(mark, square));

    setDrawn({
      position,
      arrows,
      marks: others.length < marks.length ? others : [...marks, square],
    });
  };

  const toggleArrow = (arrow: Arrow) => {
    const matches = (other: Arrow) =>
      isSameSquare(other.from, arrow.from) && isSameSquare(other.to, arrow.to);
    const existing = arrows.find(matches);
    const others = arrows.filter((other) => !matches(other));

    setDrawn({
      position,
      marks,
      arrows: existing?.color === arrow.color ? others : [...others, arrow],
    });
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button === 0) setDrawn({ position, arrows: [], marks: [] });
    if (e.button !== 2) return;

    const square = squareAt(e);
    if (!square) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    pending.current = { from: square, color: pickColor(e) };
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = pending.current;
    if (e.button !== 2 || !start) return;
    pending.current = null;

    const to = squareAt(e);
    if (!to) return;

    if (isSameSquare(start.from, to)) toggleMark(to);
    else toggleArrow({ ...start, to });
  };

  return (
    <div
      className="relative size-full"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (pending.current = null)}
      onContextMenu={(e) => e.preventDefault()}
    >
      {board}
      <svg
        viewBox="0 0 800 800"
        className="pointer-events-none absolute inset-0 size-full"
        aria-hidden="true"
      >
        {marks.map((mark) => {
          const { x, y } = squareCenter(mark, flipped);

          return (
            <rect
              key={`${mark.rank}-${mark.file}`}
              x={x - 50}
              y={y - 50}
              width={100}
              height={100}
              fill={COLORS.red}
              fillOpacity={0.5}
            />
          );
        })}
      </svg>
      {children}
      <svg
        viewBox="0 0 800 800"
        className="pointer-events-none absolute inset-0 z-40 size-full"
        aria-hidden="true"
      >
        <g opacity={0.82}>
          {arrows.map((arrow, i) => (
            <polygon
              key={i}
              points={buildArrowPoints(arrow, flipped)}
              fill={COLORS[arrow.color ?? "orange"]}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
