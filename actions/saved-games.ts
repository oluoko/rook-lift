"use server";

import { Chess } from "chess.js";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/db";
import { getSession } from "@/actions/users";

export async function saveGame(id: string, pgn: string) {
  const session = await getSession();
  if (!session || pgn.length > 20_000) return;

  const chess = new Chess();
  chess.loadPgn(pgn);
  const headers = chess.getHeaders();

  const data = {
    pgn: chess.pgn(),
    white: headers.White ?? "White",
    black: headers.Black ?? "Black",
    result: headers.Result ?? "*",
  };
  const userId = session.user.id;

  const { count } = await prisma.game.updateMany({
    where: { id, userId },
    data,
  });

  if (count === 0) {
    await prisma.game.create({ data: { ...data, id, userId } });
  }

  revalidatePath("/games");
}
