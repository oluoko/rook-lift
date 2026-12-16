import Link from "next/link";
import PgnButtons from "@/components/games/pgn-buttons";
import prisma from "@/lib/db";
import { getSession } from "@/actions/users";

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
    <main className="mx-auto w-full max-w-2xl p-4">
      <div className="flex items-center justify-between gap-2 pb-4">
        <h1 className="text-xl font-semibold">My games</h1>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">All games</span>
          <PgnButtons
            name="rook-lift-games"
            pgn={games.map((game) => game.pgn).join("\n\n")}
          />
        </div>
      </div>

      <ul className="divide-y">
        {games.map((game) => (
          <li key={game.id} className="flex items-center justify-between py-2">
            <Link href={`/games/${game.id}`} className="hover:underline">
              {game.white} vs {game.black} ({game.result})
            </Link>
            <PgnButtons name={`rook-lift-${game.id}`} pgn={game.pgn} />
          </li>
        ))}
      </ul>
    </main>
  );
}
