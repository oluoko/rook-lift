"use client";

import { ReactNode, useReducer } from "react";
import NextTopLoader from "nextjs-toploader";
import { ThemeProvider } from "@/components/theme-provider";
import BoardContext from "@/context/board-context";
import { boardReducer } from "@/context/board-reducer";
import { initialGameState } from "@/lib/constants";
import { Toaster } from "@/components/ui/sonner";

export default function AppProviders({ children }: { children: ReactNode }) {
  const [boardState, dispatch] = useReducer(boardReducer, initialGameState);

  const boardProviderState = {
    boardState,
    dispatch,
  };
  return (
    <BoardContext.Provider value={boardProviderState}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <NextTopLoader
          color="#1e9df1"
          showSpinner={false}
          shadow="0 0 10px #1e9df1"
        />
        <Toaster richColors position="top-right" />
        {children}
      </ThemeProvider>
    </BoardContext.Provider>
  );
}
