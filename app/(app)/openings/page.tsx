import Link from "next/link";
import { BookOpen, ChevronDown, Library, Plus, Trash2 } from "lucide-react";
import { deleteLine } from "@/actions/repertoire";
import { getSession } from "@/actions/users";
import { Meta } from "@/components/meta";
import { groupByOpening, uciToSan } from "@/components/openings/groups";
import { getStatus, INTERVALS } from "@/components/openings/status";
import { Button, buttonVariants } from "@/components/ui/button";
import prisma from "@/lib/db";
import { cn } from "@/lib/utils";

export const generateMetadata = () =>
  Meta({ title: "Openings", description: "Learn and drill your repertoire." });

export default async function OpeningsPage() {
  const session = await getSession();
  if (!session)
    return (
      <p className="p-4">
        <Link href="/login" className="underline">
          Sign in
        </Link>{" "}
        to build your opening repertoire.
      </p>
    );

  const lines = await prisma.repertoireLine.findMany({
    where: { userId: session.user.id },
    orderBy: { name: "asc" },
  });
  const now = new Date();
  const toLearn = lines.filter((line) => line.box === 0).length;
  const due = lines.filter((line) => line.box > 0 && line.dueAt <= now).length;
  const mastered = lines.filter(
    (line) => line.box === INTERVALS.length - 1,
  ).length;
  const next = lines
    .filter((line) => line.dueAt > now)
    .sort((a, b) => a.dueAt.getTime() - b.dueAt.getTime())[0];

  const headline = () => {
    if (lines.length === 0) return "Your repertoire is empty";
    if (due > 0)
      return `${due} ${due === 1 ? "line needs" : "lines need"} a review`;
    if (toLearn > 0)
      return `${toLearn} new ${toLearn === 1 ? "line" : "lines"} to learn`;
    return "All caught up";
  };

  const advice = () => {
    if (lines.length === 0)
      return "Pick an opening from the library, or add the moves you already play.";
    if (due > 0) return "Review these before learning anything new.";
    if (toLearn > 0) return "Start with a few. Small daily sessions work best.";
    return next
      ? `Next review on ${next.dueAt.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}.`
      : "Nothing is scheduled.";
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 md:p-4">
      <section className="rounded-2xl border bg-card p-5">
        <h1 className="text-2xl font-semibold">{headline()}</h1>
        <p className="text-sm text-muted-foreground">{advice()}</p>

        <dl className="my-4 grid grid-cols-3 gap-2 text-center">
          {[
            ["To learn", toLearn],
            ["Due", due],
            ["Mastered", mastered],
          ].map(([label, count]) => (
            <div key={label} className="rounded-lg bg-muted p-2">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="text-xl font-semibold tabular-nums">{count}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-2">
          {due + toLearn > 0 && (
            <Link href="/openings/practice" className={buttonVariants()}>
              <BookOpen />
              {due > 0 ? "Start reviewing" : "Start learning"}
            </Link>
          )}
          <Link
            href="/openings/library"
            className={buttonVariants({
              variant: lines.length ? "outline" : "default",
            })}
          >
            <Library />
            Browse library
          </Link>
          <Link
            href="/openings/new"
            className={buttonVariants({ variant: "outline" })}
          >
            <Plus />
            Create a line
          </Link>
        </div>
      </section>

      {(["w", "b"] as const).map((color) => {
        const own = lines.filter((line) => line.color === color);
        if (own.length === 0) return null;

        return (
          <section key={color} className="flex flex-col gap-2">
            <h2 className="font-semibold">
              Playing {color === "w" ? "White" : "Black"}
            </h2>

            {groupByOpening(own, (line) => uciToSan(line.moves)).map(
              ([key, group]) => {
                const waiting = group.items.filter(
                  (line) => line.dueAt <= now,
                ).length;
                const strength =
                  group.items.reduce((sum, line) => sum + line.box, 0) /
                  (group.items.length * (INTERVALS.length - 1));

                return (
                  <details
                    key={key}
                    className="group rounded-xl border bg-card"
                  >
                    <summary className="flex cursor-pointer list-none items-center gap-3 p-3">
                      <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">
                          {group.title}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {group.subtitle} · {group.items.length}{" "}
                          {group.items.length === 1 ? "line" : "lines"}
                          {waiting > 0 && ` · ${waiting} waiting`}
                        </span>
                      </span>
                      <span
                        role="img"
                        aria-label={`${Math.round(strength * 100)}% mastered`}
                        className="h-1.5 w-20 shrink-0 overflow-hidden rounded-full bg-muted"
                      >
                        <span
                          className="block h-full bg-emerald-500"
                          style={{ width: `${strength * 100}%` }}
                        />
                      </span>
                    </summary>

                    <ul className="divide-y border-t">
                      {group.items.map((line) => {
                        const status = getStatus(line.box, line.dueAt);

                        return (
                          <li
                            key={line.id}
                            className="flex flex-wrap items-center gap-2 p-3"
                          >
                            <span className="min-w-0 flex-1 basis-48 text-sm">
                              {line.name}
                            </span>
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 text-xs font-medium",
                                status.tone,
                              )}
                            >
                              {status.label}
                            </span>
                            <Link
                              href={`/openings/${line.id}`}
                              className={buttonVariants({
                                variant: "outline",
                                size: "sm",
                              })}
                            >
                              {status.action}
                            </Link>
                            <form action={deleteLine.bind(null, line.id)}>
                              <Button
                                type="submit"
                                variant="ghost"
                                size="icon"
                                aria-label={`Remove ${line.name}`}
                              >
                                <Trash2 />
                              </Button>
                            </form>
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                );
              },
            )}
          </section>
        );
      })}
    </div>
  );
}
