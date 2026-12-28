import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/actions/users";
import Drill from "@/components/openings/drill";
import prisma from "@/lib/db";

export default async function LinePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [{ id }, session] = await Promise.all([params, getSession()]);
  if (!session) notFound();

  const line = await prisma.repertoireLine.findFirst({
    where: { id, userId: session.user.id },
  });
  if (!line) notFound();

  return (
    <div className="mx-auto flex w-full max-w-[65dvh] flex-col gap-2 md:p-4">
      <Link href="/openings" className="text-sm hover:underline">
        Back to repertoire
      </Link>
      <h1 className="font-semibold">{line.name}</h1>
      <Drill
        key={line.id}
        id={line.id}
        color={line.color === "b" ? "b" : "w"}
        moves={line.moves.split(" ")}
        isNew={line.box === 0}
      />
    </div>
  );
}
