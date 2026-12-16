import { useEffect, useEffectEvent } from "react";
import { saveGame } from "@/actions/saved-games";
import { useBoardContext } from "@/context/board-context";
import { useEngineStore } from "@/hooks/use-engine-store";
import { buildPgn } from "@/lib/engine/pgn";
import type { GameState, GameStatus } from "@/lib/types";

let gameId: string | null = null;

const isGameOver = (status: GameStatus) =>
  status !== "ongoing" && status !== "promoting";

export function useAutoSave() {
  const { boardState } = useBoardContext() as { boardState: GameState };
  const { movesList, status } = boardState;

  const save = useEffectEvent(() => {
    if (movesList.length === 0) {
      gameId = null;
      return;
    }
    if (!isGameOver(status)) return;

    gameId ??= crypto.randomUUID();
    saveGame(gameId, buildPgn(boardState, useEngineStore.getState())).catch(
      () => console.error("Couldn't save the game"),
    );
  });

  useEffect(() => {
    save();
  }, [movesList.length, status]);
}
