import { notFound } from "next/navigation";
import Analysis from "@/components/games/analysis";
import prisma from "@/lib/db";
import { getSession } from "@/actions/users";
import { Meta } from "@/components/meta";

export const generateMetadata = () =>
  Meta({
    title: "Game Review",
    description: "Analyse your game with Stockfish.",
  });

export default async function AnalysisPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [{ id }, session] = await Promise.all([params, getSession()]);
  if (!session) notFound();

  const game = await prisma.game.findFirst({
    where: { id, userId: session.user.id },
  });
  if (!game) notFound();

  return <Analysis pgn={game.pgn} />;
}
