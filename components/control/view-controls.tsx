"use client";

import { useEffect } from "react";
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Copy,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useBoardContext } from "@/context/board-context";
import { useEngineStore } from "@/hooks/use-engine-store";
import { buildPgn } from "@/lib/engine/pgn";
import type { GameState } from "@/lib/types";
import { useViewedPosition, useViewStore } from "@/hooks/ use-view";
import Link from "next/link";
import { History } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useAutoSave } from "@/hooks/use-auto-save";

export default function ViewControls() {
  useAutoSave();
  const { boardState } = useBoardContext() as { boardState: GameState };
  const opponent = useEngineStore();
  const { viewPly, goTo, goLive } = useViewStore();
  const { ply, latest, isLive } = useViewedPosition();

  useEffect(() => {
    if (viewPly !== null && viewPly >= latest) goLive();
  }, [viewPly, latest, goLive]);

  const steps = [
    {
      label: "First position",
      Icon: ChevronFirst,
      target: 0,
      disabled: ply === 0,
    },
    {
      label: "Previous move",
      Icon: ChevronLeft,
      target: ply - 1,
      disabled: ply === 0,
    },
    {
      label: "Next move",
      Icon: ChevronRight,
      target: ply + 1,
      disabled: isLive,
    },
    {
      label: "Latest position",
      Icon: ChevronLast,
      target: latest,
      disabled: isLive,
    },
  ];

  const copyPgn = () =>
    navigator.clipboard
      .writeText(buildPgn(boardState, opponent))
      .then(() => toast.success("PGN copied"))
      .catch(() => toast.error("Couldn't copy the PGN"));

  return (
    <div className="flex justify-center gap-2 border-t pt-3">
      {steps.map(({ label, Icon, target, disabled }) => (
        <Button
          key={label}
          variant="outline"
          aria-label={label}
          disabled={disabled}
          onClick={() => goTo(target, latest)}
        >
          <Icon />
        </Button>
      ))}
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
