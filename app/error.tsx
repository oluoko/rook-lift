"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { RotateCcw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Rook Lift Application Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <div className="flex max-w-md flex-col items-center space-y-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-destructive/30 bg-destructive/10 text-5xl text-destructive shadow-sm">
          ♚
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-destructive">
            500 • Position Compromised
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Something Went Wrong
          </h1>
          <p className="text-muted-foreground">
            An unexpected blunder occurred while loading this position. Try
            resetting the board or head back to safety.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button onClick={() => reset()} variant="default">
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset Position
          </Button>
          <Link href="/" className={buttonVariants({ variant: "outline" })}>
            <Home className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
