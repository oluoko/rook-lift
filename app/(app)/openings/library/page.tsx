import Link from "next/link";
import { Check, ChevronDown, Plus } from "lucide-react";
import { addLibraryLines } from "@/actions/repertoire";
import { getSession } from "@/actions/users";
import { formatMoves, groupByOpening } from "@/components/openings/groups";
import { STARTER_LINES } from "@/components/openings/starter";
import { Button } from "@/components/ui/button";
import prisma from "@/lib/db";
import { Meta } from "@/components/meta";

export const generateMetadata = () =>
  Meta({
    title: "Opening Library",
    description: "Choose openings for White and Black.",
  });

export default async function LibraryPage() {
  const session = await getSession();
  if (!session) return <p className="p-4">Sign in to use the library.</p>;

  const saved = await prisma.repertoireLine.findMany({
    where: { userId: session.user.id },
    select: { name: true, color: true },
  });
  const added = new Set(saved.map((line) => `${line.color}:${line.name}`));

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 md:p-4">
      <div>
        <Link
          href="/openings"
          className="text-sm text-muted-foreground hover:underline"
        >
          Back to my repertoire
        </Link>
        <h1 className="text-2xl font-semibold">Opening library</h1>
        <p className="text-sm text-muted-foreground">
          {STARTER_LINES.length} lines. Choose one first move as White and one
          reply to each of 1. e4 and 1. d4 as Black. You don&apos;t need them
          all.
        </p>
      </div>

      {(["w", "b"] as const).map((color) => (
        <section key={color} className="flex flex-col gap-2">
          <h2 className="font-semibold">
            For {color === "w" ? "White" : "Black"}
          </h2>

          {groupByOpening(
            STARTER_LINES.filter(([side]) => side === color),
            ([, , moves]) => moves.split(" "),
          ).map(([key, group]) => {
            const missing = group.items.filter(
              ([, name]) => !added.has(`${color}:${name}`),
            ).length;

            return (
              <details key={key} className="group rounded-xl border bg-card">
                <summary className="flex cursor-pointer list-none items-center gap-3 p-3">
                  <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">
                      {group.title}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {group.subtitle} · {group.items.length}{" "}
                      {group.items.length === 1 ? "line" : "lines"}
                      {missing === 0 && " · all added"}
                    </span>
                  </span>
                </summary>

                <div className="border-t p-3">
                  {missing > 0 && (
                    <form
                      action={addLibraryLines.bind(null, color, key, undefined)}
                    >
                      <Button type="submit" size="sm">
                        <Plus />
                        {missing === group.items.length
                          ? `Add all ${missing}`
                          : `Add the other ${missing}`}
                      </Button>
                    </form>
                  )}
                  <ul className="divide-y">
                    {group.items.map(([, name, moves]) => (
                      <li key={name} className="flex items-center gap-2 py-2">
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm">{name}</span>
                          <span className="block text-xs text-muted-foreground">
                            {formatMoves(moves.split(" "))}
                          </span>
                        </span>
                        {added.has(`${color}:${name}`) ? (
                          <span className="flex items-center gap-1 text-xs text-emerald-600">
                            <Check className="size-4" />
                            Added
                          </span>
                        ) : (
                          <form
                            action={addLibraryLines.bind(
                              null,
                              color,
                              key,
                              name,
                            )}
                          >
                            <Button
                              type="submit"
                              variant="outline"
                              size="sm"
                              aria-label={`Add ${name}`}
                            >
                              Add
                            </Button>
                          </form>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            );
          })}
        </section>
      ))}
    </div>
  );
}
