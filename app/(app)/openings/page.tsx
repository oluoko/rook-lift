import Link from "next/link";
import { Trash2 } from "lucide-react";
import { addStarterLines, deleteLine } from "@/actions/repertoire";
import { getSession } from "@/actions/users";
import { Meta } from "@/components/meta";
import { Button, buttonVariants } from "@/components/ui/button";
import prisma from "@/lib/db";

export const generateMetadata = () =>
  Meta({ title: "Openings", description: "Learn and drill your repertoire." });

export default async function OpeningsPage() {
  const session = await getSession();
  if (!session) return <p className="p-4">Sign in to build a repertoire.</p>;

  const lines = await prisma.repertoireLine.findMany({
    where: { userId: session.user.id },
    orderBy: [{ color: "desc" }, { name: "asc" }],
  });
  const due = lines.filter((line) => line.dueAt <= new Date()).length;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 md:p-4">
      <h1 className="text-xl font-semibold">My repertoire</h1>

      <div className="flex flex-wrap gap-2">
        {due > 0 && (
          <Link href="/openings/practice" className={buttonVariants()}>
            Practise {due} due
          </Link>
        )}
        <Link
          href="/openings/new"
          className={buttonVariants({ variant: "outline" })}
        >
          Add a line
        </Link>
        <form action={addStarterLines}>
          <Button type="submit" variant="outline">
            Add starter lines
          </Button>
        </form>
      </div>

      {["w", "b"].map((color) => (
        <section key={color}>
          <h2 className="mb-2 font-semibold">
            As {color === "w" ? "White" : "Black"}
          </h2>
          <ul className="divide-y rounded-lg border bg-card">
            {lines
              .filter((line) => line.color === color)
              .map((line) => (
                <li key={line.id} className="flex items-center gap-2 p-2">
                  <Link
                    href={`/openings/${line.id}`}
                    className="min-w-0 flex-1 truncate hover:underline"
                  >
                    {line.name}
                  </Link>
                  <span
                    title="Mastery level"
                    className="text-xs text-muted-foreground"
                  >
                    {line.box}/5
                  </span>
                  <form action={deleteLine.bind(null, line.id)}>
                    <Button
                      type="submit"
                      variant="ghost"
                      size="icon"
                      aria-label={`Delete ${line.name}`}
                    >
                      <Trash2 />
                    </Button>
                  </form>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
