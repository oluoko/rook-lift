import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/actions/users";
import Drill from "@/components/openings/drill";
import prisma from "@/lib/db";
import { Meta } from "@/components/meta";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const [{ id }, session] = await Promise.all([params, getSession()]);
  const line = session
    ? await prisma.repertoireLine.findFirst({
        where: { id, userId: session.user.id },
      })
    : null;

  return Meta({
    title: line?.name ?? "Opening Practice",
    description: "Learn and test this opening line.",
  });
};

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
      <Link
        href="/openings"
        className="text-sm text-muted-foreground hover:underline"
      >
        Back to my repertoire
      </Link>
      <div>
        <h1 className="text-lg font-semibold">{line.name}</h1>
        <p className="text-sm text-muted-foreground">
          You play {line.color === "b" ? "Black" : "White"}
        </p>
      </div>
      <Drill
        key={line.id}
        id={line.id}
        color={line.color === "b" ? "b" : "w"}
        moves={line.moves.split(" ")}
        box={line.box}
        isDue={line.dueAt <= new Date()}
      />
    </div>
  );
}
