import { Chess } from "chess.js";
import type { Engine } from "@/components/coach/facts";
import { ENGINE_URL } from "@/lib/engine/stockfish";

export function createEngine() {
  const worker = new Worker(ENGINE_URL);

  worker.postMessage("uci");

  const evaluate = (fen: string, depth: number) =>
    new Promise<Engine>((resolve, reject) => {
      const chess = new Chess(fen);
      const sign = chess.turn() === "w" ? 1 : -1;

      if (chess.isCheckmate()) return resolve({ cp: -10000 * sign, pv: [] });
      if (chess.isGameOver()) return resolve({ cp: 0, pv: [] });

      let result: Engine = { cp: 0, pv: [] };

      worker.onerror = () => reject(new Error("The engine failed to load"));
      worker.onmessage = ({ data }) => {
        const words = String(data).split(" ");
        if (words[0] === "bestmove") return resolve(result);

        const score = words.indexOf("score");
        const pv = words.indexOf("pv");
        if (score === -1 || pv === -1 || words.includes("lowerbound")) return;
        if (words.includes("upperbound")) return;

        const amount = sign * Number(words[score + 2]);
        result = {
          pv: words.slice(pv + 1, pv + 7),
          ...(words[score + 1] === "mate" ? { mate: amount } : { cp: amount }),
        };
      };

      worker.postMessage(`position fen ${fen}`);
      worker.postMessage(`go depth ${depth}`);
    });

  return { evaluate, quit: () => worker.terminate() };
}
