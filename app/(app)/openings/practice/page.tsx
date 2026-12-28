import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/actions/users";
import { buttonVariants } from "@/components/ui/button";
import prisma from "@/lib/db";
import { Meta } from "@/components/meta";

export const generateMetadata = () =>
  Meta({
    title: "Practice",
    description: "Review the opening lines that are due.",
  });

export default async function PracticePage({
  searchParams,
}: {
  searchParams: Promise<{ skip?: string }>;
}) {
  const [{ skip }, session] = await Promise.all([searchParams, getSession()]);
  if (!session) redirect("/login");

  const where = { userId: session.user.id, dueAt: { lte: new Date() } };
  const line = await prisma.repertoireLine.findFirst({
    where: { ...where, ...(skip && { id: { not: skip } }) },
    orderBy: [{ box: "desc" }, { dueAt: "asc" }],
    select: { id: true },
  });

  if (line) redirect(`/openings/${line.id}`);

  const remaining = await prisma.repertoireLine.count({ where });

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 p-8 text-center">
      <h1 className="text-2xl font-semibold">
        {remaining ? "One line left" : "Done for now"}
      </h1>
      <p className="text-sm text-muted-foreground">
        {remaining
          ? "Only the line you just left is waiting."
          : "Nothing is due. Come back later, or add something new."}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {remaining > 0 && skip && (
          <Link href={`/openings/${skip}`} className={buttonVariants()}>
            Go back to it
          </Link>
        )}
        <Link
          href="/openings"
          className={buttonVariants({ variant: "outline" })}
        >
          My repertoire
        </Link>
        <Link
          href="/openings/library"
          className={buttonVariants({ variant: "outline" })}
        >
          Browse library
        </Link>
      </div>
    </div>
  );
}
