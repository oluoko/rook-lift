"use client";

import {
  useEffect,
  useEffectEvent,
  useMemo,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { Chess, type Square as SquareName } from "chess.js";
import {
  ArrowDownUp,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ArrowLayer from "@/components/board/bits/arrow-layer";
import CapturedPieces from "@/components/board/bits/captured-pieces";
import Square from "@/components/board/bits/square";
import PromotionBox from "@/components/popup/promotion-box";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { buildArrowPoints } from "@/lib/arrows";
import { COLORS } from "@/lib/constants";
import { parseUciMove } from "@/lib/engine/uci";
import { cn } from "@/lib/utils";

const FILES = "abcdefgh";
const TYPING = "input, textarea, select, [role=listbox], [role=combobox]";
const VALUES: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

type Drag = { from: SquareName; x: number; y: number; wasSelected: boolean };

interface ChessBoardProps {
  startFen?: string;
  moves: string[];
  ply: number;
  onPlyChange?: (ply: number) => void;
  onMove?: (uci: string) => void;
  onBlocked?: () => void;
  movable?: boolean;
  flipped?: boolean;
  suggestion?: string;
  hint?: string;
  actions?: ReactNode;
  overlay?: ReactNode;
  className?: string;
}

const toName = (file: number, rank: number) =>
  `${FILES[file]}${rank + 1}` as SquareName;

export default function ChessBoard({
  startFen,
  moves,
  ply,
  onPlyChange,
  onMove,
  onBlocked,
  movable = false,
  flipped: baseFlipped = false,
  suggestion,
  hint,
  actions,
  overlay,
  className,
}: ChessBoardProps) {
  const [manualFlip, setManualFlip] = useState(false);
  const [selection, setSelection] = useState<{
    fen: string;
    square: SquareName;
  } | null>(null);
  const [promotion, setPromotion] = useState<{
    fen: string;
    from: SquareName;
    to: SquareName;
  } | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const flipped = manualFlip !== baseFlipped;

  const { fen, history } = useMemo(() => {
    const chess = new Chess(startFen);
    moves.slice(0, ply).forEach((uci) =>
      chess.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci[4],
      }),
    );
    return { fen: chess.fen(), history: chess.history({ verbose: true }) };
  }, [startFen, moves, ply]);

  const chess = useMemo(() => new Chess(fen), [fen]);
  const turn = chess.turn();
  const selected = selection?.fen === fen ? selection.square : null;
  const promoting = promotion?.fen === fen ? promotion : null;
  const targets: string[] = selected
    ? chess.moves({ square: selected, verbose: true }).map((move) => move.to)
    : [];
  const last = history[history.length - 1];

  const pieces = chess
    .board()
    .flat()
    .flatMap((cell) => (cell ? [cell] : []));
  const lead = pieces.reduce(
    (total, { color, type }) =>
      total + (color === "w" ? VALUES[type] : -VALUES[type]),
    0,
  );

  const capturedBy = (color: "w" | "b") => (
    <CapturedPieces
      color={color === "w" ? "b" : "w"}
      types={history
        .flatMap((move) =>
          move.color === color && move.captured ? [move.captured] : [],
        )
        .sort((a, b) => VALUES[a] - VALUES[b])}
      lead={color === "w" ? lead : -lead}
    />
  );

  const squares = Array.from({ length: 64 }, (_, i) => {
    const col = i % 8;
    const row = Math.floor(i / 8);
    const file = flipped ? 7 - col : col;
    const rank = flipped ? row : 7 - row;
    return { col, row, file, rank, name: toName(file, rank) };
  });

  const locate = (e: PointerEvent<HTMLDivElement>) => {
    const { width, left, top } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const col = Math.floor((x / width) * 8);
    const row = Math.floor((y / width) * 8);
    const found = squares.find((s) => s.col === col && s.row === row);

    return { x, y, square: col >= 0 && col < 8 ? found?.name : undefined };
  };

  const play = (from: SquareName, to: SquareName) => {
    setSelection(null);

    if (chess.get(from)?.type === "p" && /[18]$/.test(to)) {
      setPromotion({ fen, from, to });
    } else {
      onMove?.(`${from}${to}`);
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || promoting) return;
    if (!movable) return onBlocked?.();

    const { x, y, square } = locate(e);
    if (!square) return;
    if (selected && targets.includes(square)) return play(selected, square);

    if (chess.get(square)?.color !== turn) return setSelection(null);

    e.currentTarget.setPointerCapture(e.pointerId);
    setSelection({ fen, square });
    setDrag({ from: square, x, y, wasSelected: selected === square });
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag) return;

    const { x, y } = locate(e);
    setDrag({ ...drag, x, y });
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    setDrag(null);

    const { square } = locate(e);
    if (square === drag.from) {
      if (drag.wasSelected) setSelection(null);
    } else if (movable && square && targets.includes(square)) {
      play(drag.from, square);
    }
  };

  const steps = [
    { label: "First position", Icon: ChevronFirst, target: 0 },
    { label: "Previous move", Icon: ChevronLeft, target: ply - 1 },
    { label: "Next move", Icon: ChevronRight, target: ply + 1 },
    { label: "Latest position", Icon: ChevronLast, target: moves.length },
  ];

  const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (!onPlyChange || e.altKey || e.ctrlKey || e.metaKey) return;
    if ((e.target as HTMLElement).closest?.(TYPING)) return;

    const target = {
      ArrowLeft: ply - 1,
      ArrowRight: ply + 1,
      Home: 0,
      End: moves.length,
    }[e.key];
    if (target === undefined) return;

    e.preventDefault();
    if (target >= 0 && target <= moves.length) onPlyChange(target);
  });

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className={cn("flex w-full flex-col", className)}>
      {capturedBy(flipped ? "w" : "b")}

      <div className="relative w-full bg-red-950/70 md:p-1">
        <AspectRatio ratio={1}>
          <ArrowLayer
            flipped={flipped}
            positionKey={fen}
            board={
              <div className="grid grid-cols-8 grid-rows-8 size-full">
                {squares.map(({ name, file, rank, col, row }) => (
                  <Square
                    key={name}
                    isDark={(rank + file) % 2 === 0}
                    rankLabel={col === 0 ? rank + 1 : undefined}
                    fileLabel={row === 7 ? FILES[file] : undefined}
                    className={cn(
                      "square",
                      (last?.from === name || last?.to === name) && "last-move",
                      selected === name && "ring-4 ring-inset ring-yellow-400",
                      hint === name && "ring-4 ring-inset ring-blue-500",
                      targets.includes(name) &&
                        (chess.get(name) ? "attacking" : "highlight"),
                      chess.inCheck() &&
                        chess.get(name)?.type === "k" &&
                        chess.get(name)?.color === turn &&
                        "checked",
                    )}
                  />
                ))}
              </div>
            }
          >
            <div
              className="absolute inset-0"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={() => setDrag(null)}
            >
              {squares.map(({ name, col, row }) => {
                const piece = chess.get(name);
                if (!piece) return null;

                const isDragging = drag?.from === name;

                return (
                  <div
                    key={name}
                    className={cn(
                      "piece absolute h-[12.5%] w-[12.5%] bg-center bg-no-repeat bg-size-[90%] md:bg-size-[100%]",
                      `${piece.color}${piece.type}`,
                      movable &&
                        piece.color === turn &&
                        "cursor-grab touch-none",
                      isDragging && "z-50 cursor-grabbing",
                    )}
                    style={
                      isDragging
                        ? {
                            left: drag.x,
                            top: drag.y,
                            transform: "translate(-50%, -50%)",
                          }
                        : { left: `${col * 12.5}%`, top: `${row * 12.5}%` }
                    }
                  />
                );
              })}
            </div>

            {suggestion && (
              <svg
                viewBox="0 0 800 800"
                className="pointer-events-none absolute inset-0 z-30 size-full opacity-80"
                aria-hidden="true"
              >
                <polygon
                  points={buildArrowPoints(parseUciMove(suggestion), flipped)}
                  fill={COLORS.blue}
                />
              </svg>
            )}
          </ArrowLayer>

          {promoting && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40">
              <PromotionBox
                color={turn}
                onSelect={(option) => {
                  setPromotion(null);
                  onMove?.(`${promoting.from}${promoting.to}${option}`);
                }}
                onCancel={() => setPromotion(null)}
              />
            </div>
          )}
          {overlay}
        </AspectRatio>
      </div>

      {capturedBy(flipped ? "b" : "w")}

      <div className="flex flex-wrap items-center justify-center gap-2 py-1">
        {onPlyChange &&
          steps.map(({ label, Icon, target }) => (
            <Button
              key={label}
              variant="outline"
              aria-label={label}
              disabled={target < 0 || target > moves.length || target === ply}
              onClick={() => onPlyChange(target)}
            >
              <Icon />
            </Button>
          ))}
        <Button
          variant="outline"
          aria-label="Flip board"
          onClick={() => setManualFlip((flip) => !flip)}
        >
          <ArrowDownUp />
        </Button>
        {actions}
      </div>
    </div>
  );
}
