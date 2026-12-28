import { Chess } from "chess.js";
import { getOpeningName } from "@/lib/openings";

export const uciToSan = (moves: string) => {
  const chess = new Chess();

  return moves.split(" ").map(
    (uci) =>
      chess.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci[4],
      }).san,
  );
};

export const formatMoves = (sans: string[]) =>
  sans.map((san, i) => (i % 2 ? san : `${i / 2 + 1}. ${san}`)).join(" ");

export function groupByOpening<T>(items: T[], getMoves: (item: T) => string[]) {
  const groups = new Map<
    string,
    { title: string; subtitle: string; items: T[] }
  >();

  items.forEach((item) => {
    const first = getMoves(item).slice(0, 2);
    const key = first.join(" ");
    const group = groups.get(key) ?? {
      title: getOpeningName(first),
      subtitle: formatMoves(first),
      items: [],
    };
    group.items.push(item);
    groups.set(key, group);
  });

  return [...groups.entries()].sort(
    ([, a], [, b]) => b.items.length - a.items.length,
  );
}
