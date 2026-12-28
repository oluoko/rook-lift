"use server";

import { Chess } from "chess.js";
import { revalidatePath } from "next/cache";
import { getSession } from "@/actions/users";
import { STARTER_LINES } from "@/components/openings/starter";
import { INTERVALS } from "@/components/openings/status";
import prisma from "@/lib/db";

const DAY = 24 * 60 * 60 * 1000;
const MAX_PLIES = 60;

const requireUser = async () => {
  const session = await getSession();
  if (!session) throw new Error("Sign in first");
  return session.user.id;
};

const toUci = (moves: string[]) => {
  const chess = new Chess();
  return moves.map((move) => chess.move(move).lan).join(" ");
};

const refresh = () => {
  revalidatePath("/openings");
  revalidatePath("/openings/library");
};

export async function saveLine(name: string, color: string, moves: string[]) {
  const userId = await requireUser();
  if (!name.trim() || !["w", "b"].includes(color)) return false;
  if (moves.length === 0 || moves.length > MAX_PLIES) return false;

  const line = toUci(moves);
  const title = name.trim().slice(0, 80);

  await prisma.repertoireLine.upsert({
    where: { userId_color_moves: { userId, color, moves: line } },
    update: { name: title },
    create: { userId, color, moves: line, name: title },
  });
  refresh();
  return true;
}

export async function addLibraryLines(
  color: string,
  prefix: string,
  name?: string,
) {
  const userId = await requireUser();
  const chosen = STARTER_LINES.filter(
    ([side, title, moves]) =>
      side === color &&
      `${moves} `.startsWith(`${prefix} `) &&
      (!name || title === name),
  );

  await prisma.repertoireLine.createMany({
    data: chosen.map(([side, title, moves]) => ({
      userId,
      color: side,
      name: title,
      moves: toUci(moves.split(" ")),
    })),
    skipDuplicates: true,
  });
  refresh();
}

export async function deleteLine(id: string) {
  const userId = await requireUser();

  await prisma.repertoireLine.deleteMany({ where: { id, userId } });
  refresh();
}

export async function recordReview(id: string, passed: boolean) {
  const userId = await requireUser();
  const line = await prisma.repertoireLine.findFirst({
    where: { id, userId },
  });
  if (!line || (passed && line.dueAt > new Date())) return;

  const box = passed ? Math.min(line.box + 1, INTERVALS.length - 1) : 0;

  await prisma.repertoireLine.update({
    where: { id },
    data: { box, dueAt: new Date(Date.now() + INTERVALS[box] * DAY) },
  });
}
