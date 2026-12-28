"use client";

import { useState } from "react";
import { Chess } from "chess.js";
import ChessBoard from "@/components/board/chess-board";

const getMoves = (pgn: string) => {
  const chess = new Chess();
  chess.loadPgn(pgn);
  return chess.history({ verbose: true }).map((move) => move.lan);
};

export default function Replay({ pgn }: { pgn: string }) {
  const [moves] = useState(() => getMoves(pgn));
  const [ply, setPly] = useState(moves.length);

  return (
    <div className="-mx-4 md:mx-auto md:w-full md:max-w-[70dvh] md:p-4">
      <ChessBoard moves={moves} ply={ply} onPlyChange={setPly} />
    </div>
  );
}
