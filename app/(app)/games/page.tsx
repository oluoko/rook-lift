import Link from "next/link";
import { Chess } from "chess.js";
import MiniBoard from "@/components/games/mini-board";
import PgnButtons from "@/components/games/pgn-buttons";
import prisma from "@/lib/db";
import { getSession } from "@/actions/users";
import { Meta } from "@/components/meta";

export const generateMetadata = () => {
  return Meta({
    title: "My Games",
    description: "View your saved games.",
  });
};

const finalBoard = (pgn: string) => {
  const chess = new Chess();
  chess.loadPgn(pgn);
  return chess.board();
};

export default async function GamesPage() {
  const session = await getSession();
  if (!session)
    return (
      <p className="p-4">
        <Link href="/login" className="hover:text-primary hover:underline">
          Sign in
        </Link>{" "}
        to see your games.
      </p>
    );

  const games = await prisma.game.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  if (games.length === 0) return <p className="p-4">No saved games yet.</p>;

  return (
    <div className="mx-auto w-full max-w-5xl md:p-4">
      <h1 className="mb-4 text-xl font-semibold">My games</h1>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((game) => {
          const title = `${game.white} vs ${game.black} (${game.result})`;

          return (
            <li key={game.id} className="flex flex-col gap-2">
              <Link
                href={`/games/${game.id}`}
                aria-label={`Replay ${title}`}
                className="overflow-hidden rounded-md transition hover:ring-4 hover:ring-primary/50 focus-visible:ring-4 focus-visible:ring-primary"
              >
                <MiniBoard board={finalBoard(game.pgn)} />
              </Link>
              <div className="flex items-center justify-between gap-2">
                <p className="min-w-0 truncate text-sm">{title}</p>
                <PgnButtons name={`rook-lift-${game.id}`} pgn={game.pgn} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
