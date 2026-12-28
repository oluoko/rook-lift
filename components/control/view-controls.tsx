"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Copy, History } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { useBoardContext } from "@/context/board-context";
import { useAutoSave } from "@/hooks/use-auto-save";
import { useEngineStore } from "@/hooks/use-engine-store";
import { useViewedPosition, useViewStore } from "@/hooks/ use-view";
import { buildPgn } from "@/lib/engine/pgn";
import type { GameState } from "@/lib/types";

export default function ViewControls() {
  useAutoSave();
  const { boardState } = useBoardContext() as { boardState: GameState };
  const opponent = useEngineStore();
  const { viewPly, goLive } = useViewStore();
  const { latest } = useViewedPosition();

  useEffect(() => {
    if (viewPly !== null && viewPly >= latest) goLive();
  }, [viewPly, latest, goLive]);

  const copyPgn = () =>
    navigator.clipboard
      .writeText(buildPgn(boardState, opponent))
      .then(() => toast.success("PGN copied"))
      .catch(() => toast.error("Couldn't copy the PGN"));

  return (
    <div className="flex justify-center gap-2 border-t pt-3">
      <Button
        variant="outline"
        aria-label="Copy PGN"
        disabled={latest === 0}
        onClick={copyPgn}
      >
        <Copy />
      </Button>
      <Link
        href="/games"
        aria-label="My games"
        className={buttonVariants({ variant: "outline" })}
      >
        <History />
      </Link>
    </div>
  );
}
