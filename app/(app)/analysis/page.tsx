import PgnAnalyzer from "@/components/games/pgn-analyzer";
import { Meta } from "@/components/meta";

export const generateMetadata = () =>
  Meta({
    title: "Analysis",
    description: "Paste a PGN and analyse it with Stockfish.",
  });

export default function Page() {
  return <PgnAnalyzer />;
}
