"use client";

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

const selectClass = "w-full rounded-md border bg-background p-2 text-sm";

export default function EngineSettings() {
  const { boardState } = useBoardContext() as { boardState: GameState };
  const { enabled, playerColor, level, configure } = useEngineStore();
  const started = boardState.movesList.length > 0;

  return (
    <div className="flex gap-2 pb-2">
      <Select
        value={enabled ? playerColor : "human"}
        onValueChange={(value) =>
          configure(
            value === "w" || value === "b"
              ? { enabled: true, playerColor: value }
              : { enabled: false },
          )
        }
      >
        <SelectTrigger className={selectClass} aria-label="Opponent">
          <SelectValue placeholder="Opponent" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="human">Two players</SelectItem>
          <SelectItem value="w">Stockfish, you play White</SelectItem>
          <SelectItem value="b">Stockfish, you play Black</SelectItem>
        </SelectContent>
      </Select>

      {enabled && (
        <Select
          value={level}
          disabled={started}
          onValueChange={(value) => configure({ level: value as Level })}
        >
          <SelectTrigger className={selectClass} aria-label="Engine level">
            <SelectValue placeholder="Engine level" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(LEVELS).map(([key, { label }]) => (
              <SelectItem key={key} value={key}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  );
}
