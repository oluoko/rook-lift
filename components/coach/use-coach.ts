"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Chess } from "chess.js";
import { explainMistake, getNotes, writeNotes } from "@/actions/coach";
import { createEngine } from "@/components/coach/evaluate";
import { toMove, type Engine } from "@/components/coach/facts";

const NOTES_DEPTH = 12;
const MISTAKE_DEPTH = 14;

export function useMoveNotes(
  startFen: string | undefined,
  moves: string[],
  generate: boolean,
) {
  const [saved, setSaved] = useState<{
    key: string;
    notes: string[];
  } | null>(null);
  const [status, setStatus] = useState("");
  const [attempt, setAttempt] = useState(0);
  const key = `${startFen} ${moves.join(" ")}`;

  const run = useEffectEvent(async (signal: AbortSignal) => {
    const cached = await getNotes(startFen, moves);
    if (signal.aborted) return;
    if (cached.error) return setStatus(cached.error);
    if (cached.notes) return setSaved({ key, notes: cached.notes });
    if (!generate) return;

    const engine = createEngine();
    signal.addEventListener("abort", engine.quit, { once: true });

    const chess = new Chess(startFen);
    const engines: Engine[] = [];

    for (let ply = 0; ply <= moves.length; ply++) {
      setStatus(`Stockfish is checking move ${ply}/${moves.length}…`);
      engines.push(await engine.evaluate(chess.fen(), NOTES_DEPTH));
      if (ply < moves.length) chess.move(toMove(moves[ply]));
    }
    engine.quit();

    setStatus("Your coach is writing notes…");
    const result = await writeNotes(startFen, moves, engines);
    if (signal.aborted) return;

    if (result.notes) setSaved({ key, notes: result.notes });
    setStatus(result.error ?? "");
  });

  useEffect(() => {
    const controller = new AbortController();

    run(controller.signal).catch(() => setStatus("The coach is unavailable"));

    return () => controller.abort();
  }, [key, generate, attempt]);

  const notes = saved?.key === key ? saved.notes : null;

  return { notes, status, retry: () => setAttempt((n) => n + 1) };
}

export function useMistakeCoach() {
  const [mistake, setMistake] = useState<{
    at: number;
    text: string | null;
  } | null>(null);
  const latest = useRef(0);

  const explain = async ({
    startFen,
    moves,
    attempted,
    expected,
  }: {
    startFen?: string;
    moves: string[];
    attempted: string;
    expected?: string;
  }) => {
    const request = ++latest.current;
    const at = moves.length;
    setMistake({ at, text: null });

    const engine = createEngine();

    try {
      const chess = new Chess(startFen);
      moves.forEach((move) => chess.move(toMove(move)));
      const before = await engine.evaluate(chess.fen(), MISTAKE_DEPTH);
      chess.move(toMove(attempted));
      const after = await engine.evaluate(chess.fen(), MISTAKE_DEPTH);

      const result = await explainMistake({
        startFen,
        moves,
        attempted,
        expected,
        before,
        after,
      });
      if (request === latest.current) {
        setMistake({ at, text: result.text ?? result.error ?? "" });
      }
    } catch {
      if (request === latest.current) {
        setMistake({ at, text: "The coach is unavailable" });
      }
    } finally {
      engine.quit();
    }
  };

  return { mistake, explain };
}
