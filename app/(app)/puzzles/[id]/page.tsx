import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/actions/users";
import { Meta } from "@/components/meta";
import {
  DIFFICULTIES,
  THEME_GROUPS,
  toQuery,
  type Filters,
} from "@/components/puzzles/filters";
import PuzzleSolver from "@/components/puzzles/puzzle-solver";
import { buttonVariants } from "@/components/ui/button";
import prisma from "@/lib/db";

export const generateMetadata = () =>
  Meta({ title: "Puzzles", description: "Sharpen your chess tactics." });

export default async function PuzzlePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Filters>;
}) {
  const [{ id }, filters, session] = await Promise.all([
    params,
    searchParams,
    getSession(),
  ]);
  const puzzle = await prisma.puzzle.findUnique({ where: { id } });
  if (!puzzle) notFound();

  const solved = session
    ? await prisma.puzzleAttempt.count({
        where: { userId: session.user.id, solved: true },
      })
    : null;

  const chip = (key: keyof Filters, value: string, label: string) => {
    const active = filters[key] === value;

    return (
      <Link
        key={value}
        prefetch={false}
        href={`/puzzles?${toQuery({ ...filters, [key]: active ? undefined : value })}`}
        className={buttonVariants({
          variant: active ? "default" : "outline",
          size: "sm",
        })}
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-3 md:p-4">
      <div className="flex justify-between text-sm">
        <p className="font-semibold">Rating {puzzle.rating}</p>
        {solved !== null && <p>Solved: {solved}</p>}
      </div>

      <PuzzleSolver
        key={puzzle.id}
        id={puzzle.id}
        fen={puzzle.fen}
        moves={puzzle.moves.split(" ")}
        nextHref={`/puzzles?${toQuery(filters)}`}
      />

      <div className="flex flex-wrap gap-2">
        {Object.entries(DIFFICULTIES).map(([value, { label }]) =>
          chip("level", value, label),
        )}
      </div>

      {Object.entries(THEME_GROUPS).map(([title, themes]) => (
        <details
          key={title}
          open={Object.keys(themes).includes(filters.theme ?? "")}
          className="rounded-lg border px-3 py-2"
        >
          <summary className="cursor-pointer text-sm font-semibold">
            {title}
          </summary>
          <div className="flex flex-wrap gap-2 pt-2">
            {Object.entries(themes).map(([value, label]) =>
              chip("theme", value, label),
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
