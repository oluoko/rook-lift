import { randomInt } from "node:crypto";
import { redirect } from "next/navigation";
import { getSession } from "@/actions/users";
import {
  DIFFICULTIES,
  toQuery,
  type Filters,
} from "@/components/puzzles/filters";
import prisma from "@/lib/db";
import { Meta } from "@/components/meta";

export const generateMetadata = () =>
  Meta({ title: "Puzzles", description: "Sharpen your chess tactics." });

export default async function PuzzlesPage({
  searchParams,
}: {
  searchParams: Promise<Filters>;
}) {
  const [{ theme, level }, session] = await Promise.all([
    searchParams,
    getSession(),
  ]);
  const difficulty = DIFFICULTIES[level as keyof typeof DIFFICULTIES];
  const where = {
    ...(difficulty && { rating: difficulty.rating }),
    ...(theme && { themes: { has: theme } }),
  };
  const unseen = session
    ? { ...where, attempts: { none: { userId: session.user.id } } }
    : where;

  const pick = async (filter: typeof where) => {
    const count = await prisma.puzzle.count({ where: filter });
    if (count === 0) return null;

    return prisma.puzzle.findFirst({
      where: filter,
      skip: randomInt(count),
      select: { id: true },
    });
  };

  const puzzle = (await pick(unseen)) ?? (await pick(where));

  if (!puzzle) return <p className="p-4">No puzzles found.</p>;

  redirect(`/puzzles/${puzzle.id}?${toQuery({ theme, level })}`);
}
