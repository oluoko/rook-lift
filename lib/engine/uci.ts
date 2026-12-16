import type { Position, PromotionOptions, SquareCoords } from "@/lib/types";
import { getCharacter } from "@/lib/utils";

const toName = ({ rank, file }: SquareCoords) =>
  `${getCharacter(file + 1)}${rank + 1}`;

const toCoords = (name: string): SquareCoords => ({
  file: name.charCodeAt(0) - 97,
  rank: Number(name[1]) - 1,
});

export const parseUciMove = (move: string) => ({
  from: toCoords(move.slice(0, 2)),
  to: toCoords(move.slice(2, 4)),
  promotion: move[4] as PromotionOptions | undefined,
});

export const getUciMoves = (history: Position[]): string[] =>
  history.slice(1).map((after, ply) => {
    const before = history[ply];
    const color = ply % 2 === 0 ? "w" : "b";
    const left: SquareCoords[] = [];
    const arrived: SquareCoords[] = [];

    after.forEach((row, rank) =>
      row.forEach((cell, file) => {
        const previous = before[rank][file];
        if (cell === previous) return;
        if (cell.startsWith(color)) arrived.push({ rank, file });
        else if (previous.startsWith(color)) left.push({ rank, file });
      }),
    );

    const from =
      left.find((s) => before[s.rank][s.file].endsWith("k")) ?? left[0];
    const to =
      arrived.find((s) => after[s.rank][s.file].endsWith("k")) ?? arrived[0];

    const moved = before[from.rank][from.file];
    const landed = after[to.rank][to.file];
    const promotion = moved === landed ? "" : landed[1];

    return `${toName(from)}${toName(to)}${promotion}`;
  });
