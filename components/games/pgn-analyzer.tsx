"use client";

import { useState, type ChangeEvent } from "react";
import { Chess } from "chess.js";
import { toast } from "sonner";
import Analysis from "@/components/games/analysis";
import { Button } from "@/components/ui/button";

const fieldClass = "w-full rounded-md border bg-background px-3 py-2 text-sm";

const isPlayable = (pgn: string) => {
  try {
    const chess = new Chess();
    chess.loadPgn(pgn);
    return chess.history().length > 0;
  } catch {
    return false;
  }
};

export default function PgnAnalyzer() {
  const [text, setText] = useState("");
  const [pgn, setPgn] = useState<string | null>(null);

  const load = (value: string) => {
    const trimmed = value.trim();
    if (isPlayable(trimmed)) setPgn(trimmed);
    else toast.error("That doesn't look like a single valid PGN game");
  };

  const openFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const content = await file.text();
    setText(content);
    load(content);
  };

  if (pgn) {
    return (
      <div className="flex flex-col items-center gap-2">
        <Button variant="outline" onClick={() => setPgn(null)}>
          Analyse another game
        </Button>
        <div className="w-full">
          <Analysis key={pgn} pgn={pgn} />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-3 md:p-4">
      <h1 className="text-xl font-semibold">Analyse a game</h1>
      <textarea
        className={`${fieldClass} min-h-60 font-mono`}
        aria-label="PGN"
        placeholder="Paste a PGN, e.g. 1. e4 e5 2. Nf3 Nc6"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Button disabled={!text.trim()} onClick={() => load(text)}>
        Analyse
      </Button>
      <label className="flex flex-col gap-1 text-sm text-muted-foreground">
        Or open a .pgn file
        <input
          type="file"
          accept=".pgn,text/plain"
          className={fieldClass}
          onChange={openFile}
        />
      </label>
    </div>
  );
}
