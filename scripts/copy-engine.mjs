import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("public/engine", { recursive: true });

for (const extension of ["js", "wasm"]) {
  const file = `stockfish-19-lite-single.${extension}`;
  copyFileSync(`node_modules/stockfish/bin/${file}`, `public/engine/${file}`);
}
