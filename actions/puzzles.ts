"use server";

import { getSession } from "@/actions/users";
import prisma from "@/lib/db";

export async function recordAttempt(puzzleId: string, solved: boolean) {
  const session = await getSession();
  if (!session) return;

  const userId = session.user.id;

  await prisma.puzzleAttempt.upsert({
    where: { userId_puzzleId: { userId, puzzleId } },
    update: {},
    create: { userId, puzzleId, solved },
  });
}
