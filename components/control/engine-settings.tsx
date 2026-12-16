"use client";

import { Bot, Lock, Users } from "lucide-react";
import { useBoardContext } from "@/context/board-context";
import { useEngineStore } from "@/hooks/use-engine-store";
import { LEVELS, type Level } from "@/lib/engine/levels";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { GameState } from "@/lib/types";
import { cn } from "@/lib/utils";

const triggerClass =
  "h-10 w-full rounded-lg border-primary/20 bg-background/60 px-3 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-background";

const labelClass =
  "hidden items-center gap-1 text-[0.7rem] font-semibold uppercase tracking-wider text-muted-foreground md:flex";

const OPPONENTS = [
  { value: "human", label: "Two players", side: null },
  { value: "w", label: "Play as White", side: "bg-white" },
  { value: "b", label: "Play as Black", side: "bg-black" },
];

function OpponentLabel({ label, side }: (typeof OPPONENTS)[number]) {
  return (
    <span className="flex items-center gap-2">
      {side ? (
        <>
          <Bot className="size-4 shrink-0" />
          <span className={cn("size-3 shrink-0 rounded-full border", side)} />
        </>
      ) : (
        <Users className="size-4 shrink-0" />
      )}
      {label}
    </span>
  );
}

export default function EngineSettings() {
  const { boardState } = useBoardContext() as { boardState: GameState };
  const { enabled, playerColor, level, configure } = useEngineStore();
  const started = boardState.movesList.length > 0;
  const opponent = enabled ? playerColor : "human";
  const selectedOpponent = OPPONENTS.find(({ value }) => value === opponent)!;

  return (
    <div className="grid auto-cols-fr grid-flow-col gap-2 border-b pb-3 text-left">
      <div className="flex min-w-0 flex-col gap-1">
        <span className={labelClass}>Opponent</span>
        <Select
          value={opponent}
          onValueChange={(value) =>
            configure(
              value === "w" || value === "b"
                ? { enabled: true, playerColor: value }
                : { enabled: false },
            )
          }
        >
          <SelectTrigger className={triggerClass} aria-label="Opponent">
            <SelectValue>
              <OpponentLabel {...selectedOpponent} />
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {OPPONENTS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                <OpponentLabel {...option} />
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {enabled && (
        <div className="flex min-w-0 flex-col gap-1">
          <span className={labelClass}>
            Strength
            {started && (
              <Lock className="size-3" aria-label="Locked during game" />
            )}
          </span>
          <Select
            value={level}
            disabled={started}
            onValueChange={(value) => configure({ level: value as Level })}
          >
            <SelectTrigger className={triggerClass} aria-label="Engine level">
              <SelectValue>{LEVELS[level as Level].label}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {Object.entries(LEVELS).map(([key, { label }]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
    </div>
  );
}
