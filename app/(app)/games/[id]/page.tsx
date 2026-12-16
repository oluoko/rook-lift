import { notFound } from "next/navigation";
import Replay from "@/components/games/replay";
import prisma from "@/lib/db";
import { getSession } from "@/actions/users";
import { Meta } from "@/components/meta";



export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const [{ id }, session] = await Promise.all([params, getSession()]);
  if (!session) notFound();

  const game = await prisma.game.findFirst({
    where: { id, userId: session.user.id },
  });
  if (!game) notFound();

  return Meta({
    title: `${game.white} vs ${game.black} (${game.result})`,
    description: `Replay the chess game between ${game.white} and ${game.black}.`,
  });
};

export default async function GamePage({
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

  return <Replay pgn={game.pgn} />;
}
