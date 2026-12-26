import { X } from "lucide-react";
import { dismissResult, newGame } from "@/actions/game";
import { PieceImage } from "@/components/board/bits/pieces";
import { Button } from "@/components/ui/button";
import { useBoardContext } from "@/context/board-context";
import { useEngineStore } from "@/hooks/use-engine-store";
import { downloadPgn } from "@/lib/engine/pgn";
import type { GameAction, GameState, GameStatus, Piece } from "@/lib/types";

const ENDINGS: Partial<Record<GameStatus, { text: string; king?: Piece }>> = {
  stalemate: { text: "The game is a draw by stalemate." },
  insufficient: { text: "The game is a draw by insufficient material." },
  repetition: { text: "The game is a draw by threefold repetition." },
  "fifty-moves": { text: "The game is a draw by the fifty-move rule." },
  "white-wins": { text: "White wins by checkmate.", king: "wk" },
  "black-wins": { text: "Black wins by checkmate.", king: "bk" },
  "white-resigns": { text: "Black wins. White has resigned.", king: "bk" },
  "black-resigns": { text: "White wins. Black has resigned.", king: "wk" },
};

export default function GameEnds({ status }: { status: GameStatus }) {
  const { boardState, dispatch } = useBoardContext() as {
    boardState: GameState;
    dispatch: (action: GameAction) => void;
  };
  const opponent = useEngineStore();
  const ending = ENDINGS[status];

  if (!ending) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="relative flex flex-col items-center gap-2 md:gap-4 rounded-md shadow-xl border bg-background text-foreground p-2 pt-10 md:p-4 md:pt-12 w-[90vw] md:w-[35vw]">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Close"
          className="absolute top-1 right-1"
          onClick={() => dispatch(dismissResult())}
        >
          <X />
        </Button>
        {ending.king && <PieceImage piece={ending.king} />}
        <p>{ending.text}</p>
        <Button className="w-full" onClick={() => dispatch(newGame())}>
          New Game
        </Button>
        <Button
          className="w-full"
          variant="secondary"
          onClick={() => downloadPgn(boardState, opponent)}
        >
          Download PGN
        </Button>
      </div>
    </div>
  );
}
