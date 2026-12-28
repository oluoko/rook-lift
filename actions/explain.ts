"use server";

import { createHash } from "node:crypto";
import { Chess } from "chess.js";
import { getSession } from "@/actions/users";
import prisma from "@/lib/db";
import { askCoach, MODEL } from "@/lib/gemini";
import { getOpeningName } from "@/lib/openings";

export type Score = { best: string; cp?: number; mate?: number };

export type ExplainRequest = {
  moves: string[];
  now?: Score;
  before?: Score;
};

const DAILY_LIMIT = 20;
const MAX_PLIES = 600;

const toMove = (uci: string) => ({
  from: uci.slice(0, 2),
  to: uci.slice(2, 4),
  promotion: uci[4],
});

const describeScore = ({ cp, mate }: Score) =>
  mate !== undefined
    ? `mate in ${Math.abs(Number(mate))} for ${mate > 0 ? "White" : "Black"}`
    : `${(Number(cp ?? 0) / 100).toFixed(1)} pawns (positive favours White)`;

const describePieces = (chess: Chess, color: "w" | "b") =>
  chess
    .board()
    .flat()
    .flatMap((cell) =>
      cell?.color === color ? [`${cell.type.toUpperCase()}${cell.square}`] : [],
    )
    .join(" ");

const buildFacts = ({ moves, now, before }: ExplainRequest) => {
  const chess = new Chess();
  moves.slice(0, -1).forEach((move) => chess.move(toMove(move)));

  const bestBefore = before && new Chess(chess.fen()).move(toMove(before.best));
  const played = chess.move(toMove(moves[moves.length - 1]));
  const history = chess.history();
  const side = chess.turn() === "w" ? "White" : "Black";

  return [
    `Opening: ${getOpeningName(history)}`,
    `Moves so far: ${history.join(" ")}`,
    `Last move: ${played.san}, by ${played.color === "w" ? "White" : "Black"}, from ${played.from} to ${played.to}`,
    `White pieces: ${describePieces(chess, "w")}`,
    `Black pieces: ${describePieces(chess, "b")}`,
    `${side} to move${chess.inCheck() ? " and is in check" : ""}`,
    before && `Engine score before the last move: ${describeScore(before)}`,
    bestBefore && `Engine's preferred move instead: ${bestBefore.san}`,
    now && `Engine score now: ${describeScore(now)}`,
    now &&
      `Engine's best reply: ${new Chess(chess.fen()).move(toMove(now.best)).san}`,
    now || before
      ? "Task: explain how good the last move was and what to do next."
      : "Task: explain the purpose of the last move in this opening.",
  ]
    .filter(Boolean)
    .join("\n");
};

export async function explain(request: ExplainRequest) {
  const session = await getSession();
  if (!session) return { error: "Sign in to use the coach" };

  const { moves } = request;
  if (!Array.isArray(moves) || !moves.length || moves.length > MAX_PLIES) {
    return { error: "There's nothing to explain yet" };
  }

  try {
    const facts = buildFacts(request);
    const key = createHash("sha256").update(`${MODEL}\n${facts}`).digest("hex");
    const cached = await prisma.explanation.findUnique({ where: { key } });
    if (cached) return { text: cached.text };

    const userId = session.user.id;
    const used = await prisma.explanation.count({
      where: {
        userId,
        createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      },
    });
    if (used >= DAILY_LIMIT) return { error: "Daily coach limit reached" };

    const text = await askCoach(facts);
    if (!text) return { error: "The coach had nothing to say. Try again." };

    await prisma.explanation.createMany({
      data: [{ key, text, userId }],
      skipDuplicates: true,
    });

    return { text };
  } catch (error) {
    console.error(error);
    return { error: "The coach is unavailable right now" };
  }
}
