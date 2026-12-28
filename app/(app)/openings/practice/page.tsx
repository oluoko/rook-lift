import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/actions/users";
import prisma from "@/lib/db";

export default async function PracticePage({
  searchParams,
}: {
  searchParams: Promise<{ skip?: string }>;
}) {
  const [{ skip }, session] = await Promise.all([searchParams, getSession()]);
  if (!session) redirect("/login");

  const line = await prisma.repertoireLine.findFirst({
    where: {
      userId: session.user.id,
      dueAt: { lte: new Date() },
      ...(skip && { id: { not: skip } }),
    },
    orderBy: { dueAt: "asc" },
    select: { id: true },
  });

  if (line) redirect(`/openings/${line.id}`);

  return (
    <p className="p-4">
      You&apos;re all caught up.{" "}
      <Link href="/openings" className="underline">
        Back to repertoire
      </Link>
    </p>
  );
}
