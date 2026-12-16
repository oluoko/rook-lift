import { create } from "zustand";
import { useBoardContext } from "@/context/board-context";
import type { GameState } from "@/lib/types";

interface ViewStore {
  viewPly: number | null;
  goTo: (ply: number, latest: number) => void;
  goLive: () => void;
}

export const useViewStore = create<ViewStore>((set) => ({
  viewPly: null,
  goTo: (ply, latest) =>
    set({ viewPly: ply >= latest ? null : Math.max(ply, 0) }),
  goLive: () => set({ viewPly: null }),
}));

export function useViewedPosition() {
  const { boardState } = useBoardContext() as { boardState: GameState };
  const viewPly = useViewStore((state) => state.viewPly);
  const latest = boardState.position.length - 1;
  const ply = Math.min(viewPly ?? latest, latest);

  return {
    ply,
    latest,
    isLive: ply === latest,
    position: boardState.position[ply],
  };
}
