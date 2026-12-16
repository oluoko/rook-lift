import { LEVELS, type Level } from "@/lib/engine/levels";

export interface ChessEngine {
  getBestMove(
    moves: string[],
    level: Level,
    signal: AbortSignal,
  ): Promise<string>;
}

const ENGINE_URL = "/engine/stockfish-19-lite-single.js";

export const stockfish: ChessEngine = {
  getBestMove(moves, level, signal) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(ENGINE_URL);
      const { skill, go } = LEVELS[level];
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
