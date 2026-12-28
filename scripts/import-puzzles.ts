import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import prisma from "../lib/db";

const LIMIT = 20000;
const BATCH = 1000;

type Row = {
  id: string;
  fen: string;
  moves: string;
  rating: number;
  themes: string[];
};

async function main(path?: string) {
  const input = path ? createReadStream(path) : process.stdin;
  const lines = createInterface({ input });
  let batch: Row[] = [];
  let total = 0;

  const flush = async () => {
    await prisma.puzzle.createMany({ data: batch, skipDuplicates: true });
    total += batch.length;
    batch = [];
    console.log(`Imported ${total}`);
  };

  for await (const line of lines) {
    const [id, fen, moves, rating, , popularity, plays, themes] =
      line.split(",");
    if (!(Number(popularity) >= 90 && Number(plays) >= 500)) continue;

    batch.push({
      id,
      fen,
      moves,
      rating: Number(rating),
      themes: themes.split(" "),
    });

    if (batch.length === BATCH) await flush();
    if (total >= LIMIT) break;
  }

  if (batch.length > 0) await flush();
  input.destroy();
  await prisma.$disconnect();
}

main(process.argv[2]);
