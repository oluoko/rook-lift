import type { Arrow, SquareCoords } from "@/lib/types";

type Point = { x: number; y: number };

const START_GAP = 22;
const TIP_GAP = 14;
const SHAFT = 11;
const HEAD = 26;
const HEAD_LENGTH = 42;

const shift = (p: Point, d: Point, by: number): Point => ({
  x: p.x + d.x * by,
  y: p.y + d.y * by,
});

const unit = (a: Point, b: Point): Point => {
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  return { x: (b.x - a.x) / length, y: (b.y - a.y) / length };
};

const normal = ({ x, y }: Point): Point => ({ x: -y, y: x });

export const isSameSquare = (a: SquareCoords, b: SquareCoords) =>
  a.rank === b.rank && a.file === b.file;

export const squareCenter = (
  { rank, file }: SquareCoords,
  flipped: boolean,
): Point => ({
  x: (flipped ? 7 - file : file) * 100 + 50,
  y: (flipped ? rank : 7 - rank) * 100 + 50,
});

export function buildArrowPoints({ from, to }: Arrow, flipped: boolean) {
  if (isSameSquare(from, to)) return "";

  const a = squareCenter(from, flipped);
  const b = squareCenter(to, flipped);
  const dx = Math.abs(b.x - a.x);
  const dy = Math.abs(b.y - a.y);
  const isKnight = dx * dy === 20000;
  const corner = dx > dy ? { x: b.x, y: a.y } : { x: a.x, y: b.y };

  const u1 = unit(a, isKnight ? corner : b);
  const u2 = unit(isKnight ? corner : a, b);
  const n1 = normal(u1);
  const n2 = normal(u2);

  const start = shift(a, u1, START_GAP);
  const tip = shift(b, u2, -TIP_GAP);
  const neck = shift(tip, u2, -HEAD_LENGTH);
  const miter = { x: n1.x + n2.x, y: n1.y + n2.y };

  return [
    shift(start, n1, SHAFT),
    ...(isKnight ? [shift(corner, miter, SHAFT)] : []),
    shift(neck, n2, SHAFT),
    shift(neck, n2, HEAD),
    tip,
    shift(neck, n2, -HEAD),
    shift(neck, n2, -SHAFT),
    ...(isKnight ? [shift(corner, miter, -SHAFT)] : []),
    shift(start, n1, -SHAFT),
  ]
    .map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");
}
