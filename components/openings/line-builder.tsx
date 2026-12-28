"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Chess } from "chess.js";
import { toast } from "sonner";
import { saveLine } from "@/actions/repertoire";
import ChessBoard from "@/components/board/chess-board";
import { formatMoves, uciToSan } from "@/components/openings/groups";
import { Button } from "@/components/ui/button";
import { getOpeningName } from "@/lib/openings";

const fieldClass = "w-full rounded-md border bg-background px-3 py-2 text-sm";

export default function LineBuilder() {
  const router = useRouter();
  const [moves, setMoves] = useState<string[]>([]);
  const [ply, setPly] = useState(0);
  const [color, setColor] = useState<"w" | "b">("w");
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const sans = moves.length ? uciToSan(moves.join(" ")) : [];
  const opening = getOpeningName(sans);

  const onMove = (uci: string) => {
    setMoves([...moves.slice(0, ply), uci]);
    setPly(ply + 1);
  };

  const clear = () => {
    setMoves([]);
    setPly(0);
  };

  const load = () => {
    try {
      const chess = new Chess();
      chess.loadPgn(text);
      const loaded = chess.history({ verbose: true }).map((move) => move.lan);
      if (loaded.length === 0) throw new Error();
      setMoves(loaded);
      setPly(loaded.length);
    } catch {
      toast.error("Couldn't read those moves");
    }
  };

  const save = async () => {
    setSaving(true);
    const saved = await saveLine(name || opening, color, sans);
    if (saved) {
      toast.success("Added to your repertoire");
      router.push("/openings");
    } else {
      setSaving(false);
      toast.error("A line can have 30 full moves at most");
    }
  };

  const saveLabel = () => {
    if (saving) return "Saving…";
    if (moves.length === 0) return "Play a move to begin";
    const count = Math.ceil(moves.length / 2);
    return `Save ${count}-move line`;
  };

  return (
    <div className="mx-auto flex w-full max-w-[65dvh] flex-col gap-3 md:p-4">
      <div>
        <h1 className="text-2xl font-semibold">Create a line</h1>
        <p className="text-sm text-muted-foreground">
          Choose your side, play the moves for both players, then save.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {(["w", "b"] as const).map((side) => (
          <Button
            key={side}
            variant={color === side ? "default" : "outline"}
            aria-pressed={color === side}
            onClick={() => setColor(side)}
          >
            I play {side === "w" ? "White" : "Black"}
          </Button>
        ))}
      </div>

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

      <div className="rounded-xl border bg-card p-3">
        <p className="font-semibold">{opening}</p>
        <p className="text-sm text-muted-foreground">
          {sans.length ? formatMoves(sans) : "No moves yet"}
        </p>
      </div>

      <input
        className={fieldClass}
        aria-label="Line name"
        placeholder={
          moves.length ? `Name (default: ${opening})` : "Name this line"
        }
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <div className="flex gap-2">
        <Button
          className="flex-1"
          disabled={saving || moves.length === 0}
          onClick={save}
        >
          {saveLabel()}
        </Button>
        <Button variant="outline" disabled={moves.length === 0} onClick={clear}>
          Clear board
        </Button>
      </div>

      <details className="rounded-xl border p-3">
        <summary className="cursor-pointer text-sm font-medium">
          Paste moves instead
        </summary>
        <div className="flex flex-col gap-2 pt-2">
          <textarea
            className={fieldClass}
            aria-label="Paste moves"
            placeholder="1. e4 c5 2. c3"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Button variant="outline" disabled={!text.trim()} onClick={load}>
            Put these on the board
          </Button>
        </div>
      </details>
    </div>
  );
}
