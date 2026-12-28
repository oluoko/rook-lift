"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Chess } from "chess.js";
import { toast } from "sonner";
import { saveLine } from "@/actions/repertoire";
import ChessBoard from "@/components/board/chess-board";
import { Button } from "@/components/ui/button";
import { getOpeningName } from "@/lib/openings";

const fieldClass = "w-full rounded-md border bg-background px-3 py-2 text-sm";

const toSan = (moves: string[]) => {
  const chess = new Chess();
  return moves.map(
    (uci) =>
      chess.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci[4],
      }).san,
  );
};

export default function LineBuilder() {
  const router = useRouter();
  const [moves, setMoves] = useState<string[]>([]);
  const [ply, setPly] = useState(0);
  const [color, setColor] = useState<"w" | "b">("w");
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const sans = toSan(moves);
  const opening = getOpeningName(sans);

  const onMove = (uci: string) => {
    setMoves([...moves.slice(0, ply), uci]);
    setPly(ply + 1);
  };

  const load = () => {
    try {
      const chess = new Chess();
      chess.loadPgn(text);
      const loaded = chess.history({ verbose: true }).map((move) => move.lan);
      setMoves(loaded);
      setPly(loaded.length);
    } catch {
      toast.error("Couldn't read those moves");
    }
  };

  const save = async () => {
    const saved = await saveLine(name || opening, color, sans);
    if (saved) router.push("/openings");
    else toast.error("Add at least one move (30 full moves at most)");
  };

  return (
    <div className="mx-auto flex w-full max-w-[65dvh] flex-col gap-3 md:p-4">
      <p className="text-sm font-semibold">{opening}</p>

      <div className="-mx-4 md:mx-0">
        <ChessBoard
          moves={moves}
          ply={ply}
          onPlyChange={setPly}
          onMove={onMove}
          movable
          flipped={color === "b"}
        />
      </div>

      <p className="min-h-5 text-sm text-muted-foreground">
        {sans.map((san, i) => (i % 2 ? san : `${i / 2 + 1}. ${san}`)).join(" ")}
      </p>

      <div className="flex gap-2">
        {(["w", "b"] as const).map((side) => (
          <Button
            key={side}
            variant={color === side ? "default" : "outline"}
            onClick={() => setColor(side)}
          >
            I play {side === "w" ? "White" : "Black"}
          </Button>
        ))}
      </div>

      <input
        className={fieldClass}
        aria-label="Line name"
        placeholder={opening}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Button disabled={moves.length === 0} onClick={save}>
        Save line
      </Button>

      <textarea
        className={fieldClass}
        aria-label="Paste moves"
        placeholder="Or paste moves: 1. e4 c5 2. c3"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Button variant="outline" disabled={!text.trim()} onClick={load}>
        Load moves
      </Button>
    </div>
  );
}
