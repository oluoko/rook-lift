import { create } from "zustand";
import type { Level } from "@/lib/engine/levels";
import type { Turn } from "@/lib/types";

interface EngineStore {
  enabled: boolean;
  playerColor: Turn;
  level: Level;
  configure: (settings: Partial<Omit<EngineStore, "configure">>) => void;
}

export const useEngineStore = create<EngineStore>((set) => ({
  enabled: false,
  playerColor: "w",
  level: "casual",
  configure: (settings) => set(settings),
}));
