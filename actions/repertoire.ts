"use server";

import { Chess } from "chess.js";
import { revalidatePath } from "next/cache";
import { getSession } from "@/actions/users";
import { STARTER_LINES } from "@/components/openings/starter";
import prisma from "@/lib/db";

const INTERVALS = [0, 1, 3, 7, 14, 30];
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
  revalidatePath("/openings");
  return true;
}

export async function addStarterLines() {
  const userId = await requireUser();

  await prisma.repertoireLine.createMany({
    data: STARTER_LINES.map(([color, name, moves]) => ({
      userId,
      color,
      name,
      moves: toUci(moves.split(" ")),
    })),
    skipDuplicates: true,
  });
  revalidatePath("/openings");
}

export async function deleteLine(id: string) {
  const userId = await requireUser();

  await prisma.repertoireLine.deleteMany({ where: { id, userId } });
  revalidatePath("/openings");
}

export async function recordReview(id: string, passed: boolean) {
  const userId = await requireUser();
  const line = await prisma.repertoireLine.findFirst({
    where: { id, userId },
  });
  if (!line) return;

  const box = passed ? Math.min(line.box + 1, INTERVALS.length - 1) : 0;

  await prisma.repertoireLine.update({
    where: { id },
    data: { box, dueAt: new Date(Date.now() + INTERVALS[box] * DAY) },
  });
}
