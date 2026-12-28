"use server";

import { createHash } from "node:crypto";
import { Chess } from "chess.js";
import { getSession } from "@/actions/users";
import { describeMove, toMove, type Engine } from "@/components/coach/facts";
import prisma from "@/lib/db";
import { askCoach, MODEL } from "@/lib/gemini";

const DAILY_LIMIT = 60;
const MAX_PLIES = 200;

const NOTES_SCHEMA = {
  type: "object",
  properties: {
    notes: {
      type: "array",
      items: {
        type: "object",
        properties: { ply: { type: "integer" }, note: { type: "string" } },
        required: ["ply", "note"],
      },
    },
  },
  required: ["notes"],
};

type NotesResult = { notes?: string[] | null; error?: string };
type TextResult = { text?: string; error?: string };

const fenList = (startFen: string | undefined, moves: string[]) => {
  const chess = new Chess(startFen);
  const fens = [chess.fen()];

  moves.forEach((move) => {
    chess.move(toMove(move));
    fens.push(chess.fen());
  });

  return fens;
};

const makeKey = (parts: unknown[]) =>
  createHash("sha256")
    .update(JSON.stringify([MODEL, ...parts]))
    .digest("hex");

const readCache = async (key: string) =>
  (await prisma.explanation.findUnique({ where: { key } }))?.text;

const generate = async (
  key: string,
  userId: string,
  create: () => Promise<string | undefined>,
) => {
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const used = await prisma.explanation.count({
    where: { userId, createdAt: { gte: since } },
  });
  if (used >= DAILY_LIMIT) throw new Error("Daily coach limit reached");

  const text = await create();
  if (!text) throw new Error("The coach had nothing to say");

  await prisma.explanation.createMany({
    data: [{ key, text, userId }],
    skipDuplicates: true,
  });
  return text;
};

const failure = (error: unknown) => {
  console.error(error);
  const limit = error instanceof Error && error.message.startsWith("Daily");
  return {
    error: limit ? "Daily coach limit reached" : "The coach is unavailable",
  };
};

export async function getNotes(
  startFen: string | undefined,
  moves: string[],
): Promise<NotesResult> {
  const session = await getSession();
  if (!session) return { error: "Sign in to use the coach" };

  const cached = await readCache(
    makeKey(["notes", session.user.id, startFen, moves]),
  );
  return { notes: cached ? (JSON.parse(cached) as string[]) : null };
}

export async function writeNotes(
  startFen: string | undefined,
  moves: string[],
  engines: Engine[],
): Promise<NotesResult> {
  const session = await getSession();
  if (!session) return { error: "Sign in to use the coach" };
  if (!moves.length || moves.length > MAX_PLIES) {
    return { error: `The coach handles up to ${MAX_PLIES / 2} moves` };
  }

  try {
    const userId = session.user.id;
    const key = makeKey(["notes", userId, startFen, moves]);
    const cached = await readCache(key);
    if (cached) return { notes: JSON.parse(cached) as string[] };

    const fens = fenList(startFen, moves);
    const facts = moves
      .map(
        (move, i) =>
          `PLY ${i + 1}\n${describeMove(fens[i], move, engines[i], engines[i + 1])}`,
      )
      .join("\n\n");

    const text = await generate(key, userId, async () => {
      const answer = await askCoach(
        `${facts}\n\nTask: for every ply write one note of at most 45 words: what the move is for, then the right response and why. If the verdict is not "Good move", say what is wrong with it and what was better.`,
        NOTES_SCHEMA,
      );
      const { notes } = JSON.parse(answer ?? "{}") as {
        notes?: { ply: number; note: string }[];
      };
      if (!notes?.length) return undefined;

      return JSON.stringify(
        moves.map((_, i) => notes.find((n) => n.ply === i + 1)?.note ?? ""),
      );
    });

    return { notes: JSON.parse(text) as string[] };
  } catch (error) {
    return failure(error);
  }
}

export async function explainMistake({
  startFen,
  moves,
  attempted,
  before,
  after,
  expected,
}: {
  startFen?: string;
  moves: string[];
  attempted: string;
  before: Engine;
  after: Engine;
  expected?: string;
}): Promise<TextResult> {
  const session = await getSession();
  if (!session) return { error: "Sign in to use the coach" };
  if (moves.length > MAX_PLIES) return { error: "This game is too long" };

  try {
    const userId = session.user.id;
    const key = makeKey([
      "mistake",
      userId,
      startFen,
      moves,
      attempted,
      expected,
    ]);
    const cached = await readCache(key);
    if (cached) return { text: cached };

    const fen = fenList(startFen, moves)[moves.length];
    const facts = describeMove(
      fen,
      attempted,
      before,
      after,
      Boolean(expected),
    );
    const task = expected
      ? `The player's repertoire move here is ${new Chess(fen).move(toMove(expected)).san}. Explain in at most 70 words what the player's move misses and why the repertoire move is preferred. If Stockfish calls the player's move good, say it is playable but not the line being practised.`
      : "This is a puzzle. In at most 60 words explain why this move is not the answer, using the opponent's continuation. If Stockfish calls it a good move, say it keeps a playable position but there is something stronger. Do not suggest or hint at the correct move.";

    return {
      text: await generate(key, userId, () =>
        askCoach(`${facts}\n\nTask: ${task}`),
      ),
    };
  } catch (error) {
    return failure(error);
  }
}
