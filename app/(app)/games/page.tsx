import Link from "next/link";
import { Chess } from "chess.js";
import { BookOpen, Crown, Flag, Handshake, Hash, Search } from "lucide-react";
import MiniBoard from "@/components/games/mini-board";
import PgnButtons from "@/components/games/pgn-buttons";
import { buttonVariants } from "@/components/ui/button";
import prisma from "@/lib/db";
import { getSession } from "@/actions/users";
import { Meta } from "@/components/meta";
import { getOpeningName } from "@/lib/openings";
import { cn } from "@/lib/utils";

export const generateMetadata = () => {
  return Meta({
    title: "My Games",
    description: "View your saved games.",
  });
};

const getEnding = (chess: Chess, result: string) => {
  if (chess.isCheckmate()) return { label: "Checkmate", Icon: Crown };
  if (chess.isStalemate()) return { label: "Stalemate", Icon: Handshake };
  if (chess.isInsufficientMaterial())
    return { label: "Insufficient material", Icon: Handshake };
  if (chess.isThreefoldRepetition())
    return { label: "Repetition", Icon: Handshake };
  if (chess.isDrawByFiftyMoves())
    return { label: "Fifty-move rule", Icon: Handshake };
  if (result === "1-0" || result === "0-1")
    return { label: "Resignation", Icon: Flag };
  return { label: "Draw", Icon: Handshake };
};

const summarise = (pgn: string, result: string) => {
  const chess = new Chess();
  chess.loadPgn(pgn);
  const history = chess.history();

  return {
    board: chess.board(),
    moves: Math.ceil(history.length / 2),
    opening: getOpeningName(history),
    ending: getEnding(chess, result),
  };
};

function Player({
  name,
  isWhite,
  won,
}: {
  name: string;
  isWhite: boolean;
  won: boolean;
}) {
  return (
    <p className="flex min-w-0 items-center gap-2 text-sm font-semibold">
      <span
        title={isWhite ? "Played White" : "Played Black"}
        className={cn(
          "size-3 shrink-0 rounded-sm border",
          isWhite ? "bg-white" : "bg-black",
        )}
      />
      <span className="truncate">{name}</span>
      {won && (
        <Crown className="size-4 shrink-0 text-yellow-500" aria-label="Winner" />
      )}
    </p>
  );
}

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
    <div className="mx-auto w-full max-w-3xl md:p-4">
      <h1 className="mb-4 text-xl font-semibold">
        My games ({games.length})
      </h1>

      <ul className="divide-y overflow-hidden rounded-lg border bg-card">
        {games.map((game) => {
          const { board, moves, opening, ending } = summarise(
            game.pgn,
            game.result,
          );
          const details = [
            { label: "Opening", text: opening, Icon: BookOpen },
            { label: "Length", text: `${moves} moves`, Icon: Hash },
            { label: "How it ended", text: ending.label, Icon: ending.Icon },
          ];

          return (
            <li key={game.id} className="flex gap-3 p-3 hover:bg-muted/50">
              <Link
                href={`/games/${game.id}`}
                aria-label={`Replay ${game.white} vs ${game.black}`}
                className="w-24 shrink-0 self-start overflow-hidden rounded-sm sm:w-36"
              >
                <MiniBoard board={board} />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Player
                      name={game.white}
                      isWhite
                      won={game.result === "1-0"}
                    />
                    <Player
                      name={game.black}
                      isWhite={false}
                      won={game.result === "0-1"}
                    />
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-semibold">{game.result}</p>
                    <p className="text-xs text-muted-foreground">
                      {game.createdAt.toLocaleDateString("en-GB", {
                        dateStyle: "medium",
                      })}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  {details.map(({ label, text, Icon }) => (
                    <li
                      key={label}
                      title={label}
                      className="flex items-center gap-1"
                    >
                      <Icon className="size-3.5" aria-label={label} />
                      {text}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/games/${game.id}/analysis`}
                    className={buttonVariants({ variant: "secondary" })}
                  >
                    <Search />
                    Review
                  </Link>
                  <PgnButtons name={`rook-lift-${game.id}`} pgn={game.pgn} />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
