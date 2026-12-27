import { ENGINE_URL } from "@/lib/engine/stockfish";

export type Evaluation = {
  fen: string;
  depth: number;
  cp?: number;
  mate?: number;
  best: string;
};

const DEPTH = 18;

const parseInfo = (line: string, fen: string): Evaluation | null => {
  const words = line.split(" ");
  const after = (key: string, skip = 1) => {
    const index = words.indexOf(key);
    return index === -1 ? undefined : words[index + skip];
  };

  const type = after("score");
  const best = after("pv");
  if (words[0] !== "info" || !type || !best || line.includes("bound")) {
    return null;
  }

  const sign = fen.split(" ")[1] === "w" ? 1 : -1;
  const score = sign * Number(after("score", 2));

  return {
    fen,
    best,
    depth: Number(after("depth")),
    ...(type === "mate" ? { mate: score } : { cp: score }),
  };
};

export function analyse(fen: string, onUpdate: (result: Evaluation) => void) {
  const worker = new Worker(ENGINE_URL);

  worker.onmessage = ({ data }) => {
    const line = String(data);

    if (line === "uciok") {
      worker.postMessage(`position fen ${fen}`);
      worker.postMessage(`go depth ${DEPTH}`);
      return;
    }

    const result = parseInfo(line, fen);
    if (result) onUpdate(result);
  };

  worker.postMessage("uci");

  return () => worker.terminate();
}
