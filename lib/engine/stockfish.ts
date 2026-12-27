import { Chess } from "chess.js";
import { LEVELS, type Level } from "@/lib/engine/levels";

export interface ChessEngine {
  getBestMove(
    moves: string[],
    level: Level,
    signal: AbortSignal,
  ): Promise<string>;
}

export const ENGINE_URL = "/engine/stockfish-19-lite-single.js";

const RANDOM_MOVE_DELAY = 500;

const getRandomMove = (moves: string[]) => {
  const chess = new Chess();

  moves.forEach((move) =>
    chess.move({
      from: move.slice(0, 2),
      to: move.slice(2, 4),
      promotion: move[4],
    }),
  );

  const legal = chess.moves({ verbose: true });
  return legal[Math.floor(Math.random() * legal.length)].lan;
};

export const stockfish: ChessEngine = {
  getBestMove(moves, level, signal) {
    return new Promise((resolve, reject) => {
      const { skill, go, randomness } = LEVELS[level];

      if (Math.random() < randomness) {
        const timer = setTimeout(
          () => resolve(getRandomMove(moves)),
          RANDOM_MOVE_DELAY,
        );
        signal.addEventListener("abort", () => clearTimeout(timer), {
          once: true,
        });
        return;
      }

      const worker = new Worker(ENGINE_URL);
      const stop = () => worker.terminate();

      signal.addEventListener("abort", stop, { once: true });

      worker.onerror = () => {
        stop();
        reject(new Error("The engine failed to load"));
      };

      worker.onmessage = ({ data }) => {
        const [type, move] = String(data).split(" ");

        if (type === "uciok") {
          worker.postMessage(`setoption name Skill Level value ${skill}`);
          worker.postMessage(`position startpos moves ${moves.join(" ")}`);
          worker.postMessage(`go ${go}`);
        }

        if (type === "bestmove") {
          stop();
          resolve(move);
        }
      };

      worker.postMessage("uci");
    });
  },
};
