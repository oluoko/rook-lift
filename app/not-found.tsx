import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Home, User } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <div className="flex max-w-md flex-col items-center space-y-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border bg-destructive text-5xl shadow-sm">
          ♜
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Error 404 • Illegal Move
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Square Not Found
          </h1>
          <p className="text-muted-foreground">
            That coordinate isn&apos;t on the board. The page you&apos;re
            looking for may have been captured, moved, or never existed.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/" className={buttonVariants({ variant: "default" })}>
            <Home className="mr-2 h-4 w-4" />
            Return to Home Rank
          </Link>
          <Link
            href="/profile"
            className={buttonVariants({ variant: "outline" })}
          >
            <User className="mr-2 h-4 w-4" />
            Go to Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
