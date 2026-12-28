"use client";

import { Bot, Lock, Users } from "lucide-react";
import { newGame, startGame } from "@/actions/game";
import { Button } from "@/components/ui/button";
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
import { playSound } from "@/lib/sounds";
import type { GameAction, GameState } from "@/lib/types";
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
  const { boardState, dispatch } = useBoardContext() as {
    boardState: GameState;
    dispatch: (action: GameAction) => void;
  };
  const { enabled, playerColor, level, configure } = useEngineStore();
  const { started, status } = boardState;
  const isOver = status !== "ongoing" && status !== "promoting";
  const opponent = enabled ? playerColor : "human";
  const selectedOpponent = OPPONENTS.find(({ value }) => value === opponent)!;

  return (
    <div className="flex flex-col gap-2 border-b pb-3">
      <div className="grid auto-cols-fr grid-flow-col gap-2 text-left">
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
                {Object.entries(LEVELS).map(([key, { label, hint }]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                    <span className="text-xs text-muted-foreground">
                      {hint}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      <Button
        className="w-full"
        disabled={started && !isOver}
        onClick={() => {
          if (!isOver) playSound("game-start");
          dispatch(isOver ? newGame() : startGame());
        }}
      >
        {isOver ? "New Game" : started ? "Game in progress" : "Start Game"}
      </Button>
    </div>
  );
}
