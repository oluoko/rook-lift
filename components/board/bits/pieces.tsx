"use client";

import { useRef, useState, type PointerEvent } from "react";
import { toast } from "sonner";
import { clearCandidates, generateCandidateMoves } from "@/actions/game";
import { useBoardContext } from "@/context/board-context";
import { useEngine } from "@/hooks/use-engine";
import { useMakeMove } from "@/hooks/use-make-move";
import arbiter from "@/lib/arbiter";
import type { GameAction, GameState, Piece, SquareCoords } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useViewedPosition } from "@/hooks/ use-view";

type Selection = SquareCoords & { piece: Piece };
type DragState = Selection & { x: number; y: number };

export default function Pieces({ flipped }: { flipped: boolean }) {
  const boardRef = useRef<HTMLDivElement>(null);
  const { boardState, dispatch } = useBoardContext() as {
    boardState: GameState;
    dispatch: (action: GameAction) => void;
  };
  const {
    turn,
    status,
    started,
    castlingDirections,
    position,
    candidateMoves,
  } = boardState;
  const { position: currentPosition, ply } = useViewedPosition();
  const previousPosition = position[ply - 1];

  const [drag, setDrag] = useState<DragState | null>(null);
  const [selected, setSelected] = useState<Selection | null>(null);
  const makeMove = useMakeMove();
  const { isEngineTurn } = useEngine();
  const canPlay = started && status === "ongoing" && !isEngineTurn;

  const locate = (clientX: number, clientY: number) => {
    const board = boardRef.current;
    if (!board) return null;

    const { width, left, top } = board.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    const col = Math.floor((x / width) * 8);
    const row = Math.floor((y / width) * 8);
    const onBoard = col >= 0 && col < 8 && row >= 0 && row < 8;
    const square = onBoard
      ? { rank: flipped ? row : 7 - row, file: flipped ? 7 - col : col }
      : null;

    return { x, y, square };
  };

  const isCandidate = ({ rank, file }: SquareCoords) =>
    candidateMoves.includes(`${rank},${file}`);

  const showMoves = ({ rank, file, piece }: Selection) => {
    if (!canPlay || piece[0] !== turn) {
      dispatch(clearCandidates());
      return;
    }

    dispatch(
      generateCandidateMoves(
        arbiter.getValidMoves({
          position: currentPosition,
          previousPosition,
          castlingDirections: castlingDirections[turn],
          piece,
          rank,
          file,
        }),
      ),
    );
  };

  const attemptMove = (from: Selection, to: SquareCoords) => {
    setSelected(null);

    const movable = canPlay && from.piece[0] === turn;
    const current = currentPosition[from.rank][from.file] === from.piece;

    if (movable && current && isCandidate(to)) makeMove(from, to);
    else dispatch(clearCandidates());
  };

  const startDrag = (
    e: PointerEvent<HTMLDivElement>,
    rank: number,
    file: number,
    piece: Piece,
  ) => {
    if (e.button !== 0) return;

    if (!started) {
      toast.info("Press Start Game to begin");
      return;
    }

    if (selected && isCandidate({ rank, file })) {
      attemptMove(selected, { rank, file });
      return;
    }

    const point = locate(e.clientX, e.clientY);
    if (!point) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    showMoves({ rank, file, piece });
    setDrag({ rank, file, piece, x: point.x, y: point.y });
  };

  const onBoardPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !selected) return;
    if ((e.target as HTMLElement).closest(".piece")) return;

    const square = locate(e.clientX, e.clientY)?.square;
    if (square) attemptMove(selected, square);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag) return;

    const point = locate(e.clientX, e.clientY);
    if (point) setDrag({ ...drag, x: point.x, y: point.y });
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    setDrag(null);

    const square = locate(e.clientX, e.clientY)?.square;
    if (!square) return;

    if (square.rank !== drag.rank || square.file !== drag.file) {
      attemptMove(drag, square);
      return;
    }

    if (selected?.rank === drag.rank && selected.file === drag.file) {
      setSelected(null);
      dispatch(clearCandidates());
    } else {
      setSelected(drag);
    }
  };

  return (
    <div
      ref={boardRef}
      onPointerDown={onBoardPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={() => setDrag(null)}
      onContextMenu={(e) => e.preventDefault()}
      className="pieces absolute inset-0"
    >
      {currentPosition.map((row, rank) =>
        row.map((piece, file) =>
          piece !== " " ? (
            <SinglePiece
              key={`${rank}-${file}`}
              rank={rank}
              file={file}
              piece={piece}
              flipped={flipped}
              isDragging={drag?.rank === rank && drag?.file === file}
              isSelected={selected?.rank === rank && selected?.file === file}
              dragX={drag?.x}
              dragY={drag?.y}
              onPointerDown={startDrag}
            />
          ) : null,
        ),
      )}
    </div>
  );
}

export function SinglePiece({
  rank,
  file,
  piece,
  flipped,
  isDragging,
  isSelected,
  dragX,
  dragY,
  onPointerDown,
}: {
  rank: number;
  file: number;
  piece: Piece;
  flipped: boolean;
  isDragging: boolean;
  isSelected: boolean;
  dragX?: number;
  dragY?: number;
  onPointerDown: (
    e: PointerEvent<HTMLDivElement>,
    rank: number,
    file: number,
    piece: Piece,
  ) => void;
}) {
  const col = flipped ? 7 - file : file;
  const row = flipped ? rank : 7 - rank;

  const style =
    isDragging && dragX !== undefined && dragY !== undefined
      ? { left: dragX, top: dragY, transform: "translate(-50%, -50%)" }
      : { left: `${col * 12.5}%`, top: `${row * 12.5}%` };

  return (
    <div
      className={cn(
        "piece w-[12.5%] h-[12.5%] absolute bg-center bg-size-[90%] md:bg-size-[100%] bg-no-repeat touch-none",
        piece,
        isDragging ? "z-50 cursor-grabbing" : "cursor-grab",
        isSelected && "ring-4 ring-yellow-400/70 rounded-full",
      )}
      style={style}
      onPointerDown={(e) => onPointerDown(e, rank, file, piece)}
    />
  );
}

export function PieceImage({ piece }: { piece: Piece }) {
  return (
    <div
      className={cn(
        "piece bg-center size-25 bg-size-[90%] md:bg-size-[100%] bg-no-repeat touch-none",
        piece,
      )}
    />
  );
}
