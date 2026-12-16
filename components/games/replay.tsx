"use client";

import { useState } from "react";
import { Chess } from "chess.js";
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { DARK, LIGHT } from "@/components/board/bits/square";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Replay({ pgn }: { pgn: string }) {
  const [boards] = useState(() => {
    const chess = new Chess();
    chess.loadPgn(pgn);
    const moves = chess.history({ verbose: true });

    return [
      new Chess().board(),
      ...moves.map((move) => new Chess(move.after).board()),
    ];
  });
  const [ply, setPly] = useState(boards.length - 1);
  const last = boards.length - 1;

  const steps = [
    { label: "First position", Icon: ChevronFirst, target: 0 },
    { label: "Previous move", Icon: ChevronLeft, target: Math.max(ply - 1, 0) },
    { label: "Next move", Icon: ChevronRight, target: Math.min(ply + 1, last) },
    { label: "Latest position", Icon: ChevronLast, target: last },
  ];

  return (
    <div className="flex flex-col items-center gap-3 p-4">
      <div className="grid aspect-square w-[min(90vw,75dvh)] grid-cols-8 grid-rows-8">
        {boards[ply].flat().map((cell, i) => (
          <div
            key={i}
            style={{
              backgroundColor: (Math.floor(i / 8) + i) % 2 ? DARK : LIGHT,
            }}
          >
            {cell && (
              <div
                className={cn(
                  "piece size-full bg-contain bg-center bg-no-repeat",
                  `${cell.color}${cell.type}`,
                )}
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        {steps.map(({ label, Icon, target }) => (
          <Button
            key={label}
            variant="outline"
            aria-label={label}
            onClick={() => setPly(target)}
          >
            <Icon />
          </Button>
        ))}
      </div>
    </div>
  );
}
